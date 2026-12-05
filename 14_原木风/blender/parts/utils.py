"""
Geometry, UV, bevel, and transform utilities for Blender 5.3 room construction.
Coordinate system (Blender meters):
  X: 0.0 (Left Desk Wall)  -> 2.75 (Right Sofa Wall)
  Y: 0.0 (Front Door Wall) -> 3.00 (Back Window Wall) [+0.70 bay window recess]
  Z: 0.0 (Floor)           -> 2.75 (Ceiling)
"""
import math
import bpy
import bmesh
from mathutils import Vector, Euler, Matrix


def srgb_ch(c):
    c = max(0.0, min(1.0, c))
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def srgb(r, g, b, a=1.0):
    """Convert 0-255 or 0-1 sRGB to Blender linear RGBA."""
    if r > 1.0 or g > 1.0 or b > 1.0:
        r, g, b = r / 255.0, g / 255.0, b / 255.0
    return (srgb_ch(r), srgb_ch(g), srgb_ch(b), a)


def get_or_create_collection(name, parent=None):
    if name in bpy.data.collections:
        return bpy.data.collections[name]
    col = bpy.data.collections.new(name)
    if parent is None:
        bpy.context.scene.collection.children.link(col)
    else:
        parent.children.link(col)
    return col


def link_obj(obj, col=None):
    target = col if col is not None else bpy.context.scene.collection
    if obj.name not in target.objects:
        target.objects.link(obj)
    return obj


def assign_mat(obj, mat):
    if mat is None:
        return
    if len(obj.data.materials) == 0:
        obj.data.materials.append(mat)
    else:
        obj.data.materials[0] = mat


def set_smooth(obj, smooth=True):
    mesh = obj.data
    if not hasattr(mesh, "polygons"):
        return
    vals = [smooth] * len(mesh.polygons)
    mesh.polygons.foreach_set("use_smooth", vals)
    mesh.update()


def apply_box_uv(mesh, scale=1.0):
    """Clean tri-planar cubic UV projection in world/local meters so wood/fabric never stretches."""
    bm = bmesh.new()
    bm.from_mesh(mesh)
    uv_layer = bm.loops.layers.uv.verify()
    for f in bm.faces:
        n = f.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for loop in f.loops:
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
    mesh.update()


def add_box(name, center, size, mat=None, col=None, rot=(0, 0, 0), bevel=0.0, bevel_segs=2, uv_scale=1.0, smooth=False):
    """Create a box centered at `center` with dimensions `size` (sx, sy, sz)."""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    sx, sy, sz = size
    for v in bm.verts:
        v.co.x *= sx
        v.co.y *= sy
        v.co.z *= sz
    if bevel > 0.0:
        max_b = min(sx, sy, sz) * 0.45
        bw = min(bevel, max_b)
        bmesh.ops.bevel(
            bm,
            geom=list(bm.edges),
            offset=bw,
            segments=bevel_segs,
            profile=0.5,
            affect='EDGES',
            clamp_overlap=True,
        )
    mesh = bpy.data.meshes.new(name + "_Mesh")
    bm.to_mesh(mesh)
    bm.free()
    apply_box_uv(mesh, scale=uv_scale)
    obj = bpy.data.objects.new(name, mesh)
    obj.location = Vector(center)
    obj.rotation_euler = Euler(rot, 'XYZ')
    link_obj(obj, col)
    assign_mat(obj, mat)
    set_smooth(obj, smooth or (bevel > 0.0 and bevel_segs >= 2))
    return obj


def add_box_bounds(name, x0, x1, y0, y1, z0, z1, mat=None, col=None, bevel=0.0, bevel_segs=2, uv_scale=1.0, smooth=False):
    cx = 0.5 * (x0 + x1)
    cy = 0.5 * (y0 + y1)
    cz = 0.5 * (z0 + z1)
    return add_box(
        name,
        (cx, cy, cz),
        (abs(x1 - x0), abs(y1 - y0), abs(z1 - z0)),
        mat=mat,
        col=col,
        bevel=bevel,
        bevel_segs=bevel_segs,
        uv_scale=uv_scale,
        smooth=smooth,
    )


def add_textured_quad(name, corners_bl_br_tr_tl, mat=None, col=None):
    """
    Create an exact quad from 4 world-space points: [BL, BR, TR, TL].
    UVs map cleanly: BL=(0,0), BR=(1,0), TR=(1,1), TL=(0,1).
    Normal points toward viewer when corners are ordered CCW facing the viewer!
    """
    bm = bmesh.new()
    verts = [bm.verts.new(Vector(p)) for p in corners_bl_br_tr_tl]
    face = bm.faces.new(verts)
    uv_layer = bm.loops.layers.uv.verify()
    uvs = [(0.0, 0.0), (1.0, 0.0), (1.0, 1.0), (0.0, 1.0)]
    for loop, uv in zip(face.loops, uvs):
        loop[uv_layer].uv = uv
    mesh = bpy.data.meshes.new(name + "_Mesh")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    link_obj(obj, col)
    assign_mat(obj, mat)
    return obj


