"""Main Blender 5.3 scene generator, GLB asset exporter, and reference preview renderer."""

import math
import os
import random
import shutil
import sys

# Allow importing sibling modules when invoked via `blender --background --python`
HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)

import bpy
from mathutils import Euler, Vector

from scene_utils import clear_scene, get_or_create_collection, link_obj
from vehicles import build_car, build_ego_cockpit, build_ego_supercar
from environment import (
    build_gantry_sign,
    build_overpass,
    build_pine_tree,
    build_road_chunk,
    build_streetlight,
)

ROOT_DIR = os.path.dirname(HERE)
MODELS_DIR = os.path.join(ROOT_DIR, "web", "public", "models")
RENDERS_DIR = os.path.join(HERE, "renders")
WEB_RENDERS_DIR = os.path.join(ROOT_DIR, "web", "public", "renders")
BLEND_PATH = os.path.join(HERE, "highway_pov.blend")

os.makedirs(MODELS_DIR, exist_ok=True)
os.makedirs(RENDERS_DIR, exist_ok=True)
os.makedirs(WEB_RENDERS_DIR, exist_ok=True)


def collect_hierarchy(root_obj):
    objs = [root_obj]
    for child in root_obj.children_recursive:
        objs.append(child)
    return objs


def export_asset_glb(root_obj, filename):
    """Temporarily zero root transform and export hierarchy to GLB (+Y up, -Z forward)."""
    bpy.ops.object.select_all(action="DESELECT")
    orig_loc = root_obj.location.copy()
    orig_rot = root_obj.rotation_euler.copy()
    orig_scale = root_obj.scale.copy()
    orig_parent = root_obj.parent

    root_obj.parent = None
    root_obj.location = (0.0, 0.0, 0.0)
    root_obj.rotation_euler = (0.0, 0.0, 0.0)
    root_obj.scale = (1.0, 1.0, 1.0)

    objs = collect_hierarchy(root_obj)
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = root_obj

    out_path = os.path.join(MODELS_DIR, filename)
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        use_selection=True,
        export_yup=True,
        export_apply=True,
        export_materials="EXPORT",
        export_texcoords=True,
        export_normals=True,
        export_animations=False,
    )

    root_obj.parent = orig_parent
    root_obj.location = orig_loc
    root_obj.rotation_euler = orig_rot
    root_obj.scale = orig_scale
    bpy.ops.object.select_all(action="DESELECT")
    print(f"Exported GLB: {out_path}")


def ego_pos_at_time(t):
    """Exact 12s distance integral: 108 km/h (30 m/s) -> 126 km/h (35 m/s) smoothly."""
    # Speed curve: 30 + 5 * smoothstep(0, 9.5, t)
    u = max(0.0, min(1.0, t / 9.5))
    # Integrate smoothstep: u^3*(10 - 15u + 6u^2) -> integral of (3u^2 - 2u^3) is (u^3 - 0.5u^4)
    # Wait: speed(t) = 30 + 5*(3u^2 - 2u^3)
    if t <= 9.5:
        dist_accel = 9.5 * (u ** 3 - 0.5 * (u ** 4))
    else:
        dist_accel = 9.5 * 0.5 + (t - 9.5)
    return 30.0 * t + 5.0 * dist_accel


