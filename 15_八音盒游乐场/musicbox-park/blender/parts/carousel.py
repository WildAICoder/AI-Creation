"""Carousel: gored canopy, mirrored column, eight bobbing horses on brass poles."""
import math

from lib import core
from lib.core import PI, TAU
from lib.materials import M
from . import park_common as pc

CX, CY = -0.058, -0.028
NH = 8
R_POLE = 0.0205


def _horse(color):
    def build():
        p = [
            core.sphere('body', 0.0031, mat=M('white'), segs=12, rings=8, scale=(1.9, 0.86, 1.0)),
            core.sphere('neck', 0.00155, loc=(0.0048, 0, 0.0024), mat=M('white'), segs=10, rings=6,
                        scale=(0.9, 0.8, 1.75), rot=(0, 0.5, 0)),
            core.sphere('head', 0.00135, loc=(0.0066, 0, 0.0046), mat=M('white'), segs=10, rings=6,
                        scale=(1.7, 0.82, 0.9), rot=(0, 0.5, 0)),
            # golden mane crest & cute pointed ears
            core.tube('mane', [(0.0032, 0, 0.0024), (0.0046, 0, 0.0046), (0.0059, 0, 0.0056)],
                      0.00048, mat=M('gold'), segs=6),
            core.cyl('earL', 0.00032, 0.0011, loc=(0.0056, 0.00055, 0.0057), rot=(0.2, -0.15, 0),
                     mat=M('white'), segs=6, r2=0.00008),
            core.cyl('earR', 0.00032, 0.0011, loc=(0.0056, -0.00055, 0.0057), rot=(-0.2, -0.15, 0),
                     mat=M('white'), segs=6, r2=0.00008),
            # colorful saddle blanket + golden bridle collar
            core.box('blanket', (0.0042, 0.0036, 0.0014), loc=(-0.0003, 0, 0.0021), mat=M('gold'), bevel=0.0003),
            core.box('saddle', (0.0032, 0.0032, 0.0014), loc=(-0.0004, 0, 0.0026), mat=M(color), bevel=0.00035),
            core.torus('bridle', 0.00125, 0.00026, loc=(0.0045, 0, 0.0022), rot=(0, 0.55, 0),
                       mat=M('gold'), seg=12, tube=5),
            core.tube('tail', [(-0.0055, 0, 0.0008), (-0.0068, 0, -0.0006), (-0.0072, 0, -0.0024)],
                      0.00052, mat=M('gold'), segs=6),
        ]
        for lx, ly in ((0.0036, 0.0011), (0.0036, -0.0011), (-0.0036, 0.0011), (-0.0036, -0.0011)):
            tilt = 0.36 if lx > 0 else -0.36
            p.append(core.cyl('leg', 0.00042, 0.0034, loc=(lx, ly, -0.0028), mat=M('white'), segs=6,
                              rot=(0, tilt, 0)))
            p.append(core.cyl('hoof', 0.00048, 0.00065, loc=(lx + (0.00065 if lx > 0 else -0.00065), ly, -0.0045),
                              mat=M('brass_dark'), segs=6))
        return p
    return pc.source('horse_' + color, build)


