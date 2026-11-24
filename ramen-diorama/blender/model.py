"""Geometry helpers for the hand-assembled diorama. Units are scene meters."""
import math
import random
from pathlib import Path

import bpy
from mathutils import Vector

ROOT = Path(__file__).resolve().parent
TAU = 2 * math.pi
RNG = random.Random(214711)
COLLECTIONS = {}
GROUP = None
MATERIALS = {}
CHECKS = {}
REG = {}
BEVELED_BOXES = {}
MERGED = {}
VIEWPORT_Z = .145


def zone(name, label):
    global GROUP
    collection = bpy.data.collections.get(name) or bpy.data.collections.new(name)
    if not collection.users:
        bpy.context.scene.collection.children.link(collection)
    collection["label"] = label
    COLLECTIONS[name] = collection
    GROUP = collection
    return collection


def register(key, obj):
    REG[key] = obj
    return obj


def record(key, **data):
    CHECKS[key] = data


def link(obj):
    GROUP.objects.link(obj)
    return obj


def rgb(hexval):
    def linear(c):
        c /= 255
        return c / 12.92 if c < .04045 else ((c + .055) / 1.055) ** 2.4
    return tuple(linear(int(hexval[i:i + 2], 16)) for i in (0, 2, 4))


def mat(name, color, rough=.6, metal=0, glow=0, tex=None, coat=0, relief_strength=0, emit=None):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*rgb(color), 1)
    m.use_nodes = True
    nodes = m.node_tree.nodes
    links = m.node_tree.links
    shader = nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = m.diffuse_color
    shader.inputs["Roughness"].default_value = rough
    shader.inputs["Metallic"].default_value = metal
    shader.inputs["Coat Weight"].default_value = coat
    shader.inputs["Coat Roughness"].default_value = .28
    shader.inputs["Emission Color"].default_value = (*rgb(emit or color), 1)
    shader.inputs["Emission Strength"].default_value = glow
    if tex and (ROOT / "maps" / (tex + ".png")).exists():
        # Bake the constant tint into each albedo image so glTF can read the shader directly.
        image = bpy.data.images.load(str(ROOT / "maps" / (tex + "-" + color + ".png")), check_existing=True)
        texture = nodes.new("ShaderNodeTexImage")
        texture.image = image
        links.new(texture.outputs["Color"], shader.inputs["Base Color"])
        relief_file = ROOT / "maps" / (tex + "-normal.png")
        if relief_strength and relief_file.exists():
            relief = nodes.new("ShaderNodeTexImage")
            relief.image = bpy.data.images.load(str(relief_file), check_existing=True)
            relief.image.colorspace_settings.name = "Non-Color"
            normal = nodes.new("ShaderNodeNormalMap")
            normal.inputs["Strength"].default_value = relief_strength
            links.new(relief.outputs["Color"], normal.inputs["Color"])
            links.new(normal.outputs["Normal"], shader.inputs["Normal"])
    MATERIALS[name] = m
    return m


