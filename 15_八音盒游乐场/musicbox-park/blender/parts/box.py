"""The music box itself: a turned walnut drum with a domed hinged lid, brass hardware, turntable."""
import math
import random

from lib.core import (PI, TAU, arc_pts, boolean, box, cyl, cyl_uv, cyl_x, cyl_y, empty, join, lathe, loft, prism,
                      sphere, star_pts, torus, tube)
from lib.materials import M

R = 0.165        # outer radius
HB = 0.105       # base height
HL = 0.150       # lid wall height
DOME = 0.016     # extra height of the domed lid top
T = 0.012        # wall thickness
PZ = 0.114       # park ground level = top of the turntable
WIN_W, WIN_H, WIN_Z = 0.130, 0.050, 0.053   # front window (mechanism view)
TR = 0.145       # turntable radius
PHI = math.asin(WIN_W / 2 / R)               # half angle of the window
UV_SCALE = 6.0 / (TAU * R)                   # six whole texture repeats around the drum: no seam

park_root = None   # set by build(): everything in the park hangs off this empty


def _crescent(r, d=0.46, n=22, th0=math.radians(52)):
    """CCW polygon of a crescent moon opening towards +X."""
    th1 = TAU - th0
    rho = math.hypot(r * math.cos(th0) - d * r, r * math.sin(th0))
    phi = math.atan2(r * math.sin(th0), r * math.cos(th0) - d * r)
    outer = arc_pts(0, 0, r, th0, th1, n)
    inner = [(d * r + rho * math.cos(a), rho * math.sin(a))
             for a in [(-phi - (TAU - 2 * phi) * i / n) for i in range(1, n)]]
    return outer + inner


def _dome(radius, z0, rise, n=16):
    """Quarter ellipse from the rim (radius, z0) up to the apex (0, z0 + rise)."""
    return [(radius * math.cos(PI / 2 * i / n), z0 + rise * math.sin(PI / 2 * i / n)) for i in range(n + 1)]


def _sector(r0, r1, a0, a1, n=16):
    """CCW annular sector around the front (-Y); angles are measured from -Y."""
    outer = [(r1 * math.sin(a0 + (a1 - a0) * i / n), -r1 * math.cos(a0 + (a1 - a0) * i / n)) for i in range(n + 1)]
    inner = [(r0 * math.sin(a1 - (a1 - a0) * i / n), -r0 * math.cos(a1 - (a1 - a0) * i / n)) for i in range(n + 1)]
    return outer + inner


def _arc_bar(name, r0, r1, z0, z1, a0, a1, n, mat, parent):
    """Bar that follows the drum: a rectangle swept from angle a0 to a1 (measured from -Y)."""
    secs = []
    for i in range(n + 1):
        a = a0 + (a1 - a0) * i / n
        s, c = math.sin(a), -math.cos(a)
        secs.append([(r0 * s, r0 * c, z0), (r1 * s, r1 * c, z0), (r1 * s, r1 * c, z1), (r0 * s, r0 * c, z1)])
    return loft(name, secs, mat=mat, parent=parent)


