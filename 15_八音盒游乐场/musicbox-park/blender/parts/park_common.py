"""Small props shared by the park modules (visitors, lamps, trees, benches)."""
import math

from lib import core
from lib.core import PI, TAU
from lib.materials import M

PAINTS = ['red', 'yellow', 'blue', 'mint', 'pink', 'lavender', 'coral', 'cream']
BULBS = ['bulb_warm', 'bulb_red', 'bulb_yellow', 'bulb_green', 'bulb_blue', 'bulb_pink']
COATS = ['coat_red', 'coat_blue', 'coat_green', 'coat_yellow', 'coat_dark', 'coat_pink', 'coat_white', 'coat_purple']

_SRC = {}


def polar(r, a, z=0.0):
    return (r * math.cos(a), r * math.sin(a), z)


class Frame:
    """Places local offsets on a prop that is rotated about Z."""

    def __init__(self, x, y, z=0.0, rot=0.0):
        self.x, self.y, self.z = x, y, z
        self.c, self.s, self.rot = math.cos(rot), math.sin(rot), rot

    def __call__(self, lx, ly, lz=0.0):
        return (self.x + lx * self.c - ly * self.s, self.y + lx * self.s + ly * self.c, self.z + lz)


def source(key, build):
    """Build (once) a shared mesh that instances are made from."""
    if key not in _SRC:
        _SRC[key] = core.join('src_' + key, build())
    return _SRC[key]


def cleanup():
    """Drop the unparented source objects; their meshes live on through the instances."""
    for ob in [o for o in bpy_objects() if o.name.startswith('src_')]:
        core.remove(ob)
    _SRC.clear()


def bpy_objects():
    import bpy
    return bpy.data.objects


def figure_parts(coat='coat_red', hat='red', scarf='cream', s=1.0, balloon=None):
    """A 5 mm visitor: bell-shaped coat, head, woolly hat, scarf, boots."""
    p = [
        core.lathe('coat', [(0.0009 * s, 0.0), (0.0017 * s, 0.0012 * s), (0.0014 * s, 0.0033 * s), (0.0006 * s, 0.0040 * s)],
                   mat=M(coat), segs=10),
        core.sphere('head', 0.00078 * s, loc=(0, 0, 0.0044 * s), mat=M('skin'), segs=10, rings=6),
        core.sphere('hat', 0.00086 * s, loc=(0, 0, 0.0047 * s), mat=M(hat), segs=10, rings=6, scale=(1, 1, 0.85)),
        core.ico('pom', 0.00032 * s, loc=(0, 0, 0.0055 * s), mat=M('white'), sub=1),
        core.torus('scarf', 0.00072 * s, 0.00027 * s, loc=(0, 0, 0.0038 * s), mat=M(scarf), seg=10, tube=5),
        core.cyl('bootL', 0.00034 * s, 0.0010 * s, loc=(-0.0005 * s, 0, 0.0005 * s), mat=M('black'), segs=6),
        core.cyl('bootR', 0.00034 * s, 0.0010 * s, loc=(0.0005 * s, 0, 0.0005 * s), mat=M('black'), segs=6),
    ]
    if balloon:
        p.append(core.tube('string', [(0.0012 * s, 0, 0.0030 * s), (0.0016 * s, 0, 0.0100 * s)], 0.00009,
                           mat=M('white'), segs=4))
        p.append(core.sphere('balloon', 0.0017, loc=(0.0016 * s, 0, 0.0112), mat=M(balloon), segs=10, rings=8,
                             scale=(1, 1, 1.15)))
    return p


def figure_src(i, s=1.0, balloon=None):
    coat = COATS[i % len(COATS)]
    hat = PAINTS[(i * 3 + 1) % 6]
    scarf = ('cream', 'red', 'yellow', 'white')[i % 4]
    return source(f'fig_{i}_{s}_{balloon}', lambda: figure_parts(coat, hat, scarf, s, balloon))


def rider_parts(coat='coat_blue', hat='red', z=0.0):
    """Just the upper body, for seats on the rides."""
    return [
        core.lathe('rider', [(0.0009, z), (0.0013, z + 0.0014), (0.0006, z + 0.0030)], mat=M(coat), segs=8),
        core.sphere('head', 0.00074, loc=(0, 0, z + 0.0036), mat=M('skin'), segs=8, rings=5),
        core.sphere('hat', 0.0008, loc=(0, 0, z + 0.0039), mat=M(hat), segs=8, rings=5, scale=(1, 1, 0.85)),
    ]


