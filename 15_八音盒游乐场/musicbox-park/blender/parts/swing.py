"""Chair swing ride: spinning crown with twelve chairs that fly outward."""
import math

from lib import core
from lib.core import PI, TAU
from lib.materials import M
from . import park_common as pc

CX, CY = 0.060, -0.022
NC = 12
L = 0.030


def _chair(i):
    color = pc.PAINTS[i % len(pc.PAINTS)]

    def build():
        p = []
        for sx in (-1, 1):
            p.append(core.tube('chain', [(0, 0, 0), (sx * 0.0017, 0, -L)], 0.00022, mat=M('steel'), segs=4))
        p.append(core.box('seat', (0.0038, 0.0032, 0.0008), loc=(0, 0, -L), mat=M(color), bevel=0.0002))
        p.append(core.box('back', (0.0038, 0.0006, 0.0034), loc=(0, -0.0016, -L + 0.0017), mat=M(color), bevel=0.0002))
        p.extend(pc.rider_parts(pc.COATS[i % len(pc.COATS)], pc.PAINTS[(i * 5) % 6], z=-L + 0.0004))
        return [o for o in p]
    return pc.source(f'chair_{i % len(pc.PAINTS)}', build)


def build(park):
    st = [
        core.cyl('pad', 0.016, 0.0016, loc=(CX, CY, 0.0008), mat=M('stone'), segs=32),
        core.cyl('base', 0.011, 0.0030, loc=(CX, CY, 0.0015), mat=M('cream'), segs=32, bevel=0.0005),
        core.lathe('col', [(0.0, 0.003), (0.0055, 0.003), (0.0040, 0.006), (0.0034, 0.030), (0.0040, 0.052), (0.0050, 0.056),
                           (0.0, 0.056)], loc=(CX, CY, 0), mat=M('blue'), segs=16),
    ]
    for z in (0.010, 0.022, 0.034, 0.046):
        st.append(core.torus('band', 0.0039, 0.0006, loc=(CX, CY, z), mat=M('gold'), seg=16, tube=5))
    for i in range(6):
        a = TAU * i / 6
        st.append(core.ico('colbulb', 0.00065, loc=(CX + 0.0043 * math.cos(a), CY + 0.0043 * math.sin(a), 0.028),
                           mat=M('bulb_warm'), sub=1))
    core.join('swing_base', st, parent=park)

    spin = core.empty('ANIM_swing', loc=(CX, CY, 0), parent=park, props={'anim': 'spin', 'axis': 'y', 'speed': 1.15})
    p = [
        core.lathe('crown', [(0.0045, 0.0540), (0.0260, 0.0545), (0.0272, 0.0565), (0.0262, 0.0588), (0.0045, 0.0600)],
                   mat=M('red'), segs=36),
        core.torus('crownrim', 0.0270, 0.00075, loc=(0, 0, 0.0565), mat=M('brass_bright'), seg=36, tube=6),
        core.torus('crownrim_b', 0.0261, 0.0005, loc=(0, 0, 0.0543), mat=M('gold'), seg=36, tube=6),
        core.cyl('under_glow', 0.0215, 0.0006, loc=(0, 0, 0.0541), mat=M('window_warm'), segs=28),
        core.cyl('finial_base', 0.0038, 0.0024, loc=(0, 0, 0.0694), mat=M('brass_bright'), segs=12, r2=0.0010),
        core.sphere('ball', 0.0015, loc=(0, 0, 0.0715), mat=M('star_glow'), segs=10, rings=6),
    ]
    G = 12
    r_out, r_top, z_out, z_top = 0.0264, 0.0030, 0.0595, 0.0690
    th = 0.0009
    for i in range(G):
        a0, a1 = TAU * i / G, TAU * (i + 1) / G
        am = (a0 + a1) / 2
        secs = []
        for u in (0.0, 0.35, 0.72, 1.0):
            r = r_out + (r_top - r_out) * u
            z = z_out + (z_top - z_out) * u - 0.0012 * math.sin(PI * u)
            dzm = -0.00035 * (1 - u)
            top_arc = [
                (r * math.cos(a0), r * math.sin(a0), z),
                (r * math.cos(am), r * math.sin(am), z + dzm),
                (r * math.cos(a1), r * math.sin(a1), z),
            ]
            bot_arc = [
                (r * math.cos(a1), r * math.sin(a1), z - th),
                (r * math.cos(am), r * math.sin(am), z + dzm - th),
                (r * math.cos(a0), r * math.sin(a0), z - th),
            ]
            secs.append(top_arc + bot_arc)
        p.append(core.loft('gore', secs, mat=M('blue' if i % 2 == 0 else 'cream')))
    for i in range(24):
        a = TAU * (i + 0.5) / 24
        p.append(core.ico('bulb', 0.00085, loc=(0.0268 * math.cos(a), 0.0268 * math.sin(a), 0.0537),
                          mat=M('bulb_warm' if i % 2 == 0 else pc.BULBS[i % len(pc.BULBS)]), sub=1))
    core.join('swing_top', p, parent=spin)

    for i in range(NC):
        a = TAU * i / NC
        piv = core.empty(f'ANIM_chair_{i:02d}', loc=(0.0245 * math.cos(a), 0.0245 * math.sin(a), 0.0545),
                         rot=(0, 0, a), parent=spin,
                         props={'anim': 'swing', 'axis': 'z', 'amp': 0.52, 'phase': i * 0.9})
        core.instance(f'chair_{i:02d}', _chair(i), parent=piv)