def palette():
    wood = [
        ("Cedar / charred", "4C2419"), ("Cedar / umber", "6F351E"),
        ("Cedar / warm grain", "A35D32"), ("Cedar / end grain", "B77B49"),
        ("Cedar / aged slat", "7F462B"), ("Cedar / floor", "5E4032"),
        ("Cedar / honey", "C79054"), ("Cedar / lacquered frame", "322019"),
        ("Cedar / midnight wall", "41302F"), ("Cedar / smoke gray", "584039"),
        ("Cedar / black stain", "30252A"), ("Cedar / plank edge", "906341"),
    ]
    for name, color in wood:
        mat(name, color, .42, tex="cedar", coat=.18, relief_strength=.47)
    for i, col in enumerate(("39464F", "464A50", "3D4C5A", "505052", "343F4B", "545658", "4C5058", "35414A")):
        mat(f"Basalt / {i+1:02}", col, .22 + i % 4 * .055, .06, coat=.41, tex="basalt", relief_strength=.45)
        mat(f"Rain-soaked basalt / {i+1:02}", col, .09 + i % 4 * .022, .09, coat=.56, tex="basalt", relief_strength=.28)
    for i, col in enumerate(("141C27", "202832", "192637", "2A3039", "141B22", "222D39", "19242F")):
        mat(f"Glazed tile / {i+1:02}", col, .21 + .048 * (i % 3), .11, coat=.31, tex="ceramic")
    for name, col, rough, metal, glow in [
        ("Mortar", "202733", .65, 0, 0), ("Grout warm", "6B5446", .66, 0, 0),
        ("Studio ground", "0B1018", .49, .19, 0), ("Curb granite", "746356", .39, 0, 0),
        ("Puddle film", "292A2C", .067, .16, 0), ("Dried rain awning", "602F34", .66, 0, 0),
        ("Wet awning edge", "873B40", .48, 0, 0),
        ("Copper edging", "AF7950", .31, .75, 0), ("Antique brass", "A77546", .39, .65, 0),
        ("Blackened iron", "24272D", .42, .65, 0), ("Brushed steel", "B7AF9F", .27, .75, 0),
        ("Rubber", "14191E", .72, 0, 0), ("Lacquer red", "A33128", .33, 0, 0),
        ("Noren vermilion", "951F27", .82, 0, 0), ("Noren fold red", "A52A2E", .80, 0, 0),
        ("Ink black", "251617", .75, 0, 0), ("Ivory ink", "F6D9AD", .56, 0, .09),
        ("Seal red", "BD3528", .59, 0, .13), ("Chalkboard", "202627", .82, 0, 0),
        ("Saffron neon", "FF562D", .40, 0, 2.7), ("Mint neon", "79F0BD", .45, 0, 1.7),
        ("Alley cyan", "71A3CA", .53, 0, .62), ("Alley violet", "C673A3", .61, 0, .62),
        ("Ceramic bone", "E2CB9F", .33, 0, 0), ("Ceramic celadon", "718477", .32, 0, 0),
        ("Ceramic red", "A34939", .32, 0, 0), ("Ceramic indigo", "274E66", .32, 0, 0),
        ("Ramen broth", "CA7639", .24, 0, 0), ("Stock", "9B5025", .20, 0, 0),
        ("Noodle dough", "F4BD76", .57, 0, 0), ("Chashu", "C48262", .59, 0, 0),
        ("Egg white", "F3DFBA", .42, 0, 0), ("Egg yolk", "F2A62D", .47, 0, 0),
        ("Nori", "355042", .78, 0, 0), ("Scallion", "8FBD4B", .61, 0, 0),
        ("Soy glass", "6B301E", .25, 0, 0), ("Pale glass", "B3A285", .22, .20, 0),
        ("Bark / dark", "3D292C", .82, 0, 0), ("Bark / warm", "5B3938", .82, 0, 0),
        ("Petal / blush", "E696A9", .61, 0, .04), ("Petal / rose", "DA6B8F", .62, 0, .03),
        ("Petal / pale", "F9B8BE", .61, 0, .06), ("Petal / tip", "F2A2B4", .61, 0, .04),
        ("Flower / dark center", "BA4C70", .66, 0, 0), ("Flower / pollen", "FFD69A", .54, 0, .12),
        ("Leaf / dark", "294833", .64, 0, 0), ("Leaf / olive", "566840", .55, 0, 0),
        ("Leaf / fresh", "799150", .48, 0, 0), ("Leaf / vein", "A29C50", .63, 0, 0),
        ("Soil", "3E2C28", .84, 0, 0), ("Terracotta", "8D493A", .68, 0, 0),
        ("Cat / ginger", "CE753C", .8, 0, 0), ("Cat / stripes", "9C4A2F", .79, 0, 0),
        ("Cat / white", "F0DBC5", .86, 0, 0), ("Cat / nose", "A75D59", .64, 0, 0),
        ("Skin / honey", "C28263", .70, 0, 0), ("Skin / pale", "D19B7D", .69, 0, 0),
        ("Skin / warm", "A46B54", .72, 0, 0), ("Face / crease", "68453B", .75, 0, 0),
        ("Hair / ink", "2D2426", .61, 0, 0), ("Hair / sheen", "473536", .63, 0, 0),
        ("Cloth / ivory", "D6CEB6", .88, 0, 0), ("Cloth / smoke blue", "394B69", .86, 0, 0),
        ("Cloth / ochre", "9F561F", .88, 0, 0), ("Cloth / moss", "58756D", .89, 0, 0),
        ("Cloth / seam", "53454A", .82, 0, 0), ("Cloth / umber", "563832", .88, 0, 0),
        ("Cloth / shadow", "272734", .85, 0, 0),
    ]:
        mat(name, col, rough, metal, glow, coat=.54 if name=="Puddle film" else .22 if name.startswith("Ceramic") else 0)
    for name, col, emission in [
        ("Washi / amber", "FFC27E", 1.72), ("Washi / lettering", "FFCF91", 1.03),
        ("Washi / red lantern", "EF682D", 1.12), ("Washi / red ribs", "A8411C", .31),
        ("Shoji / honey", "CE8C52", .26), ("Shoji / gold lit", "F9B76D", .57),
        ("Shoji / shade", "6C4232", .037), ("Lamp bulb", "FFD09A", 7.0),
    ]:
        mat(name, col, .55, glow=emission, tex=None if name == "Lamp bulb" else "paper")


