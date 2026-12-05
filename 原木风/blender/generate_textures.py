"""
Generate all PBR material textures and reference-rectified graphic textures
for the 9m2 Warm Cream-Wood Dual Gaming & 3D Printing Room.
Outputs to blender/textures/.
"""
import os
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
TEX_DIR = os.path.join(BASE_DIR, "textures")
IMG_DIR = os.path.abspath(os.path.join(BASE_DIR, "..", "图"))
os.makedirs(TEX_DIR, exist_ok=True)


def find_ref(prefix):
    for f in sorted(os.listdir(IMG_DIR)):
        if f.startswith(prefix):
            return os.path.join(IMG_DIR, f)
    raise FileNotFoundError(prefix)


def find_coeffs(pa, pb):
    """Perspective transform coefficients mapping dst quad pa -> src quad pb."""
    matrix = []
    for p1, p2 in zip(pa, pb):
        matrix.append([p1[0], p1[1], 1, 0, 0, 0, -p2[0]*p1[0], -p2[0]*p1[1]])
        matrix.append([0, 0, 0, p1[0], p1[1], 1, -p2[1]*p1[0], -p2[1]*p1[1]])
    A = np.array(matrix, dtype=np.float64)
    B = np.array(pb, dtype=np.float64).reshape(8)
    res = np.linalg.solve(A, B)
    return res.tolist()


def rectify_from_ref(prefix, norm_quad, out_size, out_name, boost_sat=1.08, boost_contrast=1.05):
    """Extract & perspective-rectify a quad (TL, TR, BR, BL in normalized coords) from a reference photo."""
    im = Image.open(find_ref(prefix)).convert("RGB")
    w, h = im.size
    src_pts = [(x * w, y * h) for (x, y) in norm_quad]
    ow, oh = out_size
    dst_pts = [(0, 0), (ow, 0), (ow, oh), (0, oh)]
    coeffs = find_coeffs(dst_pts, src_pts)
    warped = im.transform((ow, oh), Image.Transform.PERSPECTIVE, coeffs, Image.Resampling.BICUBIC)
    if boost_sat != 1.0:
        warped = ImageEnhance.Color(warped).enhance(boost_sat)
    if boost_contrast != 1.0:
        warped = ImageEnhance.Contrast(warped).enhance(boost_contrast)
    warped = warped.filter(ImageFilter.UnsharpMask(radius=1.2, percent=90, threshold=2))
    out_path = os.path.join(TEX_DIR, out_name)
    warped.save(out_path, quality=95)
    print(f"Saved rectified: {out_name} ({ow}x{oh})")
    return warped


def get_font(size, bold=False):
    candidates = (
        ["C:/Windows/Fonts/arialbd.ttf", "C:/Windows/Fonts/segoeuib.ttf", "C:/Windows/Fonts/msyhbd.ttc"]
        if bold
        else ["C:/Windows/Fonts/arial.ttf", "C:/Windows/Fonts/segoeui.ttf", "C:/Windows/Fonts/msyh.ttc"]
    )
    for c in candidates:
        if os.path.exists(c):
            try:
                return ImageFont.truetype(c, size)
            except Exception:
                pass
    return ImageFont.load_default()


def fbm_noise(h, w, seed=0, octaves=4, freq_x=4.0, freq_y=4.0):
    """Fast smooth value-noise FBM using bilinear upsampling."""
    rng = np.random.default_rng(seed)
    acc = np.zeros((h, w), dtype=np.float32)
    amp = 0.5
    tot = 0.0
    for i in range(octaves):
        gh = max(2, int(freq_y * (2 ** i)))
        gw = max(2, int(freq_x * (2 ** i)))
        grid = rng.random((gh, gw)).astype(np.float32)
        im = Image.fromarray((grid * 255).astype(np.uint8), mode="L").resize((w, h), Image.Resampling.BICUBIC)
        acc += (np.array(im, dtype=np.float32) / 255.0) * amp
        tot += amp
        amp *= 0.5
    return acc / tot


# ============================================================
# 1. RECTIFIED REAL TEXTURES FROM REFERENCE PHOTOS
# ============================================================
def make_rectified_graphics():
    # Monitor screen (32" 16:9) from 15_双 (completely clean, zero overlay text!)
    rectify_from_ref(
        "15_双",
        [(0.352, 0.405), (0.764, 0.405), (0.759, 0.574), (0.356, 0.573)],
        (1024, 576),
        "monitor_screen.png",
        boost_sat=1.12,
        boost_contrast=1.08,
    )

    # POPEYE magazine cover on right pegboard from 07_抄
    rectify_from_ref(
        "07_抄",
        [(0.492, 0.149), (0.576, 0.125), (0.574, 0.258), (0.491, 0.268)],
        (512, 680),
        "poster_popeye.png",
        boost_sat=1.10,
        boost_contrast=1.06,
    )

    # Saturn V Apollo blueprint poster on right pegboard from 07_抄 (crop slightly inset to avoid blaster tip)
    rectify_from_ref(
        "07_抄",
        [(0.608, 0.215), (0.733, 0.196), (0.727, 0.354), (0.606, 0.356)],
        (512, 700),
        "poster_saturnv.png",
        boost_sat=1.05,
        boost_contrast=1.06,
    )

    # Times Frame smart display screen from 09_双
    rectify_from_ref(
        "09_双",
        [(0.248, 0.202), (0.429, 0.201), (0.437, 0.420), (0.261, 0.414)],
        (512, 768),
        "times_frame_screen.png",
        boost_sat=1.10,
        boost_contrast=1.06,
    )


