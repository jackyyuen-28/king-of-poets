#!/usr/bin/env python3
"""
Batch Asset Post-Processing Pipeline for King of Poets (詩人之王)
- Auto-crops uniform white/black scanner borders from raw portraits
- Resizes & applies SNK 90s Neo-Geo color grading (contrast/saturation/quantization option)
- Removes #FF00FF magenta chroma-key background with edge despill -> clean RGBA PNG
- Aligns 2x2 sprite sheet quadrants so each character pose is bottom-centered cleanly in its cell
- Outputs to assets/portraits/<slug>.jpg, assets/sprites/<slug>.png, assets/stages/<stage_id>.jpg
"""
import json
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageEnhance, ImageOps

ROOT = Path(__file__).resolve().parent.parent
INCOMING_DIR = ROOT / "incoming"
PORTRAITS_OUT = ROOT / "assets" / "portraits"
SPRITES_OUT = ROOT / "assets" / "sprites"
STAGES_OUT = ROOT / "assets" / "stages"


def crop_uniform_border(img: Image.Image, tol: int = 18) -> Image.Image:
    """Trim uniform white/near-white or black outer border if present."""
    arr = np.asarray(img.convert("RGB"), dtype=np.int16)
    h, w, _ = arr.shape
    corner = arr[0, 0]
    # Only crop if all 4 corners share roughly the same border color
    corners = [arr[0, 0], arr[0, -1], arr[-1, 0], arr[-1, -1]]
    if not all(np.max(np.abs(c - corner)) < tol for c in corners):
        return img
    diff = np.max(np.abs(arr - corner), axis=2)
    mask = diff > tol
    coords = np.argwhere(mask)
    if coords.size == 0:
        return img
    y0, x0 = coords.min(axis=0)
    y1, x1 = coords.max(axis=0) + 1
    # Only crop if border is relatively thin (<15% on any side)
    if x0 < w * 0.15 and y0 < h * 0.15 and (w - x1) < w * 0.15 and (h - y1) < h * 0.15:
        cropped = img.crop((int(x0), int(y0), int(x1), int(y1)))
        # Re-square to 1:1 center crop if slightly off
        cw, ch = cropped.size
        side = min(cw, ch)
        left = (cw - side) // 2
        top = (ch - side) // 2
        return cropped.crop((left, top, left + side, top + side))
    return img


def snk_color_grade(img: Image.Image, contrast: float = 1.08, saturation: float = 1.12) -> Image.Image:
    """Subtle 90s SNK arcade punchy contrast & saturation boost."""
    rgb = img.convert("RGB")
    rgb = ImageEnhance.Contrast(rgb).enhance(contrast)
    rgb = ImageEnhance.Color(rgb).enhance(saturation)
    return rgb


def process_portrait(raw_path: Path, out_path: Path, size: int = 512) -> None:
    img = Image.open(raw_path)
    img = crop_uniform_border(img)
    img = ImageOps.fit(img, (size, size), method=Image.Resampling.LANCZOS)
    img = snk_color_grade(img, contrast=1.06, saturation=1.10)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(out_path, format="JPEG", quality=92, optimize=True)


def process_stage(raw_path: Path, out_path: Path, width: int = 1280, height: int = 720) -> None:
    img = Image.open(raw_path)
    img = ImageOps.fit(img, (width, height), method=Image.Resampling.LANCZOS)
    img = snk_color_grade(img, contrast=1.05, saturation=1.08)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(out_path, format="JPEG", quality=92, optimize=True)


def remove_magenta_chromakey(cell: Image.Image, dist_thresh: float = 95.0) -> Image.Image:
    """
    Convert #FF00FF magenta background to transparent RGBA with edge despill.
    """
    rgba = cell.convert("RGBA")
    arr = np.asarray(rgba, dtype=np.float32)
    r, g, b, a = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2], arr[:, :, 3]

    # Distance to pure magenta (255, 0, 255) & magenta dominance check
    magenta_score = (r + b) * 0.5 - g
    dist = np.sqrt((255.0 - r) ** 2 + (g - 0.0) ** 2 + (255.0 - b) ** 2)

    bg_mask = (dist < dist_thresh) & (magenta_score > 70.0)
    soft_mask = (~bg_mask) & (dist < dist_thresh + 45.0) & (magenta_score > 45.0)

    # Zero alpha on pure background
    a[bg_mask] = 0.0

    # Despill & feather semi-magenta edge pixels
    if np.any(soft_mask):
        t = np.clip((dist[soft_mask] - dist_thresh) / 45.0, 0.0, 1.0)
        a[soft_mask] = 255.0 * t
        # Clamp R and B down toward G to remove purple halo
        max_rb = np.maximum(g[soft_mask], 20.0)
        r[soft_mask] = np.minimum(r[soft_mask], max_rb + 30.0 * t)
        b[soft_mask] = np.minimum(b[soft_mask], max_rb + 30.0 * t)

    out = np.stack([r, g, b, a], axis=-1).clip(0, 255).astype(np.uint8)
    return Image.fromarray(out, mode="RGBA")


