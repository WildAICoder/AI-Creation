"""Material palette. Everything is Principled BSDF so it survives the glTF export."""
import os

import bpy
import numpy as np

_M = {}


def srgb(hexstr):
    h = hexstr.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)


def _principled(name, color, rough=0.5, metal=0.0, emit=None, emit_strength=0.0, alpha=1.0,
                coat=0.0, sheen=0.0, double_sided=False, tex=None):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes['Principled BSDF']
    bsdf.inputs['Base Color'].default_value = (*color, 1.0)
    bsdf.inputs['Roughness'].default_value = rough
    bsdf.inputs['Metallic'].default_value = metal
    if emit is not None:
        bsdf.inputs['Emission Color'].default_value = (*emit, 1.0)
        bsdf.inputs['Emission Strength'].default_value = emit_strength
    if alpha < 1.0:
        bsdf.inputs['Alpha'].default_value = alpha
    if coat > 0:
        bsdf.inputs['Coat Weight'].default_value = coat
        bsdf.inputs['Coat Roughness'].default_value = 0.08
    if sheen > 0:
        bsdf.inputs['Sheen Weight'].default_value = sheen
        bsdf.inputs['Sheen Roughness'].default_value = 0.6
    if tex is not None:
        node = m.node_tree.nodes.new('ShaderNodeTexImage')
        node.image = tex
        m.node_tree.links.new(node.outputs['Color'], bsdf.inputs['Base Color'])
    m.use_backface_culling = not double_sided
    return m


# --------------------------------------------------------------------------- wood texture

def _noise(size, cx, cy, rng):
    """Tileable value noise with cx*cy lattice cells (anisotropic when cx != cy)."""
    g = rng.random((cy, cx))
    x = np.linspace(0, cx, size, endpoint=False)
    y = np.linspace(0, cy, size, endpoint=False)
    x0 = np.floor(x).astype(int)
    y0 = np.floor(y).astype(int)
    fx = x - x0
    fy = y - y0
    fx = (fx * fx * (3 - 2 * fx))[None, :]
    fy = (fy * fy * (3 - 2 * fy))[:, None]
    x1 = (x0 + 1) % cx
    y1 = (y0 + 1) % cy
    a = g[np.ix_(y0, x0)]
    b = g[np.ix_(y0, x1)]
    c = g[np.ix_(y1, x0)]
    d = g[np.ix_(y1, x1)]
    return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy


def wood_texture(path, size=1024, seed=7, light='#7d4b2b', dark='#4a2a19'):
    """Tileable walnut-ish grain: growth rings warped by low-frequency noise plus fine streaks.
    Grain runs along +U."""
    rng = np.random.default_rng(seed)
    u = np.linspace(0, 1, size, endpoint=False)[None, :]
    v = np.linspace(0, 1, size, endpoint=False)[:, None]
    warp = _noise(size, 3, 4, rng) - 0.5
    warp2 = _noise(size, 10, 14, rng) - 0.5
    rings = 0.5 + 0.5 * np.sin((v * 46 + warp * 2.4 + warp2 * 0.8) * 2 * np.pi)
    rings = rings ** 1.3
    streak = _noise(size, 5, 220, rng)
    pores = _noise(size, 40, 400, rng)
    t = np.clip(0.34 * rings + 0.40 * streak + 0.20 * pores + 0.10 * (warp2 + 0.5), 0, 1)
    t = t ** 1.1
    lo = np.array([int(dark[i:i + 2], 16) / 255 for i in (1, 3, 5)])
    hi = np.array([int(light[i:i + 2], 16) / 255 for i in (1, 3, 5)])
    rgb = lo[None, None, :] + (hi - lo)[None, None, :] * t[:, :, None]
    rgba = np.concatenate([rgb, np.ones((size, size, 1))], axis=2).astype(np.float32)

    img = bpy.data.images.new('wood', size, size, alpha=False)
    img.pixels.foreach_set(rgba.ravel())
    img.filepath_raw = path
    img.file_format = 'PNG'
    img.save()
    return img


# --------------------------------------------------------------------------- palette

