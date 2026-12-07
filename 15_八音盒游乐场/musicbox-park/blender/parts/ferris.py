"""Ferris wheel: two rims, twelve spokes per side, twelve counter-rotating cabins."""
import math

from lib import core
from lib.core import PI, TAU
from lib.materials import M
from . import park_common as pc

CX, CY = 0.0, 0.062
HUB_Z = 0.068
R = 0.050
N = 12
SPEED = 0.5


def _cabin(color):
    def build():
        return [
            core.box('body', (0.0105, 0.0085, 0.0062), loc=(0, 0, -0.0092), mat=M(color), bevel=0.0012),
            # warm lit panoramic cabin window with fine cream frame pillars
            core.box('win', (0.0108, 0.0088, 0.0026), loc=(0, 0, -0.0073), mat=M('cabin_glow')),
            core.box('mullL', (0.0006, 0.0090, 0.0028), loc=(-0.0026, 0, -0.0073), mat=M('cream')),
            core.box('mullR', (0.0006, 0.0090, 0.0028), loc=(0.0026, 0, -0.0073), mat=M('cream')),
            core.box('trim', (0.0109, 0.0089, 0.0005), loc=(0, 0, -0.0088), mat=M('gold')),
            core.cyl('roof', 0.0070, 0.0027, loc=(0, 0, -0.0049), mat=M('cream'), segs=14, r2=0.0020),
            core.sphere('finial', 0.0008, loc=(0, 0, -0.0033), mat=M('gold'), segs=8, rings=5),
            core.tube('hanger', [(-0.0042, 0, -0.0042), (0, 0, 0), (0.0042, 0, -0.0042)], 0.00042, mat=M('brass'), segs=6),
        ]
    return pc.source('cabin_' + color, build)


def build(park):
    st = [
        core.box('plinth', (0.078, 0.040, 0.004), loc=(CX, CY, 0.002), mat=M('cream'), bevel=0.0008),
        core.box('step', (0.030, 0.006, 0.002), loc=(CX, CY - 0.022, 0.001), mat=M('stone'), bevel=0.0004),
        core.cyl_y('axle', 0.0022, 0.030, loc=(CX, CY, HUB_Z), mat=M('steel'), segs=12),
        core.box('booth', (0.012, 0.010, 0.010), loc=(CX + 0.030, CY - 0.013, 0.009), mat=M('red'), bevel=0.0006),
        core.box('boothroof', (0.0145, 0.0125, 0.0016), loc=(CX + 0.030, CY - 0.013, 0.0148), mat=M('cream'), bevel=0.0004),
        core.box('boothsnow', (0.0136, 0.0116, 0.0008), loc=(CX + 0.030, CY - 0.013, 0.0159), mat=M('snow'), bevel=0.0003),
        core.box('boothwin', (0.008, 0.0006, 0.0042), loc=(CX + 0.030, CY - 0.0182, 0.010), mat=M('window_warm')),
        core.box('boothframe', (0.0086, 0.0005, 0.0048), loc=(CX + 0.030, CY - 0.0180, 0.010), mat=M('gold')),
        core.box('boothmull_v', (0.0005, 0.0008, 0.0042), loc=(CX + 0.030, CY - 0.0183, 0.010), mat=M('cream')),
        core.box('boothmull_h', (0.0080, 0.0008, 0.0005), loc=(CX + 0.030, CY - 0.0183, 0.010), mat=M('cream')),
        core.ico('boothbulb', 0.0008, loc=(CX + 0.030, CY - 0.0188, 0.0138), mat=M('bulb_warm'), sub=1),
        core.box('rail', (0.070, 0.0006, 0.0006), loc=(CX, CY - 0.0185, 0.0082), mat=M('brass')),
    ]
    for sy in (-1, 1):
        y = CY + sy * 0.0125
        for sx in (-1, 1):
            st.append(core.tube('leg', [(CX + sx * 0.034, y, 0.004), (CX, y, HUB_Z)], 0.0016, mat=M('cream'), segs=8))
            st.append(core.box('foot', (0.006, 0.004, 0.0016), loc=(CX + sx * 0.034, y, 0.0048), mat=M('brass'), bevel=0.0003))
        st.append(core.tube('brace', [(CX - 0.019, y, 0.034), (CX + 0.019, y, 0.034)], 0.0010, mat=M('red'), segs=6))
        st.append(core.cyl_y('boss', 0.0042, 0.0030, loc=(CX, y, HUB_Z), mat=M('brass'), segs=16))
    core.join('ferris_base', st, parent=park)

    wheel = core.empty('ANIM_ferris', loc=(CX, CY, HUB_Z), parent=park,
                       props={'anim': 'spin', 'axis': 'z', 'speed': SPEED})
    w = []
    for sy in (-1, 1):
        y = sy * 0.0055
        w.append(core.torus('rim', R, 0.0011, loc=(0, y, 0), rot=(PI / 2, 0, 0), mat=M('white'), seg=48, tube=6))
        w.append(core.torus('rim2', R * 0.58, 0.0008, loc=(0, y, 0), rot=(PI / 2, 0, 0), mat=M('gold'), seg=36, tube=6))
        w.append(core.cyl_y('hubcap', 0.0058, 0.0020, loc=(0, y, 0), mat=M('brass_bright'), segs=16))
        for i in range(N):
            a = TAU * i / N
            w.append(core.tube('spoke', [(0, y, 0), (R * math.cos(a), y, R * math.sin(a))], 0.0006, mat=M('white'), segs=5))
    for i in range(N):
        a = TAU * (i + 0.5) / N
        w.append(core.cyl_y('bar', 0.0007, 0.011, loc=(R * math.cos(a), 0, R * math.sin(a)), mat=M('steel'), segs=6))
        # inner ring warm fairy bulbs
        ai = TAU * i / N
        w.append(core.ico('ibulb', 0.00085, loc=(R * 0.58 * math.cos(ai), -0.0068, R * 0.58 * math.sin(ai)),
                          mat=M('bulb_warm'), sub=1))
    for i in range(N * 2):
        a = TAU * (i + 0.25) / (N * 2)
        w.append(core.ico('bulb', 0.00105, loc=(R * math.cos(a), -0.0072, R * math.sin(a)),
                          mat=M('bulb_warm' if i % 2 == 0 else pc.BULBS[i % len(pc.BULBS)]), sub=1))
    for sy in (-1, 1):
        w.append(core.prism('star', core.star_pts(0.0068, 0.0029), 0.0012, loc=(0, sy * 0.0078, 0), rot=(PI / 2, 0, 0),
                            mat=M('star_glow')))
    core.join('ferris_wheel', w, parent=wheel)

    for i in range(N):
        a = TAU * i / N
        piv = core.empty(f'ANIM_cabin_{i:02d}', loc=(R * math.cos(a), 0, R * math.sin(a)), parent=wheel,
                         props={'anim': 'counter', 'axis': 'z', 'speed': SPEED})
        core.instance(f'cabin_{i:02d}', _cabin(pc.PAINTS[i % len(pc.PAINTS)]), parent=piv)
