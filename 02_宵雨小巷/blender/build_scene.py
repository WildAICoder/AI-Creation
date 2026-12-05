"""Build, audit, save, export, and render the rainy ramen diorama."""
import argparse
import json
import math
from pathlib import Path
import sys

import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE))
from architecture import BASE_EAST, BASE_NORTH, BASE_SOUTH, BASE_WEST, alley_architecture, noren, plinth, roof, roof_height, shop
from figures import figures
from kitchen import kitchen
from model import COLLECTIONS, CHECKS, REG, area, box, finish_batches, palette, rgb, zone
from street import sakura, street_props

ROOT=HERE.parent
CAMERAS={
    "hero": ((13.4,-15.4,12.48),(-.37,-.08,2.67),15.45),
    "right": ((16.4,-4.5,10.2),(-.24,.02,2.55),15.75),
    "rear": ((-11.2,20.6,13.1),(-1.43,2.89,2.65),19.65),
    "left": ((-8.6,-15.6,12.8),(-.1,.16,2.48),16.35),
    "interior": ((7.7,-8.4,15.5),(-.07,-.35,1.45),9.1),
}


def camera(label):
    at,target,scale=CAMERAS[label]
    name="Camera / "+label
    obj=bpy.data.objects.get(name)
    if obj is None:
        data=bpy.data.cameras.new(name)
        obj=bpy.data.objects.new(name,data)
        COLLECTIONS["90 STUDIO"].objects.link(obj)
    obj.location=at
    obj.rotation_euler=(Vector(target)-obj.location).to_track_quat("-Z","Y").to_euler()
    obj.data.type="ORTHO"
    obj.data.ortho_scale=scale
    obj.data.clip_end=210
    bpy.context.scene.camera=obj
    return obj


def set_studio_surround(scene, ground):
    # A diffuse sweep catches the contact shadow without reflecting the storefronts.
    ground.diffuse_color=(*rgb("07080B"),1)
    material=ground.node_tree
    material.nodes.clear()
    diffuse=material.nodes.new("ShaderNodeBsdfDiffuse")
    diffuse.inputs["Color"].default_value=ground.diffuse_color
    output=material.nodes.new("ShaderNodeOutputMaterial")
    material.links.new(diffuse.outputs[0],output.inputs["Surface"])

    world=scene.world.node_tree
    world.nodes.clear()
    sky=world.nodes.new("ShaderNodeBackground")
    sky.label="Ambient light for buildings"
    sky.inputs["Color"].default_value=(.030,.041,.075,1)
    sky.inputs["Strength"].default_value=.29
    backdrop=world.nodes.new("ShaderNodeBackground")
    backdrop.label="Near-black camera backdrop"
    backdrop.inputs["Color"].default_value=(*rgb("08090C"),1)
    path=world.nodes.new("ShaderNodeLightPath")
    mix=world.nodes.new("ShaderNodeMixShader")
    output=world.nodes.new("ShaderNodeOutputWorld")
    world.links.new(path.outputs["Is Camera Ray"],mix.inputs[0])
    world.links.new(sky.outputs[0],mix.inputs[1])
    world.links.new(backdrop.outputs[0],mix.inputs[2])
    world.links.new(mix.outputs[0],output.inputs["Surface"])
    path.location=(-460,210)
    sky.location=(-460,-45)
    backdrop.location=(-460,-225)
    mix.location=(-180,0)
    output.location=(30,0)


