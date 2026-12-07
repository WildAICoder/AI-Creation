"""Procedural-modelling helpers for the music box (Blender 5.x, run headless).

Conventions
- Units are metres; the box is ~0.32 m wide.
- Blender is Z-up, the front of the box faces -Y. glTF export converts to Y-up
  (Blender (x, y, z) -> glTF (x, z, -y)), so the front ends up at +Z in three.js.
- Every rigid body is one joined mesh parented to a pivot Empty. Animation is
  described by custom properties on the pivot (exported as glTF extras) and
  interpreted by web/src/anim/driver.js, so the two sides stay loosely coupled.
"""
import math

import bmesh
import bpy
from mathutils import Matrix, Vector

TAU = math.tau
PI = math.pi


# --------------------------------------------------------------------------- scene

def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def link(ob):
    bpy.context.scene.collection.objects.link(ob)


def empty(name, loc=(0, 0, 0), rot=(0, 0, 0), parent=None, props=None):
    ob = bpy.data.objects.new(name, None)
    ob.empty_display_size = 0.01
    link(ob)
    ob.location = loc
    ob.rotation_euler = rot
    if parent is not None:
        ob.parent = parent
    set_props(ob, props)
    return ob


def set_props(ob, props):
    if not props:
        return
    for k, v in props.items():
        ob[k] = v


def remove(ob):
    me = ob.data if ob.type == 'MESH' else None
    bpy.data.objects.remove(ob, do_unlink=True)
    if me is not None and me.users == 0:
        bpy.data.meshes.remove(me)


# --------------------------------------------------------------------------- mesh objects

def mesh_obj(name, bm, mat=None, loc=(0, 0, 0), rot=(0, 0, 0), parent=None, smooth=True, sharp=40.0):
    me = bpy.data.meshes.new(name)
    bm.normal_update()
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    link(ob)
    ob.location = loc
    ob.rotation_euler = rot
    if parent is not None:
        ob.parent = parent
    if mat is not None:
        me.materials.append(mat)
    shade(ob, smooth, sharp)
    return ob


def shade(ob, smooth=True, sharp=40.0):
    if smooth:
        ob.data.shade_smooth()
        ob.data.set_sharp_from_angle(angle=math.radians(sharp))
    else:
        ob.data.shade_flat()


def bevel_edges(bm, width, segments=2, min_angle=30.0):
    """Bevel every edge sharper than min_angle (the usual 'all hard edges' pass)."""
    if width <= 0:
        return
    ang = math.radians(min_angle)
    edges = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > ang]
    if edges:
        bmesh.ops.bevel(bm, geom=edges, offset=width, offset_type='OFFSET', segments=segments,
                        profile=0.5, affect='EDGES', clamp_overlap=True)


def bevel_object(ob, width, segments=2, min_angle=30.0, sharp=40.0):
    bm = bmesh.new()
    bm.from_mesh(ob.data)
    bevel_edges(bm, width, segments, min_angle)
    bm.normal_update()
    bm.to_mesh(ob.data)
    bm.free()
    shade(ob, True, sharp)


def box(name, size, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, parent=None, bevel=0.0, segs=2, **kw):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector(size), verts=bm.verts)
    bevel_edges(bm, bevel, segs)
    return mesh_obj(name, bm, mat, loc, rot, parent, **kw)


def cyl(name, r, h, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, parent=None, segs=32, r2=None,
        bevel=0.0, bsegs=2, cap=True, **kw):
    """Cylinder/cone along local Z, centred on its origin. r = bottom radius, r2 = top radius."""
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=cap, cap_tris=False, segments=segs,
                          radius1=r, radius2=r if r2 is None else r2, depth=h)
    bevel_edges(bm, bevel, bsegs)
    return mesh_obj(name, bm, mat, loc, rot, parent, **kw)


def cyl_x(name, r, length, loc=(0, 0, 0), mat=None, parent=None, **kw):
    return cyl(name, r, length, loc=loc, rot=(0, PI / 2, 0), mat=mat, parent=parent, **kw)


