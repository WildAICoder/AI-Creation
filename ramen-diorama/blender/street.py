"""Street fixtures, vending machine, bicycle, and the cherry tree."""
import math
from mathutils import Vector
from architecture import ALLEY_FRONT, REAR_DEPTHS, WEST_DEPTHS, WEST_FRONT, bowl_icon, side_sign
from model import (COLLECTIONS, RNG, TAU, VIEWPORT_Z, area, box, lamp, lathe, lettering, mesh, record, rod, sphere,
                   sweep, torus, transform_mesh, zone)

IRON="Blackened iron"
STEEL="Brushed steel"
BRASS="Antique brass"
CEDAR="Cedar / warm grain"
CHAR="Cedar / charred"
GLOW="Washi / amber"
FLOWERS=["Petal / blush","Petal / rose","Petal / pale","Petal / tip"]


def street_lamp(x,y,s=1,riser=0):
    base=.142
    box("Lantern stone platform",(x,y,base+.08*s),(.46*s,.46*s,.16*s),"Curb granite",.027)
    box("Pedestal lantern base",(x,y,base+.206*s),(.38*s,.38*s,.13*s),CHAR,.022)
    if riser:
        box("Tall cedar lantern shaft",(x,y,base+.26*s+riser*.5),(.169*s,.169*s,riser),CHAR,.019,grain=2)
        for z in (base+.286*s,base+.245*s+riser):
            box("Lantern column iron shoe",(x,y,z),(.201*s,.201*s,.078*s),IRON,.013)
        base+=riser
        box("Jointed cap under lantern",(x,y,base+.22*s),(.355*s,.355*s,.109*s),CHAR,.02)
    pz=base+.48*s
    box("Amber lantern center",(x,y,pz),(.252*s,.252*s,.41*s),GLOW,.011)
    for a in (-1,1):
        for b in (-1,1):
            box("Lantern corner rail",(x+a*.151*s,y+b*.151*s,pz),(.043*s,.043*s,.46*s),CHAR,.009)
    for a in (-1,1):
        for zz in (-.16,.174):
            box("Lantern glazing retaining rail",(x+a*.145*s,y,pz+zz*s),(.038*s,.348*s,.036*s),CHAR,.009)
            box("Lantern glazing retaining rail",(x,y+a*.145*s,pz+zz*s),(.348*s,.036*s,.036*s),CHAR,.009)
        box("Lantern thin muntin",(x+a*.151*s,y,pz),(.028*s,.026*s,.32*s),CHAR,.008)
        box("Lantern thin muntin",(x,y+a*.151*s,pz),(.026*s,.028*s,.32*s),CHAR,.008)
    z=base+.72*s
    v=[(x+a*.243*s,y+b*.243*s,z) for a,b in [(-1,-1),(1,-1),(1,1),(-1,1)]]
    v += [(x+a*.164*s,y+b*.164*s,z+.065*s) for a,b in [(-1,-1),(1,-1),(1,1),(-1,1)]]
    v += [(x,y,z+.19*s)]
    mesh("Folded pagoda lantern roof",v,[(3,2,1,0)]+[(i,(i+1)%4,(i+1)%4+4,i+4) for i in range(4)]
         +[(i+4,(i+1)%4+4,8) for i in range(4)],IRON)
    lathe("Lantern pagoda finial",(x,y,z+.184*s),[(.058*s,0),(.049*s,.034*s),(.024*s,.086*s)],BRASS,12)
    lamp("Amber lantern pool",(x+.06,y-.195*s,pz),32*s,(1,.43,.16),.35*s)


