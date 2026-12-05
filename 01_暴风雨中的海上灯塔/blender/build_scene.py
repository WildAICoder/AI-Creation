"""
Master Blender 5.3.0 procedural modeling & GLB export script for:
  《暴风雨中的海上灯塔：外面是末日，屋里是归处》

Builds one 100% architecturally unified 3D world (island cliff + lighthouse +
keeper's house with 5-panel sea-facing bay window & open porch doorway +
high-detail interior furniture + curved stairs/pier + moored rowboat).

Coordinate helper:
  All layout coordinates are authored in Three.js Y-up meters (tx, ty, tz).
  to_b(tx, ty, tz) -> Blender Z-up (tx, -tz, ty), which glTF export (export_yup=True)
  converts back 1:1 into exact Three.js world coordinates (tx, ty, tz).
"""
import os
import sys
import math
import random
import bpy
import bmesh
from mathutils import Vector, Matrix, Euler

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEX_DIR = os.path.join(BASE_DIR, "public", "textures")
MODEL_DIR = os.path.join(BASE_DIR, "public", "models")
BLEND_PATH = os.path.join(BASE_DIR, "blender", "lighthouse_scene.blend")
os.makedirs(MODEL_DIR, exist_ok=True)

rng = random.Random(2026)


def to_b(tx, ty, tz):
    """Convert Three.js (X, Y-up, Z) to Blender (X, -Z, Y-up)."""
    return Vector((tx, -tz, ty))


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def get_or_create_collection(name):
    if name in bpy.data.collections:
        return bpy.data.collections[name]
    col = bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(col)
    return col


def link_obj(obj, col):
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    col.objects.link(obj)


# ---------------------------------------------------------------------------
# PBR Material Builder (Blender 5.3 safe)
# ---------------------------------------------------------------------------
MAT_CACHE = {}


def load_image(filename, colorspace="sRGB"):
    path = os.path.join(TEX_DIR, filename)
    if not os.path.exists(path):
        return None
    img = bpy.data.images.load(path, check_existing=True)
    try:
        img.colorspace_settings.name = colorspace
    except Exception:
        pass
    return img


def make_pbr_mat(
    name,
    base_color=(0.5, 0.5, 0.5, 1.0),
    roughness=0.6,
    metallic=0.0,
    emission=None,
    emission_strength=0.0,
    alpha=1.0,
    albedo_tex=None,
    rough_tex=None,
    normal_tex=None,
    uv_scale=(1.0, 1.0),
    normal_strength=1.0,
):
    if name in MAT_CACHE:
        return MAT_CACHE[name]
    mat = bpy.data.materials.new(name=name)
    if not mat.use_nodes:
        mat.use_nodes = True
    nt = mat.node_tree
    nodes = nt.nodes
    links = nt.links
    bsdf = [n for n in nodes if n.type == "BSDF_PRINCIPLED"][0]
    bsdf.inputs["Base Color"].default_value = base_color
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Alpha"].default_value = alpha
    if emission is not None:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission_strength

    mapping = None
    if albedo_tex or rough_tex or normal_tex:
        tex_coord = nodes.new("ShaderNodeTexCoord")
        mapping = nodes.new("ShaderNodeMapping")
        mapping.inputs["Scale"].default_value = (uv_scale[0], uv_scale[1], 1.0)
        links.new(tex_coord.outputs["UV"], mapping.inputs["Vector"])

    if albedo_tex:
        img = load_image(albedo_tex, "sRGB")
        if img:
            t = nodes.new("ShaderNodeTexImage")
            t.image = img
            links.new(mapping.outputs["Vector"], t.inputs["Vector"])
            links.new(t.outputs["Color"], bsdf.inputs["Base Color"])

    if rough_tex:
        img = load_image(rough_tex, "Non-Color")
        if img:
            t = nodes.new("ShaderNodeTexImage")
            t.image = img
            links.new(mapping.outputs["Vector"], t.inputs["Vector"])
            links.new(t.outputs["Color"], bsdf.inputs["Roughness"])

    if normal_tex:
        img = load_image(normal_tex, "Non-Color")
        if img:
            t = nodes.new("ShaderNodeTexImage")
            t.image = img
            nmap = nodes.new("ShaderNodeNormalMap")
            nmap.inputs["Strength"].default_value = normal_strength
            links.new(mapping.outputs["Vector"], t.inputs["Vector"])
            links.new(t.outputs["Color"], nmap.inputs["Color"])
            links.new(nmap.outputs["Normal"], bsdf.inputs["Normal"])

    MAT_CACHE[name] = mat
    return mat


def build_materials():
    m = {}
    m["rock"] = make_pbr_mat(
        "Mat_Rock", (0.38, 0.42, 0.48, 1), roughness=0.52,
        albedo_tex="rock_albedo.png", rough_tex="rock_roughness.png",
        normal_tex="rock_normal.png", uv_scale=(4.5, 4.5), normal_strength=1.6
    )
    m["stone_dark"] = make_pbr_mat(
        "Mat_StoneDark", (0.28, 0.30, 0.33, 1), roughness=0.58,
        albedo_tex="rock_albedo.png", rough_tex="rock_roughness.png",
        normal_tex="rock_normal.png", uv_scale=(2.2, 2.2), normal_strength=1.1
    )
    m["plaster"] = make_pbr_mat(
        "Mat_LighthousePlaster", (0.76, 0.74, 0.70, 1), roughness=0.68,
        albedo_tex="lighthouse_plaster_albedo.png",
        rough_tex="lighthouse_plaster_roughness.png",
        normal_tex="lighthouse_plaster_normal.png", uv_scale=(2.0, 2.0), normal_strength=1.1
    )
    m["red_roof"] = make_pbr_mat("Mat_RedCupola", (0.38, 0.08, 0.06, 1), roughness=0.38, metallic=0.35)
    m["iron"] = make_pbr_mat("Mat_DarkIron", (0.06, 0.065, 0.075, 1), roughness=0.36, metallic=0.82)
    m["cast_iron"] = make_pbr_mat("Mat_CastIron", (0.045, 0.045, 0.05, 1), roughness=0.46, metallic=0.78)
    m["brass"] = make_pbr_mat("Mat_Brass", (0.68, 0.48, 0.20, 1), roughness=0.28, metallic=0.88)
    m["copper"] = make_pbr_mat("Mat_Copper", (0.58, 0.30, 0.16, 1), roughness=0.34, metallic=0.82)
    m["wood_ext"] = make_pbr_mat(
        "Mat_WoodExterior", (0.24, 0.17, 0.12, 1), roughness=0.42,
        albedo_tex="wood_exterior_albedo.png", rough_tex="wood_exterior_roughness.png",
        normal_tex="wood_exterior_normal.png", uv_scale=(2.0, 2.0), normal_strength=1.0
    )
    m["wood_int"] = make_pbr_mat(
        "Mat_WoodInterior", (0.28, 0.16, 0.085, 1), roughness=0.66,
        albedo_tex="wood_interior_albedo.png", rough_tex="wood_interior_roughness.png",
        normal_tex="wood_interior_normal.png", uv_scale=(1.5, 1.5), normal_strength=0.95
    )
    m["wood_floor"] = make_pbr_mat(
        "Mat_WoodFloor", (0.24, 0.14, 0.075, 1), roughness=0.50,
        albedo_tex="wood_floor_albedo.png", rough_tex="wood_floor_roughness.png",
        normal_tex="wood_floor_normal.png", uv_scale=(2.5, 2.5), normal_strength=0.9
    )
    m["wood_dark"] = make_pbr_mat(
        "Mat_WoodDark", (0.19, 0.11, 0.065, 1), roughness=0.58,
        albedo_tex="wood_dark_albedo.png", rough_tex="wood_dark_roughness.png",
        normal_tex="wood_dark_normal.png", uv_scale=(1.5, 1.5), normal_strength=0.8
    )
    m["roof_slate"] = make_pbr_mat(
        "Mat_RoofSlate", (0.10, 0.12, 0.15, 1), roughness=0.32,
        albedo_tex="roof_slate_albedo.png", rough_tex="roof_slate_roughness.png",
        normal_tex="roof_slate_normal.png", uv_scale=(3.0, 3.0), normal_strength=1.2
    )
    m["brick"] = make_pbr_mat("Mat_ChimneyBrick", (0.28, 0.14, 0.11, 1), roughness=0.78)
    m["glass_rain"] = make_pbr_mat("Mat_GlassRain", (0.55, 0.72, 0.85, 1), roughness=0.10, alpha=0.22)
    m["glass_clear"] = make_pbr_mat("Mat_GlassClear", (0.75, 0.85, 0.92, 1), roughness=0.06, alpha=0.18)
    m["glow_warm"] = make_pbr_mat(
        "Mat_GlowWarm", (1.0, 0.78, 0.42, 1), roughness=0.2,
        emission=(1.0, 0.68, 0.26), emission_strength=4.5
    )
    m["glow_lantern"] = make_pbr_mat(
        "Mat_GlowLantern", (1.0, 0.88, 0.58, 1), roughness=0.15,
        emission=(1.0, 0.80, 0.36), emission_strength=8.0
    )
    m["glow_window_ext"] = make_pbr_mat(
        "Mat_GlowWindowExt", (1.0, 0.72, 0.34, 1), roughness=0.25,
        emission=(1.0, 0.62, 0.20), emission_strength=2.6
    )
    m["leather"] = make_pbr_mat(
        "Mat_Leather", (0.28, 0.14, 0.07, 1), roughness=0.38,
        albedo_tex="leather_albedo.png", rough_tex="leather_roughness.png",
        normal_tex="leather_normal.png", uv_scale=(2.0, 2.0), normal_strength=0.9
    )
    m["plaid"] = make_pbr_mat(
        "Mat_PlaidBlanket", (0.45, 0.10, 0.10, 1), roughness=0.88,
        albedo_tex="plaid_albedo.png", normal_tex="plaid_normal.png",
        uv_scale=(2.2, 2.2), normal_strength=0.8
    )
    m["knit"] = make_pbr_mat(
        "Mat_KnitPillow", (0.72, 0.64, 0.50, 1), roughness=0.90,
        albedo_tex="knit_albedo.png", normal_tex="knit_normal.png",
        uv_scale=(2.0, 2.0), normal_strength=1.1
    )
    m["rug"] = make_pbr_mat(
        "Mat_VintageRug", (0.40, 0.18, 0.12, 1), roughness=0.92,
        albedo_tex="rug_albedo.png", normal_tex="rug_normal.png",
        uv_scale=(1.0, 1.0), normal_strength=0.7
    )
    m["chart"] = make_pbr_mat(
        "Mat_NauticalChart", (0.74, 0.65, 0.48, 1), roughness=0.78,
        albedo_tex="nautical_chart_albedo.png", uv_scale=(1.0, 1.0)
    )
    m["rope"] = make_pbr_mat("Mat_Rope", (0.56, 0.45, 0.30, 1), roughness=0.92)
    m["wicker"] = make_pbr_mat(
        "Mat_Wicker", (0.28, 0.17, 0.08, 1), roughness=0.88,
        albedo_tex="wicker_albedo.png", normal_tex="wicker_normal.png",
        uv_scale=(2.2, 1.5), normal_strength=1.2
    )
    m["coastal_grass"] = make_pbr_mat("Mat_CoastalGrass", (0.11, 0.19, 0.10, 1), roughness=0.82)
    m["ceramic"] = make_pbr_mat("Mat_Ceramic", (0.86, 0.82, 0.74, 1), roughness=0.22)
    m["tea"] = make_pbr_mat("Mat_HotTea", (0.20, 0.08, 0.03, 1), roughness=0.12)
    m["foliage"] = make_pbr_mat("Mat_Foliage", (0.14, 0.30, 0.11, 1), roughness=0.62)
    m["flower_white"] = make_pbr_mat("Mat_FlowerWhite", (0.92, 0.89, 0.82, 1), roughness=0.65)
    m["pages"] = make_pbr_mat("Mat_BookPages", (0.84, 0.78, 0.66, 1), roughness=0.82)
    m["lifebuoy_red"] = make_pbr_mat("Mat_LifebuoyRed", (0.58, 0.11, 0.09, 1), roughness=0.58)
    m["lifebuoy_white"] = make_pbr_mat("Mat_LifebuoyWhite", (0.82, 0.80, 0.75, 1), roughness=0.55)
    m["ember"] = make_pbr_mat(
        "Mat_Ember", (0.12, 0.06, 0.03, 1), roughness=0.85,
        emission=(1.0, 0.32, 0.04), emission_strength=3.5
    )
    m["candle_wax"] = make_pbr_mat("Mat_CandleWax", (0.92, 0.86, 0.74, 1), roughness=0.45)
    m["radio_dial"] = make_pbr_mat(
        "Mat_RadioDial", (0.95, 0.78, 0.42, 1), roughness=0.25,
        emission=(1.0, 0.68, 0.24), emission_strength=2.2
    )
    return m


# ---------------------------------------------------------------------------
# Geometry Primitives with Automatic Box / Planar UVs
# ---------------------------------------------------------------------------
def apply_box_uv(mesh, scale=0.35):
    bm = bmesh.new()
    bm.from_mesh(mesh)
    uv_layer = bm.loops.layers.uv.verify()
    for face in bm.faces:
        n = face.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for loop in face.loops:
            co = loop.vert.co
            if az >= ax and az >= ay:
                u, v = co.x * scale, co.y * scale
            elif ax >= ay and ax >= az:
                u, v = co.y * scale, co.z * scale
            else:
                u, v = co.x * scale, co.z * scale
            loop[uv_layer].uv = (u, v)
    bm.to_mesh(mesh)
    bm.free()