def cyl_y(name, r, length, loc=(0, 0, 0), mat=None, parent=None, **kw):
    return cyl(name, r, length, loc=loc, rot=(PI / 2, 0, 0), mat=mat, parent=parent, **kw)


def sphere(name, r, loc=(0, 0, 0), mat=None, parent=None, segs=16, rings=10, scale=(1, 1, 1),
           rot=(0, 0, 0), **kw):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=r)
    if tuple(scale) != (1, 1, 1):
        bmesh.ops.scale(bm, vec=Vector(scale), verts=bm.verts)
    return mesh_obj(name, bm, mat, loc, rot, parent, **kw)


def ico(name, r, loc=(0, 0, 0), mat=None, parent=None, sub=2, scale=(1, 1, 1), **kw):
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r)
    if tuple(scale) != (1, 1, 1):
        bmesh.ops.scale(bm, vec=Vector(scale), verts=bm.verts)
    return mesh_obj(name, bm, mat, loc, parent=parent, **kw)


def torus(name, R, r, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, parent=None, seg=48, tube=10,
          a0=0.0, a1=TAU, **kw):
    """Torus around local Z. a0..a1 gives a partial arc (open ends are capped)."""
    bm = bmesh.new()
    full = abs((a1 - a0) - TAU) < 1e-6
    count = seg if full else seg + 1
    rings = []
    for i in range(count):
        a = a0 + (a1 - a0) * i / seg
        ca, sa = math.cos(a), math.sin(a)
        rings.append([bm.verts.new(((R + r * math.cos(TAU * j / tube)) * ca,
                                    (R + r * math.cos(TAU * j / tube)) * sa,
                                    r * math.sin(TAU * j / tube))) for j in range(tube)])
    n = len(rings)
    for i in range(n if full else n - 1):
        r0, r1 = rings[i], rings[(i + 1) % n]
        for j in range(tube):
            bm.faces.new((r0[j], r1[j], r1[(j + 1) % tube], r0[(j + 1) % tube]))
    if not full:
        bm.faces.new(rings[0])
        bm.faces.new(list(reversed(rings[-1])))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return mesh_obj(name, bm, mat, loc, rot, parent, **kw)


def lathe(name, profile, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, parent=None, segs=48, **kw):
    """Revolve a (radius, z) profile around local Z. Radius 0 collapses to a pole.
    The profile runs bottom -> top for an outward-facing surface; trace it back
    down the inside (cups, bowls) to get inward-facing walls."""
    bm = bmesh.new()
    rings = []
    for r, z in profile:
        if r < 1e-7:
            rings.append([bm.verts.new((0, 0, z))])
        else:
            rings.append([bm.verts.new((r * math.cos(TAU * i / segs), r * math.sin(TAU * i / segs), z))
                          for i in range(segs)])
    for k in range(len(rings) - 1):
        A, B = rings[k], rings[k + 1]
        if len(A) == 1 and len(B) == 1:
            continue
        for i in range(segs):
            j = (i + 1) % segs
            if len(A) == 1:
                bm.faces.new((A[0], B[j], B[i]))
            elif len(B) == 1:
                bm.faces.new((A[i], A[j], B[0]))
            else:
                bm.faces.new((A[i], A[j], B[j], B[i]))
    return mesh_obj(name, bm, mat, loc, rot, parent, **kw)


