"""
Architectural shell of the spacious 3.15m x 3.25m x 2.85m (+0.75m bay window) Dual Gaming Room.
Includes floor, rugs, walls, bay window & honeycomb blinds, soffit/crown molding,
Xiaomi Mijia AC, 4 cylindrical spotlights, Bauhaus hanging mobile, and dual-panel Changhong
fluted-glass sliding door (interactive leaf).
"""
import math
import bpy
from mathutils import Vector
from .utils import (
    get_or_create_collection,
    add_box,
    add_box_bounds,
    add_textured_quad,
    add_cylinder,
    add_sphere,
    add_tube,
    add_disc,
)

ROOM_W = 3.15   # X: Left desk wall (0.0) to Right sofa wall (3.15)
ROOM_D = 3.25   # Y: Front door wall (0.0) to Back window wall (3.25)
ROOM_H = 2.85   # Z: Floor (0.0) to Ceiling (2.85)
BAY_X0 = 1.00
BAY_X1 = 2.75   # 1750mm wide sunlit bay window
BAY_D = 0.75    # Bay recess Y: 3.25 -> 4.00
BAY_Z0 = 0.60
BAY_Z1 = 2.52
DOOR_X0 = 1.05
DOOR_X1 = 2.95  # 1900mm wide sliding door frame
DOOR_H = 2.15   # 2150mm tall


