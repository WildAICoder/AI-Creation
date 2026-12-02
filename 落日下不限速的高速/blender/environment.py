"""Procedural highway infrastructure, terrain, overpass, gantry, and foliage builders."""

import math
import os
import random
import bpy
import bmesh
from mathutils import Vector

from scene_utils import (
    add_box,
    add_cylinder,
    create_loft_mesh,
    make_image_mat,
    make_pbr_mat,
    make_uv_plane,
    shade_smooth,
)

TEX_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "textures")


def _create_materials():
    asphalt_alb = os.path.join(TEX_DIR, "asphalt_albedo.png")
    asphalt_rgh = os.path.join(TEX_DIR, "asphalt_roughness.png")
    asphalt_nrm = os.path.join(TEX_DIR, "asphalt_normal.png")
    if os.path.exists(asphalt_alb):
        mat_asphalt = make_image_mat(
            "HighwayAsphalt",
            asphalt_alb,
            roughness_path=asphalt_rgh if os.path.exists(asphalt_rgh) else None,
            normal_path=asphalt_nrm if os.path.exists(asphalt_nrm) else None,
            normal_strength=0.35,
            uv_scale=(3.2, 5.0),
        )
    else:
        mat_asphalt = make_pbr_mat("HighwayAsphalt", base_color=(0.055, 0.060, 0.066, 1.0), roughness=0.78)

    grass_tex = os.path.join(TEX_DIR, "hill_grass.png")
    if os.path.exists(grass_tex):
        mat_hill = make_image_mat("HillGrass", grass_tex, roughness=0.92, uv_scale=(4.0, 4.0))
    else:
        mat_hill = make_pbr_mat("HillGrass", base_color=(0.08, 0.14, 0.04, 1.0), roughness=0.92)

    mats = {
        "asphalt": mat_asphalt,
        "white_line": make_pbr_mat("LaneWhite", base_color=(0.86, 0.88, 0.90, 1.0), roughness=0.45),
        "yellow_line": make_pbr_mat("LaneYellow", base_color=(0.82, 0.58, 0.12, 1.0), roughness=0.46),
        "concrete": make_pbr_mat("Concrete", base_color=(0.30, 0.29, 0.27, 1.0), roughness=0.88),
        "concrete_dark": make_pbr_mat("ConcreteDark", base_color=(0.18, 0.17, 0.16, 1.0), roughness=0.90),
        "antiglare": make_pbr_mat("AntiGlareGreen", base_color=(0.03, 0.12, 0.06, 1.0), roughness=0.55),
        "guardrail": make_pbr_mat("GuardrailWhite", base_color=(0.78, 0.80, 0.82, 1.0), metallic=0.25, roughness=0.38),
        "delineator": make_pbr_mat(
            "GuardrailAmber",
            base_color=(0.95, 0.55, 0.08, 1.0),
            roughness=0.22,
            emission=(1.0, 0.52, 0.08, 1.0),
            emission_strength=1.2,
        ),
        "catseye": make_pbr_mat(
            "RoadStud",
            base_color=(0.95, 0.96, 1.0, 1.0),
            roughness=0.15,
            emission=(0.92, 0.96, 1.0, 1.0),
            emission_strength=0.9,
        ),
        "steel": make_pbr_mat("GalvSteel", base_color=(0.45, 0.47, 0.50, 1.0), metallic=0.82, roughness=0.32),
        "pole": make_pbr_mat("LightPole", base_color=(0.24, 0.26, 0.28, 1.0), metallic=0.75, roughness=0.36),
        "luminaire": make_pbr_mat(
            "StreetLED",
            base_color=(1.0, 0.94, 0.82, 1.0),
            emission=(1.0, 0.92, 0.76, 1.0),
            emission_strength=1.2,
        ),
        "sign_back": make_pbr_mat("SignBacking", base_color=(0.06, 0.14, 0.09, 1.0), metallic=0.3, roughness=0.48),
        "hill": mat_hill,
        "bark": make_pbr_mat("PineBark", base_color=(0.08, 0.055, 0.038, 1.0), roughness=0.95),
        "needle": make_pbr_mat("PineNeedle", base_color=(0.036, 0.082, 0.026, 1.0), roughness=0.82),
    }

    sign_tex = os.path.join(TEX_DIR, "gantry_sign.png")
    if os.path.exists(sign_tex):
        mats["sign_face"] = make_image_mat("GantrySignFace", sign_tex, roughness=0.35, emission_strength=0.08)
    else:
        mats["sign_face"] = mats["sign_back"]

    return mats