def planter(x,y,z,r=.22,scale=1):
    profile=[(.67,0),(.72,.019),(.81,.081),(1,.31),(1.027,.327),(1.006,.36),(.899,.363),(.866,.316),
             (.73,.081),(.25,.056)]
    f=r/.22
    lathe("Terracotta plant pot",(x,y,z),[(a*r,h*f) for a,h in profile],"Terracotta",25)
    lathe("Moist soil surface",(x,y,z+.30*f),[(.868*r,0),(.893*r,.007)],"Soil",25)
    z+=.306*f
    for i in range(16):
        a=i*2.399+RNG.uniform(-.26,.26)
        t=Vector((math.cos(a),math.sin(a),0))
        q=Vector((-t.y,t.x,0))
        start=Vector((x,y,z))+t*RNG.uniform(0,.065)*scale
        spread=RNG.uniform(.177,.447)*scale
        height=RNG.uniform(.16,.57)*scale
        width=RNG.uniform(.045,.103)*scale
        nodes=[]
        pts=[]
        for j in range(7):
            b=j/6
            p=start+t*(spread*b)+Vector((0,0,height*(1.36*b-.53*b*b)))
            nodes.append(tuple(p))
            feel=width*math.sin(math.pi*b)**.83+.001
            pts.extend([tuple(p+q*k*feel-Vector((0,0,abs(k)*feel*.42))) for k in (-1,0,1)])
        faces=[]
        for j in range(6):
            e=j*3
            faces.extend([(e,e+3,e+4,e+1),(e+1,e+4,e+5,e+2)])
        n=len(pts)
        vv=pts+[(a,b,c-.004) for a,b,c in pts]
        ff=faces+[tuple(n+v for v in reversed(f)) for f in faces]
        ring=[0,1,2]+[i*3+2 for i in range(1,7)]+[19,18]+[i*3 for i in range(5,0,-1)]
        ff.extend((a,b,b+n,a+n) for a,b in zip(ring,ring[1:]+ring[:1]))
        mesh("Lanceolate plant leaves",vv,ff,RNG.choice(["Leaf / dark","Leaf / olive","Leaf / fresh"]),True,batch="Potted foliage")
        sweep("Plant central veins",[(x,y,z+.0031) for x,y,z in nodes], [.0057-j*.00075 for j in range(7)],"Leaf / vein",
              5,batch="Potted leaf veins")


def menu():
    x,y=-3.64,-3.104
    z0=.143
    h=1.49
    front=.208
    rear=.30
    for sx in (-1,1):
        xp=x+sx*.334
        rod("A-frame menu front legs",(xp,y-front,z0),(xp,y,z0+h+.04),.036,CEDAR,4)
        rod("A-frame menu rear legs",(xp,y+rear,z0),(xp,y+.017,z0+h+.04),.032,CHAR,4)
        rod("A-frame brass tether",(xp,y-.113,z0+.64),(xp,y+.169,z0+.64),.013,BRASS,8)
    verts=[(x+a,y+t,z0+z) for a,t,z in [
        (-.323,-.177,.21),(.323,-.177,.21),(.323,-.013,1.395),(-.323,-.013,1.395),
        (-.323,-.143,.21),(.323,-.143,.21),(.323,.021,1.395),(-.323,.021,1.395)]]
    mesh("A-frame chalkboard timber backing",verts,[(3,2,1,0),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7)],CHAR)
    panel=[(x+a,y-.181+(z-.21)*.138,z0+z) for a,z in [(-.286,.263),(.286,.263),(.286,1.338),(-.286,1.338)]]
    mesh("Slanted chalkboard article",panel,[(0,1,2,3)],"Chalkboard")
    def inscription(name,content,z,w,h,latin=False):
        pos=(x,y-.188+(z-.21)*.138,z0+z)
        o=lettering(name,content,pos,w,h,"Ivory ink",latin=latin)
        o.rotation_euler.x=math.pi/2-math.atan(.138)
    inscription("Chalkboard heading","本日の麺",1.211,.454,.118)
    for i,s in enumerate(["醤油ラーメン","味噌ラーメン","夜鳴きそば"]):
        inscription("Chalk menu item",s,.615-.127*i,.448,.076)
    bowl_icon(x,y-.091,z0+.839,.391,material="Washi / amber")