def align_quadrant_bottom_center(cell_rgba: Image.Image, cell_size: int = 512, pad_bottom: int = 16) -> Image.Image:
    """
    Crop tight to non-transparent sprite bounds and place bottom-centered
    inside a uniform cell_size x cell_size frame for crisp fighting-game alignment.
    """
    alpha = np.asarray(cell_rgba)[:, :, 3]
    coords = np.argwhere(alpha > 20)
    canvas = Image.new("RGBA", (cell_size, cell_size), (0, 0, 0, 0))
    if coords.size == 0:
        return canvas
    y0, x0 = coords.min(axis=0)
    y1, x1 = coords.max(axis=0) + 1
    sprite = cell_rgba.crop((int(x0), int(y0), int(x1), int(y1)))

    sw, sh = sprite.size
    max_dim = cell_size - pad_bottom * 2
    scale = min(max_dim / max(sw, 1), max_dim / max(sh, 1), 1.0)
    if scale < 1.0:
        nw, nh = max(1, int(round(sw * scale))), max(1, int(round(sh * scale)))
        sprite = sprite.resize((nw, nh), Image.Resampling.LANCZOS)
    else:
        nw, nh = sw, sh

    dest_x = (cell_size - nw) // 2
    dest_y = cell_size - pad_bottom - nh
    canvas.paste(sprite, (dest_x, dest_y), sprite)
    return canvas


def process_sprite_sheet(raw_path: Path, out_rgba_path: Path, out_magenta_path: Path | None = None, cell_size: int = 512) -> None:
    img = Image.open(raw_path).convert("RGBA")
    w, h = img.size
    hw, hh = w // 2, h // 2
    quadrants = [
        img.crop((0, 0, hw, hh)),
        img.crop((hw, 0, w, hh)),
        img.crop((0, hh, hw, h)),
        img.crop((hw, hh, w, h)),
    ]

    aligned_cells = []
    for q in quadrants:
        keyed = remove_magenta_chromakey(q)
        aligned = align_quadrant_bottom_center(keyed, cell_size=cell_size, pad_bottom=16)
        aligned_cells.append(aligned)

    sheet_size = cell_size * 2
    final_rgba = Image.new("RGBA", (sheet_size, sheet_size), (0, 0, 0, 0))
    positions = [(0, 0), (cell_size, 0), (0, cell_size), (cell_size, cell_size)]
    for cell, pos in zip(aligned_cells, positions):
        final_rgba.paste(cell, pos, cell)

    out_rgba_path.parent.mkdir(parents=True, exist_ok=True)
    final_rgba.save(out_rgba_path, format="PNG", optimize=True)

    if out_magenta_path is not None:
        mag_bg = Image.new("RGBA", (sheet_size, sheet_size), (255, 0, 255, 255))
        mag_bg.paste(final_rgba, (0, 0), final_rgba)
        mag_bg.convert("RGB").save(out_magenta_path, format="PNG", optimize=True)


def find_raw(slug_dir: Path, prefix: str) -> Path | None:
    for ext in (".png", ".jpg", ".jpeg", ".webp"):
        cand = slug_dir / f"{prefix}{ext}"
        if cand.exists():
            return cand
    return None


def main():
    processed = {"portraits": 0, "sprites": 0, "stages": 0}
    for slug_dir in sorted(INCOMING_DIR.iterdir()):
        if not slug_dir.is_dir():
            continue
        slug = slug_dir.name
        manifest_path = slug_dir / "manifest.json"
        stage_id = f"{slug}_stage"
        if manifest_path.exists():
            with open(manifest_path, "r", encoding="utf-8") as f:
                stage_id = json.load(f).get("stage_id", stage_id)

        p_raw = find_raw(slug_dir, "portrait_raw")
        if p_raw:
            process_portrait(p_raw, PORTRAITS_OUT / f"{slug}.jpg")
            processed["portraits"] += 1

        s_raw = find_raw(slug_dir, "sprite_raw")
        if s_raw:
            process_sprite_sheet(
                s_raw,
                SPRITES_OUT / f"{slug}.png",
                out_magenta_path=SPRITES_OUT / f"{slug}_magenta.png",
            )
            processed["sprites"] += 1

        st_raw = find_raw(slug_dir, "stage_raw")
        if st_raw:
            process_stage(st_raw, STAGES_OUT / f"{stage_id}.jpg")
            processed["stages"] += 1

    print(f"Batch processing complete: {processed}")


if __name__ == "__main__":
    main()