def lamp(parts, x, y, z=0.0, h=0.017):
    parts.append(core.cyl('lampbase', 0.0011, 0.0012, loc=(x, y, z + 0.0006), mat=M('iron'), segs=8))
    parts.append(core.cyl('lamppost', 0.00035, h, loc=(x, y, z + h / 2), mat=M('iron'), segs=6))
    parts.append(core.sphere('lampglow', 0.0010, loc=(x, y, z + h + 0.0006), mat=M('bulb_warm'), segs=8, rings=6))
    parts.append(core.cyl('lampcap', 0.0013, 0.0008, loc=(x, y, z + h + 0.0018), mat=M('brass'), segs=8, r2=0.0003))


def pine(parts, x, y, z=0.0, h=0.016, r=0.0052, dark=False):
    parts.append(core.cyl('trunk', 0.0007, h * 0.26, loc=(x, y, z + h * 0.13), mat=M('wood_light'), segs=6))
    for i in range(3):
        rr = r * (1 - 0.3 * i)
        z0 = z + h * (0.18 + 0.26 * i)
        hh = h * 0.46
        parts.append(core.cyl('tier', rr, hh, loc=(x, y, z0 + hh / 2), mat=M('green_dark' if dark else 'green'),
                              segs=10, r2=0.0002))
        parts.append(core.cyl('snowcap', rr * 0.6, hh * 0.5, loc=(x, y, z0 + hh * 0.8), mat=M('snow'), segs=10,
                              r2=0.0001))


def bench(parts, x, y, rot=0.0, z=0.0):
    f = Frame(x, y, z, rot)
    parts.append(core.box('seat', (0.0095, 0.0030, 0.0006), loc=f(0, 0, 0.0024), rot=(0, 0, f.rot), mat=M('wood_light'),
                          bevel=0.0002))
    parts.append(core.box('back', (0.0095, 0.0006, 0.0030), loc=f(0, 0.0015, 0.0042), rot=(0, 0, f.rot),
                          mat=M('wood_light'), bevel=0.0002))
    for lx in (-0.0038, 0.0038):
        parts.append(core.box('leg', (0.0006, 0.0028, 0.0022), loc=f(lx, 0, 0.0011), rot=(0, 0, f.rot), mat=M('iron')))


def string_lights(parts, p0, p1, n=7, sag=0.003, phase=0):
    pts = []
    for i in range(n + 1):
        t = i / n
        pts.append((p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t,
                    p0[2] + (p1[2] - p0[2]) * t - sag * 4 * t * (1 - t)))
    parts.append(core.tube('wire', pts, 0.00018, mat=M('black'), segs=4, cap=False))
    for i in range(1, n):
        x, y, z = pts[i]
        parts.append(core.ico('bulb', 0.00075, loc=(x, y, z - 0.0008), mat=M(BULBS[(i + phase) % len(BULBS)]), sub=1))


def slab(parts, x, y, rot=0.0, w=0.010, d=0.008, mat='stone'):
    parts.append(core.box('slab', (w, d, 0.0007), loc=(x, y, 0.00035), rot=(0, 0, rot), mat=M(mat), bevel=0.0003))


def bow(parts, x, y, z, rot=0.0, s=1.0, c='red', vertical=False):
    """A small ribbon bow. Flat on a surface by default (tails toward local -Y); `vertical` stands it up on a
    wall facing local -Y with the tails hanging down."""
    f = Frame(x, y, z, rot)
    for sx in (-1, 1):
        if vertical:
            parts.append(core.sphere('bowloop', 0.0011 * s, loc=f(sx * 0.0011 * s, 0, 0), rot=(0, 0, f.rot), mat=M(c),
                                     segs=8, rings=5, scale=(1.3, 0.4, 0.8)))
            parts.append(core.box('bowtail', (0.0006 * s, 0.0002 * s, 0.0019 * s), loc=f(sx * 0.0005 * s, 0, -0.0013 * s),
                                  rot=(0, sx * 0.3, f.rot), mat=M(c)))
        else:
            parts.append(core.sphere('bowloop', 0.0011 * s, loc=f(sx * 0.0011 * s, 0, 0), rot=(0, 0, f.rot), mat=M(c),
                                     segs=8, rings=5, scale=(1.3, 0.7, 0.8)))
            parts.append(core.box('bowtail', (0.0006 * s, 0.0019 * s, 0.0002 * s), loc=f(sx * 0.0005 * s, -0.0013 * s, -0.0002 * s),
                                  rot=(0, 0, f.rot + sx * 0.3), mat=M(c)))
    parts.append(core.sphere('bowknot', 0.0005 * s, loc=f(0, 0, 0), mat=M(c), segs=6, rings=4))