def build_road_chunk(name, col, length=60.0, y_start=0.0):
    """Build a modular 60m highway chunk (facing +Y from y_start to y_start+length)."""
    mats = _create_materials()
    root = bpy.data.objects.new(name, None)
    root.location = (0.0, y_start, 0.0)
    col.objects.link(root)

    cy = length * 0.5

    # Main 3-lane carriageway + right shoulder (X = -6.3 .. +7.8)
    def _uv_road_slab(obj_name, x0, x1, y0, y1, z_top, mat):
        mesh = bpy.data.meshes.new(obj_name)
        bm = bmesh.new()
        v0 = bm.verts.new((x0, y0, z_top))
        v1 = bm.verts.new((x1, y0, z_top))
        v2 = bm.verts.new((x1, y1, z_top))
        v3 = bm.verts.new((x0, y1, z_top))
        face = bm.faces.new((v0, v1, v2, v3))
        uv_layer = bm.loops.layers.uv.new("UVMap")
        w_u = (x1 - x0) / 14.0
        l_v = (y1 - y0) / 30.0
        for loop, uv in zip(face.loops, [(0, 0), (w_u, 0), (w_u, l_v), (0, l_v)]):
            loop[uv_layer].uv = uv
        bm.to_mesh(mesh)
        bm.free()
        o = bpy.data.objects.new(obj_name, mesh)
        o.data.materials.append(mat)
        o.parent = root
        col.objects.link(o)
        return o

    _uv_road_slab(f"{name}_MainRoad", -6.35, 7.80, 0.0, length, 0.0, mats["asphalt"])
    _uv_road_slab(f"{name}_OncomingRoad", -19.2, -7.15, 0.0, length, 0.0, mats["asphalt"])

    # Solid left yellow edge line (X = -5.625) & oncoming yellow edge (X = -7.65)
    for tag, lx in [("LeftYellow", -5.625), ("OppYellow", -7.65)]:
        line = add_box(f"{name}_{tag}", (lx, cy, 0.008), (0.16, length, 0.008), mat=mats["yellow_line"], col=col)
        line.parent = root

    # Solid right white edge line (X = +5.625)
    rline = add_box(f"{name}_RightWhite", (5.625, cy, 0.008), (0.18, length, 0.008), mat=mats["white_line"], col=col)
    rline.parent = root

    # Dashed white lane lines at X = -1.875 and X = +1.875 (6m dash, 9m gap -> 15m period)
    period = 15.0
    n_dashes = max(1, int(round(length / period)))
    for i in range(n_dashes):
        dy = i * period + 3.0
        if dy + 3.0 <= length + 0.1:
            for tag, dx in [("DashL", -1.875), ("DashR", 1.875)]:
                d = add_box(f"{name}_{tag}_{i}", (dx, dy, 0.008), (0.15, 6.0, 0.008), mat=mats["white_line"], col=col)
                d.parent = root
            for tag, dx in [("OppDash1", -11.4), ("OppDash2", -15.15)]:
                d = add_box(f"{name}_{tag}_{i}", (dx, dy, 0.008), (0.15, 6.0, 0.008), mat=mats["white_line"], col=col)
                d.parent = root

    # Left concrete Jersey median barrier (X = -6.75)
    jersey_pts = [
        (-7.15, 0.0, 0.0),
        (-6.35, 0.0, 0.0),
        (-6.45, 0.0, 0.28),
        (-6.62, 0.0, 0.96),
        (-6.88, 0.0, 0.96),
        (-7.05, 0.0, 0.28),
    ]
    sec0 = [(x, 0.0, z) for (x, _, z) in jersey_pts]
    sec1 = [(x, length, z) for (x, _, z) in jersey_pts]
    median = create_loft_mesh(f"{name}_Median", [sec0, sec1], close_caps=True, material=mats["concrete_dark"], collection=col, smooth=False)
    median.parent = root

    # Green anti-glare blades along median every 3.0m + top steel rail
    n_fins = int(length / 3.0)
    for i in range(n_fins):
        fy = i * 3.0 + 1.5
        fin = add_box(f"{name}_AntiGlare_{i}", (-6.75, fy, 1.32), (0.045, 0.22, 0.72), mat=mats["antiglare"], col=col)
        fin.parent = root
    median_rail = add_box(f"{name}_MedianRail", (-7.12, cy, 1.32), (0.06, length, 0.14), mat=mats["guardrail"], col=col)
    median_rail.parent = root

    # Right white W-beam guardrail (X = +7.45)
    w_pts = [
        (7.42, 0.0, 0.46),
        (7.32, 0.0, 0.54),
        (7.44, 0.0, 0.62),
        (7.32, 0.0, 0.70),
        (7.42, 0.0, 0.78),
        (7.50, 0.0, 0.78),
        (7.40, 0.0, 0.70),
        (7.50, 0.0, 0.62),
        (7.40, 0.0, 0.54),
        (7.50, 0.0, 0.46),
    ]
    w0 = [(x, 0.0, z) for (x, _, z) in w_pts]
    w1 = [(x, length, z) for (x, _, z) in w_pts]
    rail = create_loft_mesh(f"{name}_Guardrail", [w0, w1], close_caps=True, material=mats["guardrail"], collection=col, smooth=False)
    rail.parent = root

    # Guardrail steel posts every 4.0m + amber delineator reflectors every 12m
    n_posts = int(length / 4.0)
    for i in range(n_posts):
        py = i * 4.0 + 2.0
        post = add_box(f"{name}_RailPost_{i}", (7.55, py, 0.40), (0.10, 0.12, 0.80), mat=mats["guardrail"], col=col)
        post.parent = root
        if i % 3 == 0:
            refl = add_box(f"{name}_Refl_{i}", (7.30, py, 0.62), (0.04, 0.10, 0.07), mat=mats["delineator"], col=col)
            refl.parent = root

    # Raised cat's-eye road studs between lane dashes every 15m
    for i in range(n_dashes):
        sy = i * period + 10.5
        for tag, sx in [("StudL", -1.875), ("StudR", 1.875)]:
            stud = add_box(f"{name}_{tag}_{i}", (sx, sy, 0.014), (0.11, 0.11, 0.018), mat=mats["catseye"], col=col)
            stud.parent = root

    # Flanking sunlit grass roadside terrain slopes with proper UV coordinates
    def _build_slope(slope_name, xs, zs):
        mesh = bpy.data.meshes.new(slope_name)
        bm = bmesh.new()
        ny_seg = 12
        grid = []
        for iy in range(ny_seg + 1):
            y = (iy / ny_seg) * length
            wy = y_start + y
            row = []
            for x, z_base in zip(xs, zs):
                # Periodic along chunk length (60m) and pinned flush to BOTH road edges (-19m & +7.6m)!
                phase1 = (wy / length) * math.tau
                phase2 = (wy / length) * math.tau * 2.0
                if -22.0 < x < 10.0:
                    undul = 0.0
                else:
                    edge_fade = min(1.0, (abs(x) - (10.0 if x > 0 else 22.0)) / 10.0)
                    undul = edge_fade * (
                        0.72 * math.sin(phase1 + x * 0.055)
                        + 0.36 * math.cos(phase2 - x * 0.038)
                    )
                row.append(bm.verts.new((x, y, z_base + undul)))
            grid.append(row)
        uv_layer = bm.loops.layers.uv.new("UVMap")
        for iy in range(ny_seg):
            for ix in range(len(xs) - 1):
                f = bm.faces.new((grid[iy][ix], grid[iy][ix + 1], grid[iy + 1][ix + 1], grid[iy + 1][ix]))
                for loop in f.loops:
                    co = loop.vert.co
                    loop[uv_layer].uv = (co.x / 20.0, co.y / 20.0)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        bm.to_mesh(mesh)
        bm.free()
        o = bpy.data.objects.new(slope_name, mesh)
        o.data.materials.append(mats["hill"])
        shade_smooth(o)
        o.parent = root
        col.objects.link(o)

    _build_slope(f"{name}_RightHill", [7.6, 12.0, 22.0, 42.0, 75.0, 110.0], [-0.05, 0.7, 3.4, 8.2, 14.5, 19.0])
    _build_slope(f"{name}_LeftHill", [-125.0, -82.0, -52.0, -28.0, -19.0], [14.0, 9.5, 4.8, 0.6, -0.05])

    return root