def vending_machine():
    x,y=4.91,2.345
    z=VIEWPORT_Z
    base=box("Vermilion vending machine",(x,y,z+1.045),(1.108,.779,2.09),"Lacquer red",.07)
    box("Vending machine metal kick plate",(x,y-.398,z+.123),(1.067,.072,.168),IRON,.029)
    for k in (-1,1):
        box("Raised vending cabinet side",(x+k*.532,y-.006,z+.999),(.082,.799,1.949),"Seal red",.04)
    box("Vending machine display recess",(x,y-.394,z+1.24),(.902,.067,1.23),IRON,.023)
    box("Cool-lit cooler cabinet lining",(x,y-.433,z+1.24),(.846,.019,1.167),"Ceramic indigo",.011)
    box("Vending header lightbox",(x,y-.414,z+1.958),(.91,.051,.164),"Shoji / gold lit",.022)
    lettering("Vending machine header","冷たい飲物",(x,y-.447,z+1.956),.68,.088,"Ink black")
    colors=["Ceramic red","Ceramic celadon","Ceramic bone","Ceramic indigo","Washi / red ribs",
            "Cedar / honey","Cedar / plank edge"]
    for row in range(4):
        zz=z+.721+row*.282
        box("Vending interior shelf",(x,y-.476,zz),(.82,.11,.029),STEEL,.009)
        for col in range(7):
            xx=x-.343+col*.113
            m=colors[(row*3+col)%len(colors)]
            lathe("Painted beverage can",(xx,y-.480,zz+.014),[(.036,0),(.045,.014),(.043,.130),(.039,.145)],m,14,batch="Vended beverages")
            lathe("Aluminum stay-tab lid",(xx,y-.480,zz+.156),[(.038,0),(.038,.005)],STEEL,14,batch="Drinks can tops")
            box("Drinks graphic label",(xx,y-.525,zz+.073),(.036,.006,.051),"Ivory ink",.007,batch="Drinks label graphics")
            sphere("Vending selection button",(xx,y-.534,zz-.002),(.015,.008,.009),"Mint neon",8,5,batch="Vending controls")
    for xx in (-.452,.452):
        box("Vending front polished glazing trim",(x+xx,y-.523,z+1.24),(.026,.050,1.15),STEEL,.01)
    box("Vended item retrieval slot",(x-.159,y-.405,z+.364),(.462,.046,.251),IRON,.029)
    box("Vended item retrieval inset",(x-.159,y-.432,z+.361),(.389,.023,.151),"Chalkboard",.018)
    box("Coin mechanism",(x+.317,y-.413,z+.371),(.214,.058,.286),STEEL,.022)
    box("Card sensor display",(x+.316,y-.451,z+.440),(.142,.014,.061),"Mint neon",.008)
    rod("Coin slot",(x+.277,y-.450,z+.312),(x+.358,y-.450,z+.312),.012,IRON,8)
    box("Vending compressor louver",(x,y-.407,z+.164),(.30,.011,.049),IRON,.006)
    area("Vending LED casework",(x,y-.515,z+1.749),(x,y-.64,z+.87),22,(.24,.65,1),.69,"RECTANGLE",.1)
    record("vending", min_x=x-.574,max_x=x+.574,min_y=y-.55,max_y=y+.4,floor=z)


