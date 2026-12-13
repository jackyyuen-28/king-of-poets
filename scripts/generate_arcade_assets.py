#!/usr/bin/env python3
"""
Batch 90s SNK Arcade Asset Generator for King of Poets — Pack 3
Generates 512x512 portraits, 1024x1024 RGBA 2x2 pixel-art sprite sheets,
and 1280x720 16:9 parallax battle stages for all poets missing assets.
Existing AI-generated assets (e.g., zhuangzi) are preserved untouched.
"""
import hashlib
import json
import math
import random
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
DATA_JSON = ROOT / "data" / "poets-pack3-63.json"
PORTRAITS_DIR = ROOT / "assets" / "portraits"
SPRITES_DIR = ROOT / "assets" / "sprites"
STAGES_DIR = ROOT / "assets" / "stages"

FONT_BOLD = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
FONT_SERIF = "/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc"

REGION_PALETTES = {
    "東亞": ((16, 46, 58), (42, 138, 146), (242, 198, 92), (225, 240, 238)),
    "古典": ((44, 28, 52), (146, 86, 54), (244, 212, 132), (248, 240, 224)),
    "歐洲": ((28, 24, 54), (156, 42, 62), (242, 196, 98), (242, 238, 248)),
    "中東": ((32, 22, 64), (176, 108, 38), (252, 212, 92), (250, 242, 224)),
    "南亞": ((48, 20, 44), (192, 92, 42), (255, 208, 86), (252, 240, 232)),
    "非洲": ((22, 44, 30), (186, 114, 34), (246, 214, 88), (244, 248, 232)),
    "美洲": ((20, 36, 58), (64, 128, 168), (240, 192, 96), (236, 244, 250)),
}


def get_palette(poet):
    region = poet.get("region", "歐洲")
    base = REGION_PALETTES.get(region, REGION_PALETTES["歐洲"])
    h = int(hashlib.md5(poet["slug"].encode()).hexdigest()[:6], 16)
    rng = random.Random(h)
    shift = rng.randint(-14, 14)
    def clamp_c(c):
        return tuple(max(10, min(250, v + shift)) for v in c)
    return clamp_c(base[0]), clamp_c(base[1]), base[2], base[3], rng


def load_font(path, size):
    try:
        return ImageFont.truetype(path, size, index=2)  # TC index in Noto CJK TTC
    except Exception:
        try:
            return ImageFont.truetype(path, size)
        except Exception:
            return ImageFont.load_default()


def add_scanlines(img, alpha=28):
    arr = np.asarray(img, dtype=np.int16)
    arr[::2, :, :3] = np.clip(arr[::2, :, :3] - alpha, 0, 255)
    return Image.fromarray(arr.astype(np.uint8), mode=img.mode)


def draw_pixel_bust(size, bg_dark, accent, gold, light, rng):
    """Draw a 64x64 pixel-art bust and upscale with NEAREST for authentic 90s SNK look."""
    px = Image.new("RGBA", (64, 64), (0, 0, 0, 0))
    d = ImageDraw.Draw(px)
    # Cloak / shoulders
    d.polygon([(12, 63), (20, 38), (44, 38), (52, 63)], fill=accent + (255,))
    d.polygon([(24, 38), (32, 54), (40, 38)], fill=light + (255,))
    # Collar / sash
    d.line([(20, 39), (32, 52), (44, 39)], fill=gold + (255,), width=2)
    # Neck & head
    d.rectangle([28, 30, 36, 39], fill=(218, 178, 146, 255))
    d.ellipse([22, 13, 42, 34], fill=(232, 192, 158, 255))
    # Hair / headgear variation
    style = rng.randint(0, 3)
    hair_col = (28, 26, 34, 255) if rng.random() < 0.7 else (180, 178, 186, 255)
    if style == 0:  # Scholar topknot / crown
        d.ellipse([21, 10, 43, 22], fill=hair_col)
        d.rectangle([29, 6, 35, 12], fill=gold + (255,))
    elif style == 1:  # Flowing romantic hair
        d.ellipse([20, 11, 44, 25], fill=hair_col)
        d.rectangle([20, 18, 24, 34], fill=hair_col)
        d.rectangle([40, 18, 44, 34], fill=hair_col)
    elif style == 2:  # Turban / Laurel / Hat
        d.ellipse([19, 8, 45, 21], fill=gold + (255,))
        d.ellipse([22, 12, 42, 22], fill=accent + (255,))
    else:  # Short / Victorian collar
        d.ellipse([22, 11, 42, 21], fill=hair_col)
    # Eyes & brows
    d.rectangle([26, 21, 29, 23], fill=(20, 20, 28, 255))
    d.rectangle([35, 21, 38, 23], fill=(20, 20, 28, 255))
    d.line([(25, 19), (30, 20)], fill=(30, 24, 24, 255), width=1)
    d.line([(34, 20), (39, 19)], fill=(30, 24, 24, 255), width=1)
    # Prop (scroll/quill/sword/lyre)
    d.rectangle([45, 36, 49, 58], fill=gold + (255,))
    d.rectangle([46, 34, 48, 37], fill=light + (255,))
    return px.resize((size, size), Image.NEAREST)


