"""
Upgraded procedural PBR texture generator for Lighthouse Storm.
Focuses on:
- Weathered slate/granite coastal rock (mid-tone cool grey-blue strata, mineral veins, NOT pitch black!)
- Woven vintage Persian rug with fine textile fibers & aged patina (NOT flat geometric vectors!)
- Authentic woven wicker texture for firewood basket
- Rich weathered lighthouse plaster, wet dark slate roof, cognac leather, tartan plaid, aged walnut/oak planks.
"""
import os
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEX_DIR = os.path.join(BASE_DIR, "public", "textures")
CAP_DIR = os.path.join(BASE_DIR, "captures")
os.makedirs(TEX_DIR, exist_ok=True)
os.makedirs(CAP_DIR, exist_ok=True)


def value_noise_2d(h, w, scale_y, scale_x, seed=0):
    r = np.random.default_rng(seed)
    gh = max(2, int(scale_y))
    gw = max(2, int(scale_x))
    grid = r.random((gh, gw), dtype=np.float32)
    img = Image.fromarray((grid * 255).astype(np.uint8)).resize((w, h), Image.Resampling.BICUBIC)
    return np.asarray(img, dtype=np.float32) / 255.0


def fbm(h, w, octaves=5, base_scale=4, seed=0):
    acc = np.zeros((h, w), dtype=np.float32)
    amp = 0.5
    total = 0.0
    for i in range(octaves):
        s = base_scale * (2 ** i)
        acc += amp * value_noise_2d(h, w, s, s, seed=seed + i * 31)
        total += amp
        amp *= 0.5
    return acc / total


def ridged_fbm(h, w, octaves=5, base_scale=5, seed=0):
    acc = np.zeros((h, w), dtype=np.float32)
    amp = 0.55
    total = 0.0
    for i in range(octaves):
        s = base_scale * (2 ** i)
        n = value_noise_2d(h, w, s, s, seed=seed + i * 47)
        r = 1.0 - np.abs(n * 2.0 - 1.0)
        acc += amp * (r * r)
        total += amp
        amp *= 0.5
    return acc / total


def save_normal_from_height(height, path, strength=3.0):
    gy, gx = np.gradient(height)
    nx = -gx * strength
    ny = -gy * strength
    nz = np.ones_like(height)
    norm = np.sqrt(nx * nx + ny * ny + nz * nz) + 1e-6
    nx /= norm
    ny /= norm
    nz /= norm
    rgb = np.stack([(nx * 0.5 + 0.5), (ny * 0.5 + 0.5), (nz * 0.5 + 0.5)], axis=-1)
    Image.fromarray((np.clip(rgb, 0, 1) * 255).astype(np.uint8)).save(path)


