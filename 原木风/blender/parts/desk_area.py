"""
Left Wall (X=0, Y=0..3.25m): 3.25m Floating Beechwood Desk, 8-door White PET Upper Cabinets,
4-bay Open Oak Display Shelf + all collectibles, White & Wood SKADIS Pegboards,
Dual 32" Gaming Setups (Left Cream/White + Right Orange/Black/White), 3-Tier Camping Rack,
Upgraded Multi-Material Dual Chairs (Stitched Latte Leather + Pearl-White/Silver-Grey Bionic Mesh),
Under-Desk Black PC + EKO Bin, and Retro Orange Wall Tube Lamp with 7 Figurines.
"""
import math
import bpy
from mathutils import Vector, Euler
from .utils import (
    get_or_create_collection,
    add_box,
    add_box_bounds,
    add_textured_quad,
    add_cylinder,
    add_sphere,
    add_pillow,
    add_tube,
)

ROOM_D = 3.25


def _add_chibi_figure(name, pos, M, col, hair_mat, outfit_mat, scale=1.0, yaw=0.0):
    """Cute blind-box chibi figurine (round head, hair cap, body, tiny base)."""
    x, y, z = pos
    s = scale
    add_cylinder(f"{name}_Base", (x, y, z + 0.004 * s), 0.015 * s, 0.008 * s, mat=M["white_matte"], col=col, verts=14)
    add_cylinder(f"{name}_Body", (x, y, z + 0.024 * s), 0.015 * s, 0.032 * s, radius2=0.010 * s, mat=outfit_mat, col=col, verts=14)
    add_sphere(f"{name}_Head", (x, y, z + 0.052 * s), 0.019 * s, mat=M["fig_skin"], col=col, segs=14, rings=10)
    hx = x - math.cos(yaw) * 0.003 * s
    hy = y - math.sin(yaw) * 0.003 * s
    add_sphere(f"{name}_Hair", (hx, hy, z + 0.059 * s), 0.020 * s, mat=hair_mat, col=col, scale=(1.05, 1.05, 0.85), segs=14, rings=10)


def _add_book_row(prefix, x_back, y_start, z_base, books, M, col):
    """Add a neat row of upright books along Y on the left wall shelf, spines facing +X."""
    y_cur = y_start
    for idx, (thick, depth, height, mat_key) in enumerate(books):
        mat_body = M.get(mat_key, M["white_matte"])
        yc = y_cur + thick * 0.5
        xc = x_back + depth * 0.5
        zc = z_base + height * 0.5
        add_box(f"{prefix}_{idx}", (xc, yc, zc), (depth, thick - 0.002, height), mat=mat_body, col=col, bevel=0.002)
        if mat_key.startswith("book_"):
            sx = x_back + depth + 0.0008
            add_textured_quad(
                f"{prefix}_{idx}_Spine",
                [(sx, y_cur + 0.002, z_base + 0.002), (sx, y_cur + thick - 0.002, z_base + 0.002),
                 (sx, y_cur + thick - 0.002, z_base + height - 0.002), (sx, y_cur + 0.002, z_base + height - 0.002)],
                mat=mat_body,
                col=col,
            )
        y_cur += thick


def _build_lego_porsche(pos, M, col):
    """Detailed White LEGO Technic Porsche 911 RSR on upper open shelf Bay 4."""
    x, y, z = pos
    add_box("Porsche_Chassis", (x, y, z + 0.026), (0.145, 0.31, 0.018), mat=M["matte_black"], col=col, bevel=0.003)
    add_box("Porsche_BodyLower", (x, y, z + 0.048), (0.158, 0.32, 0.032), mat=M["white_gloss"], col=col, bevel=0.008, bevel_segs=3, smooth=True)
    add_box("Porsche_Hood", (x, y - 0.095, z + 0.056), (0.145, 0.11, 0.024), mat=M["white_gloss"], col=col, rot=(0.14, 0, 0), bevel=0.008)
    add_box("Porsche_StripeRed", (x, y - 0.06, z + 0.068), (0.026, 0.14, 0.005), mat=M["red_box"], col=col)
    add_box("Porsche_Cabin", (x, y + 0.015, z + 0.082), (0.125, 0.145, 0.042), mat=M["tinted_glass"], col=col, bevel=0.012, bevel_segs=3, smooth=True)
    add_box("Porsche_Roof", (x, y + 0.022, z + 0.100), (0.118, 0.11, 0.014), mat=M["white_gloss"], col=col, bevel=0.006)
    add_box("Porsche_WingStrutL", (x - 0.038, y + 0.135, z + 0.082), (0.008, 0.018, 0.048), mat=M["matte_black"], col=col)
    add_box("Porsche_WingStrutR", (x + 0.038, y + 0.135, z + 0.082), (0.008, 0.018, 0.048), mat=M["matte_black"], col=col)
    add_box("Porsche_WingBlade", (x, y + 0.148, z + 0.105), (0.162, 0.042, 0.007), mat=M["matte_black"], col=col, bevel=0.002)
    add_box("Porsche_WingEndL", (x - 0.081, y + 0.148, z + 0.100), (0.005, 0.052, 0.028), mat=M["matte_black"], col=col)
    add_box("Porsche_WingEndR", (x + 0.081, y + 0.148, z + 0.100), (0.005, 0.052, 0.028), mat=M["matte_black"], col=col)
    for wx in (x - 0.078, x + 0.078):
        for wy in (y - 0.098, y + 0.095):
            add_cylinder(f"Porsche_Tire_{wx:.2f}_{wy:.2f}", (wx, wy, z + 0.029), 0.029, 0.024, mat=M["rubber_black"], col=col, rot=(0, math.pi / 2, 0), verts=22)
            add_cylinder(f"Porsche_Rim_{wx:.2f}_{wy:.2f}", (wx + (0.004 if wx > x else -0.004), wy, z + 0.029), 0.018, 0.019, mat=M["dark_gunmetal"], col=col, rot=(0, math.pi / 2, 0), verts=16)


def _build_monitor_32(prefix, center_y, x_screen, z_center, M, col, has_asus_stand=False):
    """32-inch ultra-slim 16:9 gaming monitor facing +X + top clamped eye-care lightbar."""
    w = 0.715
    h = 0.415
    d = 0.026
    add_box(f"{prefix}_Frame", (x_screen - d * 0.5, center_y, z_center), (d, w, h), mat=M["matte_black"], col=col, bevel=0.003)
    add_box(f"{prefix}_BackBulge", (x_screen - d - 0.014, center_y, z_center - 0.01), (0.028, w * 0.55, h * 0.52), mat=M["dark_gunmetal"], col=col, bevel=0.008)
    sx = x_screen + 0.0012
    bm = 0.009
    bm_bot = 0.016
    add_textured_quad(
        f"Monitor_Screen_{prefix}",
        [(sx, center_y - w * 0.5 + bm, z_center - h * 0.5 + bm_bot),
         (sx, center_y + w * 0.5 - bm, z_center - h * 0.5 + bm_bot),
         (sx, center_y + w * 0.5 - bm, z_center + h * 0.5 - bm),
         (sx, center_y - w * 0.5 + bm, z_center + h * 0.5 - bm)],
        mat=M["monitor_screen"],
        col=col,
    )
    add_cylinder(f"{prefix}_ArmNeck", (x_screen - 0.045, center_y, z_center - h * 0.5 - 0.03), 0.016, 0.14, mat=M["dark_gunmetal"], col=col, rot=(0, 0.25, 0))
    if has_asus_stand:
        add_box(f"{prefix}_StandFoot", (x_screen - 0.03, center_y, 0.842), (0.12, 0.20, 0.012), mat=M["dark_gunmetal"], col=col, bevel=0.003)

    lb_z = z_center + h * 0.5 + 0.022
    add_box(f"Lightbar_{prefix}_Bar", (x_screen + 0.024, center_y, lb_z), (0.026, 0.48, 0.022), mat=M["white_matte"], col=col, bevel=0.005)
    add_box(f"Lightbar_{prefix}_LED", (x_screen + 0.024, center_y, lb_z - 0.011), (0.016, 0.45, 0.004), mat=M["led_daywhite"], col=col)
    add_box(f"Lightbar_{prefix}_Clamp", (x_screen - 0.025, center_y, lb_z - 0.005), (0.085, 0.045, 0.028), mat=M["white_matte"], col=col, bevel=0.004)