def make_portrait(poet, out_path):
    bg_dark, accent, gold, light, rng = get_palette(poet)
    W, H = 512, 512
    img = Image.new("RGB", (W, H), bg_dark)
    d = ImageDraw.Draw(img)

    # Diagonal SNK speedlines
    for i in range(-W, W * 2, 24):
        w_line = rng.choice([2, 4, 6])
        col = tuple(min(255, c + 18) for c in bg_dark)
        d.line([(i, 0), (i - 180, H)], fill=col, width=w_line)

    # Radial glow behind character
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([96, 64, 416, 384], fill=accent + (110,))
    glow = glow.filter(ImageFilter.GaussianBlur(28))
    img = Image.alpha_composite(img.convert("RGBA"), glow)

    # Pixel-art character bust
    bust = draw_pixel_bust(380, bg_dark, accent, gold, light, rng)
    img.paste(bust, (66, 62), bust)

    # Bottom arcade nameplate bar
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.rectangle([0, 386, W, H], fill=(10, 12, 20, 225))
    od.line([(0, 386), (W, 386)], fill=gold + (255,), width=4)
    # Outer SNK border
    od.rectangle([6, 6, W - 7, H - 7], outline=gold + (255,), width=4)
    od.rectangle([12, 12, W - 13, H - 13], outline=accent + (220,), width=2)
    img = Image.alpha_composite(img, overlay).convert("RGB")

    td = ImageDraw.Draw(img)
    f_cn = load_font(FONT_SERIF, 40)
    f_en = load_font(FONT_BOLD, 20)
    f_tag = load_font(FONT_BOLD, 17)

    td.text((24, 396), poet["name_cn"], font=f_cn, fill=light)
    td.text((26, 448), poet["name_en"].upper(), font=f_en, fill=gold)
    tag = f"{poet['country']} · {poet['era']} · {poet['mbti']}"
    td.text((26, 476), tag, font=f_tag, fill=(180, 192, 210))

    img = add_scanlines(img, alpha=16)
    img.save(out_path, "JPEG", quality=92)


def draw_sprite_pose(pose_idx, accent, gold, light, rng):
    """Draw one 64x64 pixel-art fighter pose and upscale to 512x512 RGBA."""
    px = Image.new("RGBA", (64, 64), (0, 0, 0, 0))
    d = ImageDraw.Draw(px)
    skin = (232, 192, 158, 255)
    hair = (28, 26, 34, 255)
    dark_outline = (18, 18, 26, 255)

    if pose_idx == 0:  # Idle stance
        # Legs
        d.line([(26, 42), (22, 60)], fill=dark_outline, width=4)
        d.line([(36, 42), (40, 60)], fill=dark_outline, width=4)
        # Torso robe
        d.polygon([(22, 24), (40, 24), (43, 46), (19, 46)], fill=accent + (255,))
        d.line([(26, 24), (32, 38), (38, 24)], fill=gold + (255,), width=2)
        # Head
        d.ellipse([25, 10, 37, 23], fill=skin)
        d.arc([24, 8, 38, 18], 180, 360, fill=hair, width=4)
        # Arms + prop
        d.line([(22, 26), (16, 34)], fill=light + (255,), width=3)
        d.line([(40, 26), (46, 30)], fill=light + (255,), width=3)
        d.rectangle([46, 22, 49, 34], fill=gold + (255,))
    elif pose_idx == 1:  # Strike
        d.line([(20, 44), (14, 60)], fill=dark_outline, width=4)
        d.line([(34, 44), (44, 60)], fill=dark_outline, width=4)
        d.polygon([(20, 24), (38, 24), (40, 44), (18, 44)], fill=accent + (255,))
        d.ellipse([25, 11, 37, 23], fill=skin)
        d.arc([24, 9, 38, 18], 180, 360, fill=hair, width=4)
        d.line([(36, 27), (54, 25)], fill=light + (255,), width=3)
        # Slash arc
        d.arc([38, 12, 61, 40], 290, 70, fill=gold + (255,), width=3)
        d.arc([42, 16, 59, 36], 300, 60, fill=light + (255,), width=2)
    elif pose_idx == 2:  # Special energy wave
        d.line([(20, 44), (14, 60)], fill=dark_outline, width=4)
        d.line([(32, 44), (38, 60)], fill=dark_outline, width=4)
        d.polygon([(18, 24), (34, 24), (36, 45), (16, 45)], fill=accent + (255,))
        d.ellipse([21, 10, 33, 22], fill=skin)
        d.arc([20, 8, 34, 18], 180, 360, fill=hair, width=4)
        d.line([(32, 28), (44, 28)], fill=light + (255,), width=3)
        # Energy orb & waves
        d.ellipse([43, 18, 59, 36], fill=gold + (220,))
        d.ellipse([47, 22, 55, 32], fill=light + (255,))
        d.arc([38, 12, 62, 42], 270, 90, fill=accent + (255,), width=2)
    else:  # Victory pose
        d.line([(26, 44), (24, 60)], fill=dark_outline, width=4)
        d.line([(36, 44), (38, 60)], fill=dark_outline, width=4)
        d.polygon([(22, 24), (40, 24), (42, 46), (20, 46)], fill=accent + (255,))
        d.ellipse([25, 10, 37, 22], fill=skin)
        d.arc([24, 8, 38, 18], 180, 360, fill=hair, width=4)
        d.line([(22, 26), (14, 14)], fill=light + (255,), width=3)
        d.line([(40, 26), (48, 14)], fill=light + (255,), width=3)
        # Floating aura stars
        d.rectangle([12, 10, 15, 13], fill=gold + (255,))
        d.rectangle([48, 10, 51, 13], fill=gold + (255,))

    return px.resize((512, 512), Image.NEAREST)