def gift(parts, x, y, s=0.004, c='red', rc='gold', z=0.0, rot=0.0):
    parts.append(core.box('gift', (s, s, s), loc=(x, y, z + s / 2), rot=(0, 0, rot), mat=M(c), bevel=0.0003))
    for k in (0, PI / 2):
        parts.append(core.box('ribbon', (s * 1.04, s * 0.22, s * 1.04), loc=(x, y, z + s / 2), rot=(0, 0, rot + k),
                              mat=M(rc)))
    f = Frame(x, y, z + s, rot)
    for sx in (-1, 1):
        parts.append(core.sphere('giftbow', 0.00042 * s / 0.004, loc=f(sx * 0.0007, 0, 0.0002), rot=(0, 0, rot), mat=M(rc),
                                 segs=6, rings=4, scale=(1.4, 0.8, 0.8)))


def candy_pole(parts, x, y, h=0.022, r=0.0006, n=6, z=0.0):
    seg = h / n
    for i in range(n):
        parts.append(core.cyl('candy', r, seg, loc=(x, y, z + seg * (i + 0.5)), mat=M('red' if i % 2 == 0 else 'white'),
                              segs=8))


def bush(parts, x, y, r=0.005, z=0.0):
    parts.append(core.sphere('bush', r, loc=(x, y, z + r * 0.42), mat=M('green_dark'), segs=10, rings=6, scale=(1, 1, 0.7)))
    parts.append(core.sphere('bushsnow', r * 0.8, loc=(x, y, z + r * 0.70), mat=M('snow'), segs=10, rings=5,
                             scale=(1, 1, 0.42)))