def bicycle(name,pose,ang,paint,basket=True):
    def coords(a,b,c):
        return transform_mesh([(a,b,c)],pose,ang)[0]
    wheel_centers=[-.624,.619]
    wheel_r=.418
    wheel_z=.446
    # Internal tire and alloy sections are concentric with a positive side gap.
    for x in wheel_centers:
        center=coords(x,0,wheel_z)
        for r,m,width,side in [(wheel_r,"Rubber",.030,0),(.387,STEEL,.012,.017),(.387,STEEL,.012,-.017)]:
            profile=[(r+width*math.cos(TAU*i/8),side+width*math.sin(TAU*i/8)) for i in range(8)]
            verts=[]
            for radius,local_y in profile:
                verts.extend(coords(x+radius*math.cos(TAU*j/48),local_y,wheel_z+radius*math.sin(TAU*j/48)) for j in range(48))
            f=[]
            for i in range(8):
                for j in range(48):
                    f.append((i*48+j,i*48+(j+1)%48,((i+1)%8)*48+(j+1)%48,((i+1)%8)*48+j))
            mesh("Vehicle tire" if side==0 else "Polished alloy rim",verts,f,m,True,batch=name+" / wheels and spokes")
        rod("Wheel axle",coords(x,-.073,wheel_z),coords(x,.073,wheel_z),.028,STEEL,12,batch=name+" / hubs")
        for j in range(25):
            q=TAU*j/25
            off=(1 if j%2 else -1)*.035
            rod("Bicycle spoke",coords(x,off,wheel_z),coords(x+.38*math.cos(q),off*.5,wheel_z+.38*math.sin(q)),
                .0054,STEEL,5,batch=name+" / wheels and spokes")
    def bb(n,a,b,r,m):
        rod(n,coords(*a),coords(*b),r,m,10,batch=name+" / frame and carrier")
    def tube(n,points,r,m):
        sweep(n,[coords(*p) for p in points],[r]*len(points),m,10,batch=name+" / frame and carrier")
    m=paint
    crank=(-.19,0,.459)
    seat=(-.378,0,1.058)
    front=(.425,0,1.026)
    for o in (-.057,.057):
        bb("Chain stay",(-.624,o,wheel_z),(-.19,o,.459),.023,m)
        bb("Seat stay",(-.624,o,wheel_z),seat,.019,m)
        tube("Curved front fork",[(.619,o,wheel_z),(.624,o,.516),(.552,o,.74),front],.025,m)
    bb("Seat tube",crank,seat,.032,m)
    tube("Down tube",[(.425,0,.953),(.29,0,.754),(.078,0,.558),crank],.036,m)
    tube("Step-through frame",[seat,(-.259,0,.801),(-.044,0,.734),(.222,0,.802),front],.029,m)
    bb("Seat tube post",seat,(-.429,0,1.204),.019,STEEL)
    sphere(name+" / leather saddle",coords(-.438,0,1.222),(.135,.086,.04),CHAR,18,9,angle=ang)
    tube("Chrome handlebar",[ (.425,0,1.008),(.391,0,1.24),(.362,.0,1.32),(.35,.102,1.36),(.243,.232,1.35)],.017,STEEL)
    tube("Opposite handlebar",[(.362,0,1.32),(.35,-.105,1.365),(.24,-.233,1.35)],.017,STEEL)
    for o in (-1,1):
        bb("Handlebar grip",(.321,o*.160,1.357),(.232,o*.245,1.347),.028,"Rubber")
        bb("Crank arm",(-.19,.102*o,.459),(-.31,.142*o,.455+.13*o),.018,STEEL)
        box(name+" / reflector pedal",coords(-.31,.147*o,.454+.13*o),(.102,.074,.028),BRASS,.009,ang)
    bb("Kickstand",(-.30,-.067,.488),(-.37,-.328,.007),.013,STEEL)
    for x in wheel_centers:
        points=[coords(x+.47*math.cos(math.radians(32+10*i)),0,wheel_z+.47*math.sin(math.radians(32+10*i))) for i in range(12)]
        sweep("Curved lacquer mudguards",points,[(.025,.066)]*12,m,9,batch=name+" / painted mudguards")
    if basket:
        for e in (-1,1):
            for r in range(4):
                z=1.07+r*.075
                bb("Handlebar basket rim",(.555,e*.179,z),(.853,e*.186,z),.008,BRASS)
                bb("Handlebar basket short hoops",(.853,e*.186,z),(.853,0,z),.007,BRASS)
            for k in range(7):
                x=.56+k*.048
                bb("Basket vertical weave",(x,e*.151,1.047),(x,e*.186,1.296),.007,BRASS)
        for j in range(9):
            y=-.152+j*.038
            bb("Basket front uprights",(.861,y,1.061),(.861,y*1.21,1.297),.008,BRASS)
            bb("Basket bottom weave",(.559,y,1.057),(.861,y,1.057),.007,BRASS)
    else:
        for side in (-1,1):
            bb("Rear carrier stay",(-.691,side*.142,1.022),(-.624,side*.059,.504),.017,STEEL)
            bb("Rear carrier rail",(-.35,side*.138,1.018),(-.947,side*.138,1.016),.014,STEEL)
        for i in range(5):
            x=-.417-i*.117
            bb("Rack cross piece",(x,-.137,1.016),(x,.137,1.016),.012,STEEL)
        box(name+" / leather rack bag",coords(-.751,.151,.850),(.356,.105,.261),"Cedar / smoke gray",.038,ang)
        box(name+" / rear reflector",coords(-.961,0,.994),(.022,.109,.06),"Seal red",.01,ang)
        sphere(name+" / chrome headlamp",coords(.455,0,1.12),(.054,.039,.042),STEEL,12,7,angle=ang)
    record("bicycle:"+name,wheel_bottom=pose[2]+wheel_z-wheel_r-.030,center=pose[:2],
           wheel_contacts=[coords(x,0,wheel_z-wheel_r-.030) for x in wheel_centers],street=VIEWPORT_Z)