def studio():
    zone("90 STUDIO","渲染摄影棚")
    ground=box("Studio / matte black sweep",(0,0,-1.037),(200,200,.035),"Studio ground",0)
    area("Rain sky / soft key",(-3.1,-5.5,11.7),(0,.3,1.56),790,(.59,.69,1),8.2)
    area("Cobalt rim light",(2.5,6.2,10.2),(0,0,2.66),700,(.33,.51,1),7.3)
    area("Street bounce",(7.0,-4.4,5.6),(0,-.13,2.0),162,(.65,.66,.85),6.13)
    area("Sakura pink bounce",(-6.55,-3.55,8.15),(-4.41,-.67,5.30),196,(1,.49,.54),4.12)
    area("Lantern spill onto stone",(5.72,-3.86,1.08),(3.32,-2.12,.15),28,(1,.55,.24),1.04)
    area("Soffit gold on stepped corner",(2.9,-3.4,3.26),(2.97,-.75,1.44),47,(1,.53,.25),1.75)
    area("Cloud reflection above the service lane",(-4.2,11.9,8.7),(-1.3,6.84,1.60),258,(.71,.76,1),6.6)
    area("Warm return from the rear thresholds",(-.22,9.11,3.87),(1.21,7.09,.39),72,(1,.62,.36),3.2)
    scene=bpy.context.scene
    world=bpy.data.worlds.new("Midnight blue sky")
    world.use_nodes=True
    scene.world=world
    set_studio_surround(scene,ground.data.materials[0])
    scene.render.engine="CYCLES"
    scene.cycles.samples=40
    scene.cycles.use_denoising=True
    scene.cycles.adaptive_threshold=.036
    scene.cycles.max_bounces=7
    scene.cycles.glossy_bounces=4
    scene.cycles.diffuse_bounces=3
    scene.render.resolution_percentage=100
    scene.render.image_settings.file_format="PNG"
    scene.render.image_settings.color_mode="RGB"
    scene.view_settings.view_transform="AgX"
    scene.view_settings.look="AgX - Medium High Contrast"
    scene.view_settings.exposure=.63
    if hasattr(scene,"compositing_node_group"):
        tree=bpy.data.node_groups.new("Rainy night / halation","CompositorNodeTree")
        scene.compositing_node_group=tree
        tree.interface.new_socket(name="Image",in_out="OUTPUT",socket_type="NodeSocketColor")
        end=tree.nodes.new("NodeGroupOutput")
    else:
        scene.use_nodes=True
        tree=scene.node_tree
        tree.nodes.clear()
        end=tree.nodes.new("CompositorNodeComposite")
    source=tree.nodes.new("CompositorNodeRLayers")
    glow=tree.nodes.new("CompositorNodeGlare")
    if glow.inputs.get("Type"):
        glow.inputs["Type"].default_value="Fog Glow"
        glow.inputs["Quality"].default_value="High"
    else:
        glow.glare_type="FOG_GLOW"
        glow.quality="HIGH"
    sockets={"Threshold":1.6,"Strength":.33,"Size":.28}
    for label,value in sockets.items():
        if glow.inputs.get(label):
            glow.inputs[label].default_value=value
    tree.links.new(source.outputs["Image"],glow.inputs["Image"])
    tree.links.new(glow.outputs["Image"],end.inputs["Image"])
    source.location=(-310,70)
    glow.location=(-25,70)
    end.location=(220,70)
    return camera("hero")


def stock_steam():
    zone("91 ATMOSPHERE","汤锅蒸汽")
    material=bpy.data.materials.new("Soft rising stock vapor")
    material.use_nodes=True
    nodes=material.node_tree.nodes
    links=material.node_tree.links
    nodes.clear()
    output=nodes.new("ShaderNodeOutputMaterial")
    scatter=nodes.new("ShaderNodeVolumePrincipled")
    scatter.inputs["Color"].default_value=(.88,.817,.71,1)
    scatter.inputs["Anisotropy"].default_value=.28
    coord=nodes.new("ShaderNodeTexCoord")
    billow=nodes.new("ShaderNodeTexNoise")
    billow.inputs["Scale"].default_value=4.7
    billow.inputs["Detail"].default_value=3.2
    links.new(coord.outputs["Generated"],billow.inputs["Vector"])
    warp=nodes.new("ShaderNodeVectorMath")
    warp.operation="SCALE"
    links.new(billow.outputs["Color"],warp.inputs[0])
    warp.inputs["Scale"].default_value=.275
    displaced=nodes.new("ShaderNodeVectorMath")
    displaced.operation="ADD"
    links.new(warp.outputs[0],displaced.inputs[0])
    links.new(coord.outputs["Generated"],displaced.inputs[1])
    center=nodes.new("ShaderNodeVectorMath")
    center.operation="DISTANCE"
    links.new(displaced.outputs[0],center.inputs[0])
    center.inputs[1].default_value=(.64,.647,.561)
    def remap(out,from_min,from_max,to_min,to_max):
        node=nodes.new("ShaderNodeMapRange")
        node.clamp=True
        node.interpolation_type="SMOOTHERSTEP"
        links.new(out,node.inputs["Value"])
        for label,value in [("From Min",from_min),("From Max",from_max),("To Min",to_min),("To Max",to_max)]:
            node.inputs[label].default_value=value
        return node.outputs["Result"]
    core=remap(center.outputs["Value"],.19,.46,1.0,0)
    wisps=remap(billow.outputs["Fac"],.33,.66,.015,1.64)
    density=nodes.new("ShaderNodeMath")
    density.operation="MULTIPLY"
    links.new(core,density.inputs[0])
    links.new(wisps,density.inputs[1])
    links.new(density.outputs[0],scatter.inputs["Density"])
    links.new(scatter.outputs[0],output.inputs["Volume"])
    from model import MATERIALS
    MATERIALS[material.name]=material
    box("Bounded simmering steam",(-1.10,-.59,2.49),(.81,.78,1.36),material.name,0)


