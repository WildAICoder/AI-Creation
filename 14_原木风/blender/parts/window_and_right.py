"""
Back Window Wall (3D Printing Area + L-shaped Low Storage Cabinet) & Right Wall (X=3.15m)
for the spacious 3.15m x 3.25m x 2.85m (+0.75m bay window) Dual Gaming Room.
"""
import math
import bpy
import bmesh
from mathutils import Vector, Euler
from .utils import (
    get_or_create_collection,
    link_obj,
    assign_mat,
    set_smooth,
    apply_box_uv,
    add_box,
    add_box_bounds,
    add_textured_quad,
    add_cylinder,
    add_sphere,
    add_pillow,
    add_tube,
)

ROOM_W = 3.15
ROOM_D = 3.25
BAY_D = 0.75


def _add_horizontal_book_stack(prefix, x, y, z, w, d, count, M, col):
    """Neat horizontal stack of editorial art/design books on open window cabinet upper shelf."""
    mats = [M["white_matte"], M["cream_plastic"], M["oak_cabinet"], M["cream_leather"], M["white_matte"]]
    cz = z
    for i in range(count):
        h = 0.015 + (i % 3) * 0.004
        bw = w * (0.92 + (i % 2) * 0.08)
        bd = d * (0.94 + ((i + 1) % 2) * 0.06)
        add_box(f"{prefix}_{i}", (x + ((i % 3) - 1) * 0.004, y, cz + h * 0.5), (bw, bd, h), mat=mats[i % len(mats)], col=col, bevel=0.0015)
        cz += h + 0.0005


def _build_lego_defender(pos, M, col):
    """Olive-Tan LEGO Technic Land Rover Defender SUV in 3rd window cabinet lower bay."""
    root = bpy.data.objects.new("LEGO_LandRover_Defender", None)
    root.location = Vector(pos)
    root.rotation_euler = Euler((0, 0, -0.35), 'XYZ')
    col.objects.link(root)

    parts = []
    parts.append(add_box("Def_Chassis", (0, 0, 0.042), (0.29, 0.135, 0.025), mat=M["matte_black"], col=col))
    parts.append(add_box("Def_LowerBody", (0, 0, 0.078), (0.30, 0.145, 0.052), mat=M["olive_defender"], col=col, bevel=0.004))
    parts.append(add_box("Def_Cab", (0.032, 0, 0.128), (0.215, 0.138, 0.055), mat=M["tinted_glass"], col=col, bevel=0.004))
    parts.append(add_box("Def_Roof", (0.032, 0, 0.158), (0.218, 0.140, 0.010), mat=M["white_matte"], col=col, bevel=0.002))
    parts.append(add_box("Def_RoofRack", (0.045, 0, 0.168), (0.16, 0.125, 0.014), mat=M["matte_black"], col=col))
    parts.append(add_box("Def_BumperF", (-0.154, 0, 0.055), (0.016, 0.148, 0.028), mat=M["matte_black"], col=col))
    for hy in (-0.052, 0.052):
        parts.append(add_cylinder(f"Def_Headlight_{hy:.2f}", (-0.151, hy, 0.088), 0.010, 0.006, mat=M["white_gloss"], col=col, rot=(0, math.pi / 2, 0)))
    for wx in (-0.095, 0.095):
        for wy in (-0.072, 0.072):
            parts.append(add_cylinder(f"Def_Wheel_{wx:.2f}_{wy:.2f}", (wx, wy, 0.036), 0.036, 0.028, mat=M["rubber_black"], col=col, rot=(math.pi / 2, 0, 0), verts=18))
            parts.append(add_cylinder(f"Def_Rim_{wx:.2f}_{wy:.2f}", (wx, wy + (0.003 if wy > 0 else -0.003), 0.036), 0.019, 0.024, mat=M["dark_gunmetal"], col=col, rot=(math.pi / 2, 0, 0), verts=14))
    parts.append(add_cylinder("Def_SpareWheel", (0.160, 0, 0.095), 0.032, 0.024, mat=M["rubber_black"], col=col, rot=(0, math.pi / 2, 0), verts=16))

    for p in parts:
        p.parent = root


