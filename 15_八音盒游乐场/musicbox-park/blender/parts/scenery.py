"""Ground, paths, entrance arch, ticket booth, cocoa cart, station, trees, lamps, fence and festive dressing."""
import math

from lib import core
from lib.core import PI, TAU
from lib.materials import M
from . import park_common as pc

FENCE_R = 0.1215
TREE = (0.082, 0.050)


def _arch(g):
    ax, ay = 0.0, -0.110
    for sx in (-1, 1):
        g.append(core.box('postbase', (0.0062, 0.0062, 0.0030), loc=(ax + sx * 0.015, ay, 0.0015), mat=M('red'), bevel=0.0005))
        g.append(core.cyl('post', 0.0019, 0.024, loc=(ax + sx * 0.015, ay, 0.012), mat=M('cream'), segs=12))
        g.append(core.torus('postcollar', 0.0022, 0.0004, loc=(ax + sx * 0.015, ay, 0.0230), mat=M('gold'), seg=14, tube=5))
        g.append(core.sphere('postball', 0.0024, loc=(ax + sx * 0.015, ay, 0.0252), mat=M('gold'), segs=10, rings=6))
    g.append(core.torus('arch', 0.015, 0.0015, loc=(ax, ay, 0.024), rot=(PI / 2, 0, 0), mat=M('red'), seg=28, tube=8,
                        a0=0.0, a1=PI))
    g.append(core.torus('archtrim', 0.0167, 0.00045, loc=(ax, ay, 0.024), rot=(PI / 2, 0, 0), mat=M('gold'), seg=28, tube=6,
                        a0=0.0, a1=PI))
    g.append(core.box('sign', (0.0200, 0.0014, 0.0052), loc=(ax, ay, 0.0288), mat=M('sign_glow'), bevel=0.0003))
    g.append(core.box('signframe', (0.0216, 0.0010, 0.0066), loc=(ax, ay + 0.0004, 0.0288), mat=M('gold'), bevel=0.0002))
    g.append(core.prism('star', core.star_pts(0.0038, 0.0017), 0.0010, loc=(ax, ay, 0.0522), rot=(PI / 2, 0, 0),
                        mat=M('star_glow')))
    g.append(core.torus('wreath', 0.0052, 0.0012, loc=(ax, ay - 0.0002, 0.0440), rot=(PI / 2, 0, 0), mat=M('green'),
                        seg=20, tube=6))
    for i in range(6):
        a = TAU * (i + 0.5) / 6
        g.append(core.ico('berry', 0.0007, loc=(ax + 0.0052 * math.cos(a), ay - 0.0015, 0.0440 + 0.0052 * math.sin(a)),
                          mat=M('red' if i % 2 else 'gold'), sub=1))
    pc.bow(g, ax, ay - 0.0016, 0.0388, rot=0.0, s=1.1, vertical=True)
    for i in range(9):
        a = PI * (i + 0.5) / 9
        g.append(core.ico('bulb', 0.0009, loc=(ax + 0.015 * math.cos(a), ay - 0.0017, 0.024 + 0.015 * math.sin(a)),
                          mat=M(pc.BULBS[i % len(pc.BULBS)]), sub=1))
    for sx in (-1, 1):
        pc.candy_pole(g, sx * 0.034, -0.100, h=0.022, r=0.0006, n=6)
        g.append(core.sphere('poleball', 0.0009, loc=(sx * 0.034, -0.100, 0.0225), mat=M('gold'), segs=8, rings=5))
    top = (ax, ay, 0.041)
    pc.string_lights(g, top, (0.034, -0.100, 0.022), n=6, sag=0.0028, phase=0)
    pc.string_lights(g, top, (-0.034, -0.100, 0.022), n=6, sag=0.0028, phase=3)
    pc.string_lights(g, (0.034, -0.100, 0.022), (0.052, -0.094, 0.0165), n=4, sag=0.0015, phase=1)
    pc.string_lights(g, (-0.034, -0.100, 0.022), (-0.024, -0.104, 0.016), n=3, sag=0.001, phase=2)


