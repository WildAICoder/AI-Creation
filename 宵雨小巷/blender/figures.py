"""Fixed-pose miniatures with unified garments and carved facial details."""
import math
import bpy
from mathutils import Vector
from kitchen import SEATS
from model import TAU, box, mesh, record, register, rings_mesh, rod, sphere, sweep, torus, transform_mesh, zone


def pose(x,y,angle=0):
    def p(a,b,c):
        return tuple(transform_mesh([(a,b,c)],(x,y,0),angle)[0])
    return p


def unite(name, parts, material, voxel=.013, smooth=3):
    bpy.ops.object.select_all(action="DESELECT")
    for p in parts:
        p.select_set(True)
    obj=parts[0]
    bpy.context.view_layer.objects.active=obj
    if len(parts)>1:
        bpy.ops.object.join()
    obj.name=name
    obj.data.remesh_voxel_size=voxel
    bpy.ops.object.voxel_remesh()
    modifier=obj.modifiers.new("Tailoring finish","SMOOTH")
    modifier.factor=.72
    modifier.iterations=smooth
    bpy.ops.object.modifier_apply(modifier=modifier.name)
    for poly in obj.data.polygons:
        poly.use_smooth=True
    if len(obj.data.materials)==0:
        from model import MATERIALS
        obj.data.materials.append(MATERIALS[material])
    obj.select_set(False)
    return obj


def garment_shell(name,p,rings,material,fold=.018):
    rr=[]
    for k,(z,x,y,w,d) in enumerate(rings):
        ring=[]
        for j in range(28):
            a=TAU*j/28
            wave=1+fold*math.cos(7*a+.36*k)+fold*.45*math.sin(11*a+k*.40)
            ring.append(p(x+math.cos(a)*w*wave,y+math.sin(a)*d*wave,z))
        rr.append(ring)
    v,f=rings_mesh(rr)
    return mesh(name,v,f,material,True)


def sculpt_head(key,p,base,skin,style,angle=0):
    # Side profile shifts the chin and lips forward independently of the cranium.
    head=[
        (.007,0,-.034,.063,.079),(.027,0,-.028,.091,.109),
        (.076,0,-.007,.119,.133),(.117,0,.011,.138,.143),
        (.170,0,.024,.147,.150),(.228,0,.030,.140,.144),
        (.284,0,.038,.108,.113),(.315,0,.040,.062,.064),(.328,0,.044,.021,.021)]
    face=garment_shell("Carved head base",p,[(z+base,x,y,w,d) for z,x,y,w,d in head],skin,.004)
    parts=[face]
    for q in (-1,1):
        parts.append(sphere("Ear volume",p(q*.139,.017,base+.125),(.033,.029,.053),skin,16,9,angle=angle))
    parts.append(sphere("Bridge of nose",p(0,-.126,base+.133),(.025,.031,.039),skin,14,8,angle=angle))
    parts.append(sphere("Nose tip",p(0,-.148,base+.115),(.032,.024,.020),skin,14,9,angle=angle))
    parts.append(sphere("Neck",p(0,.023,base-.036),(.081,.083,.108),skin,18,11,angle=angle))
    register(key+"_head",unite(key+" / sculpted head and neck",parts,skin,.0075,2))
    for q in (-1,1):
        sweep("Upper eyelid",[p(q*x,y,base+z) for x,y,z in [( .030,-.126,.163),(.050,-.127,.168),(.068,-.124,.167),(.086,-.116,.162)]],
              [.0035,.0065,.0064,.0036],"Hair / ink",7,batch="Sculpted facial features")
        sweep("Brow pencil detail",[p(q*x,y,base+z) for x,y,z in [( .031,-.122,.200),(.051,-.121,.204),(.072,-.113,.202),(.095,-.101,.196)]],
              [.004,.007,.006,.0025],"Hair / sheen",7,batch="Sculpted facial features")
        sweep("Ear fold",[p(q*.159,.0,base+z) for z in (.101,.121,.146)],[.0043,.0058,.0037],"Face / crease",7,batch="Sculpted facial features")
    sweep("Relaxed mouth",[p(x,y,base+z) for x,y,z in [(-.033,-.125,.054),(-.014,-.139,.052),(0,-.142,.052),(.017,-.136,.052),(.032,-.128,.056)]],
          [.0027,.0042,.0044,.0040,.0019],"Face / crease",7,batch="Sculpted facial features")
    if style=="chef":
        hair(p,base,"cropped",angle)
        hat(p,base)
    else:
        hair(p,base,style,angle)