def setup_world_and_lighting(scene):
    world = bpy.data.worlds.new("SunnyBlueWorld")
    scene.world = world
    if not world.use_nodes:
        world.use_nodes = True
    nt = world.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputWorld")
    bg = nt.nodes.new("ShaderNodeBackground")
    sky = nt.nodes.new("ShaderNodeTexSky")
    sky_types = [e.identifier for e in sky.bl_rna.properties["sky_type"].enum_items]
    sky.sky_type = "MULTIPLE_SCATTERING" if "MULTIPLE_SCATTERING" in sky_types else "PREETHAM"

    # Crisp clear sunny blue sky (大晴天)
    sky.sun_disc = True
    sky.sun_size = math.radians(1.6)
    sky.sun_intensity = 1.4
    sky.sun_elevation = math.radians(36.0)
    sky.sun_rotation = math.radians(205.0)
    sky.air_density = 1.05
    sky.aerosol_density = 0.45
    sky.ozone_density = 2.0

    # Procedural layered white cumulus clouds in upper sky dome
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Generated"], sep.inputs["Vector"])

    # Clamp Z >= 0.08 to project clouds flatly across sky ceiling
    z_max = nt.nodes.new("ShaderNodeMath")
    z_max.operation = "MAXIMUM"
    z_max.inputs[1].default_value = 0.08
    nt.links.new(sep.outputs["Z"], z_max.inputs[0])

    div_x = nt.nodes.new("ShaderNodeMath")
    div_x.operation = "DIVIDE"
    nt.links.new(sep.outputs["X"], div_x.inputs[0])
    nt.links.new(z_max.outputs["Value"], div_x.inputs[1])

    div_y = nt.nodes.new("ShaderNodeMath")
    div_y.operation = "DIVIDE"
    nt.links.new(sep.outputs["Y"], div_y.inputs[0])
    nt.links.new(z_max.outputs["Value"], div_y.inputs[1])

    comb = nt.nodes.new("ShaderNodeCombineXYZ")
    nt.links.new(div_x.outputs["Value"], comb.inputs["X"])
    nt.links.new(div_y.outputs["Value"], comb.inputs["Y"])
    comb.inputs["Z"].default_value = 0.0

    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 0.42
    noise.inputs["Detail"].default_value = 8.0
    noise.inputs["Roughness"].default_value = 0.58
    nt.links.new(comb.outputs["Vector"], noise.inputs["Vector"])

    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.52
    ramp.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
    ramp.color_ramp.elements[1].position = 0.74
    ramp.color_ramp.elements[1].color = (0.88, 0.88, 0.88, 1.0)
    nt.links.new(noise.outputs["Fac"], ramp.inputs["Fac"])

    # Fade clouds out cleanly near horizon (Z < 0.06)
    horiz_ramp = nt.nodes.new("ShaderNodeValToRGB")
    horiz_ramp.color_ramp.elements[0].position = 0.02
    horiz_ramp.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
    horiz_ramp.color_ramp.elements[1].position = 0.16
    horiz_ramp.color_ramp.elements[1].color = (1.0, 1.0, 1.0, 1.0)
    nt.links.new(sep.outputs["Z"], horiz_ramp.inputs["Fac"])

    cloud_mask = nt.nodes.new("ShaderNodeMath")
    cloud_mask.operation = "MULTIPLY"
    nt.links.new(ramp.outputs["Color"], cloud_mask.inputs[0])
    nt.links.new(horiz_ramp.outputs["Color"], cloud_mask.inputs[1])

    # Scale sky brightness down to match balanced daylight exposure, then blend white clouds
    sky_scale = nt.nodes.new("ShaderNodeVectorMath")
    sky_scale.operation = "SCALE"
    sky_scale.inputs["Scale"].default_value = 0.14
    nt.links.new(sky.outputs["Color"], sky_scale.inputs[0])

    mix_sky = nt.nodes.new("ShaderNodeMix")
    mix_sky.data_type = "RGBA"
    mix_sky.inputs[7].default_value = (1.35, 1.38, 1.42, 1.0)
    nt.links.new(cloud_mask.outputs["Value"], mix_sky.inputs[0])
    nt.links.new(sky_scale.outputs["Vector"], mix_sky.inputs[6])

    bg.inputs["Strength"].default_value = 1.0
    nt.links.new(mix_sky.outputs[2], bg.inputs["Color"])
    nt.links.new(bg.outputs["Background"], out.inputs["Surface"])

    # Bright crisp daylight sun casting clean diagonal shadows
    sun_data = bpy.data.lights.new("DaylightSun", type="SUN")
    sun_data.energy = 3.2
    sun_data.color = (1.0, 0.96, 0.90)
    sun_data.angle = math.radians(1.2)
    sun_obj = bpy.data.objects.new("DaylightSun", sun_data)
    sun_dir_to_sky = Vector((-math.sin(math.radians(24.0)) * math.cos(math.radians(36.0)),
                              math.cos(math.radians(24.0)) * math.cos(math.radians(36.0)),
                              math.sin(math.radians(36.0)))).normalized()
    ray_dir = -sun_dir_to_sky
    sun_obj.rotation_euler = ray_dir.to_track_quat("-Z", "Y").to_euler()
    sun_obj.location = (0.0, 150.0, 80.0)
    scene.collection.objects.link(sun_obj)