def build_streetlight(name, col):
    """Build double-arm Y-shaped highway median streetlight grounded at (0,0,0)."""
    mats = _create_materials()
    root = bpy.data.objects.new(name, None)
    col.objects.link(root)

    # Tapered central mast
    mesh = bpy.data.meshes.new(name + "_PoleMesh")
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=16, radius1=0.13, radius2=0.075, depth=9.5)
    bmesh.ops.translate(bm, vec=Vector((0, 0, 4.75)), verts=bm.verts)
    bm.to_mesh(mesh)
    bm.free()
    pole = bpy.data.objects.new(name + "_Pole", mesh)
    pole.data.materials.append(mats["pole"])
    shade_smooth(pole)
    pole.parent = root
    col.objects.link(pole)

    # Two Y-arms stretching cleanly from pole top (0,0,9.45) outward & up to lamp heads (±2.90, 0, 10.22)
    for side in (-1, 1):
        arm = add_box(
            f"{name}_Arm_{side}",
            (0.0, 0.0, 0.0),
            (3.05, 0.09, 0.09),
            mat=mats["pole"],
            col=col,
            bevel=0.015,
        )
        arm.rotation_euler = (0.0, side * -0.255, 0.0)
        arm.location = (side * 1.46, 0.0, 9.84)
        arm.parent = root

        lamp = add_box(
            f"{name}_LampHead_{side}",
            (side * 2.95, 0.0, 10.22),
            (0.68, 0.28, 0.08),
            mat=mats["pole"],
            col=col,
            bevel=0.015,
        )
        lamp.parent = root

        glow = add_box(
            f"{name}_LED_{side}",
            (side * 2.95, 0.0, 10.17),
            (0.54, 0.20, 0.02),
            mat=mats["luminaire"],
            col=col,
        )
        glow.parent = root

    return root