def tube(name, pts, r, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, parent=None, segs=8, closed=False,
         cap=True, up=(0, 0, 1), **kw):
    """Sweep a circle of radius r along a polyline (wires, rails, pipes, chains)."""
    bm = bmesh.new()
    pts = [Vector(p) for p in pts]
    n = len(pts)
    rings = []
    prev = None
    for i in range(n):
        if closed:
            t = (pts[(i + 1) % n] - pts[i - 1]).normalized()
        else:
            t = (pts[min(i + 1, n - 1)] - pts[max(i - 1, 0)]).normalized()
        nrm = Vector(up).cross(t)
        if nrm.length < 1e-5:
            nrm = prev if prev is not None else Vector((1, 0, 0))
        nrm.normalize()
        b = t.cross(nrm).normalized()
        prev = nrm
        rings.append([bm.verts.new(pts[i] + r * (math.cos(TAU * j / segs) * nrm + math.sin(TAU * j / segs) * b))
                      for j in range(segs)])
    for i in range(n if closed else n - 1):
        r0, r1 = rings[i], rings[(i + 1) % n]
        for j in range(segs):
            bm.faces.new((r0[j], r0[(j + 1) % segs], r1[(j + 1) % segs], r1[j]))
    if cap and not closed:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])
    return mesh_obj(name, bm, mat, loc, rot, parent, **kw)


def prism(name, pts2d, depth, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, parent=None, bevel=0.0, bsegs=2, **kw):
    """Extrude a CCW polygon (local XY) along local Z, centred on z = 0."""
    bm = bmesh.new()
    bot = [bm.verts.new((x, y, -depth / 2)) for x, y in pts2d]
    top = [bm.verts.new((x, y, depth / 2)) for x, y in pts2d]
    n = len(pts2d)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((bot[i], bot[j], top[j], top[i]))
    bm.faces.new(top)
    bm.faces.new(list(reversed(bot)))
    bevel_edges(bm, bevel, bsegs)
    return mesh_obj(name, bm, mat, loc, rot, parent, **kw)


def loft(name, sections, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, parent=None, cap=True, **kw):
    """Skin a list of closed rings (each a list of 3D points, equal counts)."""
    bm = bmesh.new()
    rings = [[bm.verts.new(p) for p in s] for s in sections]
    m = len(rings[0])
    for k in range(len(rings) - 1):
        A, B = rings[k], rings[k + 1]
        for i in range(m):
            j = (i + 1) % m
            bm.faces.new((A[i], A[j], B[j], B[i]))
    if cap:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return mesh_obj(name, bm, mat, loc, rot, parent, **kw)


# --------------------------------------------------------------------------- 2D helpers

def arc_pts(cx, cy, r, a0, a1, n, ry=None):
    ry = r if ry is None else ry
    return [(cx + r * math.cos(a0 + (a1 - a0) * i / n), cy + ry * math.sin(a0 + (a1 - a0) * i / n))
            for i in range(n + 1)]


def star_pts(r_out, r_in, points=5, rot=PI / 2):
    pts = []
    for i in range(points * 2):
        r = r_out if i % 2 == 0 else r_in
        a = rot + PI * i / points
        pts.append((r * math.cos(a), r * math.sin(a)))
    return pts


# --------------------------------------------------------------------------- combining

def join(name, objs, pivot=(0, 0, 0), parent=None, sharp=40.0):
    """Merge objects that share one parent space into a single mesh whose origin is `pivot`."""
    bm = bmesh.new()
    mats = []
    piv = Vector(pivot)
    for ob in objs:
        me = ob.data
        idx = []
        for m in me.materials:
            if m not in mats:
                mats.append(m)
            idx.append(mats.index(m))
        nv, nf = len(bm.verts), len(bm.faces)
        bm.from_mesh(me)
        bm.verts.ensure_lookup_table()
        bm.faces.ensure_lookup_table()
        if idx:
            for f in bm.faces[nf:]:
                f.material_index = idx[min(f.material_index, len(idx) - 1)]
        bmesh.ops.transform(bm, matrix=Matrix.Translation(-piv) @ ob.matrix_basis, verts=bm.verts[nv:])
    me = bpy.data.meshes.new(name)
    bm.normal_update()
    bm.to_mesh(me)
    bm.free()
    for m in mats:
        me.materials.append(m)
    ob = bpy.data.objects.new(name, me)
    link(ob)
    ob.location = pivot
    if parent is not None:
        ob.parent = parent
    shade(ob, True, sharp)
    for o in objs:
        remove(o)
    return ob