def _booth(g):
    bx, by = 0.052, -0.094
    g.append(core.box('booth', (0.0120, 0.0120, 0.0110), loc=(bx, by, 0.0055), mat=M('cream'), bevel=0.0005))
    for sx in (-1, 1):
        for sy in (-1, 1):
            g.append(core.box('bpost', (0.0015, 0.0015, 0.0112), loc=(bx + sx * 0.0057, by + sy * 0.0057, 0.0056),
                              mat=M('red')))
    # warm glowing ticket windows with mullions instead of dark dead glass
    g.append(core.box('bwin_f', (0.0070, 0.0006, 0.0042), loc=(bx, by - 0.0061, 0.0070), mat=M('window_warm')))
    g.append(core.box('bmull_fv', (0.0005, 0.0008, 0.0042), loc=(bx, by - 0.0062, 0.0070), mat=M('cream')))
    g.append(core.box('bmull_fh', (0.0070, 0.0008, 0.0005), loc=(bx, by - 0.0062, 0.0070), mat=M('cream')))
    g.append(core.box('bwin_s', (0.0006, 0.0070, 0.0042), loc=(bx - 0.0061, by, 0.0070), mat=M('window_warm')))
    g.append(core.box('bmull_sv', (0.0008, 0.0005, 0.0042), loc=(bx - 0.0062, by, 0.0070), mat=M('cream')))
    g.append(core.box('bcounter', (0.0080, 0.0016, 0.0006), loc=(bx - 0.0066, by, 0.0046), mat=M('wood_light')))
    g.append(core.cyl('broof', 0.0102, 0.0054, loc=(bx, by, 0.0136), rot=(0, 0, PI / 4), mat=M('red'), segs=4, r2=0.0010))
    g.append(core.cyl('broofsnow', 0.0072, 0.0026, loc=(bx, by, 0.0154), rot=(0, 0, PI / 4), mat=M('snow'), segs=4, r2=0.0008))
    g.append(core.sphere('bball', 0.0010, loc=(bx, by, 0.0170), mat=M('gold'), segs=8, rings=5))
    g.append(core.box('bsign', (0.0080, 0.0008, 0.0022), loc=(bx, by - 0.0064, 0.0108), mat=M('sign_glow')))
    g.append(core.ico('bbulb', 0.0008, loc=(bx - 0.0068, by - 0.0068, 0.0106), mat=M('bulb_warm'), sub=1))