def make_lighthouse_plaster():
    """Weathered salt-stained whitewashed lighthouse plaster with rust streaks & exposed dark patches."""
    size = 1024
    n1 = fbm(size, size, 5, 6, seed=101)
    n2 = fbm(size, size, 6, 16, seed=102)
    streaks = value_noise_2d(size, size, 6, 64, seed=103) * 0.6 + value_noise_2d(size, size, 12, 128, seed=104) * 0.4
    y_grad = np.linspace(0, 1, size)[:, None]

    base = np.zeros((size, size, 3), dtype=np.float32)
    base[..., 0] = 0.76 + (n1 - 0.5) * 0.16
    base[..., 1] = 0.74 + (n1 - 0.5) * 0.15
    base[..., 2] = 0.70 + (n1 - 0.5) * 0.14

    peel = np.clip((n2 * 0.7 + n1 * 0.3 - 0.57) * 5.2, 0, 1)
    rust = np.clip((streaks * 0.65 + n2 * 0.35 - 0.55) * 3.8, 0, 1) * (0.4 + 0.6 * (1.0 - y_grad))

    base[..., 0] = base[..., 0] * (1 - peel * 0.65) + 0.24 * peel * 0.65
    base[..., 1] = base[..., 1] * (1 - peel * 0.68) + 0.20 * peel * 0.68
    base[..., 2] = base[..., 2] * (1 - peel * 0.72) + 0.17 * peel * 0.72

    base[..., 0] = base[..., 0] * (1 - rust * 0.55) + 0.38 * rust * 0.55
    base[..., 1] = base[..., 1] * (1 - rust * 0.62) + 0.22 * rust * 0.62
    base[..., 2] = base[..., 2] * (1 - rust * 0.70) + 0.14 * rust * 0.70

    damp = np.clip((y_grad - 0.72) * 3.0, 0, 1)
    base *= (1.0 - damp * 0.38)

    Image.fromarray((np.clip(base, 0, 1) * 255).astype(np.uint8)).save(
        os.path.join(TEX_DIR, "lighthouse_plaster_albedo.png")
    )
    rough = np.clip(0.68 - damp * 0.28 + peel * 0.18 - streaks * 0.12, 0.24, 0.92)
    Image.fromarray((rough * 255).astype(np.uint8)).save(
        os.path.join(TEX_DIR, "lighthouse_plaster_roughness.png")
    )
    height = n2 * 0.6 - peel * 0.4 + n1 * 0.3
    save_normal_from_height(height, os.path.join(TEX_DIR, "lighthouse_plaster_normal.png"), strength=4.8)


def make_coastal_rock():
    """
    Rebuilt weathered coastal slate/granite cliff rock:
    - Readable cool grey-blue mineral tone (0.24..0.52) with crisp fractured strata & lighter quartz/salt ridges
    - Deep crevice AO for sculpted 3D relief
    - Subtle olive-emerald coastal lichen/moss patches
    - Realistic damp-vs-dry roughness contrast so moonlight & lantern light carve sharp rock facets!
    """
    size = 1024
    ridged = ridged_fbm(size, size, 5, 6, seed=211)
    detail = fbm(size, size, 6, 14, seed=212)
    # Layered coastal slate bedding strata (tilted slightly)
    y = np.linspace(0, 1, size)[:, None]
    x = np.linspace(0, 1, size)[None, :]
    strata_raw = value_noise_2d(size, size, 32, 7, seed=213)
    strata = np.sin((y * 16.0 + x * 2.5 + detail * 2.4) * math.pi) * 0.5 + 0.5
    strata = strata * 0.55 + strata_raw * 0.45

    # Sharp fracture crevices
    crack_src = np.abs(fbm(size, size, 5, 9, seed=214) - 0.5)
    crevices = np.clip(1.0 - crack_src * 15.0, 0, 1)

    height = ridged * 0.48 + strata * 0.28 + detail * 0.24 - crevices * 0.42

    col = np.zeros((size, size, 3), dtype=np.float32)
    # Readable weathered slate-granite mid-tones (NEVER pitch black!)
    v = 0.20 + np.clip(height, 0, 1) * 0.34
    col[..., 0] = v * 0.86
    col[..., 1] = v * 0.94
    col[..., 2] = v * 1.06

    # Lighter mineral/salt-weathered highlight veins on exposed ridges
    vein = np.clip((ridged - 0.62) * 3.6, 0, 1) * (1.0 - crevices)
    col[..., 0] = col[..., 0] * (1 - vein * 0.45) + 0.54 * vein * 0.45
    col[..., 1] = col[..., 1] * (1 - vein * 0.45) + 0.58 * vein * 0.45
    col[..., 2] = col[..., 2] * (1 - vein * 0.45) + 0.62 * vein * 0.45

    # Subtle weathered coastal moss & sea-lichen pockets
    moss = np.clip((detail - 0.58) * 4.5 * (1.0 - crevices), 0, 1) * 0.36
    col[..., 0] = col[..., 0] * (1 - moss) + 0.16 * moss
    col[..., 1] = col[..., 1] * (1 - moss) + 0.26 * moss
    col[..., 2] = col[..., 2] * (1 - moss) + 0.15 * moss

    # Deep crevice ambient occlusion
    col *= (1.0 - crevices[..., None] * 0.62)

    Image.fromarray((np.clip(col, 0, 1) * 255).astype(np.uint8)).save(
        os.path.join(TEX_DIR, "rock_albedo.png")
    )
    # Wet slate specular variation: damp smooth faces (0.34) + rough fractured edges (0.78)
    rough = np.clip(0.36 + (1.0 - strata) * 0.26 + crevices * 0.30 - vein * 0.14, 0.22, 0.90)
    Image.fromarray((rough * 255).astype(np.uint8)).save(
        os.path.join(TEX_DIR, "rock_roughness.png")
    )
    save_normal_from_height(height, os.path.join(TEX_DIR, "rock_normal.png"), strength=9.5)