def build_architecture(M):
    col = get_or_create_collection("01_Architecture")
    t = 0.12  # wall thickness

    # ============================================================
    # 1. FLOOR & TWO 1.24M ROUND PLUSH WOOL RUGS
    # ============================================================
    # Main architectural base slab matching the exact T-shaped room + bay window footprint (zero protruding ears!)
    add_box_bounds("Floor_MainOak", -t, ROOM_W + t, -t, ROOM_D + t, -0.06, 0.0, mat=M["wall_white"], col=col, uv_scale=1.0)
    add_box_bounds("Floor_BayPlinth", BAY_X0 - t, BAY_X1 + t, ROOM_D, ROOM_D + BAY_D + t, -0.06, 0.0, mat=M["wall_white"], col=col, uv_scale=1.0)
    # Clean planar top face for oak floor so planks run cleanly along Y (front-to-back)
    add_textured_quad(
        "Floor_OakSurface",
        [(-t, -t, 0.0005), (ROOM_W + t, -t, 0.0005), (ROOM_W + t, ROOM_D + t, 0.0005), (-t, ROOM_D + t, 0.0005)],
        mat=M["floor_oak"],
        col=col,
    )

    # Two 1.24m diameter (R=0.62m) round greige plush wool-blend rugs
    add_disc("Rug_Wool_Left", (1.12, 0.84, 0.004), radius=0.62, thickness=0.007, mat=M["wool_rug"], col=col, verts=72)
    add_disc("Rug_Wool_Right", (1.12, 2.26, 0.004), radius=0.62, thickness=0.007, mat=M["wool_rug"], col=col, verts=72)

    # ============================================================
    # 2. ROOM WALLS, CEILING, SOFFITS & BASEBOARDS
    # ============================================================
    # Left wall (X = 0)
    add_box_bounds("Wall_Left", -t, 0.0, -t, ROOM_D + t, 0.0, ROOM_H + t, mat=M["wall_white"], col=col)
    # Right wall (X = 3.15)
    add_box_bounds("Wall_Right", ROOM_W, ROOM_W + t, -t, ROOM_D + t, 0.0, ROOM_H + t, mat=M["wall_white"], col=col)
    # Ceiling (matches main room footprint; Bay_Ceiling separately caps the bay window recess)
    add_box_bounds("Ceiling_Main", -t, ROOM_W + t, -t, ROOM_D + t, ROOM_H, ROOM_H + t, mat=M["ceiling_white"], col=col)

    # Back wall (Y = 3.25) around Bay Window opening (X = 1.00..2.75, Z = 0.60..2.52)
    add_box_bounds("Wall_Back_Left", 0.0, BAY_X0, ROOM_D, ROOM_D + t, 0.0, ROOM_H, mat=M["wall_white"], col=col)
    add_box_bounds("Wall_Back_Right", BAY_X1, ROOM_W, ROOM_D, ROOM_D + t, 0.0, ROOM_H, mat=M["wall_white"], col=col)
    add_box_bounds("Wall_Back_Header", BAY_X0, BAY_X1, ROOM_D, ROOM_D + t, BAY_Z1, ROOM_H, mat=M["wall_white"], col=col)
    add_box_bounds("Wall_Back_UnderBay", BAY_X0, BAY_X1, ROOM_D, ROOM_D + BAY_D + t, 0.0, BAY_Z0 - 0.015, mat=M["wall_white"], col=col)

    # Bay window inner side walls & ceiling
    add_box_bounds("Bay_SideLeft", BAY_X0 - t, BAY_X0, ROOM_D, ROOM_D + BAY_D + t, BAY_Z0 - 0.02, BAY_Z1 + t, mat=M["wall_white"], col=col)
    add_box_bounds("Bay_SideRight", BAY_X1, BAY_X1 + t, ROOM_D, ROOM_D + BAY_D + t, BAY_Z0 - 0.02, BAY_Z1 + t, mat=M["wall_white"], col=col)
    add_box_bounds("Bay_Ceiling", BAY_X0 - t, BAY_X1 + t, ROOM_D, ROOM_D + BAY_D + t, BAY_Z1, ROOM_H, mat=M["ceiling_white"], col=col)
    # Bay outer window surround frame
    add_box_bounds("Bay_BackFrameTop", BAY_X0, BAY_X1, ROOM_D + BAY_D - 0.04, ROOM_D + BAY_D + 0.06, BAY_Z1 - 0.04, BAY_Z1, mat=M["white_matte"], col=col)

    # Ceiling soffit / bulkhead above Left Upper Cabinets (Z = 2.52..2.85, depth 370mm)
    add_box_bounds("Soffit_LeftCabinets", 0.0, 0.37, 0.0, ROOM_D, 2.52, ROOM_H, mat=M["wall_white"], col=col)
    add_box_bounds("Crown_Left", 0.37, 0.395, 0.0, ROOM_D, 2.52, 2.555, mat=M["wall_white"], col=col)
    add_box_bounds("Soffit_BackBeam", 1.72, ROOM_W, ROOM_D - 0.08, ROOM_D, 2.54, ROOM_H, mat=M["wall_white"], col=col)
    add_box_bounds("Crown_Right", ROOM_W - 0.03, ROOM_W, 0.0, ROOM_D, 2.78, ROOM_H, mat=M["wall_white"], col=col)
    add_box_bounds("Crown_Back", 0.37, ROOM_W, ROOM_D - 0.03, ROOM_D, 2.78, ROOM_H, mat=M["wall_white"], col=col)

    # Wood baseboards (踢脚线) along exposed wall floor edges
    add_box_bounds("Baseboard_Left", 0.0, 0.014, 0.0, ROOM_D, 0.0, 0.062, mat=M["oak_cabinet"], col=col)
    add_box_bounds("Baseboard_FrontLeft", 0.0, DOOR_X0, 0.0, 0.014, 0.0, 0.062, mat=M["oak_cabinet"], col=col)
    add_box_bounds("Baseboard_Right", ROOM_W - 0.014, ROOM_W, 0.0, 2.30, 0.0, 0.062, mat=M["oak_cabinet"], col=col)

    # ============================================================
    # 3. FRONT ENTRANCE WALL & CHANGHONG FLUTED-GLASS SLIDING DOOR
    # ============================================================
    front_col = get_or_create_collection("01b_FrontWall_Door", parent=col)
    add_box_bounds("Wall_Front_Left", 0.0, DOOR_X0, -t, 0.0, 0.0, ROOM_H, mat=M["wall_white"], col=front_col)
    add_box_bounds("Wall_Front_Right", DOOR_X1, ROOM_W, -t, 0.0, 0.0, ROOM_H, mat=M["wall_white"], col=front_col)
    add_box_bounds("Wall_Front_Header", DOOR_X0, DOOR_X1, -t, 0.0, DOOR_H, ROOM_H, mat=M["wall_white"], col=front_col)

    # Matte-black slim aluminum outer door frame (1900 x 2150mm)
    ft = 0.042
    fd = 0.13
    add_box_bounds("DoorFrame_Left", DOOR_X0, DOOR_X0 + ft, -fd + 0.005, 0.005, 0.0, DOOR_H, mat=M["door_frame_black"], col=front_col, bevel=0.002)
    add_box_bounds("DoorFrame_Right", DOOR_X1 - ft, DOOR_X1, -fd + 0.005, 0.005, 0.0, DOOR_H, mat=M["door_frame_black"], col=front_col, bevel=0.002)
    add_box_bounds("DoorFrame_Top", DOOR_X0, DOOR_X1, -fd + 0.005, 0.005, DOOR_H - ft, DOOR_H, mat=M["door_frame_black"], col=front_col, bevel=0.002)
    add_box_bounds("DoorFrame_BottomTrack", DOOR_X0 + ft, DOOR_X1 - ft, -0.09, -0.02, 0.0, 0.008, mat=M["silver_metal"], col=front_col)

    # Dual-Panel Changhong Fluted-Glass Sliding Door (1900 x 2150mm):
    # - Fixed right glass panel permanently seals right half (X = 1.995..2.908, Y = -0.028)
    # - Interactive sliding leaf `SlidingDoor_Leaf` (X = 1.995..2.908, Y = -0.072) slides -0.903m in X
    #   to X = 1.092..2.005 when CLOSED, sealing the doorway edge-to-edge with zero gap!
    lx0, lx1 = 1.995, 2.908  # 913mm wide panels
    st = 0.028
    lz0, lz1 = 0.008, DOOR_H - ft

    # 1) Fixed Right Glass Panel (Y = -0.028)
    fy = -0.028
    add_box_bounds("DoorFixed_StileL", lx0, lx0 + st, fy - 0.016, fy + 0.016, lz0, lz1, mat=M["door_frame_black"], col=front_col, bevel=0.002)
    add_box_bounds("DoorFixed_StileR", lx1 - st, lx1, fy - 0.016, fy + 0.016, lz0, lz1, mat=M["door_frame_black"], col=front_col, bevel=0.002)
    add_box_bounds("DoorFixed_RailB", lx0 + st, lx1 - st, fy - 0.016, fy + 0.016, lz0, lz0 + st, mat=M["door_frame_black"], col=front_col, bevel=0.002)
    add_box_bounds("DoorFixed_RailT", lx0 + st, lx1 - st, fy - 0.016, fy + 0.016, lz1 - st, lz1, mat=M["door_frame_black"], col=front_col, bevel=0.002)
    add_box_bounds("DoorFixed_FlutedGlass", lx0 + st, lx1 - st, fy - 0.004, fy + 0.004, lz0 + st, lz1 - st, mat=M["fluted_glass"], col=front_col, uv_scale=1.0)

    # 2) Interactive Sliding Door Leaf (Y = -0.072, slides -0.903m to seal X = 1.092..2.005)
    door_empty = bpy.data.objects.new("SlidingDoor_Leaf", None)
    door_empty.location = Vector((0.0, 0.0, 0.0))
    front_col.objects.link(door_empty)

    ly = -0.072
    parts_leaf = [
        add_box_bounds("DoorLeaf_StileL", lx0, lx0 + st, ly - 0.016, ly + 0.016, lz0, lz1, mat=M["door_frame_black"], col=front_col, bevel=0.002),
        add_box_bounds("DoorLeaf_StileR", lx1 - st, lx1, ly - 0.016, ly + 0.016, lz0, lz1, mat=M["door_frame_black"], col=front_col, bevel=0.002),
        add_box_bounds("DoorLeaf_RailB", lx0 + st, lx1 - st, ly - 0.016, ly + 0.016, lz0, lz0 + st, mat=M["door_frame_black"], col=front_col, bevel=0.002),
        add_box_bounds("DoorLeaf_RailT", lx0 + st, lx1 - st, ly - 0.016, ly + 0.016, lz1 - st, lz1, mat=M["door_frame_black"], col=front_col, bevel=0.002),
        add_box_bounds("DoorLeaf_FlutedGlass", lx0 + st, lx1 - st, ly - 0.004, ly + 0.004, lz0 + st, lz1 - st, mat=M["fluted_glass"], col=front_col, uv_scale=1.0),
    ]
    for hx in (lx0 + 0.014, lx1 - 0.014):
        for side_y in (ly - 0.020, ly + 0.020):
            parts_leaf.append(add_box("DoorLeaf_Handle", (hx, side_y, 1.04), (0.020, 0.011, 0.22), mat=M["door_frame_black"], col=front_col, bevel=0.002))
            parts_leaf.append(add_box("DoorLeaf_HandleSlot", (hx, side_y + (0.004 if side_y > ly else -0.004), 1.04), (0.010, 0.006, 0.18), mat=M["matte_black"], col=front_col))

    for p in parts_leaf:
        p.parent = door_empty

    # ============================================================
    # 4. BAY WINDOW HONEYCOMB BLINDS (日夜蜂巢帘)
    # ============================================================
    add_box_bounds("Blinds_Headrail", BAY_X0 + 0.01, BAY_X1 - 0.01, ROOM_D + BAY_D - 0.075, ROOM_D + BAY_D - 0.025, BAY_Z1 - 0.045, BAY_Z1 - 0.005, mat=M["white_matte"], col=col)
    add_box_bounds("Blinds_BottomBar", BAY_X0 + 0.01, BAY_X1 - 0.01, ROOM_D + BAY_D - 0.062, ROOM_D + BAY_D - 0.038, BAY_Z0 + 0.016, BAY_Z0 + 0.034, mat=M["white_matte"], col=col)
    by = ROOM_D + BAY_D - 0.05
    add_textured_quad(
        "Window_Blinds_Panel",
        [(BAY_X0 + 0.008, by, BAY_Z0 + 0.032), (BAY_X1 - 0.008, by, BAY_Z0 + 0.032),
         (BAY_X1 - 0.008, by, BAY_Z1 - 0.045), (BAY_X0 + 0.008, by, BAY_Z1 - 0.045)],
        mat=M["honeycomb_blinds"],
        col=col,
    )

    # ============================================================
    # 5. XIAOMI MIJIA WALL-MOUNTED AIR CONDITIONER (米家空调)
    # ============================================================
    ac_x0, ac_x1 = 0.84, 1.70  # 860mm wide
    ac_z0, ac_z1 = 2.42, 2.71  # 290mm tall
    ac_y1 = ROOM_D
    ac_y0 = ROOM_D - 0.195
    add_box_bounds("AC_MainBody", ac_x0, ac_x1, ac_y0, ac_y1, ac_z0, ac_z1, mat=M["white_gloss"], col=col, bevel=0.016, bevel_segs=3, smooth=True)
    add_box_bounds("AC_VentSlot", ac_x0 + 0.04, ac_x1 - 0.04, ac_y0 + 0.01, ac_y0 + 0.08, ac_z0 + 0.005, ac_z0 + 0.025, mat=M["matte_black"], col=col)
    add_box_bounds("AC_VentBlade", ac_x0 + 0.04, ac_x1 - 0.04, ac_y0 - 0.004, ac_y0 + 0.04, ac_z0 + 0.018, ac_z0 + 0.030, mat=M["white_matte"], col=col, bevel=0.002)
    add_cylinder("AC_RoundDisplay", (ac_x1 - 0.115, ac_y0 - 0.002, ac_z0 + 0.095), 0.032, 0.006, mat=M["matte_black"], col=col, rot=(math.pi / 2, 0, 0))
    add_box("AC_WallPlug", (ac_x0 - 0.04, ROOM_D - 0.015, ac_z0 + 0.12), (0.042, 0.030, 0.045), mat=M["white_matte"], col=col, bevel=0.004)
    add_tube(
        "AC_PowerCord",
        [(ac_x0, ROOM_D - 0.04, ac_z0 + 0.05), (ac_x0 - 0.05, ROOM_D - 0.03, ac_z0 + 0.03),
         (ac_x0 - 0.07, ROOM_D - 0.02, ac_z0 + 0.09), (ac_x0 - 0.045, ROOM_D - 0.015, ac_z0 + 0.12)],
        radius=0.0045,
        mat=M["dark_gunmetal"],
        col=col,
    )

    # ============================================================
    # 6. FOUR WHITE CYLINDRICAL CEILING SPOTLIGHTS (明装筒灯)
    # ============================================================
    spot_coords = [(1.05, 0.90), (1.05, 2.35), (2.28, 0.90), (2.28, 2.35)]
    for i, (sx, sy) in enumerate(spot_coords):
        add_cylinder(f"CeilingSpot_{i+1}_Body", (sx, sy, ROOM_H - 0.055), 0.036, 0.11, mat=M["white_matte"], col=col, verts=28)
        add_cylinder(f"CeilingSpot_{i+1}_Trim", (sx, sy, ROOM_H - 0.108), 0.030, 0.008, mat=M["silver_metal"], col=col, verts=24)
        add_cylinder(f"CeilingSpot_{i+1}_Bulb", (sx, sy, ROOM_H - 0.102), 0.022, 0.006, mat=M["led_daywhite"], col=col, verts=20)

    # ============================================================
    # 7. HANGING BAUHAUS / CALDER COLORFUL MOBILE (飘窗吊饰)
    # ============================================================
    mob_root = bpy.data.objects.new("Hanging_Mobile", None)
    mob_root.location = Vector((1.22, 3.42, BAY_Z1))
    col.objects.link(mob_root)

    m_parts = []
    m_parts.append(add_cylinder("Mobile_TopWire", (0, 0, -0.11), 0.0015, 0.22, mat=M["dark_gunmetal"], col=col, verts=8))
    tiers = [
        (-0.22, 0.30, 0.35, M["fig_blue"], M["orange_key"], 0.017, 0.014),
        (-0.33, 0.26, -0.65, M["fig_pink"], M["fig_mint"], 0.019, 0.015),
        (-0.43, 0.22, 0.95, M["mcdonalds_yellow"], M["red_box"], 0.015, 0.013),
    ]
    for idx, (tz, length, yaw, mat_a, mat_b, ra, rb) in enumerate(tiers):
        if idx > 0:
            m_parts.append(add_cylinder(f"Mobile_Drop_{idx}", (0, 0, tz + 0.055), 0.0012, 0.11, mat=M["dark_gunmetal"], col=col, verts=8))
        rod = add_cylinder(f"Mobile_Rod_{idx}", (0, 0, tz), 0.0022, length, mat=M["white_matte"], col=col, rot=(0, math.pi / 2, yaw), verts=10)
        m_parts.append(rod)
        dx = math.cos(yaw) * (length * 0.5)
        dy = math.sin(yaw) * (length * 0.5)
        m_parts.append(add_sphere(f"Mobile_BallA_{idx}", (dx, dy, tz), ra, mat=mat_a, col=col, segs=16, rings=12))
        m_parts.append(add_sphere(f"Mobile_BallB_{idx}", (-dx, -dy, tz), rb, mat=mat_b, col=col, segs=16, rings=12))
    for mp in m_parts:
        mp.parent = mob_root

    return col
