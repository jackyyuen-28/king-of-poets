#!/usr/bin/env python3
"""
THE KING OF POETS — Reusable Expansion Pack Asset & Packaging Pipeline
Usage:
  python3 scripts/build_pack_assets.py --manifest <path/to/manifest.json>

Manifest JSON schema:
{
  "packId": "road700-b01",
  "packFile": "data/packs/pack-road700-b01.js",
  "prevScriptAnchor": "data/packs/pack-world-icons-12c.js",
  "zipName": "king-of-poets-road700-b01.zip",
  "includePipelineFiles": false,
  "poets": [
    {
      "id": "wang_zhihuan",
      "portrait_src": "watermarked_img_xxx.jpg",
      "sprite_src": "watermarked_img_yyy.jpg",
      "key_mode": "magenta",
      "stage_id": "wang_zhihuan_stork_tower",
      "stage_src": "watermarked_img_zzz.jpg"
    }
  ]
}
Strictly NEVER modifies data.js or engine.js.
"""
import argparse
import json
import math
import os
import re
import subprocess
import sys
import zipfile
import numpy as np
from PIL import Image, ImageDraw

BASE_DIR = "/working_dir/c_3fd2c497f9bb265e"
TOOL_GEN = os.path.join(BASE_DIR, "user_uploaded_files/ttl=63d/tool_generated")
PKG_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_ZIP_DIR = os.path.join(BASE_DIR, "artifacts/file_generation/ttl=63d/output")
AUDIT_DIR = os.path.join(BASE_DIR, "artifacts/file_generation/ttl=63d/intermediate")