def add_cylinder(name, center, radius, depth, mat=None, col=None, rot=(0, 0, 0), verts=28, radius2=None, cap=True, smooth=True, uv_scale=1.0):
    bm = bmesh.new()
    r2 = radius if radius2 is None else radius2
    bmesh.ops.create_cone(
        bm,
        cap_ends=cap,
        cap_tris=False,
        segments=verts,
        radius1=radius,
        radius2=r2,
        depth=depth,
    )
    mesh = bpy.data.meshes.new(name + "_Mesh")
    bm.to_mesh(mesh)
    bm.free()
    # Cylindrical UV unwrap (clean around circumference & height)
    bm = bmesh.new()
    bm.from_mesh(mesh)
    uv_layer = bm.loops.layers.uv.verify()
    for f in bm.faces:
        if abs(f.normal.z) > 0.85:
            for loop in f.loops:
                co = loop.vert.co
                r_max = max(radius, r2, 1e-4)
                loop[uv_layer].uv = (0.5 + co.x / (2.0 * r_max), 0.5 + co.y / (2.0 * r_max))
        else:
            for loop in f.loops:
                co = loop.vert.co
                ang = (math.atan2(co.y, co.x) / (2.0 * math.pi)) + 0.5
                v = (co.z / max(depth, 1e-4)) + 0.5
                loop[uv_layer].uv = (ang * uv_scale, v)
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    obj.location = Vector(center)
    obj.rotation_euler = Euler(rot, 'XYZ')
    link_obj(obj, col)
    assign_mat(obj, mat)
    set_smooth(obj, smooth)
    return obj


def add_sphere(name, center, radius, mat=None, col=None, scale=(1, 1, 1), segs=24, rings=16, smooth=True):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=radius)
    sx, sy, sz = scale
    for v in bm.verts:
        v.co.x *= sx
        v.co.y *= sy
        v.co.z *= sz
    mesh = bpy.data.meshes.new(name + "_Mesh")
    bm.to_mesh(mesh)
    bm.free()
    apply_box_uv(mesh, scale=2.0)
    obj = bpy.data.objects.new(name, mesh)
    obj.location = Vector(center)
    link_obj(obj, col)
    assign_mat(obj, mat)
    set_smooth(obj, smooth)
    return obj


def add_pillow(name, center, size, mat=None, col=None, rot=(0, 0, 0), puff=0.22, subdiv=3, tuft=False):
    """Plump organic cushion/pillow using subdivided superellipsoid deformation."""
    sx, sy, sz = size
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.subdivide_edges(bm, edges=list(bm.edges), cuts=subdiv * 2, use_grid_fill=True)
    for v in bm.verts:
        x, y, z = v.co.x * 2.0, v.co.y * 2.0, v.co.z * 2.0  # -1..1
        # Soft pillow puffiness: rounder corners & domed center
        r2 = x * x + y * y + z * z
        # Blend cube -> soft rounded pillow
        nx = x * (1.0 - puff * (y * y + z * z) * 0.45)
        ny = y * (1.0 - puff * (x * x + z * z) * 0.45)
        nz = z * (1.0 - puff * (x * x + y * y) * 0.35)
        # Crown dome along Z (or thickness)
        dome = (1.0 - min(1.0, (x * x + y * y) * 0.5))
        nz *= (1.0 + 0.16 * dome)
        # Optional subtle French tufting dimples on seat cushion
        if tuft and z > 0.3:
            for tx in (-0.42, 0.42):
                for ty in (-0.42, 0.42):
                    d2 = (x - tx) ** 2 + (y - ty) ** 2
                    nz -= 0.14 * math.exp(-d2 * 18.0)
        v.co.x = nx * 0.5 * sx
        v.co.y = ny * 0.5 * sy
        v.co.z = nz * 0.5 * sz
    mesh = bpy.data.meshes.new(name + "_Mesh")
    bm.to_mesh(mesh)
    bm.free()
    apply_box_uv(mesh, scale=1.8)
    obj = bpy.data.objects.new(name, mesh)
    obj.location = Vector(center)
    obj.rotation_euler = Euler(rot, 'XYZ')
    link_obj(obj, col)
    assign_mat(obj, mat)
    set_smooth(obj, True)
    return obj


def add_tube(name, points, radius=0.004, mat=None, col=None, bevel_res=6, smooth=True):
    """Smooth 3D curved tube (for PTFE filament tubes, power cords, chair frame, coiled cables)."""
    curve = bpy.data.curves.new(name + "_Curve", type='CURVE')
    curve.dimensions = '3D'
    curve.bevel_depth = radius
    curve.bevel_resolution = bevel_res
    curve.resolution_u = 16
    spline = curve.splines.new('NURBS')
    spline.points.add(len(points) - 1)
    for i, pt in enumerate(points):
        spline.points[i].co = (pt[0], pt[1], pt[2], 1.0)
    spline.use_endpoint_u = True
    spline.order_u = min(4, len(points))
    obj = bpy.data.objects.new(name, curve)
    link_obj(obj, col)
    assign_mat(obj, mat)
    # Convert curve to mesh so glTF export is guaranteed clean & exact!
    depsgraph = bpy.context.evaluated_depsgraph_get()
    eval_obj = obj.evaluated_get(depsgraph)
    mesh = bpy.data.meshes.new_from_object(eval_obj)
    mesh.name = name + "_Mesh"
    bpy.data.objects.remove(obj, do_unlink=True)
    bpy.data.curves.remove(curve, do_unlink=True)
    m_obj = bpy.data.objects.new(name, mesh)
    link_obj(m_obj, col)
    assign_mat(m_obj, mat)
    set_smooth(m_obj, smooth)
    return m_obj


def add_disc(name, center, radius, thickness=0.008, mat=None, col=None, verts=64):
    """Round rug or pad with clean planar top UV (0..1 circular fit)."""
    obj = add_cylinder(name, center, radius, thickness, mat=mat, col=col, verts=verts, smooth=True)
    return obj