def _build_3d_printer_station(M, col):
    """Creality CFS Multi-Filament Dryer Box + 4 Arched PTFE Tubes + Bed-Slinger 3D Printer."""
    z0 = 0.618

    # 1) Multi-Filament Dryer Box (CFS / AMS)
    cx, cy = 1.98, 3.44
    add_box("CFS_Shell", (cx, cy, z0 + 0.118), (0.315, 0.240, 0.236), mat=M["white_matte"], col=col, bevel=0.022, bevel_segs=3, smooth=True)
    add_box("CFS_FrontBezel", (cx, cy - 0.116, z0 + 0.105), (0.272, 0.014, 0.186), mat=M["matte_black"], col=col, bevel=0.010)
    add_box("CFS_DarkInterior", (cx, cy - 0.120, z0 + 0.105), (0.252, 0.008, 0.168), mat=M["rubber_black"], col=col, bevel=0.006)
    add_box("CFS_FrontDoor", (cx, cy - 0.125, z0 + 0.105), (0.258, 0.006, 0.174), mat=M["tinted_glass"], col=col, bevel=0.006)
    add_box("CFS_DoorLatch", (cx, cy - 0.129, z0 + 0.172), (0.048, 0.008, 0.012), mat=M["silver_metal"], col=col, bevel=0.002)
    hub_xs = [cx - 0.102, cx - 0.034, cx + 0.034, cx + 0.102]
    for i, hx in enumerate(hub_xs):
        add_box(f"CFS_Hub_{i}", (hx, cy - 0.02, z0 + 0.246), (0.044, 0.095, 0.026), mat=M["matte_black"], col=col, bevel=0.008)

    # 2) White/Silver Bed-Slinger 3D Printer
    px, py = 2.48, 3.36
    add_box("Printer3D_Base", (px, py, z0 + 0.034), (0.33, 0.34, 0.068), mat=M["white_matte"], col=col, bevel=0.012, bevel_segs=3, smooth=True)
    add_box("Printer3D_TouchScreen", (px - 0.10, py - 0.168, z0 + 0.036), (0.088, 0.012, 0.046), mat=M["matte_black"], col=col, rot=(-0.25, 0, 0), bevel=0.003)
    add_box("Printer3D_BedBase", (px, py - 0.01, z0 + 0.082), (0.265, 0.265, 0.016), mat=M["silver_metal"], col=col, bevel=0.003)
    add_box("Printer3D_BuildPlate", (px, py - 0.01, z0 + 0.093), (0.256, 0.256, 0.006), mat=M["dark_gunmetal"], col=col, bevel=0.002)
    add_box("Printer3D_TestPrint", (px - 0.01, py - 0.03, z0 + 0.105), (0.018, 0.065, 0.018), mat=M["white_gloss"], col=col, bevel=0.003)
    gx_l, gx_r = px - 0.165, px + 0.165
    gy_g = py + 0.055
    add_box("Printer3D_GantryL", (gx_l, gy_g, z0 + 0.225), (0.034, 0.042, 0.39), mat=M["silver_metal"], col=col, bevel=0.004)
    add_box("Printer3D_GantryR", (gx_r, gy_g, z0 + 0.225), (0.034, 0.042, 0.39), mat=M["silver_metal"], col=col, bevel=0.004)
    add_box("Printer3D_GantryTop", (px, gy_g, z0 + 0.415), (0.365, 0.044, 0.032), mat=M["silver_metal"], col=col, bevel=0.004)
    add_box("Printer3D_XAxisRail", (px, gy_g - 0.022, z0 + 0.265), (0.37, 0.024, 0.030), mat=M["silver_metal"], col=col, bevel=0.003)
    hx0, hy0, hz0 = px + 0.01, gy_g - 0.055, z0 + 0.255
    add_box("Printer3D_Head", (hx0, hy0, hz0), (0.066, 0.058, 0.088), mat=M["white_matte"], col=col, bevel=0.008)
    add_box("Printer3D_HeadAccent", (hx0, hy0 - 0.030, hz0 + 0.008), (0.036, 0.004, 0.045), mat=M["orange_retro"], col=col, bevel=0.002)
    add_cylinder("Printer3D_Nozzle", (hx0, hy0, hz0 - 0.052), 0.006, 0.018, radius2=0.002, mat=M["bronze_knob"], col=col)

    # 3) 4 Gracefully Arching PTFE Filament Tubes
    for i, hx in enumerate(hub_xs):
        arch_z = z0 + 0.36 + (i % 2) * 0.04 + i * 0.012
        pts = [
            (hx, cy - 0.02, z0 + 0.258),
            (hx + 0.06, cy - 0.01, arch_z + 0.06),
            (0.5 * (hx + hx0) + 0.04, 0.5 * (cy + hy0), arch_z + 0.02),
            (hx0 - 0.015 + i * 0.009, hy0, hz0 + 0.075),
            (hx0 - 0.012 + i * 0.008, hy0, hz0 + 0.045),
        ]
        add_tube(f"Printer3D_PTFE_{i+1}", pts, radius=0.0024, mat=M["ergo_pad_grey"], col=col, bevel_res=5)