def chroma_key_and_despill(im_rgb: Image.Image, mode: str) -> Image.Image:
    arr = np.array(im_rgb.convert("RGB"), dtype=np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    if mode == "magenta":
        key_strength = np.minimum(r, b) - g
        dist = np.sqrt((255.0 - r) ** 2 + (g) ** 2 + (255.0 - b) ** 2)
        alpha_k = np.clip((88.0 - key_strength) / 72.0, 0.0, 1.0)
        alpha_d = np.clip((dist - 70.0) / 95.0, 0.0, 1.0)
        alpha = np.minimum(np.maximum(alpha_k, alpha_d * 0.85), np.clip((125.0 - key_strength) / 45.0, 0.0, 1.0))
        alpha[key_strength > 115.0] = 0.0
        alpha[dist < 65.0] = 0.0

        a_safe = np.maximum(alpha, 0.08)
        semi = (alpha > 0.0) & (alpha < 0.995)
        r = np.where(semi, (r - (1.0 - alpha) * 255.0) / a_safe, r)
        g = np.where(semi, g / a_safe, g)
        b = np.where(semi, (b - (1.0 - alpha) * 255.0) / a_safe, b)

        spill = np.maximum(0.0, np.minimum(r, b) - g)
        despill_amt = np.where(alpha < 0.98, spill * 0.95, np.maximum(0.0, spill - 12.0) * 0.75)
        r = r - despill_amt * 0.45
        b = b - despill_amt * 0.95
    else:
        key_strength = np.minimum(g, b) - r
        dist = np.sqrt((r) ** 2 + (255.0 - g) ** 2 + (255.0 - b) ** 2)
        alpha_k = np.clip((88.0 - key_strength) / 72.0, 0.0, 1.0)
        alpha_d = np.clip((dist - 70.0) / 95.0, 0.0, 1.0)
        alpha = np.minimum(np.maximum(alpha_k, alpha_d * 0.85), np.clip((125.0 - key_strength) / 45.0, 0.0, 1.0))
        alpha[key_strength > 115.0] = 0.0
        alpha[dist < 65.0] = 0.0

        a_safe = np.maximum(alpha, 0.08)
        semi = (alpha > 0.0) & (alpha < 0.995)
        r = np.where(semi, r / a_safe, r)
        g = np.where(semi, (g - (1.0 - alpha) * 255.0) / a_safe, g)
        b = np.where(semi, (b - (1.0 - alpha) * 255.0) / a_safe, b)

        spill = np.maximum(0.0, np.minimum(g, b) - r)
        despill_amt = np.where(alpha < 0.98, spill * 0.95, np.maximum(0.0, spill - 12.0) * 0.75)
        g = g - despill_amt * 0.55
        b = b - despill_amt * 0.95

    alpha[alpha < 0.08] = 0.0
    out = np.stack([
        np.clip(r, 0, 255),
        np.clip(g, 0, 255),
        np.clip(b, 0, 255),
        np.clip(alpha * 255.0, 0, 255),
    ], axis=-1).astype(np.uint8)
    return Image.fromarray(out, mode="RGBA")


def find_valley_split(alpha_band: np.ndarray, axis: int, search_lo: float = 0.36, search_hi: float = 0.64) -> int:
    proj = (alpha_band > 20).sum(axis=1 - axis)
    n = len(proj)
    lo = int(n * search_lo)
    hi = int(n * search_hi)
    sub = proj[lo:hi]
    min_val = sub.min()
    candidates = np.where(sub == min_val)[0] + lo
    center = n / 2.0
    return int(candidates[np.argmin(np.abs(candidates - center))])


def normalize_2x2_sheet(rgba: Image.Image, sheet_w: int = 1024, sheet_h: int = 1024) -> Image.Image:
    arr = np.array(rgba)
    H, W = arr.shape[:2]

    wm_h = int(H * 0.04)
    wm_w = int(W * 0.04)
    arr[-wm_h:, -wm_w:, 3] = 0

    alpha = arr[:, :, 3]
    y_split = find_valley_split(alpha, axis=0, search_lo=0.40, search_hi=0.60)
    x_split_top = find_valley_split(alpha[:y_split, :], axis=1, search_lo=0.35, search_hi=0.65)
    x_split_bot = find_valley_split(alpha[y_split:, :], axis=1, search_lo=0.35, search_hi=0.65)

    clean_im = Image.fromarray(arr, mode="RGBA")
    quads = [
        clean_im.crop((0, 0, x_split_top, y_split)),
        clean_im.crop((x_split_top, 0, W, y_split)),
        clean_im.crop((0, y_split, x_split_bot, H)),
        clean_im.crop((x_split_bot, y_split, W, H)),
    ]

    q3_arr = np.array(quads[3], dtype=np.float32)
    if (q3_arr[0:3, :, 3] > 20).sum() > 25:
        fade = np.linspace(0.0, 1.0, 28, dtype=np.float32)[:, None]
        q3_arr[:28, :, 3] *= fade
        quads[3] = Image.fromarray(np.clip(q3_arr, 0, 255).astype(np.uint8), mode="RGBA")

    qw, qh = sheet_w // 2, sheet_h // 2

    def get_bbox(q: Image.Image, thresh: int = 24):
        a = np.array(q)[:, :, 3]
        ys, xs = np.where(a >= thresh)
        if len(xs) == 0:
            return None
        return int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1

    b0 = get_bbox(quads[0])
    target_fill_h = 0.86
    max_fill_w = 0.92
    bottom_pad = max(12, int(round(qh * (18.0 / 512.0))))

    if b0:
        idle_h = b0[3] - b0[1]
        base_scale = (qh * target_fill_h) / max(idle_h, 1)
    else:
        base_scale = qh / float(H // 2)

    canvas = Image.new("RGBA", (sheet_w, sheet_h), (0, 0, 0, 0))
    offsets = [(0, 0), (qw, 0), (0, qh), (qw, qh)]

    for idx, q in enumerate(quads):
        bb = get_bbox(q, thresh=20)
        if not bb:
            continue
        crop = q.crop(bb)
        cw, ch = crop.size
        scale = base_scale
        max_w = int(qw * max_fill_w)
        max_h = int(qh * 0.93)
        if cw * scale > max_w:
            scale = min(scale, max_w / float(cw))
        if ch * scale > max_h:
            scale = min(scale, max_h / float(ch))

        nw = max(1, int(round(cw * scale)))
        nh = max(1, int(round(ch * scale)))
        resized = crop.resize((nw, nh), Image.Resampling.LANCZOS)

        ox, oy = offsets[idx]
        px = ox + (qw - nw) // 2
        if idx == 2:
            py = oy + (qh - nh) // 2
        else:
            py = oy + qh - bottom_pad - nh
            if py < oy + 6:
                py = oy + (qh - nh) // 2

        canvas.alpha_composite(resized, (px, py))

    return canvas


def make_checkerboard(w: int, h: int, cell: int = 12) -> Image.Image:
    y, x = np.indices((h, w))
    mask = ((x // cell) + (y // cell)) % 2 == 0
    bg = np.zeros((h, w, 3), dtype=np.uint8)
    bg[mask] = (24, 52, 62)
    bg[~mask] = (16, 38, 46)
    return Image.fromarray(bg, mode="RGB")


def wire_index_html(pack_file: str, prev_anchor: str):
    idx_path = os.path.join(PKG_DIR, "index.html")
    with open(idx_path, "r", encoding="utf-8") as f:
        html = f.read()
    if pack_file in html:
        print(f"[index.html] {pack_file} already wired.")
        return
    pattern = r'(<script\s+src="' + re.escape(prev_anchor) + r'[^"]*"></script>)'
    replacement = rf'\1\n  <script src="{pack_file}?v=20261215"></script>'
    new_html, count = re.subn(pattern, replacement, html, count=1)
    if count != 1:
        raise RuntimeError(f"Could not locate anchor {prev_anchor} in index.html")
    with open(idx_path, "w", encoding="utf-8") as f:
        f.write(new_html)
    print(f"[index.html] Wired {pack_file} after {prev_anchor}.")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--manifest", required=True)
    parser.add_argument("--skip-zip", action="store_true")
    args = parser.parse_args()

    with open(args.manifest, "r", encoding="utf-8") as f:
        cfg = json.load(f)

    pack_id = cfg["packId"]
    pack_file = cfg["packFile"]
    prev_anchor = cfg["prevScriptAnchor"]
    poets = cfg["poets"]

    out_portraits = os.path.join(PKG_DIR, "assets/portraits")
    out_sprites = os.path.join(PKG_DIR, "assets/sprites")
    out_stages = os.path.join(PKG_DIR, "assets/stages")
    os.makedirs(out_portraits, exist_ok=True)
    os.makedirs(out_sprites, exist_ok=True)
    os.makedirs(out_stages, exist_ok=True)
    os.makedirs(OUT_ZIP_DIR, exist_ok=True)

    wire_index_html(pack_file, prev_anchor)

    cols = 4
    rows = max(1, math.ceil(len(poets) / cols))
    tile_s = 320
    spr_sheet = make_checkerboard(cols * tile_s, rows * tile_s, cell=12)
    draw_s = ImageDraw.Draw(spr_sheet)

    tile_p = 256
    prt_sheet = Image.new("RGB", (cols * tile_p, rows * tile_p), (18, 24, 32))
    draw_p = ImageDraw.Draw(prt_sheet)

    packaged_rel_paths = ["index.html", pack_file]

    for i, p in enumerate(poets):
        pid = p["id"]
        c, r = i % cols, i // cols

        # 1. Portrait (512x512 RGB JPEG)
        p_im = Image.open(os.path.join(TOOL_GEN, p["portrait_src"])).convert("RGB")
        pw, ph = p_im.size
        crop_s = int(min(pw, ph) * 0.96)
        p_crop = p_im.crop(((pw - crop_s) // 2, 0, (pw + crop_s) // 2, crop_s))
        p_out = p_crop.resize((512, 512), Image.Resampling.LANCZOS)
        p_rel = f"assets/portraits/{pid}.jpg"
        p_out.save(os.path.join(PKG_DIR, p_rel), "JPEG", quality=90, optimize=True)
        packaged_rel_paths.append(p_rel)

        prt_sheet.paste(p_out.resize((tile_p, tile_p), Image.Resampling.LANCZOS), (c * tile_p, r * tile_p))
        draw_p.rectangle([c * tile_p + 2, r * tile_p + 2, c * tile_p + 225, r * tile_p + 20], fill=(10, 16, 22))
        draw_p.text((c * tile_p + 6, r * tile_p + 5), pid, fill=(255, 230, 120))

        # 2. Sprite (1024x1024 RGBA PNG)
        s_im = Image.open(os.path.join(TOOL_GEN, p["sprite_src"]))
        rgba = chroma_key_and_despill(s_im, p.get("key_mode", "magenta"))
        norm = normalize_2x2_sheet(rgba, 1024, 1024)
        s_rel = f"assets/sprites/{pid}.png"
        norm.save(os.path.join(PKG_DIR, s_rel), "PNG", optimize=True)
        packaged_rel_paths.append(s_rel)

        thumb = norm.resize((tile_s, tile_s), Image.Resampling.LANCZOS)
        spr_sheet.paste(thumb, (c * tile_s, r * tile_s), thumb)
        x0, y0 = c * tile_s, r * tile_s
        draw_s.rectangle([x0, y0, x0 + tile_s - 1, y0 + tile_s - 1], outline=(0, 210, 230), width=1)
        draw_s.line([(x0 + tile_s // 2, y0), (x0 + tile_s // 2, y0 + tile_s)], fill=(0, 140, 160), width=1)
        draw_s.line([(x0, y0 + tile_s // 2), (x0 + tile_s, y0 + tile_s // 2)], fill=(0, 140, 160), width=1)
        draw_s.rectangle([x0 + 2, y0 + 2, x0 + 230, y0 + 20], fill=(10, 16, 22))
        draw_s.text((x0 + 6, y0 + 5), pid, fill=(255, 230, 120))

        # 3. Stage (1280x720 RGB JPEG)
        st_im = Image.open(os.path.join(TOOL_GEN, p["stage_src"])).convert("RGB")
        stw, sth = st_im.size
        crop_w = int(stw * 0.96)
        crop_h = int(crop_w * 9 / 16)
        if crop_h > int(sth * 0.96):
            crop_h = int(sth * 0.96)
            crop_w = int(crop_h * 16 / 9)
        st_crop = st_im.crop(((stw - crop_w) // 2, 0, (stw + crop_w) // 2, crop_h))
        st_out = st_crop.resize((1280, 720), Image.Resampling.LANCZOS)
        st_rel = f"assets/stages/{p['stage_id']}.jpg"
        st_out.save(os.path.join(PKG_DIR, st_rel), "JPEG", quality=88, optimize=True)
        packaged_rel_paths.append(st_rel)

    audit_s = os.path.join(AUDIT_DIR, f"audit_{pack_id}_sprites.jpg")
    audit_p = os.path.join(AUDIT_DIR, f"audit_{pack_id}_portraits.jpg")
    spr_sheet.save(audit_s, "JPEG", quality=92)
    prt_sheet.save(audit_p, "JPEG", quality=92)
    print(f"[audit] Saved {audit_s} and {audit_p}")

    # 4. Run automated validator with --bump
    res = subprocess.run(["node", "scripts/validate.mjs", "--bump"], cwd=PKG_DIR, capture_output=True, text=True)
    print(res.stdout)
    if res.stderr:
        print(res.stderr, file=sys.stderr)
    if res.returncode != 0:
        sys.exit(res.returncode)

    if cfg.get("includePipelineFiles"):
        packaged_rel_paths.extend(["scripts/roadmap-112.json", "scripts/build_pack_assets.py"])

    if not args.skip_zip:
        zip_path = os.path.join(OUT_ZIP_DIR, cfg["zipName"])
        with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
            for rel in packaged_rel_paths:
                zf.write(os.path.join(PKG_DIR, rel), rel)
        print(f"[zip] Packaged {zip_path} ({os.path.getsize(zip_path):,} bytes, {len(packaged_rel_paths)} files)")


if __name__ == "__main__":
    main()