def world_bounds(obj):
    p=[obj.matrix_world @ Vector(x) for x in obj.bound_box]
    return tuple((min(v[k] for v in p),max(v[k] for v in p)) for k in range(3))


def overlap(a,b):
    if any(a_max+.0006<b_min or b_max+.0006<a_min
           for (a_min,a_max),(b_min,b_max) in zip(world_bounds(a),world_bounds(b))):
        return 0
    def tree(obj):
        bounds=[obj.matrix_world @ v.co for v in obj.data.vertices]
        return BVHTree.FromPolygons(bounds,[tuple(f.vertices) for f in obj.data.polygons],all_triangles=False,epsilon=.0003)
    return len(tree(a).overlap(tree(b)))


def inspect_scene():
    bpy.context.view_layer.update()
    critical=[]
    def intersects(name,a,b):
        n=overlap(a,b)
        critical.append({"test":name,"surface_crossings":n,"pass":n==0})
    def check(name,delta,min_delta,max_delta=None):
        entry={"test":name,"measured_m":round(delta,5),"minimum_m":min_delta}
        entry["pass"]=delta>=min_delta and (max_delta is None or delta<=max_delta)
        if max_delta is not None:
            entry["maximum_m"]=max_delta
        critical.append(entry)
    fronts=[o for o in COLLECTIONS["04 KITCHEN"].objects if o.name.startswith(("Bar front tabletop","Bar return tabletop","Front leading edge",
            "Front countertop front slats","East countertop front slats","Front bar horizontal brace","East bar horizontal brace"))]
    for key in ["A","B","C","D"]:
        for suffix,description in [("jacket","jacket"),("pants","trousers")]:
            obj=REG[key+"_"+suffix]
            for cab in (REG["front_cabinet"],REG["east_cabinet"],*fronts):
                intersects(f"Patron {key} {description} × {cab.name}",obj,cab)
        pose=CHECKS["patron_"+key]
        for i, (x,y,z) in enumerate(pose["hands"]):
            edge=abs(y+2.045) if key!="D" else abs(x-2.498)
            check(f"Patron {key} wrist {i+1} vertical clearance",z-1.6,.080)
        bowl=REG["bowl_"+key]
        zmin=min(v.co.z for v in bowl.data.vertices)
        check(f"Bowl {key} seated on its counter",abs(zmin-CHECKS["bowl_"+key]["z"]),0,.001)
    for k in ("chef_leg_-1","chef_leg_1","chef_arm_-1","chef_arm_1"):
        for cab in (REG["front_cabinet"],REG["east_cabinet"],*fronts):
            intersects(f"{k} × {cab.name}",REG[k],cab)
    group=COLLECTIONS["06 ALLEY"]
    parked_bicycles={}
    for key,placement in CHECKS.items():
        if not key.startswith("bicycle:"):
            continue
        name=key.removeprefix("bicycle:")
        parked_bicycles[name]=[o for o in group.objects if o.type=="MESH" and o.name.startswith(name+" /")]
        check(name+" wheel tread at paving level",abs(placement["wheel_bottom"]-placement["street"]),0,.005)
        for part in parked_bicycles[name]:
            (xm,xp),(ym,yp),_=world_bounds(part)
            check(part.name+" within paved edge",min(xm-BASE_WEST,BASE_EAST-xp,ym-BASE_SOUTH,BASE_NORTH-yp),.085)
    check("Sakura trunk and wall horizontal clearance",CHECKS["sakura"]["wall_gap"],.45)
    check("Sakura bed clearance to west facade",CHECKS["sakura"]["west_wall_gap"],.075)
    check("Cat paw support",CHECKS["cat"]["paw_bottom"]-CHECKS["cat"]["support"],0,.003)
    check("Vending cabinet clearance to main shop",CHECKS["vending"]["min_x"]-3.092,.45)
    for a,b in [("A","B"),("B","C"),("C","D")]:
        intersects(f"Patrons {a} and {b} have separate garments",REG[a+"_jacket"],REG[b+"_jacket"])
    enclosure=CHECKS["corner_enclosure"]
    check("West passage clear width",enclosure["shop_west_x"]-enclosure["west_inner_x"],1.6)
    check("Rear passage clear width",enclosure["rear_inner_y"]-enclosure["shop_north_y"],.56)
    check("West frontage length",enclosure["west_y"][1]-enclosure["west_y"][0],5.5)
    check("Rear frontage length",enclosure["rear_x"][1]-enclosure["rear_x"][0],10.5)
    foundations=[ob for ob in group.objects if "masonry base" in ob.name and ob.get("corner_wing")]
    for ob in foundations:
        low,high=world_bounds(ob)[0 if ob["corner_wing"]=="west" else 1]
        check(ob.name+" full building depth",high-low,2.60)
    blocks={side:[ob for ob in group.objects if ob.type=="MESH" and ob.get("corner_wing")==side and
                  ("roof" in ob.name or "awning tile" in ob.name or "masonry base" in ob.name)] for side in ("west","rear")}
    main_roof=[ob for ob in COLLECTIONS["03 ROOF"].objects if ob.type=="MESH" and
               ob.name.startswith(("Curved glazed","Crowned ridge","Eave edge","Round eave"))]
    branches=[ob for ob in COLLECTIONS["07 SAKURA"].objects if ob.name.startswith(("Sakura lateral bough","Contorted cherry trunk"))]
    cables=[ob for ob in group.objects if ob.name.startswith("Rain-darkened utility cables")]
    kerbs=[ob for collection in ("01 PLINTH","02 SHOP") for ob in COLLECTIONS[collection].objects
           if ob.type=="MESH" and ob.name.startswith(("Corner lane kerb","Scored granite step"))]
    curb_fixtures={label:[ob for ob in group.objects if ob.type=="MESH" and ob.get("curb_fixture")==label]
                   for label in ("menu","corner lantern","cat crate")}
    for label, left, right in [("Shop roof × west wing",main_roof,blocks["west"]),
                               ("Shop roof × rear wing",main_roof,blocks["rear"]),
                               ("West wing × rear wing",blocks["west"],blocks["rear"]),
                               ("Cherry tree × west wing",branches,blocks["west"]),
                               ("Utility cables × shop roof",cables,main_roof),
                               *((f"{name} × neighbor foundations",parts,foundations)
                                 for name,parts in parked_bicycles.items()),
                               *((f"{label} × junction kerbs",parts,kerbs) for label,parts in curb_fixtures.items())]:
        matches=[(a.name,b.name,n) for a in left for b in right if (n:=overlap(a,b))]
        crossings=sum(match[2] for match in matches)
        critical.append({"test":label,"surface_crossings":crossings,"measured_pairs":len(left)*len(right),
                         "intersecting_pairs":matches,"pass":crossings==0})
    invalid=[]
    triangles=0
    count=0
    for c in COLLECTIONS.values():
        if not c.name.startswith("0"):
            continue
        for obj in c.objects:
            if obj.type!="MESH":
                continue
            count+=1
            obj.data.calc_loop_triangles()
            triangles+=len(obj.data.loop_triangles)
            if any(not all(math.isfinite(q) for q in v.co) for v in obj.data.vertices):
                invalid.append(obj.name)
    checks={"units":"meters","mesh_objects":count,"triangles":triangles,"invalid_geometry":invalid,
            "checks":critical,"failed":sum(not i["pass"] for i in critical),
            "scope":"Defined non-contact pairs, support elevations and finite vertices. Intended joinery, facial details and segmented decoration are outside the pair list."}
    out=ROOT/"qa"/"geometry.json"
    out.write_text(json.dumps(checks,ensure_ascii=False,indent=2),encoding="utf-8")
    print(f"Geometry audit: {count} mesh objects, {triangles} triangles, {len(critical)} checks, {checks['failed']} failed.",flush=True)
    return checks["failed"]