def santa(parts, x, y, rot=0.0, s=0.9):
    """Father Christmas, about 13 mm tall: fur-trimmed red coat, belt, beard, hat and a gift sack. Faces local -Y."""
    f = Frame(x, y, 0.0, rot)
    r = (0, 0, f.rot)

    def L(lx, ly, lz):
        return f(lx * s, ly * s, lz * s)

    for sx in (-1, 1):
        parts.append(core.cyl('boot', 0.0011 * s, 0.0014 * s, loc=L(sx * 0.0012, 0, 0.0007), mat=M('black'), segs=8))
        parts.append(core.cyl('leg', 0.0009 * s, 0.0022 * s, loc=L(sx * 0.0012, 0, 0.0024), mat=M('red'), segs=8))
    parts.append(core.lathe('coat', [(0.0012 * s, 0.0030 * s), (0.0034 * s, 0.0034 * s), (0.0036 * s, 0.0050 * s),
                                     (0.0028 * s, 0.0078 * s), (0.0014 * s, 0.0090 * s)], loc=(x, y, 0), rot=r,
                            mat=M('red'), segs=14))
    parts.append(core.torus('hem', 0.0035 * s, 0.0006 * s, loc=L(0, 0, 0.0034), mat=M('fur'), seg=16, tube=6))
    parts.append(core.torus('belt', 0.0031 * s, 0.0005 * s, loc=L(0, 0, 0.0056), mat=M('black'), seg=16, tube=6))
    parts.append(core.box('buckle', (0.0013 * s, 0.0004 * s, 0.0010 * s), loc=L(0, -0.0033, 0.0056), rot=r, mat=M('gold')))
    parts.append(core.torus('collar', 0.0015 * s, 0.0005 * s, loc=L(0, 0, 0.0088), mat=M('fur'), seg=12, tube=6))
    parts.append(core.sphere('head', 0.0014 * s, loc=L(0, 0, 0.0098), mat=M('skin'), segs=10, rings=6))
    parts.append(core.sphere('beard', 0.0013 * s, loc=L(0, -0.0008, 0.0090), mat=M('fur'), segs=10, rings=6,
                             scale=(1.05, 0.8, 1.15)))
    parts.append(core.sphere('nose', 0.0003 * s, loc=L(0, -0.0015, 0.0099), mat=M('coral'), segs=6, rings=4))
    for ex in (-0.0005, 0.0005):
        parts.append(core.ico('seye', 0.00022 * s, loc=L(ex, -0.0013, 0.0102), mat=M('black'), sub=1))
    parts.append(core.cyl('hatbrim', 0.0016 * s, 0.0006 * s, loc=L(0, 0, 0.0106), mat=M('fur'), segs=12))
    parts.append(core.cyl('hat', 0.0014 * s, 0.0030 * s, loc=L(0, 0.0002, 0.0122), rot=(-0.25, 0, f.rot), mat=M('red'),
                          segs=12, r2=0.0004))
    parts.append(core.sphere('pom', 0.0006 * s, loc=L(0, 0.0006, 0.0137), mat=M('fur'), segs=8, rings=5))
    parts.append(core.tube('armL', [L(-0.0026, 0, 0.0080), L(-0.0042, -0.0006, 0.0086), L(-0.0048, -0.0012, 0.0106)],
                           0.0008 * s, mat=M('red'), segs=8))
    parts.append(core.sphere('mittenL', 0.0008 * s, loc=L(-0.0048, -0.0012, 0.0110), mat=M('fur'), segs=8, rings=5))
    # warm little brass lantern held up in Santa's hand
    parts.append(core.sphere('slamp', 0.0009 * s, loc=L(-0.0052, -0.0018, 0.0095), mat=M('bulb_warm'), segs=8, rings=5))
    parts.append(core.cyl('slampcap', 0.0011 * s, 0.0006 * s, loc=L(-0.0052, -0.0018, 0.0105), mat=M('gold'), segs=8, r2=0.0003 * s))
    parts.append(core.tube('armR', [L(0.0026, 0, 0.0080), L(0.0040, -0.0004, 0.0066), L(0.0044, -0.0010, 0.0052)],
                           0.0008 * s, mat=M('red'), segs=8))
    parts.append(core.sphere('mittenR', 0.0008 * s, loc=L(0.0044, -0.0010, 0.0048), mat=M('fur'), segs=8, rings=5))
    parts.append(core.sphere('sack', 0.0030 * s, loc=L(0.0058, 0.0006, 0.0028), mat=M('burlap'), segs=12, rings=8,
                             scale=(1, 1, 0.9)))
    parts.append(core.cyl('sackneck', 0.0009 * s, 0.0012 * s, loc=L(0.0058, 0.0006, 0.0056), mat=M('burlap'), segs=8,
                          r2=0.0014))
    parts.append(core.box('sackgift', (0.0016 * s, 0.0016 * s, 0.0016 * s), loc=L(0.0064, 0.0006, 0.0064),
                          rot=(0.3, 0.2, f.rot), mat=M('mint'), bevel=0.0002))