# ============================================================
# 2. PROCEDURAL WOOD, FLOOR, FABRIC, RUG, RATTAN & GLASS MAPS
# ============================================================
def make_wood_texture(name, base_rgb, dark_rgb, grain_dir="horizontal", size=1024, seed=10, pores=True):
    """Realistic fine straight-grained architectural wood texture."""
    h = w = size
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    if grain_dir == "horizontal":
        u, v = x / w, y / h
        fx, fy = 2, 18
    else:
        u, v = y / h, x / w
        fx, fy = 18, 2

    warp = fbm_noise(h, w, seed=seed, octaves=3, freq_x=2, freq_y=2)
    fine = fbm_noise(h, w, seed=seed + 1, octaves=3, freq_x=fx, freq_y=fy)
    streak = fbm_noise(h, w, seed=seed + 2, octaves=3, freq_x=fx * 2, freq_y=fy * 2)
    rings = np.sin((v * 11.0 + warp * 1.15) * math.pi * 2.0) * 0.5 + 0.5
    grain = np.clip(rings * 0.28 + fine * 0.44 + streak * 0.28, 0.0, 1.0)
    # Soften contrast so wood looks refined and natural
    grain = 0.18 + grain * 0.64

    if pores:
        rng = np.random.default_rng(seed + 7)
        fleck = rng.random((h // 6, w // 24)).astype(np.float32)
        fleck_im = Image.fromarray((fleck * 255).astype(np.uint8)).resize((w, h), Image.Resampling.BILINEAR)
        fl = (np.array(fleck_im, dtype=np.float32) / 255.0)
        fl_mask = (fl > 0.80).astype(np.float32) * 0.14
        grain = np.clip(grain + fl_mask, 0.0, 1.0)

    b = np.array(base_rgb, dtype=np.float32)
    d = np.array(dark_rgb, dtype=np.float32)
    rgb = b[None, None, :] * (1.0 - grain[:, :, None]) + d[None, None, :] * grain[:, :, None]
    im = Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8), mode="RGB")
    im.save(os.path.join(TEX_DIR, f"{name}.png"))
    print(f"Saved wood: {name}.png")


def make_oak_floor_texture(size=2048):
    """Engineered wide-plank honey-blonde oak floor with realistic staggered plank joints."""
    h = w = size
    rng = np.random.default_rng(42)
    # 8 planks across width (2.75m / 8 ~ 34cm? Better: 14 planks across width = ~19.6cm realistic wide oak!)
    n_cols = 12
    plank_w = w // n_cols
    img = np.zeros((h, w, 3), dtype=np.float32)
    bump = np.full((h, w), 210.0, dtype=np.float32)

    base_colors = [
        (234, 188, 139),
        (229, 183, 134),
        (238, 192, 143),
        (226, 180, 131),
        (232, 186, 137),
    ]
    noise_master = fbm_noise(h, w, seed=99, octaves=4, freq_x=18, freq_y=4)
    fine_master = fbm_noise(h, w, seed=101, octaves=3, freq_x=48, freq_y=6)

    for c in range(n_cols):
        x0 = c * plank_w
        x1 = w if c == n_cols - 1 else (c + 1) * plank_w
        # Stagger 2-3 plank lengths vertically
        offset = int((c * 0.37 % 1.0) * h)
        splits = sorted(list({0, offset, (offset + h // 2) % h, h}))
        for s_idx in range(len(splits) - 1):
            y0, y1 = splits[s_idx], splits[s_idx + 1]
            if y1 - y0 < 8:
                continue
            bc = np.array(base_colors[int(rng.integers(0, len(base_colors)))], dtype=np.float32)
            bc += rng.uniform(-5, 5, size=3)
            dc = bc * 0.86
            # Local cathedral / flame oak wood grain running along Y (front-to-back!)
            yy, xx = np.mgrid[y0:y1, x0:x1].astype(np.float32)
            u = (xx - x0) / max(1, (x1 - x0))
            v_plank = (yy - y0) / max(1, (y1 - y0))
            warp = noise_master[y0:y1, x0:x1]
            fine = fine_master[y0:y1, x0:x1]
            u_center = (u - 0.5) * 2.0
            cathedral = (u_center ** 2) * 3.8 + np.abs(v_plank - 0.5) * 2.4 + warp * 1.4
            rings = np.sin((cathedral + c * 1.7) * math.pi * 2.0) * 0.5 + 0.5
            grain = np.clip(rings * 0.48 + fine * 0.36, 0.0, 1.0)
            tile = bc[None, None, :] * (1.0 - grain[:, :, None]) + dc[None, None, :] * grain[:, :, None]
            img[y0:y1, x0:x1] = tile
            # Subtle plank bevel seam at top
            if y0 > 0:
                img[y0:min(h, y0+2), x0:x1] *= 0.80
                bump[y0:min(h, y0+2), x0:x1] = 120.0
        # Subtle vertical plank seam
        img[:, x0:min(w, x0+2)] *= 0.80
        bump[:, x0:min(w, x0+2)] = 120.0

    Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).save(os.path.join(TEX_DIR, "floor_oak.png"))
    Image.fromarray(np.clip(bump, 0, 255).astype(np.uint8)).save(os.path.join(TEX_DIR, "floor_oak_bump.png"))
    print("Saved floor_oak.png + bump")


def make_wool_rug_texture(size=1024):
    """1.2m round grey-beige plush wool-blend rug with soft shag texture."""
    h = w = size
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    cx, cy = w * 0.5, h * 0.5
    dx, dy = (xx - cx) / (w * 0.5), (yy - cy) / (h * 0.5)
    r = np.sqrt(dx * dx + dy * dy)

    # Plush shag noise + very subtle concentric rings (no harsh target rings)
    rings = np.sin(r * 84.0) * 0.5 + 0.5
    noise_coarse = fbm_noise(h, w, seed=55, octaves=4, freq_x=22, freq_y=22)
    noise_fine = fbm_noise(h, w, seed=57, octaves=3, freq_x=80, freq_y=80)
    rng = np.random.default_rng(56)
    speck = rng.normal(0.0, 0.045, (h, w)).astype(np.float32)

    val = np.clip(0.07 * rings + 0.48 * noise_coarse + 0.45 * noise_fine + speck, 0.0, 1.0)
    # Warm dove-greige palette matching 03_抄 & 06_抄
    c_light = np.array([214, 205, 199], dtype=np.float32)
    c_dark = np.array([192, 182, 176], dtype=np.float32)
    rgb = c_dark[None, None, :] * (1.0 - val[:, :, None]) + c_light[None, None, :] * val[:, :, None]
    # Border binding ring near r=0.95..1.0
    rim = (r > 0.94) & (r <= 1.0)
    rgb[rim] *= 0.96

    Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8)).save(os.path.join(TEX_DIR, "wool_rug.png"))
    Image.fromarray(np.clip(val * 255, 0, 255).astype(np.uint8)).save(os.path.join(TEX_DIR, "wool_rug_bump.png"))
    print("Saved wool_rug.png")


def make_boucle_texture(size=512):
    """Soft cream-ivory plush bouclé fleece mat on bay window bench (matching 01_抄 & 05_抄)."""
    h = w = size
    n1 = fbm_noise(h, w, seed=71, octaves=3, freq_x=48, freq_y=48)
    n2 = fbm_noise(h, w, seed=72, octaves=2, freq_x=96, freq_y=96)
    v = np.clip(0.55 * n1 + 0.45 * n2, 0.0, 1.0)
    c1 = np.array([244, 238, 229], dtype=np.float32)
    c0 = np.array([229, 221, 210], dtype=np.float32)
    rgb = c0[None, None, :] * (1 - v[:, :, None]) + c1[None, None, :] * v[:, :, None]
    Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8)).save(os.path.join(TEX_DIR, "boucle_mat.png"))
    Image.fromarray(np.clip(v * 255, 0, 255).astype(np.uint8)).save(os.path.join(TEX_DIR, "boucle_mat_bump.png"))
    print("Saved boucle_mat.png")