def crate(x,y,z,w=.79,d=.60,h=.50):
    box("Crate joined floor",(x,y,z+.055),(w,d,.11),CHAR,.016,grain=0)
    for a in (-1,1):
        for b in (-1,1):
            box("Crate timber corner post",(x+a*(w/2-.047),y+b*(d/2-.047),z+h/2),(.091,.093,h),CEDAR,.012,grain=2)
    for j in range(3):
        for q in (-1,1):
            zc=z+.126+j*(h-.078)/3
            box("Crate slatted side",(x,y+q*(d/2-.027),zc),(w-.167,.047,(h-.078)/3-.021),CEDAR,.009,grain=0)
            box("Crate slatted end",(x+q*(w/2-.026),y,zc),(.046,d-.164,(h-.078)/3-.021),CEDAR,.009,grain=1)
    for i in range(4):
        box("Crate close-boarded lid",(x,y+(i-1.5)*d/4,z+h+.023),(w+.037,d/4-.011,.046),"Cedar / end grain",.011,grain=0)
    return z+h+.046


def petal(name,center,u,v,r,w,h,mat,batch):
    origin=Vector(center)
    axis=Vector(u).normalized()
    cross=Vector(v).normalized()
    n=axis.cross(cross)
    vts=[]
    count=9
    for j in range(count):
        a=TAU*j/count
        p=origin+axis*(.47*r+r*.58*math.cos(a))+cross*w*math.sin(a)*(1+.29*math.cos(a))
        p+=n*(h*(.58+.42*math.cos(a))+.007*math.sin(a)**2)
        vts.append(tuple(p))
    vts.append(tuple(origin+axis*.46*r-n*h*.24))
    low=[tuple(Vector(p)-n*.004) for p in vts]
    ff=[(count,i,(i+1)%count) for i in range(count)]
    faces=ff+[tuple(i+len(vts) for i in reversed(t)) for t in ff]
    faces.extend((i,i+len(vts),((i+1)%count)+len(vts),(i+1)%count) for i in range(count))
    mesh(name,vts+low,faces,mat,True,batch=batch)


def bloom(center,size,up,material):
    n=Vector(up).normalized()
    u=n.cross(Vector((0,1,0)))
    if u.length<.01:
        u=n.cross(Vector((1,0,0)))
    u.normalize()
    v=n.cross(u)
    alpha=RNG.random()*6.28
    for j in range(5):
        a=alpha+j*TAU/5
        d=math.cos(a)*u+math.sin(a)*v
        w=n.cross(d)
        petal("Sakura petal",Vector(center)+d*size*.065,d,w,size,size*.34,size*.118,material,"Five-petal cherry blossoms")
    sphere("Cherry blossom heart",center,(size*.22,size*.22,size*.16),"Flower / dark center",7,4,batch="Cherry blossom hearts")
    if size>.079:
        for j in range(3):
            tip=Vector(center)+(u*math.cos(j*2.09)+v*math.sin(j*2.09))*size*.142+n*size*.21
            sphere("Sakura pollen",tip,(.009,.009,.009),"Flower / pollen",6,4,batch="Cherry pollen")


