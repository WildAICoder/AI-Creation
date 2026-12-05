"""
Non-destructive Blender EEVEE Next renderer for FULL-BLEED 3:4 (1080x1440) and
4:3 (1440x1080) social media cover renders directly from gaming_room.blend.

Hides only the Front Entrance Wall & Sliding Door so the camera frames the warm
cream-wood room full-bleed edge-to-edge with zero black margins and zero Cycles
coplanar artifacts.
"""
import os
import bpy
from mathutils import Vector

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(BASE_DIR)
BLEND_PATH = os.path.join(BASE_DIR, "gaming_room.blend")
OUT_DIR = os.path.join(PROJECT_DIR, "outputs", "_raw")
os.makedirs(OUT_DIR, exist_ok=True)


def should_hide_front_wall(name: str) -> bool:
    """Hide Front Entrance Wall & Sliding Door so interior fills 100% of frame edge-to-edge."""
    return (
        name in ("Wall_Front_Left", "Wall_Front_Right", "Wall_Front_Header", "Baseboard_FrontLeft")
        or name.startswith("Pegboard_LeftReturn_")
        or name.startswith("LeftPeg_")
        or name.startswith("DoorFrame_")
        or name.startswith("DoorFixed_")
        or name.startswith("DoorLeaf_")
        or name == "SlidingDoor_Leaf"
    )


def make_camera(name, loc, target, lens, shift_x=0.0, shift_y=0.0):
    cam_data = bpy.data.cameras.new(name)
    cam_data.lens = lens
    cam_data.sensor_width = 36.0
    cam_data.shift_x = shift_x
    cam_data.shift_y = shift_y
    cam_data.clip_start = 0.05
    cam_data.clip_end = 100.0
    cam_obj = bpy.data.objects.new(name, cam_data)
    bpy.context.scene.collection.objects.link(cam_obj)
    cam_obj.location = Vector(loc)
    direction = Vector(target) - cam_obj.location
    cam_obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    return cam_obj


def main():
    bpy.ops.wm.open_mainfile(filepath=BLEND_PATH)
    scene = bpy.context.scene

    hidden_count = 0
    for obj in bpy.data.objects:
        if should_hide_front_wall(obj.name):
            obj.hide_render = True
            obj.hide_viewport = True
            hidden_count += 1
    print(f"Front wall hidden objects: {hidden_count}")

    # Boost hallway fill gently since front wall is open
    hall = bpy.data.objects.get("Light_HallwayFill")
    if hall and hall.type == "AREA":
        hall.data.energy = 42.0
        hall.location = Vector((1.65, -0.50, 2.15))

    scene.render.engine = "BLENDER_EEVEE"
    if hasattr(scene.eevee, "taa_render_samples"):
        scene.eevee.taa_render_samples = 64
    if hasattr(scene.eevee, "use_raytracing"):
        scene.eevee.use_raytracing = True
    scene.render.film_transparent = False
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"
    scene.render.image_settings.compression = 15

    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Base Contrast"
    scene.view_settings.exposure = -0.02
    scene.view_settings.gamma = 1.0

    # 1) 3:4 Vertical Full-Bleed Interior (1080 x 1440)
    # Dedicated diagonal eye-level portrait matching 4:3's rich framing:
    # tilts gently down to minimize empty ceiling and reveals BOTH left/right monitors,
    # McDonald's M, Porsche 911, both textured chairs, 3D printer bay, birch pegboard & sofa!
    cam_3x4 = make_camera(
        "CoverCam_3x4",
        loc=(2.35, -0.35, 1.78),
        target=(1.26, 2.12, 0.90),
        lens=16.5,
        shift_x=0.0,
        shift_y=-0.04,
    )
    scene.camera = cam_3x4
    scene.render.resolution_x = 1080
    scene.render.resolution_y = 1440
    scene.render.resolution_percentage = 100
    out_3x4 = os.path.join(OUT_DIR, "hero_3x4.png")
    scene.render.filepath = out_3x4
    bpy.ops.render.render(write_still=True)
    print(f"Rendered 3:4 full-bleed still: {out_3x4}")

    # 2) 4:3 Horizontal Full-Bleed Interior (1440 x 1080)
    cam_4x3 = make_camera(
        "CoverCam_4x3",
        loc=(2.32, -0.15, 1.72),
        target=(1.32, 2.18, 1.02),
        lens=19.8,
        shift_x=0.015,
        shift_y=-0.035,
    )
    scene.camera = cam_4x3
    scene.render.resolution_x = 1440
    scene.render.resolution_y = 1080
    scene.render.resolution_percentage = 100
    out_4x3 = os.path.join(OUT_DIR, "hero_4x3.png")
    scene.render.filepath = out_4x3
    bpy.ops.render.render(write_still=True)
    print(f"Rendered 4:3 full-bleed still: {out_4x3}")
    print("=== FULL-BLEED SOCIAL COVER RENDERS COMPLETE ===")


if __name__ == "__main__":
    main()