def instance(name, src, loc=(0, 0, 0), rot=(0, 0, 0), parent=None, props=None):
    """Linked duplicate (shares mesh data, so glTF exports one mesh for many nodes)."""
    ob = bpy.data.objects.new(name, src.data)
    link(ob)
    ob.location = loc
    ob.rotation_euler = rot
    if parent is not None:
        ob.parent = parent
    set_props(ob, props)
    return ob


def apply_modifiers(ob):
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    old = ob.data
    ob.modifiers.clear()
    ob.data = me
    if old.users == 0:
        bpy.data.meshes.remove(old)


def boolean(ob, cutter, op='DIFFERENCE'):
    mod = ob.modifiers.new('bool', 'BOOLEAN')
    mod.operation = op
    mod.object = cutter
    try:
        mod.solver = 'EXACT'
    except TypeError:
        pass
    apply_modifiers(ob)
    remove(cutter)
    shade(ob, True)
    return ob


def box_uv(ob, scale=1.0):
    """Planar UVs per dominant axis, in metres * scale. Used for the wood grain."""
    me = ob.data
    uv = me.uv_layers[0] if me.uv_layers else me.uv_layers.new(name='UVMap')
    for poly in me.polygons:
        n = poly.normal
        ax = max(range(3), key=lambda i: abs(n[i]))
        for li in poly.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co
            if ax == 0:
                u, v = co.y, co.z
            elif ax == 1:
                u, v = co.x, co.z
            else:
                u, v = co.x, co.y
            uv.data[li].uv = (u * scale, v * scale)


def cyl_uv(ob, scale=1.0, z_planar=None):
    """UVs for turned parts: u is the arc length around local Z, v the height, so the grain
    wraps around the drum. Faces above z_planar (tops, domes) get planar UVs instead."""
    me = ob.data
    uv = me.uv_layers[0] if me.uv_layers else me.uv_layers.new(name='UVMap')
    for poly in me.polygons:
        if z_planar is not None and poly.center.z > z_planar:
            for li in poly.loop_indices:
                co = me.vertices[me.loops[li].vertex_index].co
                uv.data[li].uv = (co.x * scale, co.y * scale)
            continue
        c = poly.center
        ac = math.atan2(c.y, c.x)
        for li in poly.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co
            d = (math.atan2(co.y, co.x) - ac + PI) % TAU - PI   # unwrap against the seam at +-pi
            uv.data[li].uv = ((ac + d) * scale, co.z * scale)


def finalize_all():
    """Face-area weighted normals so that bevels shade correctly on big flat faces."""
    groups = {}
    for ob in bpy.data.objects:
        if ob.type == 'MESH':
            groups.setdefault(ob.data.name, []).append(ob)
    for obs in groups.values():
        old = obs[0].data
        name = old.name
        mod = obs[0].modifiers.new('wn', 'WEIGHTED_NORMAL')
        mod.keep_sharp = True
        mod.weight = 50
        mod.mode = 'FACE_AREA'
        apply_modifiers(obs[0])
        new = obs[0].data
        if len(obs) > 1:
            for o in obs[1:]:
                o.data = new
            bpy.data.meshes.remove(old)
        new.name = name


def stats():
    tris = 0
    for ob in bpy.data.objects:
        if ob.type == 'MESH':
            tris += sum(len(p.vertices) - 2 for p in ob.data.polygons)
    return {'objects': len(bpy.data.objects), 'meshes': len(bpy.data.meshes), 'triangles': tris}


def export_glb(path):
    import os
    os.makedirs(os.path.dirname(path), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=path, export_format='GLB', export_extras=True, export_apply=False, export_yup=True,
        export_texcoords=True, export_normals=True, export_materials='EXPORT', export_image_format='AUTO',
        export_cameras=False, export_lights=False, export_animations=False, use_selection=False)
