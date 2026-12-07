"""Train: a circular track around the park and a little steam train that circles it."""
import math

from lib import core
from lib.core import PI, TAU
from lib.materials import M
from . import park_common as pc

R = 0.132
SPEED = 0.042
SPACING = 0.0245


def _wheels(p, xs, ys, r):
    for x in xs:
        for y in ys:
            p.append(core.cyl_y('wheel', r, 0.0008, loc=(x, y, r), mat=M('brass'), segs=12))


def _loco():
    p = [
        core.box('frame', (0.0200, 0.0062, 0.0012), loc=(0, 0, 0.0030), mat=M('black'), bevel=0.0002),
        core.cyl_x('boiler', 0.0030, 0.0105, loc=(0.0030, 0, 0.0064), mat=M('red'), segs=18),
        core.torus('bband1', 0.00305, 0.00024, loc=(0.0005, 0, 0.0064), rot=(0, PI / 2, 0), mat=M('brass_bright'), seg=18, tube=5),
        core.torus('bband2', 0.00305, 0.00024, loc=(0.0055, 0, 0.0064), rot=(0, PI / 2, 0), mat=M('brass_bright'), seg=18, tube=5),
        core.cyl_x('smokebox', 0.0031, 0.0022, loc=(0.0090, 0, 0.0064), mat=M('black'), segs=18),
        # festive mini Christmas wreath on the front of the locomotive
        core.torus('frontwreath', 0.0017, 0.00045, loc=(0.0103, 0, 0.0061), rot=(0, PI / 2, 0), mat=M('green'), seg=14, tube=5),
        core.sphere('frontbow', 0.00055, loc=(0.0106, 0, 0.0046), mat=M('red'), segs=6, rings=5),
        core.cyl('chimney', 0.0009, 0.0036, loc=(0.0082, 0, 0.0108), mat=M('black'), segs=12, r2=0.0013),
        core.cyl('chimneycap', 0.0016, 0.0006, loc=(0.0082, 0, 0.0128), mat=M('brass_bright'), segs=12),
        core.sphere('dome', 0.0014, loc=(0.0035, 0, 0.0096), mat=M('brass_bright'), segs=12, rings=6),
        core.box('cab', (0.0062, 0.0066, 0.0074), loc=(-0.0068, 0, 0.0073), mat=M('red'), bevel=0.0004),
        core.box('cabwin', (0.0040, 0.0068, 0.0024), loc=(-0.0068, 0, 0.0084), mat=M('cabin_glow')),
        core.box('roof', (0.0078, 0.0074, 0.0008), loc=(-0.0068, 0, 0.0114), mat=M('cream'), bevel=0.0003),
        core.box('roofsnow', (0.0068, 0.0066, 0.0006), loc=(-0.0068, 0, 0.0120), mat=M('snow'), bevel=0.00025),
        core.prism('cow', [(0.0105, 0.0010), (0.0132, 0.0010), (0.0105, 0.0042)], 0.0056, rot=(PI / 2, 0, 0), mat=M('black')),
        core.cyl_x('lamp', 0.0010, 0.0012, loc=(0.0103, 0, 0.0089), mat=M('bulb_warm'), segs=10),
        core.box('buffer', (0.0008, 0.0070, 0.0012), loc=(0.0100, 0, 0.0030), mat=M('black')),
    ]
    _wheels(p, (-0.0062, 0.0, 0.0062), (-0.0035, 0.0035), 0.0021)
    for sy in (-1, 1):
        p.append(core.box('rod', (0.0128, 0.0004, 0.0006), loc=(0, sy * 0.0041, 0.0021), mat=M('steel')))
    p.extend(pc.rider_parts('coat_blue', 'navy', z=0.0066))
    for o in p[-3:]:
        o.location.x -= 0.0068
    return pc.source('loco', lambda: p)