def _build_edifier_speaker(name, center_y, x_pos, z_base, M, col):
    """White Edifier MR4 studio monitor speaker facing +X."""
    w = 0.140
    d = 0.175
    h = 0.228
    xc = x_pos
    zc = z_base + h * 0.5
    add_box(f"{name}_Box", (xc, center_y, zc), (d, w, h), mat=M["white_matte"], col=col, bevel=0.005)
    fx = xc + d * 0.5 + 0.001
    add_cylinder(f"{name}_WooferRim", (fx, center_y, z_base + 0.085), 0.048, 0.006, mat=M["matte_black"], col=col, rot=(0, math.pi / 2, 0), verts=28)
    add_cylinder(f"{name}_WooferCone", (fx + 0.002, center_y, z_base + 0.085), 0.038, 0.005, mat=M["dark_gunmetal"], col=col, rot=(0, math.pi / 2, 0), verts=24)
    add_sphere(f"{name}_WooferCap", (fx + 0.002, center_y, z_base + 0.085), 0.014, mat=M["matte_black"], col=col, scale=(0.45, 1.0, 1.0))
    add_cylinder(f"{name}_TweeterRing", (fx, center_y, z_base + 0.174), 0.022, 0.004, mat=M["cream_plastic"], col=col, rot=(0, math.pi / 2, 0), verts=20)
    add_sphere(f"{name}_TweeterDome", (fx + 0.002, center_y, z_base + 0.174), 0.011, mat=M["matte_black"], col=col, scale=(0.55, 1.0, 1.0))
    add_cylinder(f"{name}_Knob", (fx + 0.004, center_y + 0.044, z_base + 0.026), 0.009, 0.010, mat=M["matte_black"], col=col, rot=(0, math.pi / 2, 0), verts=16)


def _build_left_cream_chair(pos, yaw, M, col):
    """
    Upgraded Warm Latte-Cream Stitched Faux-Leather Swivel Chair (01_抄, 02_抄, 15_双):
    - Matte-black 5-star tapered spider base + dual-wheel casters + chrome hydraulic piston
    - Under-seat black tilt mechanism with height lever & tension knob
    - Deep stitched latte-cream leather seat + raised piping seams + plump side bolsters
    - Sculpted wing backrest with vertical tailoring seam & gathered top cushion bolster
    - Curved black metal side-wrap armrest frames with padded stitched leather armrest tops
    """
    root = bpy.data.objects.new("Chair_Left_Cream", None)
    root.location = Vector(pos)
    root.rotation_euler = Euler((0, 0, yaw), 'XYZ')
    col.objects.link(root)

    parts = []
    # 5-star matte black cast aluminum base with twin-wheel hooded casters
    parts.append(add_cylinder("LC_BaseHub", (0, 0, 0.102), 0.042, 0.056, mat=M["matte_black"], col=col, verts=22))
    for i in range(5):
        a = i * (2.0 * math.pi / 5.0)
        ex, ey = math.cos(a) * 0.295, math.sin(a) * 0.295
        parts.append(add_tube(f"LC_Leg_{i}", [(0, 0, 0.105), (ex * 0.48, ey * 0.48, 0.088), (ex, ey, 0.062)], radius=0.0145, mat=M["matte_black"], col=col))
        # Stem + caster hood + twin rubber wheels
        parts.append(add_cylinder(f"LC_CasterStem_{i}", (ex, ey, 0.050), 0.008, 0.024, mat=M["chrome"], col=col, verts=12))
        parts.append(add_cylinder(f"LC_Caster_{i}", (ex, ey, 0.026), 0.025, 0.036, mat=M["rubber_black"], col=col, rot=(math.pi / 2, 0, a), verts=18))
        parts.append(add_cylinder(f"LC_CasterCap_{i}", (ex, ey, 0.026), 0.012, 0.040, mat=M["dark_gunmetal"], col=col, rot=(math.pi / 2, 0, a), verts=14))

    # Telescoping pneumatic cylinder (matte-black lower + gleaming chrome upper piston!)
    parts.append(add_cylinder("LC_GasLower", (0, 0, 0.20), 0.027, 0.19, mat=M["matte_black"], col=col, verts=22))
    parts.append(add_cylinder("LC_GasChrome", (0, 0, 0.34), 0.018, 0.14, mat=M["chrome"], col=col, verts=20))
    # Under-seat tilt chassis + tension knob + height paddle lever
    parts.append(add_box("LC_Mech", (0.01, 0, 0.415), (0.21, 0.17, 0.052), mat=M["matte_black"], col=col, bevel=0.006))
    parts.append(add_cylinder("LC_TensionKnob", (-0.075, 0, 0.382), 0.024, 0.048, mat=M["matte_black"], col=col, verts=16))
    parts.append(add_tube("LC_Lever", [(0.02, 0.08, 0.41), (0.02, 0.21, 0.39)], radius=0.005, mat=M["chrome"], col=col))
    parts.append(add_box("LC_LeverPad", (0.02, 0.225, 0.388), (0.034, 0.042, 0.012), mat=M["matte_black"], col=col, bevel=0.003))

    # Plush stitched warm latte-cream leather seat + raised side bolsters + piping trim
    parts.append(add_pillow("LC_Seat", (-0.015, 0, 0.482), (0.49, 0.51, 0.108), mat=M["cream_leather"], col=col, puff=0.22, subdiv=3))
    parts.append(add_box("LC_SeatUnderPan", (-0.01, 0, 0.435), (0.42, 0.44, 0.026), mat=M["matte_black"], col=col, bevel=0.008))
    # Perimeter stitched piping bead along seat edge
    seat_pipe = [
        (-0.24, -0.23, 0.485), (-0.24, 0.23, 0.485),
        (0.21, 0.23, 0.485), (0.21, -0.23, 0.485), (-0.24, -0.23, 0.485),
    ]
    parts.append(add_tube("LC_SeatPiping", seat_pipe, radius=0.0065, mat=M["cream_leather_piping"], col=col, bevel_res=5))

    # Sculpted curved latte-cream backrest with plump side wings & gathered top crest pillow!
    parts.append(add_pillow("LC_BackMain", (0.215, 0, 0.785), (0.105, 0.485, 0.535), mat=M["cream_leather"], col=col, rot=(0, 0.14, 0), puff=0.22, subdiv=3))
    # Soft side hugging bolster wings
    for sy in (-0.225, 0.225):
        parts.append(add_pillow(f"LC_BackWing_{sy:.2f}", (0.185, sy, 0.775), (0.095, 0.088, 0.46), mat=M["cream_leather"], col=col, rot=(0, 0.14, -0.25 if sy > 0 else 0.25), puff=0.28, subdiv=2))
    # Gathered plump leather pillow crest across top edge (iconic detail in 02_抄 & 15_双!)
    parts.append(add_pillow("LC_BackCrest", (0.242, 0, 1.032), (0.102, 0.465, 0.118), mat=M["cream_leather"], col=col, rot=(0, 0.14, 0), puff=0.30, subdiv=3))
    # Vertical stitched seam accent strip down the outer back
    parts.append(add_tube("LC_BackCenterSeam", [(0.245, 0, 0.54), (0.270, 0, 0.78), (0.295, 0, 1.02)], radius=0.0055, mat=M["cream_leather_piping"], col=col, bevel_res=5))

    # Sleek curved black-metal side-wrap armrest frames with padded latte-cream leather pads
    for sy in (-0.262, 0.262):
        parts.append(add_tube(
            f"LC_ArmFrame_{sy:.2f}",
            [(0.02, sy * 0.76, 0.435), (0.03, sy, 0.475), (0.05, sy, 0.648), (-0.09, sy, 0.652)],
            radius=0.013,
            mat=M["matte_black"],
            col=col,
        ))
        # Rear strut connecting armrest to backrest
        parts.append(add_tube(
            f"LC_ArmRear_{sy:.2f}",
            [(0.05, sy, 0.648), (0.16, sy * 0.94, 0.655)],
            radius=0.011,
            mat=M["matte_black"],
            col=col,
        ))
        parts.append(add_box(f"LC_ArmPad_{sy:.2f}", (-0.01, sy, 0.668), (0.295, 0.062, 0.032), mat=M["cream_leather"], col=col, bevel=0.012, bevel_segs=3, smooth=True))

    for p in parts:
        p.parent = root