def _cart(g):
    f = pc.Frame(0.048, -0.066, 0.0, -PI / 2)   # the counter faces the avenue
    r = (0, 0, f.rot)
    g.append(core.box('cart', (0.0150, 0.0090, 0.0055), loc=f(0, 0, 0.0052), rot=r, mat=M('mint'), bevel=0.0005))
    g.append(core.box('counter', (0.0160, 0.0100, 0.0008), loc=f(0, 0, 0.0082), rot=r, mat=M('wood_light'), bevel=0.0002))
    for sy in (-1, 1):
        g.append(core.cyl('cwheel', 0.0026, 0.0008, loc=f(-0.0030, sy * 0.0050, 0.0026), rot=(PI / 2, 0, f.rot),
                          mat=M('red'), segs=14))
        g.append(core.cyl('chub', 0.0008, 0.0011, loc=f(-0.0030, sy * 0.0050, 0.0026), rot=(PI / 2, 0, f.rot),
                          mat=M('brass'), segs=8))
        g.append(core.cyl('apost', 0.00035, 0.0090, loc=f(sy * 0.0068, 0.0040, 0.0127), mat=M('brass'), segs=6))
        g.append(core.cyl('apost', 0.00035, 0.0070, loc=f(sy * 0.0068, -0.0040, 0.0117), mat=M('brass'), segs=6))
    g.append(core.tube('chandle', [f(0.0075, 0, 0.0050), f(0.0108, 0, 0.0056)], 0.0005, mat=M('wood_light'), segs=5))
    for i in range(5):
        g.append(core.box('awn', (0.0032, 0.0112, 0.0005), loc=f(-0.0080 + i * 0.0032 + 0.0016, 0, 0.0166),
                          rot=(0.22, 0, f.rot), mat=M('coral' if i % 2 == 0 else 'cream')))
    g.append(core.cyl('cocoa', 0.0017, 0.0032, loc=f(0.0030, 0.0010, 0.0102), mat=M('brass_bright'), segs=12))
    g.append(core.sphere('cocoalid', 0.0010, loc=f(0.0030, 0.0010, 0.0120), mat=M('gold'), segs=8, rings=5))
    for lx in (-0.0035, -0.0010):
        g.append(core.cyl('mug', 0.00085, 0.0015, loc=f(lx, -0.0026, 0.0093), mat=M('red' if lx < -0.002 else 'white'), segs=8))
        g.append(core.sphere('cream', 0.00065, loc=f(lx, -0.0026, 0.0102), mat=M('fur'), segs=6, rings=4))
    g.append(core.box('csign', (0.0090, 0.0006, 0.0022), loc=f(0, -0.0048, 0.0054), rot=r, mat=M('sign_glow')))
    g.append(core.ico('cbulb', 0.00085, loc=f(0, -0.0054, 0.0150), mat=M('bulb_warm'), sub=1))


def _station(g):
    sx, sy = 0.0, 0.114
    g.append(core.box('platform', (0.052, 0.014, 0.0030), loc=(sx, sy, 0.0015), mat=M('stone'), bevel=0.0005))
    g.append(core.box('edge', (0.052, 0.0012, 0.0032), loc=(sx, sy + 0.0066, 0.0016), mat=M('yellow')))
    g.append(core.box('hall', (0.0220, 0.0090, 0.0110), loc=(sx, sy + 0.0010, 0.0085), mat=M('cream'), bevel=0.0005))
    g.append(core.prism('roof', [(-0.0062, 0.0), (0.0062, 0.0), (0.0, 0.0052)], 0.0250, loc=(sx, sy + 0.0010, 0.0140),
                        rot=(PI / 2, 0, PI / 2), mat=M('red')))
    # fuller snow blanket across roof slopes
    for dy, tilt in ((-0.0028, -0.70), (0.0028, 0.70)):
        g.append(core.box('roofsnow_s', (0.0242, 0.0062, 0.0007), loc=(sx, sy + 0.0010 + dy, 0.0170),
                          rot=(tilt, 0, 0), mat=M('snow'), bevel=0.0002))
    g.append(core.box('roofsnow', (0.0244, 0.0024, 0.0008), loc=(sx, sy + 0.0010, 0.0193), mat=M('snow')))
    for x in (-0.0062, 0.0062):
        g.append(core.box('window', (0.0042, 0.0006, 0.0040), loc=(sx + x, sy - 0.0036, 0.0080), mat=M('window_warm')))
        g.append(core.box('wmull_v', (0.0004, 0.0008, 0.0040), loc=(sx + x, sy - 0.0037, 0.0080), mat=M('cream')))
        g.append(core.box('wmull_h', (0.0042, 0.0008, 0.0004), loc=(sx + x, sy - 0.0037, 0.0080), mat=M('cream')))
    g.append(core.box('door', (0.0036, 0.0006, 0.0066), loc=(sx, sy - 0.0036, 0.0063), mat=M('walnut_dark')))
    g.append(core.torus('dwreath', 0.0011, 0.00035, loc=(sx, sy - 0.0040, 0.0076), rot=(PI / 2, 0, 0), mat=M('green'), seg=10, tube=5))
    # detailed station clock with bezel, glowing face & hands
    g.append(core.cyl_y('clock', 0.0021, 0.0008, loc=(sx, sy - 0.0036, 0.0122), mat=M('gold'), segs=16))
    g.append(core.cyl_y('clockface', 0.00165, 0.0009, loc=(sx, sy - 0.0037, 0.0122), mat=M('sign_glow'), segs=16))
    g.append(core.box('hand_h', (0.00025, 0.0003, 0.0011), loc=(sx, sy - 0.0042, 0.0126), mat=M('black')))
    g.append(core.box('hand_m', (0.0011, 0.0003, 0.00025), loc=(sx + 0.0004, sy - 0.0042, 0.0122), mat=M('black')))
    g.append(core.box('canopy', (0.0440, 0.0100, 0.0008), loc=(sx, sy - 0.0020, 0.0128), mat=M('navy'), bevel=0.0002))
    for x in (-0.0200, 0.0200):
        g.append(core.cyl('cpost', 0.00045, 0.0096, loc=(sx + x, sy - 0.0060, 0.0078), mat=M('brass'), segs=6))
    g.append(core.box('sign', (0.0150, 0.0008, 0.0030), loc=(sx, sy - 0.0072, 0.0150), mat=M('sign_glow')))
    g.append(core.box('chimney', (0.0030, 0.0030, 0.0050), loc=(sx + 0.0075, sy + 0.0030, 0.0172), mat=M('stone_dark')))
    for x in (-0.0160, 0.0, 0.0160):
        g.append(core.ico('sbulb', 0.0008, loc=(sx + x, sy - 0.0072, 0.0120), mat=M('bulb_warm'), sub=1))