def build(out_dir):
    os.makedirs(out_dir, exist_ok=True)
    wood = wood_texture(os.path.join(out_dir, 'wood.png'))
    P = {
        # structure
        'walnut': dict(color=srgb('#6b3f24'), rough=0.40, tex=wood, coat=0.28),
        'walnut_dark': dict(color=srgb('#3a2216'), rough=0.48, tex=wood),
        'felt': dict(color=srgb('#161d34'), rough=1.0, sheen=0.5),
        'velvet': dict(color=srgb('#101730'), rough=1.0, sheen=0.95),
        'brass': dict(color=srgb('#dfa94e'), rough=0.24, metal=1.0),
        'brass_bright': dict(color=srgb('#efc66a'), rough=0.18, metal=1.0),
        'brass_dark': dict(color=srgb('#9a7433'), rough=0.40, metal=1.0),
        'steel': dict(color=srgb('#989ca5'), rough=0.34, metal=1.0),
        'iron': dict(color=srgb('#26272b'), rough=0.55, metal=0.8),
        'gold': dict(color=srgb('#f2ca62'), rough=0.20, metal=1.0, emit=srgb('#f0c050'), emit_strength=0.45),
        'star_glow': dict(color=srgb('#ffea9e'), rough=0.18, metal=0.65, emit=srgb('#ffd066'), emit_strength=3.2),
        'gold_ornament': dict(color=srgb('#f3c552'), rough=0.14, metal=0.92, coat=0.45),
        'red_ornament': dict(color=srgb('#cf2c2c'), rough=0.16, metal=0.55, coat=0.55),
        # paints
        'cream': dict(color=srgb('#f4ead4'), rough=0.45),
        'white': dict(color=srgb('#f8f5ee'), rough=0.42),
        'coral': dict(color=srgb('#e0554a'), rough=0.42),
        'red': dict(color=srgb('#b92f2f'), rough=0.4),
        'blue': dict(color=srgb('#5f93c2'), rough=0.42),
        'navy': dict(color=srgb('#22304f'), rough=0.45),
        'yellow': dict(color=srgb('#f2b632'), rough=0.42),
        'mint': dict(color=srgb('#79c6a6'), rough=0.42),
        'pink': dict(color=srgb('#ee98a6'), rough=0.42),
        'lavender': dict(color=srgb('#a48ac8'), rough=0.42),
        'teal': dict(color=srgb('#2c8c8c'), rough=0.42),
        'green': dict(color=srgb('#2d6a48'), rough=0.55),
        'green_dark': dict(color=srgb('#1f4a34'), rough=0.6),
        'black': dict(color=srgb('#17181b'), rough=0.5),
        'wood_light': dict(color=srgb('#b98a5a'), rough=0.6),
        'brown': dict(color=srgb('#7a4a2b'), rough=0.75),
        'ginger': dict(color=srgb('#a0622d'), rough=0.8),
        'burlap': dict(color=srgb('#a8824f'), rough=0.95),
        'fur': dict(color=srgb('#fbfaf6'), rough=0.95),
        # ground
        'snow': dict(color=srgb('#e6ebf2'), rough=0.84, sheen=0.22),
        'stone': dict(color=srgb('#b7afa2'), rough=0.92),
        'stone_dark': dict(color=srgb('#8f887d'), rough=0.92),
        'gravel': dict(color=srgb('#7d7a76'), rough=0.95),
        # people
        'skin': dict(color=srgb('#e9b995'), rough=0.6),
        'coat_red': dict(color=srgb('#c8423a'), rough=0.7),
        'coat_blue': dict(color=srgb('#3f6fa8'), rough=0.7),
        'coat_green': dict(color=srgb('#3f8a5c'), rough=0.7),
        'coat_yellow': dict(color=srgb('#e0a82e'), rough=0.7),
        'coat_dark': dict(color=srgb('#2c2f38'), rough=0.7),
        'coat_pink': dict(color=srgb('#e58aa0'), rough=0.7),
        'coat_white': dict(color=srgb('#ecebe6'), rough=0.7),
        'coat_purple': dict(color=srgb('#7a5aa8'), rough=0.7),
        # glass
        'glass': dict(color=srgb('#d6ecf2'), rough=0.06, alpha=0.32, double_sided=True),
        'glass_dark': dict(color=srgb('#22313a'), rough=0.1, alpha=0.55),
        # lights
        'bulb_warm': dict(color=srgb('#ffe2a8'), rough=0.4, emit=srgb('#ffc766'), emit_strength=5.0),
        'bulb_red': dict(color=srgb('#ff8a7a'), rough=0.4, emit=srgb('#ff4a3a'), emit_strength=4.0),
        'bulb_yellow': dict(color=srgb('#ffe58a'), rough=0.4, emit=srgb('#ffc93a'), emit_strength=4.0),
        'bulb_green': dict(color=srgb('#9af0b4'), rough=0.4, emit=srgb('#3ee07a'), emit_strength=3.5),
        'bulb_blue': dict(color=srgb('#9ad0ff'), rough=0.4, emit=srgb('#3aa0ff'), emit_strength=4.0),
        'bulb_pink': dict(color=srgb('#ffb0d0'), rough=0.4, emit=srgb('#ff5fa0'), emit_strength=4.0),
        'sign_glow': dict(color=srgb('#fff1cf'), rough=0.5, emit=srgb('#ffd98f'), emit_strength=1.5),
        'window_warm': dict(color=srgb('#ffe5ad'), rough=0.22, emit=srgb('#ffc35c'), emit_strength=2.6),
        'cabin_glow': dict(color=srgb('#ffdf9e'), rough=0.18, emit=srgb('#ffba54'), emit_strength=2.0),
    }
    for name, kw in P.items():
        _M[name] = _principled(name, **kw)
    return _M


def M(name):
    return _M[name]