def _build_tactical_blasters_on_pegboard(x_face, y_off, M, col):
    """4 Detailed Model Tactical Blasters mounted on the right-wall birch pegboard."""
    xm = x_face - 0.028

    # 1) Top: White/Black Sci-Fi Bullpup/SMG Blaster
    z1 = 1.59
    add_box("Blaster1_StockWhite", (xm, 2.86 + y_off, z1), (0.034, 0.15, 0.072), mat=M["white_matte"], col=col, bevel=0.005)
    add_box("Blaster1_GripWhite", (xm, 2.75 + y_off, z1 - 0.058), (0.026, 0.034, 0.088), mat=M["white_matte"], col=col, rot=(-0.22, 0, 0), bevel=0.004)
    add_box("Blaster1_ReceiverBlack", (xm, 2.66 + y_off, z1 + 0.012), (0.036, 0.26, 0.058), mat=M["matte_black"], col=col, bevel=0.004)
    add_cylinder("Blaster1_Suppressor", (xm, 2.49 + y_off, z1 + 0.018), 0.016, 0.11, mat=M["matte_black"], col=col, rot=(math.pi / 2, 0, 0))
    add_box("Blaster1_Mag", (xm, 2.84 + y_off, z1 - 0.068), (0.024, 0.042, 0.095), mat=M["matte_black"], col=col, bevel=0.003)

    # 2) Middle: Full-Length Matte-Black M4/AR Rifle
    z2 = 1.35
    dy2 = 0.055 + y_off
    add_box("Blaster2_Stock", (xm, 2.86 + dy2, z2 - 0.006), (0.036, 0.140, 0.088), mat=M["matte_black"], col=col, bevel=0.006)
    add_cylinder("Blaster2_BufferTube", (xm, 2.79 + dy2, z2 + 0.018), 0.015, 0.11, mat=M["dark_gunmetal"], col=col, rot=(math.pi / 2, 0, 0))
    add_box("Blaster2_Receiver", (xm, 2.66 + dy2, z2 + 0.005), (0.038, 0.18, 0.072), mat=M["matte_black"], col=col, bevel=0.004)
    add_box("Blaster2_Grip", (xm, 2.73 + dy2, z2 - 0.058), (0.026, 0.036, 0.092), mat=M["matte_black"], col=col, rot=(0.28, 0, 0), bevel=0.004)
    add_box("Blaster2_Mag", (xm, 2.61 + dy2, z2 - 0.078), (0.026, 0.056, 0.135), mat=M["matte_black"], col=col, rot=(-0.10, 0, 0), bevel=0.003)
    add_box("Blaster2_Handguard", (xm, 2.46 + dy2, z2 + 0.014), (0.040, 0.23, 0.046), mat=M["matte_black"], col=col, bevel=0.004)
    add_box("Blaster2_Foregrip", (xm, 2.46 + dy2, z2 - 0.022), (0.026, 0.095, 0.028), mat=M["dark_gunmetal"], col=col, rot=(0.18, 0, 0), bevel=0.003)
    add_cylinder("Blaster2_Suppressor", (xm, 2.29 + dy2, z2 + 0.014), 0.016, 0.13, mat=M["matte_black"], col=col, rot=(math.pi / 2, 0, 0))
    add_box("Blaster2_SightR", (xm, 2.71 + dy2, z2 + 0.050), (0.022, 0.024, 0.026), mat=M["dark_gunmetal"], col=col)
    add_box("Blaster2_SightF", (xm, 2.38 + dy2, z2 + 0.046), (0.020, 0.020, 0.022), mat=M["dark_gunmetal"], col=col)

    # 3) Lower: Compact Matte-Black Carbine with Red-Dot Holosight
    z3 = 1.08
    add_box("Blaster3_Stock", (xm, 2.89 + y_off, z3 - 0.004), (0.032, 0.095, 0.078), mat=M["matte_black"], col=col, bevel=0.005)
    add_box("Blaster3_Receiver", (xm, 2.72 + y_off, z3 + 0.006), (0.036, 0.20, 0.068), mat=M["matte_black"], col=col, bevel=0.004)
    add_box("Blaster3_Grip", (xm, 2.78 + y_off, z3 - 0.054), (0.025, 0.034, 0.088), mat=M["matte_black"], col=col, rot=(0.25, 0, 0), bevel=0.004)
    add_box("Blaster3_Mag", (xm, 2.66 + y_off, z3 - 0.075), (0.025, 0.054, 0.13), mat=M["matte_black"], col=col, rot=(-0.10, 0, 0), bevel=0.003)
    add_box("Blaster3_Handguard", (xm, 2.55 + y_off, z3 + 0.012), (0.036, 0.14, 0.044), mat=M["matte_black"], col=col, bevel=0.004)
    add_cylinder("Blaster3_Suppressor", (xm, 2.45 + y_off, z3 + 0.012), 0.015, 0.09, mat=M["matte_black"], col=col, rot=(math.pi / 2, 0, 0))
    add_box("Blaster3_Holosight", (xm, 2.71 + y_off, z3 + 0.062), (0.036, 0.066, 0.052), mat=M["dark_gunmetal"], col=col, bevel=0.005)

    # 4) Bottom-Left: Vertical Compact Black Tactical Pistol
    add_box("Blaster4_Slide", (xm, 2.88 + y_off, 0.87), (0.026, 0.034, 0.145), mat=M["matte_black"], col=col, bevel=0.004)
    add_box("Blaster4_Grip", (xm, 2.84 + y_off, 0.805), (0.024, 0.082, 0.042), mat=M["matte_black"], col=col, rot=(0.22, 0, 0), bevel=0.004)