def _xmas_tree(g):
    tx, ty = TREE
    g.append(core.cyl('trunk', 0.0026, 0.0085, loc=(tx, ty, 0.0042), mat=M('brown'), segs=10))
    tiers = [(0.0215, 0.0075, 0.0225), (0.0185, 0.0210, 0.0205), (0.0155, 0.0340, 0.0185), (0.0125, 0.0460, 0.0165),
             (0.0095, 0.0575, 0.0145), (0.0068, 0.0680, 0.0130), (0.0044, 0.0775, 0.0120)]

    def radius(z):
        for r, z0, h in tiers:
            if z0 <= z <= z0 + h:
                return r * (1 - 0.80 * (z - z0) / h)
        return 0.0

    for ti, (r, z0, h) in enumerate(tiers):
        g.append(core.cyl('tier', r, h, loc=(tx, ty, z0 + h / 2),
                          mat=M('green' if ti % 2 == 0 else 'green_dark'), segs=24, r2=r * 0.20))
        # delicate frosted snow dusting softly on the top crown of each bough (subtle, never chunky pancakes)
        if ti >= 4:
            g.append(core.cyl('tiersnow', r * 0.56, h * 0.38, loc=(tx, ty, z0 + h * 0.84),
                              mat=M('snow'), segs=24, r2=r * 0.16))
        else:
            g.append(core.torus('boughsnow', r * 0.72, 0.00055, loc=(tx, ty, z0 + h * 0.35),
                                mat=M('snow'), seg=24, tube=5))
    # golden tinsel garland winding organically up the tree
    garland_pts = []
    for i in range(72):
        t = i / 71
        z = 0.0100 + t * 0.0760
        a = t * TAU * 4.5
        rr = radius(z) + 0.0005
        garland_pts.append((tx + rr * math.cos(a), ty + rr * math.sin(a), z))
    g.append(core.tube('tinsel', garland_pts, 0.00038, mat=M('gold'), segs=5, cap=False))
    # glossy metallic baubles & warm fairy ornaments
    for i in range(48):
        z = 0.0105 + i * 0.00162
        a = i * 2.39996
        rr = radius(z) + 0.0005
        if i % 3 == 0:
            mat = M('gold_ornament' if i % 2 else 'red_ornament')
            rad = 0.0012
        else:
            mat = M(pc.BULBS[i % len(pc.BULBS)])
            rad = 0.00082
        g.append(core.ico('orn', rad, loc=(tx + rr * math.cos(a), ty + rr * math.sin(a), z), mat=mat, sub=1))
    # spiral garland of warm & holiday bulbs
    for i in range(68):
        t = i / 67
        z = 0.0105 + t * 0.0755
        a = t * TAU * 4.5 + 0.35
        rr = radius(z) + 0.0008
        g.append(core.ico('spiral', 0.00075, loc=(tx + rr * math.cos(a), ty + rr * math.sin(a), z),
                          mat=M(('bulb_warm', 'bulb_warm', 'bulb_red', 'bulb_yellow')[i % 4]), sub=1))
    g.append(core.prism('star', core.star_pts(0.0058, 0.0025), 0.0014, loc=(tx, ty, 0.0938), rot=(PI / 2, 0, 0),
                        mat=M('star_glow')))
    for (dx, dy, s, c, rc) in ((-0.026, 0.010, 0.0046, 'red', 'gold'), (-0.022, -0.012, 0.0040, 'blue', 'white'),
                               (-0.010, 0.024, 0.0038, 'yellow', 'red'), (0.004, 0.027, 0.0034, 'pink', 'white'),
                               (-0.006, -0.027, 0.0042, 'mint', 'red'), (0.012, -0.025, 0.0036, 'lavender', 'gold'),
                               (-0.019, 0.016, 0.0032, 'coral', 'white')):
        pc.gift(g, tx + dx, ty + dy, s=s, c=c, rc=rc, rot=dx * 20)
    top = (tx, ty, 0.0885)
    pc.string_lights(g, top, (0.066, 0.032, 0.0185), n=7, sag=0.0030, phase=0)
    pc.string_lights(g, top, (0.060, 0.085, 0.0185), n=7, sag=0.0030, phase=2)
    pc.string_lights(g, top, (0.046, 0.068, 0.0185), n=6, sag=0.0026, phase=4)
    pc.string_lights(g, top, (0.030, 0.049, 0.0150), n=8, sag=0.0036, phase=1)


