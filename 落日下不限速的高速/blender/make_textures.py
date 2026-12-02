"""Generate high-resolution photorealistic textures for the Blender & Web highway POV scene."""

import math
import os
import random
from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "textures")
os.makedirs(OUT_DIR, exist_ok=True)


def find_font(candidates, size):
    font_dirs = [r"C:\Windows\Fonts", "/usr/share/fonts"]
    for name in candidates:
        for d in font_dirs:
            path = os.path.join(d, name)
            if os.path.exists(path):
                return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def make_gantry_sign():
    w, h = 2048, 1024
    img = Image.new("RGBA", (w, h), (18, 76, 46, 255))
    draw = ImageDraw.Draw(img)

    for y in range(h):
        t = y / h
        r = int(18 + 7 * math.sin(t * math.pi))
        g = int(74 + 10 * math.sin(t * math.pi))
        b = int(44 + 6 * math.sin(t * math.pi))
        draw.line([(0, y), (w, y)], fill=(r, g, b, 255))

    pad = 26
    draw.rounded_rectangle(
        [pad, pad, w - pad, h - pad],
        radius=28,
        outline=(240, 245, 242, 255),
        width=16,
    )

    header_y = 220
    draw.line([(pad + 8, header_y), (w - pad - 8, header_y)], fill=(240, 245, 242, 235), width=10)

    badge_x0, badge_y0, badge_x1, badge_y1 = 68, 56, 330, 188
    draw.rounded_rectangle([badge_x0, badge_y0, badge_x1, badge_y1], radius=18, fill=(22, 114, 62, 255), outline=(240, 245, 242, 255), width=8)
    draw.rectangle([badge_x0 + 8, badge_y0 + 8, badge_x1 - 8, badge_y0 + 46], fill=(195, 42, 38, 255))

    f_badge_top = find_font(["msyhbd.ttc", "simhei.ttf", "arialbd.ttf"], 28)
    f_badge_num = find_font(["arialbd.ttf", "segoeuib.ttf", "msyhbd.ttc"], 76)
    f_header = find_font(["msyhbd.ttc", "simhei.ttf"], 66)
    f_main_cn = find_font(["msyhbd.ttc", "simhei.ttf", "dengb.ttf"], 230)
    f_sub_en = find_font(["segoeuib.ttf", "arialbd.ttf", "msyh.ttc"], 74)
    f_dist = find_font(["arialbd.ttf", "segoeuib.ttf", "msyhbd.ttc"], 108)

    draw.text((199, badge_y0 + 26), "国家高速", font=f_badge_top, fill=(250, 250, 250, 255), anchor="mm")
    draw.text((199, badge_y0 + 96), "G4", font=f_badge_num, fill=(252, 252, 252, 255), anchor="mm")
    draw.text((385, 124), "石家庄 · 裕华方向   EXIT 108", font=f_header, fill=(240, 246, 242, 255), anchor="lm")

    center_x = 800
    draw.text((center_x, 450), "戈多之外", font=f_main_cn, fill=(248, 250, 248, 255), anchor="mm")
    draw.text((center_x, 635), "Beyond Godot", font=f_sub_en, fill=(228, 236, 230, 255), anchor="mm")
    draw.text((center_x, 825), "500 m", font=f_dist, fill=(244, 198, 68, 255), anchor="mm")

    ax, ay = 1615, 595
    shaft_len = 165
    ang = -math.radians(42)
    dx, dy = math.cos(ang), math.sin(ang)
    px, py = -dy, dx

    tip = (ax + dx * 155, ay + dy * 155)
    base = (ax - dx * shaft_len, ay - dy * shaft_len)
    neck = (ax + dx * 45, ay + dy * 45)
    sw = 34
    hw = 95

    arrow_poly = [
        (base[0] + px * sw, base[1] + py * sw),
        (neck[0] + px * sw, neck[1] + py * sw),
        (neck[0] + px * hw, neck[1] + py * hw),
        tip,
        (neck[0] - px * hw, neck[1] - py * hw),
        (neck[0] - px * sw, neck[1] - py * sw),
        (base[0] - px * sw, base[1] - py * sw),
    ]
    draw.polygon(arrow_poly, fill=(248, 250, 248, 255))

    out_path = os.path.join(OUT_DIR, "gantry_sign.png")
    img.save(out_path)
    print("Saved:", out_path)