def hair(p,base,style,angle):
    n=42
    rr=[]
    longest={"cropped":.10,"bob":.02,"long":-.086}[style]
    scalp=[(-.12,.129,.026),(.02,.151,.012),(.09,.155,.018),(.17,.159,.025),
           (.23,.153,.034),(.285,.124,.039),(.314,.090,.043),
           (.335,.060,.044),(.350,.033,.043),(.36,0,.043)]
    for k in range(13):
        t=k/12
        row=[]
        for i in range(n):
            a=TAU*i/n
            frontal=max(0,-math.sin(a))
            rear=max(0,math.sin(a))
            bottom=base+longest+.176*frontal**1.85
            if style=="cropped":
                bottom+=.014*frontal+.013*math.sin(5*a)*frontal
            else:
                bottom+=.052*frontal + .021*math.sin(4*a)
                bottom-=rear*.03
            if frontal>.90:
                bottom=max(bottom,base+.214+.024*math.cos(2*a+.8))
            z=bottom+(base+.36-bottom)*t
            height=z-base
            for (low,r0,y0),(high,r1,y1) in zip(scalp,scalp[1:]):
                if height<=high+.000001:
                    blend=max(0,min(1,(height-low)/(high-low)))
                    r=r0+(r1-r0)*blend
                    cy=y0+(y1-y0)*blend
                    break
            r*=1+.032*math.cos(5*a+.75*t)+.017*math.sin(17*a)
            if t<.33 and frontal<.5 and style!="cropped":
                r+=.022*(1-t)
            row.append(p(math.cos(a)*r,cy+math.sin(a)*r*1.035,z))
        rr.append(row)
    v,f=rings_mesh(rr[:-1],False)
    ll=len(v)
    v.append(p(0,.043,base+.360))
    f.extend((ll-n+j,ll-n+(j+1)%n,ll) for j in range(n))
    # The shell is closed with a buried rim and leaves the face unobstructed.
    interior=[]
    for j in range(n):
        a=TAU*j/n
        outer=Vector(v[j])
        center=Vector(p(0,.021,base+.13))
        interior.append(tuple(outer.lerp(center,.19)))
    v+=interior
    f.extend((j,ll+1+j,ll+1+(j+1)%n,(j+1)%n) for j in range(n))
    f.append(tuple(reversed(range(ll+1,ll+1+n))))
    hairmat="Hair / ink"
    mesh("Sculpted "+style+" hairstyle",v,f,hairmat,True)
    for j in range(12):
        i=int(j*n/12)
        strand=[]
        for k in (1,2,4,6,8,10):
            outer=Vector(v[k*n+(i+k//4)%n])
            axis=(outer-Vector(p(0,.021,base+.12))).normalized()
            strand.append(tuple(outer+axis*.0018))
        sweep("Sculpted hair clumps",strand,[.003,.005,.005,.0047,.003,.0015],"Hair / sheen",6,batch="Hair direction grooves")
    if style=="long":
        for q in (-1,1):
            sweep("Long waved side tress",[p(q*.127,.063,base+.155),p(q*.144,.093,base+.048),p(q*.151,.102,base-.062),
                       p(q*.141,.113,base-.155),p(q*.110,.122,base-.258)],[.054,.068,.056,.043,.017],hairmat,13)


def hat(p,base):
    rr=[]
    for z,r in [(.234,.147),(.242,.167),(.270,.172),(.363,.158),(.391,.126),(.409,.064),(.411,.010)]:
        rr.append([p(math.cos(TAU*j/36)*r,.030+math.sin(TAU*j/36)*r*1.08,base+z+.009*math.sin(TAU*j/36)) for j in range(36)])
    v,f=rings_mesh(rr)
    mesh("Folded white cook cap",v,f,"Cloth / ivory",True)
    sweep("Cook cap band",[p(.17*math.cos(TAU*i/37),.030+.179*math.sin(TAU*i/37),base+.257+.009*math.sin(TAU*i/37))
                           for i in range(38)],[.007]*38,"Ceramic bone",7,batch="Cook hat edging")


def hand(name,p,end,aim,skin,angle=0):
    vec=Vector(aim).normalized()
    start=Vector(end)
    a=start+vec*.041
    b=start+vec*.074
    h=sweep(name,[p(*start),p(*a),p(*b)],[.039,.043,.026],skin,11)
    q=Vector((1 if end[0]<0 else -1,0,.28)).normalized()
    sweep("Relaxed thumb",[p(*(a-q*.012)),p(*(a+q*.027+vec*.014)),p(*(b+q*.021))],[.020,.017,.011],skin,8)
    for j in range(3):
        pp=b+q*(j-1)*.012
        curve=[p(*(pp+vec*v+Vector((0,0,-.018+(v/.029)**2*.006)))) for v in (0,.012,.025)]
        sweep("Curled fingertip",curve,[.0096,.0087,.0061],skin,7,batch="Miniature sculpted fingers")
    return h


def seated():
    zone("05 PATRONS", "厨师与食客")
    for i,(key,(x,y),ang,color,pants,style) in enumerate(SEATS):
        p=pose(x,y,ang)
        skin=["Skin / pale","Skin / honey","Skin / warm","Skin / honey"][i]
        back=[.039,-.006,.011,.033][i]
        lean=[-.028,-.037,-.065,-.048][i]
        torso=garment_shell("Jacket core",p,[
            (1.049,0,back,.151,.114),(1.077,0,back,.196,.139),(1.153,0,back,.215,.155),
            (1.271,0,back-.010,.199,.139),(1.388,0,back-.024,.194,.135),(1.522,0,lean,.207,.123),
            (1.615,0,lean,.199,.105),(1.676,0,lean,.139,.099),(1.695,0,lean,.069,.065)],color)
        hands=[
            ((-.118,-.435,1.738),(.13,-.431,1.785)),
            ((-.05,-.351,1.906),(.154,-.411,1.777)),
            ((-.118,-.410,1.786),(.080,-.334,1.940)),
            ((-.133,-.434,1.719),(.135,-.451,1.723)),
        ][i]
        components=[torso]
        for j,q in enumerate((-1,1)):
            ex,ey,ez=hands[j]
            # The elbow stays well behind the tabletop. The wrist only reaches above it.
            local=[(q*.150,lean,1.600),(q*.218,-.079,1.508),(q*.245,-.215,1.437),
                   (q*.222,-.290,1.511),(q*.173,ey+.06,ez-.072),(ex,ey,ez)]
            components.append(sweep("Sculpted garment sleeve",[p(*v) for v in local],
                                    [.093,.102,.091,.073,.064,.052],color,15,scallop=.047))
            hand("Miniature hand",p,(ex,ey,ez),(q*-.09,-1,.14 if j==0 else -.05),skin,ang)
            cuff_center=Vector(local[-1]).lerp(Vector(local[-2]),.29)
            edge=(Vector(local[-1])-Vector(local[-2])).normalized()
            sweep("Ribbed sleeve cuff",[p(*(cuff_center+edge*d)) for d in (-.014,.015)],[.055,.054],
                  "Cloth / seam" if i in (1,3) else color,16)
        coat=register(key+"_jacket",unite("Patron "+key+" / continuous jacket",components,color,.012,3))
        body=sphere("Seated pelvis block",p(0,back,1.094),(.205,.129,.071),pants,22,10,angle=ang)
        trousers=[body]
        for q in (-1,1):
            xside=q*(.112+.019*i)
            leg=[(q*.115,back,1.105),(xside,-.144,1.074),(xside,-.263,1.026),(xside,-.313,.945),
                 (xside,-.338,.818),(xside,-.354,.685),(xside,-.371,.530)]
            trousers.append(sweep("Tailored pant leg",[p(*v) for v in leg],
                                  [.103,.102,.091,.082,.068,.061,.052],pants,14,scallop=.049))
            shoe=sphere("Street leather shoe",p(xside,-.433,.485),(.071,.114,.055),"Hair / ink",18,9,angle=ang)
            sphere("Shoe outsole",p(xside,-.434,.448),(.073,.114,.018),"Rubber",18,8,angle=ang)
        register(key+"_pants",unite("Patron "+key+" / seated trousers",trousers,pants,.012,3))
        look=[-.034,-.045,-.073,-.047][i]
        def head_pose(a,b,c):
            return p(a,b+look,c)
        sculpt_head(key,head_pose,[1.695,1.668,1.682,1.684][i],skin,style,ang)
        if i in (1,3):
            sweep("Rolled jacket collar",[p(.117*math.cos(TAU*j/22),lean+.094*math.sin(TAU*j/22),1.667-.051*max(0,-math.sin(TAU*j/22)))
                                         for j in range(23)],[.022]*23,color,11)
        else:
            for j in (-1,1):
                sweep("Jacket back cut seam",[p(j*.111,back+.12,1.12),p(j*.133,back+.124,1.32),p(j*.131,lean+.096,1.51)],
                      [.005,.006,.004],color,6)
        hx,hy,hz=hands[i%2]
        for k in (-1,1):
            rod("Hand-held chopstick",p(hx+k*.011,hy-.019,hz+.019),p(hx*.58+k*.017,hy-.207,hz-.071),.0049,
                "Cedar / end grain",7,batch="Held chopsticks")
        record("patron_"+key, seat=[x,y], angle=ang, hands=[p(*h) for h in hands], lean=lean, pose="static")


def chef():
    x,y=.533,-.478
    a=.10
    p=pose(x,y,a)
    white="Cloth / ivory"
    dark="Cloth / shadow"
    skin="Skin / honey"
    core=garment_shell("Cook jacket core",p,[
        (1.328,0,.047,.188,.132),(1.383,0,.036,.210,.143),(1.493,0,.015,.202,.138),
        (1.625,0,0,.199,.132),(1.779,0,-.025,.223,.129),(1.920,0,-.033,.230,.123),
        (1.998,0,-.033,.183,.112),(2.056,0,-.033,.091,.082)],white)
    parts=[core]
    for q in (-1,1):
        low=(q*.251,-.199,1.785)
        wrist=(q*.235,-.532 if q==1 else -.487,1.709 if q==1 else 1.753)
        parts.append(sweep("Short cook sleeve",[p(q*.167,-.039,1.946),p(q*.237,-.093,1.89),p(*low)],
                           [.096,.096,.077],white,15,scallop=.033))
        arm=sweep("Chef forearm",[p(*low),p(q*.257,-.296,1.742),p(*wrist)],[.059,.062,.038],skin,13,scallop=.021)
        register("chef_arm_"+str(q),arm)
        hand("Chef hand",p,wrist,(.16*q,-1,.2),skin,a)
    register("chef_jacket",unite("Chef / formed jacket and sleeves",parts,white,.011,3))
    for q in (-1,1):
        pt=[(q*.110,.042,1.408),(q*.133,.046,1.217),(q*.134,.061,.916),
            (q*.139,.093,.721),(q*.149,.043,.524)]
        register("chef_leg_"+str(q),sweep("Chef pressed trousers",[p(*ptx) for ptx in pt],[.106,.097,.078,.062,.053],dark,15,scallop=.03))
        sphere("Chef clogs",p(q*.15,-.014,.476),(.072,.117,.048),"Hair / ink",17,9,angle=a)
    apron=[p(-.204,-.111,1.478),p(.204,-.111,1.478),p(.184,-.122,.888),p(.016,-.163,.859),p(-.21,-.119,.874)]
    vv=apron+[tuple(Vector(v)+Vector((0,.016,0))) for v in apron]
    ff=[(4,3,2,1,0),(5,6,7,8,9)]+[(j,(j+1)%5,(j+1)%5+5,j+5) for j in range(5)]
    mesh("Chef's charcoal waist apron",vv,ff,"Cloth / umber")
    sweep("Chef jacket fold line",[p(-.042,-.121,1.518),p(-.045,-.137,1.71),p(-.021,-.133,1.84),p(.089,-.105,1.979)],
          [.007,.007,.007,.006],"Ceramic bone",7)
    for z in (1.575,1.714,1.838,1.937):
        sphere("Cook jacket cloth button",p(.032,-.144,z),(.017,.010,.017),"Ceramic bone",10,6,batch="Chef shirt buttons")
    sculpt_head("chef",p,2.018,skin,"chef",a)
    rod("Chef's chopsticks",p(.235,-.57,1.73),p(.065,-.699,1.659),.0087,"Cedar / end grain",8)
    rod("Chef's chopsticks",p(.244,-.597,1.755),p(.080,-.697,1.675),.0083,"Cedar / end grain",8)
    record("chef",center=[x,y], sleeves_bottom=1.68, apron_clearance=.80)


def sleeping_cat(at):
    zone("06 ALLEY", "巷弄与街道道具")
    x,y,z=at
    def p(a,b,c):
        return x+a,y+b,z+c
    ginger="Cat / ginger"
    white="Cat / white"
    stripe="Cat / stripes"
    components=[
        sphere("Curled cat torso",p(.113,.014,.135),(.243,.164,.135),ginger,24,13,angle=-.22),
        sphere("Cat shoulder",p(-.069,-.037,.110),(.155,.122,.103),ginger,21,11,angle=.06),
        sphere("Lying cat head",p(-.205,-.039,.113),(.130,.115,.102),ginger,22,12,angle=-.2),
    ]
    register("cat",unite("Sleeping cat / contiguous sculpt",components,ginger,.009,3))
    sphere("White muzzle",p(-.24,-.126,.077),(.077,.052,.046),white,21,10)
    sphere("White cat chest",p(-.098,-.103,.091),(.085,.080,.074),white,20,10)
    for i in range(2):
        sphere("Clasped cat forepaws",p(-.153+i*.125,-.154,.035),(.082,.038,.034),white,19,10)
    for q in (-1,1):
        ear_base=(-.202+q*.072,-.025,.166)
        a,b,c=ear_base
        prev=[p(a-.035,b-.022,c),p(a+.038,b-.021,c),p(a+.041*q,b+.002,c+.104),
              p(a-.021,b+.048,c-.005),p(a+.029,b+.045,c-.003)]
        mesh("Sculpted triangular cat ear",prev,[(2,1,0),(0,1,4,3),(0,3,2),(4,1,2),(3,4,2)],ginger)
        mesh("Pink interior ear",[p(a-.014,b-.024,c+.018),p(a+.022,b-.023,c+.018),p(a+.033*q,b-.006,c+.077)],
             [(0,1,2)],"Cat / nose")
        sweep("Sleeping feline eyelids",[p(-.210+q*d,-.141-.018*(.071-d)/.047,.120-k*.009)
              for d,k in ((.037,0),(.054,1),(.071,0))],[.0035,.0042,.0023],"Face / crease",6)
    sphere("Tiny pink cat nose",p(-.233,-.176,.082),(.027,.010,.015),"Cat / nose",14,7)
    path=[p(.285,.043,.114),p(.324,-.035,.087),p(.307,-.132,.060),p(.236,-.191,.043),p(.115,-.211,.041),p(.028,-.181,.047)]
    sweep("Curl of cat tail",path,[.056,.053,.048,.041,.033,.024],ginger,14)
    sweep("White tail tip",[p(.111,-.211,.041),p(.060,-.208,.043),p(.025,-.181,.047),p(.014,-.167,.051)],
          [.033,.030,.026,.014],white,13)
    for o in (-.055,.012,.08,.146):
        sweep("Tabby reddish markings",[p(.077+o,-.06,.247),p(.085+o,.003,.271),p(.095+o,.067,.25)],
              [.009,.012,.007],stripe,7)
    record("cat",center=[x,y],support=z,paw_bottom=z+.001)


def figures(cat_top):
    seated()
    chef()
    sleeping_cat(cat_top)