def mesh(name, verts, faces, material, smooth=False, face_slots=None, batch=None, uvscale=.75, grain=None):
    if batch is not None:
        slots = (material,) if isinstance(material, str) else tuple(material)
        key = (GROUP.name, batch, slots, smooth, uvscale, grain)
        vv, ff, mm, tt = MERGED.setdefault(key, ([], [], [], []))
        start = len(vv)
        vv.extend(verts)
        ff.extend(tuple(start + i for i in f) for f in faces)
        mm.extend(face_slots if face_slots is not None else [0] * len(faces))
        tt.extend(uvs(verts, faces, uvscale, grain) if any(MATERIALS[m].node_tree.nodes.get("Image Texture") for m in slots) else [])
        return None
    data = bpy.data.meshes.new(name)
    data.from_pydata(verts, [], faces)
    data.update()
    apply_surface(data, material, smooth, face_slots, uvs(verts, faces, uvscale, grain))
    return link(bpy.data.objects.new(name, data))


def uvs(verts, faces, uvscale, grain):
    coords = []
    for face in faces:
        a, b, c = (Vector(verts[i]) for i in face[:3])
        n = (b - a).cross(c - a)
        normal = max(range(3), key=lambda i: abs(n[i]))
        axes = [i for i in range(3) if i != normal]
        if grain is not None and grain in axes and axes[1] != grain:
            axes.reverse()
        coords.extend((verts[i][axes[0]] * uvscale, verts[i][axes[1]] * uvscale) for i in face)
    return coords


def apply_surface(data, materials, smooth, face_slots, coords):
    for name in (materials,) if isinstance(materials, str) else materials:
        data.materials.append(MATERIALS[name])
    if face_slots is not None:
        data.polygons.foreach_set("material_index", face_slots)
    if smooth:
        data.polygons.foreach_set("use_smooth", [True] * len(data.polygons))
    if coords:
        uv = data.uv_layers.new(name="UVMap")
        uv.data.foreach_set("uv", [v for uv in coords for v in uv])


def finish_batches():
    for (coll, batch, slots, smooth, _, _), (vv, ff, mm, tt) in MERGED.items():
        name = f"{batch} [{slots[0]}]"
        data = bpy.data.meshes.new(name)
        data.from_pydata(vv, [], ff)
        data.update()
        apply_surface(data, slots, smooth, mm, tt)
        COLLECTIONS[coll].objects.link(bpy.data.objects.new(name, data))
    MERGED.clear()