def make_wood_planks(name, tint=(0.42, 0.27, 0.16), planks=8, wet=False, seed=300):
    """Realistic rustic timber planks with fine wood grain, knots, plank seams, and wear."""
    size = 1024
    grain = (
        value_noise_2d(size, size, 96, 8, seed=seed) * 0.52
        + value_noise_2d(size, size, 240, 20, seed=seed + 1) * 0.36
        + fbm(size, size, 4, 8, seed=seed + 2) * 0.12
    )
    y = np.arange(size)[:, None]
    plank_h = size // planks
    plank_idx = y // plank_h
    seam = ((y % plank_h) < 5) | ((y % plank_h) > plank_h - 4)

    r = np.random.default_rng(seed + 10)
    plank_var = r.uniform(0.76, 1.18, size=planks + 2)[plank_idx]

    col = np.zeros((size, size, 3), dtype=np.float32)
    g = (0.70 + grain * 0.55) * plank_var
    col[..., 0] = tint[0] * g
    col[..., 1] = tint[1] * g
    col[..., 2] = tint[2] * g
    col[seam[:, 0], :] *= 0.20

    Image.fromarray((np.clip(col, 0, 1) * 255).astype(np.uint8)).save(
        os.path.join(TEX_DIR, f"{name}_albedo.png")
    )
    base_r = 0.32 if wet else 0.64
    rough = np.clip(base_r + (0.5 - grain) * 0.24 + seam.astype(np.float32) * 0.25, 0.18, 0.95)
    Image.fromarray((rough * 255).astype(np.uint8)).save(
        os.path.join(TEX_DIR, f"{name}_roughness.png")
    )
    height = grain * 0.42 - seam.astype(np.float32) * 0.85
    save_normal_from_height(height, os.path.join(TEX_DIR, f"{name}_normal.png"), strength=5.2)


def make_roof_shingles():
    """Dark wet coastal slate roof shingles."""
    size = 512
    n = fbm(size, size, 4, 8, seed=401)
    img = np.zeros((size, size, 3), dtype=np.float32)
    height = np.zeros((size, size), dtype=np.float32)
    rows, cols = 12, 10
    rh, cw = size // rows, size // cols
    r = np.random.default_rng(402)
    for row in range(rows):
        offset = (cw // 2) if (row % 2 == 1) else 0
        for col in range(-1, cols + 1):
            y0, y1 = row * rh, min(size, (row + 1) * rh)
            x0, x1 = max(0, col * cw + offset), min(size, (col + 1) * cw + offset)
            if x1 <= x0:
                continue
            shade = r.uniform(0.11, 0.20)
            img[y0:y1, x0:x1, 0] = shade * 0.86
            img[y0:y1, x0:x1, 1] = shade * 0.95
            img[y0:y1, x0:x1, 2] = shade * 1.12
            height[y0:y1, x0:x1] = np.linspace(0.2, 0.9, y1 - y0)[:, None]
            img[y0:y0 + 3, x0:x1] *= 0.25
            img[y0:y1, x0:min(size, x0 + 2)] *= 0.30
            height[y0:y0 + 3, x0:x1] = 0.0
    img *= (0.85 + n[..., None] * 0.3)
    Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)).save(
        os.path.join(TEX_DIR, "roof_slate_albedo.png")
    )
    rough = np.clip(0.26 + (1 - n) * 0.26, 0.16, 0.70)
    Image.fromarray((rough * 255).astype(np.uint8)).save(
        os.path.join(TEX_DIR, "roof_slate_roughness.png")
    )
    save_normal_from_height(height + n * 0.15, os.path.join(TEX_DIR, "roof_slate_normal.png"), strength=5.5)


