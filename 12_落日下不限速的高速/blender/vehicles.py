"""Supercar-grade procedural automotive mesh & GT cockpit builders for Blender 5.3 & GLB export."""

import math
import os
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


def _add_local_box(name, center, size, rot=(0.0, 0.0, 0.0), mat=None, col=None, bevel=0.0):
    """Create a box centered at local origin, then place at `center` and rotate around its OWN center."""
    obj = add_box(name, (0.0, 0.0, 0.0), size, mat=mat, col=col, bevel=bevel)
    obj.location = Vector(center)
    obj.rotation_euler = rot
    return obj


def _add_local_cyl(
    name,
    center,
    radius,
    depth,
    rot=(0.0, 0.0, 0.0),
    scale=(1.0, 1.0, 1.0),
    segments=20,
    axis="Z",
    mat=None,
    col=None,
):
    """Create a cylinder centered at local origin, then place/rotate/scale around its OWN center."""
    obj = add_cylinder(name, (0.0, 0.0, 0.0), radius, depth, segments=segments, axis=axis, mat=mat, col=col)
    obj.location = Vector(center)
    obj.rotation_euler = rot
    obj.scale = scale
    return obj


def _add_oriented_bar(name, p0, p1, w_x, w_z, mat, col, bevel=0.0):
    """Create a sleek beveled bar connecting 3D point p0 to p1."""
    v0 = Vector(p0)
    v1 = Vector(p1)
    diff = v1 - v0
    length = diff.length
    if length < 1e-4:
        return None
    mid = (v0 + v1) * 0.5
    obj = add_box(name, (0.0, 0.0, 0.0), (w_x, length, w_z), mat=mat, col=col, bevel=bevel)
    obj.location = mid
    obj.rotation_euler = diff.to_track_quat("Y", "Z").to_euler()
    return obj


def _make_wheel_arch_trim(name, center_x, center_y, center_z, radius, width_x, thickness, side, mat, col):
    """Build a curved 3D fender wheel-arch flare/liner lip hugging the upper semicircle."""
    mesh = bpy.data.meshes.new(name + "_Mesh")
    bm = bmesh.new()
    segs = 20
    r_in = radius
    r_out = radius + thickness
    ang0 = math.radians(-12.0)
    ang1 = math.radians(192.0)

    x_inner = center_x - side * (width_x * 0.55)
    x_outer = center_x + side * (width_x * 0.45)

    rings = []
    for i in range(segs + 1):
        t = i / segs
        ang = ang0 + (ang1 - ang0) * t
        cy = center_y + math.cos(ang) * r_in
        cz = center_z + math.sin(ang) * r_in
        oy = center_y + math.cos(ang) * r_out
        oz = center_z + math.sin(ang) * r_out
        rings.append(
            [
                bm.verts.new((x_inner, cy, cz)),
                bm.verts.new((x_outer, cy, cz)),
                bm.verts.new((x_outer, oy, oz)),
                bm.verts.new((x_inner, oy, oz)),
            ]
        )

    for i in range(segs):
        r0 = rings[i]
        r1 = rings[i + 1]
        for j in range(4):
            jn = (j + 1) % 4
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(mat)
    shade_smooth(obj)
    col.objects.link(obj)
    return obj