def build(root):
    global park_root
    rng = random.Random(11)
    brass, steel, glass = M('brass'), M('steel'), M('glass')
    ri = R - T
    static = []

    # ------------------------------------------------------------------ base shell
    base = lathe('base', [(0.0, 0.0), (R - 0.012, 0.0), (R - 0.007, 0.0035), (R, 0.010),
                          (R, HB - 0.0015), (R - 0.0015, HB), (ri + 0.0015, HB), (ri, HB - 0.0015),
                          (ri, T), (0.0, T)], mat=M('walnut'), parent=root, segs=96)
    boolean(base, prism('win', _sector(0.10, 0.20, -PHI, PHI), WIN_H, loc=(0, 0, WIN_Z)))
    cyl_uv(base, UV_SCALE, z_planar=HB - 0.0005)
    static.append(base)

    static.append(cyl('deck', ri - 0.0003, 0.006, loc=(0, 0, HB - 0.0035), mat=M('felt'), parent=root, segs=96))
    static.append(torus('ring', TR + 0.0018, 0.0016, loc=(0, 0, HB + 0.0002), mat=brass, parent=root,
                        seg=96, tube=8))
    static.append(cyl('shaft', 0.005, 0.052, loc=(0, 0, 0.080), mat=brass, parent=root, segs=20))
    static.append(torus('band', R + 0.0002, 0.0012, loc=(0, 0, 0.016), mat=brass, parent=root, seg=96, tube=6))

    # window: curved brass frame, corner screws, curved glass
    bar = 0.0045
    dphi = bar / R
    r0, r1 = R - 0.0006, R + 0.0018
    zt, zb = WIN_Z + WIN_H / 2, WIN_Z - WIN_H / 2
    for z0, z1 in ((zt, zt + bar), (zb - bar, zb)):
        static.append(_arc_bar('wf', r0, r1, z0, z1, -PHI - dphi, PHI + dphi, 24, brass, root))
    for a0, a1 in ((PHI, PHI + dphi), (-PHI - dphi, -PHI)):
        static.append(_arc_bar('wf', r0, r1, zb, zt, a0, a1, 3, brass, root))
    for sa in (-1, 1):
        for sz in (-1, 1):
            a = sa * (PHI + dphi / 2)
            rr = r1 + 0.0005
            static.append(cyl('ws', 0.0011, 0.0012,
                              loc=(rr * math.sin(a), -rr * math.cos(a), WIN_Z + sz * (WIN_H / 2 + bar / 2)),
                              rot=(PI / 2, 0, a), mat=M('brass_dark'), parent=root, segs=10))
    static.append(_arc_bar('glass', R - 0.0062, R - 0.0054, zb, zt, -PHI, PHI, 24, glass, root))

    # three bun feet
    for k in range(3):
        a = PI / 2 + TAU * k / 3
        static.append(cyl('foot', 0.013, 0.006, loc=(0.118 * math.cos(a), 0.118 * math.sin(a), -0.003),
                          mat=brass, parent=root, segs=24, bevel=0.0012))

    # brass latch plate on base front rim (below lid clasp)
    static.append(box('latch_plate', (0.018, 0.0026, 0.0085), loc=(0, -R - 0.0006, HB - 0.0052),
                      mat=M('brass_bright'), parent=root, bevel=0.0005))
    static.append(cyl_y('latch_btn', 0.0020, 0.0032, loc=(0, -R - 0.0020, HB - 0.0052),
                        mat=M('brass'), parent=root, segs=16, bevel=0.0004))

    # hinge (base side): barrel on the pivot line + leaf on the back
    static.append(cyl_x('hbarrel', 0.0034, 0.040, loc=(0, R + 0.0012, HB), mat=brass, parent=root, segs=16))
    static.append(box('hleaf', (0.040, 0.0016, 0.020), loc=(0, R + 0.0008, HB - 0.010), mat=brass,
                      parent=root, bevel=0.0004))
    static.append(cyl_x('bush', 0.0075, 0.004, loc=(R + 0.002, 0, 0.052), mat=brass, parent=root, segs=24,
                        bevel=0.0006))
    join('box_base', static, pivot=(0, 0, 0), parent=root)

    # ------------------------------------------------------------------ winding key
    key = empty('ANIM_key', loc=(R + 0.004, 0, 0.052), parent=root,
                props={'anim': 'key', 'axis': 'x', 'turns': 2.5, 'dur': 2.4})
    kp = [cyl_x('ks', 0.0030, 0.024, loc=(0.012, 0, 0), mat=brass, parent=key, segs=16),
          box('kc', (0.006, 0.0042, 0.010), loc=(0.0245, 0, 0), mat=brass, parent=key, bevel=0.0008)]
    for sz in (-1, 1):
        kp.append(torus('kl', 0.0080, 0.0021, loc=(0.0315, 0, sz * 0.0080), rot=(PI / 2, 0, 0), mat=brass,
                        parent=key, seg=28, tube=8))
    join('key', kp, pivot=(0, 0, 0), parent=key)

    # ------------------------------------------------------------------ lid (hinged at the back, y = +R)
    lid = empty('ANIM_lid', loc=(0, R, HB), parent=root,
                props={'anim': 'hinge', 'axis': 'x', 'open': -1.8326, 'dur': 4.4})
    cy = -R                                    # lid axis in the hinge frame
    shell = lathe('lid', [(R, 0.0)] + _dome(R, HL - 0.002, DOME)
                  + list(reversed(_dome(ri, HL - T - 0.002, DOME))) + [(ri, 0.0), (R, 0.0)],
                  loc=(0, cy, 0), mat=M('walnut'), parent=lid, segs=96)
    cyl_uv(shell, UV_SCALE, z_planar=HL - 0.003)
    rl = ri - 0.0008                           # velvet lining, just inside the wood
    zl = HL - T - 0.002 - 0.0008
    lp = [shell, lathe('lining', list(reversed(_dome(rl, zl, DOME))) + [(rl, 0.001)],
                       loc=(0, cy, 0), mat=M('velvet'), parent=lid, segs=96)]

    # brass inlay line around the lid skirt and ornate rosette on the domed top
    lp.append(torus('band', R + 0.0002, 0.0012, loc=(0, cy, 0.014), mat=brass, parent=lid, seg=96, tube=6))
    # matching upper clasp tab on the front of the lid
    lp.append(box('lid_clasp', (0.014, 0.0024, 0.0072), loc=(0, cy - R - 0.0006, 0.0042),
                  mat=M('brass_bright'), parent=lid, bevel=0.0005))
    for r_inlay, tube_r in ((0.052, 0.0011), (0.088, 0.00075)):
        z_inlay = HL - 0.002 + DOME * math.sqrt(1 - (r_inlay / R) ** 2)
        lp.append(torus('inlay', r_inlay, tube_r, loc=(0, cy, z_inlay), mat=brass, parent=lid, seg=72, tube=6))
    for k in range(8):
        a = TAU * k / 8
        rr = 0.070
        z_dot = HL - 0.002 + DOME * math.sqrt(1 - (rr / R) ** 2)
        lp.append(sphere('inlay_dot', 0.0018, loc=(rr * math.cos(a), cy + rr * math.sin(a), z_dot),
                         mat=M('brass_bright'), parent=lid, segs=10, rings=6, scale=(1, 1, 0.45)))
    lp.append(prism('inlay_star', star_pts(0.023, 0.0095), 0.0009, loc=(0, cy, HL - 0.002 + DOME + 0.0001),
                    mat=M('brass_bright'), parent=lid))
    lp.append(box('hleaf', (0.040, 0.0016, 0.020), loc=(0, 0.0008, 0.010), mat=brass, parent=lid, bevel=0.0004))

    # night sky: gold stars and a crescent moon on the lining
    def ceiling(r):
        return zl + DOME * math.sqrt(max(0.0, 1 - (r / rl) ** 2)) - 0.0006

    for _ in range(52):
        r = 0.128 * math.sqrt(rng.random())
        a = rng.uniform(0, TAU)
        size = rng.choice([0.0016, 0.0022, 0.0030, 0.0042])
        lp.append(prism('star', star_pts(size, size * 0.42), 0.0005,
                        loc=(r * math.cos(a), cy + r * math.sin(a), ceiling(r)),
                        rot=(0, 0, rng.uniform(0, TAU)), mat=M('gold'), parent=lid))
    mx, my = 0.072, 0.070
    lp.append(prism('moon', _crescent(0.017), 0.0006, loc=(mx, cy + my, ceiling(math.hypot(mx, my))),
                    rot=(0, 0, 0.5), mat=M('gold'), parent=lid))

    # string lights around the inside of the lid
    rw, zw = rl - 0.0035, 0.010
    wire = [(rw * math.cos(TAU * i / 48), cy + rw * math.sin(TAU * i / 48), zw) for i in range(48)]
    lp.append(tube('wire', wire, 0.00035, mat=M('iron'), parent=lid, segs=5, closed=True, cap=False))
    for i in range(40):
        a = TAU * (i + 0.5) / 40
        lp.append(sphere('bulb', 0.0015, loc=(rw * math.cos(a), cy + rw * math.sin(a), zw - 0.0016),
                         mat=M('bulb_warm'), parent=lid, segs=8, rings=6))
    join('box_lid', lp, pivot=(0, 0, 0), parent=lid)

    # ------------------------------------------------------------------ turntable
    tt = empty('ANIM_turntable', loc=(0, 0, 0), parent=root, props={'anim': 'spin', 'axis': 'y', 'speed': 0.10})
    join('turntable', [
        cyl('disc', TR, 0.008, loc=(0, 0, PZ - 0.004), mat=M('walnut_dark'), parent=tt, segs=96, bevel=0.0006),
        torus('rim', TR + 0.0003, 0.0014, loc=(0, 0, PZ - 0.0008), mat=brass, parent=tt, seg=96, tube=8),
    ], pivot=(0, 0, PZ - 0.004), parent=tt)
    park_root = empty('PARK', loc=(0, 0, PZ), parent=tt)
    return park_root