def make_mesh_obj(name, bm, col, mat=None, smooth=False, uv_scale=0.35, auto_uv=True):
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    if auto_uv:
        apply_box_uv(mesh, scale=uv_scale)
    if smooth:
        mesh.polygons.foreach_set("use_smooth", [True] * len(mesh.polygons))
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    link_obj(obj, col)
    if mat:
        obj.data.materials.append(mat)
    return obj


def add_box_t(name, center_t, size_t, col, mat, rot_y=0.0, rot_x=0.0, rot_z=0.0, bevel=0.0, uv_scale=0.35):
    """Create box at Three.js center (tx, ty, tz) with Three.js sizes (sx, sy_height, sz)."""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    # In Blender coords: X=sx, Y=sz, Z=sy
    scale_m = Matrix.Diagonal((size_t[0], size_t[2], size_t[1], 1.0))
    bmesh.ops.transform(bm, matrix=scale_m, verts=bm.verts)
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=2, affect="EDGES")
    # Convert Three.js Euler (rot_x, rot_y, rot_z) -> Blender Euler (rot_x, -rot_z, rot_y)
    rot_m = Euler((rot_x, -rot_z, rot_y), "XYZ").to_matrix().to_4x4()
    bmesh.ops.transform(bm, matrix=rot_m, verts=bm.verts)
    bmesh.ops.translate(bm, vec=to_b(*center_t), verts=bm.verts)
    return make_mesh_obj(name, bm, col, mat, smooth=(bevel > 0), uv_scale=uv_scale)


def add_cyl_t(name, bottom_t, r_bottom, r_top, height, segs, col, mat, rot_x=0.0, rot_y=0.0, rot_z=0.0, smooth=True, uv_scale=0.25):
    """Create vertical cylinder whose base center is at Three.js bottom_t."""
    bm = bmesh.new()
    bmesh.ops.create_cone(
        bm, cap_ends=True, cap_tris=False, segments=segs,
        radius1=r_bottom, radius2=r_top, depth=height
    )
    bmesh.ops.translate(bm, vec=Vector((0, 0, height * 0.5)), verts=bm.verts)
    rot_m = Euler((rot_x, -rot_z, rot_y), "XYZ").to_matrix().to_4x4()
    bmesh.ops.transform(bm, matrix=rot_m, verts=bm.verts)
    bmesh.ops.translate(bm, vec=to_b(*bottom_t), verts=bm.verts)
    return make_mesh_obj(name, bm, col, mat, smooth=smooth, uv_scale=uv_scale)


def add_segment_beam(name, p1_t, p2_t, width, height, col, mat, uv_scale=0.35):
    """Create a timber beam/post connecting two Three.js points p1_t -> p2_t."""
    v1 = to_b(*p1_t)
    v2 = to_b(*p2_t)
    delta = v2 - v1
    length = delta.length
    if length < 1e-4:
        return None
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector((width, height, length)), verts=bm.verts)
    z_axis = delta.normalized()
    up = Vector((0, 0, 1)) if abs(z_axis.z) < 0.95 else Vector((1, 0, 0))
    x_axis = up.cross(z_axis).normalized()
    y_axis = z_axis.cross(x_axis).normalized()
    rot = Matrix((x_axis, y_axis, z_axis)).transposed().to_4x4()
    bmesh.ops.transform(bm, matrix=rot, verts=bm.verts)
    bmesh.ops.translate(bm, vec=(v1 + v2) * 0.5, verts=bm.verts)
    return make_mesh_obj(name, bm, col, mat, smooth=False, uv_scale=uv_scale)


def add_quad_pane_t(name, p_bl, p_br, p_tr, p_tl, col, mat):
    """Create an exact 4-corner glass quad with exact [0..1, 0..1] UVs (v=0 bottom, v=1 top)."""
    bm = bmesh.new()
    v0 = bm.verts.new(to_b(*p_bl))
    v1 = bm.verts.new(to_b(*p_br))
    v2 = bm.verts.new(to_b(*p_tr))
    v3 = bm.verts.new(to_b(*p_tl))
    face = bm.faces.new((v0, v1, v2, v3))
    uv_layer = bm.loops.layers.uv.verify()
    uvs = [(0.0, 0.0), (1.0, 0.0), (1.0, 1.0), (0.0, 1.0)]
    for loop, uv in zip(face.loops, uvs):
        loop[uv_layer].uv = uv
    return make_mesh_obj(name, bm, col, mat, smooth=False, auto_uv=False)


