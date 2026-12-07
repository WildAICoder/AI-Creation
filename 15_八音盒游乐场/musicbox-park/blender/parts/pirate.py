"""Pirate ship: a pendulum hull with mast, sail, benches and a few brave riders."""
import math

from lib import core
from lib.core import PI, TAU
from lib.materials import M
from . import park_common as pc

CX, CY = -0.072, 0.036
PZ = 0.050
HZ = -0.034          # hull centre below the pivot
DECK = 0.0006        # deck height above the hull centre
#        x       half-w   gunwale  keel
SEC = [(-0.0230, 0.0010, 0.0052, -0.0010),
       (-0.0170, 0.0042, 0.0022, -0.0040),
       (-0.0060, 0.0060, 0.0006, -0.0048),
       (0.0060, 0.0060, 0.0006, -0.0048),
       (0.0170, 0.0052, 0.0016, -0.0040),
       (0.0230, 0.0040, 0.0042, -0.0012)]


def half_w(x):
    """Hull half-width at station x (linear between the modelled sections)."""
    for (x0, w0, _, _), (x1, w1, _, _) in zip(SEC, SEC[1:]):
        if x0 <= x <= x1:
            return w0 + (w1 - w0) * (x - x0) / (x1 - x0)
    return SEC[0][1] if x < SEC[0][0] else SEC[-1][1]


def _ring(x, w, g, k, inset=0.0006):
    """Closed cross-section: outer hull, gunwale tops, inner bulwarks and the deck."""
    def pt(f, z):
        return (x, w * f, HZ + z)
    outer = [pt(-1.0, g), pt(-0.8, k + 0.35 * (g - k)), pt(-0.45, k + 0.08 * (g - k)), pt(0.0, k),
             pt(0.45, k + 0.08 * (g - k)), pt(0.8, k + 0.35 * (g - k)), pt(1.0, g)]
    wi = max(w - inset, 0.0002)
    inner = [pt(wi / w, g), pt(wi / w, DECK), pt(-wi / w, DECK), pt(-wi / w, g)]
    return outer + inner