def make_rattan_texture(size=512):
    """Warm chestnut woven rattan basket texture + bump."""
    h = w = size
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    # Horizontal reeds woven over vertical ribs
    row_f = (yy / 14.0)
    col_f = (xx / 28.0)
    row_i = np.floor(row_f).astype(np.int32)
    col_i = np.floor(col_f).astype(np.int32)
    phase = (row_i % 2) * 0.5
    u = (col_f + phase) % 1.0
    v = row_f % 1.0
    # Rounded horizontal reed arch
    reed_y = np.sin(v * math.pi)
    reed_x = 0.65 + 0.35 * np.sin(u * math.pi)
    weave = np.clip(reed_y * reed_x, 0.0, 1.0)
    # Add natural fiber noise
    noise = fbm_noise(h, w, seed=81, octaves=3, freq_x=16, freq_y=32)
    val = np.clip(weave * 0.82 + noise * 0.18, 0.0, 1.0)

    c_dark = np.array([100, 48, 18], dtype=np.float32)
    c_light = np.array([178, 104, 50], dtype=np.float32)
    rgb = c_dark[None, None, :] * (1 - val[:, :, None]) + c_light[None, None, :] * val[:, :, None]
    Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8)).save(os.path.join(TEX_DIR, "rattan_weave.png"))
    Image.fromarray(np.clip(val * 255, 0, 255).astype(np.uint8)).save(os.path.join(TEX_DIR, "rattan_weave_bump.png"))
    print("Saved rattan_weave.png")


def make_terracotta_knit_texture(size=512):
    """Chunky waffle/ribbed terracotta-cinnamon knitted throw blanket."""
    h = w = size
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    rib_x = np.sin(xx / 6.0 * math.pi) * 0.5 + 0.5
    rib_y = np.sin(yy / 7.5 * math.pi) * 0.5 + 0.5
    waffle = np.clip(0.55 * rib_x + 0.45 * rib_y, 0.0, 1.0)
    n = fbm_noise(h, w, seed=88, octaves=3, freq_x=24, freq_y=24)
    val = np.clip(waffle * 0.72 + n * 0.28, 0.0, 1.0)
    c_dark = np.array([128, 60, 22], dtype=np.float32)
    c_light = np.array([186, 102, 50], dtype=np.float32)
    rgb = c_dark[None, None, :] * (1 - val[:, :, None]) + c_light[None, None, :] * val[:, :, None]
    Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8)).save(os.path.join(TEX_DIR, "terracotta_knit.png"))
    Image.fromarray(np.clip(val * 255, 0, 255).astype(np.uint8)).save(os.path.join(TEX_DIR, "terracotta_knit_bump.png"))
    print("Saved terracotta_knit.png")