def set_viewport(active_camera):
    for workspace in bpy.data.workspaces:
        for screen in workspace.screens:
            for area_ui in screen.areas:
                if area_ui.type=="VIEW_3D":
                    space=area_ui.spaces.active
                    space.overlay.show_overlays=False
                    space.region_3d.view_perspective="CAMERA"
                    space.region_3d.view_camera_zoom=4
                    space.shading.type="MATERIAL"
                    space.shading.use_scene_world=True
                    space.shading.use_scene_lights=True
    bpy.context.scene.camera=active_camera


def save_artifacts():
    scene=bpy.context.scene
    scene["名称"]="宵雨小巷"
    scene["说明"]="01–07 为可编辑场景组。03 ROOF 可独立隐藏以检查店内。"
    nodes=[]
    bpy.ops.object.select_all(action="DESELECT")
    for name,coll in COLLECTIONS.items():
        if not name.startswith("0"):
            continue
        children=list(coll.objects)
        root=bpy.data.objects.new(name,None)
        coll.objects.link(root)
        root.empty_display_size=.23
        root["label"]=coll["label"]
        for ob in children:
            if ob.type=="MESH":
                ob.parent=root
                ob.select_set(True)
        root.select_set(True)
        nodes.append(root)
    bpy.context.view_layer.objects.active=nodes[1]
    bpy.ops.export_scene.gltf(filepath=str(ROOT/"web"/"assets"/"yoi-ame.glb"),export_format="GLB",
            use_selection=True,export_extras=True,export_cameras=False,export_lights=False,export_image_format="AUTO")
    bpy.ops.object.select_all(action="DESELECT")
    for font in list(bpy.data.fonts):
        if font.users==0 and font.filepath!="<builtin>":
            bpy.data.fonts.remove(font)
    bpy.ops.file.pack_all()
    scene.render.resolution_x=1440
    scene.render.resolution_y=1440
    scene.render.filepath="//../renders/yoi-ame.png"
    bpy.context.preferences.filepaths.save_version=0
    bpy.ops.wm.save_as_mainfile(filepath=str(HERE/"yoi-ame.blend"),compress=True)