def setup_compositor(scene):
    """Enable AgX color management calibrated for crisp sunny daylight."""
    scene.view_settings.view_transform = "AgX" if "AgX" in [e.identifier for e in scene.view_settings.bl_rna.properties["view_transform"].enum_items] else "Filmic"
    scene.view_settings.exposure = -0.45


def configure_render(scene, use_cycles=True, samples=48):
    scene.render.resolution_x = 1280
    scene.render.resolution_y = 720
    scene.render.resolution_percentage = 100
    scene.render.fps = 30
    scene.render.image_settings.file_format = "PNG"

    if use_cycles:
        scene.render.engine = "CYCLES"
        prefs = bpy.context.preferences.addons.get("cycles")
        if prefs:
            cp = prefs.preferences
            cp.compute_device_type = "OPTIX"
            cp.refresh_devices()
            has_gpu = False
            for d in cp.devices:
                if d.type == "OPTIX":
                    d.use = True
                    has_gpu = True
                else:
                    d.use = False
            scene.cycles.device = "GPU" if has_gpu else "CPU"
        scene.cycles.samples = samples
        scene.cycles.use_denoising = True
    else:
        scene.render.engine = "BLENDER_EEVEE"


def build_all(render_previews=True):
    clear_scene()
    scene = bpy.context.scene
    scene.frame_start = 1
    scene.frame_end = 360

    col_env = get_or_create_collection("Environment")
    col_props = get_or_create_collection("HighwayProps")
    col_cars = get_or_create_collection("Traffic")
    col_ego = get_or_create_collection("EgoVehicle")

    setup_world_and_lighting(scene)
    setup_compositor(scene)

    # 1. Build base modular assets & export clean GLBs for the Web Studio
    road_0 = build_road_chunk("RoadChunk_00", col_env, length=60.0, y_start=-60.0)
    export_asset_glb(road_0, "road_chunk.glb")

    streetlight_proto = build_streetlight("Streetlight_00", col_props)
    streetlight_proto.location = (-6.75, 18.0, 0.0)
    export_asset_glb(streetlight_proto, "streetlight.glb")

    gantry = build_gantry_sign("Gantry_BeyondGodot", col_props)
    gantry.location = (0.0, 296.0, 0.0)
    export_asset_glb(gantry, "gantry_sign.glb")

    overpass = build_overpass("Overpass_Viaduct", col_props)
    overpass.location = (0.0, 368.0, 0.0)
    export_asset_glb(overpass, "overpass.glb")

    pine_proto = build_pine_tree("PineTree_00", col_props, seed=11)
    pine_proto.location = (13.5, 42.0, 0.5)
    export_asset_glb(pine_proto, "pine_tree.glb")

    # 2. Tile highway chunks across Y = -60 .. +660m (12 chunks x 60m)
    for idx in range(1, 12):
        build_road_chunk(f"RoadChunk_{idx:02d}", col_env, length=60.0, y_start=-60.0 + idx * 60.0)

    # Place double-arm median streetlights every 62m
    for idx in range(1, 10):
        sl = build_streetlight(f"Streetlight_{idx:02d}", col_props)
        sl.location = (-6.75, 18.0 + idx * 62.0, 0.0)

    # Scatter pine trees naturally along right and left hills
    rng = random.Random(2026)
    tree_idx = 1
    for y_pos in range(15, 620, 14):
        # Right slope cluster (matches dense pine tree silhouette on right)
        for _ in range(rng.randint(1, 2)):
            tx = rng.uniform(11.5, 34.0)
            tz = max(0.2, (tx - 8.5) * 0.22)
            t_obj = build_pine_tree(f"PineR_{tree_idx:03d}", col_props, seed=tree_idx * 17)
            t_obj.location = (tx, y_pos + rng.uniform(-5.0, 5.0), tz)
            sc = rng.uniform(0.75, 1.38)
            t_obj.scale = (sc, sc, sc * rng.uniform(0.95, 1.15))
            t_obj.rotation_euler = (0.0, 0.0, rng.uniform(0.0, math.tau))
            tree_idx += 1

        # Left slope sparse distant conifers (beyond oncoming lane)
        if rng.random() > 0.45:
            tx = rng.uniform(-48.0, -25.0)
            tz = max(0.3, (-tx - 20.0) * 0.19)
            t_obj = build_pine_tree(f"PineL_{tree_idx:03d}", col_props, seed=tree_idx * 23)
            t_obj.location = (tx, y_pos + rng.uniform(-6.0, 6.0), tz)
            sc = rng.uniform(0.85, 1.40)
            t_obj.scale = (sc, sc, sc)
            t_obj.rotation_euler = (0.0, 0.0, rng.uniform(0.0, math.tau))
            tree_idx += 1

    # 3. Build & export vehicles
    ego_cockpit = build_ego_cockpit(col_ego)
    export_asset_glb(ego_cockpit, "ego_cockpit.glb")

    ego_supercar = build_ego_supercar(col_ego, plate_tex="plate_blue.png")
    export_asset_glb(ego_supercar, "ego_supercar.glb")
    ego_supercar.hide_render = True
    ego_supercar.hide_viewport = True
    for ch in ego_supercar.children_recursive:
        ch.hide_render = True
        ch.hide_viewport = True

    sedan_silver = build_car(
        "Sedan_Silver",
        col_cars,
        paint_color=(0.76, 0.79, 0.84, 1.0),
        length=4.74,
        width=1.90,
        height=1.43,
        is_ev=True,
        plate_tex="plate_ev.png",
        rim_color=(0.74, 0.77, 0.82, 1.0),
        caliper_color=(0.30, 0.34, 0.40, 1.0),
        metallic=0.82,
        roughness=0.18,
    )
    export_asset_glb(sedan_silver, "sedan_silver.glb")

    coupe_blue = build_car(
        "Coupe_Blue",
        col_cars,
        paint_color=(0.05, 0.15, 0.44, 1.0),
        length=4.70,
        width=1.92,
        height=1.34,
        is_coupe=True,
        plate_tex="plate_blue.png",
        rim_color=(0.62, 0.66, 0.72, 1.0),
        caliper_color=(0.82, 0.05, 0.04, 1.0),
        metallic=0.88,
        roughness=0.14,
    )
    export_asset_glb(coupe_blue, "coupe_blue.glb")

    suv_slate = build_car(
        "SUV_Slate",
        col_cars,
        paint_color=(0.14, 0.17, 0.22, 1.0),
        length=4.86,
        width=1.96,
        height=1.66,
        is_suv=True,
        lightbar=True,
        plate_tex="plate_ev_2.png",
        rim_color=(0.78, 0.80, 0.84, 1.0),
        caliper_color=(0.24, 0.27, 0.32, 1.0),
        metallic=0.74,
        roughness=0.22,
    )
    export_asset_glb(suv_slate, "suv_slate.glb")

    sedan_copper = build_car(
        "Sedan_Copper",
        col_cars,
        paint_color=(0.50, 0.15, 0.09, 1.0),
        length=4.68,
        width=1.88,
        height=1.41,
        plate_tex="plate_blue_2.png",
        rim_color=(0.82, 0.84, 0.88, 1.0),
        caliper_color=(0.45, 0.38, 0.26, 1.0),
        metallic=0.84,
        roughness=0.18,
    )
    export_asset_glb(sedan_copper, "sedan_copper.glb")

    sedan_oncoming = build_car(
        "Sedan_Oncoming",
        col_cars,
        paint_color=(0.84, 0.86, 0.89, 1.0),
        length=4.68,
        width=1.88,
        height=1.42,
        headlights=True,
        plate_tex="plate_blue.png",
        metallic=0.76,
        roughness=0.20,
    )
    sedan_oncoming.rotation_euler = (0.0, 0.0, math.pi)

    # 4. Ego Camera + 360-frame choreography matching reference video
    ego_root = bpy.data.objects.new("EgoRoot", None)
    col_ego.objects.link(ego_root)
    ego_cockpit.parent = ego_root

    cam_data = bpy.data.cameras.new("POV_Camera")
    cam_data.lens = 32.0
    cam_data.sensor_width = 36.0
    cam_data.clip_start = 0.05
    cam_data.clip_end = 1500.0
    cam_data.dof.use_dof = True
    cam_data.dof.focus_distance = 32.0
    cam_data.dof.aperture_fstop = 1.8

    cam_obj = bpy.data.objects.new("POV_Camera", cam_data)
    cam_obj.parent = ego_root
    cam_obj.location = (-0.10, 0.0, 1.25)
    cam_obj.rotation_euler = (math.radians(87.4), 0.0, 0.0)
    col_ego.objects.link(cam_obj)
    scene.camera = cam_obj

    # Keyframe Ego and Traffic across frames 1..360
    for f in range(1, 361):
        t = (f - 1) / 30.0
        ey = ego_pos_at_time(t)
        # Subtle steering micro-sway & suspension heave
        sway_x = 0.06 * math.sin(t * 0.65)
        bob_z = 0.006 * math.sin(t * 7.2) + 0.004 * math.cos(t * 11.4)

        ego_root.location = (sway_x, ey, bob_z)
        ego_root.rotation_euler = (math.radians(0.12 * math.sin(t * 3.1)), math.radians(0.18 * math.cos(t * 0.7)), 0.0)
        ego_root.keyframe_insert(data_path="location", frame=f)
        ego_root.keyframe_insert(data_path="rotation_euler", frame=f)

        # Blue sports coupe ahead in left lane (X = -3.75)
        coupe_blue.location = (-3.75 + 0.05 * math.sin(t * 0.4 + 1.0), 25.0 + t * 32.6, 0.0)
        coupe_blue.keyframe_insert(data_path="location", frame=f)

        # Slate SUV ahead in center lane (X = 0.0)
        suv_slate.location = (0.0 + 0.04 * math.cos(t * 0.35), 62.0 + t * 32.7, 0.0)
        suv_slate.keyframe_insert(data_path="location", frame=f)

        # Copper sedan ahead in right lane (X = +3.75)
        sedan_copper.location = (3.75, 92.0 + t * 32.4, 0.0)
        sedan_copper.keyframe_insert(data_path="location", frame=f)

        # Hero Silver Model-3 overtaking on right lane (enters ~t=4.2s, beside at t=4.8s, ahead at t=7.5s)
        sedan_silver.location = (3.75, -36.0 + t * 40.6, 0.0)
        sedan_silver.keyframe_insert(data_path="location", frame=f)

        # Oncoming white sedan in opposite lane (visible at t = 0..1.5s)
        sedan_oncoming.location = (-10.8, 72.0 - t * 32.0, 0.0)
        sedan_oncoming.keyframe_insert(data_path="location", frame=f)

    # Save ready-to-open Blender project file
    bpy.ops.wm.save_as_mainfile(filepath=BLEND_PATH)
    print("Saved Blender scene:", BLEND_PATH)

    if render_previews:
        configure_render(scene, use_cycles=True, samples=48)
        for f in (1, 145, 225, 315):
            scene.frame_set(f)
            rpath = os.path.join(RENDERS_DIR, f"render_{f:04d}.png")
            scene.render.filepath = rpath
            bpy.ops.render.render(write_still=True)
            shutil.copy2(rpath, os.path.join(WEB_RENDERS_DIR, f"render_{f:04d}.png"))


if __name__ == "__main__":
    # Allow skipping render via `-- --no-render` if called from Web Bridge fast export
    do_render = "--no-render" not in sys.argv
    build_all(render_previews=do_render)