def build_gantry_sign(name, col):
    """Build steel truss overhead expressway gantry sign spanning 3 lanes cleanly outside median & right guardrail."""
    mats = _create_materials()
    root = bpy.data.objects.new(name, None)
    col.objects.link(root)

    # Left column centered cleanly inside concrete median (-6.75); right column on seawall curb OUTSIDE guardrail (+7.95)
    for side, cx in [("L", -6.75), ("R", 7.95)]:
        col_post = add_cylinder(f"{name}_Col_{side}", (cx, 0.0, 4.10), 0.16, 8.2, segments=16, axis="Z", mat=mats["steel"], col=col)
        col_post.parent = root
        foot = add_box(f"{name}_Foot_{side}", (cx, 0.0, 0.12), (0.48, 0.48, 0.28), mat=mats["concrete_dark"], col=col, bevel=0.02)
        foot.parent = root

    # Upper & lower horizontal truss chords spanning -6.75 .. +7.95 (width = 14.9m, center X = +0.60)
    for tag, cz in [("BotBeam", 5.55), ("TopBeam", 7.50)]:
        beam = add_cylinder(f"{name}_{tag}", (0.60, 0.0, cz), 0.10, 14.9, segments=14, axis="X", mat=mats["steel"], col=col)
        beam.parent = root

    # Vertical truss struts on left and right wings
    for sx in (-5.7, -4.6, -3.5, 3.6, 4.8, 6.0, 7.0):
        strut = add_cylinder(f"{name}_Strut_{sx:+.1f}", (sx, 0.0, 6.525), 0.055, 1.95, segments=10, axis="Z", mat=mats["steel"], col=col)
        strut.parent = root

    # Green sign backing box (6.2m x 3.1m)
    panel = add_box(f"{name}_Board", (0.0, -0.14, 6.52), (6.20, 0.14, 3.10), mat=mats["sign_back"], col=col)
    panel.parent = root

    # Front UV-mapped sign face facing -Y (toward oncoming camera)
    face = make_uv_plane(
        f"{name}_SignFace",
        6.16,
        3.06,
        (0.0, -0.216, 6.52),
        rotation_euler=(0.0, 0.0, 0.0),
        mat=mats["sign_face"],
        col=col,
    )
    face.parent = root

    return root


def build_overpass(name, col):
    """Build multi-span concrete highway overpass bridge crossing perpendicular along X."""
    mats = _create_materials()
    root = bpy.data.objects.new(name, None)
    col.objects.link(root)

    # Main concrete bridge deck girder
    deck = add_box(f"{name}_Deck", (0.0, 0.0, 6.85), (170.0, 9.2, 1.65), mat=mats["concrete"], col=col, bevel=0.05)
    deck.parent = root

    # Concrete parapets on front (-Y) and back (+Y) edges
    for tag, py in [("FrontParapet", -4.35), ("BackParapet", 4.35)]:
        par = add_box(f"{name}_{tag}", (0.0, py, 8.15), (170.0, 0.48, 1.05), mat=mats["concrete_dark"], col=col, bevel=0.03)
        par.parent = root

    # Supporting twin piers & pier cap beams
    for idx, px in enumerate([-21.0, -6.75, 10.2, 27.0]):
        cap = add_box(f"{name}_Cap_{idx}", (px, 0.0, 5.75), (2.2, 8.4, 0.75), mat=mats["concrete_dark"], col=col, bevel=0.04)
        cap.parent = root
        for py in (-2.6, 2.6):
            pier = add_cylinder(f"{name}_Pier_{idx}_{py:+.1f}", (px, py, 2.75), 0.56, 5.6, segments=18, axis="Z", mat=mats["concrete"], col=col)
            pier.parent = root

    return root


