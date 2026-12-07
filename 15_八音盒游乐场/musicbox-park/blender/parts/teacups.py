"""Teacups: a checkered floor, a teapot in the middle, three sub-plates of three spinning cups."""
import math

from lib import core
from lib.core import PI, TAU
from lib.materials import M
from . import park_common as pc

CX, CY = 0.0, -0.078
SUB_R = 0.0150
CUP_R = 0.0050


def _cup(color, coat):
    def build():
        p = [
            core.cyl('saucer', 0.0038, 0.0005, loc=(0, 0, 0.00025), mat=M('white'), segs=18),
            core.torus('saucerrim', 0.0038, 0.00018, loc=(0, 0, 0.0005), mat=M('gold'), seg=18, tube=5),
            core.lathe('cup', [(0.0, 0.0005), (0.0020, 0.0005), (0.0030, 0.0030), (0.0034, 0.0048), (0.0030, 0.0048),
                               (0.0026, 0.0030), (0.0016, 0.0011), (0.0, 0.0011)], mat=M(color), segs=18),
            core.torus('cuprim', 0.00325, 0.00022, loc=(0, 0, 0.0048), mat=M('gold'), seg=18, tube=5),
            core.torus('cupband', 0.00295, 0.00016, loc=(0, 0, 0.0028), mat=M('white'), seg=18, tube=5),
            core.torus('handle', 0.0013, 0.00035, loc=(0.0036, 0, 0.0032), rot=(PI / 2, 0, 0), mat=M('gold'),
                       seg=10, tube=5, a0=-PI / 2, a1=PI / 2),
        ]
        if coat:
            for o in pc.rider_parts(coat, 'white', z=0.0012):
                o.location.x -= 0.0009
                p.append(o)
            for o in pc.rider_parts(coat, 'red', z=0.0012):
                o.location.x += 0.0009
                p.append(o)
        return p
    return pc.source(f'cup_{color}_{coat}', build)


def build(park):
    st = [core.cyl('pad', 0.0265, 0.0016, loc=(CX, CY, 0.0008), mat=M('stone'), segs=40),
          core.torus('padrim', 0.0262, 0.00045, loc=(CX, CY, 0.0017), mat=M('brass'), seg=48, tube=6)]
    for i in range(16):
        a = TAU * i / 16
        st.append(core.ico('tbulb', 0.0007, loc=(CX + 0.0264 * math.cos(a), CY + 0.0264 * math.sin(a), 0.0022),
                           mat=M('bulb_warm' if i % 2 == 0 else pc.BULBS[i % len(pc.BULBS)]), sub=1))
    W = 16
    for i in range(W):
        a0, a1 = TAU * i / W, TAU * (i + 1) / W
        ring = [(0.0245 * math.cos(a0), 0.0245 * math.sin(a0), 0.0022), (0.0245 * math.cos(a1), 0.0245 * math.sin(a1), 0.0022),
                (0.0020 * math.cos(a1), 0.0020 * math.sin(a1), 0.0022), (0.0020 * math.cos(a0), 0.0020 * math.sin(a0), 0.0022)]
        st.append(core.loft('wedge', [ring, [(x, y, 0.0012) for x, y, _ in ring]],
                            mat=M('mint' if i % 2 else 'cream'), loc=(CX, CY, 0)))
    st += [
        core.lathe('pot', [(0.0, 0.0020), (0.0030, 0.0020), (0.0050, 0.0045), (0.0052, 0.0068), (0.0040, 0.0092),
                           (0.0026, 0.0098), (0.0, 0.0098)], loc=(CX, CY, 0), mat=M('white'), segs=20),
        core.torus('potband', 0.00525, 0.00032, loc=(CX, CY, 0.0062), mat=M('gold'), seg=20, tube=6),
        core.torus('potglow', 0.0046, 0.00035, loc=(CX, CY, 0.0080), mat=M('bulb_warm'), seg=20, tube=5),
        core.lathe('lid', [(0.0028, 0.0096), (0.0012, 0.0106), (0.0, 0.0108)], loc=(CX, CY, 0), mat=M('coral'), segs=14),
        core.sphere('knob', 0.0008, loc=(CX, CY, 0.0114), mat=M('star_glow'), segs=8, rings=5),
        core.tube('spout', [(CX + 0.0045, CY, 0.0050), (CX + 0.0072, CY, 0.0072), (CX + 0.0082, CY, 0.0096)], 0.0007,
                  mat=M('white'), segs=6),
        core.torus('handle', 0.0022, 0.0005, loc=(CX - 0.0056, CY, 0.0062), rot=(PI / 2, 0, 0), mat=M('gold'),
                   seg=12, tube=5),
    ]
    core.join('teacups_base', st, parent=park)

    main = core.empty('ANIM_teacups', loc=(CX, CY, 0.0022), parent=park,
                      props={'anim': 'spin', 'axis': 'y', 'speed': 0.75})
    core.join('teacups_plate', [core.cyl('plate', 0.0245, 0.0010, loc=(0, 0, 0.0005), mat=M('cream'), segs=40)],
              parent=main)

    n = 0
    for k in range(3):
        a = TAU * k / 3 + 0.3
        sub = core.empty(f'ANIM_sub_{k}', loc=(SUB_R * math.cos(a), SUB_R * math.sin(a), 0.0010), parent=main,
                         props={'anim': 'spin', 'axis': 'y', 'speed': -1.7 + 0.4 * k})
        core.join(f'teacups_sub_{k}', [
            core.cyl('sub', 0.0090, 0.0008, loc=(0, 0, 0.0004), mat=M(pc.PAINTS[(k * 2 + 1) % len(pc.PAINTS)]), segs=24),
        ], parent=sub)
        for j in range(3):
            b = TAU * j / 3 + k
            cup = core.empty(f'ANIM_cup_{k}_{j}', loc=(CUP_R * math.cos(b), CUP_R * math.sin(b), 0.0008), parent=sub,
                             props={'anim': 'spin', 'axis': 'y', 'speed': 2.4 + 0.5 * j})
            coat = pc.COATS[n % len(pc.COATS)] if j != 2 else None
            core.instance(f'cup_{k}_{j}', _cup(pc.PAINTS[n % 6], coat), parent=cup)
            n += 1
