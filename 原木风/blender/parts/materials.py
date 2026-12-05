"""
Calibrated PBR Material Library for the 9m2 Warm Cream-Wood Dual Gaming Room.
Every base color is matched directly to our reference photo color samples (sRGB -> Linear).
"""
import os
import bpy
from .utils import srgb

TEX_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "textures"))
_IMG_CACHE = {}


def load_image(filename, colorspace="sRGB"):
    path = os.path.join(TEX_DIR, filename)
    key = (path, colorspace)
    if key in _IMG_CACHE:
        return _IMG_CACHE[key]
    if not os.path.exists(path):
        raise FileNotFoundError(f"Texture not found: {path}")
    img = bpy.data.images.load(path, check_existing=True)
    img.colorspace_settings.name = colorspace
    _IMG_CACHE[key] = img
    return img


def make_pbr_mat(
    name,
    color=(235, 230, 224),
    roughness=0.55,
    metallic=0.0,
    tex=None,
    bump_tex=None,
    bump_strength=0.12,
    normal_tex=None,
    normal_strength=0.8,
    emission_color=None,
    emission_tex=None,
    emission_strength=0.0,
    alpha=1.0,
    transmission=0.0,
    ior=1.45,
    coat=0.0,
    uv_repeat=None,
):
    if name in bpy.data.materials:
        return bpy.data.materials[name]
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    out.location = (450, 0)
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.location = (120, 0)
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    bsdf.inputs["Base Color"].default_value = srgb(*color)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if "IOR" in bsdf.inputs:
        bsdf.inputs["IOR"].default_value = ior
    if "Coat Weight" in bsdf.inputs and coat > 0.0:
        bsdf.inputs["Coat Weight"].default_value = coat
    if "Transmission Weight" in bsdf.inputs and transmission > 0.0:
        bsdf.inputs["Transmission Weight"].default_value = transmission
    if alpha < 1.0:
        bsdf.inputs["Alpha"].default_value = alpha
        mat.blend_method = 'BLEND' if hasattr(mat, 'blend_method') else 'HASHED'

    mapping = None
    if uv_repeat is not None and (tex or bump_tex or normal_tex or emission_tex):
        tc = nt.nodes.new("ShaderNodeTexCoord")
        tc.location = (-700, 0)
        mapping = nt.nodes.new("ShaderNodeMapping")
        mapping.location = (-500, 0)
        mapping.inputs["Scale"].default_value = (uv_repeat[0], uv_repeat[1], 1.0)
        nt.links.new(tc.outputs["UV"], mapping.inputs["Vector"])

    if tex is not None:
        tn = nt.nodes.new("ShaderNodeTexImage")
        tn.location = (-260, 220)
        tn.image = load_image(tex, "sRGB")
        if mapping:
            nt.links.new(mapping.outputs["Vector"], tn.inputs["Vector"])
        nt.links.new(tn.outputs["Color"], bsdf.inputs["Base Color"])

    if emission_tex is not None:
        etn = nt.nodes.new("ShaderNodeTexImage")
        etn.location = (-260, -40)
        etn.image = load_image(emission_tex, "sRGB")
        if mapping:
            nt.links.new(mapping.outputs["Vector"], etn.inputs["Vector"])
        nt.links.new(etn.outputs["Color"], bsdf.inputs["Emission Color"])
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    elif emission_color is not None and emission_strength > 0.0:
        bsdf.inputs["Emission Color"].default_value = srgb(*emission_color)
        bsdf.inputs["Emission Strength"].default_value = emission_strength

    if normal_tex is not None:
        ntx = nt.nodes.new("ShaderNodeTexImage")
        ntx.location = (-320, -320)
        ntx.image = load_image(normal_tex, "Non-Color")
        if mapping:
            nt.links.new(mapping.outputs["Vector"], ntx.inputs["Vector"])
        nm = nt.nodes.new("ShaderNodeNormalMap")
        nm.location = (-60, -320)
        nm.inputs["Strength"].default_value = normal_strength
        nt.links.new(ntx.outputs["Color"], nm.inputs["Color"])
        nt.links.new(nm.outputs["Normal"], bsdf.inputs["Normal"])
    elif bump_tex is not None:
        btx = nt.nodes.new("ShaderNodeTexImage")
        btx.location = (-320, -320)
        btx.image = load_image(bump_tex, "Non-Color")
        if mapping:
            nt.links.new(mapping.outputs["Vector"], btx.inputs["Vector"])
        bm = nt.nodes.new("ShaderNodeBump")
        bm.location = (-60, -320)
        bm.inputs["Strength"].default_value = bump_strength
        bm.inputs["Distance"].default_value = 0.005
        nt.links.new(btx.outputs["Color"], bm.inputs["Height"])
        nt.links.new(bm.outputs["Normal"], bsdf.inputs["Normal"])

    return mat