def _build_right_ergo_chair(pos, yaw, M, col):
    """
    Upgraded Multi-Material Bionic Ergonomic Mesh Gaming Chair (01_抄, 02_抄, 08_抄):
    - Pearl-white sculpted exoskeleton frame + cool silver-grey breathable woven mesh
    - Polished chrome hydraulic piston + dark metallic grey mechanical spine dampers & joints
    - 4 pairs of organic curved bionic flex ribs wrapping behind contoured mesh backrest
    - Brushed-silver headrest bridge emblem + contoured cool-grey mesh headrest
    - Two-tone 4D armrests (silver metal stems + pearl-white outer arms + soft dove-grey PU pads)
    - Architectural 5-star tapered pearl-white base + two-tone hooded dark-rubber casters
    """
    root = bpy.data.objects.new("Chair_Right_ErgoWhite", None)
    root.location = Vector(pos)
    root.rotation_euler = Euler((0, 0, yaw), 'XYZ')
    col.objects.link(root)

    parts = []
    # 5-star architectural tapered pearl-white base + two-tone hooded dark-rubber casters
    parts.append(add_cylinder("RC_BaseHub", (0, 0, 0.104), 0.046, 0.058, mat=M["ergo_white"], col=col, verts=24))
    parts.append(add_cylinder("RC_BaseRing", (0, 0, 0.134), 0.038, 0.010, mat=M["silver_metal"], col=col, verts=24))
    for i in range(5):
        a = i * (2.0 * math.pi / 5.0) + 0.3
        ex, ey = math.cos(a) * 0.31, math.sin(a) * 0.31
        parts.append(add_tube(f"RC_Leg_{i}", [(0, 0, 0.108), (ex * 0.50, ey * 0.50, 0.092), (ex, ey, 0.060)], radius=0.016, mat=M["ergo_white"], col=col))
        # Silver stem + pearl-white caster hood + dark charcoal twin tread wheels
        parts.append(add_cylinder(f"RC_CasterStem_{i}", (ex, ey, 0.048), 0.008, 0.022, mat=M["chrome"], col=col, verts=12))
        parts.append(add_cylinder(f"RC_CasterWheel_{i}", (ex, ey, 0.026), 0.026, 0.038, mat=M["rubber_black"], col=col, rot=(math.pi / 2, 0, a), verts=18))
        parts.append(add_cylinder(f"RC_CasterRim_{i}", (ex, ey, 0.026), 0.014, 0.041, mat=M["ergo_pad_grey"], col=col, rot=(math.pi / 2, 0, a), verts=16))
        parts.append(add_sphere(f"RC_CasterHood_{i}", (ex, ey, 0.040), 0.025, mat=M["ergo_white"], col=col, scale=(1.05, 1.05, 0.62)))

    # Chrome telescoping gas-lift column + dark-grey/silver under-seat synchronized mechanism
    parts.append(add_cylinder("RC_GasLower", (0, 0, 0.195), 0.028, 0.15, mat=M["ergo_white"], col=col, verts=22))
    parts.append(add_cylinder("RC_GasChrome", (0, 0, 0.33), 0.020, 0.16, mat=M["chrome"], col=col, verts=22))
    parts.append(add_box("RC_MechBody", (0.01, 0, 0.425), (0.24, 0.20, 0.062), mat=M["ergo_accent_grey"], col=col, bevel=0.012))
    parts.append(add_box("RC_MechShell", (0.01, 0, 0.435), (0.26, 0.22, 0.042), mat=M["ergo_white"], col=col, bevel=0.012))
    # Brushed-silver adjustment paddle levers under seat
    for sy in (-0.15, 0.15):
        parts.append(add_box(f"RC_Paddle_{sy:.2f}", (-0.02, sy, 0.412), (0.048, 0.068, 0.010), mat=M["silver_metal"], col=col, bevel=0.003))

    # Contoured pearl-white outer seat frame + breathable cool silver-grey woven mesh waterfall seat!
    parts.append(add_box("RC_SeatRim", (-0.015, 0, 0.476), (0.495, 0.515, 0.056), mat=M["ergo_white"], col=col, bevel=0.024, bevel_segs=3, smooth=True))
    parts.append(add_pillow("RC_SeatMesh", (-0.020, 0, 0.500), (0.445, 0.462, 0.054), mat=M["ergo_mesh"], col=col, puff=0.16, subdiv=3))
    # Waterfall soft front thigh bolster cushion
    parts.append(add_cylinder("RC_SeatFrontRoll", (-0.235, 0, 0.486), 0.028, 0.42, mat=M["ergo_mesh"], col=col, rot=(math.pi / 2, 0, 0), verts=20))

    # Iconic Bionic Exoskeleton Spine & Twin Dampers (matching 02_抄 & 08_抄!)
    # Sweeping central pearl-white spine column
    parts.append(add_tube("RC_SpineCenter", [(0.11, 0, 0.425), (0.225, 0, 0.515), (0.275, 0, 0.72), (0.295, 0, 0.99)], radius=0.022, mat=M["ergo_white"], col=col))
    # Twin dark-metallic-grey hydraulic tension dampers visible in lower spine (08_抄!)
    for sy in (-0.058, 0.058):
        parts.append(add_tube(f"RC_DamperTube_{sy:.2f}", [(0.145, sy, 0.45), (0.235, sy * 0.9, 0.58)], radius=0.012, mat=M["ergo_accent_grey"], col=col))
        parts.append(add_tube(f"RC_DamperRod_{sy:.2f}", [(0.235, sy * 0.9, 0.58), (0.255, sy * 0.85, 0.67)], radius=0.007, mat=M["chrome"], col=col))
    # Twin outer sweeping boomerang side rails (forming the open exoskeleton silhouette!)
    for sy in (-0.215, 0.215):
        parts.append(add_tube(
            f"RC_Boomerang_{sy:.2f}",
            [(0.15, sy * 0.58, 0.47), (0.23, sy, 0.62), (0.245, sy * 1.03, 0.80), (0.26, sy * 0.88, 0.97)],
            radius=0.013,
            mat=M["ergo_white"],
            col=col,
        ))
    # 4 pairs of curved bionic flex ribs wrapping across the back + silver pivot bolt caps!
    for idx, (rz, rw) in enumerate([(0.59, 0.215), (0.71, 0.228), (0.83, 0.225), (0.94, 0.195)]):
        parts.append(add_tube(f"RC_BionicRib_{idx}", [(0.215, -rw, rz), (0.278, 0, rz - 0.018), (0.215, rw, rz)], radius=0.0115, mat=M["ergo_white"], col=col))
        parts.append(add_cylinder(f"RC_SpineBolt_{idx}", (0.292, 0, rz - 0.018), 0.011, 0.012, mat=M["silver_metal"], col=col, rot=(0, math.pi / 2, 0), verts=16))

    # Contoured breathable cool silver-grey woven mesh backrest + separate floating lumbar pad!
    parts.append(add_pillow("RC_BackMesh", (0.215, 0, 0.815), (0.048, 0.445, 0.41), mat=M["ergo_mesh"], col=col, rot=(0, 0.16, 0), puff=0.14, subdiv=3))
    parts.append(add_pillow("RC_LumbarMesh", (0.188, 0, 0.605), (0.056, 0.39, 0.145), mat=M["ergo_mesh"], col=col, rot=(0, 0.08, 0), puff=0.22, subdiv=3))
    # Pearl-white slim frame border around upper mesh backrest
    parts.append(add_tube("RC_BackTopArc", [(0.255, -0.21, 0.97), (0.268, 0, 1.02), (0.255, 0.21, 0.97)], radius=0.013, mat=M["ergo_white"], col=col))

    # Articulated Headrest with brushed-silver metallic hinge badge & dove-grey mesh!
    parts.append(add_tube("RC_HeadNeck", [(0.285, 0, 0.97), (0.318, 0, 1.075), (0.258, 0, 1.148)], radius=0.014, mat=M["ergo_white"], col=col))
    parts.append(add_box("RC_HeadSilverBridge", (0.305, 0, 1.095), (0.022, 0.072, 0.030), mat=M["silver_metal"], col=col, bevel=0.005))
    parts.append(add_pillow("RC_HeadShell", (0.242, 0, 1.155), (0.058, 0.325, 0.162), mat=M["ergo_white"], col=col, rot=(0, -0.10, 0), puff=0.20, subdiv=2))
    parts.append(add_pillow("RC_HeadMesh", (0.224, 0, 1.155), (0.048, 0.295, 0.138), mat=M["ergo_mesh"], col=col, rot=(0, -0.10, 0), puff=0.18, subdiv=2))

    # Two-tone 4D Armrests (brushed aluminum inner height post + pearl-white outer + soft grey PU pad!)
    for sy in (-0.282, 0.282):
        parts.append(add_tube(f"RC_ArmBracket_{sy:.2f}", [(0.02, sy * 0.68, 0.435), (0.04, sy, 0.495), (0.04, sy, 0.61)], radius=0.016, mat=M["ergo_white"], col=col))
        parts.append(add_cylinder(f"RC_ArmStemMetal_{sy:.2f}", (0.04, sy, 0.642), 0.013, 0.092, mat=M["silver_metal"], col=col, verts=16))
        parts.append(add_box(f"RC_ArmPadBase_{sy:.2f}", (0.00, sy, 0.686), (0.265, 0.084, 0.016), mat=M["ergo_white"], col=col, bevel=0.006))
        parts.append(add_box(f"RC_ArmPadTop_{sy:.2f}", (0.00, sy, 0.702), (0.275, 0.090, 0.024), mat=M["ergo_pad_grey"], col=col, bevel=0.011, bevel_segs=3, smooth=True))

    for p in parts:
        p.parent = root


