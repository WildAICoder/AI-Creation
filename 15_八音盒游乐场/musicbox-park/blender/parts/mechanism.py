"""The 18-note movement seen through the front window: pinned cylinder, comb, gear train.

Pin angles come from shared/score.json, so the cylinder that is modelled here plucks
exactly the notes the web app plays, tooth for tooth.
"""
import math

from lib.core import PI, TAU, box, cyl, cyl_x, cyl_y, empty, join, prism
from lib.materials import M

CY, CZ, CR, CL = -0.118, 0.050, 0.011, 0.100   # cylinder axis position, radius, length
PITCH = 0.0052
N_TEETH = 18
X0 = -(N_TEETH - 1) * PITCH / 2
TIP_Y = CY + 0.0006            # comb tips sit just past the top of the cylinder
TIP_Z = CZ + CR + 0.0007
ROOT_Y0, ROOT_DY = -0.0965, -0.0085


def tooth_x(i):
    return X0 + i * PITCH


def tooth_root_y(i):
    return ROOT_Y0 + ROOT_DY * i / (N_TEETH - 1)


def build(root, score):
    brass, dark, steel = M('brass'), M('brass_dark'), M('steel')
    loop = score['loopSeconds']
    static = []

    # bedplate on four pillars, bearing blocks for the cylinder axle
    bed_z = CZ - 0.016
    static.append(box('bed', (0.130, 0.058, 0.002), loc=(0, CY + 0.014, bed_z), mat=dark, parent=root,
                      bevel=0.0005))
    for sx in (-1, 1):
        for sy in (-1, 1):
            static.append(cyl('pillar', 0.003, 0.021, loc=(sx * 0.055, CY + 0.014 + sy * 0.022, 0.0225),
                              mat=dark, parent=root, segs=12))
        static.append(box('bearing', (0.004, 0.010, 0.024), loc=(sx * 0.056, CY, bed_z + 0.013), mat=brass,
                          parent=root, bevel=0.0006))

    # comb: slanted base plate, teeth are separate nodes so they can flutter
    static.append(prism('comb_base', [(-0.051, -0.088), (-0.051, -0.0958), (0.051, -0.1057), (0.051, -0.088)],
                        0.003, loc=(0, 0, TIP_Z + 0.0004), mat=brass, parent=root, bevel=0.0004))
    for x, y in ((-0.040, -0.0915), (0.0, -0.0935), (0.040, -0.0955)):
        static.append(cyl('screw', 0.0014, 0.0012, loc=(x, y, TIP_Z + 0.0023), mat=steel, parent=root, segs=10))
    for i in range(N_TEETH):
        ry = tooth_root_y(i)
        length = TIP_Y - ry
        pivot = empty(f'ANIM_tooth_{i:02d}', loc=(tooth_x(i), ry, TIP_Z), parent=root,
                      props={'anim': 'tooth', 'tooth': i})
        box(f'tooth_{i:02d}', (0.0040, length, 0.0008), loc=(0, length / 2, 0), mat=brass, parent=pivot)

    # spring barrel, ratchet and a small gear that meshes with the crown wheel
    static.append(cyl('barrel', 0.0135, 0.011, loc=(-0.024, CY + 0.026, bed_z + 0.0065), mat=brass, parent=root,
                      segs=32, bevel=0.0008))
    static.append(cyl('ratchet', 0.0085, 0.0015, loc=(-0.024, CY + 0.026, bed_z + 0.0128), mat=dark, parent=root,
                      segs=24))
    gx = CL / 2 + 0.006
    static.append(cyl_x('gear', 0.0055, 0.002, loc=(gx, CY + 0.0150, CZ), mat=dark, parent=root, segs=20))
    static.append(cyl_y('worm', 0.0018, 0.030, loc=(gx, CY + 0.0150, CZ - 0.0065), mat=steel, parent=root, segs=10))
    join('mech_static', static, pivot=(0, 0, 0), parent=root)

    # cylinder with its pins and crown wheel
    cyl_pivot = empty('ANIM_cyl', loc=(0, CY, CZ), parent=root,
                      props={'anim': 'spin', 'axis': 'x', 'speed': -TAU / loop})
    cp = [cyl_x('barrel', CR, CL, loc=(0, 0, 0), mat=brass, parent=cyl_pivot, segs=48, bevel=0.0006),
          cyl_x('axle', 0.0022, CL + 0.022, loc=(0, 0, 0), mat=steel, parent=cyl_pivot, segs=12),
          cyl_x('crown', 0.0085, 0.0022, loc=(gx, 0, 0), mat=dark, parent=cyl_pivot, segs=24)]
    for sx in (-1, 1):
        cp.append(cyl_x('cap', CR + 0.0008, 0.002, loc=(sx * (CL / 2 + 0.0005), 0, 0), mat=dark, parent=cyl_pivot,
                        segs=48))
    for k in range(20):
        a = TAU * k / 20
        cp.append(box('crown_tooth', (0.0022, 0.0013, 0.0018),
                      loc=(gx, 0.0088 * math.sin(a), 0.0088 * math.cos(a)), rot=(-a, 0, 0), mat=dark,
                      parent=cyl_pivot))
    rp = CR + 0.0004
    for n in score['notes']:
        psi = -TAU * n['t'] / loop
        cp.append(cyl('pin', 0.00038, 0.0016, loc=(tooth_x(n['tooth']), rp * math.sin(psi), rp * math.cos(psi)),
                      rot=(-psi, 0, 0), mat=steel, parent=cyl_pivot, segs=6))
    join('mech_cylinder', cp, pivot=(0, 0, 0), parent=cyl_pivot)