def sakura(roof_height):
    zone("07 SAKURA", "樱树与落花")
    x,y=-4.67,-1.18
    pts=[(x,y,.222),(x-.054,y+.058,1.03),(x-.06,y+.08,2.03),(x+.020,y+.01,3.13),
         (x+.105,y+.04,3.86),(x+.20,y+.11,4.67),(x+.40,y+.22,5.42),(x+.71,y+.24,6.09)]
    box("Sakura worn stone bed",(x,y,.148),(.88,.79,.082),"Soil",.024)
    for i in range(13):
        a=TAU*i/13
        box("Sakura edging stone",(x+.50*math.cos(a),y+.48*math.sin(a),.191),(.201,.127,.121),
            "Curb granite",.029,a+math.pi/2,batch="Sakura bed stone ring")
    sweep("Contorted cherry trunk",pts,[.33,.28,.237,.199,.14,.09,.060,.025],"Bark / dark",15,scallop=.1)
    for j in range(7):
        a=j*TAU/7
        e=(x+.435*math.cos(a),y+.417*math.sin(a),.19)
        sweep("Root flare",[pts[1],(x+.29*math.cos(a),y+.28*math.sin(a),.36),e],[.081,.083,.015],"Bark / warm",9)
    for i in range(10):
        a=i*TAU/10
        p=[(xx+math.cos(a+k*.075)*r,yy+math.sin(a+k*.075)*r,zz) for k,((xx,yy,zz),r) in enumerate(zip(pts,[.322,.274,.232,.195,.136,.087,.057,.023]))]
        sweep("Bark grain ridges",p,[.019,.022,.019,.014,.012,.009,.006,.003],"Bark / warm",6,batch="Cherry trunk flutes")
    branches=[
        (pts[4],(-4.72,-1.93,4.92),(-5.19,-2.33,5.78),(-5.98,-2.80,5.94)),
        (pts[5],(-4.26,-1.65,5.02),(-3.97,-2.18,5.52),(-3.47,-2.65,5.81)),
        (pts[5],(-4.28,-.73,5.29),(-3.74,-.46,5.83),(-2.78,-.43,6.04)),
        (pts[6],(-4.18,-.30,5.94),(-4.14,.41,6.19),(-3.85,1.03,6.35)),
        (pts[6],(-4.86,-.89,6.07),(-5.38,-.37,6.61),(-5.91,.17,6.82)),
        (pts[7],(-4.07,-.94,6.42),(-3.50,-.83,6.72),(-2.88,-.87,6.87)),
        (pts[6],(-4.85,-1.56,5.78),(-5.43,-1.97,6.45),(-6.21,-2.22,6.69)),
        (pts[7],(-4.20,-.63,6.37),(-4.40,-.38,6.78),(-4.47,.10,7.04)),
    ]
    for k,branch in enumerate(branches):
        sweep("Sakura lateral bough",branch,[.11,.085,.047,.014],"Bark / dark",11,scallop=.06)
        for j in range(8):
            a=Vector(branch[min(2,j//3)+1])
            b=Vector(branch[min(2,j//3)])
            start=b.lerp(a,.26+.28*(j%3))
            direct=(a-b).normalized()
            local=Vector((RNG.uniform(-.46,.46),RNG.uniform(-.44,.44),RNG.uniform(.04,.48)))
            end=start+direct*.23+local
            mid=start.lerp(end,.56)+Vector((0,0,.081))
            sweep("Tapered flower spur",[start,mid,end],[.025,.016,.0055],"Bark / warm",8,batch="Cherry twig structure")
            for i in range(13):
                shift=Vector((RNG.gauss(0,.135),RNG.gauss(0,.13),RNG.gauss(0,.115)))
                pos=mid.lerp(end,RNG.uniform(.14,1.19))+shift
                if shift.length>.10:
                    rod("Cherry blossom pedicel",mid.lerp(end,.64),pos,.005,"Flower / dark center",5,batch="Cherry blossom pedicels")
                face=(RNG.uniform(-1,1),RNG.uniform(-1,1),RNG.uniform(.38,1))
                bloom(pos,RNG.uniform(.058,.111),face,RNG.choices(FLOWERS,[5,3,2,4])[0])
    for i in range(480):
        gx=RNG.uniform(-6.35,6.33)
        gy=RNG.uniform(-5.09,2.84)
        if (-3.48<gx<3.44 and -2.77<gy<2.14) or (gx < -5.22 and -3.8 < gy < 2.5) or (gx-4.52)**2+(gy+3.17)**2<.50 or (-.57<gx<.59 and -4.96<gy<-4.01):
            continue
        if gx>0 and RNG.random()<.44:
            continue
        a=RNG.random()*TAU
        petal("Fallen cherry petal",(gx,gy,.154),(math.cos(a),math.sin(a),0),(-math.sin(a),math.cos(a),0),
              RNG.uniform(.025,.067),RNG.uniform(.01,.027),.014,RNG.choice(FLOWERS),"Rain-soaked fallen petals")
    zone("03 ROOF", "瓦顶与檐灯")
    for i in range(58):
        gx=RNG.uniform(-3.39,2.43)
        gy=RNG.uniform(-2.41,2.38)
        if -2.32<gx<1.40 and -2.27<gy<-1.84:
            continue
        a=RNG.random()*TAU
        z=roof_height(gy)+.062
        petal("Petals on glazed tiles",(gx,gy,z),(math.cos(a),math.sin(a),0),(-math.sin(a),math.cos(a),0),
              RNG.uniform(.032,.062),RNG.uniform(.014,.028),.014,RNG.choice(FLOWERS),"Petals settled on roof")
    record("sakura", roots=[x,y], wall_gap=abs(x+3.02)-.50, west_wall_gap=abs(x+5.192)-.41, first_overhang=5.42)


def fixture(label, build, *args):
    collection=COLLECTIONS["06 ALLEY"]
    existing=set(collection.objects)
    result=build(*args)
    for item in set(collection.objects)-existing:
        item["curb_fixture"]=label
    return result


def service_lane():
    left_back=ALLEY_FRONT+REAR_DEPTHS[0]
    right_back=ALLEY_FRONT+REAR_DEPTHS[1]
    bicycle("Green basket bicycle",(.95,7.26,.147),.13,"Ceramic celadon")
    bicycle("Red delivery bicycle",(4.78,7.33,.147),math.pi-.16,"Lacquer red",False)
    bicycle("West service bicycle",(-8.47,-1.833,.147),math.pi/2+.064,"Ceramic indigo",False)

    for x in (-4.32,-3.72):
        z=crate(x,left_back+.502,VIEWPORT_Z,.49,.43,.32)
        if x<-4:
            crate(x+.041,left_back+.533,z,.45,.38,.29)
    crate(-8.62,1.95,VIEWPORT_Z,.63,.49,.34)
    planter(-3.27,left_back+.46,VIEWPORT_Z,.151,.65)
    planter(1.87,right_back+.36,VIEWPORT_Z,.173,.56)
    planter(5.67,right_back+.392,VIEWPORT_Z,.235,.72)
    planter(-7.91,4.29,VIEWPORT_Z,.234,.95)

    for x,y,r,h,material in [(-1.17,left_back+.47,.225,.62,"Ceramic celadon"),
                             (-.58,right_back+.38,.209,.58,"Brushed steel")]:
        lathe("Lidded enamel rain bin",(x,y,VIEWPORT_Z),
              [(.85*r,0),(r,.065),(r*.99,h-.067),(r*1.029,h-.042),
               (r*.96,h-.034),(r*.91,h-.050),(r*.89,h-.095)],material,28)
        torus("Rain bin lower retaining band",(x,y,VIEWPORT_Z+.126),r*.984,.012,STEEL,26,7)
        lathe("Enamel rain bin domed lid",(x,y,VIEWPORT_Z+h-.036),
              [(r,0),(r*1.028,.018),(.72*r,.048),(.24*r,.075)],material,26)
        sweep("Folded bin lid handle",[(x-.065,y,VIEWPORT_Z+h+.026),(x-.049,y,VIEWPORT_Z+h+.070),
              (x+.05,y,VIEWPORT_Z+h+.070),(x+.065,y,VIEWPORT_Z+h+.026)],[.013]*4,IRON,8)

    side_sign("Rear bicycle parking plaque","駐輪",(4.211,right_back+.080,1.773),(.53,.285),
              math.pi,ink="Ivory ink",panel="Ceramic indigo")
    side_sign("Delivery route notice","配達",(-4.00,left_back+.089,1.67),(.55,.335),
              math.pi,ink="Ink black",panel="Washi / lettering")
    for i in range(5):
        x=-7.02+i*.235
        box("Rear slatted delivery bench top",(x,7.06,.562),(.222,.42,.071),CEDAR,.016,grain=1,
            batch="Rear delivery bench slats")
    for x in (-7.052,-6.058):
        for y in (6.90,7.221):
            box("Delivery bench foot",(x,y,.333),(.08,.076,.377),CHAR,.018,grain=2)
    planter(-6.49,6.481,VIEWPORT_Z,.256,.91)
    # A small wall-mounted red post box interrupts the timber run.
    px,py=.065,right_back+.153
    box("Wall-mounted red post box",(px,py,1.135),(.277,.177,.36),"Lacquer red",.033)
    box("Post box drop slot",(px,py+.094,1.219),(.169,.023,.034),IRON,.009)
    lettering("Raised post box mark","〒",(px,py+.100,1.080),.128,.109,"Ivory ink",math.pi)
    for x,y,s in [(-5.02,8.12,.65),(5.93,8.17,.62),(-8.77,2.92,.71)]:
        street_lamp(x,y,s)
    street_lamp(-6.56,4.53,.89,.87)
    for i in range(25):
        x=-8.83+.607*i
        box("Rear lane dressed edge",(x,8.525,.177),(.583,.154,.082),"Curb granite",.013,
            batch="Rear lane stone edge")
    for x,y in [(-3.43,7.77),(2.73,7.95),(-8.74,.94)]:
        for i in range(5):
            box("Small service drain grate",(x+(i-2)*.056,y,.152),(.036,.303,.013),IRON,.004,
                batch="Back lane drain grates")


def street_props():
    zone("06 ALLEY", "巷弄与街道道具")
    vending_machine()
    bicycle("Front city bicycle",(-4.185,-2.517,.147),1.72,"Ceramic indigo")
    fixture("menu",menu)
    service_lane()
    street_lamp(-4.94,-3.595,1.10,.93)
    fixture("corner lantern",street_lamp,3.18,-3.02,.73)
    street_lamp(4.62,-4.52,.62)
    street_lamp(5.96,-3.21,.54)
    planter(-3.83,-.48,.147,.28,1.19)
    planter(3.63,1.14,.147,.30,1.27)
    planter(3.40,.68,.147,.17,.68)
    planter(2.96,-3.734,.147,.179,.70)
    planter(-5.73,-4.17,.147,.27,1.06)
    for i in range(3):
        crate(4.73,.82,.145+i*.324,.65,.547,.278)
    z=fixture("cat crate",crate,2.18,-3.097,.145,.88,.45,.57)
    lettering("Crate ink marking","龍",(2.18,-3.328,.515),.152,.173,"Ink black")
    return (2.18,-3.097,z)