def build_pine_tree(name, col, seed=7):
    """Build an airy, layered conifer/pine tree with feathered branch clusters."""
    mats = _create_materials()
    rng = random.Random(seed)
    root = bpy.data.objects.new(name, None)
    col.objects.link(root)

    # Tapered bark trunk
    mesh_t = bpy.data.meshes.new(name + "_TrunkMesh")
    bm_t = bmesh.new()
    bmesh.ops.create_cone(bm_t, cap_ends=True, cap_tris=False, segments=8, radius1=0.18, radius2=0.04, depth=10.2)
    bmesh.ops.translate(bm_t, vec=Vector((0, 0, 5.1)), verts=bm_t.verts)
    bm_t.to_mesh(mesh_t)
    bm_t.free()
    trunk = bpy.data.objects.new(name + "_Trunk", mesh_t)
    trunk.data.materials.append(mats["bark"])
    shade_smooth(trunk)
    trunk.parent = root
    col.objects.link(trunk)

    # Airy asymmetric pine bough fans around the trunk (lets golden morning light filter through!)
    mesh_f = bpy.data.meshes.new(name + "_FoliageMesh")
    bm_f = bmesh.new()
    n_whorls = 14
    for w_idx in range(n_whorls):
        t = w_idx / (n_whorls - 1)
        z_whorl = 2.0 + t * 7.8
        boughs_in_whorl = 5 if t < 0.75 else 3
        max_reach = (2.6 - t * 1.9) * rng.uniform(0.85, 1.15)
        for b in range(boughs_in_whorl):
            ang = (2.0 * math.pi * b / boughs_in_whorl) + w_idx * 1.1 + rng.uniform(-0.35, 0.35)
            dx, dy = math.cos(ang), math.sin(ang)
            px, py = -dy, dx
            reach = max_reach * rng.uniform(0.70, 1.12)
            half_spread = reach * rng.uniform(0.32, 0.46)
            droop = rng.uniform(-0.28, 0.16)

            # Create a lightweight 3D needle frond cluster (kite diamond + raised spine)
            v_root = bm_f.verts.new((dx * 0.08, dy * 0.08, z_whorl + 0.18))
            v_mid_top = bm_f.verts.new((dx * reach * 0.45, dy * reach * 0.45, z_whorl + 0.34 + droop * 0.3))
            v_left = bm_f.verts.new((dx * reach * 0.52 + px * half_spread, dy * reach * 0.52 + py * half_spread, z_whorl + droop * 0.6))
            v_right = bm_f.verts.new((dx * reach * 0.52 - px * half_spread, dy * reach * 0.52 - py * half_spread, z_whorl + droop * 0.6))
            v_tip = bm_f.verts.new((dx * reach, dy * reach, z_whorl + droop))

            bm_f.faces.new((v_root, v_left, v_mid_top))
            bm_f.faces.new((v_root, v_mid_top, v_right))
            bm_f.faces.new((v_mid_top, v_left, v_tip))
            bm_f.faces.new((v_mid_top, v_tip, v_right))

            # Secondary sub-tuft for organic conifer fullness
            v_sub = bm_f.verts.new((dx * reach * 0.72, dy * reach * 0.72, z_whorl - 0.18 + droop))
            bm_f.faces.new((v_left, v_sub, v_tip))
            bm_f.faces.new((v_tip, v_sub, v_right))

    # Crown tuft at apex
    v_top = bm_f.verts.new((0.0, 0.0, 10.6))
    for s in range(5):
        a0 = 2.0 * math.pi * s / 5.0
        a1 = 2.0 * math.pi * (s + 1) / 5.0
        va = bm_f.verts.new((math.cos(a0) * 0.55, math.sin(a0) * 0.55, 9.6))
        vb = bm_f.verts.new((math.cos(a1) * 0.55, math.sin(a1) * 0.55, 9.6))
        bm_f.faces.new((va, vb, v_top))

    bmesh.ops.recalc_face_normals(bm_f, faces=bm_f.faces)
    bm_f.to_mesh(mesh_f)
    bm_f.free()

    foliage = bpy.data.objects.new(name + "_Foliage", mesh_f)
    foliage.data.materials.append(mats["needle"])
    foliage.parent = root
    col.objects.link(foliage)

    return root