def _build_plush_ginger_cat(pos, M, col):
    """Cute realistic curled sleeping plush ginger-white tabby cat."""
    x, y, z = pos
    add_pillow("Cat_Torso", (x, y, z + 0.058), (0.145, 0.25, 0.115), mat=M["ginger_cat"], col=col, puff=0.36, subdiv=3)
    add_sphere("Cat_ChestCream", (x - 0.045, y + 0.095, z + 0.045), 0.048, mat=M["cream_plastic"], col=col, scale=(0.8, 1.0, 0.8))
    add_sphere("Cat_Head", (x - 0.015, y + 0.135, z + 0.075), 0.060, mat=M["ginger_cat"], col=col, scale=(0.95, 1.05, 0.88))
    add_sphere("Cat_Muzzle", (x - 0.055, y + 0.160, z + 0.060), 0.028, mat=M["cream_plastic"], col=col, scale=(0.95, 0.85, 0.78))
    add_sphere("Cat_Nose", (x - 0.078, y + 0.165, z + 0.064), 0.006, mat=M["pink_pastel"], col=col)
    for ey_off in (-0.018, 0.018):
        add_sphere(f"Cat_Eye_{ey_off:.2f}", (x - 0.064, y + 0.145 + ey_off, z + 0.084), 0.0055, mat=M["matte_black"], col=col)
    for ex in (-0.032, 0.025):
        add_cylinder(f"Cat_Ear_{ex:.2f}", (x - 0.015 + ex, y + 0.132, z + 0.128), 0.018, 0.035, radius2=0.003, mat=M["ginger_cat"], col=col, rot=(0.1, ex * 4.0, 0), verts=12)
    for px_off in (-0.042, 0.022):
        add_sphere(f"Cat_Paw_{px_off:.2f}", (x - 0.055 + px_off, y + 0.170, z + 0.024), 0.025, mat=M["cream_plastic"], col=col, scale=(1.55, 1.0, 0.68))
    add_tube("Cat_Tail", [(x + 0.02, y - 0.11, z + 0.04), (x - 0.04, y - 0.16, z + 0.03), (x - 0.07, y - 0.12, z + 0.03)], radius=0.022, mat=M["ginger_cat"], col=col)


def _build_terracotta_throw_blanket(M, col, dx=0.39, dy=0.10):
    """Organic draped cinnamon-terracotta chunky knit throw blanket sitting cleanly ON TOP of domed cloud sofa seat."""
    nx, ny = 24, 22
    bm = bmesh.new()
    grid_verts = []
    for iy in range(ny):
        row = []
        v = iy / (ny - 1)
        y = 0.73 + dy + v * 0.68
        for ix in range(nx):
            u = ix / (nx - 1)
            if u < 0.34:
                t = u / 0.34
                fold = math.sin(v * math.pi * 5.0 + t * 2.2) * 0.012 * (1.0 - t * 0.5)
                x = 1.728 + dx + t * 0.036 + fold
                z_bot = 0.13 + 0.16 * (v ** 1.4)
                z = z_bot + t * (0.482 - z_bot)
            else:
                t = (u - 0.34) / 0.66
                x = 1.764 + dx + t * 0.48
                dome_y = math.sin(v * math.pi) * 0.018
                dome_x = math.sin(t * math.pi) * 0.024
                rumple = math.sin(t * math.pi * 3.5 + v * 4.0) * 0.008 + math.cos(v * math.pi * 4.0) * 0.006
                z = 0.482 + dome_x + dome_y + rumple
                if v < 0.14:
                    z += (0.14 - v) * 0.28
            row.append(bm.verts.new(Vector((x, y, z))))
        grid_verts.append(row)

    uv_layer = bm.loops.layers.uv.verify()
    for iy in range(ny - 1):
        for ix in range(nx - 1):
            v00 = grid_verts[iy][ix]
            v10 = grid_verts[iy][ix + 1]
            v11 = grid_verts[iy + 1][ix + 1]
            v01 = grid_verts[iy + 1][ix]
            f = bm.faces.new((v00, v10, v11, v01))
            u0, u1 = ix / (nx - 1), (ix + 1) / (nx - 1)
            vv0, vv1 = iy / (ny - 1), (iy + 1) / (ny - 1)
            for loop, uv in zip(f.loops, [(u0, vv0), (u1, vv0), (u1, vv1), (u0, vv1)]):
                loop[uv_layer].uv = uv

    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    geom_ret = bmesh.ops.extrude_face_region(bm, geom=list(bm.faces))
    ext_verts = [e for e in geom_ret["geom"] if isinstance(e, bmesh.types.BMVert)]
    for v in ext_verts:
        v.co += v.normal * 0.013
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

    mesh = bpy.data.meshes.new("Sofa_TerracottaThrow_Mesh")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new("Sofa_TerracottaThrow", mesh)
    link_obj(obj, col)
    assign_mat(obj, M["terracotta_throw"])
    set_smooth(obj, True)
    return obj


