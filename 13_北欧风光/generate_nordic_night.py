"""
Nordic Lofoten Fjord Aurora Night - Reference-Matched Procedural 3D Scene Generator (Blender 4.x / 5.x)
Faithfully reconstructs the 4K Lofoten Fjord layout, architecture, feathery snow-laden spruce
forest, fjord-level winding creek, slender dark-timber arch bridge, pillowy snowdrift trail,
and craggy alpine cliffs for real-time Three.js planar water reflections & GLSL aurora.

Run via CLI:
    blender --background --python generate_nordic_night.py
"""

import json
import math
import os
import random
import bpy
import bmesh
from mathutils import Vector, Matrix, Euler, noise
from mathutils.bvhtree import BVHTree


# ==============================================================================
# 0. GLOBAL CONFIGURATION & DETERMINISTIC SEED
# ==============================================================================

RANDOM_SEED = 20261205
EXPORT_FILENAME = "nordic_night.glb"
WATER_LEVEL = 0.0

# Expanded fjord world (meters, Blender Z-up; origin near village harbor center)
TERRAIN_X_MIN, TERRAIN_X_MAX = -165.0, 145.0
TERRAIN_Y_MIN, TERRAIN_Y_MAX = -115.0, 165.0

TERRAIN_NX = 174
TERRAIN_NY = 166


def get_output_glb_path() -> str:
    try:
        script_dir = os.path.dirname(os.path.abspath(__file__))
        if script_dir and os.path.isdir(script_dir):
            return os.path.join(script_dir, EXPORT_FILENAME)
    except NameError:
        pass
    blend_dir = bpy.path.abspath("//")
    if blend_dir and os.path.isdir(blend_dir):
        return os.path.join(blend_dir, EXPORT_FILENAME)
    return os.path.join(os.getcwd(), EXPORT_FILENAME)


# ==============================================================================
# 1. COLOR, MATH, NOISE & SPLINE UTILITIES
# ==============================================================================

def srgb_to_linear(c: float) -> float:
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_to_rgba(hex_str: str, alpha: float = 1.0):
    h = hex_str.lstrip("#")
    return (
        srgb_to_linear(int(h[0:2], 16) / 255.0),
        srgb_to_linear(int(h[2:4], 16) / 255.0),
        srgb_to_linear(int(h[4:6], 16) / 255.0),
        alpha,
    )


def clamp(v: float, lo: float, hi: float) -> float:
    return lo if v < lo else (hi if v > hi else v)


def smoothstep(edge0: float, edge1: float, x: float) -> float:
    if edge0 == edge1:
        return 0.0 if x < edge0 else 1.0
    t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def lerp(a: float, b: float, t: float) -> float:
    return a + (b - a) * t


def lerp_rgba(c1, c2, t: float):
    t = clamp(t, 0.0, 1.0)
    return (
        lerp(c1[0], c2[0], t),
        lerp(c1[1], c2[1], t),
        lerp(c1[2], c2[2], t),
        lerp(c1[3], c2[3], t),
    )


def fbm2(x: float, y: float, octaves: int = 4, lacunarity: float = 2.05, gain: float = 0.5, seed_z: float = 1.37) -> float:
    val, amp, freq, norm = 0.0, 0.5, 1.0, 0.0
    for i in range(octaves):
        val += amp * noise.noise(Vector((x * freq, y * freq, seed_z + i * 7.13)))
        norm += amp
        freq *= lacunarity
        amp *= gain
    return val / norm if norm > 0.0 else 0.0


def ridged_fbm2(x: float, y: float, octaves: int = 5, lacunarity: float = 2.12, gain: float = 0.54, seed_z: float = 4.21) -> float:
    val, amp, freq, weight, norm = 0.0, 0.5, 1.0, 1.0, 0.0
    for i in range(octaves):
        n = noise.noise(Vector((x * freq, y * freq, seed_z + i * 11.7)))
        r = (1.0 - abs(n)) ** 2
        r *= weight
        weight = clamp(r * 1.85, 0.15, 1.0)
        val += r * amp
        norm += amp
        freq *= lacunarity
        amp *= gain
    return val / norm if norm > 0.0 else 0.0