def make_wicker():
    """Authentic woven dark brown willow basket weave texture."""
    size = 512
    x = np.linspace(0, 28 * math.pi, size)[None, :]
    y = np.linspace(0, 18 * math.pi, size)[:, None]
    weave_h = np.sin(y) * 0.5 + 0.5
    weave_v = np.sin(x + (np.floor(y / math.pi) % 2) * math.pi) * 0.5 + 0.5
    h = weave_h * 0.65 + weave_v * 0.35
    fuzz = fbm(size, size, 4, 16, seed=450)
    col = np.zeros((size, size, 3), dtype=np.float32)
    v = 0.14 + h * 0.22 + (fuzz - 0.5) * 0.08
    col[..., 0] = v * 1.20
    col[..., 1] = v * 0.72
    col[..., 2] = v * 0.34
    Image.fromarray((np.clip(col, 0, 1) * 255).astype(np.uint8)).save(
        os.path.join(TEX_DIR, "wicker_albedo.png")
    )
    save_normal_from_height(h * 0.8 + fuzz * 0.2, os.path.join(TEX_DIR, "wicker_normal.png"), strength=6.0)


def make_plaid_blanket():
    """Warm crimson, cream, and deep navy Scottish tartan plaid wool blanket (matching Ref 2)."""
    size = 512
    x = np.arange(size)[None, :] % 128
    y = np.arange(size)[:, None] % 128
    weave = ((np.arange(size)[:, None] + np.arange(size)[None, :]) % 2 == 0).astype(np.float32)

    col = np.zeros((size, size, 3), dtype=np.float32)
    col[..., 0] = 0.38
    col[..., 1] = 0.06
    col[..., 2] = 0.07

    navy_x = (x >= 16) & (x < 48)
    navy_y = (y >= 16) & (y < 48)
    for mask in (navy_x, navy_y):
        m = np.broadcast_to(mask, (size, size))
        col[m] = col[m] * 0.42 + np.array([0.04, 0.06, 0.10]) * 0.58

    cream_x = ((x >= 56) & (x < 68)) | ((x >= 100) & (x < 106))
    cream_y = ((y >= 56) & (y < 68)) | ((y >= 100) & (y < 106))
    for mask in (cream_x, cream_y):
        m = np.broadcast_to(mask, (size, size))
        col[m] = col[m] * 0.35 + np.array([0.74, 0.66, 0.52]) * 0.65

    gold_x = (x >= 30) & (x < 34)
    gold_y = (y >= 30) & (y < 34)
    for mask in (gold_x, gold_y):
        m = np.broadcast_to(mask, (size, size))
        col[m] = col[m] * 0.4 + np.array([0.62, 0.42, 0.16]) * 0.6

    fuzz = fbm(size, size, 4, 32, seed=501)
    col *= (0.84 + weave[..., None] * 0.08 + (fuzz[..., None] - 0.5) * 0.18)

    Image.fromarray((np.clip(col, 0, 1) * 255).astype(np.uint8)).save(
        os.path.join(TEX_DIR, "plaid_albedo.png")
    )
    save_normal_from_height(fuzz * 0.5 + weave * 0.3, os.path.join(TEX_DIR, "plaid_normal.png"), strength=2.8)