def build_materials():
    M = {}

    # --- Architectural Surfaces ---
    M["wall_white"] = make_pbr_mat("Wall_MatteWhite", color=(240, 235, 229), roughness=0.86)
    M["ceiling_white"] = make_pbr_mat("Ceiling_MatteWhite", color=(244, 240, 236), roughness=0.88)
    M["hallway_wall"] = make_pbr_mat("Hallway_Wall", color=(236, 229, 221), roughness=0.86)
    M["hallway_chalkboard"] = make_pbr_mat("Hallway_Chalkboard", color=(42, 42, 46), roughness=0.82)
    M["cabinet_white_pet"] = make_pbr_mat("Cabinet_WarmWhitePET", color=(244, 242, 238), roughness=0.28, coat=0.15)
    M["cabinet_gap"] = make_pbr_mat("Cabinet_ShadowGap", color=(52, 48, 45), roughness=0.9)

    # --- Woods & Floor ---
    M["beech_desktop"] = make_pbr_mat("Wood_BeechDesktop", tex="beech_desktop.png", roughness=0.36, coat=0.12, uv_repeat=(0.75, 0.75))
    M["oak_cabinet"] = make_pbr_mat("Wood_OakCabinet", tex="oak_cabinet.png", roughness=0.52, uv_repeat=(1.1, 1.1))
    M["oak_side_table"] = make_pbr_mat("Wood_OakSideTable", tex="beech_desktop.png", roughness=0.42, uv_repeat=(1.4, 1.4))
    M["walnut_dark"] = make_pbr_mat("Wood_WalnutDark", tex="walnut_dark.png", roughness=0.45, uv_repeat=(2.0, 2.0))
    M["floor_oak"] = make_pbr_mat(
        "Floor_OakPlank",
        tex="floor_oak.png",
        bump_tex="floor_oak_bump.png",
        bump_strength=0.05,
        roughness=0.40,
        uv_repeat=(1.25, 1.20),
    )

    # --- Pegboards ---
    # Desk white pegboard is 2.87m x 0.64m (aspect 4.48:1) -> exact proportional tiling for slim vertical SKADIS slots!
    M["pegboard_white"] = make_pbr_mat("Pegboard_WhiteSkadis", tex="pegboard_white_skadis.png", roughness=0.55, uv_repeat=(13.5, 3.0))
    M["pegboard_wood_skadis"] = make_pbr_mat("Pegboard_WoodSkadis", tex="pegboard_wood_skadis.png", roughness=0.58, uv_repeat=(2.6, 2.7))
    M["pegboard_right_wood"] = make_pbr_mat("Pegboard_RightBirch", tex="pegboard_right_wood.png", roughness=0.58)

    # --- Fabrics, Rugs, Baskets ---
    M["wool_rug"] = make_pbr_mat("Rug_WoolSpiral", tex="wool_rug.png", roughness=0.95)
    M["sofa_cream"] = make_pbr_mat("Fabric_SofaCream", tex="sofa_cream.png", roughness=0.88, uv_repeat=(2.5, 2.5))
    M["sofa_pillow"] = make_pbr_mat("Fabric_SofaPillow", tex="sofa_cream.png", roughness=0.90, uv_repeat=(3.0, 3.0))
    M["terracotta_throw"] = make_pbr_mat(
        "Fabric_TerracottaThrow",
        tex="terracotta_knit.png",
        bump_tex="terracotta_knit_bump.png",
        bump_strength=0.22,
        roughness=0.93,
        uv_repeat=(2.8, 2.8),
    )
    M["boucle_mat"] = make_pbr_mat(
        "Fabric_BoucleMat",
        tex="boucle_mat.png",
        roughness=0.96,
        uv_repeat=(3.8, 3.8),
    )
    M["rattan_basket"] = make_pbr_mat(
        "Rattan_BasketWeave",
        tex="rattan_weave.png",
        bump_tex="rattan_weave_bump.png",
        bump_strength=0.26,
        roughness=0.78,
        uv_repeat=(2.8, 2.8),
    )
    M["felt_charcoal"] = make_pbr_mat("Felt_CharcoalMat", tex="felt_charcoal.png", roughness=0.94, uv_repeat=(3.0, 3.0))
    M["linen_lampshade"] = make_pbr_mat(
        "Fabric_LinenShade",
        color=(246, 226, 190),
        roughness=0.82,
        emission_color=(255, 206, 138),
        emission_strength=1.1,
    )

    # --- Window & Glass ---
    M["honeycomb_blinds"] = make_pbr_mat(
        "Window_HoneycombBlinds",
        tex="honeycomb_blinds.png",
        emission_tex="honeycomb_blinds.png",
        emission_strength=1.15,
        roughness=0.85,
    )
    M["door_frame_black"] = make_pbr_mat("Metal_DoorBlack", color=(32, 32, 35), roughness=0.38, metallic=0.65)
    M["fluted_glass"] = make_pbr_mat(
        "Glass_ChanghongFluted",
        color=(232, 237, 240),
        roughness=0.22,
        normal_tex="fluted_glass_normal.png",
        normal_strength=0.95,
        alpha=0.52,
        transmission=0.55,
        ior=1.52,
    )
    M["clear_glass"] = make_pbr_mat("Glass_Clear", color=(230, 238, 245), roughness=0.05, alpha=0.14, transmission=0.82)
    M["tinted_glass"] = make_pbr_mat("Glass_TintedDark", color=(26, 28, 34), roughness=0.08, alpha=0.72, transmission=0.25)

    # --- Metals & Plastics ---
    M["white_matte"] = make_pbr_mat("Plastic_WhiteMatte", color=(240, 238, 234), roughness=0.40)
    M["white_gloss"] = make_pbr_mat("Plastic_WhiteGloss", color=(246, 246, 244), roughness=0.18, coat=0.25)
    M["cream_plastic"] = make_pbr_mat("Plastic_Cream", color=(236, 224, 204), roughness=0.42)
    M["eko_cream"] = make_pbr_mat("Plastic_EkoCream", color=(222, 204, 170), roughness=0.38)
    M["cream_leather"] = make_pbr_mat("Leather_CreamChair", tex="chair_cream_leather.png", roughness=0.46, coat=0.08, uv_repeat=(1.6, 1.6))
    M["cream_leather_piping"] = make_pbr_mat("Leather_CreamPiping", color=(196, 180, 158), roughness=0.52)
    M["ergo_white"] = make_pbr_mat("Plastic_ErgoWhite", color=(234, 238, 243), roughness=0.30, coat=0.14)
    M["ergo_pad_grey"] = make_pbr_mat("Plastic_ErgoPadGrey", color=(204, 210, 218), roughness=0.52)
    M["ergo_mesh"] = make_pbr_mat("Fabric_ErgoMesh", tex="chair_ergo_mesh.png", roughness=0.76, uv_repeat=(3.2, 3.2))
    M["ergo_accent_grey"] = make_pbr_mat("Metal_ErgoDarkGrey", color=(108, 114, 124), roughness=0.35, metallic=0.68)
    M["silver_metal"] = make_pbr_mat("Metal_SilverBrushed", color=(206, 210, 214), roughness=0.28, metallic=0.85)
    M["chrome"] = make_pbr_mat("Metal_Chrome", color=(230, 234, 238), roughness=0.14, metallic=0.95)
    M["dark_gunmetal"] = make_pbr_mat("Metal_Gunmetal", color=(52, 54, 58), roughness=0.38, metallic=0.72)
    M["matte_black"] = make_pbr_mat("Plastic_MatteBlack", color=(32, 33, 36), roughness=0.48)
    M["rubber_black"] = make_pbr_mat("Rubber_Black", color=(26, 27, 30), roughness=0.75)
    M["bronze_knob"] = make_pbr_mat("Metal_Bronze", color=(184, 134, 90), roughness=0.30, metallic=0.85)

    # --- Accent Colors (Exact Matched) ---
    M["orange_gloss"] = make_pbr_mat(
        "Accent_OrangeMushroom",
        color=(220, 118, 6),
        roughness=0.14,
        coat=0.45,
        emission_color=(248, 138, 14),
        emission_strength=0.65,
    )
    M["orange_retro"] = make_pbr_mat("Accent_OrangeRetro", color=(212, 98, 10), roughness=0.35)
    M["orange_key"] = make_pbr_mat("Accent_OrangeKey", color=(234, 94, 16), roughness=0.36)
    M["mcdonalds_yellow"] = make_pbr_mat(
        "Accent_McDonaldsYellow",
        color=(250, 184, 4),
        roughness=0.22,
        emission_color=(255, 192, 16),
        emission_strength=1.15,
    )
    M["pink_pastel"] = make_pbr_mat("Accent_PinkPastel", color=(235, 196, 186), roughness=0.42)
    M["cyan_joycon"] = make_pbr_mat("Accent_CyanJoycon", color=(30, 185, 225), roughness=0.38)
    M["red_joycon"] = make_pbr_mat("Accent_RedJoycon", color=(232, 62, 56), roughness=0.38)
    M["green_leaf"] = make_pbr_mat("Plant_LeafGreen", color=(112, 148, 72), roughness=0.55)
    M["green_box"] = make_pbr_mat("Accent_GreenBox", color=(46, 118, 76), roughness=0.45)
    M["red_box"] = make_pbr_mat("Accent_RedBox", color=(196, 56, 44), roughness=0.45)
    M["yellow_cube"] = make_pbr_mat("Accent_YellowCube", color=(232, 182, 28), roughness=0.35)
    M["olive_defender"] = make_pbr_mat("LEGO_DefenderOlive", color=(158, 148, 98), roughness=0.34)
    M["ginger_cat"] = make_pbr_mat("Plush_GingerCat", tex="cat_ginger_tabby.png", roughness=0.92, uv_repeat=(1.5, 1.5))
    M["kb_wall_cream"] = make_pbr_mat("Graphic_KBWallCream", tex="kb_wall_cream.png", roughness=0.40)
    M["kb_wall_blue"] = make_pbr_mat("Graphic_KBWallBlue", tex="kb_wall_blue.png", roughness=0.40)
    M["cardboard"] = make_pbr_mat("Cardboard_Brown", color=(154, 114, 76), roughness=0.82)

    # --- Emissive Lights & RGB ---
    M["led_warm"] = make_pbr_mat(
        "LED_WarmStrip",
        color=(255, 232, 192),
        roughness=0.2,
        emission_color=(255, 212, 148),
        emission_strength=4.2,
    )
    M["led_daywhite"] = make_pbr_mat(
        "LED_LightbarWhite",
        color=(255, 246, 230),
        roughness=0.2,
        emission_color=(255, 238, 206),
        emission_strength=3.0,
    )
    M["led_tube"] = make_pbr_mat(
        "LED_FluorescentTube",
        color=(242, 244, 248),
        roughness=0.18,
        emission_color=(255, 240, 215),
        emission_strength=1.4,
    )
    M["rgb_ice_blue"] = make_pbr_mat(
        "RGB_LeftPCIceBlue",
        color=(180, 205, 255),
        roughness=0.2,
        emission_color=(150, 175, 255),
        emission_strength=2.6,
    )
    M["rgb_purple_cyan"] = make_pbr_mat(
        "RGB_RightPCPurpleCyan",
        color=(135, 110, 255),
        roughness=0.2,
        emission_color=(130, 100, 255),
        emission_strength=3.2,
    )
    M["candle_flame"] = make_pbr_mat(
        "LED_CandleWarm",
        color=(255, 190, 90),
        roughness=0.2,
        emission_color=(255, 168, 52),
        emission_strength=5.0,
    )

    # --- Graphic Textured Props ---
    M["monitor_screen"] = make_pbr_mat(
        "Screen_Monitor32",
        tex="monitor_screen.png",
        emission_tex="monitor_screen.png",
        emission_strength=1.25,
        roughness=0.18,
    )
    M["poster_popeye"] = make_pbr_mat("Graphic_Popeye", tex="poster_popeye.png", roughness=0.65)
    M["poster_saturnv"] = make_pbr_mat("Graphic_SaturnV", tex="poster_saturnv.png", roughness=0.72)
    M["times_frame_screen"] = make_pbr_mat(
        "Screen_TimesFrame",
        tex="times_frame_screen.png",
        emission_tex="times_frame_screen.png",
        emission_strength=0.95,
        roughness=0.22,
    )
    M["sign_hope"] = make_pbr_mat(
        "Sign_HOPE",
        tex="sign_hope.png",
        emission_tex="sign_hope.png",
        emission_strength=1.35,
        roughness=0.25,
    )
    M["sign_relaxed"] = make_pbr_mat(
        "Sign_RELAXED",
        tex="sign_relaxed.png",
        emission_tex="sign_relaxed.png",
        emission_strength=1.15,
        roughness=0.22,
    )
    M["xiaomi_clock"] = make_pbr_mat(
        "Screen_XiaomiClock",
        tex="xiaomi_clock.png",
        emission_tex="xiaomi_clock.png",
        emission_strength=1.10,
        roughness=0.18,
    )
    M["uforu_box"] = make_pbr_mat("Graphic_Uforu", tex="uforu_box.png", roughness=0.45)
    M["eko_bin"] = make_pbr_mat("Graphic_EkoBin", tex="eko_bin.png", roughness=0.35)
    M["soundbar_halo"] = make_pbr_mat(
        "Screen_SoundbarHalo",
        tex="soundbar_halo.png",
        emission_tex="soundbar_halo.png",
        emission_strength=1.0,
        roughness=0.22,
    )
    M["cone_speaker"] = make_pbr_mat("Graphic_ConeSpeaker", tex="cone_speaker.png", roughness=0.32, metallic=0.72)
    M["wall_art_arch"] = make_pbr_mat("Graphic_WallArtArch", tex="wall_art_arch.png", roughness=0.58)
    M["wall_art_interior"] = make_pbr_mat("Graphic_WallArtInterior", tex="wall_art_interior.png", roughness=0.58)
    M["analog_clock"] = make_pbr_mat("Graphic_AnalogClock", tex="analog_clock.png", roughness=0.30)
    M["keyboard_orange_top"] = make_pbr_mat("Graphic_OrangeKeyboard", tex="keyboard_orange_top.png", roughness=0.38)

    # Book spine materials
    for key, fn in [
        ("book_century", "book_century.png"),
        ("book_redstar", "book_redstar.png"),
        ("book_modern", "book_modern.png"),
        ("book_bernerd", "book_bernerd.png"),
        ("book_three", "book_three.png"),
    ]:
        M[key] = make_pbr_mat(f"Book_{key}", tex=fn, roughness=0.65)

    # Pastel / Figurine palette
    M["fig_pink"] = make_pbr_mat("Fig_Pink", color=(240, 178, 192), roughness=0.42)
    M["fig_blue"] = make_pbr_mat("Fig_Blue", color=(136, 192, 232), roughness=0.42)
    M["fig_yellow"] = make_pbr_mat("Fig_Yellow", color=(248, 214, 118), roughness=0.42)
    M["fig_mint"] = make_pbr_mat("Fig_Mint", color=(158, 216, 186), roughness=0.42)
    M["fig_coral"] = make_pbr_mat("Fig_Coral", color=(234, 134, 114), roughness=0.42)
    M["fig_skin"] = make_pbr_mat("Fig_Skin", color=(246, 214, 192), roughness=0.45)
    M["fig_brown"] = make_pbr_mat("Fig_Brown", color=(112, 74, 52), roughness=0.48)

    return M
