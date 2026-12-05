"""
Master Blender 5.3 scene builder for the 9m2 Warm Cream-Wood Dual Gaming Room.
Usage:
    blender --background --python blender/build_room.py
Outputs:
    - blender/gaming_room.blend
    - web/public/models/gaming_room.glb
    - blender/qa_renders/qa_*.png
"""
import os
import sys
import math
import bpy
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

from parts.materials import build_materials
from parts.architecture import build_architecture
from parts.desk_area import build_desk_area
from parts.window_and_right import build_window_and_right
from parts.utils import get_or_create_collection, srgb

QA_DIR = os.path.join(SCRIPT_DIR, "qa_renders")
GLB_PATH = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "web", "public", "models", "gaming_room.glb"))
BLEND_PATH = os.path.join(SCRIPT_DIR, "gaming_room.blend")
os.makedirs(QA_DIR, exist_ok=True)
os.makedirs(os.path.dirname(GLB_PATH), exist_ok=True)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = 'METRIC'
    scene.unit_settings.scale_length = 1.0


def setup_blender_lighting():
    col = get_or_create_collection("04_Blender_QA_Lights")

    # Bright warm-neutral interior ambient world so EEVEE QA matches reference brightness
    world = bpy.data.worlds.new("RoomWorld")
    bpy.context.scene.world = world
    world.use_nodes = True
    nt = world.node_tree
    bg = nt.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = srgb(242, 232, 220)
        bg.inputs["Strength"].default_value = 0.42

    def add_area(name, loc, target, energy, color_srgb, size_x, size_y):
        ld = bpy.data.lights.new(name, type='AREA')
        ld.energy = energy
        ld.color = srgb(*color_srgb)[:3]
        ld.shape = 'RECTANGLE'
        ld.size = size_x
        ld.size_y = size_y
        obj = bpy.data.objects.new(name, ld)
        obj.location = Vector(loc)
        direction = Vector(target) - Vector(loc)
        obj.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
        col.objects.link(obj)
        return obj

    def add_point(name, loc, energy, color_srgb, radius=0.08):
        ld = bpy.data.lights.new(name, type='POINT')
        ld.energy = energy
        ld.color = srgb(*color_srgb)[:3]
        ld.shadow_soft_size = radius
        obj = bpy.data.objects.new(name, ld)
        obj.location = Vector(loc)
        col.objects.link(obj)
        return obj

    # 1) Soft cool-white daylight flooding through bay window honeycomb blinds
    add_area("Light_WindowDaylight", (1.88, 3.70, 1.62), (1.55, 1.35, 0.85), 110.0, (226, 240, 255), 1.65, 1.80)
    # 2) Overhead warm-white balanced studio bounce (ceiling fill matching 4 spotlights)
    add_area("Light_CeilingSoft", (1.58, 1.62, 2.70), (1.58, 1.62, 0.0), 85.0, (255, 236, 214), 1.80, 2.20)
    # 3) Warm under-cabinet LED wash along 3.25m floating desk
    add_area("Light_DeskWarmStrip", (0.26, 1.62, 1.43), (0.38, 1.62, 0.76), 36.0, (255, 204, 134), 0.14, 2.95)
    # 4) Right table lamp & orange mushroom lamp warm accents
    add_point("Light_RightTableLamp", (2.96, 2.43, 0.84), 22.0, (255, 194, 118), radius=0.10)
    add_point("Light_MushroomLamp", (1.26, 3.10, 0.82), 11.0, (255, 158, 48), radius=0.06)
    # 5) Subtle front doorway fill
    add_area("Light_HallwayFill", (1.75, -0.60, 2.40), (1.75, 0.25, 0.80), 25.0, (255, 242, 228), 1.30, 0.80)