def render(view,size,samples,out):
    scene=bpy.context.scene
    camera(view)
    hide=(view=="interior")
    COLLECTIONS["03 ROOF"].hide_render=hide
    COLLECTIONS["06 ALLEY"].hide_render=hide
    COLLECTIONS["07 SAKURA"].hide_render=hide
    scene.cycles.samples=samples
    scene.render.resolution_x=size
    scene.render.resolution_y=round(size*.80) if view=="rear" else size
    scene.render.filepath=str(out)
    bpy.ops.render.render(write_still=True)
    for key in ("03 ROOF","06 ALLEY","07 SAKURA"):
        COLLECTIONS[key].hide_render=False


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--size",type=int,default=824)
    parser.add_argument("--samples",type=int,default=22)
    parser.add_argument("--render",choices=list(CAMERAS)+["none","inspection"],default="hero")
    parser.add_argument("--draft",action="store_true")
    parser.add_argument("--reuse",action="store_true")
    args=parser.parse_args(sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else [])
    if args.reuse:
        for library in bpy.data.collections:
            if len(library.name)>3 and library.name[:2].isdigit():
                COLLECTIONS[library.name]=library
    else:
        bpy.ops.wm.read_factory_settings(use_empty=True)
        palette()
        print("Building architectural envelope",flush=True)
        plinth()
        shop()
        roof()
        noren()
        kitchen()
        print("Building detailed props, figures and sakura",flush=True)
        alley_architecture()
        cat=street_props()
        figures(cat)
        sakura(roof_height)
        finish_batches()
        stock_steam()
        hero=studio()
        for name in CAMERAS:
            if name!="hero":
                camera(name)
        set_viewport(hero)
        if inspect_scene():
            raise RuntimeError("Geometry checks failed. Review qa/geometry.json before rendering or exporting.")
        if not args.draft:
            save_artifacts()
    if args.render=="inspection":
        for view in ("right","rear","left","interior"):
            render(view,args.size,args.samples,ROOT/"qa"/(view+".png"))
    elif args.render!="none":
        out=ROOT/("qa" if args.draft else "renders")/("yoi-ame.png" if args.render=="hero" and not args.draft else args.render+".png")
        render(args.render,args.size,args.samples,out)


if __name__=="__main__":
    main()