def build(park):
    # ------------------------------------------------------------------ ground + paths
    g = [core.cyl('snow', 0.1435, 0.0023, loc=(0, 0, -0.00085), mat=M('snow'), segs=96)]
    g.append(core.cyl('plaza', 0.0170, 0.0008, loc=(0, 0.010, 0.0004), mat=M('stone'), segs=40))
    g.append(core.cyl('plaza_in', 0.0118, 0.0008, loc=(0, 0.010, 0.0006), mat=M('stone_dark'), segs=32))
    for k in range(9):
        pc.slab(g, 0.0, -0.103 + k * 0.0105, rot=0.07 * (-1) ** k, w=0.0115, d=0.0085,
                mat='stone' if k % 2 else 'stone_dark')
    for x, y in ((-0.012, -0.070), (-0.022, -0.070), (-0.014, -0.012), (-0.026, -0.012), (0.016, -0.018),
                 (0.028, -0.018), (-0.026, 0.020), (-0.038, 0.026), (-0.050, 0.030), (0.028, 0.024), (0.040, 0.034),
                 (0.054, 0.040), (0.050, 0.056), (0.052, 0.070), (0.048, 0.084), (0.038, 0.096), (0.024, 0.102)):
        pc.slab(g, x, y, rot=math.atan2(y, x) + PI / 2, w=0.0100, d=0.0080, mat='stone')
    core.join('park_ground', g, parent=park)

    # ------------------------------------------------------------------ props
    p = []
    _arch(p)
    _booth(p)
    _cart(p)
    _station(p)
    for x, y in ((-0.011, -0.092), (0.011, -0.092), (-0.011, -0.062), (0.011, -0.062), (-0.011, -0.032),
                 (0.011, -0.032), (-0.019, 0.008), (0.019, 0.008), (-0.042, 0.036), (0.038, 0.022),
                 (-0.030, 0.104), (0.030, 0.104), (-0.048, 0.066), (0.066, 0.032), (0.060, 0.085),
                 (-0.036, -0.082), (0.030, -0.086), (-0.052, 0.054), (0.046, 0.068)):
        pc.lamp(p, x, y)
    pc.bench(p, 0.0135, -0.076, rot=-PI / 2)
    pc.bench(p, -0.0135, -0.076, rot=PI / 2)
    pc.bench(p, -0.014, 0.027, rot=PI)
    pc.bench(p, 0.012, 0.030, rot=PI)
    pc.bench(p, -0.030, -0.052, rot=3.88)
    for i in range(48):
        x, y, _ = pc.polar(FENCE_R, TAU * i / 48)
        p.append(core.cyl('fpost', 0.0006, 0.0070, loc=(x, y, 0.0035), mat=M('white'), segs=6))
    for z in (0.0030, 0.0058):
        p.append(core.torus('frail', FENCE_R, 0.00035, loc=(0, 0, z), mat=M('white'), seg=96, tube=5))
    # festive garland along the fence, with bulbs and bows
    p.append(core.torus('garland', FENCE_R, 0.0011, loc=(0, 0, 0.0066), mat=M('green'), seg=96, tube=6))
    for i in range(48):
        x, y, _ = pc.polar(FENCE_R, TAU * (i + 0.5) / 48)
        p.append(core.ico('fbulb', 0.0009, loc=(x, y, 0.0078),
                          mat=M(('bulb_red', 'bulb_yellow', 'bulb_green', 'bulb_warm')[i % 4]), sub=1))
    for i in range(8):
        a = TAU * i / 8 + 0.39
        x, y, _ = pc.polar(FENCE_R - 0.0014, a)
        pc.bow(p, x, y, 0.0064, rot=a + PI / 2, s=1.3, vertical=True)
    # snowman in the plaza (with twig arms and coal buttons)
    sx, sy = 0.0, 0.010
    p.append(core.sphere('s1', 0.0036, loc=(sx, sy, 0.0030), mat=M('snow'), segs=12, rings=8))
    p.append(core.sphere('s2', 0.0026, loc=(sx, sy, 0.0078), mat=M('snow'), segs=12, rings=8))
    p.append(core.sphere('s3', 0.0018, loc=(sx, sy, 0.0112), mat=M('snow'), segs=12, rings=8))
    for bz in (0.0068, 0.0080, 0.0090):
        p.append(core.ico('btn', 0.00024, loc=(sx, sy - 0.00245, bz), mat=M('black'), sub=1))
    for side in (-1, 1):
        p.append(core.tube('twig', [(sx + side * 0.0020, sy, 0.0082), (sx + side * 0.0046, sy - 0.0006, 0.0096)],
                           0.00022, mat=M('brown'), segs=5))
    p.append(core.cyl('nose', 0.0004, 0.0022, loc=(sx, sy - 0.0026, 0.0112), rot=(PI / 2, 0, 0), mat=M('coral'),
                      segs=6, r2=0.00005))
    for dx in (-0.0007, 0.0007):
        p.append(core.ico('eye', 0.00028, loc=(sx + dx, sy - 0.0016, 0.0118), mat=M('black'), sub=1))
    p.append(core.cyl('brim', 0.0024, 0.0003, loc=(sx, sy, 0.0127), mat=M('black'), segs=10))
    p.append(core.cyl('hat', 0.0017, 0.0018, loc=(sx, sy, 0.0136), mat=M('black'), segs=10))
    p.append(core.torus('hatband', 0.00175, 0.00022, loc=(sx, sy, 0.0130), mat=M('red'), seg=12, tube=5))
    p.append(core.torus('scarf', 0.0016, 0.0005, loc=(sx, sy, 0.0098), mat=M('red'), seg=12, tube=5))
    # Father Christmas beside the tree, and a gingerbread house by the avenue; the house is turned to
    # face the visitor at the moment the lid finishes opening (the turntable turns 0.1 rad/s)
    pc.santa(p, 0.050, 0.044, rot=math.atan2(-0.050, 0.044))
    pc.gingerbread(p, -0.060, -0.086, rot=-0.74)
    # gift piles and snowy bushes tucked into the quiet corners
    for (x, y, s, c, rc, rot) in ((-0.074, 0.076, 0.0048, 'red', 'gold', 0.3), (-0.068, 0.080, 0.0036, 'mint', 'white', 0.9),
                                  (-0.078, 0.070, 0.0034, 'yellow', 'red', -0.4),
                                  (0.096, -0.052, 0.0046, 'blue', 'gold', 0.5), (0.090, -0.058, 0.0034, 'coral', 'white', 1.1),
                                  (0.100, -0.046, 0.0032, 'green', 'red', 0.1),
                                  (-0.048, -0.096, 0.0038, 'pink', 'gold', 0.2), (-0.042, -0.100, 0.0030, 'red', 'white', 0.8)):
        pc.gift(p, x, y, s=s, c=c, rc=rc, rot=rot)
    for x, y, r in ((-0.102, -0.016, 0.0052), (0.112, -0.012, 0.0048), (-0.034, 0.088, 0.0046), (0.070, 0.092, 0.0044),
                    (-0.086, -0.076, 0.0050), (0.080, -0.084, 0.0046)):
        pc.bush(p, x, y, r=r)
    pc.string_lights(p, (0.0, 0.115, 0.0195), (0.030, 0.049, 0.0160), n=8, sag=0.0040, phase=3)
    pc.string_lights(p, (0.0, 0.115, 0.0195), (-0.030, 0.104, 0.0175), n=5, sag=0.0020, phase=5)
    pc.string_lights(p, (-0.060, -0.086, 0.0172), (-0.036, -0.082, 0.0185), n=4, sag=0.0016, phase=2)
    # snow drifts
    for i, (x, y, r) in enumerate(((-0.112, -0.020, 0.008), (-0.108, 0.028, 0.007), (0.112, 0.040, 0.008),
                                   (0.110, -0.055, 0.007), (-0.030, -0.110, 0.006), (0.036, -0.108, 0.007),
                                   (-0.070, 0.104, 0.007), (0.072, 0.100, 0.006), (-0.104, 0.056, 0.006),
                                   (0.098, 0.000, 0.006), (-0.060, -0.100, 0.006), (0.020, 0.050, 0.005),
                                   (-0.046, -0.104, 0.005), (0.100, 0.052, 0.006))):
        p.append(core.sphere('drift', r, loc=(x, y, 0.0), rot=(0, 0, i * 1.3), mat=M('snow'), segs=12, rings=6,
                             scale=(1.0, 0.6 + 0.12 * (i % 3), 0.3)))
    core.join('park_props', p, parent=park)

    # ------------------------------------------------------------------ trees
    t = []
    _xmas_tree(t)
    for i, (x, y) in enumerate(((-0.100, -0.050), (-0.024, -0.100), (0.026, -0.100), (0.090, -0.070), (0.106, -0.030),
                                (0.104, 0.016), (0.080, 0.082), (-0.060, 0.094), (-0.090, 0.070), (-0.110, 0.000),
                                (-0.022, -0.046), (0.020, -0.048), (-0.046, 0.098), (0.046, 0.100))):
        pc.pine(t, x, y, h=0.013 + 0.004 * ((i * 7) % 4) / 3, r=0.0046 + 0.0012 * ((i * 5) % 3) / 2, dark=i % 3 == 0)
    core.join('park_trees', t, parent=park)