def build(park):
    core.join('carousel_base', [
        core.cyl('pad', 0.033, 0.0016, loc=(CX, CY, 0.0008), mat=M('stone'), segs=48),
        core.cyl('base', 0.0295, 0.0030, loc=(CX, CY, 0.0015), mat=M('cream'), segs=48, bevel=0.0005),
        core.torus('baserim', 0.0295, 0.00075, loc=(CX, CY, 0.0030), mat=M('brass_bright'), seg=48, tube=6),
        core.torus('basetrim', 0.0297, 0.00045, loc=(CX, CY, 0.0012), mat=M('red'), seg=48, tube=6),
    ], parent=park)

    spin = core.empty('ANIM_carousel', loc=(CX, CY, 0.003), parent=park,
                      props={'anim': 'spin', 'axis': 'y', 'speed': -0.9})
    p = [
        core.cyl('floor', 0.0275, 0.0016, loc=(0, 0, 0.0008), mat=M('wood_light'), segs=48),
        core.cyl('col', 0.0044, 0.034, loc=(0, 0, 0.0186), mat=M('cream'), segs=20),
        # warm glowing ceiling ring underneath the canopy so the horses glow warmly
        core.cyl('ceiling_glow', 0.0245, 0.0007, loc=(0, 0, 0.0342), mat=M('window_warm'), segs=32),
    ]
    for z in (0.006, 0.014, 0.022, 0.030):
        p.append(core.torus('band', 0.0045, 0.0006, loc=(0, 0, z), mat=M('gold'), seg=20, tube=6))

    G = 16
    r_out, r_top, z_out, z_top = 0.0288, 0.0038, 0.0355, 0.0472
    th = 0.0010
    for i in range(G):
        a0, a1 = TAU * i / G, TAU * (i + 1) / G
        mat = M('red' if i % 2 == 0 else 'cream')
        am = (a0 + a1) / 2
        # Clean non-twisted curved tent gore (4 radial stations from rim to apex)
        secs = []
        for u in (0.0, 0.35, 0.72, 1.0):
            r = r_out + (r_top - r_out) * u
            z = z_out + (z_top - z_out) * u - 0.0016 * math.sin(PI * u)
            dzm = -0.00045 * (1 - u)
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
        p.append(core.loft('gore', secs, mat=mat))
        # Scalloped valance skirt around rim
        ro, ri = r_out, r_out - 0.0010
        z_dip = z_out - 0.0040
        z_edge = z_out - 0.0031
        ring_o = [
            (ro * math.cos(a0), ro * math.sin(a0), z_out),
            (ro * math.cos(a1), ro * math.sin(a1), z_out),
            (ro * math.cos(a1), ro * math.sin(a1), z_edge),
            (ro * math.cos(am), ro * math.sin(am), z_dip),
            (ro * math.cos(a0), ro * math.sin(a0), z_edge),
        ]
        ring_i = [
            (ri * math.cos(a0), ri * math.sin(a0), z_out),
            (ri * math.cos(a1), ri * math.sin(a1), z_out),
            (ri * math.cos(a1), ri * math.sin(a1), z_edge),
            (ri * math.cos(am), ri * math.sin(am), z_dip),
            (ri * math.cos(a0), ri * math.sin(a0), z_edge),
        ]
        p.append(core.loft('valance', [ring_o, ring_i], mat=mat))
        # tiny gold tassel drop at each gore seam
        p.append(core.sphere('tassel', 0.00055, loc=(ro * math.cos(a0), ro * math.sin(a0), z_edge - 0.0005),
                             mat=M('gold'), segs=6, rings=5))

    p.append(core.torus('rimtrim', r_out + 0.0001, 0.00055, loc=(0, 0, z_out - 0.0002), mat=M('gold'), seg=48, tube=6))
    p.append(core.cyl('cap', 0.0048, 0.0032, loc=(0, 0, z_top + 0.0010), mat=M('brass_bright'), segs=16, r2=0.0012))
    p.append(core.sphere('ball', 0.0016, loc=(0, 0, z_top + 0.0033), mat=M('star_glow'), segs=10, rings=6))
    p.append(core.tube('flagpole', [(0, 0, z_top + 0.003), (0, 0, z_top + 0.0088)], 0.0003, mat=M('brass'), segs=5))
    p.append(core.prism('flag', [(0, 0), (0.0048, 0.0012), (0, 0.0024)], 0.0003, loc=(0, 0, z_top + 0.0062), mat=M('red')))

    horses = []
    for i in range(NH):
        a = TAU * i / NH
        x, y = R_POLE * math.cos(a), R_POLE * math.sin(a)
        p.append(core.cyl('pole', 0.00048, 0.033, loc=(x, y, 0.0182), mat=M('brass_bright'), segs=8))
        p.append(core.torus('polefoot', 0.0009, 0.0003, loc=(x, y, 0.0019), mat=M('gold'), seg=10, tube=5))
        horses.append((i, a, x, y))
    for i in range(24):
        a = TAU * (i + 0.5) / 24
        p.append(core.ico('bulb', 0.0009, loc=(0.0291 * math.cos(a), 0.0291 * math.sin(a), z_out - 0.0018),
                          mat=M('bulb_warm' if i % 2 else 'bulb_red'), sub=1))
    core.join('carousel_top', p, parent=spin)

    for i, a, x, y in horses:
        piv = core.empty(f'ANIM_horse_{i}', loc=(x, y, 0.0165), rot=(0, 0, a + PI / 2), parent=spin,
                         props={'anim': 'bob', 'axis': 'y', 'amp': 0.0032, 'period': 1.5, 'phase': PI * (i % 2)})
        core.instance(f'horse_{i}', _horse(pc.PAINTS[i % len(pc.PAINTS)]), parent=piv)