def build_desk_area(M):
    col = get_or_create_collection("02_Desk_And_Gaming")

    # ============================================================
    # 1. FLOATING 3.25M BEECHWOOD DESK (榉木原木色, 3250 x 680 x 60mm)
    # ============================================================
    add_box_bounds("Desk_FloatingBeech", 0.0, 0.68, 0.0, ROOM_D, 0.70, 0.76, mat=M["beech_desktop"], col=col, bevel=0.004, bevel_segs=2, uv_scale=1.0)
    add_box_bounds("Desk_UnderRail", 0.02, 0.44, 0.05, ROOM_D - 0.05, 0.675, 0.70, mat=M["oak_cabinet"], col=col)

    # ============================================================
    # 2. UPPER 8-DOOR WARM WHITE PET CABINETS (3250 x 360 x 740mm, Z=1.78..2.52)
    # ============================================================
    add_box_bounds("UpperCab_Carcass", 0.0, 0.338, 0.0, ROOM_D, 1.782, 2.518, mat=M["cabinet_white_pet"], col=col)
    n_doors = 8
    dw = ROOM_D / n_doors
    gap = 0.003
    for i in range(n_doors):
        y0 = i * dw + gap * 0.5
        y1 = (i + 1) * dw - gap * 0.5
        add_box_bounds(f"UpperCab_Door_{i+1}", 0.338, 0.360, y0, y1, 1.782, 2.518, mat=M["cabinet_white_pet"], col=col, bevel=0.002)

    # ============================================================
    # 3. OPEN 4-BAY OAK DISPLAY SHELF (3250 x 330 x 310mm, Z=1.47..1.78)
    # ============================================================
    bt = 0.020
    sd = 0.33
    add_box_bounds("OpenShelf_Bottom", 0.0, sd, 0.0, ROOM_D, 1.47, 1.47 + bt, mat=M["oak_cabinet"], col=col, bevel=0.001)
    add_box_bounds("OpenShelf_Top", 0.0, sd, 0.0, ROOM_D, 1.78 - bt, 1.78, mat=M["oak_cabinet"], col=col)
    add_box_bounds("OpenShelf_Back", 0.0, 0.016, 0.0, ROOM_D, 1.47 + bt, 1.78 - bt, mat=M["oak_cabinet"], col=col)
    for idx, dy in enumerate([0.01, 0.78, 1.66, 2.40, ROOM_D - 0.01]):
        add_box_bounds(f"OpenShelf_Div_{idx}", 0.016, sd, dy - 0.01, dy + 0.01, 1.47 + bt, 1.78 - bt, mat=M["oak_cabinet"], col=col)

    # Recessed Warm Under-Shelf LED Strip (3.25m golden wash!)
    add_box_bounds("LED_UnderShelf_Strip", 0.15, 0.17, 0.03, ROOM_D - 0.03, 1.464, 1.471, mat=M["led_warm"], col=col)

    # --- Open Shelf Decor (Z_floor = 1.49) ---
    sz = 1.49
    # Bay 1 (Y=0.02..0.77): Pleated white ceramic mushroom lamp + small black box + white box
    add_cylinder("Shelf_PleatLamp_Base", (0.16, 0.26, sz + 0.008), 0.048, 0.016, mat=M["cream_plastic"], col=col)
    add_cylinder("Shelf_PleatLamp_Stem", (0.16, 0.26, sz + 0.055), 0.012, 0.09, mat=M["cream_plastic"], col=col)
    add_cylinder("Lamp_Pleated_Shelf", (0.16, 0.26, sz + 0.145), 0.105, 0.11, radius2=0.032, mat=M["white_matte"], col=col, verts=28)
    add_box("Shelf_BlackHub", (0.18, 0.60, sz + 0.016), (0.10, 0.14, 0.032), mat=M["matte_black"], col=col, bevel=0.002)
    add_box("Shelf_WhiteBox", (0.16, 0.70, sz + 0.042), (0.09, 0.075, 0.084), mat=M["white_matte"], col=col, bevel=0.002)

    # Bay 2 (Y=0.79..1.65): 3-color retro mini drawers + McDonald's Yellow M Lamp + Books + Mini Clock
    add_box("Shelf_DrawerRed", (0.19, 0.90, sz + 0.022), (0.095, 0.11, 0.042), mat=M["red_box"], col=col, bevel=0.003)
    add_box("Shelf_DrawerWhite", (0.19, 0.90, sz + 0.065), (0.095, 0.11, 0.042), mat=M["white_matte"], col=col, bevel=0.003)
    add_box("Shelf_DrawerGreen", (0.19, 0.90, sz + 0.108), (0.095, 0.11, 0.042), mat=M["green_box"], col=col, bevel=0.003)
    add_sphere("Shelf_DrawerKnob", (0.242, 0.90, sz + 0.108), 0.008, mat=M["mcdonalds_yellow"], col=col)
    m_pts = [
        (0.21, 1.005, sz + 0.01), (0.21, 1.020, sz + 0.155), (0.21, 1.065, sz + 0.150),
        (0.21, 1.085, sz + 0.062), (0.21, 1.105, sz + 0.150), (0.21, 1.150, sz + 0.155),
        (0.21, 1.165, sz + 0.01),
    ]
    add_tube("Lamp_McDonalds_M", m_pts, radius=0.014, mat=M["mcdonalds_yellow"], col=col, bevel_res=8)
    _add_book_row(
        "ShelfBooks_B2", 0.04, 1.22, sz,
        [
            (0.055, 0.21, 0.215, "book_century"),
            (0.040, 0.20, 0.225, "book_redstar"),
            (0.028, 0.19, 0.205, "white_matte"),
            (0.032, 0.20, 0.235, "cream_plastic"),
            (0.038, 0.21, 0.245, "book_modern"),
            (0.034, 0.20, 0.225, "oak_cabinet"),
        ],
        M, col,
    )
    add_box("Shelf_MiniClock", (0.24, 1.56, sz + 0.032), (0.035, 0.095, 0.064), mat=M["white_matte"], col=col, bevel=0.004)

    # Bay 3 (Y=1.67..2.39): Amber mushroom mini-lamp + Gundam Acrylic Cylinder + Books + Peeking Chibi
    add_cylinder("Shelf_AmberLampStem", (0.18, 1.79, sz + 0.05), 0.014, 0.10, mat=M["orange_gloss"], col=col)
    add_sphere("Shelf_AmberLampCap", (0.18, 1.79, sz + 0.105), 0.048, mat=M["orange_gloss"], col=col, scale=(1.0, 1.0, 0.58))
    add_cylinder("Shelf_GundamBase", (0.18, 1.94, sz + 0.012), 0.048, 0.024, mat=M["matte_black"], col=col)
    add_box("Shelf_GundamTorso", (0.18, 1.94, sz + 0.11), (0.032, 0.045, 0.09), mat=M["white_gloss"], col=col, bevel=0.003)
    add_box("Shelf_GundamLegs", (0.18, 1.94, sz + 0.048), (0.028, 0.042, 0.065), mat=M["ergo_white"], col=col)
    add_sphere("Shelf_GundamHead", (0.18, 1.94, sz + 0.172), 0.016, mat=M["white_gloss"], col=col)
    add_cylinder("Shelf_GundamCase", (0.18, 1.94, sz + 0.115), 0.045, 0.20, mat=M["clear_glass"], col=col, verts=24)
    _add_book_row(
        "ShelfBooks_B3", 0.04, 2.04, sz,
        [
            (0.042, 0.20, 0.235, "book_bernerd"),
            (0.034, 0.19, 0.225, "oak_cabinet"),
            (0.038, 0.20, 0.225, "white_matte"),
            (0.045, 0.21, 0.240, "book_three"),
            (0.036, 0.19, 0.215, "cream_plastic"),
        ],
        M, col,
    )
    _add_chibi_figure("Shelf_PeekingChibi", (0.25, 2.31, sz), M, col, M["fig_brown"], M["fig_pink"], scale=1.0)

    # Bay 4 (Y=2.41..3.23): LEGO Porsche 911 RSR + Spanish Books
    _build_lego_porsche((0.18, 2.70, sz), M, col)
    _add_book_row(
        "ShelfBooks_B4", 0.04, 2.98, sz,
        [
            (0.040, 0.20, 0.225, "cream_plastic"),
            (0.035, 0.19, 0.215, "fig_blue"),
            (0.038, 0.20, 0.235, "dark_gunmetal"),
            (0.034, 0.19, 0.215, "white_matte"),
            (0.042, 0.20, 0.225, "book_modern"),
        ],
        M, col,
    )

    # ============================================================
    # 4. WHITE SKADIS PEGBOARD (LEFT WALL) + WOOD SKADIS (FRONT-LEFT WALL)
    # ============================================================
    add_box_bounds("Pegboard_DeskWhite_Back", 0.0, 0.015, 0.05, ROOM_D - 0.08, 0.80, 1.46, mat=M["white_matte"], col=col)
    add_textured_quad(
        "Pegboard_DeskWhite_Face",
        [(0.016, 0.05, 0.80), (0.016, ROOM_D - 0.08, 0.80), (0.016, ROOM_D - 0.08, 1.46), (0.016, 0.05, 1.46)],
        mat=M["pegboard_white"],
        col=col,
    )

    # Front-left return natural wood SKADIS pegboard
    add_box_bounds("Pegboard_LeftReturn_Back", 0.04, 0.61, 0.0, 0.016, 0.84, 1.42, mat=M["oak_cabinet"], col=col)
    add_textured_quad(
        "Pegboard_LeftReturn_Face",
        [(0.61, 0.017, 0.84), (0.04, 0.017, 0.84), (0.04, 0.017, 1.42), (0.61, 0.017, 1.42)],
        mat=M["pegboard_wood_skadis"],
        col=col,
    )
    for ti, tz in enumerate([1.33, 1.23, 1.13, 1.03]):
        add_box(f"LeftPeg_Tray_{ti}", (0.32, 0.055, tz), (0.32, 0.075, 0.028), mat=M["white_matte"], col=col, bevel=0.003)
    add_box("LeftPeg_WhiteCup", (0.46, 0.065, 0.91), (0.095, 0.09, 0.11), mat=M["white_matte"], col=col, bevel=0.008)

    # Pegboard center collectibles (Y=1.32..1.76, between monitors!)
    for bi, by in enumerate([1.38, 1.48]):
        add_box(f"Peg_WoodBox_{bi}", (0.055, by, 1.37), (0.075, 0.075, 0.055), mat=M["oak_cabinet"], col=col, bevel=0.002)
    fig_mats = [
        (M["fig_brown"], M["fig_pink"]), (M["fig_blue"], M["fig_yellow"]),
        (M["fig_coral"], M["fig_mint"]), (M["fig_pink"], M["fig_blue"]),
        (M["orange_key"], M["white_matte"]), (M["fig_brown"], M["fig_blue"]),
        (M["fig_yellow"], M["fig_coral"]), (M["fig_mint"], M["fig_pink"]),
    ]
    for si, (sy, sz_s, sw, cnt) in enumerate([(1.42, 1.24, 0.22, 3), (1.42, 1.08, 0.22, 3), (1.60, 1.25, 0.16, 2)]):
        add_box(f"Peg_FigShelf_{si}", (0.052, sy, sz_s), (0.070, sw, 0.010), mat=M["white_matte"], col=col, bevel=0.002)
        for fi in range(cnt):
            fy = sy - sw * 0.34 + fi * (sw * 0.68 / max(1, cnt - 1))
            hm, om = fig_mats[(si * 3 + fi) % len(fig_mats)]
            _add_chibi_figure(f"Peg_Chibi_{si}_{fi}", (0.055, fy, sz_s + 0.005), M, col, hm, om, scale=0.88)

    for ci, cy in enumerate([1.34, 1.42, 1.50]):
        add_box(f"Peg_Cup_{ci}", (0.055, cy, 0.90), (0.075, 0.072, 0.088), mat=M["white_matte"], col=col, bevel=0.006)

    for gi, gz in enumerate([1.12, 0.97]):
        add_box(f"Peg_Gamepad_{gi}_Body", (0.042, 1.61, gz), (0.032, 0.135, 0.072), mat=M["ergo_white"], col=col, bevel=0.014, bevel_segs=3, smooth=True)
        for dy in (-0.048, 0.048):
            add_cylinder(f"Peg_Gamepad_{gi}_Grip_{dy:.2f}", (0.042, 1.61 + dy, gz - 0.025), 0.018, 0.055, mat=M["ergo_white"], col=col, rot=(0.25 if dy > 0 else -0.25, 0, 0))
            add_cylinder(f"Peg_Gamepad_{gi}_Stick_{dy:.2f}", (0.060, 1.61 + dy * 0.5, gz + 0.004), 0.009, 0.010, mat=M["dark_gunmetal"], col=col, rot=(0, math.pi / 2, 0))

    hp_y, hp_z = 1.72, 1.26
    add_tube("Peg_Headphone_Band", [(0.05, hp_y - 0.07, hp_z - 0.02), (0.05, hp_y - 0.05, hp_z + 0.08), (0.05, hp_y + 0.05, hp_z + 0.08), (0.05, hp_y + 0.07, hp_z - 0.02)], radius=0.012, mat=M["cream_plastic"], col=col)
    for dy in (-0.072, 0.072):
        add_cylinder(f"Peg_Headphone_Cup_{dy:.2f}", (0.055, hp_y + dy, hp_z - 0.05), 0.044, 0.038, mat=M["cream_plastic"], col=col, rot=(math.pi / 2, 0, 0))

    sw_y, sw_z = 2.79, 1.26
    add_box("Switch_WoodDock", (0.042, sw_y, sw_z - 0.036), (0.048, 0.16, 0.028), mat=M["oak_cabinet"], col=col, bevel=0.002)
    add_box("Switch_Screen", (0.042, sw_y, sw_z), (0.016, 0.172, 0.102), mat=M["matte_black"], col=col, bevel=0.003)
    add_box("Switch_JoyConL", (0.042, sw_y - 0.102, sw_z), (0.018, 0.034, 0.102), mat=M["cyan_joycon"], col=col, bevel=0.008)
    add_box("Switch_JoyConR", (0.042, sw_y + 0.102, sw_z), (0.018, 0.034, 0.102), mat=M["red_joycon"], col=col, bevel=0.008)
    add_box("Peg_CableCup", (0.060, 2.79, 1.09), (0.085, 0.12, 0.072), mat=M["cream_plastic"], col=col, bevel=0.006)

    # ============================================================
    # 5. LEFT GAMING STATION (Y=0.06..1.44, CREAM/WHITE AESTHETIC)
    # ============================================================
    add_box_bounds("Riser_Left_Top", 0.04, 0.28, 0.07, 1.21, 0.815, 0.835, mat=M["beech_desktop"], col=col, bevel=0.003)
    for ly in (0.11, 0.58, 1.16):
        add_box_bounds(f"Riser_Left_Leg_{ly:.2f}", 0.06, 0.26, ly - 0.015, ly + 0.015, 0.76, 0.815, mat=M["beech_desktop"], col=col)

    pc_x0, pc_x1 = 0.06, 0.27
    pc_y0, pc_y1 = 0.10, 0.38
    pc_z0, pc_z1 = 0.835, 1.195
    add_box_bounds("PC_Left_Base", pc_x0, pc_x1, pc_y0, pc_y1, pc_z0, pc_z0 + 0.075, mat=M["white_matte"], col=col, bevel=0.004)
    add_box_bounds("PC_Left_Top", pc_x0, pc_x1, pc_y0, pc_y1, pc_z1 - 0.025, pc_z1, mat=M["white_matte"], col=col, bevel=0.003)
    add_box_bounds("PC_Left_Back", pc_x0, pc_x0 + 0.025, pc_y0, pc_y1, pc_z0 + 0.075, pc_z1 - 0.025, mat=M["white_matte"], col=col)
    add_box_bounds("PC_Left_SideL", pc_x0, pc_x1, pc_y0, pc_y0 + 0.022, pc_z0 + 0.075, pc_z1 - 0.025, mat=M["white_matte"], col=col)
    add_box_bounds("PC_Left_SideR", pc_x0, pc_x1, pc_y1 - 0.022, pc_y1, pc_z0 + 0.075, pc_z1 - 0.025, mat=M["white_matte"], col=col)
    add_cylinder("PC_Left_Knob", (pc_x1 + 0.005, pc_y0 + 0.085, pc_z0 + 0.038), 0.028, 0.014, mat=M["matte_black"], col=col, rot=(0, math.pi / 2, 0), verts=24)
    add_box_bounds("PC_Left_RGB", pc_x0 + 0.026, pc_x0 + 0.065, pc_y0 + 0.026, pc_y1 - 0.026, pc_z0 + 0.082, pc_z1 - 0.030, mat=M["rgb_ice_blue"], col=col)
    add_box_bounds("PC_Left_TopRGB", pc_x0 + 0.04, pc_x1 - 0.02, pc_y0 + 0.03, pc_y1 - 0.03, pc_z1 - 0.045, pc_z1 - 0.028, mat=M["rgb_ice_blue"], col=col)
    add_box_bounds("PC_Left_BotRGB", pc_x0 + 0.04, pc_x1 - 0.02, pc_y0 + 0.03, pc_y1 - 0.03, pc_z0 + 0.078, pc_z0 + 0.095, mat=M["rgb_ice_blue"], col=col)
    add_box("PC_Left_GPU", (0.19, 0.24, pc_z0 + 0.145), (0.11, 0.20, 0.038), mat=M["white_gloss"], col=col, bevel=0.004)
    add_box("PC_Left_AIOBlock", (0.17, 0.23, pc_z0 + 0.235), (0.06, 0.062, 0.062), mat=M["white_gloss"], col=col, bevel=0.005)
    add_cylinder("PC_Left_RearFan", (0.15, 0.16, pc_z0 + 0.235), 0.048, 0.022, mat=M["rgb_ice_blue"], col=col, rot=(0, math.pi / 2, 0), verts=22)
    add_tube("PC_Left_AIOTube1", [(0.20, 0.23, pc_z0 + 0.23), (0.24, 0.29, pc_z0 + 0.19), (0.24, 0.33, pc_z0 + 0.27)], radius=0.007, mat=M["white_gloss"], col=col)
    add_tube("PC_Left_AIOTube2", [(0.20, 0.24, pc_z0 + 0.24), (0.23, 0.31, pc_z0 + 0.21), (0.23, 0.34, pc_z0 + 0.28)], radius=0.007, mat=M["white_gloss"], col=col)
    add_box_bounds("PC_Left_Glass", pc_x1 - 0.004, pc_x1, pc_y0 + 0.022, pc_y1 - 0.022, pc_z0 + 0.075, pc_z1 - 0.025, mat=M["clear_glass"], col=col)

    _build_monitor_32("Left", center_y=0.83, x_screen=0.17, z_center=1.135, M=M, col=col)

    sb_y = 0.86
    add_box("Soundbar_Left_Body", (0.21, sb_y, 0.878), (0.088, 0.39, 0.082), mat=M["white_matte"], col=col, bevel=0.012, bevel_segs=3, smooth=True)
    add_box("Soundbar_Left_Face", (0.252, sb_y, 0.878), (0.008, 0.36, 0.066), mat=M["silver_metal"], col=col, bevel=0.004)
    for dy in (-0.125, 0.125):
        add_cylinder(f"Soundbar_Left_Spk_{dy:.2f}", (0.257, sb_y + dy, 0.878), 0.028, 0.006, mat=M["matte_black"], col=col, rot=(0, math.pi / 2, 0))
    add_textured_quad(
        "Soundbar_Left_HaloDisp",
        [(0.258, sb_y - 0.075, 0.860), (0.258, sb_y + 0.075, 0.860),
         (0.258, sb_y + 0.075, 0.896), (0.258, sb_y - 0.075, 0.896)],
        mat=M["soundbar_halo"],
        col=col,
    )
    add_box("Left_USBHub", (0.22, 0.48, 0.855), (0.085, 0.095, 0.036), mat=M["cream_plastic"], col=col, bevel=0.005)
    add_box("Left_AirPods", (0.23, 1.15, 0.848), (0.045, 0.056, 0.022), mat=M["white_gloss"], col=col, bevel=0.008)

    add_cylinder("Lamp_Candle_Base", (0.26, 1.29, 0.785), 0.032, 0.050, mat=M["silver_metal"], col=col)
    add_cylinder("Lamp_Candle_Glass", (0.26, 1.29, 0.855), 0.030, 0.11, mat=M["clear_glass"], col=col)
    add_cylinder("Lamp_Candle_Left", (0.26, 1.29, 0.835), 0.008, 0.048, mat=M["candle_flame"], col=col)

    add_box_bounds("Mat_Left_Felt", 0.31, 0.64, 0.20, 1.23, 0.760, 0.764, mat=M["felt_charcoal"], col=col, bevel=0.001)
    kb1_x, kb1_y = 0.50, 0.72
    add_box("KB_Left_Case", (kb1_x, kb1_y, 0.778), (0.140, 0.405, 0.024), mat=M["cream_plastic"], col=col, rot=(0, 0.05, 0), bevel=0.005)
    for row in range(5):
        rx = kb1_x - 0.052 + row * 0.025
        add_box(f"KB_Left_Row_{row}", (rx, kb1_y, 0.793 - row * 0.0012), (0.018, 0.382, 0.012), mat=M["cream_plastic"], col=col, bevel=0.002)
    add_sphere("Mouse_Left_White", (0.50, 1.03, 0.775), 0.045, mat=M["white_gloss"], col=col, scale=(1.35, 0.76, 0.56))

    # Center UFORU Tissue Box (Y=1.54)
    add_box("Tissue_UFORU_Box", (0.14, 1.54, 0.818), (0.125, 0.195, 0.114), mat=M["cream_plastic"], col=col, bevel=0.006)
    add_textured_quad(
        "Tissue_UFORU_Front",
        [(0.2035, 1.445, 0.765), (0.2035, 1.635, 0.765), (0.2035, 1.635, 0.870), (0.2035, 1.445, 0.870)],
        mat=M["uforu_box"],
        col=col,
    )
    add_pillow("Tissue_PaperTop", (0.14, 1.54, 0.888), (0.055, 0.095, 0.036), mat=M["white_matte"], col=col, puff=0.3)

    # ============================================================
    # 6. RIGHT GAMING STATION (Y=1.70..3.22, ORANGE/WHITE/BLACK PRO SETUP)
    # ============================================================
    add_box_bounds("Riser_Right_Top", 0.04, 0.28, 1.70, 2.82, 0.815, 0.835, mat=M["beech_desktop"], col=col, bevel=0.003)
    for ly in (1.76, 2.26, 2.76):
        add_box_bounds(f"Riser_Right_Leg_{ly:.2f}", 0.06, 0.26, ly - 0.015, ly + 0.015, 0.76, 0.815, mat=M["beech_desktop"], col=col)

    _build_edifier_speaker("Speaker_Edifier_L", 1.79, 0.18, 0.835, M, col)
    _build_edifier_speaker("Speaker_Edifier_R", 2.73, 0.18, 0.835, M, col)
    _add_chibi_figure("SpkChibi_L", (0.18, 1.79, 1.063), M, col, M["fig_yellow"], M["fig_pink"], scale=1.1)
    _add_chibi_figure("SpkChibi_R", (0.18, 2.73, 1.063), M, col, M["fig_pink"], M["fig_blue"], scale=1.05)

    _build_monitor_32("Right", center_y=2.26, x_screen=0.17, z_center=1.135, M=M, col=col, has_asus_stand=True)

    # Gadgets under Right Monitor on Riser
    add_cylinder("Right_ChargerPad", (0.21, 1.96, 0.840), 0.046, 0.010, mat=M["white_matte"], col=col)
    add_box("Right_ChargerCube", (0.21, 1.96, 0.875), (0.068, 0.068, 0.066), mat=M["white_gloss"], col=col, bevel=0.010)
    add_box("Right_ChargerScreen", (0.245, 1.96, 0.880), (0.004, 0.048, 0.036), mat=M["matte_black"], col=col)

    add_box("Sign_RELAXED_Body", (0.22, 2.14, 0.864), (0.048, 0.165, 0.056), mat=M["silver_metal"], col=col, bevel=0.003)
    add_textured_quad(
        "Sign_RELAXED",
        [(0.245, 2.062, 0.840), (0.245, 2.218, 0.840), (0.245, 2.218, 0.888), (0.245, 2.062, 0.888)],
        mat=M["sign_relaxed"],
        col=col,
    )

    add_box("Right_AnalogClock", (0.22, 2.32, 0.868), (0.042, 0.066, 0.066), mat=M["cream_plastic"], col=col, bevel=0.008)
    add_textured_quad(
        "Right_AnalogClock_Face",
        [(0.242, 2.292, 0.840), (0.242, 2.348, 0.840), (0.242, 2.348, 0.896), (0.242, 2.292, 0.896)],
        mat=M["analog_clock"],
        col=col,
    )
    add_cylinder("Right_AnalogClock_Btn", (0.22, 2.34, 0.903), 0.008, 0.008, mat=M["orange_key"], col=col)

    add_box("Right_XiaomiClock", (0.205, 2.49, 0.874), (0.056, 0.115, 0.076), mat=M["white_matte"], col=col, rot=(0, -0.18, 0), bevel=0.010)
    add_textured_quad(
        "Right_XiaomiClock_Face",
        [(0.241, 2.442, 0.846), (0.241, 2.538, 0.846), (0.231, 2.538, 0.904), (0.231, 2.442, 0.904)],
        mat=M["xiaomi_clock"],
        col=col,
    )

    # Right Charcoal Felt Desk Mat
    add_box_bounds("Mat_Right_Felt", 0.31, 0.64, 1.76, 2.80, 0.760, 0.764, mat=M["felt_charcoal"], col=col, bevel=0.001)
    add_box("Right_AlumTray", (0.48, 1.92, 0.769), (0.23, 0.21, 0.010), mat=M["silver_metal"], col=col, bevel=0.003)
    add_box("Right_TrayPad", (0.48, 1.92, 0.774), (0.215, 0.195, 0.003), mat=M["felt_charcoal"], col=col)
    add_box("Right_BatteryCrate", (0.41, 1.86, 0.794), (0.062, 0.052, 0.036), mat=M["ergo_pad_grey"], col=col, bevel=0.003)
    add_cylinder("Right_MiniLantern", (0.45, 1.94, 0.815), 0.026, 0.078, mat=M["white_matte"], col=col)
    add_box("Right_Phone", (0.44, 1.99, 0.780), (0.145, 0.072, 0.009), mat=M["matte_black"], col=col, bevel=0.004)
    add_box("Right_PowerBank", (0.55, 1.93, 0.785), (0.068, 0.105, 0.018), mat=M["white_matte"], col=col, bevel=0.004)

    kb2_x, kb2_y = 0.515, 2.275
    add_box("KB_Right_OrangeCase", (kb2_x, kb2_y, 0.778), (0.138, 0.345, 0.024), mat=M["orange_key"], col=col, rot=(0, 0.05, 0), bevel=0.008, bevel_segs=3, smooth=True)
    add_textured_quad(
        "KB_Right_KeysTop",
        [(kb2_x + 0.062, kb2_y - 0.165, 0.791), (kb2_x + 0.062, kb2_y + 0.165, 0.791),
         (kb2_x - 0.062, kb2_y + 0.165, 0.796), (kb2_x - 0.062, kb2_y - 0.165, 0.796)],
        mat=M["keyboard_orange_top"],
        col=col,
    )

    add_sphere("Mouse_Right_Black", (0.515, 2.57, 0.776), 0.044, mat=M["matte_black"], col=col, scale=(1.35, 0.75, 0.56))
    add_box("Right_OricoSSD", (0.40, 2.61, 0.770), (0.052, 0.052, 0.011), mat=M["silver_metal"], col=col, bevel=0.004)
    add_box("Right_BlackRemote", (0.52, 2.71, 0.771), (0.125, 0.040, 0.012), mat=M["matte_black"], col=col, bevel=0.003)

    # ============================================================
    # 7. FAR-RIGHT 3-TIER WALNUT & ALUMINUM CAMPING RACK (Y=2.90..3.21)
    # ============================================================
    rx0, rx1 = 0.06, 0.54
    ry0, ry1 = 2.91, 3.21
    ryc = 0.5 * (ry0 + ry1)
    tiers_z = [0.785, 0.965, 1.145]
    for fx in (rx0 + 0.01, rx1 - 0.01):
        add_box(f"CampRack_PostF_{fx:.2f}", (fx, ry0 + 0.015, 0.97), (0.012, 0.018, 0.40), mat=M["silver_metal"], col=col)
        add_box(f"CampRack_PostB_{fx:.2f}", (fx, ry1 - 0.015, 0.97), (0.012, 0.018, 0.40), mat=M["silver_metal"], col=col)
        add_tube(f"CampRack_Diag_{fx:.2f}", [(fx, ry0 + 0.015, 0.78), (fx, ry1 - 0.015, 1.15)], radius=0.006, mat=M["silver_metal"], col=col)
    for ti, tz in enumerate(tiers_z):
        for si in range(3):
            sy = ry0 + 0.048 + si * 0.098
            add_box(f"CampRack_Slat_{ti}_{si}", (0.5 * (rx0 + rx1), sy, tz), (rx1 - rx0, 0.084, 0.014), mat=M["walnut_dark"], col=col, bevel=0.002)

    add_box("Camp_OricoNAS", (0.15, ryc, 0.858), (0.125, 0.195, 0.132), mat=M["silver_metal"], col=col, bevel=0.008)
    for bi in range(4):
        add_box(f"Camp_NASBay_{bi}", (0.214, ryc, 0.818 + bi * 0.027), (0.005, 0.125, 0.020), mat=M["ergo_white"], col=col, bevel=0.002)
    add_box("Camp_RedBlackCase", (0.29, ryc, 0.812), (0.105, 0.145, 0.036), mat=M["matte_black"], col=col, bevel=0.010)
    add_box("Camp_RedZip", (0.29, ryc, 0.812), (0.107, 0.147, 0.008), mat=M["red_box"], col=col)
    add_box("Camp_Book1", (0.42, ryc, 0.806), (0.17, 0.22, 0.024), mat=M["white_matte"], col=col, bevel=0.002)
    add_box("Camp_Book2", (0.42, ryc, 0.830), (0.165, 0.21, 0.022), mat=M["cream_plastic"], col=col, bevel=0.002)
    add_box("Camp_YellowCube", (0.42, ryc - 0.02, 0.870), (0.065, 0.068, 0.058), mat=M["yellow_cube"], col=col, bevel=0.006)
    add_box("Camp_YellowCubeTop", (0.42, ryc - 0.02, 0.892), (0.066, 0.069, 0.018), mat=M["white_matte"], col=col, bevel=0.003)

    add_box("Camp_RetroSpk", (0.15, ryc, 1.032), (0.095, 0.135, 0.115), mat=M["silver_metal"], col=col, bevel=0.005)
    add_box("Camp_RetroSpkBlack", (0.198, ryc - 0.03, 1.032), (0.008, 0.055, 0.095), mat=M["matte_black"], col=col)
    add_box("Sign_HOPE_Frame", (0.35, ryc - 0.01, 1.032), (0.225, 0.092, 0.112), mat=M["oak_cabinet"], col=col, bevel=0.004)
    add_textured_quad(
        "Sign_HOPE",
        [(0.248, ryc - 0.058, 0.985), (0.452, ryc - 0.058, 0.985), (0.452, ryc - 0.058, 1.078), (0.248, ryc - 0.058, 1.078)],
        mat=M["sign_hope"],
        col=col,
    )

    add_box("TimesFrame_Body", (0.15, ryc, 1.288), (0.165, 0.048, 0.265), mat=M["cream_plastic"], col=col, bevel=0.006)
    add_textured_quad(
        "TimesFrame_Screen",
        [(0.078, ryc - 0.025, 1.175), (0.222, ryc - 0.025, 1.175), (0.222, ryc - 0.025, 1.402), (0.078, ryc - 0.025, 1.402)],
        mat=M["times_frame_screen"],
        col=col,
    )
    for kz in (1.205, 1.242):
        add_cylinder(f"TimesFrame_Knob_{kz:.2f}", (0.238, ryc, kz), 0.011, 0.016, mat=M["bronze_knob"], col=col, rot=(0, math.pi / 2, 0))
    add_cylinder("Speaker_Trettitre_Cone", (0.38, ryc, 1.285), 0.088, 0.265, radius2=0.008, mat=M["cone_speaker"], col=col, verts=42)

    # ============================================================
    # 8. UPGRADED MULTI-MATERIAL DUAL GAMING CHAIRS
    # ============================================================
    _build_left_cream_chair((1.02, 0.78, 0.008), yaw=-0.20, M=M, col=col)
    _build_right_ergo_chair((1.02, 2.22, 0.008), yaw=0.22, M=M, col=col)

    # ============================================================
    # 9. UNDER-DESK FAR-RIGHT (PLINTH, BLACK PC TOWER, EKO TRASH BIN, RETRO WALL LAMP)
    # ============================================================
    add_box_bounds("UnderDesk_Plinth900", 0.0, 1.00, 2.72, ROOM_D, 0.0, 0.036, mat=M["oak_cabinet"], col=col, bevel=0.002)

    add_box_bounds("PC_Right_Chassis", 0.18, 0.54, 2.84, 3.18, 0.036, 0.456, mat=M["matte_black"], col=col, bevel=0.005)
    add_box_bounds("PC_Right_Glass", 0.20, 0.52, 2.836, 2.842, 0.06, 0.43, mat=M["tinted_glass"], col=col)
    add_box_bounds("PC_Right_RGB", 0.27, 0.47, 2.855, 2.875, 0.14, 0.165, mat=M["rgb_purple_cyan"], col=col)

    add_box_bounds("Trash_EKO_Body", 0.68, 0.88, 2.91, 3.11, 0.036, 0.425, mat=M["eko_cream"], col=col, bevel=0.028, bevel_segs=3, smooth=True)
    add_box_bounds("Trash_EKO_Lid", 0.675, 0.885, 2.905, 3.115, 0.420, 0.448, mat=M["eko_cream"], col=col, bevel=0.012, bevel_segs=3, smooth=True)
    add_box("Trash_EKO_Sensor", (0.78, 2.98, 0.450), (0.045, 0.025, 0.006), mat=M["matte_black"], col=col)
    add_textured_quad(
        "Trash_EKO_Logo",
        [(0.71, 2.908, 0.14), (0.85, 2.908, 0.14), (0.85, 2.908, 0.40), (0.71, 2.908, 0.40)],
        mat=M["eko_bin"],
        col=col,
    )

    # Retro Orange Fluorescent Tube Wall Lamp + 7 Cute Mini Blind-Box Figurines
    add_box_bounds("Lamp_Wall_Retro_Housing", 0.40, 0.90, ROOM_D - 0.09, ROOM_D, 1.565, 1.605, mat=M["orange_retro"], col=col, bevel=0.003)
    add_box_bounds("Lamp_Wall_Retro_Back", 0.40, 0.90, ROOM_D - 0.02, ROOM_D, 1.515, 1.565, mat=M["matte_black"], col=col)
    for bx in (0.415, 0.885):
        add_box(f"Lamp_Wall_EndCap_{bx:.2f}", (bx, ROOM_D - 0.06, 1.54), (0.025, 0.055, 0.055), mat=M["matte_black"], col=col)
    add_cylinder("Lamp_Wall_Retro", (0.65, ROOM_D - 0.065, 1.54), 0.016, 0.45, mat=M["led_tube"], col=col, rot=(0, math.pi / 2, 0), verts=20)
    coil_pts = []
    for k in range(20):
        t_f = k / 19.0
        cz = 1.52 - t_f * 0.25
        cx = 0.46 + math.sin(t_f * math.pi * 8.0) * 0.009
        cy = ROOM_D - 0.07 + math.cos(t_f * math.pi * 8.0) * 0.009
        coil_pts.append((cx, cy, cz))
    add_tube("Lamp_Wall_CoiledCord", coil_pts, radius=0.0032, mat=M["matte_black"], col=col, bevel_res=4)
    row7_mats = [
        (M["fig_brown"], M["fig_coral"]), (M["mcdonalds_yellow"], M["fig_blue"]),
        (M["fig_brown"], M["cream_plastic"]), (M["red_box"], M["fig_pink"]),
        (M["fig_blue"], M["fig_yellow"]), (M["orange_key"], M["fig_mint"]),
        (M["red_box"], M["fig_blue"]),
    ]
    for i, (hm, om) in enumerate(row7_mats):
        fx = 0.44 + i * 0.070
        _add_chibi_figure(f"WallLamp_Chibi_{i+1}", (fx, ROOM_D - 0.05, 1.606), M, col, hm, om, scale=0.92, yaw=-math.pi / 2)

    return col