def make_vintage_rug():
    """
    Heavily aged, finely woven antique Persian rug (matching Ref 2's soft muted distressed tapestry!).
    Replaces sharp cartoon vectors with intricate worn floral/geometric weave & subtle fiber grain.
    """
    size = 1024
    img = Image.new("RGB", (size, size), (68, 34, 28))
    draw = ImageDraw.Draw(img)

    # Muted antique borders
    borders = [
        (16, (28, 34, 44), 24),
        (46, (132, 98, 62), 10),
        (64, (84, 34, 28), 34),
        (106, (148, 118, 82), 8),
        (122, (34, 42, 52), 18),
        (148, (124, 92, 60), 6),
    ]
    for pad, c, w in borders:
        draw.rectangle([pad, pad, size - pad, size - pad], outline=c, width=w)

    # Intricate fine woven rosette pattern across borders & field
    for i in range(82, size - 82, 36):
        for (px, py) in [(i, 82), (i, size - 82), (82, i), (size - 82, i)]:
            draw.polygon([(px, py - 9), (px + 9, py), (px, py + 9), (px - 9, py)], fill=(154, 124, 84))
            draw.ellipse([px - 4, py - 4, px + 4, py + 4], fill=(42, 46, 56))

    # Field micro-lattice motifs
    for gx in range(180, size - 180, 48):
        for gy in range(180, size - 180, 48):
            draw.polygon([(gx, gy - 12), (gx + 12, gy), (gx, gy + 12), (gx - 12, gy)], outline=(126, 94, 62))
            draw.ellipse([gx - 4, gy - 4, gx + 4, gy + 4], fill=(138, 108, 74))

    # Aged layered central medallion
    cx, cy = size // 2, size // 2
    draw.polygon([(cx, 210), (size - 210, cy), (cx, size - 210), (210, cy)], fill=(36, 40, 50), outline=(148, 118, 78))
    draw.polygon([(cx, 270), (size - 270, cy), (cx, size - 270), (270, cy)], fill=(88, 38, 30), outline=(156, 128, 88))
    draw.polygon([(cx, 345), (size - 345, cy), (cx, size - 345), (345, cy)], fill=(134, 102, 66), outline=(42, 34, 28))

    # Soften vector edges slightly to mimic hand-knotted wool pile
    img = img.filter(ImageFilter.GaussianBlur(radius=1.6))

    arr = np.asarray(img, dtype=np.float32) / 255.0
    wear = fbm(size, size, 6, 10, seed=601)
    fine_knots = value_noise_2d(size, size, 256, 256, seed=602)
    # Desaturate & fade patches authentically like a 40-year-old coastal cottage rug
    luma = arr[..., 0:1] * 0.299 + arr[..., 1:2] * 0.587 + arr[..., 2:3] * 0.114
    fade = np.clip((wear - 0.35) * 1.4, 0, 0.72)[..., None]
    arr = arr * (1 - fade * 0.55) + (luma * 0.78 + 0.08) * (fade * 0.55)
    arr *= (0.72 + fine_knots[..., None] * 0.36)

    Image.fromarray((np.clip(arr, 0, 1) * 255).astype(np.uint8)).save(
        os.path.join(TEX_DIR, "rug_albedo.png")
    )
    save_normal_from_height(fine_knots * 0.65 + wear * 0.35, os.path.join(TEX_DIR, "rug_normal.png"), strength=3.2)


def make_leather():
    """Rich worn brown cognac leather with creases & patina."""
    size = 512
    n1 = fbm(size, size, 5, 6, seed=701)
    pebble = fbm(size, size, 4, 48, seed=702)
    col = np.zeros((size, size, 3), dtype=np.float32)
    col[..., 0] = 0.24 + n1 * 0.13 + (pebble - 0.5) * 0.04
    col[..., 1] = 0.12 + n1 * 0.07 + (pebble - 0.5) * 0.03
    col[..., 2] = 0.06 + n1 * 0.035 + (pebble - 0.5) * 0.02
    Image.fromarray((np.clip(col, 0, 1) * 255).astype(np.uint8)).save(
        os.path.join(TEX_DIR, "leather_albedo.png")
    )
    rough = np.clip(0.32 + (1 - n1) * 0.26 + (pebble - 0.5) * 0.08, 0.18, 0.72)
    Image.fromarray((rough * 255).astype(np.uint8)).save(
        os.path.join(TEX_DIR, "leather_roughness.png")
    )
    save_normal_from_height(n1 * 0.4 + pebble * 0.6, os.path.join(TEX_DIR, "leather_normal.png"), strength=3.0)