def make_felt_and_sofa_textures(size=512):
    # Charcoal felt desk mat
    h = w = size
    rng = np.random.default_rng(60)
    n = fbm_noise(h, w, seed=61, octaves=4, freq_x=20, freq_y=20)
    speck = rng.normal(0.0, 0.06, (h, w)).astype(np.float32)
    v = np.clip(n * 0.65 + 0.25 + speck, 0.0, 1.0)
    c0 = np.array([50, 49, 53], dtype=np.float32)
    c1 = np.array([86, 84, 89], dtype=np.float32)
    rgb = c0[None, None, :] * (1 - v[:, :, None]) + c1[None, None, :] * v[:, :, None]
    Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8)).save(os.path.join(TEX_DIR, "felt_charcoal.png"))

    # Cream chenille sofa fabric
    n2 = fbm_noise(h, w, seed=62, octaves=4, freq_x=18, freq_y=18)
    s2 = rng.normal(0.0, 0.025, (h, w)).astype(np.float32)
    v2 = np.clip(n2 * 0.7 + 0.2 + s2, 0.0, 1.0)
    sc0 = np.array([222, 202, 176], dtype=np.float32)
    sc1 = np.array([240, 224, 202], dtype=np.float32)
    rgb2 = sc0[None, None, :] * (1 - v2[:, :, None]) + sc1[None, None, :] * v2[:, :, None]
    Image.fromarray(np.clip(rgb2, 0, 255).astype(np.uint8)).save(os.path.join(TEX_DIR, "sofa_cream.png"))
    print("Saved felt_charcoal.png & sofa_cream.png")


def make_pegboard_textures():
    """1) White IKEA SKÅDIS slotted pegboard (behind monitors)
       2) Natural wood SKÅDIS slotted pegboard (left front return wall)
       3) Natural wood round-hole pegboard (right wall 900x1800mm)"""
    # SKÅDIS slotted tile (256x256 repeating)
    for fname, bg, hole in [
        ("pegboard_white_skadis.png", (240, 235, 228), (128, 116, 104)),
        ("pegboard_wood_skadis.png", (226, 186, 140), (96, 70, 46)),
    ]:
        im = Image.new("RGB", (256, 256), bg)
        d = ImageDraw.Draw(im)
        # Authentic slim IKEA SKADIS vertical stadium slots
        rows, cols = 4, 5
        dx, dy = 256 / cols, 256 / rows
        for r in range(rows):
            x_off = (dx * 0.5) if (r % 2 == 1) else 0
            for c in range(cols):
                cx = (c * dx + x_off + dx * 0.25) % 256
                cy = r * dy + dy * 0.5
                d.rounded_rectangle([cx - 2.5, cy - 11, cx + 2.5, cy + 11], radius=2.5, fill=hole)
        im.save(os.path.join(TEX_DIR, fname))

    # Right wall 900x1800mm birch pegboard with circular holes (512x1024 exact aspect 1:2)
    w, h = 512, 1024
    # Start from smooth birch wood grain
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    warp = fbm_noise(h, w, seed=120, octaves=3, freq_x=3, freq_y=2)
    fine = fbm_noise(h, w, seed=121, octaves=3, freq_x=24, freq_y=4)
    rings = np.sin((x / w * 7.0 + warp * 0.9) * math.pi * 2.0) * 0.5 + 0.5
    g = rings * 0.25 + fine * 0.35
    c0 = np.array([234, 194, 146], dtype=np.float32)
    c1 = np.array([214, 172, 124], dtype=np.float32)
    arr = c0[None, None, :] * (1 - g[:, :, None]) + c1[None, None, :] * g[:, :, None]
    im = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    d = ImageDraw.Draw(im)
    # 11 columns x 22 rows of clean circular holes matching 07_抄!
    cols, rows = 11, 22
    mx, my = 26, 28
    step_x = (w - 2 * mx) / (cols - 1)
    step_y = (h - 2 * my) / (rows - 1)
    for r in range(rows):
        for c in range(cols):
            cx = mx + c * step_x
            cy = my + r * step_y
            rad = 5.2
            d.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=(48, 36, 26))
    im.save(os.path.join(TEX_DIR, "pegboard_right_wood.png"))
    print("Saved pegboard textures")