# ---------------------------------------------------------------------------
# 1. ROCKY ISLAND & COASTAL CLIFF (cliff.glb)
# ---------------------------------------------------------------------------
def stair_curve_point(t):
    """Shared curved stair path from porch (t=0) down to pier (t=1) in Three.js coords."""
    pts = [
        Vector((11.8, 10.40, 7.2)),
        Vector((13.3, 8.75, 10.6)),
        Vector((15.6, 6.65, 14.7)),
        Vector((17.8, 4.45, 18.8)),
        Vector((19.5, 2.55, 22.8)),
        Vector((20.4, 2.00, 25.8)),
    ]
    n = len(pts) - 1
    u = max(0.0, min(1.0, t)) * n
    idx = min(int(u), n - 1)
    f = u - idx
    p0 = pts[max(0, idx - 1)]
    p1 = pts[idx]
    p2 = pts[min(n, idx + 1)]
    p3 = pts[min(n, idx + 2)]
    # Catmull-Rom interpolation
    f2 = f * f
    f3 = f2 * f
    return 0.5 * (
        (2.0 * p1)
        + (-p0 + p2) * f
        + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * f2
        + (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * f3
    )


def cliff_height_at(tx, tz):
    """Deterministic rugged coastal cliff heightfield (Three.js X, Z -> Y) tailored to support architecture."""
    # Lighthouse plateau around (6.5, -6.5)
    d_lh = math.hypot((tx - 6.5) / 5.2, (tz + 6.5) / 5.2)
    h_lh = 10.5 * math.exp(-max(0.0, d_lh - 0.82) ** 2 * 1.45)

    # Keeper's house plateau around (11.2, 2.4)
    d_kh = math.hypot((tx - 11.2) / 6.8, (tz - 2.4) / 5.8)
    h_kh = 10.5 * math.exp(-max(0.0, d_kh - 0.80) ** 2 * 1.35)

    # Bay window rock shelf directly beneath bay (tx ~ 4.8..7.5, tz ~ 0..5)
    d_bay = math.hypot((tx - 6.2) / 3.8, (tz - 2.4) / 3.8)
    h_bay = 10.45 * math.exp(-max(0.0, d_bay - 0.65) ** 2 * 1.7)

    # Ridge supporting the curved stairway down to the pier
    h_stair = -4.5
    for i in range(18):
        p = stair_curve_point(i / 17.0)
        d = math.hypot(tx - p.x, tz - p.z)
        contrib = (p.y - 0.55) * math.exp(-max(0.0, d - 1.35) ** 2 / 14.0) - 3.0 * (1.0 - math.exp(-d * d / 65.0))
        if contrib > h_stair:
            h_stair = contrib

    # Dramatic western coastal crag / cliff shoulders plunging into raging sea
    d_west = math.hypot((tx - 1.0) / 5.5, (tz - 2.0) / 8.5)
    h_west = 7.2 * math.exp(-d_west * d_west * 0.85)

    # Foreground right rocky headland & pier shelf
    d_pier = math.hypot((tx - 20.5) / 5.8, (tz - 25.5) / 5.5)
    h_pier = 2.6 * math.exp(-max(0.0, d_pier - 0.5) ** 2 * 0.9)

    base = max(h_lh, h_kh, h_bay, h_stair, h_west, h_pier)

    # Smooth ocean floor falloff outside island
    r_island = math.hypot((tx - 10.5) / 17.5, (tz - 5.0) / 23.0)
    seafloor = -5.5 * (1.0 - math.exp(-r_island * r_island * 0.9))
    h = max(base, seafloor)
    if base < 0.8:
        h = base - (0.8 - base) * 1.5

    # Procedural multi-octave jagged coastal slate strata (crisp stepped shelves, NOT smooth blobs!)
    n1 = math.sin(tx * 0.37 + tz * 0.29) * math.cos(tx * 0.21 - tz * 0.43)
    n2 = math.sin(tx * 0.93 - tz * 0.77 + 1.3) * 0.55 + math.cos(tx * 1.25 + tz * 1.1) * 0.45
    ridge = (1.0 - abs(math.sin(tx * 0.58 - tz * 0.44 + n1 * 0.7))) ** 2 * 1.45
    # Terraced horizontal basalt/slate cliff shelves
    step_h = math.floor(max(0.0, h) * 0.65) / 0.65
    terrace = (step_h - h) * 0.34
    crag = (n1 * 1.25 + n2 * 0.68 + ridge * 0.95 + terrace)

    # Flatten strictly inside building footprints so nothing pokes through floors!
    in_house = (4.5 <= tx <= 15.8) and (-1.2 <= tz <= 7.4)
    in_lh = math.hypot(tx - 6.5, tz + 6.5) <= 3.6
    in_conn = (6.8 <= tx <= 10.0) and (-4.6 <= tz <= -0.3)

    if in_house or in_lh or in_conn:
        return 10.32  # cleanly beneath Y=10.50 floor slab!

    # Smoothly damp crags near buildings & stairs
    d_pad = min(
        max(0.0, math.hypot(tx - 6.5, tz + 6.5) - 3.6),
        max(0.0, max(4.5 - tx, tx - 15.8, -1.2 - tz, tz - 7.4)),
    )
    pad_blend = min(1.0, d_pad / 2.6)
    h = 10.32 * (1.0 - pad_blend) + (h + crag * (0.38 + 0.62 * pad_blend)) * pad_blend
    return max(-6.5, h)


def build_cliff(col, mats):
    """Build sculpted angular coastal slate cliff mesh + faceted rock ledges + windswept coastal grass/pines."""
    nx, nz = 120, 132
    x_min, x_max = -15.0, 32.0
    z_min, z_max = -22.0, 34.0

    bm = bmesh.new()
    verts = [[None] * nx for _ in range(nz)]
    for iz in range(nz):
        tz = z_min + (z_max - z_min) * (iz / (nz - 1))
        for ix in range(nx):
            tx = x_min + (x_max - x_min) * (ix / (nx - 1))
            ty = cliff_height_at(tx, tz)
            verts[iz][ix] = bm.verts.new(to_b(tx, ty, tz))

    for iz in range(nz - 1):
        for ix in range(nx - 1):
            v00 = verts[iz][ix]
            v10 = verts[iz][ix + 1]
            v11 = verts[iz + 1][ix + 1]
            v01 = verts[iz + 1][ix]
            bm.faces.new((v00, v01, v11, v10))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    # Use crisp shading on cliff faces so angular slate ledges catch moonlight & warm lantern light!
    make_mesh_obj("Island_Cliff_Main", bm, col, mats["rock"], smooth=False, uv_scale=0.14)

    # Sculpted ANGULAR layered coastal slate crags & jagged sea ledges (NOT smooth lumpy balls!)
    crag_specs = [
        # Western cliff stepped rock buttresses (where waves smash!)
        (-1.5, 4.2, 4.5, 4.0, 3.6, 3.2, 0.3),
        (-3.2, 2.3, 7.8, 3.8, 2.8, 3.2, -0.5),
        (-5.5, 1.3, 11.5, 3.5, 2.3, 2.9, 0.8),
        (-0.8, 5.4, -1.5, 3.6, 4.0, 3.0, -0.2),
        (-3.6, 2.4, -5.8, 3.8, 3.0, 3.4, 0.6),
        (2.0, 6.2, 8.2, 3.2, 3.4, 2.8, -0.4),
        (5.2, 5.8, 10.6, 3.4, 3.1, 3.0, 0.2),
        (8.5, 4.4, 13.5, 3.8, 2.9, 3.3, -0.6),
        (12.0, 2.7, 17.8, 4.0, 2.4, 3.5, 0.5),
        # Foreground right rocky headland & cove slabs
        (18.0, 1.2, 29.0, 4.4, 2.2, 3.6, 0.25),
        (23.5, 1.8, 25.0, 4.2, 2.6, 3.8, -0.3),
        (14.5, 0.9, 23.0, 3.4, 2.0, 3.0, 0.7),
        # Dramatic offshore sea stacks
        (-12.2, 1.0, 14.5, 4.2, 3.4, 3.5, 0.4),
        (-15.5, 0.6, 3.0, 3.6, 2.8, 3.2, -0.7),
        (-10.5, 0.8, -13.5, 4.0, 3.5, 3.4, 0.2),
        (25.0, 1.5, 13.0, 4.6, 3.4, 3.8, -0.4),
    ]
    for idx, (bx, by, bz, sx, sy, sz, yaw) in enumerate(crag_specs):
        bm_b = bmesh.new()
        # Start from cube subdivided + stepped angular strata shear -> authentic fractured coastal rock!
        bmesh.ops.create_cube(bm_b, size=1.6)
        bmesh.ops.subdivide_edges(bm_b, edges=bm_b.edges[:], cuts=3, use_grid_fill=True)
        for v in bm_b.verts:
            p = v.co
            # Angular strata facets + slanted tectonic bedding planes
            strata = math.floor((p.z + 1.0) * 3.2) * 0.08
            shear_x = p.z * 0.26
            ridge_f = abs(math.sin(p.x * 3.1 + idx * 1.7) * math.cos(p.y * 2.9 - idx))
            taper = 1.0 - max(0.0, p.z) * 0.34
            nx_v = (p.x * taper + shear_x) * sx * (0.72 + 0.34 * ridge_f + strata)
            ny_v = (p.y * taper) * sz * (0.72 + 0.30 * math.cos(p.x * 2.4 + p.z * 3.0 + idx))
            nz_v = p.z * sy * (0.82 + 0.24 * ridge_f)
            v.co = Vector((nx_v, ny_v, nz_v))
        rot_m = Euler((0, 0, yaw), "XYZ").to_matrix().to_4x4()
        bmesh.ops.transform(bm_b, matrix=rot_m, verts=bm_b.verts)
        bmesh.ops.translate(bm_b, vec=to_b(bx, by, bz), verts=bm_b.verts)
        bmesh.ops.recalc_face_normals(bm_b, faces=bm_b.faces)
        make_mesh_obj(f"Cliff_Crag_{idx:02d}", bm_b, col, mats["rock"], smooth=False, uv_scale=0.18)

    # Windswept coastal grass tufts & small gnarled cliff shrubs on upper ledges (matching Ref 1!)
    grass_spots = [
        (4.2, 6.8), (5.8, 7.8), (7.6, 8.2), (9.4, 8.4), (14.8, 7.0),
        (16.2, 4.6), (16.5, 1.8), (15.8, -1.6), (12.8, 9.6), (14.4, 12.2),
        (2.8, 4.2), (3.2, -1.0), (11.0, -3.5), (16.8, 6.8),
    ]
    for gi, (gx, gz) in enumerate(grass_spots):
        gy = cliff_height_at(gx, gz)
        if gy < 4.0:
            continue
        for bi in range(4):
            ang = bi * 1.55 + gi * 0.7
            add_box_t(
                f"Cliff_Grass_{gi}_{bi}",
                (gx + math.cos(ang) * 0.25, gy + 0.22, gz + math.sin(ang) * 0.25),
                (0.45, 0.42 + (bi % 2) * 0.16, 0.16),
                col,
                mats["coastal_grass"],
                rot_y=ang,
                rot_z=0.18,
            )

    # 2 Small Windswept Coastal Pines behind right edge of cottage (matching Ref 1 far right!)
    for pi, (px, pz, scale) in enumerate([(17.2, -1.2, 1.0), (18.4, 1.5, 0.82)]):
        py = cliff_height_at(px, pz)
        add_cyl_t(f"Cliff_PineTrunk_{pi}", (px, py - 0.3, pz), 0.14 * scale, 0.06 * scale, 2.2 * scale, 8, col, mats["wood_dark"], rot_z=-0.12)
        for tier in range(3):
            add_cyl_t(
                f"Cliff_PineCanopy_{pi}_{tier}",
                (px + 0.18 * tier, py + (1.1 + tier * 0.65) * scale, pz),
                (1.15 - tier * 0.28) * scale,
                0.08 * scale,
                1.05 * scale,
                9,
                col,
                mats["coastal_grass"],
                rot_z=-0.10,
                smooth=False,
            )


# ---------------------------------------------------------------------------
# 2. LIGHTHOUSE TOWER & CONNECTING PASSAGE (lighthouse.glb)
# ---------------------------------------------------------------------------
def build_lighthouse(col, mats):
    cx, cz = 6.5, -6.5
    base_y = 10.5

    # Heavy dark stone plinth extending deep into the cliff (Y = 8.4 -> 12.2)
    add_cyl_t("LH_Plinth", (cx, 8.4, cz), 3.35, 2.95, 3.8, 16, col, mats["stone_dark"], smooth=False, uv_scale=0.22)
    # Stone water-table collar
    add_cyl_t("LH_Collar", (cx, 12.1, cz), 3.02, 2.88, 0.35, 24, col, mats["stone_dark"], smooth=False)

    # Tapered weathered whitewashed masonry shaft (Y = 12.3 -> 30.2, height 17.9m)
    add_cyl_t("LH_Shaft", (cx, 12.3, cz), 2.84, 1.92, 17.9, 32, col, mats["plaster"], smooth=True, uv_scale=0.16)

    # Decorative stone string courses along tower
    for idx, (sy, sr) in enumerate([(18.2, 2.58), (24.2, 2.27), (29.4, 2.02)]):
        add_cyl_t(f"LH_Ring_{idx}", (cx, sy, cz), sr + 0.08, sr + 0.08, 0.24, 28, col, mats["stone_dark"], smooth=False)

    # 3 Warm-lit Recessed Tower Windows facing toward the exterior camera (-X / +Z)
    win_specs = [
        (16.8, 2.61, math.radians(-118)),
        (22.2, 2.34, math.radians(-112)),
        (26.8, 2.10, math.radians(-125)),
    ]
    for i, (wy, wr, ang) in enumerate(win_specs):
        wx = cx + math.cos(ang) * wr
        wz = cz - math.sin(ang) * wr
        yaw = ang + math.pi * 0.5
        # Dark wooden/iron frame & recessed warm glowing pane
        add_box_t(f"LH_WinFrame_{i}", (wx, wy, wz), (0.88, 1.15, 0.22), col, mats["iron"], rot_y=yaw)
        wx_in = cx + math.cos(ang) * (wr + 0.05)
        wz_in = cz - math.sin(ang) * (wr + 0.05)
        add_box_t(f"LH_WinGlow_{i}", (wx_in, wy, wz_in), (0.68, 0.94, 0.16), col, mats["glow_window_ext"], rot_y=yaw)
        # Cross mullions
        add_box_t(f"LH_WinBarV_{i}", (wx_in, wy, wz_in), (0.06, 0.96, 0.20), col, mats["iron"], rot_y=yaw)
        add_box_t(f"LH_WinBarH_{i}", (wx_in, wy, wz_in), (0.72, 0.06, 0.20), col, mats["iron"], rot_y=yaw)

    # Corbelled stone cornice & gallery deck (Y = 29.8 -> 30.8)
    add_cyl_t("LH_Corbel", (cx, 29.8, cz), 1.96, 2.74, 0.72, 24, col, mats["stone_dark"], smooth=False)
    add_cyl_t("LH_GalleryDeck", (cx, 30.52, cz), 2.78, 2.78, 0.28, 24, col, mats["iron"], smooth=False)

    # Gallery decorative brackets (12 corbels under deck)
    for i in range(12):
        a = i * (2 * math.pi / 12)
        bx = cx + math.cos(a) * 2.35
        bz = cz + math.sin(a) * 2.35
        add_box_t(f"LH_Bracket_{i}", (bx, 30.15, bz), (0.20, 0.65, 0.55), col, mats["stone_dark"], rot_y=-a + math.pi * 0.5)

    # Gallery cast-iron railing (24 posts + 2 circular rails)
    r_rail = 2.66
    for i in range(24):
        a = i * (2 * math.pi / 24)
        px = cx + math.cos(a) * r_rail
        pz = cz + math.sin(a) * r_rail
        add_cyl_t(f"LH_RailPost_{i}", (px, 30.80, pz), 0.035, 0.035, 1.12, 8, col, mats["iron"])
        a_next = (i + 1) * (2 * math.pi / 24)
        px2 = cx + math.cos(a_next) * r_rail
        pz2 = cz + math.sin(a_next) * r_rail
        add_segment_beam(f"LH_RailTop_{i}", (px, 31.88, pz), (px2, 31.88, pz2), 0.055, 0.055, col, mats["iron"])
        add_segment_beam(f"LH_RailMid_{i}", (px, 31.34, pz), (px2, 31.34, pz2), 0.04, 0.04, col, mats["iron"])

    # Lantern Room base murette (low iron wall Y = 30.8 -> 31.65)
    add_cyl_t("LH_LanternBase", (cx, 30.80, cz), 1.94, 1.92, 0.85, 24, col, mats["iron"])

    # Lantern Room Glass Cylinder (Y = 31.65 -> 34.35) + 12 dark iron astragal mullions
    add_cyl_t("LH_LanternGlass", (cx, 31.65, cz), 1.84, 1.84, 2.70, 24, col, mats["glass_clear"], smooth=True)
    for i in range(12):
        a = i * (2 * math.pi / 12)
        mx = cx + math.cos(a) * 1.87
        mz = cz + math.sin(a) * 1.87
        add_cyl_t(f"LH_Mullion_{i}", (mx, 31.60, mz), 0.045, 0.045, 2.80, 8, col, mats["iron"])
    # Horizontal glazing ring
    for i in range(12):
        a1 = i * (2 * math.pi / 12)
        a2 = (i + 1) * (2 * math.pi / 12)
        add_segment_beam(
            f"LH_GlazeRing_{i}",
            (cx + math.cos(a1) * 1.87, 33.0, cz + math.sin(a1) * 1.87),
            (cx + math.cos(a2) * 1.87, 33.0, cz + math.sin(a2) * 1.87),
            0.05, 0.05, col, mats["iron"]
        )

    # Interior Brass Fresnel Lens Drum & Glowing Core (Y = 32.1 -> 33.7)
    add_cyl_t("LH_LensPedestal", (cx, 31.60, cz), 0.72, 0.58, 0.65, 16, col, mats["brass"])
    add_cyl_t("LH_FresnelCore", (cx, 32.25, cz), 0.92, 0.92, 1.45, 16, col, mats["glow_lantern"], smooth=True)
    for r_y in (32.3, 32.98, 33.65):
        add_cyl_t(f"LH_FresnelBand_{r_y:.1f}", (cx, r_y, cz), 0.98, 0.98, 0.08, 16, col, mats["brass"])

    # Crimson/Red Copper Domed Cupola Roof + Ventilation Ball + Finial
    add_cyl_t("LH_RoofEave", (cx, 34.32, cz), 2.18, 2.02, 0.24, 24, col, mats["iron"])
    # Sculpted dome
    bm_d = bmesh.new()
    segs = 24
    rings = 8
    ring_verts = []
    for ir in range(rings + 1):
        t = ir / rings
        ang = t * (math.pi * 0.5)
        rr = 2.02 * math.cos(ang)
        yy = 34.52 + 2.05 * math.sin(ang)
        if ir == rings:
            top_v = bm_d.verts.new(to_b(cx, yy, cz))
            ring_verts.append([top_v])
        else:
            rv = []
            for s in range(segs):
                a = s * (2 * math.pi / segs)
                rv.append(bm_d.verts.new(to_b(cx + math.cos(a) * rr, yy, cz + math.sin(a) * rr)))
            ring_verts.append(rv)
    for ir in range(rings - 1):
        for s in range(segs):
            sn = (s + 1) % segs
            bm_d.faces.new((ring_verts[ir][s], ring_verts[ir][sn], ring_verts[ir + 1][sn], ring_verts[ir + 1][s]))
    top_v = ring_verts[rings][0]
    for s in range(segs):
        sn = (s + 1) % segs
        bm_d.faces.new((ring_verts[rings - 1][s], ring_verts[rings - 1][sn], top_v))
    bmesh.ops.recalc_face_normals(bm_d, faces=bm_d.faces)
    make_mesh_obj("LH_CupolaDome", bm_d, col, mats["red_roof"], smooth=True, uv_scale=0.3)

    # Vent ball & lightning rod finial
    bm_sp = bmesh.new()
    bmesh.ops.create_uvsphere(bm_sp, u_segments=14, v_segments=10, radius=0.32)
    bmesh.ops.translate(bm_sp, vec=to_b(cx, 36.80, cz), verts=bm_sp.verts)
    make_mesh_obj("LH_VentBall", bm_sp, col, mats["red_roof"], smooth=True)
    add_cyl_t("LH_Finial", (cx, 37.05, cz), 0.05, 0.015, 1.35, 10, col, mats["iron"])

    # Stone-and-timber Connecting Corridor physically linking Lighthouse to Keeper's House (-Z wall)
    add_box_t("LH_Conn_Base", (8.3, 9.6, -2.5), (2.4, 2.0, 4.2), col, mats["stone_dark"])
    add_box_t("LH_Conn_WallW", (7.25, 12.0, -2.5), (0.30, 3.0, 4.0), col, mats["wood_ext"])
    add_box_t("LH_Conn_WallE", (9.35, 12.0, -2.5), (0.30, 3.0, 4.0), col, mats["wood_ext"])
    add_box_t("LH_Conn_RoofL", (7.75, 13.75, -2.5), (1.5, 0.18, 4.4), col, mats["roof_slate"], rot_z=0.38)
    add_box_t("LH_Conn_RoofR", (8.85, 13.75, -2.5), (1.5, 0.18, 4.4), col, mats["roof_slate"], rot_z=-0.38)


# ---------------------------------------------------------------------------
# 3. KEEPER'S HOUSE — UNIFIED EXTERIOR & INTERIOR (keeper_house.glb)
# ---------------------------------------------------------------------------
def build_keeper_house(col, mats):
    """
    Exact Unified Building Plan:
      Main rectangular volume: X in [7.2, 15.2], Z in [-0.6, 5.4], floor Y = 10.50, eaves Y = 13.70, ridge Y = 15.85.
      5-panel sea-facing panoramic bay window: centered at (7.2, 10.50, 2.4), radius 2.60m projecting toward -X!
      Front covered porch (+Z): X in [8.4, 14.2], Z in [5.4, 7.3], open timber doorway at X = 11.8, Z = 5.4!
      Chimney at (7.15, 14.5..17.8, 0.30) aligned 1:1 with the interior cast-iron stove!
    """
    y0 = 10.50  # interior floor top
    y_eave = 13.72
    y_ridge = 15.85

    # --- Heavy Stone Foundation Plinth (Y = 8.4 -> 10.48) deeply anchored into cliff ---
    add_box_t("KH_Found_Main", (11.2, 9.40, 2.4), (8.3, 2.12, 6.3), col, mats["stone_dark"], uv_scale=0.22)
    # Bay foundation semi-octagon
    bay_cx, bay_cz, bay_r = 7.2, 2.4, 2.65
    bay_angles = [math.radians(d) for d in (-75, -45, -15, 15, 45, 75)]
    bay_posts = [(bay_cx - math.cos(a) * bay_r, bay_cz + math.sin(a) * bay_r) for a in bay_angles]

    bm_bf = bmesh.new()
    bot_v = [bm_bf.verts.new(to_b(bay_cx + 0.1, 8.2, bay_cz))]
    top_v = [bm_bf.verts.new(to_b(bay_cx + 0.1, y0 - 0.02, bay_cz))]
    ring_bot = []
    ring_top = []
    for px, pz in bay_posts:
        ring_bot.append(bm_bf.verts.new(to_b(px, 8.2, pz)))
        ring_top.append(bm_bf.verts.new(to_b(px, y0 - 0.02, pz)))
    for i in range(len(bay_posts) - 1):
        bm_bf.faces.new((ring_bot[i], ring_bot[i + 1], ring_top[i + 1], ring_top[i]))
        bm_bf.faces.new((top_v[0], ring_top[i], ring_top[i + 1]))
    bmesh.ops.recalc_face_normals(bm_bf, faces=bm_bf.faces)
    make_mesh_obj("KH_Found_Bay", bm_bf, col, mats["stone_dark"], smooth=False, uv_scale=0.25)

    # --- Interior Plank Floor (Main + Bay seamlessly unified at Y = 10.50) ---
    add_box_t("KH_Floor_Main", (11.2, y0 - 0.05, 2.4), (8.0, 0.10, 6.0), col, mats["wood_floor"], uv_scale=0.32)
    bm_fl = bmesh.new()
    cf = bm_fl.verts.new(to_b(bay_cx + 0.1, y0, bay_cz))
    fv = [bm_fl.verts.new(to_b(px, y0, pz)) for px, pz in bay_posts]
    for i in range(len(fv) - 1):
        bm_fl.faces.new((cf, fv[i], fv[i + 1]))
    bmesh.ops.recalc_face_normals(bm_fl, faces=bm_fl.faces)
    make_mesh_obj("KH_Floor_Bay", bm_fl, col, mats["wood_floor"], smooth=False, uv_scale=0.35)

    # --- 5-PANEL SEA-FACING PANORAMIC BAY WINDOW (-X side) ---
    sill_y = y0 + 0.92        # 11.42m (waist-high wainscoting)
    transom_y = y0 + 2.18     # 12.68m (horizontal bar across all 5 windows, matching Ref 2!)
    head_y = y_eave - 0.12    # 13.60m

    # 6 Heavy vertical timber bay corner posts (visible inside & outside)
    for i, (px, pz) in enumerate(bay_posts):
        add_box_t(f"KH_BayPost_{i}", (px, (y0 + y_eave) * 0.5, pz), (0.20, y_eave - y0, 0.20), col, mats["wood_dark"])

    # 5 Bay panels: lower timber wainscoting wall + deep windowsill + transom + header + REAL GLASS QUAD
    for i in range(5):
        p1x, p1z = bay_posts[i]
        p2x, p2z = bay_posts[i + 1]
        mx, mz = (p1x + p2x) * 0.5, (p1z + p2z) * 0.5
        dx, dz = p2x - p1x, p2z - p1z
        panel_w = math.hypot(dx, dz)
        # Normal pointing outward toward -X
        yaw = math.atan2(-dz, dx)

        # Lower solid wainscoting wall (exterior & interior thickness 0.24m)
        add_box_t(f"KH_BayWallLow_{i}", (mx, (y0 + sill_y) * 0.5, mz), (panel_w, sill_y - y0, 0.24), col, mats["wood_int"], rot_y=yaw)
        # Wide interior/exterior wooden windowsill (holds books, jars, candles just like Ref 2!)
        add_box_t(f"KH_BaySill_{i}", (mx, sill_y + 0.03, mz), (panel_w + 0.06, 0.07, 0.42), col, mats["wood_int"], rot_y=yaw)
        # Transom horizontal mullion bar
        add_box_t(f"KH_BayTransom_{i}", (mx, transom_y, mz), (panel_w, 0.08, 0.14), col, mats["wood_dark"], rot_y=yaw)
        # Top window header beam
        add_box_t(f"KH_BayHeader_{i}", (mx, head_y + 0.06, mz), (panel_w + 0.06, 0.18, 0.24), col, mats["wood_dark"], rot_y=yaw)

        # REAL RAIN-STREAKED WINDOW GLASS QUAD (exact UV 0..1 for Three.js flowing raindrop shader!)
        # Inset slightly inside posts
        ix1 = p1x + dx * 0.06
        iz1 = p1z + dz * 0.06
        ix2 = p2x - dx * 0.06
        iz2 = p2z - dz * 0.06
        add_quad_pane_t(
            f"bay_window_glass_{i}",
            (ix1, sill_y + 0.05, iz1),
            (ix2, sill_y + 0.05, iz2),
            (ix2, head_y - 0.02, iz2),
            (ix1, head_y - 0.02, iz1),
            col,
            mats["glass_rain"],
        )

    # Short tie-in walls connecting bay outer posts (0 and 5) to main rectangle corners at X=7.2
    for idx, (px, pz, cz_end) in enumerate([(bay_posts[0][0], bay_posts[0][1], -0.6), (bay_posts[5][0], bay_posts[5][1], 5.4)]):
        mx, mz = (px + 7.2) * 0.5, (pz + cz_end) * 0.5
        w = math.hypot(7.2 - px, cz_end - pz) + 0.22
        yaw = math.atan2(-(cz_end - pz), 7.2 - px)
        add_box_t(f"KH_BayWingWall_{idx}", (mx, (y0 + y_eave) * 0.5, mz), (w, y_eave - y0, 0.28), col, mats["wood_int"], rot_y=yaw)

    # --- SOLID NORTH WALL (Z = -0.6, X in [7.2, 15.2]) WITH RIGHT-HAND SIDE WINDOW & CORRIDOR DOOR ---
    # Wall segment behind stove & nautical wheel/radio (X = 7.2 -> 9.85)
    add_box_t("KH_WallN_W_Ext", (8.52, (y0 + y_eave) * 0.5, -0.68), (2.70, y_eave - y0, 0.16), col, mats["wood_ext"])
    add_box_t("KH_WallN_W_Int", (8.52, (y0 + y_eave) * 0.5, -0.52), (2.70, y_eave - y0, 0.16), col, mats["wood_int"])
    # Side rain-streaked window on North wall (X = 9.85 -> 11.45, Y = 11.45 -> 13.50) — matches right-edge window in Ref 2!
    add_box_t("KH_WallN_WinLow", (10.65, (y0 + 11.45) * 0.5, -0.60), (1.65, 11.45 - y0, 0.28), col, mats["wood_int"])
    add_box_t("KH_WallN_WinTop", (10.65, (13.50 + y_eave) * 0.5, -0.60), (1.65, y_eave - 13.50, 0.28), col, mats["wood_int"])
    add_box_t("KH_WallN_WinSill", (10.65, 11.46, -0.60), (1.72, 0.08, 0.38), col, mats["wood_dark"])
    add_box_t("KH_WallN_WinBarV", (10.65, 12.48, -0.60), (0.07, 2.05, 0.14), col, mats["wood_dark"])
    add_box_t("KH_WallN_WinBarH", (10.65, 12.60, -0.60), (1.62, 0.07, 0.14), col, mats["wood_dark"])
    add_quad_pane_t(
        "side_window_glass_N",
        (9.88, 11.48, -0.60),
        (11.42, 11.48, -0.60),
        (11.42, 13.48, -0.60),
        (9.88, 13.48, -0.60),
        col,
        mats["glass_rain"],
    )
    # Wall segment East of north window (X = 11.45 -> 15.2)
    add_box_t("KH_WallN_E_Ext", (13.32, (y0 + y_eave) * 0.5, -0.68), (3.80, y_eave - y0, 0.16), col, mats["wood_ext"])
    add_box_t("KH_WallN_E_Int", (13.32, (y0 + y_eave) * 0.5, -0.52), (3.80, y_eave - y0, 0.16), col, mats["wood_int"])

    # --- SOLID SOUTH WALL (Z = +5.4, FRONT PORCH & REAL OPEN ENTRANCE DOORWAY!) ---
    # Left segment (X = 7.2 -> 8.65)
    add_box_t("KH_WallS_L_Ext", (7.92, (y0 + y_eave) * 0.5, 5.48), (1.50, y_eave - y0, 0.16), col, mats["wood_ext"])
    add_box_t("KH_WallS_L_Int", (7.92, (y0 + y_eave) * 0.5, 5.32), (1.50, y_eave - y0, 0.16), col, mats["wood_int"])
    # Front Porch Window (X = 8.65 -> 10.15, Y = 11.45 -> 12.90)
    add_box_t("KH_WallS_WinLow", (9.40, (y0 + 11.45) * 0.5, 5.40), (1.55, 11.45 - y0, 0.28), col, mats["wood_ext"])
    add_box_t("KH_WallS_WinTop", (9.40, (12.90 + y_eave) * 0.5, 5.40), (1.55, y_eave - 12.90, 0.28), col, mats["wood_ext"])
    add_box_t("KH_WallS_WinSill", (9.40, 11.46, 5.42), (1.64, 0.08, 0.36), col, mats["wood_dark"])
    add_box_t("KH_WallS_WinBarV", (9.40, 12.18, 5.40), (0.06, 1.45, 0.12), col, mats["wood_dark"])
    add_box_t("KH_WallS_WinBarH", (9.40, 12.18, 5.40), (1.52, 0.06, 0.12), col, mats["wood_dark"])
    add_quad_pane_t(
        "porch_window_glass",
        (8.68, 11.48, 5.40),
        (10.12, 11.48, 5.40),
        (10.12, 12.88, 5.40),
        (8.68, 12.88, 5.40),
        col,
        mats["glass_rain"],
    )
    # Segment between porch window and entrance door (X = 10.15 -> 11.18)
    add_box_t("KH_WallS_M_Ext", (10.66, (y0 + y_eave) * 0.5, 5.48), (1.06, y_eave - y0, 0.16), col, mats["wood_ext"])
    add_box_t("KH_WallS_M_Int", (10.66, (y0 + y_eave) * 0.5, 5.32), (1.06, y_eave - y0, 0.16), col, mats["wood_int"])

    # REAL OPEN ENTRANCE DOORWAY at X in [11.18, 12.42] (1.24m wide!), Y in [10.50, 12.85] (2.35m tall!)
    # Header above doorway
    add_box_t("KH_WallS_DoorTop", (11.80, (12.85 + y_eave) * 0.5, 5.40), (1.30, y_eave - 12.85, 0.28), col, mats["wood_ext"])
    # Door Jambs
    add_box_t("KH_DoorJamb_L", (11.18, 11.68, 5.40), (0.10, 2.36, 0.32), col, mats["wood_dark"])
    add_box_t("KH_DoorJamb_R", (12.42, 11.68, 5.40), (0.10, 2.36, 0.32), col, mats["wood_dark"])
    add_box_t("KH_DoorHeader", (11.80, 12.86, 5.40), (1.34, 0.10, 0.32), col, mats["wood_dark"])

    # Hinged Wooden Entrance Door swung open 82° INWARD on right hinge (12.36, 5.32) — crystal-clear camera passage!
    door_ang = math.radians(-82)
    door_w = 1.14
    hinge_x, hinge_z = 12.36, 5.30
    dcx = hinge_x - math.cos(door_ang) * (door_w * 0.5)
    dcz = hinge_z + math.sin(door_ang) * (door_w * 0.5)
    add_box_t("KH_FrontDoor_Leaf", (dcx, 11.66, dcz), (door_w, 2.28, 0.08), col, mats["wood_int"], rot_y=door_ang)
    # Brass doorknob
    kx = hinge_x - math.cos(door_ang) * (door_w * 0.86)
    kz = hinge_z + math.sin(door_ang) * (door_w * 0.86)
    bm_k = bmesh.new()
    bmesh.ops.create_uvsphere(bm_k, u_segments=10, v_segments=8, radius=0.045)
    bmesh.ops.translate(bm_k, vec=to_b(kx, 11.50, kz), verts=bm_k.verts)
    make_mesh_obj("KH_DoorKnob", bm_k, col, mats["brass"], smooth=True)

    # Right segment of South wall (X = 12.42 -> 15.2)
    add_box_t("KH_WallS_R_Ext", (13.81, (y0 + y_eave) * 0.5, 5.48), (2.82, y_eave - y0, 0.16), col, mats["wood_ext"])
    add_box_t("KH_WallS_R_Int", (13.81, (y0 + y_eave) * 0.5, 5.32), (2.82, y_eave - y0, 0.16), col, mats["wood_int"])

    # --- SOLID EAST WALL (X = 15.2, Z in [-0.6, 5.4]) WITH 2 WARM GLOWING SIDE WINDOWS (Ref 1!) ---
    add_box_t("KH_WallE_Full_Ext", (15.28, (y0 + y_eave) * 0.5, 2.4), (0.16, y_eave - y0, 6.16), col, mats["wood_ext"])
    add_box_t("KH_WallE_Full_Int", (15.12, (y0 + y_eave) * 0.5, 2.4), (0.16, y_eave - y0, 6.16), col, mats["wood_int"])
    # Two warm exterior side windows matching Ref 1's right side of the cottage
    for idx, wz in enumerate([1.0, 3.6]):
        add_box_t(f"KH_EastWinFrame_{idx}", (15.36, 12.15, wz), (0.12, 1.38, 1.15), col, mats["wood_dark"])
        add_box_t(f"KH_EastWinGlow_{idx}", (15.38, 12.15, wz), (0.06, 1.18, 0.96), col, mats["glow_window_ext"])
        add_box_t(f"KH_EastWinBarV_{idx}", (15.41, 12.15, wz), (0.05, 1.22, 0.06), col, mats["wood_dark"])
        add_box_t(f"KH_EastWinBarH_{idx}", (15.41, 12.15, wz), (0.05, 0.06, 1.00), col, mats["wood_dark"])

    # --- GABLE TRIANGLES (South +Z & North -Z) + ATTIC LOFT WINDOW (Ref 1!) ---
    for tag, gz in [("South", 5.40), ("North", -0.60)]:
        bm_g = bmesh.new()
        v1 = bm_g.verts.new(to_b(7.15, y_eave, gz - 0.12))
        v2 = bm_g.verts.new(to_b(15.25, y_eave, gz - 0.12))
        v3 = bm_g.verts.new(to_b(11.20, y_ridge, gz - 0.12))
        v4 = bm_g.verts.new(to_b(7.15, y_eave, gz + 0.12))
        v5 = bm_g.verts.new(to_b(15.25, y_eave, gz + 0.12))
        v6 = bm_g.verts.new(to_b(11.20, y_ridge, gz + 0.12))
        bm_g.faces.new((v1, v2, v3))
        bm_g.faces.new((v4, v6, v5))
        bm_g.faces.new((v1, v3, v6, v4))
        bm_g.faces.new((v2, v5, v6, v3))
        bm_g.faces.new((v1, v4, v5, v2))
        bmesh.ops.recalc_face_normals(bm_g, faces=bm_g.faces)
        make_mesh_obj(f"KH_Gable_{tag}", bm_g, col, mats["wood_ext"], uv_scale=0.35)

    # Warm attic loft window on South gable (matching Ref 1!)
    add_box_t("KH_LoftWinFrame", (11.20, 14.55, 5.52), (0.96, 0.96, 0.14), col, mats["wood_dark"])
    add_box_t("KH_LoftWinGlow", (11.20, 14.55, 5.56), (0.76, 0.76, 0.08), col, mats["glow_window_ext"])
    add_box_t("KH_LoftWinBarV", (11.20, 14.55, 5.59), (0.05, 0.78, 0.06), col, mats["wood_dark"])
    add_box_t("KH_LoftWinBarH", (11.20, 14.55, 5.59), (0.78, 0.05, 0.06), col, mats["wood_dark"])

    # --- PITCHED SLATE GABLE ROOF (Main) + HIPPED OCTAGONAL BAY ROOF ---
    slope_len = math.hypot(4.65, y_ridge - y_eave + 0.30)
    slope_ang = math.atan2(y_ridge - y_eave, 4.05)
    # West roof slope (overhanging X=7.2 down to 6.55)
    add_box_t("KH_Roof_MainW", (8.88, (y_eave + y_ridge) * 0.5 - 0.08, 2.40), (slope_len, 0.22, 6.90), col, mats["roof_slate"], rot_z=slope_ang, uv_scale=0.32)
    # East roof slope (overhanging X=15.2 out to 15.85)
    add_box_t("KH_Roof_MainE", (13.52, (y_eave + y_ridge) * 0.5 - 0.08, 2.40), (slope_len, 0.22, 6.90), col, mats["roof_slate"], rot_z=-slope_ang, uv_scale=0.32)
    # Timber Ridge Cap
    add_box_t("KH_Roof_Ridge", (11.20, y_ridge + 0.08, 2.40), (0.28, 0.24, 6.98), col, mats["wood_dark"])

    # Hipped Bay Roof (covers the 5-panel bay seamlessly & creates cozy pitched wood ceiling inside!)
    apex_t = (7.75, 14.78, 2.40)
    bm_br = bmesh.new()
    v_apex_top = bm_br.verts.new(to_b(apex_t[0], apex_t[1] + 0.16, apex_t[2]))
    v_apex_bot = bm_br.verts.new(to_b(apex_t[0], apex_t[1] - 0.12, apex_t[2]))
    outer_ring_t = []
    outer_ring_b = []
    for a in bay_angles:
        ox = bay_cx - math.cos(a) * (bay_r + 0.42)
        oz = bay_cz + math.sin(a) * (bay_r + 0.42)
        outer_ring_t.append(bm_br.verts.new(to_b(ox, y_eave + 0.06, oz)))
        outer_ring_b.append(bm_br.verts.new(to_b(ox, y_eave - 0.14, oz)))
    for i in range(5):
        bm_br.faces.new((v_apex_top, outer_ring_t[i], outer_ring_t[i + 1]))
        bm_br.faces.new((v_apex_bot, outer_ring_b[i + 1], outer_ring_b[i]))
        bm_br.faces.new((outer_ring_t[i], outer_ring_b[i], outer_ring_b[i + 1], outer_ring_t[i + 1]))
    bmesh.ops.recalc_face_normals(bm_br, faces=bm_br.faces)
    make_mesh_obj("KH_Roof_Bay", bm_br, col, mats["roof_slate"], uv_scale=0.35)

    # Interior Wooden Plank Ceiling Lining over Bay & Main Room (warm dark timber!)
    bm_bc = bmesh.new()
    v_c = bm_bc.verts.new(to_b(7.75, 14.55, 2.40))
    ring_c = [bm_bc.verts.new(to_b(px, y_eave - 0.06, pz)) for px, pz in bay_posts]
    for i in range(5):
        bm_bc.faces.new((v_c, ring_c[i + 1], ring_c[i]))
    bmesh.ops.recalc_face_normals(bm_bc, faces=bm_bc.faces)
    make_mesh_obj("KH_Ceiling_BayPlanks", bm_bc, col, mats["wood_int"], uv_scale=0.4)

    # Interior Main Room Ceiling Slopes (timber underside)
    add_box_t("KH_Ceiling_MainW", (9.2, 14.55, 2.40), (4.6, 0.10, 6.0), col, mats["wood_int"], rot_z=slope_ang)
    add_box_t("KH_Ceiling_MainE", (13.2, 14.55, 2.40), (4.6, 0.10, 6.0), col, mats["wood_int"], rot_z=-slope_ang)

    # EXPOSED RADIAL HEAVY TIMBER CEILING BEAMS converging at bay center (SIGNATURE FEATURE of Ref 2!)
    beam_hub = (7.75, 14.42, 2.40)
    for i, (px, pz) in enumerate(bay_posts):
        add_segment_beam(f"KH_RadialBeam_{i}", beam_hub, (px, y_eave - 0.12, pz), 0.18, 0.22, col, mats["wood_dark"])
    # Additional radial beams toward interior rear corners
    for idx, pt in enumerate([(10.6, 13.85, -0.4), (10.6, 13.85, 5.2), (11.2, 14.85, 2.4)]):
        add_segment_beam(f"KH_RearBeam_{idx}", beam_hub, pt, 0.18, 0.22, col, mats["wood_dark"])
    # Central octagon wooden ceiling boss
    add_cyl_t("KH_CeilingBoss", (7.75, 14.24, 2.40), 0.34, 0.34, 0.22, 8, col, mats["wood_dark"], smooth=False)

    # --- VINTAGE CAGED NAUTICAL PENDANT LAMP hanging from ceiling hub (Ref 2!) ---
    lx, lz = 7.75, 2.40
    add_cyl_t("KH_PendantStem", (lx, 13.52, lz), 0.035, 0.035, 0.78, 10, col, mats["iron"])
    add_cyl_t("KH_PendantCap", (lx, 13.44, lz), 0.16, 0.08, 0.14, 14, col, mats["iron"])
    # Wide flared weathered metal shade
    add_cyl_t("KH_PendantShade", (lx, 13.22, lz), 0.42, 0.14, 0.24, 20, col, mats["copper"])
    # Warm glowing bulb & glass cage
    bm_b = bmesh.new()
    bmesh.ops.create_uvsphere(bm_b, u_segments=14, v_segments=10, radius=0.14)
    bmesh.ops.translate(bm_b, vec=to_b(lx, 13.10, lz), verts=bm_b.verts)
    make_mesh_obj("KH_PendantBulb", bm_b, col, mats["glow_lantern"], smooth=True)
    # 4 wire cage ribs
    for i in range(4):
        a = i * math.pi * 0.5
        add_segment_beam(
            f"KH_PendantCage_{i}",
            (lx + math.cos(a) * 0.16, 13.25, lz + math.sin(a) * 0.16),
            (lx + math.cos(a) * 0.10, 12.92, lz + math.sin(a) * 0.10),
            0.014, 0.014, col, mats["iron"]
        )

    # --- REAL EXTERIOR BRICK CHIMNEY aligned 1:1 with Interior Stove Stovepipe! ---
    # Stove stovepipe rises at (7.05, 10.5..15.2, 0.35) -> brick chimney emerges through roof at (7.05, 14.3..17.6, 0.35)!
    add_box_t("KH_Chimney_Shaft", (7.05, 15.90, 0.35), (0.92, 3.10, 0.92), col, mats["brick"])
    add_box_t("KH_Chimney_Crown", (7.05, 17.52, 0.35), (1.08, 0.22, 1.08), col, mats["stone_dark"])
    add_cyl_t("KH_Chimney_Pot", (7.05, 17.62, 0.35), 0.22, 0.18, 0.42, 12, col, mats["brick"])

    # --- FRONT COVERED PORCH (+Z side, X in [8.4, 14.2], Z in [5.4, 7.35], matching Ref 1!) ---
    add_box_t("KH_Porch_Deck", (11.3, 10.42, 6.38), (5.8, 0.16, 1.98), col, mats["wood_ext"])
    add_box_t("KH_Porch_Sub", (11.3, 9.60, 6.38), (5.6, 1.50, 1.85), col, mats["stone_dark"])
    # 4 Porch Timber Posts
    for idx, px in enumerate([8.55, 10.85, 12.75, 14.05]):
        add_box_t(f"KH_PorchPost_{idx}", (px, 11.72, 7.22), (0.16, 2.55, 0.16), col, mats["wood_ext"])
    # Porch Railings (leaving center X in [10.85, 12.75] open for steps!)
    add_segment_beam("KH_PorchRailL1", (8.55, 11.35, 7.22), (10.85, 11.35, 7.22), 0.08, 0.08, col, mats["wood_ext"])
    add_segment_beam("KH_PorchRailL2", (8.55, 10.92, 7.22), (10.85, 10.92, 7.22), 0.06, 0.06, col, mats["wood_ext"])
    add_segment_beam("KH_PorchRailR1", (12.75, 11.35, 7.22), (14.05, 11.35, 7.22), 0.08, 0.08, col, mats["wood_ext"])
    add_segment_beam("KH_PorchRailR2", (12.75, 10.92, 7.22), (14.05, 10.92, 7.22), 0.06, 0.06, col, mats["wood_ext"])
    add_segment_beam("KH_PorchRailSideL", (8.55, 11.35, 5.45), (8.55, 11.35, 7.22), 0.08, 0.08, col, mats["wood_ext"])
    add_segment_beam("KH_PorchRailSideR", (14.05, 11.35, 5.45), (14.05, 11.35, 7.22), 0.08, 0.08, col, mats["wood_ext"])
    # Porch Overhang Roof
    add_box_t("KH_Porch_Roof", (11.3, 13.18, 6.42), (6.2, 0.18, 2.35), col, mats["roof_slate"], rot_x=0.22)
    # Warm Hanging Porch Lantern right above entrance steps
    add_cyl_t("KH_PorchLantern_Cap", (11.80, 12.88, 6.85), 0.16, 0.06, 0.12, 12, col, mats["iron"])
    add_cyl_t("KH_PorchLantern_Glow", (11.80, 12.64, 6.85), 0.10, 0.12, 0.24, 12, col, mats["glow_lantern"])


# ---------------------------------------------------------------------------
# 4. HIGH-DETAIL INTERIOR FURNITURE & NAUTICAL PROPS (furniture.glb)
# ---------------------------------------------------------------------------
def build_furniture(col, mats):
    """
    Matches Reference Image 2 composition inside the real Keeper's House bay room:
    Interior Hero Cam: (10.55, 12.02, 2.40) looking toward (5.2, 11.85, 2.40) (-X).
    """
    y0 = 10.50

    # --- 1. WOVEN VINTAGE PERSIAN RUG under the coffee table & armchair ---
    add_box_t("Int_VintageRug", (7.85, y0 + 0.012, 2.45), (3.30, 0.024, 2.80), col, mats["rug"], rot_y=0.06, uv_scale=0.30)

    # --- 2. ROUND RUSTIC OAK COFFEE TABLE at (7.45, y0, 2.45) ---
    tx, tz = 7.45, 2.45
    table_h = 0.60
    # Thick rounded tabletop with beveled rim
    add_cyl_t("Int_TableTop", (tx, y0 + table_h - 0.055, tz), 0.68, 0.68, 0.065, 28, col, mats["wood_int"], smooth=True, uv_scale=0.6)
    add_cyl_t("Int_TableApron", (tx, y0 + table_h - 0.12, tz), 0.52, 0.52, 0.07, 20, col, mats["wood_dark"])
    # 4 Sturdy angled rustic table legs + cross stretchers
    for i in range(4):
        a = i * math.pi * 0.5 + math.pi * 0.25
        lx1, lz1 = tx + math.cos(a) * 0.42, tz + math.sin(a) * 0.42
        lx2, lz2 = tx + math.cos(a) * 0.48, tz + math.sin(a) * 0.48
        add_segment_beam(f"Int_TableLeg_{i}", (lx2, y0, lz2), (lx1, y0 + table_h - 0.06, lz1), 0.085, 0.085, col, mats["wood_int"])
    add_segment_beam("Int_TableCross1", (tx - 0.36, y0 + 0.16, tz - 0.36), (tx + 0.36, y0 + 0.16, tz + 0.36), 0.065, 0.065, col, mats["wood_dark"])
    add_segment_beam("Int_TableCross2", (tx - 0.36, y0 + 0.16, tz + 0.36), (tx + 0.36, y0 + 0.16, tz - 0.36), 0.065, 0.065, col, mats["wood_dark"])

    # --- Table Props (Y = y0 + table_h = 11.10) ---
    yt = y0 + table_h + 0.01
    # (a) Vintage Brass Hurricane Lantern in center-back of table (7.32, yt, 2.45)
    lx, lz = 7.32, 2.45
    add_cyl_t("Int_Lantern_Base", (lx, yt, lz), 0.115, 0.105, 0.085, 18, col, mats["brass"])
    add_cyl_t("Int_Lantern_Glass", (lx, yt + 0.085, lz), 0.085, 0.075, 0.22, 16, col, mats["glass_clear"])
    add_cyl_t("Int_Lantern_Flame", (lx, yt + 0.12, lz), 0.032, 0.010, 0.095, 10, col, mats["glow_lantern"])
    add_cyl_t("Int_Lantern_Cap", (lx, yt + 0.30, lz), 0.105, 0.055, 0.075, 16, col, mats["brass"])
    add_cyl_t("Int_Lantern_Ring", (lx, yt + 0.37, lz), 0.035, 0.035, 0.025, 10, col, mats["brass"])
    # Lantern guard tubes
    for side in (-1, 1):
        add_segment_beam(f"Int_LanternTube_{side}", (lx, yt + 0.06, lz + side * 0.12), (lx, yt + 0.32, lz + side * 0.09), 0.016, 0.016, col, mats["brass"])

    # (b) Steaming Ceramic Tea Mug (left side of table: 7.55, yt, 2.86)
    mx, mz = 7.55, 2.86
    add_cyl_t("Int_TeaMug_Body", (mx, yt, mz), 0.058, 0.062, 0.125, 18, col, mats["ceramic"])
    add_cyl_t("Int_TeaMug_Liquid", (mx, yt + 0.105, mz), 0.053, 0.053, 0.012, 16, col, mats["tea"])
    add_box_t("Int_TeaMug_Handle", (mx + 0.065, yt + 0.065, mz), (0.045, 0.072, 0.018), col, mats["ceramic"], bevel=0.006)

    # (c) Thick Leather-Bound Vintage Book (front-right of table: 7.62, yt, 2.18)
    add_box_t("Int_TableBook_Cover", (7.62, yt + 0.032, 2.18), (0.28, 0.064, 0.36), col, mats["leather"], rot_y=-0.28, bevel=0.008)
    add_box_t("Int_TableBook_Pages", (7.63, yt + 0.032, 2.18), (0.26, 0.048, 0.34), col, mats["pages"], rot_y=-0.28)

    # (d) Small Glass Jar Vase with White Wildflowers (back-right of table: 7.08, yt, 2.08)
    vx, vz = 7.08, 2.08
    add_cyl_t("Int_Vase_Jar", (vx, yt, vz), 0.055, 0.045, 0.12, 14, col, mats["glass_clear"])
    for fi in range(11):
        ang = fi * 0.58
        rad = 0.03 + (fi % 3) * 0.045
        fh = 0.20 + (fi % 4) * 0.035
        fx = vx + math.cos(ang) * rad
        fz = vz + math.sin(ang) * rad
        add_segment_beam(f"Int_FlowerStem_{fi}", (vx, yt + 0.04, vz), (fx, yt + fh, fz), 0.008, 0.008, col, mats["foliage"])
        bm_f = bmesh.new()
        bmesh.ops.create_icosphere(bm_f, subdivisions=1, radius=0.024)
        bmesh.ops.translate(bm_f, vec=to_b(fx, yt + fh, fz), verts=bm_f.verts)
        make_mesh_obj(f"Int_FlowerHead_{fi}", bm_f, col, mats["flower_white"], smooth=True)

    # --- 3. WORN BROWN LEATHER ARMCHAIR + PLUSH KNIT PILLOW + DRAPED PLAID BLANKET (Left-Mid: 8.55, y0, 3.88) ---
    ax, az = 8.55, 3.88
    ayaw = math.radians(142)  # Local +Z faces (+0.62, -0.79): directly showcasing open seat, knit pillow & tartan plaid blanket to viewer & fire!
    ca, sa = math.cos(ayaw), math.sin(ayaw)

    def chair_local(lx, ly, lz):
        # Local chair: +Z forward, +X right, +Y up
        wx = ax + lx * ca + lz * sa
        wz = az - lx * sa + lz * ca
        return (wx, y0 + ly, wz)

    # Turned wooden feet
    for fx, fz in [(-0.42, -0.38), (0.42, -0.38), (-0.42, 0.38), (0.42, 0.38)]:
        add_cyl_t(f"Int_ChairFoot_{fx:.1f}_{fz:.1f}", chair_local(fx, 0.0, fz), 0.048, 0.055, 0.14, 10, col, mats["wood_dark"])
    # Heavy upholstered seat base
    add_box_t("Int_ChairBase", chair_local(0, 0.26, 0.02), (1.06, 0.24, 0.98), col, mats["leather"], rot_y=ayaw, bevel=0.06)
    # Plump seat cushion
    add_box_t("Int_ChairCushion", chair_local(0, 0.45, 0.08), (0.80, 0.22, 0.80), col, mats["leather"], rot_y=ayaw, bevel=0.08)
    # Deep tilted cushioned backrest
    add_box_t("Int_ChairBack", chair_local(0, 0.80, -0.36), (1.02, 0.88, 0.28), col, mats["leather"], rot_y=ayaw, rot_x=-0.18, bevel=0.09)
    # Rolled leather armrests (left & right)
    for side, tag in [(-0.48, "L"), (0.48, "R")]:
        add_box_t(f"Int_ChairArm_{tag}", chair_local(side, 0.56, 0.02), (0.24, 0.42, 0.94), col, mats["leather"], rot_y=ayaw, bevel=0.08)

    # Plump Cable-Knit Cream Pillow nestled prominently on seat!
    add_box_t("Int_KnitPillow", chair_local(0.02, 0.70, -0.06), (0.56, 0.42, 0.20), col, mats["knit"], rot_y=ayaw + 0.14, rot_x=-0.32, bevel=0.08)

    # Lush Draped Crimson/Navy/Cream Tartan Plaid Wool Blanket cascading over backrest, armrest & front cushion (Ref 2!)
    bm_bl = bmesh.new()
    nu, nv = 16, 20
    grid_v = [[None] * nu for _ in range(nv)]
    for iv in range(nv):
        v = iv / (nv - 1)
        for iu in range(nu):
            u = iu / (nu - 1)
            lx = -0.44 + u * 0.88
            if v < 0.34:
                t = v / 0.34
                ly = 1.22 - t * 0.54
                lz = -0.26 + t * 0.18
            elif v < 0.66:
                t = (v - 0.34) / 0.32
                ly = 0.59 - 0.02 * math.sin(t * math.pi)
                lz = -0.08 + t * 0.58
            else:
                t = (v - 0.66) / 0.34
                ly = 0.57 - t * 0.48
                lz = 0.50 + t * 0.12
            fold = 0.032 * math.sin(u * 15.0 + v * 5.0) + 0.018 * math.cos(u * 22.0 - v * 7.0)
            wx, wy, wz = chair_local(lx, ly + fold, lz + abs(fold) * 0.5)
            grid_v[iv][iu] = bm_bl.verts.new(to_b(wx, wy, wz))
    for iv in range(nv - 1):
        for iu in range(nu - 1):
            bm_bl.faces.new((grid_v[iv][iu], grid_v[iv][iu + 1], grid_v[iv + 1][iu + 1], grid_v[iv + 1][iu]))
    bmesh.ops.solidify(bm_bl, geom=bm_bl.faces[:], thickness=0.026)
    bmesh.ops.recalc_face_normals(bm_bl, faces=bm_bl.faces)
    make_mesh_obj("Int_PlaidBlanket", bm_bl, col, mats["plaid"], smooth=True, uv_scale=0.95)

    # --- 4. BLACK CAST-IRON WOOD-BURNING STOVE + STOVEPIPE + KETTLE + FIREWOOD (Right-Mid: 7.05, y0, 0.38) ---
    sx, sz = 7.05, 0.38
    syaw = math.radians(58)  # Angled cleanly toward interior camera, coffee table & armchair (matching Ref 2!)
    cs, ss = math.cos(syaw), math.sin(syaw)

    def stove_local(lx, ly, lz):
        # Local stove: +Z faces room/table (toward +Z/+X)
        wx = sx + lx * cs + lz * ss
        wz = sz - lx * ss + lz * cs
        return (wx, y0 + ly, wz)

    # Dark stone fireproof hearth slab under stove
    add_box_t("Int_StoveHearth", (sx, y0 + 0.035, sz), (1.28, 0.07, 1.05), col, mats["stone_dark"], rot_y=syaw)
    # 4 Cast-iron stove legs
    for lx, lz in [(-0.36, -0.26), (0.36, -0.26), (-0.36, 0.26), (0.36, 0.26)]:
        add_box_t(f"Int_StoveLeg_{lx:.1f}_{lz:.1f}", stove_local(lx, 0.16, lz), (0.08, 0.22, 0.08), col, mats["cast_iron"], rot_y=syaw)
    # Stove ash lip & main cast-iron firebox shell (hollow front opening for live fire!)
    add_box_t("Int_StoveBase", stove_local(0, 0.29, 0.04), (0.94, 0.07, 0.72), col, mats["cast_iron"], rot_y=syaw)
    add_box_t("Int_StoveBack", stove_local(0, 0.72, -0.29), (0.88, 0.80, 0.08), col, mats["cast_iron"], rot_y=syaw)
    add_box_t("Int_StoveSideL", stove_local(-0.42, 0.72, 0.0), (0.08, 0.80, 0.62), col, mats["cast_iron"], rot_y=syaw)
    add_box_t("Int_StoveSideR", stove_local(0.42, 0.72, 0.0), (0.08, 0.80, 0.62), col, mats["cast_iron"], rot_y=syaw)
    add_box_t("Int_StoveTop", stove_local(0, 1.15, 0.0), (0.98, 0.08, 0.70), col, mats["cast_iron"], rot_y=syaw, bevel=0.015)
    # Front stove door frame around firebox window + delicate iron lattice mullion grid
    add_box_t("Int_StoveDoorL", stove_local(-0.34, 0.72, 0.30), (0.14, 0.78, 0.07), col, mats["cast_iron"], rot_y=syaw)
    add_box_t("Int_StoveDoorR", stove_local(0.34, 0.72, 0.30), (0.14, 0.78, 0.07), col, mats["cast_iron"], rot_y=syaw)
    add_box_t("Int_StoveDoorT", stove_local(0, 1.04, 0.30), (0.82, 0.14, 0.07), col, mats["cast_iron"], rot_y=syaw)
    add_box_t("Int_StoveDoorB", stove_local(0, 0.38, 0.30), (0.82, 0.14, 0.07), col, mats["cast_iron"], rot_y=syaw)
    add_box_t("Int_StoveLatticeV", stove_local(0, 0.72, 0.32), (0.025, 0.56, 0.03), col, mats["cast_iron"], rot_y=syaw)
    add_box_t("Int_StoveLatticeH", stove_local(0, 0.76, 0.32), (0.56, 0.025, 0.03), col, mats["cast_iron"], rot_y=syaw)
    # Brass door handle & glowing burning logs inside firebox!
    add_box_t("Int_StoveHandle", stove_local(0.32, 0.72, 0.36), (0.04, 0.14, 0.04), col, mats["brass"], rot_y=syaw)
    for li, (lx, ly, lz, ry) in enumerate([(-0.10, 0.48, -0.02, 0.35), (0.12, 0.50, 0.04, -0.45), (0.0, 0.56, -0.06, 0.10)]):
        add_cyl_t(f"Int_BurningLog_{li}", stove_local(lx, ly, lz), 0.055, 0.052, 0.42, 8, col, mats["ember"], rot_x=1.45, rot_y=syaw + ry)

    # Tall Black Iron Stovepipe rising straight into the ceiling & exterior chimney!
    add_cyl_t("Int_Stovepipe", (sx, y0 + 1.18, sz), 0.16, 0.16, 3.65, 18, col, mats["cast_iron"])
    add_cyl_t("Int_StovepipeCollar", (sx, y0 + 1.20, sz), 0.21, 0.19, 0.12, 18, col, mats["cast_iron"])

    # Antique Brass Kettle sitting on left side of stove top
    kx, ky, kz = stove_local(-0.24, 1.19, 0.08)
    add_cyl_t("Int_KettleBody", (kx, ky, kz), 0.12, 0.085, 0.18, 16, col, mats["copper"])
    add_cyl_t("Int_KettleLid", (kx, ky + 0.18, kz), 0.085, 0.02, 0.05, 14, col, mats["brass"])
    add_segment_beam("Int_KettleSpout", (kx + 0.08, ky + 0.08, kz + 0.04), (kx + 0.19, ky + 0.17, kz + 0.08), 0.024, 0.024, col, mats["copper"])

    # Woven Wicker Firewood Basket beside stove (6.30, y0, 1.18) filled with split firewood logs
    bx, bz = 6.30, 1.18
    add_cyl_t("Int_LogBasket", (bx, y0, bz), 0.24, 0.29, 0.36, 16, col, mats["wicker"])
    for i in range(9):
        ox = (i % 3 - 1) * 0.10 + rng.uniform(-0.02, 0.02)
        oz = (i // 3 - 1) * 0.09 + rng.uniform(-0.02, 0.02)
        oy = 0.24 + (i % 2) * 0.08
        add_cyl_t(f"Int_Firewood_{i}", (bx + ox, y0 + oy, bz + oz), 0.048, 0.045, 0.42, 8, col, mats["wood_dark"], rot_x=1.42 + rng.uniform(-0.2, 0.2), rot_y=rng.uniform(-0.4, 0.4))

    # --- 5. BRASS REFRACTOR TELESCOPE ON WOODEN TRIPOD (Back-Left near Bay Window: 6.18, y0, 3.42) ---
    tex, tez = 6.18, 3.42
    hub = (tex, y0 + 1.24, tez)
    for i in range(3):
        a = i * (2 * math.pi / 3) + 0.35
        foot = (tex + math.cos(a) * 0.42, y0, tez + math.sin(a) * 0.42)
        add_segment_beam(f"Int_TripodLeg_{i}", foot, hub, 0.032, 0.032, col, mats["wood_dark"])
    add_cyl_t("Int_TripodMount", (tex, y0 + 1.20, tez), 0.06, 0.05, 0.16, 12, col, mats["brass"])
    # Brass telescope barrel aimed out bay window toward (-X, +Y slight elevation)
    add_segment_beam("Int_TelescopeTube", (tex + 0.32, y0 + 1.24, tez + 0.12), (tex - 0.56, y0 + 1.56, tez - 0.14), 0.095, 0.095, col, mats["brass"])
    add_segment_beam("Int_TelescopeEyepiece", (tex + 0.30, y0 + 1.24, tez + 0.11), (tex + 0.48, y0 + 1.18, tez + 0.17), 0.045, 0.045, col, mats["brass"])

    # --- 6. TALL RUSTIC BOOKSHELF (Left Foreground: X = 9.0..10.3, Z = 4.68) + BOOKS + ARMILLARY + CANDLE + IVY ---
    bs_x, bs_z = 9.48, 4.62
    add_box_t("Int_Shelf_Back", (bs_x, y0 + 1.28, bs_z + 0.18), (1.42, 2.56, 0.05), col, mats["wood_dark"])
    add_box_t("Int_Shelf_SideL", (bs_x - 0.68, y0 + 1.28, bs_z), (0.07, 2.56, 0.40), col, mats["wood_int"])
    add_box_t("Int_Shelf_SideR", (bs_x + 0.68, y0 + 1.28, bs_z), (0.07, 2.56, 0.40), col, mats["wood_int"])
    shelf_ys = [y0 + 0.12, y0 + 0.62, y0 + 1.12, y0 + 1.62, y0 + 2.12, y0 + 2.54]
    for si, sy in enumerate(shelf_ys):
        add_box_t(f"Int_Shelf_Board_{si}", (bs_x, sy, bs_z), (1.36, 0.05, 0.38), col, mats["wood_int"])

    # Diverse antique books across shelves (varied colors, heights, thicknesses, occasional tilt!)
    book_palette = [
        (0.36, 0.12, 0.10, 1), (0.14, 0.22, 0.16, 1), (0.16, 0.18, 0.28, 1),
        (0.42, 0.28, 0.14, 1), (0.28, 0.18, 0.12, 1), (0.50, 0.38, 0.22, 1),
    ]
    book_mats = [make_pbr_mat(f"Mat_Book_{i}", c, roughness=0.72) for i, c in enumerate(book_palette)]
    b_idx = 0
    for si in (0, 1, 3, 4):
        cur_x = bs_x - 0.58
        while cur_x < bs_x + 0.52:
            bw = rng.uniform(0.036, 0.068)
            bh = rng.uniform(0.24, 0.36)
            bd = rng.uniform(0.18, 0.25)
            tilt = rng.uniform(-0.08, 0.08) if rng.random() < 0.22 else 0.0
            add_box_t(
                f"Int_Book_{b_idx}",
                (cur_x + bw * 0.5, shelf_ys[si] + 0.025 + bh * 0.5, bs_z - 0.02),
                (bw, bh, bd),
                col,
                book_mats[b_idx % len(book_mats)],
                rot_z=tilt,
            )
            cur_x += bw + rng.uniform(0.004, 0.015)
            b_idx += 1

    # Shelf 2 centerpiece: Glowing Glass Candle + Brass Armillary Sphere (matching Ref 2 left foreground!)
    # Candle
    add_cyl_t("Int_ShelfCandle_Jar", (bs_x - 0.22, shelf_ys[2] + 0.03, bs_z - 0.04), 0.065, 0.065, 0.16, 14, col, mats["glass_clear"])
    add_cyl_t("Int_ShelfCandle_Wax", (bs_x - 0.22, shelf_ys[2] + 0.04, bs_z - 0.04), 0.052, 0.052, 0.10, 14, col, mats["candle_wax"])
    add_cyl_t("Int_ShelfCandle_Flame", (bs_x - 0.22, shelf_ys[2] + 0.14, bs_z - 0.04), 0.018, 0.005, 0.045, 8, col, mats["glow_lantern"])
    # Brass Armillary Sphere
    arx, ary, arz = bs_x + 0.22, shelf_ys[2] + 0.24, bs_z - 0.02
    add_cyl_t("Int_Armillary_Base", (arx, shelf_ys[2] + 0.03, arz), 0.085, 0.045, 0.10, 14, col, mats["brass"])
    for ri, (rx, ry) in enumerate([(0, 0), (1.57, 0), (0.75, 0.75)]):
        bm_r = bmesh.new()
        segs = 20
        r_maj, r_min = 0.14, 0.010
        for s in range(segs):
            a1 = s * 2 * math.pi / segs
            a2 = (s + 1) * 2 * math.pi / segs
            p1 = Vector((math.cos(a1) * r_maj, math.sin(a1) * r_maj, 0))
            p2 = Vector((math.cos(a2) * r_maj, math.sin(a2) * r_maj, 0))
            e_m = Euler((rx, ry, 0), "XYZ").to_matrix()
            q1, q2 = e_m @ p1, e_m @ p2
            add_segment_beam(f"Int_ArmRing_{ri}_{s}", (arx + q1.x, ary + q1.z, arz + q1.y), (arx + q2.x, ary + q2.z, arz + q2.y), 0.012, 0.012, col, mats["brass"])

    # Cascading Lush Green Ivy Vine draping gracefully from upper-left bookshelf edge (organic leaf clusters, Ref 2!)
    for vi in range(5):
        vx0 = bs_x - 0.58 + vi * 0.13
        vine_len = 1.05 + (vi % 3) * 0.24
        for li in range(13):
            t = li / 12.0
            lx_v = vx0 - 0.07 * math.sin(t * 5.2 + vi)
            ly_v = shelf_ys[5] + 0.05 - t * vine_len
            lz_v = bs_z - 0.22 - 0.06 * math.cos(t * 4.2 + vi)
            bm_lv = bmesh.new()
            bmesh.ops.create_icosphere(bm_lv, subdivisions=1, radius=0.042)
            bmesh.ops.scale(bm_lv, vec=Vector((1.2, 0.85, 0.26)), verts=bm_lv.verts)
            rot_m = Euler((rng.uniform(-0.6, 0.6), rng.uniform(-0.6, 0.6), rng.uniform(0, 3.14)), "XYZ").to_matrix().to_4x4()
            bmesh.ops.transform(bm_lv, matrix=rot_m, verts=bm_lv.verts)
            bmesh.ops.translate(bm_lv, vec=to_b(lx_v, ly_v, lz_v), verts=bm_lv.verts)
            make_mesh_obj(f"Int_IvyLeaf_{vi}_{li}", bm_lv, col, mats["foliage"], smooth=True)

    # Extra cozy warm mini-lantern on right bay windowsill beside stove (matching Ref 2!) + second upper bookshelf candle
    add_cyl_t("Int_SillLantern_Base", (6.15, 11.47, 0.72), 0.075, 0.068, 0.06, 14, col, mats["brass"])
    add_cyl_t("Int_SillLantern_Glass", (6.15, 11.53, 0.72), 0.058, 0.052, 0.15, 12, col, mats["glass_clear"])
    add_cyl_t("Int_SillLantern_Flame", (6.15, 11.56, 0.72), 0.022, 0.008, 0.065, 8, col, mats["glow_lantern"])
    add_cyl_t("Int_SillLantern_Cap", (6.15, 11.68, 0.72), 0.072, 0.038, 0.05, 12, col, mats["brass"])
    # Second warm candle on upper shelf beside ivy
    add_cyl_t("Int_UpperCandle_Jar", (bs_x - 0.44, shelf_ys[4] + 0.03, bs_z - 0.05), 0.052, 0.052, 0.12, 12, col, mats["glass_clear"])
    add_cyl_t("Int_UpperCandle_Flame", (bs_x - 0.44, shelf_ys[4] + 0.11, bs_z - 0.05), 0.016, 0.005, 0.04, 8, col, mats["glow_lantern"])

    # Stack of vintage books & small brass spyglass on bay windowsills
    for i in range(5):
        add_box_t(f"Int_SillBook_{i}", (5.38 + i * 0.055, 11.58, 3.92 - i * 0.03), (0.048, 0.26, 0.18), col, book_mats[i % len(book_mats)], rot_y=0.52)

    # --- 7. RIGHT WALL NAUTICAL DECOR & VINTAGE RADIO SIDEBOARD (North wall Z = -0.35, X = 7.8..9.6) ---
    # Wooden Ship's Wheel mounted on north timber wall at (8.25, 12.68, -0.40)
    wx, wy, wz = 8.25, 12.68, -0.40
    add_cyl_t("Int_WheelHub", (wx, wy, wz + 0.06), 0.085, 0.085, 0.09, 12, col, mats["brass"], rot_x=math.pi * 0.5)
    for sp in range(8):
        a = sp * (math.pi * 0.25)
        add_segment_beam(
            f"Int_WheelSpoke_{sp}",
            (wx, wy, wz + 0.06),
            (wx + math.cos(a) * 0.44, wy + math.sin(a) * 0.44, wz + 0.06),
            0.032, 0.032, col, mats["wood_dark"]
        )
        a2 = (sp + 1) * (math.pi * 0.25)
        add_segment_beam(
            f"Int_WheelRim_{sp}",
            (wx + math.cos(a) * 0.30, wy + math.sin(a) * 0.30, wz + 0.06),
            (wx + math.cos(a2) * 0.30, wy + math.sin(a2) * 0.30, wz + 0.06),
            0.045, 0.045, col, mats["wood_int"]
        )

    # Brass Barometer & 2 Framed Antique Nautical Charts
    add_cyl_t("Int_Barometer", (8.82, 12.38, -0.42), 0.16, 0.16, 0.05, 18, col, mats["brass"], rot_x=math.pi * 0.5)
    add_cyl_t("Int_BarometerFace", (8.82, 12.38, -0.39), 0.13, 0.13, 0.02, 18, col, mats["pages"], rot_x=math.pi * 0.5)
    for ci, (cx_p, cy_p, cw, ch) in enumerate([(8.82, 13.08, 0.46, 0.36), (8.25, 11.96, 0.40, 0.32)]):
        add_box_t(f"Int_ChartFrame_{ci}", (cx_p, cy_p, -0.42), (cw + 0.06, ch + 0.06, 0.04), col, mats["wood_dark"])
        add_box_t(f"Int_ChartMap_{ci}", (cx_p, cy_p, -0.395), (cw, ch, 0.015), col, mats["chart"])

    # Coiled Thick Hemp Rope hanging on timber peg beside sideboard (8.72, 11.55, -0.34)
    for ri in range(4):
        rx_c = 8.66 + ri * 0.042
        for seg in range(10):
            a1 = seg * 2 * math.pi / 10
            a2 = (seg + 1) * 2 * math.pi / 10
            p1 = (rx_c + math.cos(a1) * 0.07, 11.48 + math.sin(a1) * 0.34, -0.32 + math.cos(a1) * 0.04)
            p2 = (rx_c + math.cos(a2) * 0.07, 11.48 + math.sin(a2) * 0.34, -0.32 + math.cos(a2) * 0.04)
            add_segment_beam(f"Int_RopeCoil_{ri}_{seg}", p1, p2, 0.036, 0.036, col, mats["rope"])

    # Wooden Sideboard Cabinet + Vintage Wooden Tube Radio (Right foreground: 9.55, y0, -0.05)
    add_box_t("Int_Sideboard", (9.55, y0 + 0.48, -0.05), (1.18, 0.96, 0.56), col, mats["wood_int"], bevel=0.015)
    add_box_t("Int_SideboardTop", (9.55, y0 + 0.98, -0.05), (1.26, 0.06, 0.62), col, mats["wood_dark"], bevel=0.012)
    # Vintage Tube Radio on Sideboard
    add_box_t("Int_RadioBody", (9.55, y0 + 1.15, -0.02), (0.48, 0.28, 0.24), col, mats["wood_dark"], rot_y=0.22, bevel=0.02)
    add_box_t("Int_RadioDial", (9.46, y0 + 1.17, 0.10), (0.36, 0.11, 0.03), col, mats["radio_dial"], rot_y=0.22)
    for ki in (-0.12, 0.12):
        add_cyl_t(f"Int_RadioKnob_{ki:.2f}", (9.46 + ki, y0 + 1.07, 0.11), 0.022, 0.022, 0.03, 10, col, mats["brass"], rot_x=math.pi * 0.5)

    # Weathered Wooden Crate & Brass Coal Bucket near stove/sideboard
    add_box_t("Int_WoodCrate", (8.72, y0 + 0.20, 0.02), (0.52, 0.40, 0.38), col, mats["wood_ext"], rot_y=0.14, bevel=0.01)
    add_cyl_t("Int_CoalBucket", (8.18, y0, 0.08), 0.13, 0.17, 0.28, 14, col, mats["copper"])


# ---------------------------------------------------------------------------
# 5. CURVED STAIRWAY, BOARDWALK, PIER & EXTERIOR PROPS (pier_props.glb)
# ---------------------------------------------------------------------------
def build_pier_props(col, mats):
    """Curved rustic timber/stone stairway descending from porch to ocean pier (matching Ref 1!)."""
    steps = 46
    rail_l_pts = []
    rail_r_pts = []

    for i in range(steps):
        t = i / (steps - 1)
        p = stair_curve_point(t)
        p_next = stair_curve_point(min(1.0, t + 0.025))
        tangent = Vector((p_next.x - p.x, 0.0, p_next.z - p.z))
        if tangent.length < 1e-4:
            tangent = Vector((0.3, 0.0, 1.0))
        tangent.normalize()
        # Right perpendicular in XZ
        right = Vector((tangent.z, 0.0, -tangent.x))
        yaw = math.atan2(-tangent.z, tangent.x)

        # Timber/stone stair tread (1.65m wide)
        add_box_t(f"Stair_Tread_{i:02d}", (p.x, p.y, p.z), (0.58, 0.11, 1.68), col, mats["wood_ext"], rot_y=yaw)

        # Support timber/stone piers every 4 steps extending deep into rock (ZERO floating!)
        if i % 4 == 0:
            for side in (-0.72, 0.72):
                sx = p.x + right.x * side
                sz = p.z + right.z * side
                rock_y = cliff_height_at(sx, sz)
                post_bot = min(rock_y - 1.2, p.y - 1.0)
                add_segment_beam(f"Stair_Support_{i}_{side:.1f}", (sx, post_bot, sz), (sx, p.y - 0.04, sz), 0.18, 0.18, col, mats["wood_ext"])

        # Wooden fence posts every 5 steps along both sides
        if i % 5 == 0 or i == steps - 1:
            pl = (p.x - right.x * 0.82, p.y + 1.02, p.z - right.z * 0.82)
            pr = (p.x + right.x * 0.82, p.y + 1.02, p.z + right.z * 0.82)
            rail_l_pts.append(pl)
            rail_r_pts.append(pr)
            add_segment_beam(f"Stair_PostL_{i}", (pl[0], p.y - 0.25, pl[2]), pl, 0.11, 0.11, col, mats["wood_ext"])
            add_segment_beam(f"Stair_PostR_{i}", (pr[0], p.y - 0.25, pr[2]), pr, 0.11, 0.11, col, mats["wood_ext"])

    # Connect wooden handrails smoothly between fence posts
    for side_tag, pts in [("L", rail_l_pts), ("R", rail_r_pts)]:
        for i in range(len(pts) - 1):
            p1, p2 = pts[i], pts[i + 1]
            add_segment_beam(f"Stair_RailTop_{side_tag}_{i}", (p1[0], p1[1] - 0.06, p1[2]), (p2[0], p2[1] - 0.06, p2[2]), 0.08, 0.07, col, mats["wood_ext"])
            add_segment_beam(f"Stair_RailMid_{side_tag}_{i}", (p1[0], p1[1] - 0.48, p1[2]), (p2[0], p2[1] - 0.48, p2[2]), 0.06, 0.06, col, mats["wood_ext"])

    # 5 Warm Hanging Lanterns along stairway posts (matching Ref 1 sparse golden path lights!)
    lantern_ts = [0.10, 0.34, 0.58, 0.80, 0.98]
    for li, lt in enumerate(lantern_ts):
        p = stair_curve_point(lt)
        p_next = stair_curve_point(min(1.0, lt + 0.03))
        tan = Vector((p_next.x - p.x, 0, p_next.z - p.z)).normalized()
        right = Vector((tan.z, 0, -tan.x))
        side = -0.88 if li % 2 == 0 else 0.88
        lx, ly, lz = p.x + right.x * side, p.y + 1.15, p.z + right.z * side
        add_cyl_t(f"StairLantern_Post_{li}", (lx, p.y - 0.2, lz), 0.06, 0.05, 1.50, 8, col, mats["wood_ext"])
        add_cyl_t(f"StairLantern_Glow_{li}", (lx, ly, lz), 0.11, 0.13, 0.26, 10, col, mats["glow_lantern"])
        add_cyl_t(f"StairLantern_Cap_{li}", (lx, ly + 0.26, lz), 0.18, 0.05, 0.12, 10, col, mats["iron"])

    # --- LOW SHELTERED TIMBER PIER / JETTY at (20.4, 2.0, 26.8) ---
    px, py, pz = 20.4, 2.0, 26.8
    # Deck planks
    for pi in range(14):
        add_box_t(f"Pier_Plank_{pi}", (px - 1.8 + pi * 0.28, py, pz), (0.24, 0.12, 4.2), col, mats["wood_ext"])
    # Heavy pier pilings extending deep underwater (Y = -4.5 -> 2.8)
    for bx in (-1.7, 0.0, 1.7):
        for bz in (-1.8, 0.0, 1.8):
            h_top = 2.9 if (bx < 0 and bz > 0) else 2.15
            add_cyl_t(f"Pier_Piling_{bx:.1f}_{bz:.1f}", (px + bx, -4.5, pz + bz), 0.20, 0.18, h_top + 4.5, 10, col, mats["wood_ext"])

    # Exterior Island Life Props: Wooden Crates, Barrels, Lifebuoy, Cliff Fence near Lighthouse
    add_box_t("Ext_PierCrate1", (px + 0.95, py + 0.36, pz - 0.6), (0.72, 0.60, 0.65), col, mats["wood_ext"], rot_y=0.25)
    add_box_t("Ext_PierCrate2", (px + 1.15, py + 0.28, pz + 0.25), (0.54, 0.44, 0.54), col, mats["wood_ext"], rot_y=-0.35)
    add_cyl_t("Ext_PierBarrel", (px + 0.85, py + 0.06, pz + 1.05), 0.28, 0.26, 0.78, 14, col, mats["wood_dark"])

    # Weathered Red-and-White Lifebuoy hanging on pier piling at (18.7, 2.45, 28.6)
    lfx, lfy, lfz = 18.7, 2.45, 28.78
    for seg in range(12):
        a1 = seg * 2 * math.pi / 12
        a2 = (seg + 1) * 2 * math.pi / 12
        mat_lb = mats["lifebuoy_red"] if (seg % 3 == 0) else mats["lifebuoy_white"]
        add_segment_beam(
            f"Ext_Lifebuoy_{seg}",
            (lfx + math.cos(a1) * 0.34, lfy + math.sin(a1) * 0.34, lfz),
            (lfx + math.cos(a2) * 0.34, lfy + math.sin(a2) * 0.34, lfz),
            0.11, 0.11, col, mat_lb
        )

    # Rustic cliff-edge protective fence beside lighthouse/cottage yard (matching Ref 1 left of porch!)
    fence_pts = [(3.4, 10.4, 6.2), (4.8, 10.4, 7.6), (6.8, 10.4, 8.2), (8.6, 10.4, 8.0)]
    for i, fp in enumerate(fence_pts):
        add_segment_beam(f"Ext_YardPost_{i}", (fp[0], fp[1] - 0.6, fp[2]), (fp[0], fp[1] + 1.05, fp[2]), 0.11, 0.11, col, mats["wood_ext"])
        if i < len(fence_pts) - 1:
            fp2 = fence_pts[i + 1]
            add_segment_beam(f"Ext_YardRailT_{i}", (fp[0], fp[1] + 0.92, fp[2]), (fp2[0], fp2[1] + 0.92, fp2[2]), 0.08, 0.07, col, mats["wood_ext"])
            add_segment_beam(f"Ext_YardRailM_{i}", (fp[0], fp[1] + 0.48, fp[2]), (fp2[0], fp2[1] + 0.48, fp2[2]), 0.06, 0.06, col, mats["wood_ext"])


# ---------------------------------------------------------------------------
# 6. MOORED WOODEN ROWBOAT (boat.glb — centered at origin for live wave bobbing!)
# ---------------------------------------------------------------------------
def build_boat(col, mats):
    """Build wooden clinker rowboat centered at (0, 0, 0) so Three.js animates wave heave/roll."""
    bm = bmesh.new()
    nu, nv = 18, 10  # length along X (-2.1..2.1), cross-section U-hull
    length = 4.2
    grid = [[None] * nv for _ in range(nu)]
    for iu in range(nu):
        u = (iu / (nu - 1)) * 2.0 - 1.0  # -1 stern .. +1 bow
        tx = u * (length * 0.5)
        width_scale = max(0.06, math.cos(u * math.pi * 0.48) ** 0.72)
        sheer = 0.24 * (u * u)  # raised bow & stern sheer
        for iv in range(nv):
            v = (iv / (nv - 1)) * 2.0 - 1.0  # -1 port gunwale .. +1 starboard gunwale
            tz = v * 0.78 * width_scale
            ty = -0.34 + 0.62 * (v * v) + sheer
            grid[iu][iv] = bm.verts.new(to_b(tx, ty, tz))

    for iu in range(nu - 1):
        for iv in range(nv - 1):
            bm.faces.new((grid[iu][iv], grid[iu + 1][iv], grid[iu + 1][iv + 1], grid[iu][iv + 1]))

    bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=0.065)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    make_mesh_obj("Boat_Hull", bm, col, mats["wood_ext"], smooth=True, uv_scale=0.5)

    # 3 Wooden Thwart Seats inside boat
    for ti, tx_seat in enumerate([-0.95, 0.0, 0.95]):
        w_s = 1.32 if tx_seat == 0.0 else 1.05
        add_box_t(f"Boat_Seat_{ti}", (tx_seat, 0.14, 0.0), (0.30, 0.05, w_s), col, mats["wood_int"])

    # Two Wooden Oars resting inside boat
    add_segment_beam("Boat_Oar1", (-1.1, 0.18, -0.34), (1.2, 0.20, -0.24), 0.04, 0.04, col, mats["wood_int"])
    add_segment_beam("Boat_Oar2", (-1.1, 0.18, 0.34), (1.2, 0.20, 0.24), 0.04, 0.04, col, mats["wood_int"])
    # Bow brass mooring ring
    add_cyl_t("Boat_BowPost", (1.92, 0.35, 0.0), 0.055, 0.055, 0.24, 10, col, mats["iron"])


# ---------------------------------------------------------------------------
# Export Helpers
# ---------------------------------------------------------------------------
def export_collection_glb(col, filepath):
    bpy.ops.object.select_all(action="DESELECT")
    for obj in col.objects:
        obj.select_set(True)
    if not col.objects:
        return
    bpy.context.view_layer.objects.active = col.objects[0]
    bpy.ops.export_scene.gltf(
        filepath=filepath,
        export_format="GLB",
        use_selection=True,
        export_yup=True,
        export_texcoords=True,
        export_normals=True,
        export_materials="EXPORT",
    )
    size_kb = os.path.getsize(filepath) / 1024.0
    print(f"Exported {os.path.basename(filepath)} ({len(col.objects)} objects, {size_kb:.1f} KB)")


def main():
    clear_scene()
    mats = build_materials()

    col_cliff = get_or_create_collection("01_Island_Cliff")
    col_lh = get_or_create_collection("02_Lighthouse")
    col_kh = get_or_create_collection("03_Keeper_House")
    col_furn = get_or_create_collection("04_Interior_Furniture")
    col_pier = get_or_create_collection("05_Stairs_Pier_Props")
    col_boat = get_or_create_collection("06_Moored_Boat")

    build_cliff(col_cliff, mats)
    build_lighthouse(col_lh, mats)
    build_keeper_house(col_kh, mats)
    build_furniture(col_furn, mats)
    build_pier_props(col_pier, mats)
    build_boat(col_boat, mats)

    # Pack images into .blend so the source file is 100% self-contained!
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=BLEND_PATH)
    print(f"Saved Blender source scene: {BLEND_PATH}")

    export_collection_glb(col_cliff, os.path.join(MODEL_DIR, "cliff.glb"))
    export_collection_glb(col_lh, os.path.join(MODEL_DIR, "lighthouse.glb"))
    export_collection_glb(col_kh, os.path.join(MODEL_DIR, "keeper_house.glb"))
    export_collection_glb(col_furn, os.path.join(MODEL_DIR, "furniture.glb"))
    export_collection_glb(col_pier, os.path.join(MODEL_DIR, "pier_props.glb"))
    export_collection_glb(col_boat, os.path.join(MODEL_DIR, "boat.glb"))


if __name__ == "__main__":
    main()