def build(park):
    st = [
        core.box('deck', (0.052, 0.024, 0.003), loc=(CX, CY, 0.0015), mat=M('wood_light'), bevel=0.0006),
        core.box('step', (0.014, 0.006, 0.0015), loc=(CX, CY - 0.014, 0.00075), mat=M('stone')),
        core.cyl_y('axle', 0.0016, 0.029, loc=(CX, CY, PZ), mat=M('steel'), segs=10),
    ]
    for sy in (-1, 1):
        y = CY + sy * 0.0125
        for sx in (-1, 1):
            st.append(core.tube('leg', [(CX + sx * 0.017, y, 0.003), (CX, y, PZ)], 0.0015, mat=M('cream'), segs=8))
            # festive warm fairy bulbs climbing the A-frame legs
            for k in range(1, 4):
                u = k / 4.2
                lx = CX + sx * 0.017 * (1 - u)
                lz = 0.003 + (PZ - 0.003) * u
                st.append(core.ico('legbulb', 0.00065, loc=(lx, y + sy * 0.0016, lz), mat=M('bulb_warm'), sub=1))
        st.append(core.tube('brace', [(CX - 0.0095, y, 0.0245), (CX + 0.0095, y, 0.0245)], 0.0009, mat=M('red'), segs=6))
        st.append(core.cyl_y('boss', 0.0030, 0.0026, loc=(CX, y, PZ), mat=M('brass_bright'), segs=12))
    core.join('pirate_base', st, parent=park)

    piv = core.empty('ANIM_pirate', loc=(CX, CY, PZ), parent=park,
                     props={'anim': 'pendulum', 'axis': 'z', 'amp': 0.5, 'period': 3.2})
    p = [core.loft('hull', [_ring(*s) for s in SEC], mat=M('red'))]
    for sy in (-1, 1):
        p.append(core.tube('trim', [(x, sy * w, HZ + g + 0.0002) for x, w, g, k in SEC], 0.00055, mat=M('gold'), segs=6))
        for x in (-0.0105, 0.0105):
            p.append(core.tube('arm', [(0, sy * 0.0058, 0), (x, sy * 0.0058, HZ + 0.0012)], 0.0005, mat=M('brass'), segs=6))
    p.append(core.cyl_y('yoke', 0.0008, 0.0124, loc=(0, 0, 0), mat=M('steel'), segs=8))

    # mast, yard, gracefully billowed sail, golden star pennant
    p.append(core.tube('mast', [(0, 0, HZ + DECK), (0, 0, HZ + 0.0220)], 0.00055, mat=M('wood_light'), segs=6))
    p.append(core.cyl('nest', 0.0017, 0.0012, loc=(0, 0, HZ + 0.0150), mat=M('wood_light'), segs=10, r2=0.0021))
    p.append(core.cyl_y('yard', 0.00042, 0.0128, loc=(0, 0, HZ + 0.0195), mat=M('wood_light'), segs=6))
    # curved billowed sail loft
    sail_secs = []
    for k in range(5):
        u = k / 4
        zz = HZ + 0.0104 + u * 0.0090
        bulge = 0.0022 * math.sin(PI * u)
        hw = 0.0055 * (0.94 + 0.08 * math.sin(PI * u))
        sail_secs.append([
            (0.0005 + bulge, -hw, zz), (0.0005 + bulge, hw, zz),
            (0.0001 + bulge, hw, zz), (0.0001 + bulge, -hw, zz),
        ])
    p.append(core.loft('sail', sail_secs, mat=M('cream')))
    # warm crimson stripe across the center of the billowed sail
    p.append(core.box('sail_stripe', (0.0006, 0.0110, 0.0016), loc=(0.0025, 0, HZ + 0.0149), mat=M('red')))
    p.append(core.prism('flag', [(0, 0), (0.0044, 0.0011), (0, 0.0022)], 0.0003, loc=(0, 0, HZ + 0.0202), mat=M('red')))
    p.append(core.sphere('mast_glow', 0.0008, loc=(0, 0, HZ + 0.0226), mat=M('bulb_warm'), segs=8, rings=5))
    p.append(core.tube('bowsprit', [(-0.0225, 0, HZ + 0.0050), (-0.0290, 0, HZ + 0.0088)], 0.00042, mat=M('wood_light'), segs=6))
    p.append(core.sphere('figurehead', 0.0012, loc=(-0.0240, 0, HZ + 0.0051), mat=M('gold'), segs=8, rings=5))
    p.append(core.sphere('bow_bulb', 0.00075, loc=(-0.0292, 0, HZ + 0.0090), mat=M('bulb_warm'), segs=8, rings=5))
    p.append(core.tube('lanternpost', [(0.0215, 0, HZ + 0.0042), (0.0215, 0, HZ + 0.0085)], 0.0003, mat=M('brass'), segs=5))
    p.append(core.sphere('lantern', 0.0010, loc=(0.0215, 0, HZ + 0.0093), mat=M('bulb_warm'), segs=8, rings=5))

    # benches with riders
    for k, x in enumerate((-0.0125, -0.0075, 0.0075, 0.0125)):
        w = 0.0048 if abs(x) > 0.01 else 0.0052
        p.append(core.box('bench', (0.0016, w * 2, 0.0008), loc=(x, 0, HZ + DECK + 0.0014), mat=M('wood_light')))
        for sy in (-1, 1):
            rider = pc.rider_parts(pc.COATS[(k * 2 + (sy > 0)) % len(pc.COATS)], pc.PAINTS[(k + sy + 2) % 6],
                                   z=HZ + DECK + 0.0012)
            for o in rider:
                o.location.x += x
                o.location.y += sy * w * 0.5
            p.extend(rider)
    for i in range(10):
        x = -0.018 + i * 0.004
        for sy in (-1, 1):
            p.append(core.ico('bulb', 0.0007, loc=(x, sy * (half_w(x) + 0.0003), HZ + 0.0006), mat=M('bulb_warm'), sub=1))
    core.join('pirate_ship', p, parent=piv)