def make_honeycomb_blinds_texture():
    """Translucent day-night honeycomb blinds with soft sunlit apartment silhouette & fine horizontal pleats."""
    w, h = 1024, 1024
    im = Image.new("RGB", (w, h), (222, 236, 246))
    d = ImageDraw.Draw(im)

    # Subtle out-of-focus sunlit residential building silhouette behind the frosted blinds (matching 01_抄 & 04_抄!)
    # Window frame mullions behind blinds
    d.rectangle([0, 0, w, h], fill=(228, 240, 249))
    # Bright sky gap left & center
    d.rectangle([120, 40, 360, 960], fill=(242, 249, 254))
    # Faint residential tower silhouette center-left
    d.rectangle([280, 100, 610, 960], fill=(208, 223, 235))
    for wy in range(140, 920, 68):
        for wx in range(305, 580, 72):
            d.rectangle([wx, wy, wx + 48, wy + 42], fill=(230, 242, 250))
    # Window mullion bar on right (matching 01_抄!)
    d.rectangle([635, 0, 675, h], fill=(192, 208, 222))
    d.rectangle([675, 290, w, 320], fill=(195, 211, 225))
    d.rectangle([760, 320, 785, 760], fill=(204, 219, 232))
    d.rectangle([675, 740, w, 765], fill=(196, 212, 226))
    # Soft frosted blur through honeycomb cells
    im = im.filter(ImageFilter.GaussianBlur(radius=9))

    # Crisp fine horizontal honeycomb pleats across entire blind
    arr = np.array(im, dtype=np.float32)
    yy = np.arange(h, dtype=np.float32)[:, None]
    pleat = np.sin(yy / 9.5 * math.pi * 2.0) * 0.5 + 0.5
    shade = 0.92 + 0.08 * pleat
    arr = np.clip(arr * shade[:, :, None], 0, 255)
    # Top headrail shadow
    arr[:28, :, :] *= 0.82
    Image.fromarray(arr.astype(np.uint8)).save(os.path.join(TEX_DIR, "honeycomb_blinds.png"))
    print("Saved honeycomb_blinds.png")


def make_fluted_glass_bump():
    """Vertical fluted Changhong glass bump/normal texture."""
    w, h = 512, 512
    xx = np.arange(w, dtype=np.float32)[None, :]
    # ~42 vertical flutes across an 800mm glass door (~19mm each flute)
    flute = np.abs(np.sin(xx / w * 42.0 * math.pi))
    flute = np.repeat(flute, h, axis=0)
    # Normal map (tangent space: X = derivative of flute, Y = 0, Z = positive)
    dx = np.gradient(flute, axis=1) * 18.0
    nz = np.ones_like(dx)
    norm = np.sqrt(dx * dx + nz * nz)
    nx = (-dx / norm) * 0.5 + 0.5
    ny = np.full_like(nx, 0.5)
    nz_n = (nz / norm) * 0.5 + 0.5
    nmap = np.stack([nx, ny, nz_n], axis=-1)
    Image.fromarray(np.clip(nmap * 255, 0, 255).astype(np.uint8)).save(os.path.join(TEX_DIR, "fluted_glass_normal.png"))
    print("Saved fluted_glass_normal.png")