def catmull_rom_sample(points, samples_per_seg: int = 16):
    pts = [Vector((p[0], p[1])) for p in points]
    n = len(pts)
    if n < 2:
        return pts
    ext = [pts[0] + (pts[0] - pts[1])] + pts + [pts[-1] + (pts[-1] - pts[-2])]
    out = []
    for i in range(n - 1):
        p0, p1, p2, p3 = ext[i], ext[i + 1], ext[i + 2], ext[i + 3]
        steps = samples_per_seg if i < n - 2 else samples_per_seg + 1
        for s in range(steps):
            t = s / float(samples_per_seg)
            t2, t3 = t * t, t * t * t
            pos = 0.5 * (
                (2.0 * p1)
                + (-p0 + p2) * t
                + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * t2
                + (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * t3
            )
            out.append(pos)
    return out


class Polyline2D:
    def __init__(self, control_points, samples_per_seg: int = 16):
        self.pts = catmull_rom_sample(control_points, samples_per_seg)
        self.cum_len = [0.0]
        for i in range(1, len(self.pts)):
            self.cum_len.append(self.cum_len[-1] + (self.pts[i] - self.pts[i - 1]).length)
        self.total_len = max(self.cum_len[-1], 1e-6)

    def closest(self, x: float, y: float):
        q = Vector((x, y))
        best_d2, best_t = 1e18, 0.0
        best_p, best_tan, best_side = self.pts[0], Vector((1.0, 0.0)), 1.0
        for i in range(len(self.pts) - 1):
            a, b = self.pts[i], self.pts[i + 1]
            ab = b - a
            ab_len2 = ab.length_squared
            if ab_len2 < 1e-10:
                continue
            u = clamp((q - a).dot(ab) / ab_len2, 0.0, 1.0)
            proj = a + ab * u
            diff = q - proj
            d2 = diff.length_squared
            if d2 < best_d2:
                best_d2 = d2
                seg_len = math.sqrt(ab_len2)
                best_t = (self.cum_len[i] + u * seg_len) / self.total_len
                best_p = proj
                best_tan = ab / seg_len
                best_side = 1.0 if (best_tan.x * diff.y - best_tan.y * diff.x) >= 0.0 else -1.0
        return math.sqrt(best_d2), best_t, best_p, best_tan, best_side

    def eval_at_t(self, t: float):
        target = clamp(t, 0.0, 1.0) * self.total_len
        for i in range(len(self.cum_len) - 1):
            if self.cum_len[i + 1] >= target or i == len(self.cum_len) - 2:
                seg_len = max(self.cum_len[i + 1] - self.cum_len[i], 1e-6)
                u = clamp((target - self.cum_len[i]) / seg_len, 0.0, 1.0)
                a, b = self.pts[i], self.pts[i + 1]
                return a.lerp(b, u), (b - a).normalized()
        return self.pts[-1], (self.pts[-1] - self.pts[-2]).normalized()


# ==============================================================================
# 2. REFERENCE-MATCHED GEOGRAPHY: FJORD, UNIFIED-LEVEL CREEK, TRAIL & PEAKS
# ==============================================================================

# Fjord-level calm winding forest creek (Z = 0.0 everywhere -> unified planar reflection!)
# Winds through snowy spruce woods -> passes straight under the slender dark-timber arch bridge ->
# opens directly into the village harbor bay!
STREAM_CTRL = [
    (-14.0, -96.0),
    (-10.5, -83.0),
    (-5.5,  -70.0),
    (-1.5,  -57.0),
    (2.5,   -45.0),
    (4.2,   -34.5),  # <-- Bridge spans East-West right here, looking North directly at village!
    (3.8,   -24.0),
    (1.2,   -15.0),
    (-2.0,  -8.0),   # <-- Merges smoothly into main fjord bay beside Pier_Main
]
STREAM_CURVE = Polyline2D(STREAM_CTRL, samples_per_seg=14)

BRIDGE_CENTER_XY = Vector((4.2, -34.5))
_, BRIDGE_STREAM_T, BRIDGE_SNAP_XY, BRIDGE_STREAM_TAN, _ = STREAM_CURVE.closest(
    BRIDGE_CENTER_XY.x, BRIDGE_CENTER_XY.y
)
# Bridge deck spans perpendicular to stream (roughly East-West across the creek)
BRIDGE_SPAN_DIR = Vector((BRIDGE_STREAM_TAN.y, -BRIDGE_STREAM_TAN.x)).normalized()
if BRIDGE_SPAN_DIR.x < 0.0:
    BRIDGE_SPAN_DIR = -BRIDGE_SPAN_DIR

# Undulating pillowy snowdrift footpath winding right beside the west bank of the forest creek
# (Matches reference frame_04 & frame_05: footprints in soft snow trough, creek glimpsed on right!)
TRAIL_CTRL = [
    (-20.5, -82.0),
    (-17.5, -73.0),
    (-13.8, -64.0),
    (-9.8,  -54.5),
    (-5.8,  -45.0),
    (-2.2,  -36.5),
    (4.2,   -34.5),  # Crosses arch bridge
    (11.5,  -32.0),
    (14.0,  -20.0),
    (14.5,  -10.5),  # Arrives at foreground cedar cabin snowbank
]
TRAIL_CURVE = Polyline2D(TRAIL_CTRL, samples_per_seg=14)

# Gentle cabin leveling pads (only for land-based cabins)
CABIN_PADS = [
    (13.2,  -9.2, 1.65, 4.2, 7.6),   # Rorbu_01_Cedar_FG
    (22.4,  -6.8, 2.25, 4.4, 8.2),   # Rorbu_02_Ochre_Tall
    (16.8,   7.5, 5.20, 3.8, 7.4),   # Rorbu_03_Charcoal_Hill (elevated so full stairs show cleanly over foreground roof!)
    (12.2,  18.5, 2.70, 3.6, 7.0),   # Rorbu_06_Red_Slope
]


def fjord_bay_signed_dist(x: float, y: float) -> float:
    """
    Signed distance to the main Lofoten fjord bay (negative = open water, positive = land).
    Matches frame_01 / frame_12:
    - Vast open water across left & center (x < 0, y in [-14, +115])
    - East village shore curving gently NW along x_east(y)
    - Foreground south-east snowy headland where Rorbu_01 & Shot 1 camera sit
    - Far serrated left/back mountain shore closing the distant horizon around y ~ 118
    """
    # Village east shoreline curving subtly leftward deeper into the bay
    if y < -16.0:
        # Transitions smoothly into southern snowy forest peninsula
        x_east = 10.5 - 0.15 * (y + 16.0)
    elif y < 40.0:
        x_east = 10.2 - 0.24 * (y + 12.0) + 1.4 * math.sin(y * 0.12)
    else:
        x_east = -2.2 + 0.28 * (y - 40.0) + 2.2 * math.sin(y * 0.08)

    # South snowy forest edge forming the southern shore of the open bay (west of the creek mouth)
    y_south = -16.0 - 0.025 * max(0.0, -x - 6.0) ** 1.45
    # Open a gentle bay entrance around x in [-8, +6] so the creek merges smoothly
    mouth_open = 6.0 * math.exp(-((x + 1.5) / 8.0) ** 2)
    y_south -= mouth_open

    # Far-left serrated mountain coastline (leaves vast open fjord on left of frame_01!)
    x_west = -128.0 + 18.0 * math.sin(y * 0.032) + 0.18 * max(0.0, y - 35.0)

    # Far northern serrated mountain shoreline across the horizon
    y_north = 104.0 + 14.0 * math.sin((x + 35.0) * 0.038) + 0.16 * max(0.0, -x - 10.0)

    wobble = 1.9 * fbm2(x * 0.045, y * 0.045, octaves=3, seed_z=3.1)

    d_east = x - x_east
    d_west = x_west - x
    d_south = y_south - y
    d_north = y - y_north

    k = 6.8
    m = max(d_east, d_west, d_south, d_north)
    smax = m + k * math.log(
        math.exp((d_east - m) / k)
        + math.exp((d_west - m) / k)
        + math.exp((d_south - m) / k)
        + math.exp((d_north - m) / k)
    )
    return smax - 1.6 + wobble


def mountain_massif_height(x: float, y: float) -> float:
    """
    Reference-matched Lofoten mountain silhouettes (frame_01, frame_10, frame_21):
    - Towering craggy dark-rock cliff wall rising sharply RIGHT behind the village (East side)
    - Dramatic multi-peaked serrated snow mountain range across the distant left/back-left bay
    - Low dramatic valley saddle at (-16, +125) where the S-curved emerald aurora rises!
    """
    # (cx, cy, rx, ry, peak_h, ang_rad, sharpness, crag_boost)
    massifs = [
        # --- RIGHT TOWERING CRAGGY CLIFF WALL (frame_01 / frame_10 / frame_22 hero right wall!) ---
        ( 62.0,  20.0, 44.0, 56.0, 88.0, -0.18, 1.18, 1.35),
        ( 52.0,  72.0, 48.0, 52.0, 84.0,  0.22, 1.20, 1.30),
        ( 76.0, -34.0, 48.0, 46.0, 62.0, -0.25, 1.28, 1.15),

        # --- LEFT & FAR-LEFT SERRATED SNOWY MOUNTAIN RANGE (frame_01 / frame_12 / frame_21) ---
        (-112.0,  78.0, 46.0, 44.0, 58.0,  0.28, 1.22, 1.15),
        ( -78.0, 108.0, 44.0, 42.0, 66.0, -0.15, 1.18, 1.25),
        ( -42.0, 118.0, 32.0, 32.0, 48.0,  0.20, 1.24, 1.20),
        # Lower dramatic silhouette spur right next to the aurora saddle (frame_01 center peaklet!)
        ( -20.0, 112.0, 20.0, 22.0, 29.0, -0.30, 1.32, 1.25),

        # --- FAR-WEST & BACK FOREST FRAMING PEAKS (visible behind pines in frame_06 & frame_10) ---
        (-120.0,  18.0, 42.0, 52.0, 48.0,  0.12, 1.30, 1.10),
        ( -92.0, -68.0, 48.0, 46.0, 42.0, -0.20, 1.35, 1.05),
    ]

    h_total = 0.0
    for idx, (cx, cy, rx, ry, peak_h, ang, sharp, cboost) in enumerate(massifs):
        dx, dy = x - cx, y - cy
        ca, sa = math.cos(ang), math.sin(ang)
        lx = (dx * ca - dy * sa) / rx
        ly = (dx * sa + dy * ca) / ry
        r = math.sqrt(lx * lx + ly * ly)
        if r >= 1.25:
            continue

        falloff = clamp(1.0 - r / 1.20, 0.0, 1.0)
        cone = falloff ** sharp

        theta = math.atan2(ly, lx)
        arete = 0.76 + 0.24 * (abs(math.cos(2.5 * theta + idx * 1.15)) ** 0.72)
        arete *= 0.85 + 0.15 * abs(math.sin(3.5 * theta - idx * 0.7))

        # Sharp fractured tectonic crags
        ridge_n = ridged_fbm2(x * 0.028 + idx * 2.7, y * 0.028 - idx * 1.9, octaves=5, seed_z=6.1 + idx)
        crag_n = ridged_fbm2(x * 0.075, y * 0.075, octaves=3, seed_z=19.4 + idx)

        contrib = peak_h * cone * arete * (0.52 + 0.48 * ridge_n * cboost + 0.16 * crag_n)
        if contrib > h_total:
            h_total = contrib + 0.12 * h_total * falloff
        else:
            h_total = h_total + 0.12 * contrib * falloff

    # Keep the village shore & forest creek corridor completely clear of mountain foothills
    village_clear = math.sqrt(((x - 6.0) / 26.0) ** 2 + ((y - 6.0) / 38.0) ** 2)
    forest_clear = math.sqrt(((x + 4.0) / 34.0) ** 2 + ((y + 58.0) / 48.0) ** 2)
    bay_clear = math.sqrt(((x + 45.0) / 56.0) ** 2 + ((y - 32.0) / 58.0) ** 2)

    mask = smoothstep(0.66, 1.32, village_clear) * smoothstep(0.68, 1.30, forest_clear) * smoothstep(0.65, 1.22, bay_clear)
    return h_total * mask


def get_terrain_sample(x: float, y: float):
    """Master heightfield combining fjord bay, fjord-level forest creek, pillowy snowdrifts, and craggy peaks."""
    d_bay = fjord_bay_signed_dist(x, y)
    d_stream, t_stream, _, _, _ = STREAM_CURVE.closest(x, y)

    # Creek half-width: cozy ~3.4m wide in deep forest, widening softly to ~5.2m at harbor mouth
    stream_half_w = lerp(3.4, 5.2, t_stream ** 1.4)
    # Distance to creek water edge (active all the way to y = -2 so bay & creek merge seamlessly!)
    d_creek_edge = d_stream - stream_half_w if y < -2.0 else 999.0

    # Combined signed distance to unified water surface (Z = 0.0)
    # Smooth-min of bay and creek gives seamless natural estuary merge!
    k_w = 2.8
    h_w = clamp(0.5 + 0.5 * (d_creek_edge - d_bay) / k_w, 0.0, 1.0)
    d_water = lerp(d_creek_edge, d_bay, h_w) - k_w * h_w * (1.0 - h_w)

    in_water = 1.0 - smoothstep(-0.6, 0.6, d_water)

    if d_water < 0.0:
        # Underwater seabed (bay plunges deeper; forest creek bed sits shallow at ~-1.4m)
        is_creek = smoothstep(-6.0, -22.0, y)
        max_depth = lerp(5.6, 1.6, is_creek)
        depth_t = clamp(-d_water / lerp(16.0, 3.2, is_creek), 0.0, 1.0)
        z = -0.22 - max_depth * (depth_t ** 1.1) + 0.18 * fbm2(x * 0.1, y * 0.1, octaves=2)
    else:
        # Pillowy thick white snowbanks rising crisply out of the water (matches frame_04 & frame_06!)
        # Bank rolls up quickly in the first 3m to ~1.2-1.8m pillowy drifts, then slopes gently
        bank_roll = 1.45 * smoothstep(0.0, 3.8, d_water) ** 0.72
        gentle_rise = min(3.4, 0.085 * (d_water ** 0.85))

        # Lush pillowy undulating snowdrifts in the forest zone (matches frame_04 & frame_05!)
        in_forest = smoothstep(-14.0, -34.0, y)
        drifts = (
            0.85 * fbm2(x * 0.075, y * 0.075, octaves=3, seed_z=14.2)
            + 0.42 * fbm2(x * 0.16, y * 0.16, octaves=2, seed_z=27.5)
        ) * (0.45 + 0.85 * in_forest) * smoothstep(0.2, 2.8, d_water)

        # Jagged craggy Lofoten mountains
        mtn = mountain_massif_height(x, y) * smoothstep(0.8, 12.0, d_water)

        z = 0.08 + bank_roll + gentle_rise + drifts + mtn

    # 1. Softly level the 4 land-based cabin pads
    for px, py, pz, r_in, r_out in CABIN_PADS:
        dist = math.hypot(x - px, y - py)
        if dist < r_out:
            w = 1.0 - smoothstep(r_in, r_out, dist)
            z = lerp(z, pz, w * 0.92)

    # 2. Carve smooth concave snowdrift footpath trough (frame_04 / frame_05!)
    d_trail, t_trail, _, _, _ = TRAIL_CURVE.closest(x, y)
    dist_bridge = math.hypot(x - BRIDGE_SNAP_XY.x, y - BRIDGE_SNAP_XY.y)
    in_trail = 0.0
    if d_trail < 3.4 and dist_bridge > 4.2 and d_water > 1.2:
        fade = smoothstep(4.2, 6.2, dist_bridge) * smoothstep(1.2, 2.8, d_water)
        trough = (1.0 - smoothstep(0.2, 1.35, d_trail)) * fade
        snow_mound = math.exp(-((d_trail - 2.15) / 1.05) ** 2) * fade * smoothstep(-24.0, -45.0, y)
        z = z - 0.34 * trough + 0.48 * snow_mound
        in_trail = trough

    return {
        "z": z,
        "d_water": d_water,
        "d_stream": d_stream,
        "t_stream": t_stream,
        "d_trail": d_trail,
        "t_trail": t_trail,
        "in_water": in_water,
        "in_trail": in_trail,
    }


def terrain_z(x: float, y: float) -> float:
    return get_terrain_sample(x, y)["z"]


class TerrainSurfaceSampler:
    def __init__(self, terrain_obj):
        self.bvh = BVHTree.FromPolygons(
            [v.co for v in terrain_obj.data.vertices],
            [p.vertices for p in terrain_obj.data.polygons],
        )

    def sample(self, x: float, y: float):
        loc, nrm, _, _ = self.bvh.ray_cast(Vector((x, y, 160.0)), Vector((0.0, 0.0, -1.0)), 220.0)
        if loc is not None:
            return loc.z, nrm.normalized()
        return terrain_z(x, y), Vector((0.0, 0.0, 1.0))


# ==============================================================================
# 3. SCENE CLEANUP, COLLECTIONS & VERSION-SAFE MATERIAL FACTORY
# ==============================================================================

def clear_scene():
    if bpy.context.active_object and bpy.context.active_object.mode != "OBJECT":
        bpy.ops.object.mode_set(mode="OBJECT")
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for block_coll in (
        bpy.data.meshes, bpy.data.materials, bpy.data.textures,
        bpy.data.images, bpy.data.cameras, bpy.data.lights, bpy.data.collections,
    ):
        for datablock in list(block_coll):
            if datablock.users == 0:
                block_coll.remove(datablock)


def get_or_create_collection(name: str):
    if name in bpy.data.collections:
        return bpy.data.collections[name]
    col = bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(col)
    return col


def link_to_collection(obj, col):
    for existing in list(obj.users_collection):
        existing.objects.unlink(obj)
    col.objects.link(obj)


def make_principled_material(
    name: str,
    base_hex: str,
    roughness: float = 0.85,
    metallic: float = 0.0,
    emission_hex: str = None,
    emission_strength: float = 0.0,
    use_vertex_color: bool = False,
    vcol_name: str = "Col",
    specular: float = 0.35,
):
    mat = bpy.data.materials.get(name) or bpy.data.materials.new(name=name)
    if getattr(mat, "node_tree", None) is None:
        mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    out.location = (320, 0)
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.location = (0, 0)

    bsdf.inputs["Base Color"].default_value = hex_to_rgba(base_hex)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if "Specular IOR Level" in bsdf.inputs:
        bsdf.inputs["Specular IOR Level"].default_value = specular
    elif "Specular" in bsdf.inputs:
        bsdf.inputs["Specular"].default_value = specular

    if emission_hex and emission_strength > 0.0:
        em_rgba = hex_to_rgba(emission_hex)
        if "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = em_rgba
        elif "Emission" in bsdf.inputs:
            bsdf.inputs["Emission"].default_value = em_rgba
        if "Emission Strength" in bsdf.inputs:
            bsdf.inputs["Emission Strength"].default_value = emission_strength

    if use_vertex_color:
        vcol = nt.nodes.new("ShaderNodeVertexColor")
        vcol.layer_name = vcol_name
        vcol.location = (-280, 120)
        nt.links.new(vcol.outputs["Color"], bsdf.inputs["Base Color"])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def create_material_library():
    """Reference-matched Nordic winter PBR palette with semantic material names for Three.js procedural texturing."""
    mats = {}
    mats["Terrain_Snow"] = make_principled_material(
        "Mat_Terrain_Snow", "#DDE8F6", roughness=0.90, metallic=0.0, use_vertex_color=True, specular=0.28,
    )
    mats["Terrain_Rock"] = make_principled_material(
        "Mat_Terrain_Rock", "#2A323F", roughness=0.84, metallic=0.04, use_vertex_color=True, specular=0.38,
    )
    mats["Snow_Pure"] = make_principled_material("Mat_Snow_Pure", "#E2ECF8", roughness=0.88, metallic=0.0, specular=0.30)
    mats["Snow_Footprint"] = make_principled_material("Mat_Snow_Footprint", "#6E85A3", roughness=0.95, metallic=0.0, specular=0.12)

    # Village wood palettes matched directly to frame_01 & frame_16-19!
    mats["Wood_Cedar"] = make_principled_material("Mat_Wood_Cedar", "#96542B", roughness=0.84, metallic=0.0, specular=0.22)
    mats["Wood_Ochre"] = make_principled_material("Mat_Wood_Ochre", "#BE7E34", roughness=0.83, metallic=0.0, specular=0.22)
    mats["Wood_BrickRed"] = make_principled_material("Mat_Wood_BrickRed", "#7D261F", roughness=0.84, metallic=0.0, specular=0.22)
    mats["Wood_Charcoal"] = make_principled_material("Mat_Wood_Charcoal", "#24302C", roughness=0.85, metallic=0.0, specular=0.22)
    mats["Wood_Trim_White"] = make_principled_material("Mat_Wood_Trim_White", "#DCDAD2", roughness=0.78, metallic=0.0, specular=0.28)
    mats["Wood_Roof_Dark"] = make_principled_material("Mat_Wood_Roof_Dark", "#1F2227", roughness=0.82, metallic=0.05, specular=0.30)
    mats["Wood_Weathered"] = make_principled_material("Mat_Wood_Weathered", "#544336", roughness=0.88, metallic=0.0, specular=0.20)
    mats["Wood_Pier_Dark"] = make_principled_material("Mat_Wood_Pier_Dark", "#3B312A", roughness=0.88, metallic=0.0, specular=0.22)
    mats["Stone_Chimney"] = make_principled_material("Mat_Stone_Chimney", "#272A30", roughness=0.90, metallic=0.0, specular=0.22)

    # Emissive windows & lamps (exact requested names)
    mats["Window_Emissive"] = make_principled_material(
        "Mat_Window_Emissive", "#FFD58E", roughness=0.18, metallic=0.0,
        emission_hex="#FFB347", emission_strength=3.0, specular=0.45,
    )
    mats["Lamp_Emissive"] = make_principled_material(
        "Mat_Lamp_Emissive", "#FFE0A3", roughness=0.14, metallic=0.0,
        emission_hex="#FFC566", emission_strength=4.5, specular=0.50,
    )
    mats["Metal_Lamp"] = make_principled_material("Mat_Metal_Lamp", "#23262C", roughness=0.45, metallic=0.78, specular=0.50)

    # Boats
    mats["Boat_Red"] = make_principled_material("Mat_Boat_Red", "#82201C", roughness=0.58, metallic=0.04, specular=0.42)
    mats["Boat_Keel"] = make_principled_material("Mat_Boat_Keel", "#1B1F26", roughness=0.65, metallic=0.06, specular=0.35)
    mats["Boat_White"] = make_principled_material("Mat_Boat_White", "#E5E8EE", roughness=0.52, metallic=0.03, specular=0.42)
    mats["Rope_Hemp"] = make_principled_material("Mat_Rope_Hemp", "#9C8460", roughness=0.92, metallic=0.0, specular=0.15)

    # Feathery realistic spruce foliage cards (Three.js binds procedural 512x512 RGBA needle+snow texture!)
    mats["Spruce_Fronds"] = make_principled_material("Mat_Spruce_Fronds", "#2B463B", roughness=0.86, metallic=0.0, specular=0.20)
    mats["Bark_Dark"] = make_principled_material("Mat_Bark_Dark", "#33261F", roughness=0.92, metallic=0.0, specular=0.16)
    mats["Deadwood"] = make_principled_material("Mat_Deadwood", "#3D3530", roughness=0.92, metallic=0.0, specular=0.16)
    mats["Grass_Dry"] = make_principled_material("Mat_Grass_Dry", "#3A342E", roughness=0.92, metallic=0.0, specular=0.14)

    # Water placeholders (both at Z = 0.0 for unified real-time planar mirror reflections!)
    mats["Water_Fjord"] = make_principled_material("Mat_Water_Fjord", "#071524", roughness=0.08, metallic=0.12, specular=0.65)
    mats["Water_Stream"] = make_principled_material("Mat_Water_Stream", "#091B2C", roughness=0.08, metallic=0.10, specular=0.65)
    return mats


# ==============================================================================
# 4. BMESH HELPERS WITH CLEAN WORLD-SCALED BOX UVS
# ==============================================================================

def assign_box_uvs(bm, uv_layer, faces, scale=0.45):
    """Assign clean triplanar/box-projected UVs in meters so procedural wood/stone textures tile seamlessly."""
    for f in faces:
        n = f.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for loop in f.loops:
            co = loop.vert.co
            if az >= ax and az >= ay:
                loop[uv_layer].uv = (co.x * scale, co.y * scale)
            elif ax >= ay:
                loop[uv_layer].uv = (co.y * scale, co.z * scale)
            else:
                loop[uv_layer].uv = (co.x * scale, co.z * scale)


def bm_add_box(bm, size, center=(0, 0, 0), rot=(0, 0, 0), mat_idx=0, smooth=False, uv_layer=None, uv_scale=0.45):
    sx, sy, sz = size
    mat = (
        Matrix.Translation(Vector(center))
        @ Euler(rot, "XYZ").to_matrix().to_4x4()
        @ Matrix.Diagonal((sx, sy, sz, 1.0))
    )
    ret = bmesh.ops.create_cube(bm, size=1.0, matrix=mat)
    vset = set(ret["verts"])
    new_faces = []
    for f in bm.faces:
        if all(v in vset for v in f.verts):
            f.material_index = mat_idx
            f.smooth = smooth
            new_faces.append(f)
    if uv_layer is not None:
        bmesh.ops.recalc_face_normals(bm, faces=new_faces)
        for f in new_faces:
            f.normal_update()
        assign_box_uvs(bm, uv_layer, new_faces, scale=uv_scale)
    return ret["verts"]


def bm_add_cylinder(bm, r1, r2, depth, segments=8, center=(0, 0, 0), rot=(0, 0, 0), mat_idx=0, smooth=True):
    mat = Matrix.Translation(Vector(center)) @ Euler(rot, "XYZ").to_matrix().to_4x4()
    ret = bmesh.ops.create_cone(
        bm, cap_ends=True, cap_tris=False, segments=segments,
        radius1=r1, radius2=r2, depth=depth, matrix=mat,
    )
    vset = set(ret["verts"])
    for f in bm.faces:
        if all(v in vset for v in f.verts):
            f.material_index = mat_idx
            f.smooth = smooth
    return ret["verts"]


def bm_add_tube_along_points(bm, pts, radii, segments=6, mat_idx=0, smooth=True, cap_end=True):
    if len(pts) < 2:
        return
    rings = []
    prev_up = Vector((0.0, 0.0, 1.0))
    for i, p in enumerate(pts):
        tan = (pts[1] - pts[0]).normalized() if i == 0 else ((pts[-1] - pts[-2]).normalized() if i == len(pts) - 1 else (pts[i + 1] - pts[i - 1]).normalized())
        ref = Vector((1.0, 0.0, 0.0)) if abs(tan.dot(prev_up)) > 0.94 else prev_up
        side = tan.cross(ref).normalized()
        up = side.cross(tan).normalized()
        prev_up = up
        ring = []
        for s in range(segments):
            ang = math.tau * s / segments
            ring.append(bm.verts.new(p + (side * math.cos(ang) + up * math.sin(ang)) * radii[i]))
        rings.append(ring)

    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(segments):
            sn = (s + 1) % segments
            f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
            f.material_index = mat_idx
            f.smooth = smooth
    if cap_end and len(rings[-1]) >= 3:
        for cap_verts in (list(reversed(rings[0])), rings[-1]):
            try:
                fc = bm.faces.new(cap_verts)
                fc.material_index = mat_idx
                fc.smooth = False
            except ValueError:
                pass


def finalize_bmesh_object(name: str, bm: bmesh.types.BMesh, materials_list, collection, location=(0, 0, 0), rotation=(0, 0, 0)):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    for m in materials_list:
        mesh.materials.append(m)
    obj = bpy.data.objects.new(name, mesh)
    obj.location = Vector(location)
    obj.rotation_euler = Euler(rotation, "XYZ")
    link_to_collection(obj, collection)
    return obj


# ==============================================================================
# 5. COLLECTION 1: TERRAIN + SOFT RECESSED SNOW FOOTPRINT SHADOW DECALS
# ==============================================================================

def warp_axis(u: float, vmin: float, vmax: float, focus: float, focus_strength: float = 0.44) -> float:
    lin = lerp(vmin, vmax, u)
    span = max(abs(vmax - focus), abs(focus - vmin))
    rel = (lin - focus) / span
    warped = (1.0 - focus_strength) * rel + focus_strength * (rel * abs(rel))
    r_min, r_max = (vmin - focus) / span, (vmax - focus) / span
    w_min = (1.0 - focus_strength) * r_min + focus_strength * (r_min * abs(r_min))
    w_max = (1.0 - focus_strength) * r_max + focus_strength * (r_max * abs(r_max))
    return lerp(vmin, vmax, (warped - w_min) / (w_max - w_min))


def build_terrain_and_footprints(col_terrain, mats):
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")

    xs = [warp_axis(i / (TERRAIN_NX - 1), TERRAIN_X_MIN, TERRAIN_X_MAX, focus=2.0, focus_strength=0.45) for i in range(TERRAIN_NX)]
    ys = [warp_axis(j / (TERRAIN_NY - 1), TERRAIN_Y_MIN, TERRAIN_Y_MAX, focus=-24.0, focus_strength=0.46) for j in range(TERRAIN_NY)]

    verts_grid, samples_grid = [], []
    for y in ys:
        vrow, srow = [], []
        for x in xs:
            s = get_terrain_sample(x, y)
            vrow.append(bm.verts.new((x, y, s["z"])))
            srow.append(s)
        verts_grid.append(vrow)
        samples_grid.append(srow)

    bm.verts.ensure_lookup_table()
    for j in range(TERRAIN_NY - 1):
        for i in range(TERRAIN_NX - 1):
            f = bm.faces.new((verts_grid[j][i], verts_grid[j][i + 1], verts_grid[j + 1][i + 1], verts_grid[j + 1][i]))
            f.smooth = True
            for loop in f.loops:
                co = loop.vert.co
                # Clean world-metric UV coordinates so procedural rock & snow normal maps never stretch!
                loop[uv_layer].uv = (co.x * 0.085, co.y * 0.085)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.normal_update()

    # Dual material assignment: 0 = Mat_Terrain_Snow, 1 = Mat_Terrain_Rock
    # Keep ALL low coastal & forest snowbanks (z <= 5.5m) smooth plush snow (zero dark rock wedges along creek edge!)
    for f in bm.faces:
        nz = f.normal.z
        fc = f.calc_center_median()
        n_mod = 0.07 * fbm2(fc.x * 0.06, fc.y * 0.06, octaves=2, seed_z=33.0)
        if fc.z < -0.18 or (fc.z > 5.5 and (nz + n_mod) < 0.72):
            f.material_index = 1
        else:
            f.material_index = 0

    mesh = bpy.data.meshes.new("Fjord_Terrain_Mesh")
    bm.to_mesh(mesh)
    bm.free()

    mesh.materials.append(mats["Terrain_Snow"])
    mesh.materials.append(mats["Terrain_Rock"])

    # Smooth vertex color blending (glTF COLOR_0): crisp snowy drifts vs dark glaciated granite cliffs
    c_snow_bright = hex_to_rgba("#E4EEFA")
    c_snow_cool = hex_to_rgba("#C2D5EC")
    c_trail_shadow = hex_to_rgba("#9EB6D2")
    c_rock_slate = hex_to_rgba("#2C3442")
    c_rock_dark = hex_to_rgba("#1A202B")
    c_shore_wet = hex_to_rgba("#1D2632")

    vert_colors = []
    for idx, v in enumerate(mesh.vertices):
        x, y, z = v.co.x, v.co.y, v.co.z
        nz = v.normal.z
        s = samples_grid[idx // TERRAIN_NX][idx % TERRAIN_NX]

        n_var = 0.5 + 0.5 * fbm2(x * 0.055, y * 0.055, octaves=3, seed_z=41.0)
        slope_n = nz + 0.12 * (n_var - 0.5)
        snow_mask = smoothstep(0.55, 0.79, slope_n)
        # Keep low snowy creek banks & village snowdrifts crisp white-blue snow (matching frame_06-09!)
        if 0.05 < z < 5.2:
            snow_mask = max(snow_mask, smoothstep(0.05, 0.45, z))
        if z > 35.0:
            snow_mask = max(snow_mask, smoothstep(0.46, 0.70, slope_n) * 0.85)

        rock_col = lerp_rgba(c_rock_dark, c_rock_slate, n_var)
        snow_col = lerp_rgba(c_snow_cool, c_snow_bright, clamp(n_var * 0.65 + smoothstep(0.0, 40.0, z) * 0.35, 0.0, 1.0))
        col = lerp_rgba(rock_col, snow_col, snow_mask)

        if z < 0.32:
            col = lerp_rgba(col, c_shore_wet, 1.0 - smoothstep(-0.2, 0.32, z))
        if s["in_trail"] > 0.01:
            col = lerp_rgba(col, c_trail_shadow, clamp(s["in_trail"] * 0.45, 0.0, 1.0))
        vert_colors.append(col)

    cattr = mesh.color_attributes.new(name="Col", type="FLOAT_COLOR", domain="CORNER")
    for poly in mesh.polygons:
        for loop_idx in poly.loop_indices:
            cattr.data[loop_idx].color = vert_colors[mesh.loops[loop_idx].vertex_index]

    terrain_obj = bpy.data.objects.new("Terrain_Fjord_Mountains", mesh)
    link_to_collection(terrain_obj, col_terrain)
    surf = TerrainSurfaceSampler(terrain_obj)

    # ------------------------------------------------------------------
    # Soft Recessed Oval Snow Footprints (matches frame_04 & frame_05!)
    # Flat-conforming subtle dark-blue/grey concave sole decals — NO cartoon raised donut collars!
    # ------------------------------------------------------------------
    bm_fp = bmesh.new()
    step_spacing = 0.85
    n_steps = int(TRAIL_CURVE.total_len / step_spacing)
    foot_count = 0

    for k in range(2, n_steps - 2):
        t = (k * step_spacing) / TRAIL_CURVE.total_len
        pt, tan = TRAIL_CURVE.eval_at_t(t)
        if (pt - BRIDGE_SNAP_XY).length < 5.5:
            continue
        if get_terrain_sample(pt.x, pt.y)["d_water"] < 1.5:
            continue

        side_sign = 1.0 if (k % 2 == 0) else -1.0
        perp = Vector((-tan.y, tan.x))
        fp_xy = pt + perp * (side_sign * 0.22)
        cz, nrm = surf.sample(fp_xy.x, fp_xy.y)
        yaw = math.atan2(tan.y, tan.x) + side_sign * (-0.10)

        fwd = Vector((math.cos(yaw), math.sin(yaw), 0.0))
        fwd = (fwd - nrm * fwd.dot(nrm)).normalized()
        right = nrm.cross(fwd).normalized()

        # Subtle flush oval depression patch (zero harsh white ring wall!)
        segs = 8
        rx_len, ry_wid = 0.20, 0.11
        ring_v = []
        for s_i in range(segs):
            a = math.tau * s_i / segs
            ca, sa = math.cos(a), math.sin(a)
            w_mod = 1.0 if ca >= 0.0 else 0.78
            d_vec = fwd * (ca * rx_len) + right * (sa * ry_wid * w_mod)
            px, py = fp_xy.x + d_vec.x, fp_xy.y + d_vec.y
            pz, _ = surf.sample(px, py)
            ring_v.append(bm_fp.verts.new((px, py, pz + 0.014)))

        center_v = bm_fp.verts.new((fp_xy.x, fp_xy.y, cz + 0.008))
        for s_i in range(segs):
            sn = (s_i + 1) % segs
            f = bm_fp.faces.new((center_v, ring_v[s_i], ring_v[sn]))
            f.material_index = 0
            f.smooth = True
        foot_count += 1

    fp_obj = finalize_bmesh_object("Trail_Snow_Footprints", bm_fp, [mats["Snow_Footprint"]], col_terrain)
    return terrain_obj, fp_obj, foot_count, surf


# ==============================================================================
# 6. COLLECTION 2: 8 REFERENCE-MATCHED NORDIC RORBU FISHING CABINS
# ==============================================================================

def add_nordic_window(bm, uv_layer, center, normal_dir, right_dir, w, h, m_trim, m_emissive, m_snow=None, six_pane=True):
    """Architectural Nordic window with recessed sash, sloped drip-cap header, snow pillows on header & sill, and crisp muntins."""
    up_dir = Vector((0.0, 0.0, 1.0))
    n = normal_dir.normalized()
    r = right_dir.normalized()
    eul = Matrix((
        (r.x, n.x, up_dir.x, 0.0),
        (r.y, n.y, up_dir.y, 0.0),
        (r.z, n.z, up_dir.z, 0.0),
        (0.0, 0.0, 0.0, 1.0),
    )).to_euler("XYZ")

    def lbox(lx, ly, lz, sx, sy, sz, mi, smooth=False):
        pos = center + r * lx + n * ly + up_dir * lz
        bm_add_box(bm, (sx, sy, sz), center=pos, rot=eul, mat_idx=mi, smooth=smooth, uv_layer=uv_layer)

    ft, fd = 0.085, 0.135
    # Deeply recessed glowing amber glass pane
    lbox(0.0, 0.015, 0.0, w - ft * 0.6, 0.025, h - ft * 0.6, m_emissive)

    # Outer Nordic timber casing (stout side jambs + top frieze + bottom apron)
    lbox(-w * 0.5, 0.055, 0.0, ft, fd, h + ft * 0.4, m_trim)
    lbox(w * 0.5, 0.055, 0.0, ft, fd, h + ft * 0.4, m_trim)
    lbox(0.0, 0.055, h * 0.5 + 0.01, w + ft * 1.4, fd, ft * 1.1, m_trim)
    # Decorative protruding sloped Nordic header drip-cap (lintel)
    lbox(0.0, 0.088, h * 0.5 + ft * 0.85, w + ft * 2.6, fd + 0.08, 0.065, m_trim)
    # Protruding sill ledge + lower apron board
    lbox(0.0, 0.085, -h * 0.5 - 0.01, w + ft * 2.2, fd + 0.09, 0.075, m_trim)
    lbox(0.0, 0.042, -h * 0.5 - 0.075, w + ft * 1.3, 0.07, 0.065, m_trim)

    # Recessed inner sash surround
    sash_t = 0.036
    lbox(-w * 0.5 + ft * 0.62, 0.036, 0.0, sash_t, 0.05, h - ft * 0.7, m_trim)
    lbox(w * 0.5 - ft * 0.62, 0.036, 0.0, sash_t, 0.05, h - ft * 0.7, m_trim)
    lbox(0.0, 0.036, h * 0.5 - ft * 0.62, w - ft * 0.7, 0.05, sash_t, m_trim)
    lbox(0.0, 0.036, -h * 0.5 + ft * 0.62, w - ft * 0.7, 0.05, sash_t, m_trim)

    # Fine architectural muntin bars (6-pane traditional Nordic casement or crisp 4-pane attic window)
    lbox(0.0, 0.048, 0.0, 0.034, 0.042, h - ft * 1.1, m_trim)
    if six_pane and h >= 0.96:
        lbox(0.0, 0.048, h * 0.16, w - ft * 1.1, 0.042, 0.032, m_trim)
        lbox(0.0, 0.048, -h * 0.17, w - ft * 1.1, 0.042, 0.032, m_trim)
    else:
        lbox(0.0, 0.048, 0.03, w - ft * 1.1, 0.042, 0.032, m_trim)

    # Delicate sculpted snow pillows resting on the header drip-cap & protruding sill (matches frame_16!)
    if m_snow is not None:
        lbox(0.0, 0.098, h * 0.5 + ft * 1.28, w + ft * 2.1, 0.14, 0.068, m_snow, smooth=True)
        lbox(0.0, 0.105, -h * 0.5 + 0.045, w + ft * 1.4, 0.11, 0.058, m_snow, smooth=True)


def add_wall_sconce(bm, uv_layer, pos, normal_dir, m_metal, m_lamp):
    """Physical wrought-iron hooded Nordic wall sconce lantern with warm glowing glass bulb (properly wall-aligned)."""
    up_dir = Vector((0.0, 0.0, 1.0))
    n = normal_dir.normalized()
    r = n.cross(up_dir).normalized()
    eul = Matrix((
        (r.x, n.x, up_dir.x, 0.0),
        (r.y, n.y, up_dir.y, 0.0),
        (r.z, n.z, up_dir.z, 0.0),
        (0.0, 0.0, 0.0, 1.0),
    )).to_euler("XYZ")
    # Wall backplate
    bm_add_box(bm, (0.12, 0.04, 0.22), center=pos + n * 0.02, rot=eul, mat_idx=m_metal, uv_layer=uv_layer)
    # Horizontal bracket arm projecting along normal_dir
    bm_add_box(bm, (0.04, 0.22, 0.04), center=pos + n * 0.13 + Vector((0.0, 0.0, 0.05)), rot=eul, mat_idx=m_metal, uv_layer=uv_layer)
    # Flared metal rain hood
    hood_pos = pos + n * 0.23 + Vector((0.0, 0.0, 0.01))
    bm_add_cylinder(bm, 0.15, 0.045, 0.09, segments=8, center=hood_pos, mat_idx=m_metal)
    # Warm glowing lantern globe underneath hood
    bm_add_cylinder(bm, 0.055, 0.062, 0.11, segments=8, center=hood_pos - Vector((0.0, 0.0, 0.08)), mat_idx=m_lamp, smooth=True)


def build_rorbu_cabin(
    name: str,
    location_xy,
    yaw: float,
    width: float,
    length: float,
    wall_h: float,
    roof_h: float,
    wall_mat,
    mats,
    col_village,
    surf: TerrainSurfaceSampler,
    on_stilts: bool = False,
    floor_z_override: float = None,
    porch_side: str = "front",  # "front" (-Y) or "left" (-X) or "none"
    long_stairs: bool = False,
    rng: random.Random = None,
):
    """
    Build a highly detailed, authentic Nordic Lofoten Rorbu cabin (frame_01, frame_16-19):
    - 3D vertical board-and-batten timber ribs, contrasting corner trim, gable drip-rail & stone base molding
    - Exposed dark roof rafter tails, eave gutters, scalloped bargeboards & ridge peak finial
    - High-resolution wind-drifted roof snow blanket with overhanging cornice lip & subtle eave icicles
    - Stepped stone chimney with flashing collar, snow rim & wrought-iron rain hood
    - Recessed paneled wooden door, braced covered porch, boxed outdoor stairs with newel posts & balusters
    - Physical wrought-iron wall sconce lanterns & sheltered stacked firewood pile on hero cabins
    """
    if rng is None:
        rng = random.Random(42)

    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")
    mat_slots = [
        wall_mat,                # 0
        mats["Wood_Trim_White"], # 1
        mats["Wood_Roof_Dark"],  # 2
        mats["Snow_Pure"],       # 3
        mats["Wood_Weathered"],  # 4
        mats["Stone_Chimney"],   # 5
        mats["Window_Emissive"], # 6
        mats["Metal_Lamp"],      # 7
        mats["Lamp_Emissive"],   # 8
        mats["Bark_Dark"],       # 9
    ]
    M_WALL, M_TRIM, M_ROOF, M_SNOW, M_WOOD, M_CHIM, M_WIN, M_METAL, M_LAMP, M_BARK = 0, 1, 2, 3, 4, 5, 6, 7, 8, 9

    cx, cy = location_xy
    if floor_z_override is not None:
        floor_z = floor_z_override
    else:
        ca, sa = math.cos(yaw), math.sin(yaw)
        zs = [surf.sample(cx + sx * ca - sy * sa, cy + sx * sa + sy * ca)[0]
              for sx in (-0.45 * width, 0.45 * width) for sy in (-0.45 * length, 0.45 * length)]
        floor_z = max(zs) + 0.30

    hw, hl = width * 0.5, length * 0.5

    # 1. Main body box + triangular gable ends (with clean vertical wood-plank UVs)
    bm_add_box(bm, (width, length, wall_h), center=(0.0, 0.0, wall_h * 0.5), mat_idx=M_WALL, uv_layer=uv_layer, uv_scale=0.45)
    for y_end, flip in ((-hl, False), (hl, True)):
        v0 = bm.verts.new((-hw, y_end, wall_h))
        v1 = bm.verts.new((hw, y_end, wall_h))
        v2 = bm.verts.new((0.0, y_end, wall_h + roof_h))
        f = bm.faces.new((v0, v1, v2) if not flip else (v1, v0, v2))
        f.material_index = M_WALL
        f.smooth = False
        f.normal_update()
        assign_box_uvs(bm, uv_layer, [f], scale=0.45)

    # 1b. Authentic 3D vertical board-and-batten timber ribs on all 4 walls + gables!
    batten_step = 0.62
    n_bx = max(4, int(round(width / batten_step)))
    for i in range(1, n_bx):
        bx = lerp(-hw + 0.18, hw - 0.18, i / n_bx)
        gable_h = roof_h * max(0.0, 1.0 - abs(bx) / hw)
        total_h = wall_h + max(0.0, gable_h - 0.08)
        for y_sign in (-1.0, 1.0):
            bm_add_box(
                bm, (0.046, 0.026, total_h),
                center=(bx, y_sign * (hl + 0.011), total_h * 0.5),
                mat_idx=M_WALL, uv_layer=uv_layer, uv_scale=0.45,
            )
    n_by = max(5, int(round(length / batten_step)))
    for j in range(1, n_by):
        by = lerp(-hl + 0.18, hl - 0.18, j / n_by)
        for x_sign in (-1.0, 1.0):
            bm_add_box(
                bm, (0.026, 0.046, wall_h),
                center=(x_sign * (hw + 0.011), by, wall_h * 0.5),
                mat_idx=M_WALL, uv_layer=uv_layer, uv_scale=0.45,
            )

    # 1c. Architectural corner trim pilasters, mid-gable horizontal drip-ledge & base water-table skirt
    corner_mat = M_TRIM if wall_mat in (mats["Wood_BrickRed"], mats["Wood_Charcoal"]) else M_WOOD
    for xs in (-1.0, 1.0):
        for ys in (-1.0, 1.0):
            bm_add_box(bm, (0.15, 0.15, wall_h + 0.08), center=(xs * (hw + 0.015), ys * (hl + 0.015), wall_h * 0.5), mat_idx=corner_mat, uv_layer=uv_layer)
    # Horizontal mid-gable drip-rail separating lower wall from gable peak
    for ys in (-1.0, 1.0):
        bm_add_box(bm, (width + 0.22, 0.08, 0.085), center=(0.0, ys * (hl + 0.03), wall_h - 0.02), mat_idx=corner_mat, uv_layer=uv_layer)
    # Base timber water-table drip molding around foundation top
    bm_add_box(bm, (width + 0.16, length + 0.16, 0.11), center=(0.0, 0.0, 0.02), mat_idx=M_WOOD, uv_layer=uv_layer)

    # 2. Steep pitched dark Nordic roof slabs, exposed rafter tails, eave gutters & decorative bargeboards
    eave_x, eave_y = 0.52, 0.50
    slope_dx = hw + eave_x
    slope_dz = roof_h * (slope_dx / hw)
    slope_len = math.hypot(slope_dx, slope_dz)
    slope_ang = math.atan2(slope_dz, slope_dx)
    roof_len_y = length + 2.0 * eave_y
    roof_thick = 0.14
    eave_z = (wall_h + roof_h) - slope_dz

    for x_sign in (-1.0, 1.0):
        mid_x = x_sign * (slope_dx * 0.5)
        mid_z = (wall_h + roof_h) - (slope_dz * 0.5)
        ry = x_sign * slope_ang
        # Roof deck slab
        bm_add_box(bm, (slope_len + 0.06, roof_len_y, roof_thick), center=(mid_x, 0.0, mid_z), rot=(0.0, ry, 0.0), mat_idx=M_ROOF, uv_layer=uv_layer)
        # Double-layered white bargeboard gable trim along both gable ends
        for y_sign in (-1.0, 1.0):
            bm_add_box(bm, (slope_len + 0.14, 0.075, 0.19), center=(mid_x, y_sign * (hl + eave_y - 0.01), mid_z - 0.02), rot=(0.0, ry, 0.0), mat_idx=M_TRIM, uv_layer=uv_layer)
            bm_add_box(bm, (slope_len + 0.16, 0.045, 0.07), center=(mid_x, y_sign * (hl + eave_y + 0.03), mid_z + 0.05), rot=(0.0, ry, 0.0), mat_idx=M_TRIM, uv_layer=uv_layer)

        # Horizontal dark fascia board + metal rain gutter running cleanly along the eave edge
        bm_add_box(bm, (0.06, roof_len_y + 0.06, 0.15), center=(x_sign * (slope_dx - 0.01), 0.0, eave_z - 0.04), mat_idx=M_ROOF, uv_layer=uv_layer)
        bm_add_cylinder(
            bm, 0.055, 0.055, roof_len_y + 0.10, segments=6,
            center=(x_sign * (slope_dx + 0.05), 0.0, eave_z - 0.05),
            rot=(math.pi * 0.5, 0.0, 0.0), mat_idx=M_METAL,
        )

        # Exposed dark timber rafter tails tucked neatly beneath the eave overhang
        n_rafters = max(6, int(round(roof_len_y / 0.82)))
        for ri in range(n_rafters):
            ry_pos = lerp(-roof_len_y * 0.46, roof_len_y * 0.46, ri / max(1, n_rafters - 1))
            bm_add_box(
                bm, (eave_x + 0.14, 0.075, 0.11),
                center=(x_sign * (hw + eave_x * 0.48), ry_pos, eave_z + 0.08),
                rot=(0.0, ry, 0.0), mat_idx=M_ROOF, uv_layer=uv_layer,
            )

        # Delicate glistening icicle clusters hanging below the gutter lip
        for ic in range(7):
            iy = lerp(-length * 0.45, length * 0.45, (ic + 0.35) / 7.0) + rng.uniform(-0.14, 0.14)
            ic_len = rng.uniform(0.18, 0.38)
            bm_add_cylinder(
                bm, 0.004, 0.024, ic_len, segments=5,
                center=(x_sign * (slope_dx + 0.05), iy, eave_z - 0.08 - ic_len * 0.5),
                mat_idx=M_SNOW, smooth=True,
            )

    # Decorative Nordic gable ridge king-post & collar tie ornament under both peaks
    for ys in (-1.0, 1.0):
        gy = ys * (hl + eave_y - 0.04)
        bm_add_box(bm, (0.085, 0.075, 0.48), center=(0.0, gy, wall_h + roof_h - 0.16), mat_idx=M_TRIM, uv_layer=uv_layer)
        bm_add_box(bm, (0.85, 0.065, 0.07), center=(0.0, gy, wall_h + roof_h - 0.34), mat_idx=M_TRIM, uv_layer=uv_layer)

    # 3. Higher-resolution wind-sculpted roof snow blanket with natural overhanging cornice lip!
    snow_ny, snow_nx_half = 14, 6
    snow_thick = 0.22
    snow_over_y = roof_len_y * 0.5 + 0.06
    snow_over_x = slope_dx + 0.09
    top_grid, bot_grid = [], []

    for j in range(snow_ny):
        ty = j / (snow_ny - 1)
        sy = lerp(-snow_over_y, snow_over_y, ty)
        ey = math.sin(ty * math.pi) ** 0.18
        # Subtle scalloped eave overhang variation along the roof length
        eave_wave = 0.04 * math.sin(ty * math.pi * 5.0 + 0.7) + 0.025 * math.cos(ty * math.pi * 9.0)
        rt, rb = [], []
        for i in range(-snow_nx_half, snow_nx_half + 1):
            tx = i / snow_nx_half
            ax = abs(tx)
            sx = tx * (snow_over_x + eave_wave * smoothstep(0.65, 1.0, ax))
            roof_z = (wall_h + roof_h) - (ax * snow_over_x) * (roof_h / hw) + roof_thick * 0.52
            ex = math.cos(ax * math.pi * 0.42) ** 0.22
            drift = 0.052 * math.sin(ty * math.pi * 3.0 + tx * 2.8) + 0.024 * math.cos(ty * math.pi * 7.0 - tx * 4.0)
            lt = max(0.055, snow_thick * ex * ey + drift)
            # Soft drooping cornice nose right at the outer eaves
            cornice_drop = 0.065 * smoothstep(0.82, 1.0, ax)
            rt.append(bm.verts.new((sx, sy, roof_z + lt - cornice_drop * 0.35)))
            rb.append(bm.verts.new((sx * 0.992, sy * 0.992, roof_z - 0.02 - cornice_drop)))
        top_grid.append(rt)
        bot_grid.append(rb)

    n_cols = len(top_grid[0])
    for j in range(snow_ny - 1):
        for i in range(n_cols - 1):
            f = bm.faces.new((top_grid[j][i], top_grid[j][i + 1], top_grid[j + 1][i + 1], top_grid[j + 1][i]))
            f.material_index = M_SNOW
            f.smooth = True
    for j in range(snow_ny - 1):
        for quad in (
            (bot_grid[j][0], top_grid[j][0], top_grid[j + 1][0], bot_grid[j + 1][0]),
            (top_grid[j][-1], bot_grid[j][-1], bot_grid[j + 1][-1], top_grid[j + 1][-1]),
        ):
            f = bm.faces.new(quad)
            f.material_index = M_SNOW
            f.smooth = True
    for i in range(n_cols - 1):
        for quad in (
            (top_grid[0][i], bot_grid[0][i], bot_grid[0][i + 1], top_grid[0][i + 1]),
            (bot_grid[-1][i], top_grid[-1][i], top_grid[-1][i + 1], bot_grid[-1][i + 1]),
        ):
            f = bm.faces.new(quad)
            f.material_index = M_SNOW
            f.smooth = True

    # 4. Detailed Nordic stone stove chimney with flashing, corbelled crown & wrought-iron rain hood
    chim_x = hw * 0.28 * (1.0 if rng.random() > 0.4 else -1.0)
    chim_y = rng.uniform(-hl * 0.28, hl * 0.28)
    chim_z = wall_h + roof_h * (1.0 - abs(chim_x) / hw) - 0.14
    # Base snow collar & dark metal flashing
    bm_add_box(bm, (0.72, 0.80, 0.18), center=(chim_x, chim_y, chim_z + 0.16), mat_idx=M_SNOW, smooth=True)
    bm_add_box(bm, (0.58, 0.66, 0.12), center=(chim_x, chim_y, chim_z + 0.24), mat_idx=M_METAL, uv_layer=uv_layer)
    # Stone chimney stack + double corbelled cap (keeps Stone_Chimney highest for automatic smoke emitter alignment!)
    bm_add_box(bm, (0.50, 0.58, 1.38), center=(chim_x, chim_y, chim_z + 0.72), mat_idx=M_CHIM, uv_layer=uv_layer)
    bm_add_box(bm, (0.60, 0.68, 0.09), center=(chim_x, chim_y, chim_z + 1.36), mat_idx=M_CHIM, uv_layer=uv_layer)
    bm_add_box(bm, (0.64, 0.72, 0.08), center=(chim_x, chim_y, chim_z + 1.44), mat_idx=M_CHIM, uv_layer=uv_layer)
    # 4 wrought-iron corner struts + peaked metal flue rain hood
    for cx_s in (-0.22, 0.22):
        for cy_s in (-0.26, 0.26):
            bm_add_box(bm, (0.032, 0.032, 0.24), center=(chim_x + cx_s, chim_y + cy_s, chim_z + 1.56), mat_idx=M_METAL)
    bm_add_box(bm, (0.44, 0.74, 0.035), center=(chim_x - 0.18, chim_y, chim_z + 1.70), rot=(0.0, -0.34, 0.0), mat_idx=M_METAL)
    bm_add_box(bm, (0.44, 0.74, 0.035), center=(chim_x + 0.18, chim_y, chim_z + 1.70), rot=(0.0, 0.34, 0.0), mat_idx=M_METAL)

    # 5. Recessed Paneled Nordic Door + Braced Covered Entry Porch + Balustraded Wooden Staircase
    door_w, door_h = 0.96, 2.04
    door_x = 0.0 if long_stairs else -hw * 0.22
    # Deep door casing + threshold + recessed paneled timber door leaf
    bm_add_box(bm, (door_w + 0.22, 0.12, door_h + 0.14), center=(door_x, -hl - 0.03, door_h * 0.5 + 0.05), mat_idx=M_TRIM, uv_layer=uv_layer)
    bm_add_box(bm, (door_w + 0.30, 0.16, 0.07), center=(door_x, -hl - 0.06, door_h + 0.13), mat_idx=M_TRIM, uv_layer=uv_layer)
    bm_add_box(bm, (door_w, 0.09, door_h), center=(door_x, -hl - 0.025, door_h * 0.5 + 0.02), mat_idx=M_WOOD, uv_layer=uv_layer)
    # Recessed lower decorative wooden panel & mid rail on door
    bm_add_box(bm, (door_w * 0.66, 0.04, 0.64), center=(door_x, -hl - 0.068, 0.52), mat_idx=M_WOOD, uv_layer=uv_layer)
    bm_add_box(bm, (door_w * 0.88, 0.05, 0.08), center=(door_x, -hl - 0.064, 0.98), mat_idx=M_WOOD, uv_layer=uv_layer)
    # Dark iron handle & lock plate
    bm_add_box(bm, (0.05, 0.05, 0.18), center=(door_x + door_w * 0.36, -hl - 0.08, 0.98), mat_idx=M_METAL)
    # Glowing upper door window with crisp cross muntins
    bm_add_box(bm, (0.50, 0.04, 0.52), center=(door_x, -hl - 0.062, 1.46), mat_idx=M_WIN)
    bm_add_box(bm, (0.56, 0.05, 0.045), center=(door_x, -hl - 0.072, 1.72), mat_idx=M_TRIM)
    bm_add_box(bm, (0.56, 0.05, 0.045), center=(door_x, -hl - 0.072, 1.20), mat_idx=M_TRIM)
    bm_add_box(bm, (0.032, 0.055, 0.52), center=(door_x, -hl - 0.078, 1.46), mat_idx=M_TRIM)
    bm_add_box(bm, (0.50, 0.055, 0.032), center=(door_x, -hl - 0.078, 1.46), mat_idx=M_TRIM)

    # Physical wrought-iron wall sconce lantern mounted right beside the front doorway!
    sconce_x = door_x - door_w * 0.72 if not long_stairs else door_x - door_w * 0.68
    add_wall_sconce(bm, uv_layer, Vector((sconce_x, -hl - 0.02, 1.92)), Vector((0.0, -1.0, 0.0)), M_METAL, M_LAMP)
    # Extra under-eave lantern centered between the two camera-facing windows on Rorbu_01_Cedar_FG (matches frame_16!)
    if name == "Rorbu_01_Cedar_FG":
        add_wall_sconce(bm, uv_layer, Vector((hw + 0.02, 0.0, wall_h - 0.26)), Vector((1.0, 0.0, 0.0)), M_METAL, M_LAMP)

    if porch_side == "front":
        canopy_w = min(width * 0.72, 2.95)
        canopy_d = 1.55
        canopy_z = wall_h * 0.85
        # Framed snow-topped covered porch canopy with dark fascia, trim soffit & sculpted snow cap
        bm_add_box(bm, (canopy_w, canopy_d, 0.13), center=(door_x, -hl - canopy_d * 0.5, canopy_z), rot=(0.15, 0.0, 0.0), mat_idx=M_ROOF, uv_layer=uv_layer)
        bm_add_box(bm, (canopy_w + 0.08, 0.07, 0.15), center=(door_x, -hl - canopy_d - 0.01, canopy_z - 0.11), mat_idx=M_TRIM, uv_layer=uv_layer)
        bm_add_box(bm, (canopy_w + 0.12, canopy_d + 0.12, 0.15), center=(door_x, -hl - canopy_d * 0.5, canopy_z + 0.12), rot=(0.15, 0.0, 0.0), mat_idx=M_SNOW, smooth=True)
        # Sturdy square porch posts + 45-degree timber knee-braces + porch deck rail return
        post_top_z = canopy_z - 0.10
        for p_sign, px in ((-1.0, door_x - canopy_w * 0.44), (1.0, door_x + canopy_w * 0.44)):
            bm_add_box(bm, (0.13, 0.13, post_top_z), center=(px, -hl - canopy_d + 0.12, post_top_z * 0.5), mat_idx=M_TRIM, uv_layer=uv_layer)
            bm_add_box(bm, (0.18, 0.18, 0.09), center=(px, -hl - canopy_d + 0.12, 0.04), mat_idx=M_WOOD, uv_layer=uv_layer)
            # Diagonal knee-brace toward center beam & back toward wall
            bm_add_box(
                bm, (0.075, 0.075, 0.56),
                center=(px - p_sign * 0.22, -hl - canopy_d + 0.12, post_top_z - 0.24),
                rot=(0.0, p_sign * 0.78, 0.0), mat_idx=M_TRIM, uv_layer=uv_layer,
            )
            bm_add_box(
                bm, (0.075, 0.075, 0.54),
                center=(px, -hl - canopy_d + 0.34, post_top_z - 0.22),
                rot=(0.78, 0.0, 0.0), mat_idx=M_TRIM, uv_layer=uv_layer,
            )
            # Porch side guardrail connecting post back to cabin wall
            bm_add_box(bm, (0.07, canopy_d - 0.16, 0.07), center=(px, -hl - canopy_d * 0.5, 0.88), mat_idx=M_TRIM, uv_layer=uv_layer)
            bm_add_box(bm, (0.055, canopy_d - 0.16, 0.055), center=(px, -hl - canopy_d * 0.5, 0.48), mat_idx=M_TRIM, uv_layer=uv_layer)

        # Heavy timber porch deck with individual plank groove edge
        bm_add_box(bm, (canopy_w + 0.28, canopy_d + 0.14, 0.18), center=(door_x, -hl - canopy_d * 0.5, -0.07), mat_idx=M_WOOD, uv_layer=uv_layer)
        # Porch deck pilings down to ground
        for px in (door_x - canopy_w * 0.44, door_x + canopy_w * 0.44):
            bm_add_box(bm, (0.15, 0.15, 2.2), center=(px, -hl - canopy_d + 0.12, -1.18), mat_idx=M_WOOD, uv_layer=uv_layer)

        # Authentic boxed outdoor wooden staircase with risers, snow-dusted treads, newel posts & balusters!
        drop_h = 2.65 if long_stairs else (max(0.95, floor_z - 0.35) if on_stilts else 1.30)
        n_steps = clamp(int(round(drop_h / 0.22)), 4, 12)
        step_rise = drop_h / n_steps
        step_run = 0.27
        stair_w = 1.44
        start_y = -hl - canopy_d
        for st in range(n_steps):
            sy_step = start_y - (st + 0.5) * step_run
            sz_step = -(st + 0.5) * step_rise
            # Solid tread + vertical riser board
            bm_add_box(bm, (stair_w, step_run + 0.04, 0.065), center=(door_x, sy_step, sz_step), mat_idx=M_WOOD, uv_layer=uv_layer)
            bm_add_box(bm, (stair_w - 0.04, 0.045, step_rise + 0.02), center=(door_x, sy_step + step_run * 0.46, sz_step - step_rise * 0.45), mat_idx=M_WOOD, uv_layer=uv_layer)
            # Soft little snow edges resting on outer sides of stair treads
            if st % 2 == 0:
                bm_add_box(bm, (0.28, step_run * 0.72, 0.04), center=(door_x - stair_w * 0.36, sy_step, sz_step + 0.045), mat_idx=M_SNOW, smooth=True)
                bm_add_box(bm, (0.26, step_run * 0.72, 0.04), center=(door_x + stair_w * 0.37, sy_step, sz_step + 0.045), mat_idx=M_SNOW, smooth=True)

        total_run = n_steps * step_run
        str_len = math.hypot(total_run, drop_h)
        str_pitch = math.atan2(drop_h, total_run)
        for sxs in (-stair_w * 0.48, stair_w * 0.48):
            # Sturdy boxed stair stringer
            bm_add_box(bm, (0.10, str_len + 0.16, 0.22), center=(door_x + sxs, start_y - total_run * 0.5, -drop_h * 0.5 - 0.08), rot=(str_pitch, 0.0, 0.0), mat_idx=M_WOOD, uv_layer=uv_layer)
            # Bottom chunky newel post with pyramid cap
            bm_add_box(bm, (0.12, 0.12, 1.08), center=(door_x + sxs, start_y - total_run - 0.04, -drop_h + 0.42), mat_idx=M_TRIM, uv_layer=uv_layer)
            bm_add_box(bm, (0.16, 0.16, 0.06), center=(door_x + sxs, start_y - total_run - 0.04, -drop_h + 0.98), mat_idx=M_TRIM, uv_layer=uv_layer)
            # Top handrail + parallel mid-rail
            bm_add_box(bm, (0.075, str_len + 0.16, 0.065), center=(door_x + sxs, start_y - total_run * 0.5, -drop_h * 0.5 + 0.88), rot=(str_pitch, 0.0, 0.0), mat_idx=M_TRIM, uv_layer=uv_layer)
            bm_add_box(bm, (0.050, str_len + 0.12, 0.050), center=(door_x + sxs, start_y - total_run * 0.5, -drop_h * 0.5 + 0.48), rot=(str_pitch, 0.0, 0.0), mat_idx=M_TRIM, uv_layer=uv_layer)
            # Vertical stair balusters along the descent
            n_bal = max(3, n_steps // 2)
            for bi in range(1, n_bal):
                bf = bi / n_bal
                bm_add_box(bm, (0.042, 0.042, 0.84), center=(door_x + sxs, start_y - bf * total_run, -bf * drop_h + 0.42), mat_idx=M_TRIM, uv_layer=uv_layer)

    # 5b. Sheltered stacked firewood log pile beside hero cabin walls (authentic lived-in detail!)
    if name == "Rorbu_02_Ochre_Tall":
        fw_x, fw_y = hw * 0.52, -hl - 0.24
        bm_add_box(bm, (1.05, 0.38, 0.07), center=(fw_x, fw_y, 0.05), mat_idx=M_WOOD, uv_layer=uv_layer)
        for row in range(3):
            for col_i in range(4):
                lx = fw_x - 0.36 + col_i * 0.24 + (row % 2) * 0.05
                lz = 0.16 + row * 0.15
                bm_add_cylinder(
                    bm, 0.068, 0.068, 0.34, segments=6,
                    center=(lx, fw_y, lz), rot=(math.pi * 0.5, 0.0, 0.0), mat_idx=M_BARK,
                )
        bm_add_box(bm, (1.12, 0.46, 0.06), center=(fw_x, fw_y, 0.62), rot=(0.14, 0.0, 0.0), mat_idx=M_SNOW, smooth=True)
    elif name == "Rorbu_01_Cedar_FG":
        # Neatly stacked birch/pine firewood tucked cleanly under the camera-facing eave between the two windows
        fw_x, fw_y = hw + 0.24, 0.0
        bm_add_box(bm, (0.38, 1.10, 0.07), center=(fw_x, fw_y, 0.05), mat_idx=M_WOOD, uv_layer=uv_layer)
        for row in range(3):
            for col_i in range(4):
                ly = fw_y - 0.38 + col_i * 0.25 + (row % 2) * 0.05
                lz = 0.16 + row * 0.15
                bm_add_cylinder(
                    bm, 0.068, 0.068, 0.34, segments=6,
                    center=(fw_x, ly, lz), rot=(0.0, math.pi * 0.5, 0.0), mat_idx=M_BARK,
                )
        bm_add_box(bm, (0.46, 1.18, 0.06), center=(fw_x, fw_y, 0.62), rot=(0.0, 0.14, 0.0), mat_idx=M_SNOW, smooth=True)

    # 6. Foundation stone masonry plinth OR cross-braced Lofoten waterfront timber stilts
    if on_stilts:
        piling_h = floor_z + 3.8
        px_list = (-hw + 0.28, 0.0, hw - 0.28)
        py_list = (-hl + 0.28, 0.0, hl - 0.28)
        for px in px_list:
            for py in py_list:
                bm_add_cylinder(bm, 0.15, 0.13, piling_h, segments=7, center=(px, py, -piling_h * 0.5), mat_idx=M_WOOD)
        # Heavy perimeter timber foundation beams & waterfront X-bracing struts
        bm_add_box(bm, (width + 0.22, length + 0.22, 0.24), center=(0.0, 0.0, -0.10), mat_idx=M_WOOD, uv_layer=uv_layer)
        brace_z = -0.85
        for py in (-hl + 0.28, hl - 0.28):
            bm_add_box(bm, (width - 0.45, 0.11, 0.14), center=(0.0, py, brace_z), mat_idx=M_WOOD, uv_layer=uv_layer)
            bm_add_box(bm, (width * 0.55, 0.09, 0.10), center=(-hw * 0.45, py, brace_z + 0.18), rot=(0.0, 0.52, 0.0), mat_idx=M_WOOD, uv_layer=uv_layer)
            bm_add_box(bm, (width * 0.55, 0.09, 0.10), center=(hw * 0.45, py, brace_z + 0.18), rot=(0.0, -0.52, 0.0), mat_idx=M_WOOD, uv_layer=uv_layer)
        for px in (-hw + 0.28, hw - 0.28):
            bm_add_box(bm, (0.11, length - 0.45, 0.14), center=(px, 0.0, brace_z), mat_idx=M_WOOD, uv_layer=uv_layer)
    else:
        plinth_h = 3.2
        bm_add_box(bm, (width - 0.04, length - 0.04, plinth_h), center=(0.0, 0.0, -plinth_h * 0.5 - 0.04), mat_idx=M_CHIM, uv_layer=uv_layer)
        # Protruding dressed stone water-table ledge around upper foundation
        bm_add_box(bm, (width + 0.08, length + 0.08, 0.22), center=(0.0, 0.0, -0.14), mat_idx=M_CHIM, uv_layer=uv_layer)

    # 7. Crisp Architectural Cross-Mullioned Glowing Windows with Snow Sills & Headers (`Mat_Window_Emissive`)
    if long_stairs:
        add_nordic_window(bm, uv_layer, Vector((-hw * 0.52, -hl, wall_h * 0.52)), Vector((0, -1, 0)), Vector((1, 0, 0)), 0.92, 1.06, M_TRIM, M_WIN, M_SNOW, six_pane=True)
        add_nordic_window(bm, uv_layer, Vector((hw * 0.52, -hl, wall_h * 0.52)), Vector((0, -1, 0)), Vector((1, 0, 0)), 0.92, 1.06, M_TRIM, M_WIN, M_SNOW, six_pane=True)
    else:
        add_nordic_window(bm, uv_layer, Vector((hw * 0.42, -hl, wall_h * 0.52)), Vector((0, -1, 0)), Vector((1, 0, 0)), 1.06, 1.18, M_TRIM, M_WIN, M_SNOW, six_pane=True)
    # Front attic gable window
    add_nordic_window(bm, uv_layer, Vector((0.0, -hl, wall_h + roof_h * 0.40)), Vector((0, -1, 0)), Vector((1, 0, 0)), 0.86, 0.92, M_TRIM, M_WIN, M_SNOW, six_pane=False)
    # Back attic & wall windows
    add_nordic_window(bm, uv_layer, Vector((0.0, hl, wall_h + roof_h * 0.40)), Vector((0, 1, 0)), Vector((-1, 0, 0)), 0.82, 0.86, M_TRIM, M_WIN, M_SNOW, six_pane=False)
    add_nordic_window(bm, uv_layer, Vector((0.0, hl, wall_h * 0.52)), Vector((0, 1, 0)), Vector((-1, 0, 0)), 1.00, 1.10, M_TRIM, M_WIN, M_SNOW, six_pane=True)
    # Side wall windows (2 clean Nordic 6-pane windows per side matching frame_01 & frame_17!)
    for x_sign in (-1.0, 1.0):
        for y_off in (-hl * 0.34, hl * 0.34):
            add_nordic_window(bm, uv_layer, Vector((x_sign * hw, y_off, wall_h * 0.50)), Vector((x_sign, 0, 0)), Vector((0, x_sign, 0)), 1.06, 1.10, M_TRIM, M_WIN, M_SNOW, six_pane=True)

    return finalize_bmesh_object(name, bm, mat_slots, col_village, location=(cx, cy, floor_z), rotation=(0.0, 0.0, yaw))


def build_village(col_village, mats, surf: TerrainSurfaceSampler, rng):
    """Place 8 reference-matched Lofoten Rorbu cabins curving gracefully along the fjord waterfront."""
    # (name, (x, y), yaw_deg, width, length, wall_h, roof_h, wall_mat_key, on_stilts, floor_z_ov, porch_side, long_stairs)
    specs = [
        # 1. Foreground warm cedar cabin (slightly sleeker & right-shifted so red stilt cabins & hill stairs show clearly!)
        ("Rorbu_01_Cedar_FG",      (13.2,  -9.2),  -94.0, 5.0, 7.2, 2.7, 2.05, "Wood_Cedar",    False, 1.65, "front", False),
        # 2. Far-right taller warm honey-ochre gable cabin (frame_01 far right!)
        ("Rorbu_02_Ochre_Tall",    (22.4,  -6.8),   -8.0, 6.0, 7.2, 3.5, 3.05, "Wood_Ochre",    False, 2.25, "front", False),
        # 3. Elevated hillside dark green-charcoal cabin with tall central staircase clearly visible above foreground roof!
        ("Rorbu_03_Charcoal_Hill", (16.8,   7.5),   -8.0, 5.0, 5.8, 3.0, 2.40, "Wood_Charcoal", False, 5.20, "front", True),
        # 4-8. Classic brick-red Lofoten Rorbu stilt & slope cabins curving visibly into the fjord cove!
        ("Rorbu_04_Red_Stilt1",    ( 7.6,   3.5),  -78.0, 4.6, 6.0, 2.9, 2.30, "Wood_BrickRed", True,  1.55, "front", False),
        ("Rorbu_05_Red_Stilt2",    ( 4.8,  13.5),  -76.0, 4.8, 6.2, 3.0, 2.40, "Wood_BrickRed", True,  1.55, "front", False),
        ("Rorbu_06_Red_Slope",     (12.0,  18.5),  -72.0, 4.6, 5.8, 2.9, 2.30, "Wood_BrickRed", False, 2.75, "front", False),
        ("Rorbu_07_Red_Stilt3",    ( 2.4,  23.8),  -74.0, 4.7, 6.0, 2.9, 2.35, "Wood_BrickRed", True,  1.55, "front", False),
        ("Rorbu_08_Red_Far",       ( 0.0,  33.8),  -68.0, 4.4, 5.6, 2.8, 2.20, "Wood_BrickRed", True,  1.50, "front", False),
    ]

    cabins = []
    for name, xy, yaw_deg, w, l, wh, rh, mat_key, on_stilts, fz, p_side, l_stairs in specs:
        cabins.append(
            build_rorbu_cabin(
                name=name, location_xy=xy, yaw=math.radians(yaw_deg),
                width=w, length=l, wall_h=wh, roof_h=rh,
                wall_mat=mats[mat_key], mats=mats, col_village=col_village,
                surf=surf, on_stilts=on_stilts, floor_z_override=fz,
                porch_side=p_side, long_stairs=l_stairs, rng=rng,
            )
        )
    return cabins


# ==============================================================================
# 7. COLLECTION 3: 2 PIERS, 2 RED-WHITE BOATS, SLEEK LAMPS & SLENDER ARCH BRIDGE
# ==============================================================================

def build_pier(name: str, p_start: Vector, p_end: Vector, pier_w: float, col_props, mats, rng):
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")
    mat_slots = [mats["Wood_Pier_Dark"], mats["Wood_Weathered"], mats["Snow_Pure"], mats["Rope_Hemp"]]
    M_DARK, M_WOOD, M_SNOW, M_ROPE = 0, 1, 2, 3

    axis = p_end - p_start
    pier_len = axis.length
    yaw = math.atan2(axis.y, axis.x)

    plank_w = 0.24
    n_planks = max(8, int(pier_len / (plank_w + 0.03)))
    for i in range(n_planks):
        px = (i + 0.5) * (pier_len / n_planks)
        bm_add_box(bm, (plank_w, pier_w, 0.08), center=(px, 0.0, rng.uniform(-0.01, 0.01)), mat_idx=M_WOOD if i % 3 else M_DARK, uv_layer=uv_layer)

    for sy in (-pier_w * 0.42, pier_w * 0.42):
        bm_add_box(bm, (pier_len, 0.14, 0.22), center=(pier_len * 0.5, sy, -0.15), mat_idx=M_DARK, uv_layer=uv_layer)

    n_bents = 5
    bollards = []
    ca, sa = math.cos(yaw), math.sin(yaw)
    for b in range(n_bents):
        bx = lerp(0.7, pier_len - 0.45, b / (n_bents - 1))
        for sy in (-pier_w * 0.44, pier_w * 0.44):
            is_bol = b in (2, 4)
            top_z = 0.52 if is_bol else -0.04
            bot_z = -4.2
            bm_add_cylinder(bm, 0.13, 0.12, top_z - bot_z, segments=7, center=(bx, sy, 0.5 * (top_z + bot_z)), mat_idx=M_DARK)
            if is_bol:
                bm_add_cylinder(bm, 0.11, 0.07, 0.06, segments=7, center=(bx, sy, top_z + 0.03), mat_idx=M_SNOW)
                bollards.append(Vector((p_start.x + bx * ca - sy * sa, p_start.y + bx * sa + sy * ca, p_start.z + 0.28)))
        bm_add_box(bm, (0.16, pier_w + 0.12, 0.18), center=(bx, 0.0, -0.28), mat_idx=M_DARK, uv_layer=uv_layer)

    # Subtle snow patches on pier planks
    for sx_p in (pier_len * 0.30, pier_len * 0.68):
        bm_add_box(bm, (1.4, pier_w * 0.42, 0.06), center=(sx_p, 0.2, 0.06), mat_idx=M_SNOW, smooth=True)

    obj = finalize_bmesh_object(name, bm, mat_slots, col_props, location=(p_start.x, p_start.y, p_start.z), rotation=(0.0, 0.0, yaw))
    return obj, bollards


def build_fishing_boat(name: str, location, yaw: float, length: float, beam: float, mooring_target: Vector, mats, col_props):
    bm = bmesh.new()
    mat_slots = [
        mats["Boat_Red"], mats["Boat_Keel"], mats["Boat_White"],
        mats["Wood_Weathered"], mats["Window_Emissive"], mats["Rope_Hemp"], mats["Snow_Pure"],
    ]
    M_RED, M_KEEL, M_WHITE, M_DECK, M_WIN, M_ROPE, M_SNOW = 0, 1, 2, 3, 4, 5, 6

    hl, hb = length * 0.5, beam * 0.5
    n_sta, n_prof = 12, 9
    hull_rings, deck_port, deck_stbd = [], [], []

    for i in range(n_sta):
        t = i / (n_sta - 1)
        x = lerp(-hl, hl, t)
        w_env = lerp(0.64, 0.96, smoothstep(0.0, 0.25, t)) if t < 0.25 else max(0.02, math.cos(((t - 0.25) / 0.75) * math.pi * 0.5) ** 0.72)
        sheer_z = 0.62 + 0.32 * ((t - 0.42) ** 2) * 2.1 + 0.24 * (t ** 3)
        keel_z = -0.50 + 0.22 * (t ** 2.6) + 0.14 * ((1.0 - t) ** 3)
        ring = []
        for j in range(n_prof):
            u = lerp(-1.0, 1.0, j / (n_prof - 1))
            au = abs(u)
            ring.append(bm.verts.new((x, u * hb * w_env * (0.88 + 0.12 * au), lerp(keel_z, sheer_z, au ** 1.45))))
        hull_rings.append(ring)
        deck_port.append(ring[0])
        deck_stbd.append(ring[-1])

    for i in range(n_sta - 1):
        r0, r1 = hull_rings[i], hull_rings[i + 1]
        for j in range(n_prof - 1):
            f = bm.faces.new((r0[j], r1[j], r1[j + 1], r0[j + 1]))
            f.material_index = M_KEEL if f.calc_center_median().z < 0.08 else M_RED
            f.smooth = True

    bm.faces.new(list(reversed(hull_rings[0]))).material_index = M_RED
    for i in range(n_sta - 1):
        bm.faces.new((deck_port[i], deck_stbd[i], deck_stbd[i + 1], deck_port[i + 1])).material_index = M_DECK

    for side_pts in (deck_port, deck_stbd):
        bm_add_tube_along_points(bm, [v.co + Vector((0, 0, 0.03)) for v in side_pts], [0.05] * len(side_pts), segments=6, mat_idx=M_WHITE)

    # Crisp white wheelhouse cabin + snow-dusted roof (matches frame_01 & frame_16!)
    cab_l, cab_w, cab_h = length * 0.28, beam * 0.62, 1.24
    cab_x, deck_z = length * 0.06, 0.62
    bm_add_box(bm, (cab_l, cab_w, cab_h), center=(cab_x, 0.0, deck_z + cab_h * 0.5), mat_idx=M_WHITE)
    bm_add_box(bm, (cab_l + 0.24, cab_w + 0.20, 0.10), center=(cab_x + 0.04, 0.0, deck_z + cab_h + 0.04), mat_idx=M_WHITE)
    bm_add_box(bm, (cab_l + 0.16, cab_w + 0.12, 0.10), center=(cab_x + 0.04, 0.0, deck_z + cab_h + 0.12), mat_idx=M_SNOW, smooth=True)
    bm_add_box(bm, (0.06, cab_w * 0.68, 0.40), center=(cab_x + cab_l * 0.5 + 0.01, 0.0, deck_z + cab_h * 0.64), mat_idx=M_WIN)
    for ys in (-1.0, 1.0):
        bm_add_box(bm, (cab_l * 0.56, 0.06, 0.38), center=(cab_x, ys * (cab_w * 0.5 + 0.01), deck_z + cab_h * 0.64), mat_idx=M_WIN)

    mast_x, mast_z, mast_h = cab_x - cab_l * 0.28, deck_z + cab_h, 2.45
    bm_add_cylinder(bm, 0.05, 0.028, mast_h, segments=7, center=(mast_x, 0.0, mast_z + mast_h * 0.5), mat_idx=M_WHITE)
    bm_add_cylinder(bm, 0.024, 0.02, 1.15, segments=6, center=(mast_x, 0.0, mast_z + mast_h * 0.74), rot=(math.pi * 0.5, 0.0, 0.0), mat_idx=M_WHITE)
    bm_add_tube_along_points(bm, [Vector((mast_x, 0, mast_z + mast_h - 0.1)), Vector((hl - 0.15, 0, 1.0))], [0.014, 0.014], segments=5, mat_idx=M_ROPE)

    if mooring_target is not None:
        inv_rot = Euler((0.0, 0.0, -yaw), "XYZ").to_matrix()
        t_loc = inv_rot @ (mooring_target - Vector(location))
        bow = Vector((hl - 0.35, 0.0, 0.96))
        pts = [bow.lerp(t_loc, k / 8.0) - Vector((0, 0, 0.22 * math.sin((k / 8.0) * math.pi))) for k in range(9)]
        bm_add_tube_along_points(bm, pts, [0.022] * len(pts), segments=5, mat_idx=M_ROPE)

    return finalize_bmesh_object(name, bm, mat_slots, col_props, location=location, rotation=(0.0, 0.0, yaw))


def build_nordic_lamp(idx: int, pos_xy, z_base: float, arm_yaw: float, post_h: float, mats, col_props):
    """Sleek L-arm Nordic waterfront/street lamp (matching frame_01 & frame_17!)."""
    tag = f"{idx:02d}"
    bm_post = bmesh.new()
    M_METAL, M_SNOW = 0, 1

    # Slender tapered vertical post + clean right-angle/arched arm
    bm_add_cylinder(bm_post, 0.095, 0.060, post_h + 0.45, segments=8, center=(0.0, 0.0, post_h * 0.5 - 0.15), mat_idx=M_METAL)
    arm_pts = [
        Vector((0.0, 0.0, post_h - 0.06)),
        Vector((0.35, 0.0, post_h + 0.16)),
        Vector((0.88, 0.0, post_h + 0.12)),
        Vector((1.05, 0.0, post_h - 0.02)),
    ]
    bm_add_tube_along_points(bm_post, arm_pts, [0.048, 0.042, 0.036, 0.030], segments=6, mat_idx=M_METAL)
    ltop = arm_pts[-1]
    bm_add_cylinder(bm_post, 0.24, 0.07, 0.12, segments=8, center=(ltop.x, 0.0, ltop.z - 0.04), mat_idx=M_METAL)
    bm_add_cylinder(bm_post, 0.21, 0.05, 0.05, segments=8, center=(ltop.x, 0.0, ltop.z + 0.03), mat_idx=M_SNOW)

    post_obj = finalize_bmesh_object(f"Lamp_{tag}", bm_post, [mats["Metal_Lamp"], mats["Snow_Pure"]], col_props, location=(pos_xy[0], pos_xy[1], z_base), rotation=(0.0, 0.0, arm_yaw))

    ca, sa = math.cos(arm_yaw), math.sin(arm_yaw)
    bl = Vector((ltop.x, 0.0, ltop.z - 0.16))
    bw = Vector((pos_xy[0] + bl.x * ca - bl.y * sa, pos_xy[1] + bl.x * sa + bl.y * ca, z_base + bl.z))

    bm_bulb = bmesh.new()
    bmesh.ops.create_icosphere(bm_bulb, subdivisions=2, radius=0.11)
    for f in bm_bulb.faces:
        f.material_index = 0
        f.smooth = True
    bulb_obj = finalize_bmesh_object(f"LampBulb_{tag}", bm_bulb, [mats["Lamp_Emissive"]], col_props, location=bw)

    empty_pl = bpy.data.objects.new(f"PointLight_Lamp_{tag}", None)
    empty_pl.empty_display_type = "SPHERE"
    empty_pl.empty_display_size = 0.25
    empty_pl.location = Vector((bw.x, bw.y, bw.z - 0.16))
    empty_pl["light_color"] = "#FFAA44"
    empty_pl["light_intensity"] = 18.0
    empty_pl["light_distance"] = 22.0
    link_to_collection(empty_pl, col_props)
    return post_obj, bulb_obj, empty_pl


def build_slender_arch_bridge(col_props, mats):
    """
    Slender dark-timber arched footbridge spanning East-West across the fjord-level forest creek
    with vertical wooden pilings standing cleanly in the mirror water (matches frame_10!).
    """
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")
    mat_slots = [mats["Wood_Pier_Dark"], mats["Wood_Weathered"], mats["Snow_Pure"]]
    M_DARK, M_WOOD, M_SNOW = 0, 1, 2

    span = 14.8
    width = 1.95
    arch_rise = 0.96
    end_z = 0.38

    yaw = math.atan2(BRIDGE_SPAN_DIR.y, BRIDGE_SPAN_DIR.x) - math.pi * 0.5

    def arch_z(y_l: float) -> float:
        u = clamp(y_l / (span * 0.5), -1.0, 1.0)
        return arch_rise * (1.0 - u * u)

    def arch_slope(y_l: float) -> float:
        u = clamp(y_l / (span * 0.5), -1.0, 1.0)
        return math.atan(-2.0 * arch_rise * u / (span * 0.5))

    # 1. Twin slender curved arch stringers
    n_seg = 16
    for xb in (-width * 0.44, width * 0.44):
        pts = [Vector((xb, lerp(-span * 0.5, span * 0.5, k / n_seg), arch_z(lerp(-span * 0.5, span * 0.5, k / n_seg)) - 0.12)) for k in range(n_seg + 1)]
        for k in range(n_seg):
            p0, p1 = pts[k], pts[k + 1]
            bm_add_box(bm, (0.14, (p1 - p0).length + 0.05, 0.20), center=0.5 * (p0 + p1), rot=(math.atan2(p1.z - p0.z, p1.y - p0.y), 0, 0), mat_idx=M_DARK, uv_layer=uv_layer)

    # 2. Vertical slender dark timber water pilings descending deep below creek bed (iconic silhouette in frame_10!)
    for py in (-span * 0.26, span * 0.26):
        pz = arch_z(py)
        for xb in (-width * 0.44, width * 0.44):
            h_pile = pz + end_z + 2.4
            bm_add_box(bm, (0.15, 0.15, h_pile), center=(xb, py, pz - h_pile * 0.5 - 0.08), mat_idx=M_DARK, uv_layer=uv_layer)

    # 3. Cambered deck planks + subtle snow dusting along deck edges
    n_planks = 38
    for k in range(n_planks):
        yl = lerp(-span * 0.49, span * 0.49, k / (n_planks - 1))
        bm_add_box(bm, (width, 0.24, 0.07), center=(0.0, yl, arch_z(yl)), rot=(arch_slope(yl), 0, 0), mat_idx=M_WOOD, uv_layer=uv_layer)

    # 4. Slender dual dark-wood railings (posts + top & mid curved rails + thin snow cap)
    rail_h = 0.92
    n_posts = 9
    for xs in (-1.0, 1.0):
        rx = xs * (width * 0.5 - 0.07)
        pys = [lerp(-span * 0.48, span * 0.48, k / (n_posts - 1)) for k in range(n_posts)]
        for py in pys:
            pz = arch_z(py)
            bm_add_box(bm, (0.09, 0.09, rail_h + 0.12), center=(rx, py, pz + rail_h * 0.5 - 0.04), mat_idx=M_DARK, uv_layer=uv_layer)
        for k in range(n_posts - 1):
            y0, y1 = pys[k], pys[k + 1]
            z0, z1 = arch_z(y0), arch_z(y1)
            my, mz = 0.5 * (y0 + y1), 0.5 * (z0 + z1)
            slen = math.hypot(y1 - y0, z1 - z0)
            pitch = math.atan2(z1 - z0, y1 - y0)
            bm_add_box(bm, (0.08, slen + 0.04, 0.07), center=(rx, my, mz + rail_h - 0.03), rot=(pitch, 0, 0), mat_idx=M_DARK, uv_layer=uv_layer)
            bm_add_box(bm, (0.06, slen + 0.04, 0.055), center=(rx, my, mz + rail_h * 0.48), rot=(pitch, 0, 0), mat_idx=M_DARK, uv_layer=uv_layer)
            bm_add_box(bm, (0.09, slen + 0.02, 0.04), center=(rx, my, mz + rail_h + 0.02), rot=(pitch, 0, 0), mat_idx=M_SNOW, smooth=True)

    return finalize_bmesh_object("Bridge_Forest_Arch", bm, mat_slots, col_props, location=(BRIDGE_SNAP_XY.x, BRIDGE_SNAP_XY.y, end_z), rotation=(0.0, 0.0, yaw))


def build_props(col_props, mats, surf: TerrainSurfaceSampler, rng):
    # 1. Two wooden piers extending straight west into the fjord bay (matching frame_01 & frame_16!)
    pier1, bol1 = build_pier("Pier_Main", Vector((8.2, -6.4, 1.05)), Vector((-1.6, -6.4, 1.05)), 2.3, col_props, mats, rng)
    pier2, bol2 = build_pier("Pier_North", Vector((2.2, 16.5, 1.05)), Vector((-5.6, 16.5, 1.05)), 2.1, col_props, mats, rng)

    # 2. Two red-and-white Nordic fishing boats moored beside each pier
    b1_loc = Vector(( 0.2, -8.8, WATER_LEVEL))
    b2_loc = Vector((-3.6, 14.2, WATER_LEVEL))
    m1 = min(bol1, key=lambda v: (v - b1_loc).length)
    m2 = min(bol2, key=lambda v: (v - b2_loc).length)

    boat1 = build_fishing_boat("Boat_Nordic_01", b1_loc, math.radians(176.0), 6.4, 2.25, m1, mats, col_props)
    boat2 = build_fishing_boat("Boat_Nordic_02", b2_loc, math.radians(172.0), 5.6, 1.98, m2, mats, col_props)

    # 3. 6 Sleek Nordic waterfront & village streetlamps (placed cleanly with safe wall clearance!)
    lamp_specs = [
        ((16.0, -13.6), None,  135.0, 3.55),  # Lamp_01: Cleanly in front of foreground cedar cabin snowbank!
        ((-0.8,  -5.4), 1.05,  -90.0, 3.55),  # Lamp_02: Pier_Main outer lamp above Boat_Nordic_01!
        ((-4.8,  17.4), 1.05,  -95.0, 3.55),  # Lamp_03: Pier_North outer lamp above Boat_Nordic_02!
        (( 3.2,   8.0), 1.45, -145.0, 3.65),  # Lamp_04: Mid-village waterfront lane
        ((14.8,   1.2), None, -115.0, 3.70),  # Lamp_05: Below elevated hillside charcoal cabin
        (( 0.4,  29.0), 1.40, -140.0, 3.60),  # Lamp_06: Far north waterfront dock glow
    ]
    lamps = []
    for i, (xy, zov, yaw_deg, ph) in enumerate(lamp_specs, start=1):
        zb = zov if zov is not None else (surf.sample(xy[0], xy[1])[0] - 0.05)
        lamps.append(build_nordic_lamp(i, xy, zb, math.radians(yaw_deg), ph, mats, col_props))

    # 4. Slender dark-timber arched footbridge over the fjord-level forest creek
    bridge = build_slender_arch_bridge(col_props, mats)
    return [pier1, pier2], [boat1, boat2], lamps, bridge


# ==============================================================================
# 8. COLLECTION 4: FEATHERY SNOW-LADEN SPRUCES, GNARLED WINTER TREES & STONES
# ==============================================================================

def create_feathery_spruce_prototype(name: str, height: float, base_radius: float, n_whorls: int, mats, seed: int):
    """
    Create a realistic low-poly feathery Nordic spruce prototype mesh (matches frame_04-11!):
    - Tapered dark bark trunk
    - Multi-tier radiating, gracefully drooping curved branch-frond cards with clean (0..1, 0..1) UVs!
    - Three.js binds a high-res procedural 512x512 RGBA pine-needle + snow-clump texture onto `Mat_Spruce_Fronds`
      so stars & aurora glow authentically right through the feathery snow-laden boughs!
    """
    rng = random.Random(seed)
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")
    M_BARK, M_FROND = 0, 1

    # Slender tapered trunk anchored 0.6m below origin
    trunk_h = height * 0.94 + 0.6
    bm_add_cylinder(bm, base_radius * 0.085, 0.025, trunk_h, segments=6, center=(0, 0, trunk_h * 0.5 - 0.6), mat_idx=M_BARK)

    # Add arched radiating frond cards in natural irregular whorls from bottom skirt up to slender spire!
    for w_i in range(n_whorls):
        frac = w_i / max(1, n_whorls - 1)  # 0=bottom, 1=spire tip
        z_attach = lerp(height * 0.10, height * 0.92, frac ** 0.94)
        # Authentic Nordic spruce profile: full wide drooping bottom boughs tapering to a narrow delicate spire
        bough_len = base_radius * ((1.0 - frac * 0.84) ** 0.80) * rng.uniform(0.90, 1.12)
        bough_w = bough_len * lerp(0.68, 0.82, frac)
        # Steeper authentic winter snow-laden droop so lush snowy upper bough surfaces face eye-level cameras!
        droop = bough_len * lerp(0.54, 0.24, frac)
        n_boughs = 7 if frac < 0.35 else (6 if frac < 0.72 else 4)
        phase = w_i * 0.93 + rng.uniform(-0.2, 0.2)

        for b in range(n_boughs):
            ang = math.tau * b / n_boughs + phase + rng.uniform(-0.18, 0.18)
            ca, sa = math.cos(ang), math.sin(ang)
            rad_dir = Vector((ca, sa, 0.0))
            side_dir = Vector((-sa, ca, 0.0))
            roll = rng.uniform(-0.26, 0.26)
            cr, sr = math.cos(roll), math.sin(roll)

            # 2-segment gracefully arching/drooping frond card (6 vertices, 2 quads -> ultra-light 4 tris!)
            p0 = Vector((0.0, 0.0, z_attach + rng.uniform(-0.12, 0.12))) + rad_dir * 0.05
            p1 = p0 + rad_dir * (bough_len * 0.52) + Vector((0, 0, -droop * 0.32 + bough_len * 0.06))
            p2 = p0 + rad_dir * bough_len + Vector((0, 0, -droop))

            # Tilt side vector slightly upward on outer edges so cards catch moonlight & snow naturally
            w_vec = (side_dir * cr + Vector((0, 0, 1)) * sr * 0.45)

            v0l = bm.verts.new(p0 - w_vec * (bough_w * 0.26))
            v0r = bm.verts.new(p0 + w_vec * (bough_w * 0.26))
            v1l = bm.verts.new(p1 - w_vec * (bough_w * 0.56) + Vector((0, 0, 0.05)))
            v1r = bm.verts.new(p1 + w_vec * (bough_w * 0.56) + Vector((0, 0, 0.05)))
            v2l = bm.verts.new(p2 - w_vec * (bough_w * 0.30))
            v2r = bm.verts.new(p2 + w_vec * (bough_w * 0.30))

            q1 = bm.faces.new((v0l, v0r, v1r, v1l))
            q2 = bm.faces.new((v1l, v1r, v2r, v2l))
            for q, uv_coords in (
                (q1, [(0.0, 0.0), (1.0, 0.0), (1.0, 0.52), (0.0, 0.52)]),
                (q2, [(0.0, 0.52), (1.0, 0.52), (1.0, 1.0), (0.0, 1.0)]),
            ):
                q.material_index = M_FROND
                q.smooth = True
                for loop, uv in zip(q.loops, uv_coords):
                    loop[uv_layer].uv = uv

    # Crossed vertical leader tip cards at the very top spire (delicate silhouette against aurora!)
    tip_h = height * 0.16
    tip_w = base_radius * 0.22
    tip_z0 = height * 0.86
    for ang in (0.0, math.pi * 0.5):
        sdir = Vector((math.cos(ang), math.sin(ang), 0.0)) * tip_w
        va = bm.verts.new(-sdir + Vector((0, 0, tip_z0)))
        vb = bm.verts.new( sdir + Vector((0, 0, tip_z0)))
        vc = bm.verts.new( sdir * 0.4 + Vector((0, 0, tip_z0 + tip_h)))
        vd = bm.verts.new(-sdir * 0.4 + Vector((0, 0, tip_z0 + tip_h)))
        ft = bm.faces.new((va, vb, vc, vd))
        ft.material_index = M_FROND
        ft.smooth = True
        for loop, uv in zip(ft.loops, [(0.0, 0.0), (1.0, 0.0), (1.0, 1.0), (0.0, 1.0)]):
            loop[uv_layer].uv = uv

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(mats["Bark_Dark"])
    mesh.materials.append(mats["Spruce_Fronds"])
    return mesh


def build_gnarled_winter_tree(name: str, location_xy, height: float, mats, col_foliage, surf: TerrainSurfaceSampler, rng):
    """Tall leafless Nordic birch/larch winter tree with fine drooping branches & twigs (matches frame_04 & frame_05!)."""
    bm = bmesh.new()
    M_DEAD = 0

    lean_x, lean_y = rng.uniform(-0.35, 0.35), rng.uniform(-0.35, 0.35)
    n_t = 9
    trunk_pts, trunk_r = [], []
    for k in range(n_t):
        t = k / (n_t - 1)
        trunk_pts.append(Vector((
            lean_x * (t ** 1.4) + 0.14 * math.sin(t * 4.2),
            lean_y * (t ** 1.4) + 0.12 * math.cos(t * 3.5),
            lerp(-0.5, height, t),
        )))
        trunk_r.append(lerp(0.22, 0.025, t ** 0.85))
    bm_add_tube_along_points(bm, trunk_pts, trunk_r, segments=6, mat_idx=M_DEAD)

    # Rich radiating branches + fine drooping winter twigs
    n_branches = 11
    for b in range(n_branches):
        t_a = lerp(0.32, 0.94, b / (n_branches - 1))
        ia = clamp(int(t_a * (n_t - 1)), 1, n_t - 2)
        ps = trunk_pts[ia]
        ang = b * 2.28 + rng.uniform(-0.3, 0.3)
        blen = lerp(2.6, 0.85, (b / n_branches) ** 0.8) * (height / 8.5)
        dxy = Vector((math.cos(ang), math.sin(ang), 0.0))

        bpts = [ps]
        brad = [trunk_r[ia] * 0.58]
        for s in range(1, 5):
            st = s / 4.0
            # Arch upward then droop softly at the winter tips (frame_04-05 iconic silhouette!)
            dz = blen * (0.45 * st - 0.36 * st * st)
            bpts.append(ps + dxy * (blen * st) + Vector((0, 0, dz)) + Vector((rng.uniform(-0.1, 0.1), rng.uniform(-0.1, 0.1), 0)))
            brad.append(lerp(trunk_r[ia] * 0.52, 0.014, st))
        bm_add_tube_along_points(bm, bpts, brad, segments=4, mat_idx=M_DEAD)

        # Delicate drooping sub-twigs
        for sub_idx in (2, 3):
            ts = bpts[sub_idx]
            for sgn in (-1.0, 1.0):
                tang = ang + sgn * rng.uniform(0.45, 0.95)
                tlen = blen * 0.42
                tpts = [
                    ts,
                    ts + Vector((math.cos(tang) * tlen * 0.55, math.sin(tang) * tlen * 0.55, -tlen * 0.18)),
                    ts + Vector((math.cos(tang) * tlen, math.sin(tang) * tlen, -tlen * 0.55)),
                ]
                bm_add_tube_along_points(bm, tpts, [brad[sub_idx] * 0.65, brad[sub_idx] * 0.32, 0.008], segments=3, mat_idx=M_DEAD)

    gz, _ = surf.sample(location_xy[0], location_xy[1])
    return finalize_bmesh_object(name, bm, [mats["Deadwood"]], col_foliage, location=(location_xy[0], location_xy[1], gz))


def build_snow_stone(name: str, location_xy, scale_xyz, yaw: float, mats, col_foliage, surf: TerrainSurfaceSampler, seed: int):
    bm = bmesh.new()
    ret = bmesh.ops.create_icosphere(bm, subdivisions=3, radius=1.0)
    sx, sy, sz = scale_xyz
    for v in ret["verts"]:
        p = v.co
        n = fbm2(p.x * 1.45 + seed, p.y * 1.45 - seed * 0.7, octaves=3, seed_z=p.z * 1.45 + seed)
        d = 1.0 + 0.30 * n
        v.co.x, v.co.y, v.co.z = p.x * sx * d, p.y * sy * d, p.z * sz * d * (0.68 if p.z < 0 else 1.02)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.normal_update()
    for f in bm.faces:
        f.material_index = 0 if f.normal.z > 0.50 else 1
        f.smooth = True

    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(mats["Terrain_Snow"])
    mesh.materials.append(mats["Terrain_Rock"])

    c_snow, c_rock = hex_to_rgba("#DDE9F7"), hex_to_rgba("#272F3C")
    vcols = []
    for v in mesh.vertices:
        sw = smoothstep(0.30, 0.68, v.normal.z + 0.12 * fbm2(v.co.x * 1.6 + seed, v.co.y * 1.6)) * smoothstep(-sz * 0.12, sz * 0.22, v.co.z)
        vcols.append(lerp_rgba(c_rock, c_snow, sw))
    cattr = mesh.color_attributes.new(name="Col", type="FLOAT_COLOR", domain="CORNER")
    for poly in mesh.polygons:
        for li in poly.loop_indices:
            cattr.data[li].color = vcols[mesh.loops[li].vertex_index]

    gz, _ = surf.sample(location_xy[0], location_xy[1])
    obj = bpy.data.objects.new(name, mesh)
    obj.location = Vector((location_xy[0], location_xy[1], gz + sz * 0.08))
    obj.rotation_euler = Euler((0, 0, yaw), "XYZ")
    link_to_collection(obj, col_foliage)
    return obj


def build_foliage(col_foliage, mats, surf: TerrainSurfaceSampler, rng):
    """
    Build 118 Linked-Duplicate feathery snow-laden Nordic spruces (distributed across the
    forest trail, creek banks, bridge frame, AND mountain slopes just like frame_01 & frame_06!),
    6 tall gnarled leafless winter trees, and 18 smooth snow-dusted bank boulders.
    """
    proto_specs = [
        ("Mesh_Spruce_XS",  6.2, 2.15, 10, 101),
        ("Mesh_Spruce_S",   8.4, 2.65, 11, 202),
        ("Mesh_Spruce_M",  11.0, 3.20, 12, 303),
        ("Mesh_Spruce_L",  13.8, 3.75, 13, 404),
        ("Mesh_Spruce_XL", 16.5, 4.25, 14, 505),
    ]
    proto_meshes = [create_feathery_spruce_prototype(nm, h, r, wh, mats, sd) for (nm, h, r, wh, sd) in proto_specs]

    cabin_exclusions = [
        (11.6, -7.5, 7.2), (21.2, -5.5, 7.8), (17.2, 8.2, 6.8), (8.0, 4.8, 6.5),
        (5.4, 14.2, 6.5), (12.2, 18.5, 6.5), (3.2, 24.2, 6.5), (0.8, 34.0, 6.2),
    ]

    def is_valid_spruce(x: float, y: float, placed, allow_mountain=False):
        s = get_terrain_sample(x, y)
        if s["d_water"] < 1.8:
            return False
        if not allow_mountain and (s["z"] > 22.0 or s["z"] < 0.65):
            return False
        if allow_mountain and (s["z"] > 48.0 or s["z"] < 2.0):
            return False
        # Keep the snowdrift footpath and creek channel open!
        if s["d_trail"] < 3.0:
            return False
        if y < -6.0 and s["d_stream"] < 5.0:
            return False
        if math.hypot(x - BRIDGE_SNAP_XY.x, y - BRIDGE_SNAP_XY.y) < 7.2:
            return False
        for cx, cy, cr in cabin_exclusions:
            if math.hypot(x - cx, y - cy) < cr:
                return False
        # Preserve Shot 1 camera sightline (12, -23) -> village & Shot 4 bridge sightline (4.2, -45) -> village!
        if -29.0 < y < -13.0 and 5.0 < x < 17.0:
            return False
        if -44.0 < y < -14.0 and 0.5 < x < 9.5:
            return False
        min_sep = 4.2 if not allow_mountain else 5.5
        for px, py in placed:
            if math.hypot(x - px, y - py) < min_sep:
                return False
        return True

    # Hand-choreographed hero spruces framing Shot 2 (trail), Shot 3 (creek mirror), Shot 4 (bridge), & Shot 1 (cliff flanks!)
    curated = [
        # Shot 3 Creek Banks (left & right cathedral lining frame_06-09 — keeping Shot 2 trail view clean!)
        (-13.8, -73.0, 3), (-3.0, -76.5, 4), (-11.6, -61.0, 3), (1.4, -66.5, 4),
        (-7.8,  -54.0, 4), (4.8,  -57.0, 3), (-4.6,  -46.0, 3), (8.6, -48.0, 4),
        (-2.6,  -39.0, 2), (11.8, -39.5, 3),
        # Shot 4 Bridge Left & Right Hero Spruces (matches frame_10 & frame_11 iconic tall left spruce!)
        (-3.6,  -36.5, 4), (-1.4, -29.5, 3), (12.6, -33.5, 3), (15.8, -37.5, 4),
        (17.2,  -28.0, 3), (-6.8, -28.0, 3),
        # Shot 2 Trail Framing
        (-23.5, -74.0, 3), (-21.5, -64.0, 4), (-18.0, -54.0, 3), (-14.5, -45.0, 3),
        # Village Backdrop & Right Craggy Cliff Flanks (matches frame_01 & frame_18!)
        (27.5,   4.5, 3),  (31.0,  14.0, 4),  (25.5,  22.0, 3),  (18.5,  29.0, 2),
        (13.5,  36.5, 2),  ( 9.0,  44.0, 3),  (29.0,  -2.0, 3),  (34.0,  -9.5, 4),
        (36.5,   5.0, 4),  (35.0,  26.0, 3),  (22.5,  36.0, 3),
    ]

    placed, spruces = [], []
    for x, y, pi in curated:
        gz, _ = surf.sample(x, y)
        if gz > 0.35:
            placed.append((x, y))
            obj = bpy.data.objects.new(f"Spruce_{len(spruces) + 1:03d}", proto_meshes[pi])
            obj.location = Vector((x, y, gz))
            obj.rotation_euler = Euler((0, 0, rng.uniform(0, math.tau)), "XYZ")
            obj.scale = Vector((1, 1, 1))
            link_to_collection(obj, col_foliage)
            spruces.append(obj)

    # Scatter lush forest spruces (up to 92)
    attempts = 0
    while len(spruces) < 92 and attempts < 2200:
        attempts += 1
        zone = rng.random()
        if zone < 0.72:
            x, y = rng.uniform(-38.0, 28.0), rng.uniform(-98.0, -24.0)
            allow_m = False
        else:
            x, y = rng.uniform(16.0, 56.0), rng.uniform(-24.0, 58.0)
            allow_m = True
        if is_valid_spruce(x, y, placed, allow_mountain=allow_m):
            placed.append((x, y))
            pi = rng.choices([0, 1, 2, 3, 4], weights=[12, 22, 30, 24, 12])[0]
            gz, _ = surf.sample(x, y)
            obj = bpy.data.objects.new(f"Spruce_{len(spruces) + 1:03d}", proto_meshes[pi])
            obj.location = Vector((x, y, gz))
            obj.rotation_euler = Euler((0, 0, rng.uniform(0, math.tau)), "XYZ")
            obj.scale = Vector((1, 1, 1))
            link_to_collection(obj, col_foliage)
            spruces.append(obj)

    # Scatter distant alpine pines clinging to the far-left serrated mountain range (matches frame_01!)
    attempts = 0
    while len(spruces) < 118 and attempts < 1400:
        attempts += 1
        x = rng.uniform(-125.0, -45.0)
        y = rng.uniform(62.0, 118.0)
        gz, nrm = surf.sample(x, y)
        if 1.5 < gz < 44.0 and nrm.z > 0.55:
            if all(math.hypot(x - px, y - py) > 7.5 for px, py in placed):
                placed.append((x, y))
                pi = rng.choices([0, 1, 2], weights=[40, 40, 20])[0]
                obj = bpy.data.objects.new(f"Spruce_{len(spruces) + 1:03d}", proto_meshes[pi])
                obj.location = Vector((x, y, gz))
                obj.rotation_euler = Euler((0, 0, rng.uniform(0, math.tau)), "XYZ")
                obj.scale = Vector((1, 1, 1))
                link_to_collection(obj, col_foliage)
                spruces.append(obj)

    # 6 Tall Gnarled Leafless Winter Trees (hero placement right along Shot 2 snow trail — frame_04 & frame_05!)
    dead_specs = [
        ((-16.2, -62.5), 9.4),  # Left-center foreground tall bare winter tree (frame_04/05!)
        (( -9.4, -63.0), 8.8),  # Right-foreground bare winter tree overhanging snow spruce (frame_04/05!)
        ((-12.5, -51.5), 8.2),  # Deeper trail bare winter tree
        (( -7.8, -40.0), 7.6),  # West bank near bridge
        (( 14.5, -42.0), 8.0),  # East forest slope
        (( 24.0,  16.0), 7.4),  # Hillside behind village
    ]
    dead_trees = [build_gnarled_winter_tree(f"DeadTree_{i:02d}", xy, h, mats, col_foliage, surf, rng) for i, (xy, h) in enumerate(dead_specs, start=1)]

    # 18 Smooth Snow-Dusted Creek Bank & Shoreline Stones (frame_06-09 & frame_12)
    stone_specs = [
        (( 4.8, -12.8), (1.7, 1.3, 1.05)),  # Foreground snowbank boulder left of Rorbu_01 (frame_12-14!)
        (( 4.2,   9.5), (1.3, 1.0, 0.72)),
        (( 2.4,  19.8), (1.4, 1.1, 0.78)),
        ((-0.2,  29.0), (1.6, 1.2, 0.85)),
        ((-12.2, -74.5), (0.65, 0.50, 0.38)),
        ((-7.4,  -71.0), (0.55, 0.42, 0.32)),
        (( -8.5, -62.0), (0.72, 0.56, 0.40)),
        (( -0.2, -64.0), (0.68, 0.52, 0.38)),
        (( -5.4, -52.0), (0.78, 0.60, 0.44)),
        ((  3.4, -52.5), (0.70, 0.55, 0.40)),
        (( -1.6, -42.5), (0.85, 0.68, 0.48)),
        ((  7.8, -42.0), (0.82, 0.64, 0.46)),
        ((  9.6, -30.5), (0.95, 0.75, 0.52)),
        (( -1.4, -27.5), (0.90, 0.72, 0.50)),
        (( 14.5, -13.5), (0.75, 0.60, 0.42)),
        ((  6.8,  -1.8), (1.15, 0.90, 0.62)),
        ((  3.8,  11.8), (1.05, 0.82, 0.58)),
        ((-16.8, -68.5), (0.80, 0.62, 0.45)),
    ]
    boulders = [
        build_snow_stone(f"Boulder_{i:02d}", xy, sc, rng.uniform(0, math.tau), mats, col_foliage, surf, 700 + i * 19)
        for i, (xy, sc) in enumerate(stone_specs, start=1)
    ]
    return spruces, dead_trees, boulders


# ==============================================================================
# 9. COLLECTION 5: UNIFIED-LEVEL WATER MESHES (Z=0.0) & CAMERA GUIDES
# ==============================================================================

def build_water_and_guides(col_water, mats, surf: TerrainSurfaceSampler):
    """
    Build `Water_Fjord` and `Water_Stream` BOTH cleanly at Z = 0.0 so Three.js can render
    ONE unified half-res planar mirror reflection pass covering the entire bay AND forest creek!
    """
    # 1. Water_Fjord (vast fjord bay north of y = -22, strictly upward +Z face normals!)
    bm_fjord = bmesh.new()
    uv_f = bm_fjord.loops.layers.uv.new("UVMap")
    nx_w, ny_w = 64, 64
    wx0, wx1, wy0, wy1 = -150.0, 45.0, -22.0, 140.0
    gw = [[bm_fjord.verts.new((lerp(wx0, wx1, i / (nx_w - 1)), lerp(wy0, wy1, j / (ny_w - 1)), WATER_LEVEL)) for i in range(nx_w)] for j in range(ny_w)]
    for j in range(ny_w - 1):
        for i in range(nx_w - 1):
            f = bm_fjord.faces.new((gw[j][i], gw[j][i + 1], gw[j + 1][i + 1], gw[j + 1][i]))
            f.material_index = 0
            f.smooth = True
            f.normal_update()
            if f.normal.z < 0.0:
                f.normal_flip()
            for lp, uv in zip(f.loops, [(i / (nx_w - 1), j / (ny_w - 1)), ((i + 1) / (nx_w - 1), j / (ny_w - 1)), ((i + 1) / (nx_w - 1), (j + 1) / (ny_w - 1)), (i / (nx_w - 1), (j + 1) / (ny_w - 1))]):
                lp[uv_f].uv = uv
    water_fjord = finalize_bmesh_object("Water_Fjord", bm_fjord, [mats["Water_Fjord"]], col_water)

    # 2. Water_Stream (winding fjord-level forest creek ribbon at Z = 0.0 extending seamlessly into bay, strictly +Z normals!)
    bm_stream = bmesh.new()
    uv_s = bm_stream.loops.layers.uv.new("UVMap")
    n_len, n_wid = 76, 8
    gs = []
    for j in range(n_len):
        t = lerp(0.0, 0.96, j / (n_len - 1))  # Flows seamlessly all the way past the bridge into the bay!
        pt, tan = STREAM_CURVE.eval_at_t(t)
        # Right-hand perpendicular (+X when tan is +Y) so quad winding faces strictly UPWARD (+Z)!
        right_perp = Vector((tan.y, -tan.x)).normalized()
        hw = lerp(4.8, 6.8, t ** 1.3)
        gs.append([bm_stream.verts.new((pt.x + right_perp.x * lerp(-hw, hw, i / (n_wid - 1)), pt.y + right_perp.y * lerp(-hw, hw, i / (n_wid - 1)), WATER_LEVEL)) for i in range(n_wid)])
    for j in range(n_len - 1):
        for i in range(n_wid - 1):
            f = bm_stream.faces.new((gs[j][i], gs[j][i + 1], gs[j + 1][i + 1], gs[j + 1][i]))
            f.material_index = 0
            f.smooth = True
            f.normal_update()
            if f.normal.z < 0.0:
                f.normal_flip()
            for lp, uv in zip(f.loops, [(i / (n_wid - 1), j / (n_len - 1) * 14.0), ((i + 1) / (n_wid - 1), j / (n_len - 1) * 14.0), ((i + 1) / (n_wid - 1), (j + 1) / (n_len - 1) * 14.0), (i / (n_wid - 1), (j + 1) / (n_len - 1) * 14.0)]):
                lp[uv_s].uv = uv
    water_stream = finalize_bmesh_object("Water_Stream", bm_stream, [mats["Water_Stream"]], col_water)

    # 3. Camera Waypoint Empties calibrated directly to Reference Video Shots 1–5!
    z_trail_start, _ = surf.sample(-16.2, -71.0)
    cam_specs = [
        # Shot 1 / Harbor Establish (frame_01-03)
        ("Cam_Village_Start",  Vector((11.5, -22.8, 6.4)),                  Vector((-5.0,  22.0, 9.2))),
        # Shot 2 / Forest Trail Footprints (frame_04-05)
        ("Cam_Forest_Trail",   Vector((-16.2, -71.0, z_trail_start + 1.05)), Vector((-12.2, -55.0, z_trail_start + 1.35))),
        # Shot 3 / Creek Aurora Mirror Reflection (frame_06-09)
        ("Cam_Stream_View",    Vector((-8.4, -77.5, 1.35)),                 Vector((  2.5, -38.0, 3.2))),
        # Shot 4 / Slender Arch Bridge Overlooking Village (frame_10-11)
        ("Cam_Bridge_View",    Vector((  4.2, -45.2, 1.65)),                Vector((  5.8,  14.0, 5.2))),
        # Wide Panorama
        ("Cam_Fjord_Panorama", Vector((-16.0, -34.0, 17.5)),                Vector((  4.0,  20.0, 8.0))),
    ]

    cam_empties = []
    for name, pos, target in cam_specs:
        emp = bpy.data.objects.new(name, None)
        emp.empty_display_type = "ARROWS"
        emp.empty_display_size = 1.4
        emp.location = pos
        emp.rotation_euler = (target - pos).normalized().to_track_quat("-Z", "Y").to_euler("XYZ")
        emp["look_at_threejs"] = [round(target.x, 3), round(target.z, 3), round(-target.y, 3)]
        link_to_collection(emp, col_water)
        cam_empties.append(emp)

    return water_fjord, water_stream, cam_empties


# ==============================================================================
# 10. TRANSFORM APPLICATION, TRIANGLE AUDIT & GLB EXPORT
# ==============================================================================

def apply_transforms_and_verify_normals():
    bpy.context.view_layer.update()
    for obj in bpy.data.objects:
        if obj.type == "MESH" and obj.data.users == 1:
            rot_scale = obj.matrix_world.to_3x3().to_4x4()
            if rot_scale != Matrix.Identity(4):
                obj.data.transform(rot_scale)
                obj.rotation_euler = Euler((0, 0, 0), "XYZ")
                obj.scale = Vector((1, 1, 1))
                obj.data.update()


def audit_triangle_counts():
    bpy.context.view_layer.update()
    total_tris, unique_meshes, by_col = 0, {}, {}
    for obj in bpy.data.objects:
        if obj.type != "MESH":
            continue
        mesh = obj.data
        mesh.calc_loop_triangles()
        nt = len(mesh.loop_triangles)
        total_tris += nt
        unique_meshes[mesh.name] = nt
        cn = obj.users_collection[0].name if obj.users_collection else "Scene"
        by_col[cn] = by_col.get(cn, 0) + nt
    return total_tris, sum(unique_meshes.values()), by_col


def collect_guide_empties_json():
    bpy.context.view_layer.update()
    data = {
        "coordinate_system": "Three.js Y-up (x=bx, y=bz, z=-by)",
        "point_lights": {},
        "cameras": {},
    }
    to3 = lambda v: {"x": round(v.x, 3), "y": round(v.z, 3), "z": round(-v.y, 3)}
    for obj in sorted(bpy.data.objects, key=lambda o: o.name):
        if obj.type != "EMPTY":
            continue
        pos = obj.matrix_world.translation
        if obj.name.startswith("PointLight_"):
            data["point_lights"][obj.name] = {
                "position": to3(pos),
                "color": obj.get("light_color", "#FFAA44"),
                "intensity": obj.get("light_intensity", 18.0),
                "distance": obj.get("light_distance", 22.0),
            }
        elif obj.name.startswith("Cam_"):
            entry = {"position": to3(pos)}
            if "look_at_threejs" in obj:
                la = obj["look_at_threejs"]
                entry["lookAt"] = {"x": round(float(la[0]), 3), "y": round(float(la[1]), 3), "z": round(float(la[2]), 3)}
            data["cameras"][obj.name] = entry
    return data


def export_scene_glb(filepath: str):
    rna_props = {p.identifier for p in bpy.ops.export_scene.gltf.get_rna_type().properties}
    kwargs = {
        "filepath": filepath, "export_format": "GLB", "export_yup": True,
        "export_extras": True, "export_apply": True, "export_normals": True,
        "export_texcoords": True, "export_materials": "EXPORT", "use_selection": False,
    }
    if "export_vertex_color" in rna_props:
        kwargs["export_vertex_color"] = "MATERIAL"
    elif "export_colors" in rna_props:
        kwargs["export_colors"] = True
    if "export_attributes" in rna_props:
        kwargs["export_attributes"] = True
    if "export_cameras" in rna_props:
        kwargs["export_cameras"] = False
    if "export_lights" in rna_props:
        kwargs["export_lights"] = False
    bpy.ops.export_scene.gltf(**{k: v for k, v in kwargs.items() if k in rna_props})


def main():
    rng = random.Random(RANDOM_SEED)
    clear_scene()

    col_terrain = get_or_create_collection("Terrain")
    col_village = get_or_create_collection("Village")
    col_props = get_or_create_collection("Props")
    col_foliage = get_or_create_collection("Foliage")
    col_water = get_or_create_collection("Water_And_Guides")

    mats = create_material_library()

    terrain_obj, fp_obj, fp_count, surf = build_terrain_and_footprints(col_terrain, mats)
    cabins = build_village(col_village, mats, surf, rng)
    piers, boats, lamps, bridge = build_props(col_props, mats, surf, rng)
    spruces, dead_trees, boulders = build_foliage(col_foliage, mats, surf, rng)
    water_fjord, water_stream, cam_empties = build_water_and_guides(col_water, mats, surf)

    apply_transforms_and_verify_normals()
    total_tris, unique_tris, col_tris = audit_triangle_counts()

    out_path = get_output_glb_path()
    export_scene_glb(out_path)
    size_mb = os.path.getsize(out_path) / (1024.0 * 1024.0) if os.path.exists(out_path) else 0.0
    guides = collect_guide_empties_json()

    print("\n" + "=" * 72)
    print("NORDIC LOFOTEN FJORD AURORA NIGHT (REFERENCE-MATCHED) - COMPLETE")
    print("=" * 72)
    print(f"Blender Version    : {bpy.app.version_string}")
    print(f"Output GLB         : {out_path} ({size_mb:.2f} MB)")
    print(f"Total Rendered Tris: {total_tris:,}  (Unique Mesh Tris: {unique_tris:,})")
    for cn, cnt in sorted(col_tris.items()):
        print(f"  - {cn:<18s}: {cnt:,}")
    print(
        f"Assets Built       : {len(cabins)} Rorbu cabins, {len(piers)} piers, {len(boats)} boats, "
        f"{len(lamps)} lamps, {len(spruces)} feathery spruces, {len(dead_trees)} winter trees, "
        f"{len(boulders)} boulders, {fp_count} footprints"
    )
    print("\n--- THREE.JS WORLD COORDINATES JSON ---")
    print(json.dumps(guides, indent=2, ensure_ascii=False))
    print("=" * 72 + "\n")


if __name__ == "__main__":
    main()