def _coach(color):
    def build():
        p = [
            core.box('frame', (0.0170, 0.0058, 0.0010), loc=(0, 0, 0.0028), mat=M('black')),
            core.box('body', (0.0150, 0.0062, 0.0062), loc=(0, 0, 0.0064), mat=M(color), bevel=0.0005),
            core.box('stripe', (0.0152, 0.0063, 0.0006), loc=(0, 0, 0.0050), mat=M('gold')),
            core.box('win', (0.0122, 0.0064, 0.0022), loc=(0, 0, 0.0072), mat=M('window_warm')),
            core.box('roof', (0.0162, 0.0068, 0.0010), loc=(0, 0, 0.0100), mat=M('cream'), bevel=0.0004),
            core.box('roofsnow', (0.0148, 0.0058, 0.0006), loc=(0, 0, 0.0107), mat=M('snow'), bevel=0.00025),
        ]
        # window mullions so the warm lit coach looks like tiny cosy train compartments
        for mx in (-0.0030, 0.0, 0.0030):
            p.append(core.box('mull', (0.0005, 0.0066, 0.0024), loc=(mx, 0, 0.0072), mat=M(color)))
        _wheels(p, (-0.0050, 0.0050), (-0.0033, 0.0033), 0.0019)
        return p
    return pc.source('coach_' + color, build)


def _wagon():
    def build():
        p = [
            core.box('frame', (0.0140, 0.0058, 0.0010), loc=(0, 0, 0.0028), mat=M('black')),
            core.box('bed', (0.0120, 0.0060, 0.0030), loc=(0, 0, 0.0048), mat=M('green'), bevel=0.0003),
            core.box('trim', (0.0122, 0.0062, 0.0005), loc=(0, 0, 0.0062), mat=M('gold')),
            core.box('g1', (0.0034, 0.0034, 0.0030), loc=(-0.0030, 0, 0.0078), mat=M('red'), bevel=0.0002),
            core.box('r1', (0.0036, 0.0008, 0.0032), loc=(-0.0030, 0, 0.0078), mat=M('gold')),
            core.box('g2', (0.0030, 0.0030, 0.0026), loc=(0.0012, 0.0006, 0.0076), mat=M('blue'), bevel=0.0002),
            core.box('r2', (0.0007, 0.0032, 0.0028), loc=(0.0012, 0.0006, 0.0076), mat=M('white')),
            core.box('g3', (0.0026, 0.0026, 0.0036), loc=(0.0040, -0.0006, 0.0081), mat=M('yellow'), bevel=0.0002),
            # tiny glowing fairy bulb nestled among the presents
            core.ico('wbulb', 0.00065, loc=(0.0, -0.0018, 0.0084), mat=M('bulb_warm'), sub=1),
        ]
        _wheels(p, (-0.0042, 0.0042), (-0.0033, 0.0033), 0.0019)
        return p
    return pc.source('wagon', build)


def build(park):
    tr = [
        core.lathe('ballast', [(0.1245, 0.0), (0.1395, 0.0), (0.1395, 0.0006), (0.1245, 0.0006), (0.1245, 0.0)],
                   mat=M('gravel'), segs=96),
        core.torus('rail_in', R - 0.0035, 0.00055, loc=(0, 0, 0.0013), mat=M('steel'), seg=128, tube=6),
        core.torus('rail_out', R + 0.0035, 0.00055, loc=(0, 0, 0.0013), mat=M('steel'), seg=128, tube=6),
    ]
    for i in range(72):
        a = TAU * i / 72
        tr.append(core.box('tie', (0.0115, 0.0020, 0.0007), loc=pc.polar(R, a, 0.0009), rot=(0, 0, a),
                           mat=M('wood_light' if i % 2 else 'walnut_dark')))
    core.join('train_track', tr, parent=park)

    vehicles = [('loco', _loco()), ('coach', _coach('blue')), ('wagon', _wagon())]
    phase0 = 1.95
    for i, (name, src) in enumerate(vehicles):
        piv = core.empty(f'ANIM_train_{i}', loc=(R, 0, 0.0019), parent=park,
                         props={'anim': 'path', 'radius': R, 'speed': SPEED, 'phase': phase0 - i * SPACING / R})
        core.instance(f'train_{i}', src, parent=piv)