def box_geometry(size, radius):
    key = (tuple(size), radius)
    if key in BEVELED_BOXES:
        return BEVELED_BOXES[key]
    x, y, z = (s / 2 for s in size)
    v = [(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)]
    f = [(3,2,1,0),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7)]
    if radius:
        import bmesh
        bm = bmesh.new()
        bv = [bm.verts.new(p) for p in v]
        for p in f:
            bm.faces.new([bv[i] for i in p])
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=min(radius, min(size) * .29), segments=2, affect="EDGES")
        bm.verts.index_update()
        v = [tuple(p.co) for p in bm.verts]
        f = [tuple(q.index for q in p.verts) for p in bm.faces]
        bm.free()
    BEVELED_BOXES[key] = v, f
    return v, f


def box(name, at, size, material, r=.014, angle=0, batch=None, grain=None):
    v, f = box_geometry(size, r)
    c, s = math.cos(angle), math.sin(angle)
    x, y, z = at
    p = [(x + c * a - s * b, y + s * a + c * b, z + q) for a,b,q in v]
    return mesh(name, p, f, material, batch=batch, grain=grain)


def transform_mesh(points, at, angle=0):
    c, s = math.cos(angle), math.sin(angle)
    return [(at[0] + c*x-s*y, at[1] + s*x+c*y, at[2]+z) for x,y,z in points]


def rings_mesh(rings, caps=True):
    n = len(rings[0])
    fs = []
    for k in range(len(rings)-1):
        for j in range(n):
            a = k*n+j
            b = k*n+(j+1)%n
            fs.append((a,b,b+n,a+n))
    if caps:
        fs.extend([tuple(reversed(range(n))), tuple(range((len(rings)-1)*n, len(rings)*n))])
    return [p for r in rings for p in r], fs


def sweep(name, path, radii, material, sides=10, batch=None, cap=True, scallop=0):
    pts = [Vector(p) for p in path]
    rings = []
    normal = None
    for i, p in enumerate(pts):
        direction = (pts[min(i+1,len(pts)-1)] - pts[max(0,i-1)]).normalized()
        if normal is None:
            guide = Vector((0, 0, 1)) if abs(direction.z) < .92 else Vector((0, 1, 0))
            normal = direction.cross(guide).normalized()
        normal = (normal - direction * direction.dot(normal)).normalized()
        binormal = direction.cross(normal)
        rx, ry = (radii[i],)*2 if isinstance(radii[i], (int,float)) else radii[i]
        ring = []
        for j in range(sides):
            a = TAU * j / sides
            wave = 1 + scallop * math.cos(3 * a + i * .42) + scallop * .40 * math.cos(5*a)
            ring.append(tuple(p + wave*(rx*math.cos(a)*normal + ry*math.sin(a)*binormal)))
        rings.append(ring)
    v, f = rings_mesh(rings, cap)
    return mesh(name, v, f, material, True, batch=batch)


def rod(name, a, b, radius, material, sides=10, batch=None):
    return sweep(name, [a,b], [radius,radius], material, sides, batch)


def lathe(name, at, profile, material, n=24, batch=None, axis="Z", close=False, rings_material=None):
    x,y,z = at
    cc = [(math.cos(TAU*i/n),math.sin(TAU*i/n)) for i in range(n)]
    rr = []
    for r,h in profile:
        if axis == "Z":
            rr.append([(x+r*c,y+r*s,z+h) for c,s in cc])
        elif axis == "Y":
            rr.append([(x+r*c,y-h,z+r*s) for c,s in cc])
        else:
            rr.append([(x+h,y+r*c,z+r*s) for c,s in cc])
    vv, ff = rings_mesh(rr, not close)
    if close:
        ff.extend(((len(rr)-1)*n+j,(len(rr)-1)*n+(j+1)%n,(j+1)%n,j) for j in range(n))
    slots = [k for k in rings_material for _ in range(n)] + ([] if close else [0,0]) if rings_material else None
    return mesh(name, vv, ff, material, True, face_slots=slots, batch=batch)