def build_window_and_right(M):
    col = get_or_create_collection("03_Window_And_RightWall")

    # ============================================================
    # 1. L-SHAPED WINDOW LOW CABINET + RIGHT RETURN CABINET (Z=0..0.60)
    # ============================================================
    bt = 0.018
    # Window cabinet: X = 1.00..2.83 (1830mm outer, 3 spacious bays!), Y = 2.93..3.25
    add_box_bounds("WinCab_KickBase", 1.00, 2.83, 2.93, ROOM_D, 0.0, 0.040, mat=M["oak_cabinet"], col=col)
    add_box_bounds("WinCab_MidShelf", 1.00 + bt, 2.83 - bt, 2.93, ROOM_D, 0.380, 0.398, mat=M["oak_cabinet"], col=col)
    add_box_bounds("WinCab_TopSlab", 1.00, 2.83, 2.93, ROOM_D + BAY_D - 0.04, 0.580, 0.600, mat=M["oak_cabinet"], col=col, bevel=0.002)
    add_box_bounds("WinCab_BackPanel", 1.00, 2.83, ROOM_D - 0.018, ROOM_D, 0.040, 0.580, mat=M["oak_cabinet"], col=col)
    div_xs = [1.00, 1.610, 2.200, 2.812]
    for i, dx in enumerate(div_xs):
        add_box_bounds(f"WinCab_Vert_{i}", dx, dx + bt, 2.93, ROOM_D, 0.040, 0.580, mat=M["oak_cabinet"], col=col)

    # Seamless Cream Bouclé Cushion Mat on top of window bench
    add_box_bounds("Window_BoucleMat", 1.002, 2.832, 2.932, ROOM_D + BAY_D - 0.045, 0.600, 0.618, mat=M["boucle_mat"], col=col, bevel=0.008, bevel_segs=3, smooth=True)

    # Bay 1 Contents (X=1.018..1.610): Lower Chestnut Rattan Basket + Upper Book Stacks
    add_box_bounds("RattanBasket_1", 1.048, 1.580, 2.945, 3.225, 0.042, 0.352, mat=M["rattan_basket"], col=col, bevel=0.012, bevel_segs=2, smooth=True)
    add_box_bounds("RattanBasket_1_Rim", 1.045, 1.583, 2.942, 3.228, 0.340, 0.358, mat=M["rattan_basket"], col=col, bevel=0.004)
    _add_horizontal_book_stack("WinBooks_B1L", 1.18, 3.07, 0.398, 0.21, 0.24, 5, M, col)
    _add_horizontal_book_stack("WinBooks_B1R", 1.44, 3.08, 0.398, 0.20, 0.23, 4, M, col)

    # Bay 2 Contents (X=1.628..2.200): Lower Chestnut Rattan Basket + Upper Book Stacks
    add_box_bounds("RattanBasket_2", 1.658, 2.170, 2.945, 3.225, 0.042, 0.352, mat=M["rattan_basket"], col=col, bevel=0.012, bevel_segs=2, smooth=True)
    add_box_bounds("RattanBasket_2_Rim", 1.655, 2.173, 2.942, 3.228, 0.340, 0.358, mat=M["rattan_basket"], col=col, bevel=0.004)
    _add_horizontal_book_stack("WinBooks_B2L", 1.79, 3.07, 0.398, 0.20, 0.24, 6, M, col)
    _add_horizontal_book_stack("WinBooks_B2R", 2.04, 3.08, 0.398, 0.20, 0.23, 5, M, col)

    # Bay 3 Contents (X=2.218..2.812): Lower LEGO Land Rover Defender + Upper White Storage Box & Books
    _build_lego_defender((2.51, 3.08, 0.042), M, col)
    add_box_bounds("WinBay3_WhiteBox", 2.26, 2.75, 2.96, 3.21, 0.400, 0.515, mat=M["white_matte"], col=col, bevel=0.008)
    add_box_bounds("WinBay3_BlackCase", 2.28, 2.49, 2.97, 3.19, 0.515, 0.568, mat=M["matte_black"], col=col, bevel=0.008)

    # L-Return Low Cabinet on Right Wall (X=2.83..3.15 = 320mm deep, Y=2.30..2.93 = 630mm exposed, Z=0..0.60)
    add_box_bounds("RetCab_KickBase", 2.83, ROOM_W, 2.30, 2.93, 0.0, 0.040, mat=M["oak_cabinet"], col=col)
    add_box_bounds("RetCab_TopSlab", 2.83, ROOM_W, 2.30, ROOM_D, 0.580, 0.600, mat=M["oak_cabinet"], col=col, bevel=0.002)
    add_box_bounds("RetCab_MidShelf", 2.83, ROOM_W, 2.30 + bt, 2.93 - bt, 0.350, 0.368, mat=M["oak_cabinet"], col=col)
    add_box_bounds("RetCab_BackPanel", ROOM_W - 0.018, ROOM_W, 2.30, 2.93, 0.040, 0.580, mat=M["oak_cabinet"], col=col)
    for idx, dy in enumerate([2.30, 2.61, 2.912]):
        add_box_bounds(f"RetCab_Vert_{idx}", 2.83, ROOM_W, dy, dy + bt, 0.040, 0.580, mat=M["oak_cabinet"], col=col)

    add_box("RetBox_Top", (2.99, 2.77, 0.43), (0.25, 0.25, 0.11), mat=M["cardboard"], col=col, bevel=0.003)
    add_box("RetBox_Bot1", (2.99, 2.77, 0.12), (0.25, 0.24, 0.13), mat=M["cardboard"], col=col, bevel=0.003)
    add_box("RetBox_Bot2", (2.99, 2.77, 0.26), (0.25, 0.24, 0.12), mat=M["cardboard"], col=col, bevel=0.003)
    spool_mats = [M["matte_black"], M["red_box"], M["mcdonalds_yellow"], M["cream_plastic"]]
    for si, smat in enumerate(spool_mats):
        sz = 0.08 + si * 0.064
        add_cylinder(f"FilamentSpool_Bot_{si}", (2.99, 2.46, sz), 0.095, 0.056, mat=smat, col=col, verts=24)
        add_cylinder(f"FilamentSpool_Flange_{si}", (2.99, 2.46, sz + 0.029), 0.100, 0.005, mat=M["matte_black"], col=col, verts=24)
    add_cylinder("FilamentSpool_Top1", (2.99, 2.46, 0.405), 0.095, 0.055, mat=M["red_box"], col=col, verts=24)
    add_cylinder("FilamentSpool_Top2", (2.99, 2.46, 0.465), 0.095, 0.055, mat=M["white_matte"], col=col, verts=24)

    # ============================================================
    # 2. WINDOW BENCH TOP: ORANGE MUSHROOM LAMP + 3D PRINTER STATION
    # ============================================================
    add_cylinder("Lamp_Mushroom_Stem", (1.26, 3.10, 0.618 + 0.095), 0.028, 0.19, mat=M["orange_gloss"], col=col, verts=28)
    add_cylinder("Lamp_Mushroom_Orange", (1.26, 3.10, 0.618 + 0.185), 0.072, 0.068, radius2=0.066, mat=M["orange_gloss"], col=col, verts=32)
    add_sphere("Lamp_Mushroom_CapTop", (1.26, 3.10, 0.618 + 0.215), 0.068, mat=M["orange_gloss"], col=col, scale=(1.0, 1.0, 0.35), segs=28, rings=12)

    _build_3d_printer_station(M, col)

    # L-Return Top: Plush Ginger Tabby Cat + Walnut-Base Tapered Linen Table Lamp!
    _build_plush_ginger_cat((2.98, 2.74, 0.60), M, col)
    lx, ly, lz = 2.98, 2.43, 0.60
    add_cylinder("Lamp_Table_Right_Base", (lx, ly, lz + 0.092), 0.052, 0.184, radius2=0.022, mat=M["walnut_dark"], col=col, verts=28)
    add_cylinder("Lamp_Table_Right", (lx, ly, lz + 0.265), 0.142, 0.175, radius2=0.045, mat=M["linen_lampshade"], col=col, verts=32)

    # ============================================================
    # 3. RIGHT WALL TALL BIRCH PEGBOARD (940 x 1860mm, X=3.15, Y=2.28..3.22, Z=0.65..2.51)
    # ============================================================
    pb_x = ROOM_W - 0.022
    y_off = 0.23
    add_box_bounds("Pegboard_Right_Slab", pb_x, ROOM_W, 2.28, 3.22, 0.65, 2.51, mat=M["oak_cabinet"], col=col, bevel=0.003)
    add_textured_quad(
        "Pegboard_Right_Face",
        [(pb_x - 0.001, 3.22, 0.65), (pb_x - 0.001, 2.28, 0.65),
         (pb_x - 0.001, 2.28, 2.51), (pb_x - 0.001, 3.22, 2.51)],
        mat=M["pegboard_right_wood"],
        col=col,
    )

    add_box_bounds("Peg_Popeye_Back", pb_x - 0.012, pb_x - 0.002, 2.66 + y_off, 2.91 + y_off, 2.06, 2.40, mat=M["white_matte"], col=col)
    add_textured_quad(
        "Peg_Popeye_Cover",
        [(pb_x - 0.013, 2.91 + y_off, 2.06), (pb_x - 0.013, 2.66 + y_off, 2.06),
         (pb_x - 0.013, 2.66 + y_off, 2.40), (pb_x - 0.013, 2.91 + y_off, 2.40)],
        mat=M["poster_popeye"],
        col=col,
    )

    add_textured_quad(
        "Peg_SaturnV_Poster",
        [(pb_x - 0.005, 2.54 + y_off, 1.59), (pb_x - 0.005, 2.16 + y_off, 1.59),
         (pb_x - 0.005, 2.16 + y_off, 2.11), (pb_x - 0.005, 2.54 + y_off, 2.11)],
        mat=M["poster_saturnv"],
        col=col,
    )

    add_box_bounds("Peg_PlantFrame", pb_x - 0.025, pb_x - 0.002, 2.34 + y_off, 2.54 + y_off, 2.16, 2.40, mat=M["oak_cabinet"], col=col, bevel=0.003)
    leaf_offsets = [
        (0.02, 0.04, 0.05), (-0.01, -0.02, 0.02), (0.04, 0.01, -0.01),
        (-0.03, 0.05, -0.03), (0.01, -0.05, -0.05), (0.05, -0.02, 0.06),
        (-0.02, 0.02, 0.08), (0.03, -0.04, 0.01), (0.0, 0.0, -0.08),
    ]
    for li, (dx, dy, dz) in enumerate(leaf_offsets):
        add_sphere(f"Peg_PlantLeaf_{li}", (pb_x - 0.042 - abs(dx) * 0.3, 2.44 + y_off + dy, 2.26 + dz), 0.028, mat=M["green_leaf"], col=col, scale=(0.45, 1.15, 1.35))

    for ki, (ky, km, vest_m) in enumerate([(2.67, M["ginger_cat"], M["green_box"]), (2.77, M["white_matte"], M["fig_blue"]), (2.87, M["cream_plastic"], M["fig_brown"])]):
        add_box(f"Peg_KeyStrap_{ki}", (pb_x - 0.014, ky + y_off, 1.93), (0.008, 0.014, 0.085), mat=M["matte_black"], col=col)
        add_sphere(f"Peg_PlushHead_{ki}", (pb_x - 0.036, ky + y_off, 1.855), 0.029, mat=km, col=col, scale=(0.85, 0.95, 0.92))
        add_sphere(f"Peg_PlushBody_{ki}", (pb_x - 0.034, ky + y_off, 1.808), 0.026, mat=vest_m, col=col, scale=(0.8, 0.9, 1.05))
        for ey in (-0.025, 0.025):
            add_sphere(f"Peg_PlushEar_{ki}_{ey:.2f}", (pb_x - 0.032, ky + y_off + ey, 1.855), 0.013, mat=M["fig_brown"], col=col, scale=(0.6, 0.7, 1.4))
        add_sphere(f"Peg_PlushNose_{ki}", (pb_x - 0.060, ky + y_off, 1.852), 0.005, mat=M["matte_black"], col=col)

    _build_tactical_blasters_on_pegboard(pb_x, y_off, M, col)

    for ki, (kz, kmat, tex_mat) in enumerate([(1.50, M["cream_plastic"], M["kb_wall_cream"]), (1.20, M["white_matte"], M["kb_wall_blue"])]):
        add_box(f"Peg_KB_{ki}_ShelfL", (pb_x - 0.036, 2.42 + y_off, kz - 0.055), (0.072, 0.016, 0.018), mat=M["oak_cabinet"], col=col)
        add_box(f"Peg_KB_{ki}_ShelfR", (pb_x - 0.036, 2.18 + y_off, kz - 0.055), (0.072, 0.016, 0.018), mat=M["oak_cabinet"], col=col)
        add_box(f"Peg_KB_{ki}_Body", (pb_x - 0.030, 2.30 + y_off, kz), (0.026, 0.31, 0.115), mat=kmat, col=col, rot=(0, -0.22, 0), bevel=0.005)
        kx_bot = pb_x - 0.058
        kx_top = pb_x - 0.033
        add_textured_quad(
            f"Peg_KB_{ki}_Face",
            [(kx_bot, 2.448 + y_off, kz - 0.053), (kx_bot, 2.152 + y_off, kz - 0.053),
             (kx_top, 2.152 + y_off, kz + 0.053), (kx_top, 2.448 + y_off, kz + 0.053)],
            mat=tex_mat,
            col=col,
        )

    # ============================================================
    # 4. PLUSH CREAM CLOUD SOFA / GUEST BED (1580 x 1010mm, X=2.13..3.14, Y=0.64..2.22)
    # ============================================================
    sx0, sx1 = 2.13, ROOM_W - 0.01
    sy0, sy1 = 0.64, 2.22
    syc = 0.5 * (sy0 + sy1)
    add_box_bounds("Sofa_BaseSkirt", sx0 + 0.01, sx1, sy0 + 0.01, sy1 - 0.01, 0.015, 0.28, mat=M["sofa_cream"], col=col, bevel=0.020, bevel_segs=3, smooth=True)
    add_pillow("Sofa_SeatCushion", (sx0 + 0.42, syc, 0.37), (0.85, 1.24, 0.195), mat=M["sofa_cream"], col=col, puff=0.22, subdiv=4, tuft=True)
    for ai, ay in enumerate([sy0 + 0.11, sy1 - 0.11]):
        add_box(f"Sofa_ArmLower_{ai}", (sx0 + 0.50, ay, 0.31), (0.99, 0.22, 0.54), mat=M["sofa_cream"], col=col, bevel=0.045, bevel_segs=3, smooth=True)
        add_pillow(f"Sofa_ArmTop_{ai}", (sx0 + 0.48, ay, 0.575), (0.99, 0.25, 0.16), mat=M["sofa_cream"], col=col, puff=0.28, subdiv=3)
    add_box_bounds("Sofa_BackFrame", sx1 - 0.20, sx1, sy0 + 0.02, sy1 - 0.02, 0.24, 0.74, mat=M["sofa_cream"], col=col, bevel=0.04, bevel_segs=3, smooth=True)
    for pi, py in enumerate([syc - 0.32, syc + 0.32]):
        add_pillow(f"Sofa_BackPillow_{pi}", (sx1 - 0.26, py, 0.67), (0.25, 0.61, 0.48), mat=M["sofa_pillow"], col=col, rot=(0, -0.22, 0), puff=0.30, subdiv=3)
    for li, (ly, lyaw) in enumerate([(syc - 0.33, 0.08), (syc + 0.31, -0.06)]):
        add_pillow(f"Sofa_LumbarPillow_{li}", (sx1 - 0.43, ly, 0.535), (0.15, 0.46, 0.26), mat=M["sofa_pillow"], col=col, rot=(0, -0.32, lyaw), puff=0.32, subdiv=3)

    _build_terracotta_throw_blanket(M, col, dx=0.38, dy=0.10)

    # ============================================================
    # 5. TWO WHITE-FRAMED WALL ART PRINTS ON RIGHT WALL (X=3.14)
    # ============================================================
    add_box_bounds("WallArt1_Frame", ROOM_W - 0.032, ROOM_W, 1.46, 2.00, 0.88, 1.50, mat=M["white_matte"], col=col, bevel=0.003)
    add_textured_quad(
        "WallArt1_Print",
        [(ROOM_W - 0.034, 1.98, 0.90), (ROOM_W - 0.034, 1.48, 0.90),
         (ROOM_W - 0.034, 1.48, 1.48), (ROOM_W - 0.034, 1.98, 1.48)],
        mat=M["wall_art_arch"],
        col=col,
    )
    add_box_bounds("WallArt2_Frame", ROOM_W - 0.035, ROOM_W, 0.28, 0.82, 1.58, 2.24, mat=M["white_matte"], col=col, bevel=0.003)
    add_textured_quad(
        "WallArt2_Print",
        [(ROOM_W - 0.037, 0.80, 1.60), (ROOM_W - 0.037, 0.30, 1.60),
         (ROOM_W - 0.037, 0.30, 2.22), (ROOM_W - 0.037, 0.80, 2.22)],
        mat=M["wall_art_interior"],
        col=col,
    )

    # ============================================================
    # 6. SOLID-WOOD SIDE TABLE + RETRO UEJ-01 TRIPOD FAN (Front-Right Corner)
    # ============================================================
    tx0, tx1 = 2.72, ROOM_W - 0.02
    ty0, ty1 = 0.12, 0.54
    th = 0.54
    add_box_bounds("SideTable_Top", tx0, tx1, ty0, ty1, th - 0.022, th, mat=M["oak_side_table"], col=col, bevel=0.004)
    add_box_bounds("SideTable_LowerShelf", tx0 + 0.025, tx1 - 0.025, ty0 + 0.025, ty1 - 0.025, 0.20, 0.218, mat=M["oak_side_table"], col=col, bevel=0.002)
    for lx in (tx0 + 0.022, tx1 - 0.022):
        for ly in (ty0 + 0.022, ty1 - 0.022):
            add_box(f"SideTable_Leg_{lx:.2f}_{ly:.2f}", (lx, ly, (th - 0.022) * 0.5), (0.032, 0.032, th - 0.022), mat=M["oak_side_table"], col=col, bevel=0.003)
    add_box("SideTable_GreenTissue", (tx0 + 0.19, 0.33, 0.44), (0.11, 0.16, 0.055), mat=M["green_box"], col=col, bevel=0.008)
    add_box("SideTable_Book1", (tx0 + 0.22, 0.28, th + 0.012), (0.20, 0.24, 0.022), mat=M["white_matte"], col=col, bevel=0.002)
    add_box("SideTable_Book2", (tx0 + 0.22, 0.28, th + 0.034), (0.19, 0.23, 0.020), mat=M["cream_plastic"], col=col, bevel=0.002)
    fx, fy, fz = tx0 + 0.17, 0.44, th
    for ax, ay in [(-0.045, -0.04), (0.045, -0.04), (0.0, 0.05)]:
        add_tube(f"UEJ_Leg_{ax:.2f}_{ay:.2f}", [(fx + ax, fy + ay, fz), (fx, fy, fz + 0.095)], radius=0.007, mat=M["cream_plastic"], col=col)
    add_box("UEJ_HeadBox", (fx, fy, fz + 0.165), (0.115, 0.105, 0.115), mat=M["pink_pastel"], col=col, rot=(0.15, -0.22, -0.35), bevel=0.012, bevel_segs=3, smooth=True)
    add_box("UEJ_Grille", (fx - 0.048, fy - 0.025, fz + 0.165), (0.012, 0.075, 0.075), mat=M["red_box"], col=col, rot=(0.15, -0.22, -0.35), bevel=0.004)
    add_cylinder("SideTable_GlassCandle", (tx1 - 0.10, 0.20, th + 0.085), 0.038, 0.17, mat=M["clear_glass"], col=col, verts=24)
    add_cylinder("SideTable_CandleWax", (tx1 - 0.10, 0.20, th + 0.045), 0.032, 0.08, mat=M["cream_plastic"], col=col, verts=20)

    return col