def _make_wheel_well_liner(name, center_x, center_y, center_z, radius, depth_x, side, mat, col):
    """Dark inner fender liner drum tucked behind the wheel so zero light leaks through."""
    mesh = bpy.data.meshes.new(name + "_Mesh")
    bm = bmesh.new()
    segs = 18
    ang0 = math.radians(-18.0)
    ang1 = math.radians(198.0)
    x0 = center_x - side * (depth_x * 0.85)
    x1 = center_x + side * (depth_x * 0.15)

    inner_ring = []
    outer_ring = []
    for i in range(segs + 1):
        ang = ang0 + (ang1 - ang0) * (i / segs)
        py = center_y + math.cos(ang) * radius
        pz = center_z + math.sin(ang) * radius
        inner_ring.append(bm.verts.new((x0, py, pz)))
        outer_ring.append(bm.verts.new((x1, py, pz)))

    for i in range(segs):
        bm.faces.new((inner_ring[i], outer_ring[i], outer_ring[i + 1], inner_ring[i + 1]))

    back_center = bm.verts.new((x0, center_y, center_z))
    for i in range(segs):
        bm.faces.new((back_center, inner_ring[i + 1], inner_ring[i]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(mat)
    shade_smooth(obj)
    col.objects.link(obj)
    return obj


def _make_wheel(name, radius, width, col, mat_tire, mat_rim, mat_rim_dark, mat_brake):
    """Build a low-profile tire + 5-twin-spoke concave alloy rim + ventilated brake rotor."""
    parent = bpy.data.objects.new(name, None)
    col.objects.link(parent)

    r_in = radius * 0.67
    r_out = radius
    hw = width * 0.5

    mesh = bpy.data.meshes.new(name + "_TireMesh")
    bm = bmesh.new()
    segs = 36
    profile = [
        (-hw * 0.86, r_in),
        (-hw * 0.99, r_in + 0.028),
        (-hw * 1.02, (r_in + r_out) * 0.50),
        (-hw * 0.97, r_out - 0.026),
        (-hw * 0.78, r_out),
        (hw * 0.78, r_out),
        (hw * 0.97, r_out - 0.026),
        (hw * 1.02, (r_in + r_out) * 0.50),
        (hw * 0.99, r_in + 0.028),
        (hw * 0.86, r_in),
    ]
    rings = []
    for i in range(segs):
        ang = 2.0 * math.pi * i / segs
        ca, sa = math.cos(ang), math.sin(ang)
        rings.append([bm.verts.new((px, ca * pr, sa * pr)) for (px, pr) in profile])
    for i in range(segs):
        r0 = rings[i]
        r1 = rings[(i + 1) % segs]
        for j in range(len(profile)):
            jn = (j + 1) % len(profile)
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    tire = bpy.data.objects.new(name + "_Tire", mesh)
    tire.data.materials.append(mat_tire)
    shade_smooth(tire)
    tire.parent = parent
    col.objects.link(tire)

    mesh_lip = bpy.data.meshes.new(name + "_RimLipMesh")
    bm_l = bmesh.new()
    lip_prof = [
        (-hw * 0.82, r_in * 0.90),
        (hw * 0.72, r_in * 0.91),
        (hw * 0.86, r_in * 0.95),
        (hw * 0.88, r_in * 1.02),
        (hw * 0.72, r_in * 1.02),
        (-hw * 0.82, r_in * 0.99),
    ]
    lrings = []
    for i in range(segs):
        ang = 2.0 * math.pi * i / segs
        ca, sa = math.cos(ang), math.sin(ang)
        lrings.append([bm_l.verts.new((px, ca * pr, sa * pr)) for (px, pr) in lip_prof])
    for i in range(segs):
        r0 = lrings[i]
        r1 = lrings[(i + 1) % segs]
        for j in range(len(lip_prof)):
            jn = (j + 1) % len(lip_prof)
            bm_l.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    bmesh.ops.recalc_face_normals(bm_l, faces=bm_l.faces)
    bm_l.to_mesh(mesh_lip)
    bm_l.free()
    rim_lip = bpy.data.objects.new(name + "_RimLip", mesh_lip)
    rim_lip.data.materials.append(mat_rim)
    shade_smooth(rim_lip)
    rim_lip.parent = parent
    col.objects.link(rim_lip)

    back_drum = add_cylinder(
        name + "_InnerDrum",
        (-hw * 0.56, 0.0, 0.0),
        r_in * 0.88,
        width * 0.14,
        segments=24,
        axis="X",
        mat=mat_rim_dark,
        col=col,
    )
    back_drum.parent = parent

    rotor = add_cylinder(
        name + "_Rotor",
        (hw * 0.08, 0.0, 0.0),
        r_in * 0.80,
        0.026,
        segments=28,
        axis="X",
        mat=mat_brake,
        col=col,
    )
    rotor.parent = parent

    rotor_hat = add_cylinder(
        name + "_RotorHat",
        (hw * 0.24, 0.0, 0.0),
        r_in * 0.34,
        0.055,
        segments=20,
        axis="X",
        mat=mat_rim_dark,
        col=col,
    )
    rotor_hat.parent = parent

    mesh_sp = bpy.data.meshes.new(name + "_SpokesMesh")
    bm_s = bmesh.new()
    r_hub = r_in * 0.26
    r_outer_sp = r_in * 0.94
    x_hub = hw * 0.46
    x_outer = hw * 0.74
    spoke_half_w = 0.0115
    spoke_thick = 0.018

    for k in range(5):
        base_ang = 2.0 * math.pi * k / 5.0
        for s_off in (-1, 1):
            a_hub = base_ang + s_off * math.radians(11.0)
            a_rim = base_ang + s_off * math.radians(21.0)
            ca0, sa0 = math.cos(a_hub), math.sin(a_hub)
            ca1, sa1 = math.cos(a_rim), math.sin(a_rim)
            t0y, t0z = -sa0, ca0
            t1y, t1z = -sa1, ca1

            p0_c = Vector((x_hub, ca0 * r_hub, sa0 * r_hub))
            p1_c = Vector((x_outer, ca1 * r_outer_sp, sa1 * r_outer_sp))

            ring0 = [
                bm_s.verts.new(p0_c + Vector((spoke_thick * 0.5, t0y * spoke_half_w, t0z * spoke_half_w))),
                bm_s.verts.new(p0_c + Vector((spoke_thick * 0.5, -t0y * spoke_half_w, -t0z * spoke_half_w))),
                bm_s.verts.new(p0_c + Vector((-spoke_thick * 0.5, -t0y * spoke_half_w * 1.15, -t0z * spoke_half_w * 1.15))),
                bm_s.verts.new(p0_c + Vector((-spoke_thick * 0.5, t0y * spoke_half_w * 1.15, t0z * spoke_half_w * 1.15))),
            ]
            ring1 = [
                bm_s.verts.new(p1_c + Vector((spoke_thick * 0.45, t1y * spoke_half_w * 0.90, t1z * spoke_half_w * 0.90))),
                bm_s.verts.new(p1_c + Vector((spoke_thick * 0.45, -t1y * spoke_half_w * 0.90, -t1z * spoke_half_w * 0.90))),
                bm_s.verts.new(p1_c + Vector((-spoke_thick * 0.45, -t1y * spoke_half_w * 1.05, -t1z * spoke_half_w * 1.05))),
                bm_s.verts.new(p1_c + Vector((-spoke_thick * 0.45, t1y * spoke_half_w * 1.05, t1z * spoke_half_w * 1.05))),
            ]
            for j in range(4):
                jn = (j + 1) % 4
                bm_s.faces.new((ring0[j], ring0[jn], ring1[jn], ring1[j]))
            bm_s.faces.new(list(reversed(ring0)))
            bm_s.faces.new(ring1)

    bmesh.ops.recalc_face_normals(bm_s, faces=bm_s.faces)
    bm_s.to_mesh(mesh_sp)
    bm_s.free()
    spokes = bpy.data.objects.new(name + "_Spokes", mesh_sp)
    spokes.data.materials.append(mat_rim)
    shade_smooth(spokes)
    spokes.parent = parent
    col.objects.link(spokes)

    hub = add_cylinder(
        name + "_HubCap",
        (hw * 0.52, 0.0, 0.0),
        r_in * 0.25,
        0.036,
        segments=20,
        axis="X",
        mat=mat_rim,
        col=col,
    )
    hub.parent = parent

    cap_badge = add_cylinder(
        name + "_CapBadge",
        (hw * 0.62, 0.0, 0.0),
        r_in * 0.12,
        0.014,
        segments=16,
        axis="X",
        mat=mat_rim_dark,
        col=col,
    )
    cap_badge.parent = parent

    for k in range(5):
        ang = 2.0 * math.pi * k / 5.0
        lug = add_cylinder(
            f"{name}_Lug_{k}",
            (hw * 0.57, math.cos(ang) * r_in * 0.18, math.sin(ang) * r_in * 0.18),
            0.0085,
            0.022,
            segments=8,
            axis="X",
            mat=mat_rim,
            col=col,
        )
        lug.parent = parent

    return parent


def _make_caliper(name, wx, wy, wz, wheel_r, wheel_w, is_front, col, mat_caliper):
    """Stationary painted brake caliper (parented to car root so it does not spin with wheel)."""
    side = 1 if wx > 0 else -1
    r_in = wheel_r * 0.67
    ang = math.radians(156.0 if is_front else 24.0)
    r_cal = r_in * 0.72
    cx = wx + side * (wheel_w * 0.06)
    cy = wy + math.cos(ang) * r_cal
    cz = wz + math.sin(ang) * r_cal
    return _add_local_box(
        name,
        (cx, cy, cz),
        (0.058, 0.056, 0.125),
        rot=(ang - math.pi * 0.5, 0.0, 0.0),
        mat=mat_caliper,
        col=col,
        bevel=0.010,
    )


def _car_section_ring_v3(
    half_w,
    z_bot,
    z_belt,
    y_pos,
    crown=0.04,
    tumblehome=0.08,
    arch_z=0.0,
    w_inner=0.58,
    fender_haunch=0.0,
):
    """18-point automotive cross-section with muscular fender haunches, sculpted hood ridges & wheel arches."""
    w_well = min(w_inner, half_w * 0.64)
    in_arch = arch_z > (z_bot + 0.015)

    if in_arch:
        z_lip = min(arch_z, z_belt - 0.115)
        w_lip = half_w + 0.014
        z_well_top = max(z_bot + 0.018, z_lip - 0.018)
    else:
        z_lip = z_bot + 0.052
        w_lip = half_w * 0.95
        z_well_top = z_bot + 0.012

    z_mid = max(z_lip + 0.042, z_bot + (z_belt - z_bot) * 0.46)
    z_sh = max(z_mid + 0.042, z_belt - 0.095)
    w_mid = half_w * 0.985
    w_sh = half_w * 1.010
    w_top = half_w * (1.0 - tumblehome)

    # Sculpted GT front fender humps + subtle twin power-dome ridges across the hood
    z_fender = z_belt + crown * 0.58 + fender_haunch
    z_ridge = z_belt + crown * 0.96 + fender_haunch * 0.25
    z_center = z_belt + crown * (0.86 if fender_haunch > 0.005 else 1.0)

    return [
        (-w_well, y_pos, z_bot),
        (-w_well, y_pos, z_well_top),
        (-w_lip, y_pos, z_lip),
        (-w_mid, y_pos, z_mid),
        (-w_sh, y_pos, z_sh),
        (-w_top, y_pos, z_belt),
        (-w_top * 0.68, y_pos, z_fender),
        (-w_top * 0.30, y_pos, z_ridge),
        (0.0, y_pos, z_center),
        (w_top * 0.30, y_pos, z_ridge),
        (w_top * 0.68, y_pos, z_fender),
        (w_top, y_pos, z_belt),
        (w_sh, y_pos, z_sh),
        (w_mid, y_pos, z_mid),
        (w_lip, y_pos, z_lip),
        (w_well, y_pos, z_well_top),
        (w_well, y_pos, z_bot),
        (0.0, y_pos, z_bot - 0.010),
    ]


def _interp_station(stations, y):
    if y <= stations[0][0]:
        return stations[0][1:]
    if y >= stations[-1][0]:
        return stations[-1][1:]
    for i in range(len(stations) - 1):
        y0 = stations[i][0]
        y1 = stations[i + 1][0]
        if y0 <= y <= y1:
            t = (y - y0) / max(1e-6, y1 - y0)
            return tuple(stations[i][k] * (1.0 - t) + stations[i + 1][k] * t for k in range(1, len(stations[i])))
    return stations[-1][1:]


def _cabin_section_ring(half_w, z_base, z_roof, y_pos, roof_taper=0.72, crown=0.04):
    w_base = half_w
    w_roof = half_w * roof_taper
    return [
        (-w_base, y_pos, z_base),
        (-w_base * 0.95, y_pos, z_base + (z_roof - z_base) * 0.52),
        (-w_roof, y_pos, z_roof),
        (-w_roof * 0.48, y_pos, z_roof + crown * 0.78),
        (0.0, y_pos, z_roof + crown),
        (w_roof * 0.48, y_pos, z_roof + crown * 0.78),
        (w_roof, y_pos, z_roof),
        (w_base * 0.95, y_pos, z_base + (z_roof - z_base) * 0.52),
        (w_base, y_pos, z_base),
        (0.0, y_pos, z_base - 0.02),
    ]


def _build_curved_roof_sheet(name, roof_stations, thickness, z_offset, width_scale, mat, col):
    """Create a flush curved roof sheet conforming smoothly to the cabin crown."""
    mesh = bpy.data.meshes.new(name + "_Mesh")
    bm = bmesh.new()
    top_grid = []
    bot_grid = []
    nx = 11
    for (y_c, w_r, z_r, cr) in roof_stations:
        row_t = []
        row_b = []
        for ix in range(nx):
            tx = (ix / (nx - 1)) * 2.0 - 1.0
            x = tx * w_r * width_scale
            tx_full = tx * width_scale
            arch = cr * (1.0 - tx_full * tx_full)
            zt = z_r + arch + z_offset + thickness
            zb = z_r + arch + z_offset - 0.008
            row_t.append(bm.verts.new((x, y_c, zt)))
            row_b.append(bm.verts.new((x, y_c, zb)))
        top_grid.append(row_t)
        bot_grid.append(row_b)

    ny = len(roof_stations)
    for iy in range(ny - 1):
        for ix in range(nx - 1):
            bm.faces.new((top_grid[iy][ix], top_grid[iy][ix + 1], top_grid[iy + 1][ix + 1], top_grid[iy + 1][ix]))
            bm.faces.new((bot_grid[iy][ix], bot_grid[iy + 1][ix], bot_grid[iy + 1][ix + 1], bot_grid[iy][ix + 1]))
    for iy in range(ny - 1):
        bm.faces.new((bot_grid[iy][0], top_grid[iy][0], top_grid[iy + 1][0], bot_grid[iy + 1][0]))
        bm.faces.new((top_grid[iy][-1], bot_grid[iy][-1], bot_grid[iy + 1][-1], top_grid[iy + 1][-1]))
    for ix in range(nx - 1):
        bm.faces.new((bot_grid[0][ix], bot_grid[0][ix + 1], top_grid[0][ix + 1], top_grid[0][ix]))
        bm.faces.new((top_grid[-1][ix], top_grid[-1][ix + 1], bot_grid[-1][ix + 1], bot_grid[-1][ix]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(mat)
    shade_smooth(obj)
    col.objects.link(obj)
    return obj


def _make_trapezoid_mirror_shell(name, w_top, w_bot, height, depth, center, mat, col):
    """Extrude a sleek rounded-trapezoid housing matching the frameless mirror glass silhouette."""
    mesh = bpy.data.meshes.new(name + "_Mesh")
    bm = bmesh.new()
    ht = w_top * 0.5
    hb = w_bot * 0.5
    hh = height * 0.5
    c = 0.010
    pts = [
        (-hb + c, -hh),
        (hb - c, -hh),
        (hb, -hh + c),
        (ht, hh - c),
        (ht - c, hh),
        (-ht + c, hh),
        (-ht, hh - c),
        (-hb, -hh + c),
    ]
    front_v = [bm.verts.new((px, 0.0, pz)) for (px, pz) in pts]
    back_v = [bm.verts.new((px * 0.94, depth, pz * 0.92)) for (px, pz) in pts]
    n = len(pts)
    for i in range(n):
        inext = (i + 1) % n
        bm.faces.new((front_v[i], front_v[inext], back_v[inext], back_v[i]))
    bm.faces.new(front_v)
    bm.faces.new(list(reversed(back_v)))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    obj.location = Vector(center)
    obj.data.materials.append(mat)
    shade_smooth(obj)
    col.objects.link(obj)
    return obj


def _make_trapezoid_plane_uv(name, w_top, w_bot, height, center, mat, col, flip_u=True):
    """Create a sleek rounded-trapezoid planar mirror glass facing -Y with exact [0..1] UVs."""
    mesh = bpy.data.meshes.new(name + "_Mesh")
    bm = bmesh.new()
    ht = w_top * 0.5
    hb = w_bot * 0.5
    hh = height * 0.5

    # 8-point chamfered luxury frameless mirror silhouette in XZ plane
    c = 0.008
    pts = [
        (-hb + c, -hh),
        (hb - c, -hh),
        (hb, -hh + c),
        (ht, hh - c),
        (ht - c, hh),
        (-ht + c, hh),
        (-ht, hh - c),
        (-hb, -hh + c),
    ]
    verts = [bm.verts.new((px, 0.0, pz)) for (px, pz) in pts]
    face = bm.faces.new(verts)
    uv_layer = bm.loops.layers.uv.new("UVMap")
    max_half = max(ht, hb)
    for loop in face.loops:
        co = loop.vert.co
        u = (co.x + max_half) / (2.0 * max_half)
        if flip_u:
            u = 1.0 - u
        v = (co.z + hh) / (2.0 * hh)
        loop[uv_layer].uv = (u, v)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    obj.location = Vector(center)
    obj.data.materials.append(mat)
    col.objects.link(obj)
    return obj


def build_car(
    name,
    col,
    paint_color,
    length=4.74,
    width=1.92,
    height=1.42,
    is_suv=False,
    is_coupe=False,
    is_ev=False,
    lightbar=False,
    headlights=False,
    plate_tex="plate_blue.png",
    rim_color=(0.82, 0.84, 0.88, 1.0),
    caliper_color=None,
    metallic=0.84,
    roughness=0.15,
):
    """Build a sculpted modern GT/luxury vehicle facing +Y, grounded at Z = 0, centered at Y = 0."""
    root = bpy.data.objects.new(name, None)
    col.objects.link(root)

    # Materials
    mat_paint = make_pbr_mat(
        f"{name}_Paint",
        base_color=paint_color,
        metallic=metallic,
        roughness=roughness,
        coat=1.0,
        coat_roughness=0.03,
    )
    mat_glass = make_pbr_mat(
        f"{name}_Glass",
        base_color=(0.015, 0.025, 0.040, 1.0),
        metallic=0.18,
        roughness=0.04,
        coat=1.0,
        coat_roughness=0.02,
        ior=1.52,
    )
    mat_trim = make_pbr_mat(f"{name}_Trim", base_color=(0.024, 0.027, 0.033, 1.0), metallic=0.14, roughness=0.55)
    mat_trim_gloss = make_pbr_mat(
        f"{name}_TrimGloss",
        base_color=(0.012, 0.015, 0.020, 1.0),
        metallic=0.28,
        roughness=0.12,
        coat=0.95,
        coat_roughness=0.03,
    )
    mat_grille = make_pbr_mat(f"{name}_Grille", base_color=(0.014, 0.016, 0.020, 1.0), metallic=0.38, roughness=0.38)
    mat_chrome = make_pbr_mat(f"{name}_Chrome", base_color=(0.88, 0.90, 0.94, 1.0), metallic=0.96, roughness=0.10)
    mat_tire = make_pbr_mat(f"{name}_Tire", base_color=(0.025, 0.026, 0.030, 1.0), metallic=0.0, roughness=0.80)
    mat_rim = make_pbr_mat(f"{name}_Rim", base_color=rim_color, metallic=0.94, roughness=0.16)
    mat_rim_dark = make_pbr_mat(f"{name}_RimDark", base_color=(0.038, 0.040, 0.046, 1.0), metallic=0.55, roughness=0.45)
    mat_brake = make_pbr_mat(f"{name}_Brake", base_color=(0.40, 0.41, 0.44, 1.0), metallic=0.88, roughness=0.28)

    if caliper_color is None:
        caliper_color = (0.82, 0.05, 0.04, 1.0) if is_coupe else (0.34, 0.36, 0.40, 1.0)
    mat_caliper = make_pbr_mat(f"{name}_Caliper", base_color=caliper_color, metallic=0.65, roughness=0.24, coat=0.6)

    mat_tail = make_pbr_mat(
        f"{name}_TailLight",
        base_color=(0.78, 0.0, 0.0, 1.0),
        metallic=0.0,
        roughness=0.10,
        emission=(1.0, 0.0, 0.0, 1.0),
        emission_strength=5.6,
    )
    mat_reflector = make_pbr_mat(
        f"{name}_RearReflector",
        base_color=(0.68, 0.02, 0.015, 1.0),
        metallic=0.1,
        roughness=0.18,
        emission=(0.75, 0.02, 0.01, 1.0),
        emission_strength=0.65,
    )
    mat_reverse = make_pbr_mat(
        f"{name}_ReverseLight",
        base_color=(0.88, 0.92, 0.96, 1.0),
        metallic=0.15,
        roughness=0.12,
        emission=(0.90, 0.94, 1.0, 1.0),
        emission_strength=0.35,
    )
    mat_amber = make_pbr_mat(
        f"{name}_TurnAmber",
        base_color=(0.95, 0.46, 0.04, 1.0),
        metallic=0.0,
        roughness=0.14,
        emission=(1.0, 0.48, 0.04, 1.0),
        emission_strength=1.4,
    )
    mat_head = make_pbr_mat(
        f"{name}_HeadLight",
        base_color=(0.96, 0.98, 1.0, 1.0),
        metallic=0.0,
        roughness=0.08,
        emission=(0.95, 0.97, 1.0, 1.0),
        emission_strength=9.5 if headlights else 2.2,
    )
    mat_drl = make_pbr_mat(
        f"{name}_DRL",
        base_color=(0.96, 0.99, 1.0, 1.0),
        metallic=0.0,
        roughness=0.08,
        emission=(0.92, 0.97, 1.0, 1.0),
        emission_strength=7.5 if headlights else 3.0,
    )

    hw = width * 0.5
    hl = length * 0.5
    z_ground = 0.23 if is_suv else 0.175
    belt = height * (0.61 if is_suv else 0.635)

    wheel_r = 0.37 if is_suv else 0.34
    wheel_w = 0.255 if is_suv else 0.245
    wheel_x = hw - 0.024 - wheel_w * 0.5
    wheel_y = hl * 0.605
    r_arch = wheel_r + (0.060 if is_suv else 0.050)
    w_inner = wheel_x - wheel_w * 0.5 - 0.045

    # 1. Sculpted Aerodynamic GT / Luxury Body Profile with Shark-Nose Hood & Recessed Wheel Arches
    # Station tuple: (y, half_w, z_bot, z_belt, crown, tumblehome, fender_haunch)
    if is_suv:
        key_stations = [
            (-hl, hw * 0.87, z_ground + 0.14, belt + 0.07, 0.025, 0.11, 0.0),
            (-hl + 0.14, hw * 0.96, z_ground + 0.04, belt + 0.085, 0.032, 0.08, 0.0),
            (-wheel_y, hw * 1.015, z_ground, belt + 0.055, 0.035, 0.07, 0.0),
            (0.0, hw * 0.99, z_ground, belt + 0.025, 0.030, 0.07, 0.0),
            (wheel_y, hw * 1.015, z_ground + 0.005, belt + 0.015, 0.044, 0.08, 0.022),
            (hl - 0.36, hw * 0.94, z_ground + 0.015, belt - 0.065, 0.044, 0.10, 0.024),
            (hl - 0.12, hw * 0.85, z_ground + 0.030, belt - 0.135, 0.030, 0.13, 0.014),
            (hl, hw * 0.72, z_ground + 0.065, belt - 0.195, 0.018, 0.15, 0.004),
        ]
    else:
        duck = 0.068 if is_coupe else 0.032
        flared = 1.038 if is_coupe else 1.012
        nose_drop = 0.305 if is_coupe else 0.275
        haunch_h = 0.036 if is_coupe else 0.024
        key_stations = [
            (-hl, hw * 0.85, z_ground + 0.11, belt + duck, 0.022, 0.12, 0.0),
            (-hl + 0.14, hw * 0.96, z_ground + 0.03, belt + duck + 0.015, 0.030, 0.08, 0.0),
            (-wheel_y, hw * flared, z_ground, belt + 0.032, 0.036, 0.07, 0.008),
            (0.0, hw * 0.980, z_ground, belt - 0.008, 0.028, 0.075, 0.0),
            (hl * 0.34, hw * 0.995, z_ground, belt - 0.012, 0.036, 0.082, haunch_h * 0.65),
            (wheel_y, hw * flared, z_ground + 0.002, belt - 0.035, 0.044, 0.088, haunch_h),
            (hl - 0.42, hw * 0.92, z_ground + 0.006, belt - 0.125, 0.042, 0.115, haunch_h * 0.82),
            (hl - 0.18, hw * 0.82, z_ground + 0.014, belt - 0.215, 0.030, 0.145, haunch_h * 0.42),
            (hl - 0.05, hw * 0.72, z_ground + 0.024, belt - nose_drop + 0.03, 0.020, 0.165, 0.008),
            (hl, hw * 0.60, z_ground + 0.042, belt - nose_drop, 0.012, 0.18, 0.0),
        ]

    ys = [s[0] for s in key_stations]
    ys.extend([-hl + 0.34, -hl * 0.25, hl * 0.18])
    for wy in (-wheel_y, wheel_y):
        for f in (-1.03, -0.96, -0.76, -0.42, 0.0, 0.42, 0.76, 0.96, 1.03):
            y_cand = wy + f * r_arch
            if -hl + 0.06 < y_cand < hl - 0.06:
                ys.append(y_cand)
    ys = sorted(ys)
    clean_ys = [ys[0]]
    for y in ys[1:]:
        if y - clean_ys[-1] > 0.02:
            clean_ys.append(y)
    if abs(clean_ys[-1] - hl) > 0.005:
        clean_ys.append(hl)

    body_rings = []
    for y in clean_ys:
        w_s, zb, z_b, cr, th, fh = _interp_station(key_stations, y)
        arch_z = 0.0
        for wy in (-wheel_y, wheel_y):
            dy = abs(y - wy)
            if dy < r_arch:
                arch_z = max(arch_z, wheel_r + math.sqrt(max(0.0, r_arch * r_arch - dy * dy)))
        body_rings.append(
            _car_section_ring_v3(
                w_s,
                zb,
                z_b,
                y,
                crown=cr,
                tumblehome=th,
                arch_z=arch_z,
                w_inner=w_inner,
                fender_haunch=fh,
            )
        )

    body = create_loft_mesh(f"{name}_Body", body_rings, close_caps=True, material=mat_paint, collection=col, smooth=True)
    body.parent = root

    # 2. Recessed Dark Wheel-Well Liners + Sculpted Fender Arch Lip Trim
    arch_mat = mat_trim if is_suv else mat_trim_gloss
    arch_thick = 0.048 if is_suv else 0.020
    for idx, (wx, wy) in enumerate([(-wheel_x, -wheel_y), (wheel_x, -wheel_y), (-wheel_x, wheel_y), (wheel_x, wheel_y)]):
        side = 1 if wx > 0 else -1
        liner = _make_wheel_well_liner(
            f"{name}_WheelLiner_{idx}",
            wx,
            wy,
            wheel_r,
            r_arch - 0.006,
            wheel_w * 1.15,
            side,
            mat_trim,
            col,
        )
        liner.parent = root

        lip = _make_wheel_arch_trim(
            f"{name}_ArchTrim_{idx}",
            side * (hw - 0.010),
            wy,
            wheel_r,
            r_arch - 0.004,
            0.055 if is_suv else 0.036,
            arch_thick,
            side,
            arch_mat,
            col,
        )
        lip.parent = root

    # 3. Multi-Part Greenhouse: Glass Shell + Flush Painted Roof + Curved Panoramic Inset + Smooth Pillars
    if is_suv:
        y_c0, y_c1, y_c2, y_c3 = -hl + 0.24, -hl * 0.56, hl * 0.06, hl * 0.44
        cab_stations = [
            (y_c0, hw * 0.80, belt + 0.04, height - 0.05, 0.78, 0.025),
            (y_c1, hw * 0.84, belt + 0.02, height, 0.76, 0.038),
            (y_c2, hw * 0.83, belt, height, 0.76, 0.038),
            (y_c3, hw * 0.80, belt - 0.02, belt + 0.035, 0.82, 0.015),
        ]
        roof_stations = [
            (y_c0 + 0.06, hw * 0.80 * 0.78, height - 0.046, 0.025),
            (y_c1, hw * 0.84 * 0.76, height, 0.038),
            (y_c2, hw * 0.83 * 0.76, height, 0.038),
            (y_c2 + 0.18, hw * 0.82 * 0.755, height - 0.036, 0.032),
        ]
    else:
        y_c0 = -hl + (0.34 if is_coupe else 0.40)
        y_c1 = -hl * (0.48 if is_coupe else 0.42)
        y_c2 = -hl * 0.04
        y_c3 = hl * 0.40  # Slightly longer GT hood!
        cab_stations = [
            (y_c0, hw * 0.78, belt - 0.01, belt + 0.045, 0.80, 0.018),
            (y_c1, hw * 0.83, belt - 0.01, height - 0.035, 0.74, 0.038),
            (y_c2, hw * 0.83, belt - 0.02, height, 0.73, 0.045),
            (y_c3, hw * 0.79, belt - 0.03, belt + 0.028, 0.81, 0.015),
        ]
        roof_stations = [
            (y_c1 - 0.14, hw * 0.82 * 0.74, height - 0.072, 0.033),
            (y_c1, hw * 0.83 * 0.74, height - 0.035, 0.038),
            (y_c2, hw * 0.83 * 0.73, height, 0.045),
            (y_c2 + 0.18, hw * 0.82 * 0.73, height - 0.042, 0.036),
        ]

    cab_rings = [
        _cabin_section_ring(w_c, zb, zr, y_c, roof_taper=rt, crown=cr)
        for (y_c, w_c, zb, zr, rt, cr) in cab_stations
    ]
    cabin = create_loft_mesh(f"{name}_Cabin", cab_rings, close_caps=True, material=mat_glass, collection=col, smooth=True)
    cabin.parent = root

    roof_panel = _build_curved_roof_sheet(f"{name}_RoofPanel", roof_stations, 0.014, 0.002, 1.0, mat_paint, col)
    roof_panel.parent = root

    if is_coupe or is_ev:
        pano_stations = roof_stations[1:3]
        pano = _build_curved_roof_sheet(f"{name}_PanoramicGlass", pano_stations, 0.008, 0.011, 0.74, mat_glass, col)
        pano.parent = root

    # Exterior cowl lip + tucked windshield wipers
    cowl_ext = _add_local_box(
        f"{name}_ExtCowl",
        (0.0, y_c3 + 0.03, belt + 0.002),
        (hw * 1.48, 0.10, 0.024),
        mat=mat_trim,
        col=col,
        bevel=0.005,
    )
    cowl_ext.parent = root
    for w_i, (wx, wy, ang) in enumerate([(-0.28, y_c3 + 0.02, 0.06), (0.24, y_c3 + 0.03, 0.08)]):
        ew = _add_local_box(
            f"{name}_ExtWiper_{w_i}",
            (wx, wy, belt + 0.020),
            (0.52, 0.014, 0.012),
            rot=(0.0, 0.0, ang),
            mat=mat_trim,
            col=col,
            bevel=0.002,
        )
        ew.parent = root

    # Seamless A/B/C Pillars & Chrome Window Beltline Molding
    for side in (-1, 1):
        p_a0 = (side * hw * 0.78, y_c3 - 0.02, belt + 0.004)
        p_a1 = (side * roof_stations[-1][1], roof_stations[-1][0], roof_stations[-1][2] + 0.006)
        ap = _add_oriented_bar(f"{name}_APillar_{side}", p_a0, p_a1, 0.056, 0.048, mat_paint, col, bevel=0.014)
        if ap:
            ap.parent = root

        p_r0 = (side * roof_stations[0][1], roof_stations[0][0], roof_stations[0][2] + 0.006)
        rail = _add_oriented_bar(f"{name}_RoofRail_{side}", p_r0, p_a1, 0.062, 0.044, mat_paint, col, bevel=0.014)
        if rail:
            rail.parent = root

        p_c0 = (side * hw * 0.775, y_c0 + 0.06, belt + 0.012)
        cp = _add_oriented_bar(
            f"{name}_CPillar_{side}",
            p_c0,
            p_r0,
            0.086 if is_suv else 0.074,
            0.064,
            mat_paint,
            col,
            bevel=0.014,
        )
        if cp:
            cp.parent = root

        y_b = (y_c1 + y_c2) * 0.5 + 0.02
        p_b0 = (side * hw * 0.804, y_b, belt)
        p_b1 = (side * hw * 0.600, y_b, height - 0.020)
        bp = _add_oriented_bar(f"{name}_BPillar_{side}", p_b0, p_b1, 0.020, 0.074, mat_trim_gloss, col, bevel=0.004)
        if bp:
            bp.parent = root

        trim_len = (y_c3 - 0.08) - (y_c0 + 0.14)
        trim_y = ((y_c3 - 0.08) + (y_c0 + 0.14)) * 0.5
        dlo = _add_local_box(
            f"{name}_WindowBeltTrim_{side}",
            (side * hw * 0.832, trim_y, belt + 0.016),
            (0.018, trim_len, 0.020),
            mat=mat_trim_gloss if is_coupe else mat_chrome,
            col=col,
            bevel=0.004,
        )
        dlo.parent = root

        if is_suv:
            s_rail = _add_local_box(
                f"{name}_SuvRoofRail_{side}",
                (side * hw * 0.54, (y_c0 + y_c2) * 0.5 + 0.10, height + 0.046),
                (0.042, abs(y_c2 - y_c0) * 0.90, 0.034),
                mat=mat_chrome,
                col=col,
                bevel=0.008,
            )
            s_rail.parent = root

    fin = _add_local_box(
        f"{name}_SharkFin",
        (0.0, y_c1 + 0.08, height + (0.042 if is_suv else 0.026)),
        (0.022, 0.14, 0.054),
        rot=(math.radians(-18.0), 0.0, 0.0),
        mat=mat_trim_gloss if (is_coupe or is_ev) else mat_paint,
        col=col,
        bevel=0.007,
    )
    fin.parent = root

    # 4. Underbody, Side Skirts, Fender Aero Vents, Door Handles & Wing Mirrors
    underbody = _add_local_box(
        f"{name}_Underbody",
        (0.0, 0.0, z_ground + 0.01),
        (w_inner * 1.92, length * 0.88, 0.065),
        mat=mat_trim,
        col=col,
    )
    underbody.parent = root

    skirt_len = (wheel_y - r_arch - 0.02) * 2.0
    for side in (-1, 1):
        skirt = _add_local_box(
            f"{name}_SideSkirt_{side}",
            (side * (hw * 0.95), 0.0, z_ground + 0.042),
            (0.088, skirt_len, 0.082),
            mat=mat_trim_gloss if is_coupe else mat_trim,
            col=col,
            bevel=0.015,
        )
        skirt.parent = root

        # Subtle angled dark-chrome fender aero vent gill behind front wheel arch
        if is_coupe or (not is_suv and not is_ev):
            gill = _add_local_box(
                f"{name}_FenderVent_{side}",
                (side * (hw * 0.986), wheel_y - r_arch - 0.16, belt - 0.25),
                (0.014, 0.14, 0.11),
                rot=(math.radians(-16.0), 0.0, side * 0.04),
                mat=mat_trim_gloss,
                col=col,
                bevel=0.004,
            )
            gill.parent = root
            gill_fin = _add_local_box(
                f"{name}_FenderVentBlade_{side}",
                (side * (hw * 0.996), wheel_y - r_arch - 0.16, belt - 0.25),
                (0.010, 0.15, 0.012),
                mat=mat_rim,
                col=col,
                bevel=0.002,
            )
            gill_fin.parent = root

        handle_ys = [-0.16] if is_coupe else [0.08, -0.78]
        for h_idx, hy in enumerate(handle_ys):
            h_rec = _add_local_box(
                f"{name}_HandlePocket_{side}_{h_idx}",
                (side * (hw * 0.978), hy, belt - 0.12),
                (0.016, 0.155, 0.036),
                mat=mat_trim,
                col=col,
                bevel=0.004,
            )
            h_rec.parent = root
            handle = _add_local_box(
                f"{name}_DoorHandle_{side}_{h_idx}",
                (side * (hw * 0.992), hy, belt - 0.12),
                (0.018, 0.142, 0.022),
                mat=mat_chrome if not is_coupe else mat_paint,
                col=col,
                bevel=0.006,
            )
            handle.parent = root

        # Sculpted Wing Mirror
        m_y = hl * 0.22
        m_z = belt + 0.028
        m_rot = (0.0, 0.0, side * -0.14)
        stalk = _add_oriented_bar(
            f"{name}_MirrorStalk_{side}",
            (side * hw * 0.87, m_y + 0.02, belt - 0.03),
            (side * hw * 1.02, m_y, m_z),
            0.030,
            0.034,
            mat_trim_gloss,
            col,
            bevel=0.006,
        )
        if stalk:
            stalk.parent = root

        m_cap = _add_local_box(
            f"{name}_MirrorCap_{side}",
            (side * (hw * 1.07), m_y, m_z + 0.012),
            (0.180, 0.112, 0.064),
            rot=m_rot,
            mat=mat_paint,
            col=col,
            bevel=0.018,
        )
        m_cap.parent = root
        m_base = _add_local_box(
            f"{name}_MirrorLower_{side}",
            (side * (hw * 1.07), m_y, m_z - 0.022),
            (0.170, 0.102, 0.024),
            rot=m_rot,
            mat=mat_trim_gloss,
            col=col,
            bevel=0.007,
        )
        m_base.parent = root
        m_sig = _add_local_box(
            f"{name}_MirrorSignal_{side}",
            (side * (hw * 1.08), m_y + 0.052, m_z),
            (0.105, 0.012, 0.011),
            rot=m_rot,
            mat=mat_amber,
            col=col,
        )
        m_sig.parent = root
        m_glass = _add_local_box(
            f"{name}_MirrorFace_{side}",
            (side * (hw * 1.07), m_y - 0.054, m_z),
            (0.150, 0.008, 0.054),
            rot=m_rot,
            mat=mat_glass,
            col=col,
        )
        m_glass.parent = root

    # 5. Rear Fascia: Spoilers, Smoked LED Taillights, Diffusers, Hollow Exhausts & Rear Plate
    z_tail = belt + (0.015 if is_suv else -0.022)

    if is_suv:
        spoil = _add_local_box(
            f"{name}_RoofSpoiler",
            (0.0, -hl + 0.20, height - 0.042),
            (width * 0.64, 0.22, 0.048),
            rot=(math.radians(-6.0), 0.0, 0.0),
            mat=mat_paint,
            col=col,
            bevel=0.012,
        )
        spoil.parent = root
        chmsl = _add_local_box(
            f"{name}_CHMSL",
            (0.0, -hl + 0.09, height - 0.046),
            (0.40, 0.024, 0.018),
            mat=mat_tail,
            col=col,
        )
        chmsl.parent = root
        r_wiper = _add_local_box(
            f"{name}_RearWiper",
            (0.10, -hl + 0.21, belt + 0.115),
            (0.32, 0.018, 0.015),
            mat=mat_trim,
            col=col,
            bevel=0.003,
        )
        r_wiper.parent = root
    else:
        if is_coupe:
            spoil = _add_local_box(
                f"{name}_DucktailSpoiler",
                (0.0, -hl + 0.11, belt + 0.092),
                (width * 0.72, 0.14, 0.032),
                rot=(math.radians(15.0), 0.0, 0.0),
                mat=mat_trim_gloss,
                col=col,
                bevel=0.009,
            )
            spoil.parent = root
        chmsl = _add_local_box(
            f"{name}_CHMSL",
            (0.0, y_c0 + 0.18, belt + 0.068),
            (0.38, 0.035, 0.018),
            mat=mat_tail,
            col=col,
        )
        chmsl.parent = root

    if lightbar:
        housing = _add_local_box(
            f"{name}_TailBezel",
            (0.0, -hl + 0.035, z_tail),
            (width * 0.84, 0.095, 0.092),
            mat=mat_trim_gloss,
            col=col,
            bevel=0.014,
        )
        housing.parent = root
        bar = _add_local_box(
            f"{name}_LightBar",
            (0.0, -hl - 0.006, z_tail + 0.008),
            (width * 0.80, 0.028, 0.028),
            mat=mat_tail,
            col=col,
            bevel=0.006,
        )
        bar.parent = root
        for side in (-1, 1):
            claw = _add_local_box(
                f"{name}_TailClaw_{side}",
                (side * hw * 0.78, -hl - 0.004, z_tail - 0.005),
                (0.064, 0.032, 0.070),
                mat=mat_tail,
                col=col,
                bevel=0.006,
            )
            claw.parent = root
            rev = _add_local_box(
                f"{name}_Reverse_{side}",
                (side * hw * 0.56, -hl - 0.006, z_tail - 0.025),
                (0.14, 0.022, 0.014),
                mat=mat_reverse,
                col=col,
            )
            rev.parent = root
    else:
        if not is_coupe:
            bridge = _add_local_box(
                f"{name}_TrunkGarnish",
                (0.0, -hl + 0.010, z_tail + 0.010),
                (width * 0.36, 0.038, 0.020 if not is_ev else 0.044),
                mat=mat_trim_gloss if is_ev else mat_chrome,
                col=col,
                bevel=0.005,
            )
            bridge.parent = root
        for side in (-1, 1):
            t_rot = (0.0, 0.0, side * -0.13)
            bezel = _add_local_box(
                f"{name}_TailBezel_{side}",
                (side * hw * 0.62, -hl + 0.042, z_tail),
                (0.46, 0.115, 0.090),
                rot=t_rot,
                mat=mat_trim_gloss,
                col=col,
                bevel=0.015,
            )
            bezel.parent = root
            tl_top = _add_local_box(
                f"{name}_TailTop_{side}",
                (side * hw * 0.62, -hl - 0.005, z_tail + 0.020),
                (0.42, 0.030, 0.024),
                rot=t_rot,
                mat=mat_tail,
                col=col,
                bevel=0.006,
            )
            tl_top.parent = root
            tl_bot = _add_local_box(
                f"{name}_TailBot_{side}",
                (side * hw * 0.64, -hl - 0.003, z_tail - 0.018),
                (0.32, 0.028, 0.020),
                rot=t_rot,
                mat=mat_tail,
                col=col,
                bevel=0.005,
            )
            tl_bot.parent = root
            tl_wing = _add_local_box(
                f"{name}_TailWing_{side}",
                (side * hw * 0.85, -hl + 0.145, z_tail + 0.006),
                (0.055, 0.24, 0.056),
                mat=mat_tail,
                col=col,
                bevel=0.010,
            )
            tl_wing.parent = root
            rev = _add_local_box(
                f"{name}_Reverse_{side}",
                (side * hw * 0.44, -hl - 0.005, z_tail - 0.018),
                (0.11, 0.024, 0.015),
                rot=t_rot,
                mat=mat_reverse,
                col=col,
            )
            rev.parent = root

    r_badge = _add_local_cyl(
        f"{name}_RearBadge",
        (0.0, -hl - 0.004, z_tail + (0.068 if lightbar else 0.058)),
        0.036,
        0.014,
        segments=20,
        axis="Y",
        mat=mat_chrome,
        col=col,
    )
    r_badge.parent = root

    diffuser = _add_local_box(
        f"{name}_Diffuser",
        (0.0, -hl + 0.12, z_ground + 0.085),
        (width * 0.78, 0.24, 0.165),
        mat=mat_trim_gloss if is_coupe else mat_trim,
        col=col,
        bevel=0.020,
    )
    diffuser.parent = root

    if is_coupe:
        for fx in (-0.24, -0.08, 0.08, 0.24):
            dfin = _add_local_box(
                f"{name}_DiffFin_{fx:+.2f}",
                (fx, -hl - 0.004, z_ground + 0.075),
                (0.020, 0.14, 0.125),
                mat=mat_trim_gloss,
                col=col,
                bevel=0.004,
            )
            dfin.parent = root
        for sx in (-0.58, -0.45, 0.45, 0.58):
            outer = _add_local_cyl(
                f"{name}_ExhaustOut_{sx:+.2f}",
                (sx, -hl - 0.008, z_ground + 0.075),
                0.044,
                0.15,
                segments=18,
                axis="Y",
                mat=mat_chrome,
                col=col,
            )
            outer.parent = root
            bore = _add_local_cyl(
                f"{name}_ExhaustBore_{sx:+.2f}",
                (sx, -hl - 0.032, z_ground + 0.075),
                0.035,
                0.11,
                segments=16,
                axis="Y",
                mat=mat_trim,
                col=col,
            )
            bore.parent = root
    elif is_suv:
        skid = _add_local_box(
            f"{name}_RearSkidPlate",
            (0.0, -hl - 0.004, z_ground + 0.075),
            (width * 0.52, 0.06, 0.095),
            mat=mat_rim,
            col=col,
            bevel=0.012,
        )
        skid.parent = root
        for sx in (-0.58, 0.58):
            tip = _add_local_box(
                f"{name}_SuvExhaust_{sx:+.2f}",
                (sx, -hl - 0.006, z_ground + 0.080),
                (0.145, 0.12, 0.068),
                mat=mat_chrome,
                col=col,
                bevel=0.012,
            )
            tip.parent = root
            bore = _add_local_box(
                f"{name}_SuvExhaustBore_{sx:+.2f}",
                (sx, -hl - 0.020, z_ground + 0.080),
                (0.115, 0.10, 0.045),
                mat=mat_trim,
                col=col,
            )
            bore.parent = root
    elif not is_ev:
        for sx in (-0.54, 0.54):
            outer = _add_local_cyl(
                f"{name}_ExhaustOut_{sx:+.2f}",
                (sx, -hl - 0.006, z_ground + 0.072),
                0.042,
                0.14,
                scale=(1.35, 1.0, 0.85),
                segments=16,
                axis="Y",
                mat=mat_chrome,
                col=col,
            )
            outer.parent = root
            bore = _add_local_cyl(
                f"{name}_ExhaustBore_{sx:+.2f}",
                (sx, -hl - 0.030, z_ground + 0.072),
                0.034,
                0.10,
                scale=(1.35, 1.0, 0.85),
                segments=14,
                axis="Y",
                mat=mat_trim,
                col=col,
            )
            bore.parent = root

    for side in (-1, 1):
        refl = _add_local_box(
            f"{name}_RearRefl_{side}",
            (side * hw * 0.68, -hl + 0.006, z_ground + 0.185),
            (0.18, 0.026, 0.022),
            rot=(0.0, 0.0, side * -0.10),
            mat=mat_reflector,
            col=col,
            bevel=0.004,
        )
        refl.parent = root

    plate_z = z_tail - (0.25 if is_suv else 0.21)
    plate_frame = _add_local_box(
        f"{name}_RearPlateFrame",
        (0.0, -hl + 0.002, plate_z),
        (0.47, 0.030, 0.165),
        mat=mat_trim_gloss,
        col=col,
        bevel=0.006,
    )
    plate_frame.parent = root

    plate_path = os.path.join(TEX_DIR, plate_tex)
    mat_plate = make_image_mat(f"{name}_PlateMat", plate_path, roughness=0.30) if os.path.exists(plate_path) else None
    if mat_plate:
        plate = make_uv_plane(
            f"{name}_Plate",
            0.44,
            0.14,
            (0.0, -hl - 0.015, plate_z),
            rotation_euler=(0.0, 0.0, 0.0),
            mat=mat_plate,
            col=col,
        )
        plate.parent = root

    # =========================================================================
    # 6. COMPLETELY REDESIGNED FRONT FASCIA (Aggressive GT / Luxury / EV / SUV)
    # =========================================================================
    # Compute exact nose height & hood slope at the headlight/grille plane
    nose_z_top = belt - (0.195 if is_suv else (0.305 if is_coupe else 0.275))
    z_head = nose_z_top + (0.045 if is_suv else 0.055)
    head_y = hl - (0.19 if is_suv else 0.22)

    # 6A. Sculpted Front Grille & Bumper Air Dam
    if is_suv:
        # Bold wide architectural luxury grille with satin-chrome surround + 5 bars + upper LED lightbar
        g_w = width * 0.56
        g_h = 0.29
        g_z = z_ground + 0.30
        g_frame = _add_local_box(
            f"{name}_GrilleFrame",
            (0.0, hl - 0.025, g_z),
            (g_w + 0.06, 0.10, g_h + 0.05),
            mat=mat_chrome,
            col=col,
            bevel=0.016,
        )
        g_frame.parent = root
        g_core = _add_local_box(
            f"{name}_FrontGrille",
            (0.0, hl - 0.015, g_z),
            (g_w, 0.10, g_h),
            mat=mat_grille,
            col=col,
            bevel=0.012,
        )
        g_core.parent = root
        for s_i in range(5):
            sz = (g_z - g_h * 0.38) + (g_h * 0.76) * (s_i / 4.0)
            slat = _add_local_box(
                f"{name}_GrilleSlat_{s_i}",
                (0.0, hl + 0.032, sz),
                (g_w * 0.94, 0.018, 0.016),
                mat=mat_chrome,
                col=col,
                bevel=0.004,
            )
            slat.parent = root
        # Full-width upper front DRL lightbar across the SUV brow
        f_bar = _add_local_box(
            f"{name}_FrontLightBar",
            (0.0, hl - 0.015, z_head + 0.020),
            (width * 0.62, 0.028, 0.016),
            mat=mat_drl,
            col=col,
            bevel=0.004,
        )
        f_bar.parent = root
        # Rugged satin-silver lower skid plate
        skid_f = _add_local_box(
            f"{name}_FrontSkidPlate",
            (0.0, hl - 0.05, z_ground + 0.075),
            (width * 0.58, 0.18, 0.105),
            mat=mat_rim,
            col=col,
            bevel=0.014,
        )
        skid_f.parent = root
    elif is_ev:
        # Clean closed aerodynamic EV nose (Taycan/SU7 inspired) + wide low active shutter air dam
        g_w = width * 0.54
        g_h = 0.155
        g_z = z_ground + 0.125
        g_frame = _add_local_box(
            f"{name}_GrilleFrame",
            (0.0, hl - 0.055, g_z),
            (g_w + 0.05, 0.12, g_h + 0.035),
            mat=mat_trim_gloss,
            col=col,
            bevel=0.015,
        )
        g_frame.parent = root
        g_core = _add_local_box(
            f"{name}_FrontGrille",
            (0.0, hl - 0.045, g_z),
            (g_w, 0.12, g_h),
            mat=mat_grille,
            col=col,
            bevel=0.010,
        )
        g_core.parent = root
        # Sleek twin horizontal active shutter fins
        for s_i, sz in enumerate((g_z - 0.03, g_z + 0.03)):
            slat = _add_local_box(
                f"{name}_EvShutter_{s_i}",
                (0.0, hl + 0.012, sz),
                (g_w * 0.92, 0.018, 0.012),
                mat=mat_trim_gloss,
                col=col,
                bevel=0.003,
            )
            slat.parent = root
        # Subtle brushed-aluminum lower aero lip accent
        lip = _add_local_box(
            f"{name}_FrontSplitter",
            (0.0, hl - 0.095, z_ground + 0.030),
            (width * 0.68, 0.16, 0.036),
            mat=mat_trim_gloss,
            col=col,
            bevel=0.010,
        )
        lip.parent = root
    else:
        # Aggressive sculpted GT Sports Grille (Coupe) or Luxury Diamond Grille (Executive Sedan)
        g_w = width * (0.56 if is_coupe else 0.52)
        g_h = 0.205 if is_coupe else 0.225
        g_z = z_ground + (0.170 if is_coupe else 0.215)
        frame_mat = mat_trim_gloss if is_coupe else mat_chrome

        g_frame = _add_local_box(
            f"{name}_GrilleFrame",
            (0.0, hl - 0.040, g_z),
            (g_w + 0.055, 0.12, g_h + 0.042),
            rot=(math.radians(8.0), 0.0, 0.0),
            mat=frame_mat,
            col=col,
            bevel=0.018,
        )
        g_frame.parent = root

        g_core = _add_local_box(
            f"{name}_FrontGrille",
            (0.0, hl - 0.028, g_z),
            (g_w, 0.12, g_h),
            rot=(math.radians(8.0), 0.0, 0.0),
            mat=mat_grille,
            col=col,
            bevel=0.012,
        )
        g_core.parent = root

        # Crisp recessed horizontal slats + subtle vertical mesh ribs
        n_slats = 4 if is_coupe else 3
        slat_mat = mat_trim_gloss if is_coupe else mat_chrome
        for s_i in range(n_slats):
            sz = (g_z - g_h * 0.36) + (g_h * 0.72) * (s_i / max(1, n_slats - 1))
            slat = _add_local_box(
                f"{name}_GrilleSlat_{s_i}",
                (0.0, hl + 0.026, sz),
                (g_w * 0.94, 0.020, 0.014),
                mat=slat_mat,
                col=col,
                bevel=0.003,
            )
            slat.parent = root

        # Vertical GT aero struts inside lower grille
        if is_coupe:
            for vx in (-0.28, 0.0, 0.28):
                vbar = _add_local_box(
                    f"{name}_GrilleStrut_{vx:+.2f}",
                    (vx, hl + 0.018, g_z),
                    (0.020, 0.032, g_h * 0.92),
                    rot=(math.radians(8.0), 0.0, 0.0),
                    mat=mat_trim_gloss,
                    col=col,
                    bevel=0.004,
                )
                vbar.parent = root

        # Flush integrated sculpted Carbon Front Chin Splitter + Neatly Tucked Side Endplates
        splitter = _add_local_box(
            f"{name}_FrontSplitter",
            (0.0, hl - 0.115, z_ground + 0.026),
            (width * 0.68, 0.20, 0.032),
            mat=mat_trim_gloss if is_coupe else mat_trim,
            col=col,
            bevel=0.010,
        )
        splitter.parent = root
        if is_coupe:
            for side in (-1, 1):
                winglet = _add_local_box(
                    f"{name}_SplitterWinglet_{side}",
                    (side * hw * 0.67, hl - 0.185, z_ground + 0.062),
                    (0.018, 0.13, 0.072),
                    rot=(0.0, side * math.radians(-8.0), side * math.radians(-20.0)),
                    mat=mat_trim_gloss,
                    col=col,
                    bevel=0.004,
                )
                winglet.parent = root

    # Front nose emblem badge tilted smoothly to hug the sloping nose brow
    f_badge = _add_local_cyl(
        f"{name}_FrontBadge",
        (0.0, hl - 0.10, nose_z_top + (0.078 if is_suv else 0.062)),
        0.036,
        0.012,
        rot=(math.radians(-62.0 if not is_suv else -30.0), 0.0, 0.0),
        segments=20,
        axis="Y",
        mat=mat_chrome,
        col=col,
    )
    f_badge.parent = root

    # Front License Plate mounted cleanly IN FRONT of grille slats (zero clipping!)
    if mat_plate:
        fp_z = z_ground + (0.215 if is_suv else 0.165)
        f_plate_frame = _add_local_box(
            f"{name}_FrontPlateFrame",
            (0.0, hl + 0.044, fp_z),
            (0.465, 0.018, 0.155),
            mat=mat_trim_gloss,
            col=col,
            bevel=0.004,
        )
        f_plate_frame.parent = root
        f_plate = make_uv_plane(
            f"{name}_FrontPlate",
            0.44,
            0.138,
            (0.0, hl + 0.055, fp_z),
            rotation_euler=(0.0, 0.0, math.pi),
            mat=mat_plate,
            col=col,
        )
        f_plate.parent = root

    # 6B. Flush Swept-Back Matrix-LED Headlights (elevation locked to exact body surface -> zero overhang!) + Corner Intakes
    for side in (-1, 1):
        h_yaw = side * math.radians(-24.0 if not is_suv else -18.0)
        h_pitch = math.radians(-14.0 if not is_suv else -6.0)
        h_rot = (h_pitch, 0.0, h_yaw)
        hx = side * hw * (0.59 if not is_suv else 0.64)
        hy = head_y + (0.025 if not is_suv else 0.025)
        # Sample exact local hood belt height at hy so headlight housing NEVER protrudes above fender!
        _ws, _zb, surf_belt, _cr, _th, _fh = _interp_station(key_stations, hy)
        hz = surf_belt - (0.032 if not is_suv else 0.040)

        hl_house = _add_local_box(
            f"{name}_HeadBezel_{side}",
            (hx, hy, hz),
            (0.38, 0.16, 0.068 if not is_suv else 0.088),
            rot=h_rot,
            mat=mat_trim_gloss,
            col=col,
            bevel=0.014,
        )
        hl_house.parent = root

        proj_offsets = (-0.09, -0.005, 0.075) if (is_coupe or not is_suv) else (-0.055, 0.055)
        for p_idx, x_off in enumerate(proj_offsets):
            px = hx + side * x_off
            py = hy + 0.064 - x_off * math.tan(abs(h_yaw)) * 0.85
            pz = hz + 0.003 - x_off * 0.025
            ring = _add_local_cyl(
                f"{name}_HeadRing_{side}_{p_idx}",
                (px, py - 0.005, pz),
                0.023,
                0.018,
                segments=16,
                axis="Y",
                mat=mat_chrome,
                col=col,
            )
            ring.parent = root
            proj = _add_local_cyl(
                f"{name}_HeadProj_{side}_{p_idx}",
                (px, py + 0.006, pz),
                0.017,
                0.020,
                segments=16,
                axis="Y",
                mat=mat_head,
                col=col,
            )
            proj.parent = root

        drl_bot = _add_local_box(
            f"{name}_DRL_Bot_{side}",
            (hx, hy + 0.070, hz - 0.020),
            (0.35, 0.020, 0.014),
            rot=h_rot,
            mat=mat_drl,
            col=col,
            bevel=0.003,
        )
        drl_bot.parent = root

        drl_top = _add_local_box(
            f"{name}_DRL_Top_{side}",
            (hx + side * 0.015, hy + 0.060, hz + 0.022),
            (0.30, 0.018, 0.011),
            rot=h_rot,
            mat=mat_drl,
            col=col,
            bevel=0.003,
        )
        drl_top.parent = root

        amber_c = _add_local_box(
            f"{name}_HeadAmber_{side}",
            (hx + side * 0.165, hy - 0.012, hz - 0.003),
            (0.022, 0.060, 0.024),
            rot=h_rot,
            mat=mat_amber,
            col=col,
            bevel=0.003,
        )
        amber_c.parent = root

        # Sculpted Corner Brake-Cooling Air Intakes tucked cleanly inside bumper contours
        duct_x = side * hw * 0.59
        duct_y = hl - 0.115
        duct_z = z_ground + (0.205 if is_suv else 0.165)
        d_rot = (0.0, 0.0, side * math.radians(-26.0))

        duct_cavity = _add_local_box(
            f"{name}_FrontDuct_{side}",
            (duct_x, duct_y, duct_z),
            (0.22, 0.10, 0.112),
            rot=d_rot,
            mat=mat_grille,
            col=col,
            bevel=0.012,
        )
        duct_cavity.parent = root

        blade_mat = mat_trim_gloss if (is_coupe or is_ev) else mat_chrome
        for b_i, dz in enumerate((-0.022, 0.022)):
            blade = _add_local_box(
                f"{name}_DuctBlade_{side}_{b_i}",
                (duct_x, duct_y + 0.038, duct_z + dz),
                (0.19, 0.020, 0.012),
                rot=d_rot,
                mat=blade_mat,
                col=col,
                bevel=0.003,
            )
            blade.parent = root

        v_fin = _add_local_box(
            f"{name}_AirCurtainFin_{side}",
            (duct_x + side * 0.088, duct_y + 0.004, duct_z),
            (0.016, 0.052, 0.106),
            rot=d_rot,
            mat=mat_trim_gloss,
            col=col,
            bevel=0.004,
        )
        v_fin.parent = root

    # 7. Four Detailed Spinning Wheels + Stationary Painted Brake Calipers
    wheel_coords = [
        (-wheel_x, -wheel_y, False),
        (wheel_x, -wheel_y, False),
        (-wheel_x, wheel_y, True),
        (wheel_x, wheel_y, True),
    ]
    for idx, (wx, wy, is_front) in enumerate(wheel_coords):
        w_obj = _make_wheel(f"{name}_Wheel_{idx}", wheel_r, wheel_w, col, mat_tire, mat_rim, mat_rim_dark, mat_brake)
        w_obj.location = (wx, wy, wheel_r)
        if wx < 0:
            w_obj.rotation_euler = (0.0, 0.0, math.pi)
        w_obj.parent = root

        cal = _make_caliper(f"{name}_Caliper_{idx}", wx, wy, wheel_r, wheel_r, wheel_w, is_front, col, mat_caliper)
        cal.parent = root

    return root


def build_ego_cockpit(col):
    """Build a luxury GT sports-coupe POV cockpit with sculpted muscular hood, rotating sport steering wheel, Alcantara dash & A-pillars, and live-UV frameless rearview mirror."""
    root = bpy.data.objects.new("EgoCockpit", None)
    col.objects.link(root)

    # Rich deep midnight obsidian-sapphire GT paint
    mat_hood = make_pbr_mat(
        "EgoHoodPaint",
        base_color=(0.010, 0.014, 0.022, 1.0),
        metallic=0.68,
        roughness=0.18,
        coat=1.0,
        coat_roughness=0.04,
    )
    mat_carbon = make_pbr_mat(
        "EgoCarbon",
        base_color=(0.020, 0.022, 0.026, 1.0),
        metallic=0.35,
        roughness=0.28,
        coat=0.85,
        coat_roughness=0.06,
    )
    mat_cowl = make_pbr_mat("EgoCowl", base_color=(0.014, 0.016, 0.020, 1.0), metallic=0.08, roughness=0.84)
    mat_alcantara = make_pbr_mat("EgoDashTrim", base_color=(0.018, 0.020, 0.025, 1.0), metallic=0.02, roughness=0.92)
    mat_leather = make_pbr_mat("EgoLeather", base_color=(0.026, 0.028, 0.034, 1.0), metallic=0.05, roughness=0.58)
    mat_red_stitch = make_pbr_mat("EgoRedAccent", base_color=(0.76, 0.05, 0.04, 1.0), metallic=0.15, roughness=0.38)
    mat_chrome = make_pbr_mat("EgoCrestSilver", base_color=(0.86, 0.89, 0.94, 1.0), metallic=0.96, roughness=0.12)
    mat_mirror_body = make_pbr_mat("EgoMirrorBody", base_color=(0.014, 0.016, 0.022, 1.0), metallic=0.22, roughness=0.42)
    mat_mirror_rim = make_pbr_mat("EgoMirrorRim", base_color=(0.35, 0.38, 0.44, 1.0), metallic=0.88, roughness=0.20)
    mat_mirror_glass = make_pbr_mat("EgoMirrorGlass", base_color=(0.05, 0.08, 0.11, 1.0), metallic=0.85, roughness=0.06)

    # 1. Sculpted Supercar GT Hood (pronounced muscular fender crowns + sharp twin V-ribs + center valley)
    mesh = bpy.data.meshes.new("EgoHood_Mesh")
    bm = bmesh.new()
    nx, ny = 72, 32
    grid = []
    for iy in range(ny):
        ty = iy / (ny - 1)
        y = 0.62 + ty * 1.84
        row = []
        for ix in range(nx):
            tx = (ix / (nx - 1)) * 2.0 - 1.0
            width_taper = 1.00 - 0.21 * (ty ** 1.35)
            x = tx * width_taper

            # Sleek aerodynamic drop from windshield cowl (0.88m) to low GT nose (0.64m)
            z = 0.882 - 0.242 * (ty ** 1.20)

            # Pronounced Porsche/Aston muscular fender haunches peaking cleanly at |tx| ~ 0.74
            fender = 0.082 * math.exp(-((abs(tx) - 0.74) ** 2) / 0.022) * (1.0 - 0.38 * ty)
            # Crisp V-converging twin GT power-dome ribs (|tx| ~ 0.44 -> 0.26)
            ridge_pos = 0.44 - 0.18 * ty
            ridge = 0.024 * math.exp(-((abs(tx) - ridge_pos) ** 2) / 0.0016) * (1.0 - 0.12 * ty)
            # Sculpted deep center aero trough & subtle center crease
            center_trough = -0.018 * math.exp(-(tx ** 2) / 0.042) * (1.0 - 0.25 * ty)
            # Subtle crisp panel shut-line groove between hood & front fenders (|tx| ~ 0.59)
            seam_pos = 0.59 - 0.05 * ty
            seam = -0.0065 * math.exp(-((abs(tx) - seam_pos) ** 2) / 0.00025)
            outer_drop = -0.09 * max(0.0, abs(tx) - 0.82) ** 1.4 * 5.0

            v = bm.verts.new((x, y, z + fender + ridge + center_trough + seam + outer_drop))
            row.append(v)
        grid.append(row)

    for iy in range(ny - 1):
        for ix in range(nx - 1):
            bm.faces.new((grid[iy][ix], grid[iy][ix + 1], grid[iy + 1][ix + 1], grid[iy + 1][ix]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    hood = bpy.data.objects.new("EgoHood", mesh)
    hood.data.materials.append(mat_hood)
    shade_smooth(hood)
    hood.parent = root
    col.objects.link(hood)

    # Subtle sculpted carbon center spine inlay & refined GT shield nose crest
    crest_base = _add_local_box(
        "EgoHoodCrestBase",
        (0.0, 2.08, 0.686),
        (0.056, 0.068, 0.007),
        rot=(-0.145, 0.0, 0.0),
        mat=mat_carbon,
        col=col,
        bevel=0.003,
    )
    crest_base.parent = root
    crest = _add_local_box(
        "EgoHoodCrest",
        (0.0, 2.08, 0.691),
        (0.044, 0.054, 0.008),
        rot=(-0.145, 0.0, 0.0),
        mat=mat_chrome,
        col=col,
        bevel=0.003,
    )
    crest.parent = root

    # 2. Cowl, Articulated Aero Wipers, Sculpted Alcantara Dashboard & Crimson Contrast Trim
    cowl = _add_local_box(
        "EgoCowlLip",
        (0.0, 0.60, 0.865),
        (1.80, 0.22, 0.042),
        rot=(-0.14, 0.0, 0.0),
        mat=mat_cowl,
        col=col,
        bevel=0.012,
    )
    cowl.parent = root

    for idx, (wx, wy, ang) in enumerate([(-0.34, 0.66, 0.055), (0.28, 0.67, 0.075)]):
        wiper = _add_local_box(
            f"EgoWiper_{idx}",
            (wx, wy, 0.884),
            (0.62, 0.016, 0.012),
            rot=(0.0, 0.0, ang),
            mat=mat_cowl,
            col=col,
            bevel=0.003,
        )
        wiper.parent = root

    # Sleek sculpted curved dashboard upper deck (sits cleanly low so road & W-HUD remain completely open)
    dash = _add_local_box(
        "EgoDashPad",
        (0.0, 0.44, 0.880),
        (1.76, 0.36, 0.072),
        rot=(-0.06, 0.0, 0.0),
        mat=mat_alcantara,
        col=col,
        bevel=0.022,
    )
    dash.parent = root

    # Driver-side sculpted instrument hood binnacle placed cleanly forward of rotating steering wheel (zero paddle clip!)
    binnacle = _add_local_box(
        "EgoDashBinnacle",
        (-0.26, 0.56, 0.935),
        (0.36, 0.24, 0.062),
        rot=(-0.08, 0.0, 0.0),
        mat=mat_alcantara,
        col=col,
        bevel=0.024,
    )
    binnacle.parent = root

    # Subtle satin-chrome + crimson accent strip along dashboard lip
    dash_accent = _add_local_box(
        "EgoDashTrimBar",
        (0.0, 0.34, 0.916),
        (1.56, 0.014, 0.008),
        mat=mat_chrome,
        col=col,
        bevel=0.002,
    )
    dash_accent.parent = root

    hud_well = _add_local_box(
        "EgoHudProjectorWell",
        (-0.10, 0.52, 0.914),
        (0.34, 0.11, 0.014),
        mat=mat_cowl,
        col=col,
        bevel=0.004,
    )
    hud_well.parent = root

    # 3. Rotating Carbon & Leather Sport Steering Wheel (21cm clear of dash binnacle!)
    sw_root = bpy.data.objects.new("EgoSteeringWheel", None)
    sw_root.location = Vector((-0.26, 0.36, 0.904))
    sw_root.rotation_euler = (math.radians(-16.0), 0.0, 0.0)
    sw_root.parent = root
    col.objects.link(sw_root)

    mesh_sw = bpy.data.meshes.new("EgoSteeringRim_Mesh")
    bm_sw = bmesh.new()
    maj_segs = 48
    min_segs = 16
    r_maj = 0.168
    r_min = 0.0175
    sw_rings = []
    for i in range(maj_segs):
        a = 2.0 * math.pi * i / maj_segs
        ca, sa = math.cos(a), math.sin(a)
        rad = r_maj * (0.93 if sa < -0.55 else 1.0)
        ring = []
        for j in range(min_segs):
            b = 2.0 * math.pi * j / min_segs
            cb, sb = math.cos(b), math.sin(b)
            rr = rad + r_min * cb
            ring.append(bm_sw.verts.new((ca * rr, r_min * sb, sa * rr)))
        sw_rings.append(ring)
    for i in range(maj_segs):
        r0 = sw_rings[i]
        r1 = sw_rings[(i + 1) % maj_segs]
        for j in range(min_segs):
            jn = (j + 1) % min_segs
            bm_sw.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    bmesh.ops.recalc_face_normals(bm_sw, faces=bm_sw.faces)
    bm_sw.to_mesh(mesh_sw)
    bm_sw.free()
    sw_rim = bpy.data.objects.new("EgoSteeringRim", mesh_sw)
    sw_rim.data.materials.append(mat_leather)
    shade_smooth(sw_rim)
    sw_rim.parent = sw_root
    col.objects.link(sw_rim)

    # Flush curved crimson 12-o'clock motorsport centering band wrapping seamlessly around the round grip!
    mesh_st = bpy.data.meshes.new("EgoSteeringTopStripe_Mesh")
    bm_st = bmesh.new()
    st_segs = 6
    r_st = r_min + 0.0008
    st_rings = []
    for i in range(st_segs + 1):
        a = math.radians(86.2 + (7.6 * i / st_segs))
        ca, sa = math.cos(a), math.sin(a)
        ring = []
        for j in range(min_segs):
            b = 2.0 * math.pi * j / min_segs
            cb, sb = math.cos(b), math.sin(b)
            rr = r_maj + r_st * cb
            ring.append(bm_st.verts.new((ca * rr, r_st * sb, sa * rr)))
        st_rings.append(ring)
    for i in range(st_segs):
        r0 = st_rings[i]
        r1 = st_rings[i + 1]
        for j in range(min_segs):
            jn = (j + 1) % min_segs
            bm_st.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    bmesh.ops.recalc_face_normals(bm_st, faces=bm_st.faces)
    bm_st.to_mesh(mesh_st)
    bm_st.free()
    sw_stripe = bpy.data.objects.new("EgoSteeringTopStripe", mesh_st)
    sw_stripe.data.materials.append(mat_red_stitch)
    shade_smooth(sw_stripe)
    sw_stripe.parent = sw_root
    col.objects.link(sw_stripe)

    for side in (-1, 1):
        paddle = _add_local_box(
            f"EgoPaddle_{side}",
            (side * 0.115, 0.032, 0.055),
            (0.034, 0.008, 0.075),
            rot=(0.0, side * math.radians(10.0), 0.0),
            mat=mat_chrome,
            col=col,
            bevel=0.002,
        )
        paddle.parent = sw_root

    # 4. Slim Alcantara A-Pillars & Full Interior Roof Headliner Ceiling (never exposes sky above bar at high FOV!)
    for side, x_bot, x_top in [(-1, -0.78, -0.62), (1, 0.60, 0.46)]:
        pillar = _add_oriented_bar(
            f"EgoAPillar_{side}",
            (x_bot, 0.68, 0.88),
            (x_top, 0.22, 1.56),
            0.058,
            0.072,
            mat_alcantara,
            col,
            bevel=0.016,
        )
        if pillar:
            pillar.parent = root

    # Full deep interior headliner roof slab extending back over driver's head (no floating top bar!)
    header = _add_local_box(
        "EgoWindshieldHeader",
        (-0.08, 0.26, 1.555),
        (1.65, 1.05, 0.055),
        rot=(math.radians(4.0), 0.0, 0.0),
        mat=mat_alcantara,
        col=col,
        bevel=0.012,
    )
    header.parent = root

    # 5. Seamless Frameless Trapezoidal Rearview Mirror with Dedicated Live-Reflection UV Plane!
    mx, my, mz = -0.09, 0.74, 1.388

    # Matching rounded-trapezoid dark back housing + razor-thin metallic perimeter trim (ZERO square corner protrusion!)
    mirror_housing = _make_trapezoid_mirror_shell(
        "EgoRearviewMirror",
        w_top=0.214,
        w_bot=0.222,
        height=0.060,
        depth=0.020,
        center=(mx, my + 0.001, mz),
        mat=mat_mirror_body,
        col=col,
    )
    mirror_housing.parent = root

    mirror_rim = _make_trapezoid_mirror_shell(
        "EgoMirrorRim",
        w_top=0.211,
        w_bot=0.219,
        height=0.058,
        depth=0.004,
        center=(mx, my - 0.001, mz),
        mat=mat_mirror_rim,
        col=col,
    )
    mirror_rim.parent = root

    mirror_face = _make_trapezoid_plane_uv(
        "EgoMirrorGlass",
        w_top=0.205,
        w_bot=0.213,
        height=0.054,
        center=(mx, my - 0.002, mz),
        mat=mat_mirror_glass,
        col=col,
        flip_u=True,
    )
    mirror_face.parent = root

    mirror_stalk = _add_oriented_bar(
        "EgoMirrorStalk",
        (mx, my + 0.015, mz + 0.022),
        (mx, my + 0.050, 1.525),
        0.016,
        0.016,
        mat_mirror_body,
        col,
        bevel=0.004,
    )
    if mirror_stalk:
        mirror_stalk.parent = root

    sensor_pod = _add_local_box(
        "EgoRainSensorPod",
        (mx, my + 0.058, 1.515),
        (0.088, 0.065, 0.085),
        mat=mat_mirror_body,
        col=col,
        bevel=0.012,
    )
    sensor_pod.parent = root

    return root


def _make_airfoil_wing(name, span, chord, camber, center, pitch_deg, mat, col):
    """Build a smooth cambered carbon-fiber GT airfoil rear wing blade with tapered swept tips."""
    mesh = bpy.data.meshes.new(name + "_Mesh")
    bm = bmesh.new()
    nx = 18
    # Airfoil cross-section loop (leading edge +Y -> upper camber -> trailing edge -Y -> underside)
    profile = [
        (0.50, 0.004),
        (0.32, 0.024 + camber),
        (0.05, 0.028 + camber),
        (-0.28, 0.020 + camber * 0.6),
        (-0.50, 0.008),
        (-0.28, -0.004),
        (0.05, -0.008),
        (0.32, -0.006),
    ]
    rings = []
    for ix in range(nx + 1):
        tx = (ix / nx) * 2.0 - 1.0  # -1..+1
        x = tx * (span * 0.5)
        # Subtle aerodynamic sweep back & arch lift toward outer tips
        sweep_y = -0.055 * (tx * tx)
        arch_z = -0.018 * (tx * tx)
        local_chord = chord * (1.0 - 0.14 * (tx * tx))
        ring = [bm.verts.new((x, py * local_chord + sweep_y, pz + arch_z)) for (py, pz) in profile]
        rings.append(ring)

    n_p = len(profile)
    for ix in range(nx):
        r0 = rings[ix]
        r1 = rings[ix + 1]
        for j in range(n_p):
            jn = (j + 1) % n_p
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    obj.location = Vector(center)
    obj.rotation_euler = (math.radians(pitch_deg), 0.0, 0.0)
    obj.data.materials.append(mat)
    shade_smooth(obj)
    col.objects.link(obj)
    return obj


def build_ego_supercar(col, plate_tex="plate_blue.png"):
    """Build a dedicated low-slung, wide-body mid-engine exotic supercar (ego_supercar.glb) with zero clipping."""
    name = "EgoSuper"
    root = bpy.data.objects.new(name, None)
    col.objects.link(root)

    # Exotic Supercar Material Suite (default: Metallic Liquid Titanium-Graphite + Gloss Carbon Aero + Crimson Brakes)
    mat_paint = make_pbr_mat(
        f"{name}_Paint",
        base_color=(0.14, 0.19, 0.27, 1.0),
        metallic=0.86,
        roughness=0.13,
        coat=1.0,
        coat_roughness=0.025,
    )
    mat_carbon = make_pbr_mat(
        f"{name}_Carbon",
        base_color=(0.018, 0.020, 0.026, 1.0),
        metallic=0.32,
        roughness=0.18,
        coat=1.0,
        coat_roughness=0.03,
    )
    mat_glass = make_pbr_mat(
        f"{name}_Glass",
        base_color=(0.012, 0.020, 0.032, 1.0),
        metallic=0.20,
        roughness=0.035,
        coat=1.0,
        coat_roughness=0.02,
        ior=1.52,
    )
    mat_engine_glass = make_pbr_mat(
        f"{name}_EngineGlass",
        base_color=(0.03, 0.04, 0.06, 1.0),
        metallic=0.10,
        roughness=0.04,
        coat=1.0,
        alpha=0.35,
        ior=1.52,
    )
    mat_trim = make_pbr_mat(f"{name}_Trim", base_color=(0.016, 0.018, 0.022, 1.0), metallic=0.18, roughness=0.48)
    mat_grille = make_pbr_mat(f"{name}_Grille", base_color=(0.012, 0.014, 0.018, 1.0), metallic=0.42, roughness=0.38)
    mat_titanium = make_pbr_mat(f"{name}_Chrome", base_color=(0.82, 0.80, 0.78, 1.0), metallic=0.96, roughness=0.14)
    mat_heat_blue = make_pbr_mat(f"{name}_ExhaustBlue", base_color=(0.24, 0.36, 0.72, 1.0), metallic=0.95, roughness=0.18)
    mat_red_accent = make_pbr_mat(f"{name}_RedAccent", base_color=(0.84, 0.04, 0.03, 1.0), metallic=0.45, roughness=0.22, coat=0.8)
    mat_tire = make_pbr_mat(f"{name}_Tire", base_color=(0.022, 0.023, 0.027, 1.0), metallic=0.0, roughness=0.78)
    mat_rim = make_pbr_mat(f"{name}_Rim", base_color=(0.82, 0.78, 0.70, 1.0), metallic=0.95, roughness=0.15)
    mat_rim_dark = make_pbr_mat(f"{name}_RimDark", base_color=(0.032, 0.034, 0.040, 1.0), metallic=0.58, roughness=0.42)
    mat_brake = make_pbr_mat(f"{name}_Brake", base_color=(0.44, 0.45, 0.48, 1.0), metallic=0.90, roughness=0.26)
    mat_caliper = make_pbr_mat(f"{name}_Caliper", base_color=(0.88, 0.04, 0.03, 1.0), metallic=0.60, roughness=0.22, coat=0.8)

    mat_tail = make_pbr_mat(
        f"{name}_TailLight",
        base_color=(0.76, 0.0, 0.015, 1.0),
        metallic=0.0,
        roughness=0.08,
        emission=(0.94, 0.0, 0.025, 1.0),
        emission_strength=5.5,
    )
    mat_head = make_pbr_mat(
        f"{name}_HeadLight",
        base_color=(0.96, 0.99, 1.0, 1.0),
        metallic=0.0,
        roughness=0.06,
        emission=(0.95, 0.98, 1.0, 1.0),
        emission_strength=3.0,
    )
    mat_drl = make_pbr_mat(
        f"{name}_DRL",
        base_color=(0.96, 0.99, 1.0, 1.0),
        metallic=0.0,
        roughness=0.06,
        emission=(0.94, 0.98, 1.0, 1.0),
        emission_strength=3.8,
    )
    mat_amber = make_pbr_mat(
        f"{name}_TurnAmber",
        base_color=(0.96, 0.48, 0.04, 1.0),
        metallic=0.0,
        roughness=0.14,
        emission=(1.0, 0.48, 0.04, 1.0),
        emission_strength=1.5,
    )

    # Low-slung wide exotic supercar dimensions
    length = 4.66
    width = 2.08
    height = 1.18
    hw = width * 0.5  # 1.04m
    hl = length * 0.5  # 2.33m
    z_ground = 0.145

    # Staggered front (20") & rear (21" wider) wheels
    r_f, w_f, wy_f = 0.345, 0.255, 1.36
    r_r, w_r, wy_r = 0.360, 0.305, -1.36
    wx_f = hw * 0.99 - 0.025 - w_f * 0.5
    wx_r = hw * 1.03 - 0.025 - w_r * 0.5
    arch_f = r_f + 0.036
    arch_r = r_r + 0.040
    w_inner = min(wx_f - w_f * 0.5, wx_r - w_r * 0.5) - 0.05

    # 1. Mid-Engine Sculpted Wedge Supercar Body (wasp-waist side scoops + wide rear hips + razor-low nose!)
    # (y, half_w, z_bot, z_belt, crown, tumblehome, fender_haunch)
    key_stations = [
        (-hl, hw * 0.90, z_ground + 0.14, 0.80, 0.015, 0.10, 0.018),
        (-hl + 0.16, hw * 1.00, z_ground + 0.04, 0.84, 0.020, 0.08, 0.028),
        (wy_r, hw * 1.045, z_ground, 0.86, 0.022, 0.08, 0.038),
        (-0.72, hw * 1.015, z_ground, 0.83, 0.020, 0.09, 0.028),
        (-0.22, hw * 0.935, z_ground, 0.79, 0.018, 0.08, 0.014),  # Wasp-waist sculpted door pinch for side scoops!
        (0.45, hw * 0.955, z_ground, 0.78, 0.022, 0.08, 0.024),
        (wy_f, hw * 1.015, z_ground, 0.77, 0.026, 0.09, 0.050),  # Muscular front fender cleanly clearing wheel arch!
        (hl - 0.52, hw * 0.93, z_ground + 0.005, 0.65, 0.026, 0.12, 0.036),
        (hl - 0.24, hw * 0.83, z_ground + 0.012, 0.53, 0.020, 0.15, 0.018),
        (hl - 0.08, hw * 0.72, z_ground + 0.020, 0.46, 0.014, 0.17, 0.006),
        (hl, hw * 0.56, z_ground + 0.034, 0.42, 0.008, 0.18, 0.0),
    ]

    ys = [s[0] for s in key_stations]
    ys.extend([-hl + 0.36, -0.46, 0.12, 0.82])
    for wy, r_a in [(wy_r, arch_r), (wy_f, arch_f)]:
        for frac in (-1.03, -0.96, -0.76, -0.42, 0.0, 0.42, 0.76, 0.96, 1.03):
            yc = wy + frac * r_a
            if -hl + 0.06 < yc < hl - 0.06:
                ys.append(yc)
    ys = sorted(ys)
    clean_ys = [ys[0]]
    for y in ys[1:]:
        if y - clean_ys[-1] > 0.02:
            clean_ys.append(y)
    if abs(clean_ys[-1] - hl) > 0.005:
        clean_ys.append(hl)

    body_rings = []
    for y in clean_ys:
        w_s, zb, z_b, cr, th, fh = _interp_station(key_stations, y)
        arch_z = 0.0
        for wy, r_w, r_a in [(wy_r, r_r, arch_r), (wy_f, r_f, arch_f)]:
            dy = abs(y - wy)
            if dy < r_a:
                arch_z = max(arch_z, r_w + math.sqrt(max(0.0, r_a * r_a - dy * dy)))
        body_rings.append(
            _car_section_ring_v3(
                w_s, zb, z_b, y, crown=cr, tumblehome=th, arch_z=arch_z, w_inner=w_inner, fender_haunch=fh
            )
        )

    body = create_loft_mesh(f"{name}_Body", body_rings, close_caps=True, material=mat_paint, collection=col, smooth=True)
    body.parent = root

    # 2. Wheel-Well Liners + Sleek Carbon Fender Arch Lips (matched to staggered F/R sizes!)
    wheel_specs = [
        (-wx_r, wy_r, r_r, w_r, arch_r, False),
        (wx_r, wy_r, r_r, w_r, arch_r, False),
        (-wx_f, wy_f, r_f, w_f, arch_f, True),
        (wx_f, wy_f, r_f, w_f, arch_f, True),
    ]
    for idx, (wx, wy, rw, ww, ra, is_front) in enumerate(wheel_specs):
        side = 1 if wx > 0 else -1
        liner = _make_wheel_well_liner(f"{name}_WheelLiner_{idx}", wx, wy, rw, ra - 0.006, ww * 1.15, side, mat_trim, col)
        liner.parent = root
        arch_x = side * (hw * (1.028 if not is_front else 0.992) - 0.012)
        lip = _make_wheel_arch_trim(f"{name}_ArchTrim_{idx}", arch_x, wy, rw, ra - 0.005, 0.028, 0.012, side, mat_carbon, col)
        lip.parent = root

    # 3. Cab-Forward Teardrop Fighter-Jet Canopy + Carbon Roof + Flying Buttresses + Visible Mid-Engine V10 Bay!
    cab_stations = [
        (-0.88, hw * 0.64, 0.80, 0.85, 0.78, 0.015),
        (-0.42, hw * 0.74, 0.78, height - 0.04, 0.66, 0.032),
        (0.16, hw * 0.76, 0.76, height, 0.65, 0.036),
        (1.06, hw * 0.74, 0.72, 0.75, 0.76, 0.014),
    ]
    cab_rings = [_cabin_section_ring(w_c, zb, zr, y_c, roof_taper=rt, crown=cr) for (y_c, w_c, zb, zr, rt, cr) in cab_stations]
    cabin = create_loft_mesh(f"{name}_Cabin", cab_rings, close_caps=True, material=mat_glass, collection=col, smooth=True)
    cabin.parent = root

    roof_stations = [
        (-0.56, hw * 0.72 * 0.67, height - 0.075, 0.028),
        (-0.42, hw * 0.74 * 0.66, height - 0.040, 0.032),
        (0.16, hw * 0.76 * 0.65, height - 0.002, 0.036),
        (0.28, hw * 0.75 * 0.65, height - 0.036, 0.032),
    ]
    roof_panel = _build_curved_roof_sheet(f"{name}_RoofCarbon", roof_stations, 0.008, 0.002, 0.96, mat_carbon, col)
    roof_panel.parent = root

    # Swept sculpted A-pillars, carbon roof rails, and exotic flying-buttress C-pillars!
    for side in (-1, 1):
        p_a0 = (side * hw * 0.73, 1.04, 0.735)
        p_a1 = (side * roof_stations[-1][1], roof_stations[-1][0], roof_stations[-1][2] + 0.008)
        ap = _add_oriented_bar(f"{name}_APillar_{side}", p_a0, p_a1, 0.048, 0.044, mat_paint, col, bevel=0.012)
        if ap:
            ap.parent = root

        p_r0 = (side * roof_stations[0][1], roof_stations[0][0], roof_stations[0][2] + 0.008)
        rail = _add_oriented_bar(f"{name}_RoofRail_{side}", p_r0, p_a1, 0.056, 0.042, mat_paint, col, bevel=0.012)
        if rail:
            rail.parent = root

        # Exotic flying buttress tucked seamlessly into rear roof corner (zero corner gap!)
        p_but1 = (side * hw * 0.72, -1.78, 0.855)
        p_but_top = (side * (roof_stations[0][1] - 0.02), roof_stations[0][0] + 0.06, roof_stations[0][2] + 0.010)
        buttress = _add_oriented_bar(f"{name}_FlyingButtress_{side}", p_but1, p_but_top, 0.092, 0.068, mat_paint, col, bevel=0.018)
        if buttress:
            buttress.parent = root

        # Inner gloss-carbon buttress accent trim
        p_but_in = (side * hw * 0.66, -1.74, 0.845)
        p_r0_in = (side * (roof_stations[0][1] - 0.04), roof_stations[0][0] + 0.05, roof_stations[0][2])
        b_trim = _add_oriented_bar(f"{name}_ButtressCarbon_{side}", p_but_in, p_r0_in, 0.032, 0.052, mat_carbon, col, bevel=0.006)
        if b_trim:
            b_trim.parent = root

    # Mid-Engine V10 Bay Showcase behind cabin (crimson twin intake plenums + titanium X-brace + louvered carbon slats!)
    eng_well = _add_local_box(f"{name}_EngineWell", (0.0, -1.28, 0.80), (0.86, 0.96, 0.09), mat=mat_grille, col=col, bevel=0.010)
    eng_well.parent = root
    for side in (-1, 1):
        # Twin metallic crimson V10 intake plenums
        plenum = _add_local_box(
            f"{name}_V10Plenum_{side}",
            (side * 0.19, -1.26, 0.855),
            (0.18, 0.72, 0.065),
            rot=(math.radians(4.0), side * math.radians(-10.0), 0.0),
            mat=mat_red_accent,
            col=col,
            bevel=0.014,
        )
        plenum.parent = root
        # Titanium engine bay X-brace bar
        brace = _add_oriented_bar(
            f"{name}_EngineBrace_{side}",
            (-side * 0.36, -0.88, 0.895),
            (side * 0.36, -1.66, 0.870),
            0.018,
            0.018,
            mat_titanium,
            col,
            bevel=0.004,
        )
        if brace:
            brace.parent = root
    # 5 sleek transverse carbon engine deck louver slats framing the V10!
    for l_i in range(5):
        ly = -0.92 - l_i * 0.175
        lz = 0.925 - l_i * 0.012
        louver = _add_local_box(
            f"{name}_EngineLouver_{l_i}",
            (0.0, ly, lz),
            (0.84 - l_i * 0.03, 0.055, 0.014),
            rot=(math.radians(-14.0), 0.0, 0.0),
            mat=mat_carbon,
            col=col,
            bevel=0.003,
        )
        louver.parent = root

    # 4. Exposed Carbon Side Skirts, Deep Side Air-Intake Scoops & Pedestal Supercar Wing Mirrors
    underbody = _add_local_box(f"{name}_Underbody", (0.0, 0.0, z_ground + 0.008), (w_inner * 1.92, length * 0.88, 0.055), mat=mat_trim, col=col)
    underbody.parent = root

    skirt_len = (wy_f - arch_f - 0.02) + (-wy_r - arch_r - 0.02)
    for side in (-1, 1):
        # Wide exposed carbon side skirt blade + crimson pinstripe + rear aero vertical fin
        skirt = _add_local_box(
            f"{name}_SideSkirt_{side}",
            (side * (hw * 0.96), 0.0, z_ground + 0.032),
            (0.14, skirt_len, 0.052),
            mat=mat_carbon,
            col=col,
            bevel=0.010,
        )
        skirt.parent = root
        skirt_stripe = _add_local_box(
            f"{name}_SkirtStripe_{side}",
            (side * (hw * 1.028), 0.0, z_ground + 0.032),
            (0.010, skirt_len * 0.96, 0.012),
            mat=mat_red_accent,
            col=col,
        )
        skirt_stripe.parent = root
        s_fin = _add_local_box(
            f"{name}_SkirtRearFin_{side}",
            (side * (hw * 1.015), wy_r + arch_r + 0.10, z_ground + 0.14),
            (0.022, 0.16, 0.21),
            rot=(math.radians(-14.0), 0.0, 0.0),
            mat=mat_carbon,
            col=col,
            bevel=0.005,
        )
        s_fin.parent = root

        # Deep sculpted carbon-fiber mid-engine side air intake scoop matching rear hip flare + body-color aero blade!
        scoop = _add_local_box(
            f"{name}_SideScoop_{side}",
            (side * (hw * 0.945), -0.66, 0.56),
            (0.085, 0.50, 0.25),
            rot=(0.0, 0.0, side * math.radians(-8.5)),
            mat=mat_grille,
            col=col,
            bevel=0.014,
        )
        scoop.parent = root
        scoop_lip = _add_local_box(
            f"{name}_ScoopLip_{side}",
            (side * (hw * 0.985), -0.88, 0.56),
            (0.036, 0.08, 0.27),
            rot=(math.radians(-10.0), 0.0, side * math.radians(-8.5)),
            mat=mat_carbon,
            col=col,
            bevel=0.008,
        )
        scoop_lip.parent = root
        scoop_blade = _add_local_box(
            f"{name}_ScoopBlade_{side}",
            (side * (hw * 0.982), -0.66, 0.56),
            (0.032, 0.44, 0.036),
            rot=(math.radians(-6.0), 0.0, side * math.radians(-8.5)),
            mat=mat_paint,
            col=col,
            bevel=0.008,
        )
        scoop_blade.parent = root

        # Low-profile aerodynamic pedestal supercar wing mirror on carbon stalk
        m_y = 0.72
        m_z = 0.805
        m_rot = (0.0, 0.0, side * -0.18)
        stalk = _add_oriented_bar(
            f"{name}_MirrorStalk_{side}",
            (side * hw * 0.87, m_y + 0.05, 0.74),
            (side * hw * 1.04, m_y, m_z),
            0.024,
            0.028,
            mat_carbon,
            col,
            bevel=0.005,
        )
        if stalk:
            stalk.parent = root
        m_cap = _add_local_box(
            f"{name}_MirrorCap_{side}",
            (side * (hw * 1.08), m_y, m_z + 0.008),
            (0.165, 0.105, 0.052),
            rot=m_rot,
            mat=mat_carbon,
            col=col,
            bevel=0.016,
        )
        m_cap.parent = root
        m_glass = _add_local_box(
            f"{name}_MirrorFace_{side}",
            (side * (hw * 1.08), m_y - 0.050, m_z + 0.006),
            (0.140, 0.008, 0.042),
            rot=m_rot,
            mat=mat_glass,
            col=col,
        )
        m_glass.parent = root

    # =========================================================================
    # 5. ICONIC EXOTIC REAR FASCIA: Swan-Neck Carbon GT Wing, Y-Blade LEDs,
    #    High Twin Titanium Cannons & 5-Fin F1 Carbon Venturi Diffuser!
    # =========================================================================
    # Active Swan-Neck Carbon-Fiber GT Rear Wing
    wing_blade = _make_airfoil_wing(
        f"{name}_GTWing",
        span=1.94,
        chord=0.25,
        camber=0.022,
        center=(0.0, -hl + 0.16, 1.055),
        pitch_deg=7.5,
        mat=mat_carbon,
        col=col,
    )
    wing_blade.parent = root

    for side in (-1, 1):
        # Forged swan-neck pylons rising cleanly from rear deck to top of airfoil blade
        pylon_lo = _add_oriented_bar(
            f"{name}_WingPylonLo_{side}",
            (side * 0.44, -hl + 0.36, 0.82),
            (side * 0.44, -hl + 0.25, 1.09),
            0.026,
            0.095,
            mat_carbon,
            col,
            bevel=0.005,
        )
        if pylon_lo:
            pylon_lo.parent = root
        pylon_hook = _add_oriented_bar(
            f"{name}_WingPylonHook_{side}",
            (side * 0.44, -hl + 0.26, 1.085),
            (side * 0.44, -hl + 0.15, 1.065),
            0.028,
            0.048,
            mat_carbon,
            col,
            bevel=0.005,
        )
        if pylon_hook:
            pylon_hook.parent = root
        # Sculpted vertical wing endplates + subtle crimson edge accent
        endplate = _add_local_box(
            f"{name}_WingEndplate_{side}",
            (side * 0.975, -hl + 0.11, 1.025),
            (0.018, 0.32, 0.165),
            rot=(math.radians(6.0), 0.0, 0.0),
            mat=mat_carbon,
            col=col,
            bevel=0.004,
        )
        endplate.parent = root
        ep_trim = _add_local_box(
            f"{name}_WingEndTrim_{side}",
            (side * 0.986, -hl + 0.11, 0.955),
            (0.006, 0.28, 0.016),
            rot=(math.radians(6.0), 0.0, 0.0),
            mat=mat_red_accent,
            col=col,
        )
        ep_trim.parent = root

    # Full-width recessed hexagonal rear heat-extractor mesh fascia
    rear_grille = _add_local_box(
        f"{name}_RearMeshFascia",
        (0.0, -hl + 0.055, 0.65),
        (width * 0.84, 0.12, 0.28),
        mat=mat_grille,
        col=col,
        bevel=0.016,
    )
    rear_grille.parent = root

    # Razor-Sharp Supercar Twin-Blade + Y-Hook Neon Ruby LED Taillights
    for side in (-1, 1):
        t_rot = (0.0, 0.0, side * -0.10)
        tl_main = _add_local_box(
            f"{name}_TailMain_{side}",
            (side * hw * 0.62, -hl - 0.006, 0.725),
            (0.46, 0.032, 0.022),
            rot=t_rot,
            mat=mat_tail,
            col=col,
            bevel=0.005,
        )
        tl_main.parent = root
        # Upper & lower angled Y-forks at outer rear corner (Lamborghini/McLaren signature!)
        tl_y1 = _add_local_box(
            f"{name}_TailYTop_{side}",
            (side * hw * 0.79, -hl + 0.020, 0.758),
            (0.16, 0.030, 0.018),
            rot=(0.0, side * math.radians(28.0), side * -0.18),
            mat=mat_tail,
            col=col,
            bevel=0.004,
        )
        tl_y1.parent = root
        tl_y2 = _add_local_box(
            f"{name}_TailYBot_{side}",
            (side * hw * 0.79, -hl + 0.020, 0.692),
            (0.16, 0.030, 0.018),
            rot=(0.0, side * math.radians(-28.0), side * -0.18),
            mat=mat_tail,
            col=col,
            bevel=0.004,
        )
        tl_y2.parent = root
        # Sleek lower ruby blade
        tl_low = _add_local_box(
            f"{name}_TailSub_{side}",
            (side * hw * 0.56, -hl - 0.004, 0.675),
            (0.32, 0.026, 0.016),
            rot=t_rot,
            mat=mat_tail,
            col=col,
            bevel=0.004,
        )
        tl_low.parent = root

    # High-Mounted Center-Exit Twin Titanium Exhaust Cannons (heat-tinted blue inner lip!)
    for sx in (-0.18, 0.18):
        ex_out = _add_local_cyl(
            f"{name}_ExhaustOut_{sx:+.2f}",
            (sx, -hl - 0.018, 0.585),
            0.068,
            0.16,
            segments=24,
            axis="Y",
            mat=mat_titanium,
            col=col,
        )
        ex_out.parent = root
        ex_heat = _add_local_cyl(
            f"{name}_ExhaustHeat_{sx:+.2f}",
            (sx, -hl - 0.042, 0.585),
            0.060,
            0.12,
            segments=22,
            axis="Y",
            mat=mat_heat_blue,
            col=col,
        )
        ex_heat.parent = root
        ex_bore = _add_local_cyl(
            f"{name}_ExhaustBore_{sx:+.2f}",
            (sx, -hl - 0.052, 0.585),
            0.052,
            0.11,
            segments=20,
            axis="Y",
            mat=mat_trim,
            col=col,
        )
        ex_bore.parent = root

    # Aggressive 5-Fin Carbon-Fiber F1 Rear Venturi Diffuser + Central F1 Red Rain-Light
    diff_base = _add_local_box(
        f"{name}_RearDiffuser",
        (0.0, -hl + 0.14, z_ground + 0.115),
        (width * 0.84, 0.30, 0.21),
        mat=mat_carbon,
        col=col,
        bevel=0.020,
    )
    diff_base.parent = root
    for fx in (-0.56, -0.30, 0.30, 0.56):
        dfin = _add_local_box(
            f"{name}_DiffFin_{fx:+.2f}",
            (fx, -hl - 0.008, z_ground + 0.105),
            (0.022, 0.18, 0.195),
            mat=mat_carbon,
            col=col,
            bevel=0.004,
        )
        dfin.parent = root
    f1_light = _add_local_box(
        f"{name}_F1RainLight",
        (0.0, -hl - 0.014, z_ground + 0.115),
        (0.028, 0.024, 0.115),
        mat=mat_tail,
        col=col,
        bevel=0.004,
    )
    f1_light.parent = root

    # Rear emblem + Cleanly Recessed Rear License Plate
    r_badge = _add_local_cyl(f"{name}_RearBadge", (0.0, -hl - 0.006, 0.765), 0.034, 0.014, segments=20, axis="Y", mat=mat_titanium, col=col)
    r_badge.parent = root

    plate_path = os.path.join(TEX_DIR, plate_tex)
    mat_plate = make_image_mat(f"{name}_PlateMat", plate_path, roughness=0.28) if os.path.exists(plate_path) else None
    if mat_plate:
        r_pframe = _add_local_box(f"{name}_RearPlateFrame", (0.0, -hl - 0.004, 0.425), (0.465, 0.022, 0.155), mat=mat_carbon, col=col, bevel=0.005)
        r_pframe.parent = root
        r_plate = make_uv_plane(f"{name}_Plate", 0.44, 0.138, (0.0, -hl - 0.018, 0.425), rotation_euler=(0.0, 0.0, 0.0), mat=mat_plate, col=col)
        r_plate.parent = root

    # =========================================================================
    # 6. RAZOR-LOW EXOTIC WEDGE FRONT FASCIA (ZERO CLIPPING!)
    # =========================================================================
    # Wide flush gloss-carbon front splitter with crimson pinstripe lip!
    f_split = _add_local_box(
        f"{name}_FrontSplitter",
        (0.0, hl - 0.14, z_ground + 0.020),
        (width * 0.76, 0.28, 0.028),
        mat=mat_carbon,
        col=col,
        bevel=0.008,
    )
    f_split.parent = root
    f_split_stripe = _add_local_box(
        f"{name}_FrontSplitStripe",
        (0.0, hl - 0.004, z_ground + 0.020),
        (width * 0.56, 0.012, 0.012),
        mat=mat_red_accent,
        col=col,
    )
    f_split_stripe.parent = root

    # Twin Aggressive Supercar Front Bumper Air Intakes divided by sculpted center shark-nose prow
    for side in (-1, 1):
        i_rot = (0.0, 0.0, side * math.radians(-22.0))
        intake = _add_local_box(
            f"{name}_FrontIntake_{side}",
            (side * 0.46, hl - 0.12, z_ground + 0.135),
            (0.46, 0.12, 0.155),
            rot=i_rot,
            mat=mat_grille,
            col=col,
            bevel=0.014,
        )
        intake.parent = root
        i_blade = _add_local_box(
            f"{name}_FrontIntakeBlade_{side}",
            (side * 0.46, hl - 0.070, z_ground + 0.135),
            (0.42, 0.024, 0.014),
            rot=i_rot,
            mat=mat_carbon,
            col=col,
            bevel=0.003,
        )
        i_blade.parent = root

        # Flush Sculpted Recessed Y-Blade Supercar LED Headlights (slope-matched pitch + shoulder roll, zero corner overhang!)
        hx = side * 0.59
        hy = hl - 0.30
        _ws, _zb, surf_belt, _cr, _th, surf_fh = _interp_station(key_stations, hy)
        hz = surf_belt + surf_fh * 0.14 - 0.024
        h_rot = (math.radians(-24.0), side * math.radians(-14.0), side * math.radians(-26.0))

        hl_pod = _add_local_box(
            f"{name}_HeadPod_{side}",
            (hx, hy, hz),
            (0.30, 0.16, 0.044),
            rot=h_rot,
            mat=mat_carbon,
            col=col,
            bevel=0.014,
        )
        hl_pod.parent = root

        for p_idx, x_off in enumerate((-0.048, 0.048)):
            px = hx + side * x_off
            py = hy + 0.056 - x_off * math.tan(math.radians(26.0)) * 0.85
            pz = hz + 0.004 - x_off * 0.022
            proj = _add_local_cyl(f"{name}_HeadProj_{side}_{p_idx}", (px, py, pz), 0.016, 0.020, segments=16, axis="Y", mat=mat_head, col=col)
            proj.parent = root

        drl1 = _add_local_box(
            f"{name}_DRL_Main_{side}",
            (hx, hy + 0.068, hz - 0.014),
            (0.30, 0.018, 0.012),
            rot=h_rot,
            mat=mat_drl,
            col=col,
            bevel=0.003,
        )
        drl1.parent = root
        drl2 = _add_local_box(
            f"{name}_DRL_Hook_{side}",
            (hx + side * 0.125, hy - 0.004, hz + 0.006),
            (0.018, 0.11, 0.011),
            rot=(math.radians(-24.0), side * math.radians(-14.0), side * math.radians(-14.0)),
            mat=mat_drl,
            col=col,
            bevel=0.003,
        )
        drl2.parent = root

    # Clean metallic supercar nose crest emblem on sleek uninterrupted wedge hood
    f_badge = _add_local_cyl(
        f"{name}_FrontBadge",
        (0.0, hl - 0.22, 0.548),
        0.034,
        0.012,
        rot=(math.radians(-68.0), 0.0, 0.0),
        segments=20,
        axis="Y",
        mat=mat_titanium,
        col=col,
    )
    f_badge.parent = root

    if mat_plate:
        f_pframe = _add_local_box(f"{name}_FrontPlateFrame", (0.0, hl + 0.004, z_ground + 0.145), (0.45, 0.018, 0.142), mat=mat_carbon, col=col, bevel=0.004)
        f_pframe.parent = root
        f_plate = make_uv_plane(f"{name}_FrontPlate", 0.43, 0.128, (0.0, hl + 0.016, z_ground + 0.145), rotation_euler=(0.0, 0.0, math.pi), mat=mat_plate, col=col)
        f_plate.parent = root

    # 7. Staggered 20"/21" Forged Champagne-Titanium Y-Spoke Wheels + Big Crimson 6-Piston Brembo Calipers
    for idx, (wx, wy, rw, ww, _ra, is_front) in enumerate(wheel_specs):
        w_obj = _make_wheel(f"{name}_Wheel_{idx}", rw, ww, col, mat_tire, mat_rim, mat_rim_dark, mat_brake)
        w_obj.location = (wx, wy, rw)
        if wx < 0:
            w_obj.rotation_euler = (0.0, 0.0, math.pi)
        w_obj.parent = root

        cal = _make_caliper(f"{name}_Caliper_{idx}", wx, wy, rw, rw, ww, is_front, col, mat_caliper)
        cal.parent = root

    return root