def make_asphalt_textures():
    """Create realistic cool-charcoal expressway asphalt albedo, roughness, and normal maps."""
    w, h = 1024, 1024
    rng = random.Random(42)
    albedo = Image.new("RGB", (w, h), (62, 65, 70))
    rough = Image.new("L", (w, h), 205)
    height = [[0.0] * w for _ in range(h)]

    apx = albedo.load()
    rpx = rough.load()

    col_bias = [
        math.sin((x / w) * math.pi * 6.0) * 3.5 + math.sin((x / w) * math.pi * 16.0 + 0.9) * 2.0
        for x in range(w)
    ]

    for y in range(h):
        # Subtle longitudinal road joint line
        row_var = math.sin((y / h) * math.pi * 8.0) * 1.5
        for x in range(w):
            grain = rng.randint(-15, 15)
            # Fine mineral aggregate flecks
            fleck = 20 if rng.random() > 0.945 else (-12 if rng.random() > 0.96 else 0)
            b = col_bias[x] + row_var
            base = max(30, min(115, int(64 + grain + fleck + b)))
            apx[x, y] = (base, base + 2, base + 5)
            rv = max(145, min(245, int(205 - b * 2.0 + grain * 1.4)))
            rpx[x, y] = rv
            height[y][x] = (grain + fleck) / 35.0

    # Derive crisp tangent-space normal map from pavement micro-height
    normal = Image.new("RGB", (w, h), (128, 128, 255))
    npx = normal.load()
    strength = 1.65
    for y in range(h):
        ym = (y - 1) % h
        yp = (y + 1) % h
        for x in range(w):
            xm = (x - 1) % w
            xp = (x + 1) % w
            dx = (height[y][xp] - height[y][xm]) * strength
            dy = (height[yp][x] - height[ym][x]) * strength
            nx, ny, nz = -dx, -dy, 1.0
            inv = 1.0 / math.sqrt(nx * nx + ny * ny + nz * nz)
            npx[x, y] = (
                int((nx * inv * 0.5 + 0.5) * 255),
                int((ny * inv * 0.5 + 0.5) * 255),
                int((nz * inv * 0.5 + 0.5) * 255),
            )

    albedo = albedo.filter(ImageFilter.GaussianBlur(radius=0.35))
    p_alb = os.path.join(OUT_DIR, "asphalt_albedo.png")
    p_rgh = os.path.join(OUT_DIR, "asphalt_roughness.png")
    p_nrm = os.path.join(OUT_DIR, "asphalt_normal.png")
    albedo.save(p_alb)
    rough.save(p_rgh)
    normal.save(p_nrm)
    print("Saved:", p_alb, p_rgh, p_nrm)


def make_grass_texture():
    """Create natural sunlit roadside grass & embankment texture."""
    w, h = 512, 512
    rng = random.Random(108)
    img = Image.new("RGB", (w, h), (76, 108, 48))
    px = img.load()

    for y in range(h):
        ny = y / h * math.tau
        for x in range(w):
            nx = x / w * math.tau
            patch = (
                math.sin(nx * 2.0 + math.cos(ny * 2.0)) * 10.0
                + math.cos(ny * 3.0 - nx * 2.0) * 7.0
            )
            blade = rng.randint(-14, 14)
            dry_mix = 1.0 if rng.random() > 0.88 else 0.0
            r = max(25, min(145, int(74 + patch * 0.9 + blade + dry_mix * 28)))
            g = max(40, min(165, int(106 + patch * 0.8 + blade + dry_mix * 10)))
            b = max(18, min(95, int(46 + patch * 0.4 + blade * 0.6)))
            px[x, y] = (r, g, b)

    img = img.filter(ImageFilter.GaussianBlur(radius=0.7))
    out_path = os.path.join(OUT_DIR, "hill_grass.png")
    img.save(out_path)
    print("Saved:", out_path)


def make_license_plates():
    specs = [
        ("plate_blue.png", (22, 66, 154, 255), (244, 247, 252, 255), "冀A·88G07"),
        ("plate_blue_2.png", (22, 66, 154, 255), (244, 247, 252, 255), "京N·52K91"),
        ("plate_ev.png", (84, 186, 118, 255), (22, 28, 26, 255), "冀AD·06458"),
        ("plate_ev_2.png", (84, 186, 118, 255), (22, 28, 26, 255), "京AF·31902"),
    ]
    font = find_font(["msyhbd.ttc", "simhei.ttf"], 86)
    for fname, bg, fg, text in specs:
        img = Image.new("RGBA", (512, 160), bg)
        draw = ImageDraw.Draw(img)
        if "ev" in fname:
            # Subtle realistic EV top-white to bottom-green gradient
            for y in range(160):
                t = y / 159.0
                r = int(232 * (1.0 - t * 0.68) + bg[0] * (t * 0.68))
                g = int(244 * (1.0 - t * 0.68) + bg[1] * (t * 0.68))
                b = int(236 * (1.0 - t * 0.68) + bg[2] * (t * 0.68))
                draw.line([(0, y), (512, y)], fill=(r, g, b, 255))
        draw.rounded_rectangle([6, 6, 505, 153], radius=14, outline=fg, width=6)
        draw.text((256, 82), text, font=font, fill=fg, anchor="mm")
        path = os.path.join(OUT_DIR, fname)
        img.save(path)
        print("Saved:", path)


if __name__ == "__main__":
    make_gantry_sign()
    make_asphalt_textures()
    make_grass_texture()
    make_license_plates()