def make_knit_pillow():
    """Cream cable-knit wool cushion texture."""
    size = 512
    x = np.linspace(0, 16 * math.pi, size)[None, :]
    y = np.linspace(0, 20 * math.pi, size)[:, None]
    cable = 0.5 + 0.35 * np.sin(x) * np.cos(y * 0.5) + 0.15 * np.sin(x * 3 + y * 2)
    fuzz = fbm(size, size, 4, 24, seed=750)
    h = np.clip(cable * 0.75 + fuzz * 0.25, 0, 1)
    col = np.stack([0.66 + h * 0.18, 0.58 + h * 0.16, 0.45 + h * 0.14], axis=-1)
    Image.fromarray((np.clip(col, 0, 1) * 255).astype(np.uint8)).save(
        os.path.join(TEX_DIR, "knit_albedo.png")
    )
    save_normal_from_height(h, os.path.join(TEX_DIR, "knit_normal.png"), strength=5.0)


def make_nautical_chart():
    """Aged parchment nautical chart with compass rose and coastline."""
    size = 512
    n = fbm(size, size, 4, 6, seed=801)
    base = np.stack([0.74 - n * 0.14, 0.65 - n * 0.15, 0.48 - n * 0.15], axis=-1)
    img = Image.fromarray((np.clip(base, 0, 1) * 255).astype(np.uint8))
    draw = ImageDraw.Draw(img)
    ink = (52, 40, 30)
    faint = (112, 92, 68)
    draw.rectangle([18, 18, size - 18, size - 18], outline=ink, width=3)
    draw.rectangle([26, 26, size - 26, size - 26], outline=faint, width=1)
    cx, cy = 340, 185
    for a in range(0, 360, 22):
        rad = math.radians(a)
        draw.line([(cx, cy), (cx + math.cos(rad) * 400, cy + math.sin(rad) * 400)], fill=faint, width=1)
    draw.ellipse([cx - 38, cy - 38, cx + 38, cy + 38], outline=ink, width=2)
    draw.polygon([(cx, cy - 48), (cx + 10, cy), (cx, cy + 48), (cx - 10, cy)], fill=ink)
    draw.polygon([(cx - 48, cy), (cx, cy + 10), (cx + 48, cy), (cx, cy - 10)], fill=ink)
    coast = [(40, 380), (90, 320), (140, 340), (175, 250), (220, 270), (210, 350), (275, 390), (240, 460), (40, 460)]
    draw.polygon(coast, fill=(165, 142, 106), outline=ink)
    img.save(os.path.join(TEX_DIR, "nautical_chart_albedo.png"))


if __name__ == "__main__":
    make_lighthouse_plaster()
    make_coastal_rock()
    make_wood_planks("wood_exterior", tint=(0.28, 0.21, 0.15), planks=8, wet=True, seed=301)
    make_wood_planks("wood_interior", tint=(0.32, 0.21, 0.12), planks=7, wet=False, seed=302)
    make_wood_planks("wood_floor", tint=(0.26, 0.17, 0.095), planks=10, wet=False, seed=303)
    make_wood_planks("wood_dark", tint=(0.20, 0.13, 0.075), planks=6, wet=False, seed=304)
    make_roof_shingles()
    make_wicker()
    make_plaid_blanket()
    make_vintage_rug()
    make_leather()
    make_knit_pillow()
    make_nautical_chart()
    print("Regenerated all upgraded PBR textures!")