def render_qa_stills():
    scene = bpy.context.scene
    scene.render.engine = 'BLENDER_EEVEE'
    if hasattr(scene.eevee, "taa_render_samples"):
        scene.eevee.taa_render_samples = 32
    scene.render.resolution_x = 960
    scene.render.resolution_y = 1200  # 4:5 portrait matching reference photos!
    scene.render.image_settings.file_format = 'PNG'
    try:
        scene.view_settings.view_transform = 'AgX'
        scene.view_settings.look = 'AgX - Base Contrast'
    except Exception:
        scene.view_settings.view_transform = 'Standard'
    scene.view_settings.exposure = -0.05

    cam_data = bpy.data.cameras.new("QA_Camera")
    cam_obj = bpy.data.objects.new("QA_Camera", cam_data)
    scene.collection.objects.link(cam_obj)
    scene.camera = cam_obj

    views = [
        # (filename, pos, target, lens_mm, res_x, res_y)
        ("qa_01_wide.png",        (1.58, 0.16, 2.22), (1.58, 2.50, 0.94), 18.0, 900, 1200),
        ("qa_02_desk_angle.png",  (1.75, 0.30, 1.52), (0.40, 2.05, 1.15), 22.0, 900, 1200),
        ("qa_03_desk_front.png",  (2.75, 1.62, 1.32), (0.18, 1.62, 1.18), 16.5, 900, 1200),
        ("qa_05_window_3d.png",   (1.68, 1.65, 1.54), (2.48, 3.20, 0.84), 21.0, 900, 1200),
        ("qa_09_right_desk.png",  (1.38, 1.72, 1.38), (0.28, 2.66, 0.98), 26.0, 900, 1200),
        ("qa_11_doorway.png",     (1.80, -0.95, 1.40), (1.90, 2.45, 1.05), 24.0, 900, 1200),
    ]

    for fname, pos, target, lens, rx, ry in views:
        scene.render.resolution_x = rx
        scene.render.resolution_y = ry
        cam_data.lens = lens
        cam_obj.location = Vector(pos)
        direction = Vector(target) - Vector(pos)
        cam_obj.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
        scene.render.filepath = os.path.join(QA_DIR, fname)
        bpy.ops.render.render(write_still=True)
        print(f"Rendered QA still: {fname}")

    # Remove QA camera before GLB export
    bpy.data.objects.remove(cam_obj, do_unlink=True)
    bpy.data.cameras.remove(cam_data, do_unlink=True)


def export_glb():
    # Select only architectural & furniture meshes (exclude QA lights)
    bpy.ops.object.select_all(action='DESELECT')
    mesh_count = 0
    tri_count = 0
    for obj in bpy.data.objects:
        if obj.type in ('MESH', 'EMPTY'):
            obj.select_set(True)
            if obj.type == 'MESH':
                mesh_count += 1
                tri_count += sum(max(1, len(p.vertices) - 2) for p in obj.data.polygons)

    print(f"Exporting GLB: {mesh_count} meshes, ~{tri_count} triangles -> {GLB_PATH}")
    bpy.ops.export_scene.gltf(
        filepath=GLB_PATH,
        export_format='GLB',
        use_selection=True,
        export_yup=True,
        export_apply=True,
        export_texcoords=True,
        export_normals=True,
        export_materials='EXPORT',
        export_lights=False,
        export_cameras=False,
        export_image_format='AUTO',
    )
    size_mb = os.path.getsize(GLB_PATH) / (1024 * 1024)
    print(f"Exported GLB successfully: {size_mb:.2f} MB")


def main():
    clear_scene()
    M = build_materials()
    build_architecture(M)
    build_desk_area(M)
    build_window_and_right(M)
    setup_blender_lighting()

    # Pack textures into .blend so the file is completely portable
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=BLEND_PATH)
    print(f"Saved native Blender scene: {BLEND_PATH}")

    export_glb()
    if "--no-render" not in sys.argv:
        render_qa_stills()
    print("=== BLENDER BUILD COMPLETE ===")


if __name__ == "__main__":
    main()