def sphere(name, at, scale, material, n=16, bands=9, batch=None, angle=0):
    sx,sy,sz = scale
    v = [(0,0,-sz)]
    f = []
    for i in range(1,bands):
        phi = -math.pi/2 + math.pi*i/bands
        for j in range(n):
            a = TAU*j/n
            v.append((sx*math.cos(phi)*math.cos(a),sy*math.cos(phi)*math.sin(a),sz*math.sin(phi)))
    v.append((0,0,sz))
    for j in range(n):
        k = (j+1)%n
        f.append((0,1+k,1+j))
        for i in range(bands-2):
            a = 1+i*n
            f.append((a+j,a+k,a+k+n,a+j+n))
        a = 1+(bands-2)*n
        f.append((len(v)-1,a+j,a+k))
    return mesh(name, transform_mesh(v,at,angle), f, material, True, batch=batch)


def torus(name, at, major, minor, material, n=32, cross=8, axis="Z", batch=None):
    return lathe(name, at, [(major+minor*math.cos(TAU*i/cross),minor*math.sin(TAU*i/cross)) for i in range(cross)],
                 material, n, batch, axis, True)


FONT = None
FONT_UI = None


def lettering(name, content, at, width, height, material, angle=0, latin=False, flat=False, stroke=0):
    global FONT, FONT_UI
    if FONT is None:
        paths = [ROOT / "fonts" / "Simsun.ttf", Path("C:/Windows/Fonts/simsun.ttc")]
        found = next((p for p in paths if p.exists()), None)
        if found is None:
            raise FileNotFoundError("A CJK font is required to rebuild the signs.")
        FONT = bpy.data.fonts.load(str(found))
        latin_path = Path("C:/Windows/Fonts/bahnschrift.ttf")
        FONT_UI = bpy.data.fonts.load(str(latin_path)) if latin_path.exists() else FONT
    data = bpy.data.curves.new(name,"FONT")
    data.body = content
    data.font = FONT_UI if latin else FONT
    data.align_x = "CENTER"
    data.align_y = "CENTER"
    data.space_line = .86
    data.offset = stroke
    data.resolution_u = 7
    data.extrude = .003
    data.materials.append(MATERIALS[material])
    obj = link(bpy.data.objects.new(name,data))
    obj.location = at
    obj.rotation_euler = (0 if flat else math.pi/2,0,angle)
    bpy.context.view_layer.update()
    model = bpy.data.meshes.new_from_object(obj.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    size_x = max(v.co.x for v in model.vertices) - min(v.co.x for v in model.vertices)
    size_y = max(v.co.y for v in model.vertices) - min(v.co.y for v in model.vertices)
    factor = min(width / max(size_x,.001), height / max(size_y,.001))
    xf = max(width / max(size_x,.001), factor) if "\n" not in content and not latin else factor
    xf = min(xf, factor * 1.23)
    xx = (max(v.co.x for v in model.vertices) + min(v.co.x for v in model.vertices)) * .5
    yy = (max(v.co.y for v in model.vertices) + min(v.co.y for v in model.vertices)) * .5
    for v in model.vertices:
        v.co.x = (v.co.x - xx) * xf
        v.co.y = (v.co.y - yy) * factor
    matrix = obj.matrix_world.copy()
    bpy.data.objects.remove(obj, do_unlink=True)
    bpy.data.curves.remove(data)
    result = link(bpy.data.objects.new(name, model))
    result.matrix_world = matrix
    return result


def lamp(name, at, watts, kelvin=(1,.55,.28), radius=.27):
    data = bpy.data.lights.new(name, "POINT")
    data.energy = watts
    data.color = kelvin
    data.shadow_soft_size = radius
    result = link(bpy.data.objects.new(name,data))
    result.location = at
    return result


def area(name, at, direction, watts, color, size, shape="DISK", size_y=None):
    data = bpy.data.lights.new(name,"AREA")
    data.energy = watts
    data.color = color
    data.shape = shape
    data.size = size
    if size_y is not None:
        data.size_y = size_y
    obj = link(bpy.data.objects.new(name,data))
    obj.location = at
    obj.rotation_euler = (Vector(direction)-Vector(at)).to_track_quat("-Z","Y").to_euler()
    return obj