def gingerbread(parts, x, y, rot=0.0):
    """A little gingerbread house with glowing windows; the door faces local -Y."""
    f = Frame(x, y, 0.0, rot)
    r = (0, 0, f.rot)
    W, D, H = 0.0200, 0.0150, 0.0105
    parts.append(core.box('gb', (W, D, H), loc=f(0, 0, H / 2), rot=r, mat=M('ginger'), bevel=0.0006))
    parts.append(core.prism('gable', [(-D / 2, 0.0), (D / 2, 0.0), (0.0, 0.0062)], W * 0.98, loc=f(0, 0, H),
                            rot=(PI / 2, 0, f.rot + PI / 2), mat=M('ginger')))
    for sy in (-1, 1):
        # Negative sign tilts the outer eaves DOWNWARD into a proper pitched A-frame roof (^)
        parts.append(core.box('gbroof', (W * 1.14, D * 0.74, 0.0012), loc=f(0, sy * D * 0.31, H + 0.0028),
                              rot=(-sy * 0.62, 0, f.rot), mat=M('ginger'), bevel=0.0003))
        # frosted white icing blanket resting snugly on top of the pitched roof slopes
        parts.append(core.box('gbfrost', (W * 1.06, D * 0.66, 0.0009), loc=f(0, sy * D * 0.30, H + 0.0036),
                              rot=(-sy * 0.62, 0, f.rot), mat=M('fur'), bevel=0.00035))
        parts.append(core.tube('icing', [f(-W * 0.57, sy * D * 0.63, H - 0.0002), f(W * 0.57, sy * D * 0.63, H - 0.0002)],
                               0.00075, mat=M('fur'), segs=6))
        for i in range(6):
            parts.append(core.sphere('gumdrop', 0.00075, loc=f(-W * 0.45 + i * W * 0.18, sy * D * 0.60, H + 0.0004),
                                     mat=M(PAINTS[(i + (0 if sy < 0 else 3)) % len(PAINTS)]), segs=8, rings=5))
            # scalloped icing drips under the eaves
            parts.append(core.sphere('icicle', 0.00055, loc=f(-W * 0.45 + i * W * 0.18, sy * D * 0.63, H - 0.0008),
                                     mat=M('fur'), segs=6, rings=4, scale=(1, 1, 1.4)))
        # roof candy buttons sitting flush on the frosted pitched roof slope
        for i in range(4):
            parts.append(core.sphere('rcandy', 0.00068, loc=f(-W * 0.34 + i * W * 0.22, sy * D * 0.30, H + 0.0044),
                                     mat=M(PAINTS[(i * 2 + (1 if sy > 0 else 0)) % len(PAINTS)]), segs=8, rings=5))
    parts.append(core.tube('ridge', [f(-W * 0.57, 0, H + 0.0065), f(W * 0.57, 0, H + 0.0065)], 0.0009, mat=M('fur'), segs=6))
    parts.append(core.box('gbdoor', (0.0036, 0.0006, 0.0056), loc=f(0, -D / 2 - 0.0002, 0.0028), rot=r, mat=M('red')))
    parts.append(core.ico('gbknob', 0.0003, loc=f(0.0011, -D / 2 - 0.0006, 0.0028), mat=M('gold'), sub=1))
    # warm porch fairy bulbs flanking the gingerbread door
    for sx in (-1, 1):
        parts.append(core.ico('gbporch', 0.00055, loc=f(sx * 0.0026, -D / 2 - 0.0007, 0.0056), mat=M('bulb_warm'), sub=1))
    for sx in (-1, 1):
        parts.append(core.box('gbwin', (0.0034, 0.0006, 0.0030), loc=f(sx * 0.0062, -D / 2 - 0.0002, 0.0060), rot=r,
                              mat=M('window_warm')))
        parts.append(core.box('gbwinbar', (0.0004, 0.0007, 0.0030), loc=f(sx * 0.0062, -D / 2 - 0.0003, 0.0060), rot=r,
                              mat=M('fur')))
        parts.append(core.box('gbwinbar', (0.0034, 0.0007, 0.0004), loc=f(sx * 0.0062, -D / 2 - 0.0003, 0.0060), rot=r,
                              mat=M('fur')))
        candy_pole(parts, *f(sx * W * 0.46, -D / 2 - 0.0005, 0.0)[:2], h=0.0096, r=0.0005, n=6)
    # warm glowing round gable window on each side wall
    for sx in (-1, 1):
        parts.append(core.cyl('gbgablewin', 0.0017, 0.0007, loc=f(sx * W * 0.495, 0, H + 0.0024), rot=(0, PI / 2, f.rot),
                              mat=M('window_warm'), segs=12))
    parts.append(core.torus('gbwreath', 0.0014, 0.00045, loc=f(0, -D / 2 - 0.0005, 0.0086), rot=(PI / 2, 0, f.rot),
                            mat=M('green'), seg=12, tube=6))
    bow(parts, *f(0, -D / 2 - 0.0009, 0.0072)[:2], 0.0072, rot=f.rot, s=0.7, vertical=True)
    parts.append(core.box('gbchimney', (0.0026, 0.0026, 0.0042), loc=f(0.0055, 0.0020, H + 0.0056), rot=r, mat=M('ginger')))
    parts.append(core.box('gbchimsnow', (0.0034, 0.0034, 0.0010), loc=f(0.0055, 0.0020, H + 0.0079), rot=r, mat=M('snow'), bevel=0.0003))