# ============================================================
# 3. CRISP PROP GRAPHICS & ARTWORKS
# ============================================================
def make_prop_graphics():
    # 1) HOPE amber lightbox
    im = Image.new("RGB", (512, 200), (222, 138, 22))
    d = ImageDraw.Draw(im)
    # Subtle warm vignette glow
    for i in range(18):
        col = (max(170, 222 - i*2), max(96, 138 - i*2), max(12, 22 - i))
        d.rectangle([i, i, 511-i, 199-i], outline=col)
    f = get_font(104, bold=True)
    d.text((88, 42), "HOPE", fill=(32, 28, 24), font=f)
    im.save(os.path.join(TEX_DIR, "sign_hope.png"))

    # 2) RELAXED green acrylic ambient bar
    im = Image.new("RGB", (512, 160), (22, 148, 76))
    d = ImageDraw.Draw(im)
    d.rectangle([6, 6, 505, 153], outline=(14, 110, 56), width=8)
    f = get_font(78, bold=True)
    d.text((66, 36), "RELAXED", fill=(16, 48, 30), font=f)
    im.save(os.path.join(TEX_DIR, "sign_relaxed.png"))

    # 3) Xiaomi small desk clock screen (13:36 11/10)
    im = Image.new("RGB", (256, 160), (22, 24, 34))
    d = ImageDraw.Draw(im)
    # Abstract purple-blue-peach clock wallpaper on right
    d.ellipse([110, 35, 240, 155], fill=(64, 52, 88))
    d.ellipse([145, 55, 235, 145], fill=(165, 92, 98))
    im = im.filter(ImageFilter.GaussianBlur(radius=8))
    d = ImageDraw.Draw(im)
    d.text((22, 28), "13:36", fill=(235, 242, 250), font=get_font(44, bold=True))
    d.text((24, 82), "11/10 周二", fill=(185, 196, 212), font=get_font(22))
    im.save(os.path.join(TEX_DIR, "xiaomi_clock.png"))

    # 4) UFORU tissue box front
    im = Image.new("RGB", (512, 256), (235, 224, 208))
    d = ImageDraw.Draw(im)
    d.text((146, 160), "U F O R U", fill=(72, 65, 58), font=get_font(42, bold=True))
    im.save(os.path.join(TEX_DIR, "uforu_box.png"))

    # 5) EKO cream trash bin front
    im = Image.new("RGB", (512, 768), (222, 204, 172))
    d = ImageDraw.Draw(im)
    d.text((208, 128), "E K O", fill=(90, 78, 66), font=get_font(34, bold=True))
    im.save(os.path.join(TEX_DIR, "eko_bin.png"))

    # 6) Left soundbar HALO display
    im = Image.new("RGB", (512, 128), (38, 44, 62))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([12, 14, 500, 114], radius=16, fill=(58, 72, 130), outline=(140, 150, 230), width=4)
    d.text((150, 42), "<<< HALO >>>", fill=(185, 220, 255), font=get_font(34, bold=True))
    im.save(os.path.join(TEX_DIR, "soundbar_halo.png"))

    # 7) TRETTITRE conical silver speaker acoustic louver band
    im = Image.new("RGB", (1024, 512), (208, 214, 220))
    d = ImageDraw.Draw(im)
    # Vertical dark louver slits in middle band (y = 140..330)
    for sx in range(0, 1024, 12):
        d.rectangle([sx, 140, sx + 5, 330], fill=(32, 36, 40))
    # Subtle brand mark near bottom
    d.text((420, 440), "TRETTITRE", fill=(110, 115, 120), font=get_font(26))
    im.save(os.path.join(TEX_DIR, "cone_speaker.png"))

    # 8) Framed Wall Print 1 (behind sofa: European architectural townhouse illustration matching 01_抄 & 07_抄)
    im = Image.new("RGB", (512, 640), (236, 231, 222))  # Cream mat border
    d = ImageDraw.Draw(im)
    # Inner artwork box
    ax0, ay0, ax1, ay1 = 82, 92, 430, 548
    d.rectangle([ax0, ay0, ax1, ay1], fill=(224, 214, 198))
    # Sky
    d.rectangle([ax0, ay0, ax1, ay0 + 140], fill=(208, 215, 216))
    # Left warm ochre townhouse facade
    d.rectangle([ax0, ay0 + 90, ax0 + 125, ay1], fill=(178, 142, 104))
    d.polygon([(ax0, ay0+90), (ax0+62, ay0+38), (ax0+125, ay0+90)], fill=(122, 86, 68))
    # Center slate-cream European building with arched/tall windows
    d.rectangle([ax0 + 125, ay0 + 55, ax0 + 250, ay1], fill=(212, 204, 190))
    d.polygon([(ax0+125, ay0+55), (ax0+187, ay0+15), (ax0+250, ay0+55)], fill=(96, 102, 106))
    # Right muted terracotta townhouse
    d.rectangle([ax0 + 250, ay0 + 110, ax1, ay1], fill=(166, 118, 92))
    # Windows grids
    for wy in range(ay0 + 120, ay1 - 50, 62):
        for wx in [ax0+24, ax0+72]:
            d.rectangle([wx, wy, wx+28, wy+42], fill=(64, 68, 72))
        for wx in [ax0+148, ax0+198]:
            d.rectangle([wx, wy-24, wx+32, wy+22], fill=(58, 64, 70))
        d.rectangle([ax0+278, wy+12, ax0+314, wy+52], fill=(62, 60, 58))
    # Cobblestone foreground & dark accent awning
    d.rectangle([ax0, ay1 - 58, ax1, ay1], fill=(142, 136, 128))
    d.rectangle([ax0, ay0, ax1, ay1], outline=(185, 178, 168), width=3)
    im.save(os.path.join(TEX_DIR, "wall_art_arch.png"))

    # 9) Framed Wall Print 2 (high near doorway, matching 04_抄 warm mid-century interior illustration)
    im = Image.new("RGB", (512, 640), (238, 234, 228))
    d = ImageDraw.Draw(im)
    ax0, ay0, ax1, ay1 = 76, 84, 436, 556
    d.rectangle([ax0, ay0, ax1, ay1], fill=(230, 214, 194))
    # Warm sunset wall + blue window pane + terracotta chair/table geometric mid-century print
    d.rectangle([ax0, ay0, ax0 + 180, ay1], fill=(214, 178, 146))
    d.rectangle([ax0 + 180, ay0, ax1, ay0 + 280], fill=(92, 118, 146))
    d.rectangle([ax0 + 210, ay0 + 28, ax1 - 24, ay0 + 240], fill=(235, 198, 148))
    d.rectangle([ax0 + 180, ay0 + 280, ax1, ay1], fill=(176, 98, 66))
    # Geometric furniture shapes
    d.rectangle([ax0 + 40, ay0 + 260, ax0 + 190, ay1 - 40], fill=(198, 134, 76))
    d.ellipse([ax0 + 250, ay0 + 330, ax0 + 340, ay0 + 420], fill=(238, 226, 206))
    d.rectangle([ax0, ay0, ax1, ay1], outline=(188, 182, 174), width=3)
    im.save(os.path.join(TEX_DIR, "wall_art_interior.png"))

    # 10) Analog clock face (cute square beige clock on right desk)
    im = Image.new("RGB", (256, 256), (242, 232, 206))
    d = ImageDraw.Draw(im)
    d.ellipse([20, 20, 236, 236], fill=(248, 242, 226), outline=(180, 165, 140), width=6)
    for i in range(12):
        ang = i * math.pi / 6
        x0, y0 = 128 + math.cos(ang)*82, 128 + math.sin(ang)*82
        x1, y1 = 128 + math.cos(ang)*96, 128 + math.sin(ang)*96
        d.line([(x0, y0), (x1, y1)], fill=(60, 56, 52), width=4)
    d.line([(128, 128), (128, 66)], fill=(40, 38, 36), width=6)
    d.line([(128, 128), (176, 148)], fill=(40, 38, 36), width=5)
    d.line([(128, 128), (94, 178)], fill=(210, 82, 34), width=3)
    d.ellipse([120, 120, 136, 136], fill=(210, 82, 34))
    im.save(os.path.join(TEX_DIR, "analog_clock.png"))

    # 11) Book spines texture atlas (CENTURY, REDSTAR, MODERN STYLE, BERNERD, THREE, ARCHITECTURE)
    spines = [
        ("book_century.png", (236, 234, 230), (36, 36, 38), "CENTURY"),
        ("book_redstar.png", (228, 224, 218), (168, 42, 36), "REDSTAR"),
        ("book_modern.png", (76, 72, 66), (230, 224, 214), "MODERN STYLE"),
        ("book_bernerd.png", (224, 220, 212), (48, 45, 42), "BERNERD"),
        ("book_three.png", (238, 234, 226), (52, 50, 48), "THREE"),
    ]
    for fn, bg, fg, title in spines:
        im = Image.new("RGB", (128, 512), bg)
        # Draw text horizontally then rotate 90 deg for clean spine lettering
        txt = Image.new("RGBA", (512, 128), (0, 0, 0, 0))
        td = ImageDraw.Draw(txt)
        td.text((64, 34), title, fill=fg + (255,), font=get_font(44, bold=True))
        rot = txt.rotate(-90, expand=True)
        im.paste(rot, (0, 0), rot)
        im.save(os.path.join(TEX_DIR, fn))

    # 12) Orange cyber-retro keyboard keycap top layout texture (for razor-sharp key legends!)
    im = Image.new("RGB", (768, 288), (230, 102, 24))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([8, 8, 760, 280], radius=22, fill=(235, 108, 28), outline=(170, 68, 12), width=6)
    # 5 rows of keycaps matching 10_双 (orange top row/accents, cream alpha keys, dark-grey modifiers!)
    row_y = [22, 72, 122, 172, 222]
    for r_i, y0 in enumerate(row_y):
        n_keys = 15 if r_i < 4 else 10
        kw = (720 - (n_keys - 1) * 5) / n_keys
        for k in range(n_keys):
            x0 = 24 + k * (kw + 5)
            # Color pattern matching 10_双
            if r_i == 0:
                kc = (232, 104, 24) if (k < 5 or k > 10) else (64, 62, 60)
            elif k == 0 or k == n_keys - 1:
                kc = (68, 66, 64) if (r_i != 2 or k == 0) else (232, 104, 24)
            elif r_i == 4 and (k in (0, 1, 2, 6, 7)):
                kc = (68, 66, 64)
            elif r_i == 4 and k >= 8:
                kc = (232, 104, 24)
            else:
                kc = (242, 236, 224)
            d.rounded_rectangle([x0, y0, x0 + kw, y0 + 42], radius=6, fill=kc, outline=(40, 36, 34), width=2)
    im.save(os.path.join(TEX_DIR, "keyboard_orange_top.png"))

    # 13) Wall-mounted mechanical keyboards (cream 75% & white/blue 65% on right pegboard)
    for fname, frame_c, base_c, acc_c, mod_c in [
        ("kb_wall_cream.png", (228, 214, 194), (242, 234, 220), (222, 200, 174), (218, 206, 188)),
        ("kb_wall_blue.png", (238, 238, 236), (244, 244, 242), (96, 134, 198), (196, 204, 216)),
    ]:
        im = Image.new("RGB", (640, 240), frame_c)
        d = ImageDraw.Draw(im)
        d.rounded_rectangle([6, 6, 634, 234], radius=14, fill=frame_c, outline=(160, 150, 138), width=4)
        for ri, y0 in enumerate([18, 60, 102, 144, 186]):
            nk = 14 if ri < 4 else 8
            kw = (600 - (nk - 1) * 4) / nk
            for k in range(nk):
                x0 = 20 + k * (kw + 4)
                if ri == 4 and (k in (2, 3, 4)):
                    kc = acc_c
                elif k == 0 or k == nk - 1:
                    kc = mod_c
                else:
                    kc = base_c
                d.rounded_rectangle([x0, y0, x0 + kw, y0 + 35], radius=5, fill=kc, outline=(120, 114, 108), width=2)
        im.save(os.path.join(TEX_DIR, fname))

    # 14) Striped ginger-white tabby cat plush fur texture
    ch = cw = 512
    yy, xx = np.mgrid[0:ch, 0:cw].astype(np.float32)
    n_fur = fbm_noise(ch, cw, seed=202, octaves=4, freq_x=24, freq_y=24)
    stripe = np.sin((yy / ch * 14.0 + n_fur * 1.4) * math.pi * 2.0) * 0.5 + 0.5
    c_ginger = np.array([218, 136, 66], dtype=np.float32)
    c_dark_g = np.array([178, 92, 34], dtype=np.float32)
    c_cream = np.array([242, 226, 204], dtype=np.float32)
    fur = c_ginger[None, None, :] * (1 - stripe[:, :, None] * 0.55) + c_dark_g[None, None, :] * (stripe[:, :, None] * 0.55)
    # Soft white cream patches blended via noise
    patch = np.clip((n_fur - 0.56) * 4.5, 0.0, 0.75)
    fur = fur * (1 - patch[:, :, None]) + c_cream[None, None, :] * patch[:, :, None]
    Image.fromarray(np.clip(fur, 0, 255).astype(np.uint8)).save(os.path.join(TEX_DIR, "cat_ginger_tabby.png"))

    # 15) Stitched warm latte-cream faux-leather texture for left swivel chair (01_抄 & 15_双)
    lh = lw = 512
    n_lth = fbm_noise(lh, lw, seed=301, octaves=4, freq_x=42, freq_y=42)
    rng_l = np.random.default_rng(302)
    pebble = rng_l.normal(0.0, 0.025, (lh, lw)).astype(np.float32)
    vl = np.clip(n_lth * 0.55 + 0.25 + pebble, 0.0, 1.0)
    lc0 = np.array([212, 196, 174], dtype=np.float32)
    lc1 = np.array([232, 218, 198], dtype=np.float32)
    lth_arr = lc0[None, None, :] * (1 - vl[:, :, None]) + lc1[None, None, :] * vl[:, :, None]
    lth_im = Image.fromarray(np.clip(lth_arr, 0, 255).astype(np.uint8))
    ld = ImageDraw.Draw(lth_im)
    # Subtle stitched tailoring seam lines & soft seam shadow (matching 15_双 vertical & curved seams)
    for sx in [lw // 2]:
        ld.line([(sx - 2, 0), (sx - 2, lh)], fill=(192, 176, 154), width=3)
        ld.line([(sx + 2, 0), (sx + 2, lh)], fill=(238, 226, 208), width=2)
        for sy in range(6, lh, 12):
            ld.line([(sx, sy), (sx, sy + 5)], fill=(168, 152, 132), width=2)
    for sy in [int(lh * 0.34), int(lh * 0.68)]:
        ld.line([(0, sy), (lw, sy)], fill=(196, 180, 158), width=2)
    lth_im.save(os.path.join(TEX_DIR, "chair_cream_leather.png"))

    # 16) Woven cool silver-grey breathable mesh texture for right ergonomic chair (02_抄 & 08_抄)
    mh = mw = 512
    yy_m, xx_m = np.mgrid[0:mh, 0:mw].astype(np.float32)
    # Crisp breathable micro-woven mesh pattern (subtle warp/weft ribs + micro pores)
    warp_m = np.sin(xx_m / 4.0 * math.pi * 2.0) * 0.5 + 0.5
    weft_m = np.sin(yy_m / 5.0 * math.pi * 2.0) * 0.5 + 0.5
    pore = np.clip(warp_m * 0.48 + weft_m * 0.52, 0.0, 1.0)
    n_m = fbm_noise(mh, mw, seed=310, octaves=3, freq_x=16, freq_y=16)
    vm = np.clip(pore * 0.78 + n_m * 0.22, 0.0, 1.0)
    mc_dark = np.array([154, 162, 173], dtype=np.float32)
    mc_light = np.array([218, 224, 232], dtype=np.float32)
    mesh_arr = mc_dark[None, None, :] * (1 - vm[:, :, None]) + mc_light[None, None, :] * vm[:, :, None]
    Image.fromarray(np.clip(mesh_arr, 0, 255).astype(np.uint8)).save(os.path.join(TEX_DIR, "chair_ergo_mesh.png"))

    print("Saved all prop graphics!")


def make_contact_sheet():
    """Save a quick QA contact sheet of key generated textures."""
    names = [
        "monitor_screen.png", "poster_popeye.png", "poster_saturnv.png", "times_frame_screen.png",
        "beech_desktop.png", "oak_cabinet.png", "floor_oak.png", "wool_rug.png",
        "rattan_weave.png", "terracotta_knit.png", "honeycomb_blinds.png", "pegboard_right_wood.png",
        "sign_hope.png", "sign_relaxed.png", "wall_art_arch.png", "keyboard_orange_top.png",
    ]
    sheet = Image.new("RGB", (1024, 1024), (30, 30, 32))
    d = ImageDraw.Draw(sheet)
    for idx, nm in enumerate(names):
        p = os.path.join(TEX_DIR, nm)
        if not os.path.exists(p):
            continue
        tile = Image.open(p).convert("RGB").resize((248, 228), Image.Resampling.LANCZOS)
        gx, gy = (idx % 4) * 256 + 4, (idx // 4) * 256 + 4
        sheet.paste(tile, (gx, gy))
        d.text((gx + 4, gy + 232), nm[:-4], fill=(235, 235, 235))
    out = os.path.join(TEX_DIR, "_qa_contact_sheet.jpg")
    sheet.save(out, quality=90)
    print(f"Saved contact sheet: {out}")


if __name__ == "__main__":
    make_rectified_graphics()
    # Rich honey-amber beechwood desktop (03_抄 榉木原木色)
    make_wood_texture("beech_desktop", (232, 152, 86), (210, 126, 64), grain_dir="horizontal", size=1024, seed=11, pores=True)
    # Warm natural vertical-grain oak (03_抄 原木色竖纹生态板)
    make_wood_texture("oak_cabinet", (226, 188, 144), (204, 162, 116), grain_dir="vertical", size=1024, seed=22, pores=False)
    # Darker reddish warm walnut wood (camping shelf slats & lamp base)
    make_wood_texture("walnut_dark", (134, 68, 34), (98, 46, 20), grain_dir="horizontal", size=512, seed=33, pores=False)
    make_oak_floor_texture(2048)
    make_wool_rug_texture(1024)
    make_boucle_texture(512)
    make_rattan_texture(512)
    make_terracotta_knit_texture(512)
    make_felt_and_sofa_textures(512)
    make_pegboard_textures()
    make_honeycomb_blinds_texture()
    make_fluted_glass_bump()
    make_prop_graphics()
    make_contact_sheet()
    print("ALL TEXTURES GENERATED SUCCESSFULLY!")