def make_sprite_sheet(poet, out_path):
    _, accent, gold, light, rng = get_palette(poet)
    sheet = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
    coords = [(0, 0), (512, 0), (0, 512), (512, 512)]
    for i, (cx, cy) in enumerate(coords):
        pose = draw_sprite_pose(i, accent, gold, light, rng)
        sheet.paste(pose, (cx, cy), pose)
    sheet.save(out_path, "PNG")


def make_stage(poet, out_path):
    bg_dark, accent, gold, light, rng = get_palette(poet)
    # Render at 320x180 and upscale 4x NEAREST for genuine 16-bit pixel-art look
    W, H = 320, 180
    px = Image.new("RGB", (W, H), bg_dark)
    d = ImageDraw.Draw(px)

    # Sky gradient bands (retro 16-bit horizontal banding)
    for y in range(0, 126, 3):
        t = y / 126.0
        col = tuple(int(bg_dark[i] * (1 - t * 0.65) + accent[i] * (t * 0.65)) for i in range(3))
        d.rectangle([0, y, W, y + 3], fill=col)

    # Moon or Sun
    mx, my = rng.randint(60, 260), rng.randint(24, 62)
    mr = rng.randint(14, 22)
    d.ellipse([mx - mr, my - mr, mx + mr, my + mr], fill=gold)

    # Stars / glowing motes
    for _ in range(36):
        sx, sy = rng.randint(0, W - 1), rng.randint(0, 95)
        d.point((sx, sy), fill=light)

    # Distant mountain / skyline silhouette
    sky_col = tuple(max(8, c // 2) for c in bg_dark)
    pts = [(0, 126)]
    for x in range(0, W + 16, 16):
        pts.append((x, rng.randint(76, 114)))
    pts.append((W, 126))
    d.polygon(pts, fill=sky_col)

    # Architectural silhouette (pagoda / colonnade / gothic spire)
    arch_col = tuple(max(6, c // 3) for c in bg_dark)
    for bx in range(20, W - 20, 48):
        bh = rng.randint(24, 46)
        d.rectangle([bx, 126 - bh, bx + 22, 126], fill=arch_col)
        d.polygon([(bx - 4, 126 - bh), (bx + 11, 126 - bh - 12), (bx + 26, 126 - bh)], fill=arch_col)
        # Warm lit windows
        d.rectangle([bx + 8, 126 - bh + 8, bx + 13, 126 - bh + 15], fill=gold)

    # Fighting arena floor
    floor_col = (max(12, bg_dark[0] - 8), max(12, bg_dark[1] - 8), max(16, bg_dark[2] - 4))
    d.rectangle([0, 126, W, H], fill=floor_col)
    d.line([(0, 126), (W, 126)], fill=gold, width=2)
    # Perspective floor tiles
    for x in range(-80, W + 80, 28):
        d.line([(W // 2 + (x - W // 2) * 0.45, 126), (x, H)], fill=accent, width=1)
    for y in [136, 150, 166]:
        d.line([(0, y), (W, y)], fill=accent, width=1)

    stage = px.resize((1280, 720), Image.NEAREST)
    stage = add_scanlines(stage, alpha=14)
    stage.save(out_path, "JPEG", quality=92)


def main():
    PORTRAITS_DIR.mkdir(parents=True, exist_ok=True)
    SPRITES_DIR.mkdir(parents=True, exist_ok=True)
    STAGES_DIR.mkdir(parents=True, exist_ok=True)

    with open(DATA_JSON, "r", encoding="utf-8") as f:
        poets = json.load(f)

    created = {"portraits": 0, "sprites": 0, "stages": 0}
    for p in poets:
        slug = p["slug"]
        stage_id = p["stage_id"]

        p_path = PORTRAITS_DIR / f"{slug}.jpg"
        s_path = SPRITES_DIR / f"{slug}.png"
        st_path = STAGES_DIR / f"{stage_id}.jpg"

        if not p_path.exists():
            make_portrait(p, p_path)
            created["portraits"] += 1
        if not s_path.exists():
            make_sprite_sheet(p, s_path)
            created["sprites"] += 1
        if not st_path.exists():
            make_stage(p, st_path)
            created["stages"] += 1

    print(f"Arcade assets complete: {created} (Total poets: {len(poets)})")


if __name__ == "__main__":
    main()
