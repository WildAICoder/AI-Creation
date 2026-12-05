"""Masonry, timber shell, custom tiled roof, and neighboring buildings."""
import math
from mathutils import Matrix, Vector
import bpy
from model import (RNG, TAU, VIEWPORT_Z, area, box, finish_batches, lamp, lathe, lettering, mesh, record, register,
                   rod, sphere, sweep, torus, zone)

CHAR = "Cedar / charred"
CEDAR = "Cedar / warm grain"
HONEY = "Cedar / honey"
FRAME = "Cedar / lacquered frame"
BRASS = "Antique brass"
IRON = "Blackened iron"
SHOP_EAVE_LIFT = .38
BASE_WEST, BASE_EAST = -9.22, 6.53
BASE_SOUTH, BASE_NORTH = -5.33, 8.83
ALLEY_FRONT, WEST_FRONT = 3.07, -5.27
REAR_DEPTHS = (3.15, 3.45)
WEST_DEPTHS = (2.62, 2.89)
TILE = [f"Glazed tile / {i:02d}" for i in range(1,8)]
PAVERS = [f"Basalt / {i:02d}" for i in range(1,9)]
WET_PAVERS = [f"Rain-soaked basalt / {i:02d}" for i in range(1,9)]
WET_AREAS = [(-3.05,-3.94,1.22,.58),(-.97,-3.66,.72,.42),(1.55,-4.32,1.06,.57),
             (3.69,-3.71,.74,.53),(4.88,-2.44,.79,.94),(4.58,.21,.49,1.31),(-4.76,-2.67,.48,.95),
             (-3.93,7.2,1.1,.63),(2.44,7.52,1.65,.78),(5.35,7.75,.96,.55),(-8.69,-.80,.44,1.63),
             (-7.54,5.78,.94,1.36)]


def plinth():
    zone("01 PLINTH", "湿石街面")
    cx=(BASE_WEST+BASE_EAST)*.5
    cy=(BASE_SOUTH+BASE_NORTH)*.5
    w,d=BASE_EAST-BASE_WEST,BASE_NORTH-BASE_SOUTH
    box("Lower plinth foot",(cx,cy,-.91),(w-.39,d-.44,.21),FRAME,.095,grain=0)
    box("Solid cedar display base",(cx,cy,-.46),(w,d,.75),CHAR,.075,grain=0)
    box("Dark mortar bed",(cx,cy,-.021),(w-.06,d-.06,.145),"Mortar",.018)
    for y in (BASE_SOUTH+.023,BASE_NORTH-.023):
        for z in (-.728,-.128):
            box("Cedar lip",(cx,y,z),(w-.05,.046,.061),CEDAR,.012,grain=0)
    for x in (BASE_WEST+.034,BASE_EAST-.034):
        for z in (-.728,-.128):
            box("Cedar lip",(x,cy,z),(.046,d-.10,.061),CEDAR,.012,grain=1)
    for y in (BASE_SOUTH+.002,BASE_NORTH-.002):
        box("Copper inlay",(cx,y,-.075),(w-.07,.024,.016),"Copper edging",.005,grain=0)
    for x in (BASE_WEST+.01,BASE_EAST-.01):
        box("Copper inlay",(x,cy,-.075),(.022,d-.04,.016),"Copper edging",.005,grain=1)
    x0,y0=BASE_WEST+.09,BASE_SOUTH+.09
    cols,rows=29,27
    dx,dy=(w-.18)/cols,(d-.18)/rows
    for j in range(rows):
        splits=[x0]+[x0+dx*(i+(.45 if j%2 else 0)) for i in range(1,cols)]+[BASE_EAST-.09]
        if j%2:
            splits.insert(1,x0+dx*.45)
        for a,b in zip(splits,splits[1:]):
            x,y=(a+b)*.5,y0+dy*(j+.5)
            # The drain and manhole replace the paving modules they occupy.
            if (x-4.52)**2+(y+3.17)**2 < .49**2 or (-.52 < x < .56 and -4.89 < y < -4.03):
                continue
            if -3.18<x<3.21 and -2.79<y<2.12:
                continue
            top = VIEWPORT_Z+RNG.uniform(-.014,.009)
            if y>6.54 or x<-8.24:
                top=VIEWPORT_Z
            zones=sorted(WET_AREAS,key=lambda p: ((x-p[0])/p[2])**2+((y-p[1])/p[3])**2)
            ax,ay,rx,ry=zones[0]
            d=((x-ax)/rx)**2+((y-ay)/ry)**2
            wet=d<1.4 and RNG.random()<.78
            box("Stone setts",(x,y,top/2+.034),(b-a-.025,dy-.024,top-.068),
                RNG.choice(WET_PAVERS if wet else PAVERS),RNG.uniform(.014,.028),batch="Hand-cut basalt setts")
            if d<.96 and RNG.random()<.68:
                puddle_patch(x,y,(b-a)*.44,dy*.44,top)
    manhole(4.52,-3.17)
    drain(.025,-4.49)
    junction_curb()


def puddle_patch(x,y,hx,hy,top):
    # Each film sits on its own inset stone surface, clear of bevels and joints.
    phase=RNG.uniform(0,TAU)
    points=[]
    for j in range(17):
        a=TAU*j/17
        edge=.77+.18*math.sin(3*a+phase)+.075*math.cos(7*a+phase)
        points.append((x+math.cos(a)*hx*edge,y+math.sin(a)*hy*edge,top+.0015))
    mesh("Thin irregular rain film",points,[tuple(range(len(points)))],"Puddle film",batch="Puddles on individual stones")


def junction_curb():
    # The two walkways turn around one continuous filleted curb.
    for i in range(16):
        x=-3.06+i*.385
        box("South lane low kerb",(x,-3.414,.166),(.367,.158,.078),"Curb granite",.014,batch="Corner lane kerb")
    cx,cy,r=2.915,-2.451,.96
    for i in range(5):
        a=-math.pi/2+(i+.5)*math.pi/10
        at=(cx+r*math.cos(a),cy+r*math.sin(a),.166)
        box("Radius granite kerb",at,(.282,.153,.078),"Curb granite",.016,a+math.pi/2,batch="Corner lane kerb")
    for i in range(11):
        y=-2.25+i*.385
        box("East lane low kerb",(3.875,y,.166),(.152,.365,.078),"Curb granite",.014,batch="Corner lane kerb")
    record("street_corner",south_lane=-3.414,east_lane=3.875,curve_center=[cx,cy],radius=r)


def manhole(x,y):
    z = .107
    lathe("Round manhole flange",(x,y,.042),[(.44,0),(.48,.043),(.47,.067),(.382,.067),(.382,.038)],
          IRON, 56)
    lathe("Cast iron manhole",(x,y,.048),[(.359,0),(.377,.029),(.366,.047)], BRASS, 56)
    for r in (.09,.16,.24,.32,.388,.424):
        torus("Concentric foundry pattern",(x,y,z-.008),r,.009,IRON,n=56,cross=6,batch="Manhole embossing")
    for i in range(28):
        a = TAU*i/28
        p = (x+.285*math.cos(a),y+.285*math.sin(a),z)
        box("Manhole lozenge",p,(.042,.028,.012),IRON,.007,a,batch="Manhole lozenges")
    lettering("Manhole cast marks","宵",(x,y,z),.13,.13,IRON,flat=True)


def drain(x,y):
    box("Recess floor",(x,y,.057),(1.08,.82,.035),"Mortar",.015)
    for xx in (-.50,.50):
        box("Drain rim",(x+xx,y,.113),(.09,.83,.065),BRASS,.012)
    for yy in (-.38,.38):
        box("Drain rim",(x,y+yy,.113),(.91,.075,.065),BRASS,.012)
    for i in range(9):
        box("Grate crossbar",(x-.408+i*.102,y,.122),(.032,.69,.041),IRON,.008,batch="Slotted storm drain")
    for yy in (-.17,0,.17):
        box("Under-grate rail",(x,y+yy,.095),(.918,.036,.025),IRON,.005)


def side_sign(name, text, at, size, angle=0, ink="Ink black", panel="Washi / lettering", label=None):
    x,y,z = at
    w,h = size
    vec = Vector((math.sin(angle),-math.cos(angle),0))
    tangent = Vector((math.cos(angle),math.sin(angle),0))
    p = Vector(at)
    box(name+" / oak surround",p,(w+.14,.145,h+.13),FRAME,.032,angle,grain=0 if not angle else 1)
    box(name+" / recessed panel",p+vec*.077,(w,.037,h),panel,.012,angle)
    for sx in (-1,1):
        for sz in (-1,1):
            a = p+vec*.10+tangent*(sx*(w/2-.038))+Vector((0,0,sz*(h/2-.041)))
            sphere("Panel pin",a,(.009,.009,.009),BRASS,8,5,batch="Sign fasteners")
    lettering(name+" / glyphs",text,p+vec*.103,w*(.76 if label else .83),h*.69,ink,angle,
              stroke=.018 if label else .004 if ink=="Ink black" else 0)
    if label:
        pos = p+vec*.104+tangent*(w*.401)+Vector((0,0,-h*.22))
        box("Vermilion sign seal",pos,(.257,.010,.258),"Seal red",.025,angle)
        lettering("Seal engraving",label,pos+vec*.009,.152,.179,"Ivory ink",angle)


def sliding_window(name, center, dims, angle=0, rows=3, cols=6, intensity=.9):
    x,y,z = center
    w,h = dims
    front = Vector((math.sin(angle),-math.cos(angle),0))
    along = Vector((math.cos(angle),math.sin(angle),0))
    p = Vector(center)
    box(name+" / sill",p+Vector((0,0,-h/2)),(w+.17,.17,.092),FRAME,.014,angle)
    box(name+" / head",p+Vector((0,0,h/2)),(w+.1,.13,.074),FRAME,.011,angle)
    for i in range(cols):
        for j in range(rows):
            pos = p+along*(w*((i+.5)/cols-.5))+Vector((0,0,h*((j+.5)/rows-.5)))
            panel = RNG.choices(["Shoji / honey","Shoji / gold lit","Shoji / shade"],[5,4*intensity,.8+2.2*(1-intensity)])[0]
            box("Individual translucent pane",pos,(w/cols-.014,.041,h/rows-.021),panel,.012,angle,
                batch=name+" / lit panes")
    for i in range(cols+1):
        off = w*(i/cols-.5)
        box(name+" / mullion", p+front*.041+along*off, (.039 if i not in (0,cols) else .068,.074,h),
            FRAME,.009,angle,batch=name+" / joinery",grain=2)
    for j in range(1,rows):
        off = h*(j/rows-.5)
        box(name+" / transom",p+front*.049+Vector((0,0,off)),(w,.045,.037),FRAME,.008,angle,
            batch=name+" / joinery",grain=0 if not angle else 1)


def platform():
    zone("02 SHOP", "木造店铺")
    box("Foundation mortar",(0,-.24,.206),(6.77,4.92,.19),"Grout warm",.047)
    box("Stage decking bed",(0,-.24,.329),(6.63,4.81,.115),CHAR,.027)
    for i in range(18):
        x=-3.14+i*.37
        box("Front curb stone",(x,-2.68,.261),(.349,.207,.175),"Curb granite",.032,batch="Scored granite step")
    for j in range(13):
        y=-2.47+j*.377
        for x in (-3.33,3.33):
            box("Side curb stone",(x,y,.26),(.204,.351,.178),"Curb granite",.032,batch="Scored granite step")
    for j in range(19):
        y=-2.56+j*.256
        for i in range(4):
            x=-2.43+i*1.625
            box("Oiled hemlock floorboard",(x,y,.400),(1.611,.244,.057),
                RNG.choice(["Cedar / floor","Cedar / aged slat","Cedar / smoke gray"]),.008,batch="Interior floorboards",grain=0)
    record("platform", top=.4285, edges=[-3.245,3.245,-2.682,2.17])


def post(x,y,top=3.66+SHOP_EAVE_LIFT):
    z0=.43
    box("Chamfered cedar column",(x,y,(top+z0)/2),(.205,.22,top-z0),CHAR,.018,grain=2)
    box("Post base wrap",(x,y,.563),(.244,.254,.20),FRAME,.019,grain=2)
    for z in (.62,3.37+SHOP_EAVE_LIFT):
        box("Brass bracket surface",(x,y-.117,z),(.139,.019,.072),BRASS,.012)
        for sx in (-1,1):
            sphere("Rivet",(x+sx*.049,y-.132,z),(.01,.008,.01),IRON,8,5,batch="Post hardware")


def shop():
    platform()
    lift=SHOP_EAVE_LIFT
    for x,y in [(-3.02,-2.10),(2.97,-2.10),(-3.02,1.91),(2.97,1.91),(2.97,1.30)]:
        post(x,y)
    for x,z in [(-3.02,3.46+lift),(2.97,3.46+lift)]:
        box("Side wall plate",(x,-.09,z),(.23,4.32,.22),CHAR,.024,grain=1)
    for y in (-2.11,1.91):
        box("Long header",(-.025,y,3.47+lift),(6.04,.23,.225),CHAR,.025,grain=0)
        box("Header inner accent",(-.025,y-.129,3.44+lift),(5.74,.044,.096),CEDAR,.01,grain=0)
    for x in (-3.02,2.97):
        box("Side sill",(x,-.09,.57),(.172,4.03,.19),FRAME,.018,grain=1)
    for k in range(28):
        x=-2.9+k*.213
        box("Rear wall upright boards",(x,1.925,1.97+lift/2),(.205,.144,3.085+lift),
            RNG.choice([CHAR,"Cedar / aged slat","Cedar / umber"]),.010,batch="Rear cedar wall",grain=2)
    for k in range(18):
        y=-1.90+k*.209
        if -.99 < y < .85:
            for z,h in [(1.01,.99),(3.16+lift/2,.54+lift)]:
                box("Window infill slats",(-3.017,y,z),(.15,.202,h),RNG.choice([CHAR,CEDAR]),.009,batch="West cedar wall",grain=2)
        else:
            box("West upright closed slats",(-3.017,y,1.96+lift/2),(.15,.202,3.11+lift),RNG.choice([CHAR,"Cedar / aged slat"]),.009,
                batch="West cedar wall",grain=2)
    window_at=(-3.022,-.073,2.19)
    sliding_window("West side shoji",window_at,(1.88,1.37),-math.pi/2,3,6)
    for k in range(3):
        box("East end boards",(2.975,1.44+k*.137,1.97+lift/2),(.15,.13,3.08+lift),CHAR,.01,batch="East cedar return",grain=2)
    for x in (-3.02,2.97):
        # The gable timber is cut to the roof profile.
        outline = [(-2.04,3.561+lift), (2.04,3.561+lift)] + [(y,roof_height(y)-.205) for y in [2.04,1.62,1.18,.74,.28,0,-.28,-.74,-1.18,-1.62,-2.04]]
        p = [(x+s*.069,y,z) for s in (-1,1) for y,z in outline]
        n=len(outline)
        f=[tuple(reversed(range(n))),tuple(range(n,2*n))]
        f.extend((i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n))
        mesh("Fitted timber gable",p,f,CHAR,grain=2)
        for i in range(15):
            y=-1.96+i*.28
            ztop=roof_height(y)-.218
            if ztop>3.665+lift:
                box("Dark gable groove",(x + (-.074 if x<0 else .074),y,(ztop+3.62+lift)*.5),
                    (.018,.025,ztop-3.62-lift),FRAME,.006,batch="Gable board breaks",grain=2)
    side_sign("East wall sign","龍",(3.112,1.68,2.64),(.58,1.03),math.pi/2)
    box("Carved ramen picture surround",(3.111,1.444,1.66),(.81,.086,.87),FRAME,.024,math.pi/2)
    box("East wall ramen picture inset",(3.164,1.444,1.66),(.70,.023,.75),"Chalkboard",.008,math.pi/2)
    bowl_icon(3.180,1.444,1.689,.55,math.pi/2,material="Washi / amber")
    side_sign("Laneway menu light","麺\n処",(-3.40,-2.167,2.89),(.54,1.01),-.12)
    box("Open sign housing",(-2.67,-2.243,2.18),(.63,.084,.268),FRAME,.029)
    for y in (-2.292,):
        for z in (2.080,2.278):
            rod("Mint sign tube",(-2.927,y,z),(-2.41,y,z),.011,"Mint neon",8,batch="Mint sign tube")
        for x in (-2.927,-2.41):
            rod("Mint sign tube",(x,y,2.080),(x,y,2.278),.011,"Mint neon",8,batch="Mint sign tube")
    lettering("OPEN neon","OPEN",(-2.67,-2.297,2.177),.443,.133,"Saffron neon",latin=True)
    record("shop_envelope", west=-2.94, rear=1.853, east=2.87, truss_low=3.34+lift)


def roof_height(y):
    d = abs(y)/2.49
    return 4.96 + SHOP_EAVE_LIFT - .88*d - .51*d**2 + .153*d**5


def tile_strip(name,x,a,b,width,rise,depth,mat,batch,steps=3,height_at=roof_height):
    # Closed slab with a cambered crown and tapered ends.
    v=[]
    for zoff in (0,-depth):
        for j in range(steps+1):
            y=a+(b-a)*j/steps
            for i in range(5):
                u=i/4
                xx=x+(u-.5)*width*(.98+.023*j/steps)
                arch=rise*math.sin(math.pi*u)**1.35
                v.append((xx,y,height_at(y)+arch+zoff))
    n=5*(steps+1)
    f=[]
    for j in range(steps):
        for i in range(4):
            a=j*5+i
            f.extend([(a,a+1,a+6,a+5),(a+n,a+5+n,a+6+n,a+1+n)])
    outline=[0,1,2,3,4]+[j*5+4 for j in range(1,steps+1)]+[steps*5+i for i in (3,2,1,0)]+[j*5 for j in range(steps-1,0,-1)]
    f.extend((j,j+n,k+n,k) for j,k in zip(outline,outline[1:]+outline[:1]))
    mesh(name,v,f,mat,True,batch=batch)


def roof():
    zone("03 ROOF", "瓦顶与檐灯")
    lift=SHOP_EAVE_LIFT
    for y in (-2.43,2.43):
        box("Eave edge beam",(-.025,y,roof_height(y)-.11),(6.95,.19,.21),FRAME,.018,grain=0)
        for border in (-.061,.054):
            box("Eave edge flashing",(-.025,y+border,roof_height(y)-.043),(6.98,.042,.065),TILE[4],.013,grain=0)
    coords=[-.025+(i-9.5)*.355 for i in range(20)]
    for x in coords:
        for s in (-1,1):
            points=[(x,s*y,roof_height(y)-.106) for y in (.04,.54,1.03,1.52,2.02,2.50)]
            sweep("Cedar supporting rafter",points,[.05]*len(points),FRAME,6,batch="Eave rafters")
    for s in (-1,1):
        for y in (.38,.82,1.27,1.72,2.16):
            box("Purlin",(-.025,s*y,roof_height(y)-.089),(6.9,.067,.09),CHAR,.012,batch="Roof purlins",grain=0)
    for i,x in enumerate(coords):
        for j in range(14):
            a=-2.50+j*5/14+.009
            b=a+5/14-.018
            tile_strip("Glazed interlocking pan",x,a,b,.341,.044,.068,RNG.choice(TILE),"Curved glazed roof tiles")
    for x in [-.025+(i-10)*.355 for i in range(21)]:
        for s in (-1,1):
            for a in (.04,.43,.84,1.25,1.66,2.07):
                path=[(x,s*y,roof_height(y)+.039) for y in (a,a+.10,a+.21,a+.32,a+.392)]
                sweep("Half-round join",path,[.044,.054,.054,.051,.045],RNG.choice(TILE),9,batch="Raised tile joints")
            lathe("Decorated eave cap",(x,s*2.48,roof_height(2.48)+.033),[(.049,0),(.057,.033),(.051,.055)],
                  TILE[2],13,batch="Round eave tile ends",axis="Y")
    rod("Crowned ridge bed",(-3.74,0,4.96+lift),(3.69,0,4.96+lift),.108,TILE[4],12)
    for i in range(24):
        x=-3.71+i*.312
        lathe("Ridgeline barrel",(x,0,5.027+lift),[(.104,0),(.118,.018),(.112,.281),(.113,.301)],RNG.choice(TILE),
              13,batch="Ridgeline barrel tiles",axis="X")
    for x in (-3.77,3.75):
        sweep("Upturned finial",[(x-.17,0,5.04+lift),(x,0,5.10+lift),(x+(.11 if x>0 else -.11),0,5.15+lift)],
              [.13,.126,.054],TILE[4],14)
    side_sign("Main ramen shop sign","麺処 龍",(-.45,-2.141,4.469+lift),(3.56,.92),label="龍")
    area("Amber bloom from the main shop sign",(-.42,-2.35,4.49+lift),(-.42,-3.45,2.33),
         55,(1,.43,.16),3.5,"RECTANGLE",.75)
    for x in (-1.99,1.085):
        # Rear face of the free-standing sign clears the roof slope.
        rod("Sign steel stay",(x,-2.082,4.13+lift),(x,-1.87,roof_height(1.87)+.06),.038,IRON,8)
        rod("Sign steel stay",(x,-2.082,4.70+lift),(x,-1.48,roof_height(1.48)+.07),.030,IRON,8)
    for x,y in [(2.42,-1.82),(2.46,-.68),(2.46,.49),(-.23,-1.97)]:
        pendant(x,y,3.455+lift)
    lantern(-3.22,-2.59,3.08,.24,.358,"拉\n麺")
    lantern(3.48,1.56,2.99,.25,.38,"ラ\nー\nメ\nン",angle=math.pi/2)
    for x,y,z,ax,ay in [(-3.22,-2.59,3.36,-3.30,-2.42),(3.48,1.56,3.30,3.30,1.55)]:
        rod("Lantern support",(x,y,z+.14),(ax,ay,3.64+lift),.018,IRON,8)
    record("roof", x=[-3.76,3.76], y=[-2.58,2.58], ridge=5.17+lift)


def pendant(x,y,top):
    rod("Pendant stem",(x,y,top),(x,y,top-.295),.019,IRON)
    z=top-.443
    lathe("Spun copper lamp shade",(x,y,z),[(.174,0),(.18,.022),(.116,.073),(.076,.156),(.060,.158),(.064,.142),(.101,.062),(.152,.017)],
          BRASS,28,close=True)
    torus("Rolled pendant rim",(x,y,z+.01),.171,.015,"Copper edging",30,7)
    sphere("Pendant bulb",(x,y,z+.006),(.117,.117,.039),"Lamp bulb",16,8)
    lamp("Pendant / warm pool",(x,y,z-.106),77,(1,.54,.26),.24)


def lantern(x,y,z,r,h,text,angle=0):
    profile=[]
    for i in range(31):
        v=i/30
        radius=r*(.48+.52*math.sin(math.pi*v)**.58)
        profile.append((radius,-h+2*h*v))
    lathe("Washigami lantern",(x,y,z),profile,"Washi / red lantern",32)
    for i in range(1,24):
        v=i/24
        rr=r*(.48+.52*math.sin(math.pi*v)**.58)
        torus("Lantern wound reed",(x,y,z-h+2*h*v),rr+.001,.0074,"Washi / red ribs",26,5,batch="Lantern reed winding")
    for q in (-1,1):
        lathe("Lantern lacquer collar",(x,y,z+q*h),[(r*.52,-.027),(r*.61,-.015),(r*.61,.014),(r*.52,.024)],FRAME,24)
    vec = Vector((math.sin(angle),-math.cos(angle),0))
    lettering("Lantern ink",text,Vector((x,y,z))+vec*(r+.014),r*1.37,h*1.55,"Ink black",angle)
    lamp("Lantern bounce",Vector((x,y,z))+vec*.32,25,(1,.20,.075),.38)


def noren():
    zone("02 SHOP", "木造店铺")
    y=-2.21
    lift=SHOP_EAVE_LIFT
    rod("Noren dowel",(-2.92,y,3.34+lift),(.43,y,3.34+lift),.029,BRASS,13)
    chars=["夜","拉","麺",None]
    for i,text in enumerate(chars):
        x=-2.53+i*.742
        for q in (-.24,.24):
            torus("Noren hanging loop",(x+q,y,3.34+lift),.041,.009,"Noren fold red",13,6,axis="X",batch="Noren ring loops")
        def surf(u,v):
            wave=.048*math.cos(2*math.pi*u)+.019*math.cos(4*math.pi*u+v)
            return x+(u-.5)*(.695+.022*v),y+wave+v*.023,3.308+lift-.761*v+.033*v**3*math.sin(TAU*u+.3*i)
        ww,hh=16,10
        vs = [surf(a/ww,b/hh) for b in range(hh+1) for a in range(ww+1)]
        vs += [(x,y+.012,z) for x,y,z in vs]
        n=(ww+1)*(hh+1)
        faces=[]
        for a in range(ww):
            for b in range(hh):
                k=b*(ww+1)+a
                faces.extend([(k,k+ww+1,k+ww+2,k+1),(k+n,k+1+n,k+ww+2+n,k+ww+1+n)])
        cycle=list(range(ww+1))+[j*(ww+1)+ww for j in range(1,hh+1)]+[hh*(ww+1)+i for i in range(ww-1,-1,-1)]+[j*(ww+1) for j in range(hh-1,0,-1)]
        faces.extend((a,b,b+n,a+n) for a,b in zip(cycle,cycle[1:]+cycle[:1]))
        mesh("Tailored noren panel",vs,faces,["Noren vermilion","Noren fold red"][i%2],True)
        for uu in (.021,.979):
            sweep("Noren hem stitching",[tuple(Vector(surf(uu,b/12))+Vector((0,-.006,0))) for b in range(13)],
                  [.006]*13,"Noren fold red",5,batch="Noren stitch runs")
        if text:
            mark=lettering("Noren fabric glyph",text,(x,y,2.927+lift),.41,.44,"Ivory ink")
            # Conform the typography to the actual cloth instead of floating it in front.
            for v in mark.data.vertices:
                xv = v.co.x
                zz = 2.927+v.co.y
                vv = (3.308-zz)/.761
                uu = xv/(.695+.022*vv)+.5
                v.co.z = y-surf(uu,vv)[1]+.009 + v.co.z*.22
        else:
            bowl_icon(x,y-.062,2.918+lift,.44)


def bowl_icon(x,y,z,w,angle=0, material="Ivory ink"):
    ori=Vector((x,y,z))
    tan=Vector((math.cos(angle),math.sin(angle),0))
    front=Vector((math.sin(angle),-math.cos(angle),0))
    def p(a,b):
        return tuple(ori+tan*a*w+Vector((0,0,b*w)))
    sweep("Bowl rim glyph",[p(a,.01+.049*math.cos(math.pi*a)) for a in [-.49,-.37,-.25,-.12,0,.12,.25,.37,.49]],
          [.009]*9,material,8,batch="Ramen sign artwork")
    sweep("Ceramic bowl glyph",[p(a,-.28*math.sqrt(max(0,1-(a/.49)**2))) for a in [-.49,-.44,-.33,-.22,-.11,0,.11,.22,.33,.44,.49]],
          [.009]*11,material,8,batch="Ramen sign artwork")
    for a in (-.21,0,.21):
        sweep("Bowl steam glyph",[p(a+.035*math.sin(k*.98),.16+k*.053) for k in range(6)],
              [.009]*6,material,8,batch="Ramen sign artwork")


def neighbor_roof(x0,x1,front,back,height,brand):
    near,far=front-.432,back+.265
    ridge=front+(back-front)*.5
    peak=.69+.09*(back-front)
    def height_at(y):
        side=near if y<ridge else far
        t=abs(y-ridge)/abs(side-ridge)
        return height+peak-(peak+.17)*t+.075*t*(1-t)
    center=(x0+x1)*.5
    width=x1-x0
    for x in (x0+.084,x1-.084):
        rim=[(front,height-.105),(back,height-.105)]
        rim.extend((y,height_at(y)-.105) for y in (back,(back+ridge)*.5,ridge,(ridge+front)*.5,front))
        v=[(x+q*.071,y,z) for q in (-1,1) for y,z in rim]
        n=len(rim)
        f=[tuple(reversed(range(n))),tuple(range(n,n*2))]
        f.extend((i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n))
        mesh(brand+" fitted roof gable",v,f,CHAR,grain=2)
    for a,b,label in ((near,ridge,"front"),(ridge,far,"rear")):
        rows=math.ceil((b-a)/.30)
        pitch=(b-a)/rows
        cols=math.ceil((width+.21)/.249)
        step=(width+.21)/cols
        for k in range(cols):
            x=x0-.105+(k+.5)*step
            for row in range(rows):
                y=a+row*pitch
                tile_strip("Weathered clay pan",x,y+.006,y+pitch-.007,step-.012,.022,.057,
                           RNG.choice(TILE),f"{brand} / {label} roof pans",2,height_at)
                if k<cols-1:
                    along=[(x+step/2,t,height_at(t)+.019) for t in (y+.002,y+pitch*.49,y+pitch-.004)]
                    sweep("Rolled water channel",along,[.030,.034,.031],TILE[(k+row)%len(TILE)],8,
                          batch=f"{brand} / {label} roof tile rolls")
    z=height+peak+.026
    rod("Neighbor roof ridge",(x0-.13,ridge,z),(x1+.13,ridge,z),.089,TILE[4],12)
    for y in (near+.046,far-.047):
        box("Neighbor roof eave timber",(center,y,height_at(y)-.112),(width+.23,.148,.149),FRAME,.013,grain=0)
    rod("Rear roof rain gutter",(x0-.11,far+.040,height_at(far)-.09),
        (x1+.11,far+.040,height_at(far)-.104),.049,IRON,10)
    if width>3.75:
        x=x1-.77 if width>5.5 else x0+.69
        y=ridge+.42
        z=height_at(y)
        weathering="Blackened iron" if width>5.5 else "Terracotta"
        lathe("Roof vent pipe",(x,y,z-.066),[(.102,0),(.09,.146),(.063,.236),(.064,.395)],weathering,17)
        lathe("Rain cap above roof vent",(x,y,z+.304),[(.111,0),(.116,.023),(.080,.072),(.014,.091)],
              weathering,17)
        for i in range(3):
            a=TAU*i/3
            at=(x+.057*math.cos(a),y+.057*math.sin(a))
            rod("Roof vent cap stay",(*at,z+.273),(*at,z+.327),.009,IRON,5)


def service_facade(x0,x1,back,height,brand,weathered):
    center=(x0+x1)*.5
    width=x1-x0
    dx=center+(.37 if weathered else .11)
    door_w=.89 if weathered else 1.10
    for i in range(math.floor(width/.172)):
        x=x0+.091+i*.172
        for lo,hi in ((.26,1.74),(1.79,2.72),(2.75,3.25),(4.50,height-.08)):
            if abs(x-dx)<door_w*.52 and lo<2.72:
                continue
            box("Fitted service elevation boards",(x,back+.026,(lo+hi)*.5),(.164,.079,hi-lo),
                ["Cedar / black stain","Cedar / midnight wall","Cedar / smoke gray"][i%3],.008,
                batch=brand+" / rear cladding",grain=2)
    for z in (.29,2.71,4.52,height-.14):
        box("Rear timber belt rail",(center,back+.082,z),(width,.17,.105),FRAME,.016,grain=0)
    for x in (x0+.138,x1-.138):
        box("Rear wall upright beam",(x,back+.069,height*.5),(.123,.19,height-.36),FRAME,.018,grain=2)
    slider_width=min(width-.82,2.74 if weathered else 3.09)
    slider_x=center+(-.16 if weathered else .34)
    box("Inset wall under service window",(center,back-.083,3.89),(width,.124,1.29),CHAR,.013,grain=0)
    sliding_window(brand+" upper service windows",(slider_x,back+.044,3.915),(slider_width,1.09),
                   math.pi,3,max(5,round(slider_width/.30)),.44)
    for a,b in ((x0+.13,slider_x-slider_width*.5-.047),(slider_x+slider_width*.5+.047,x1-.13)):
        box("Upper service infill",((a+b)*.5,back+.014,3.881),(b-a,.111,1.267),FRAME,.012,grain=2)
    for x in (dx-door_w*.5-.040,dx+door_w*.5+.040):
        box("Service entry posts",(x,back+.086,1.29),(.11,.21,2.17),CHAR,.016,grain=2)
    box("Service entry head beam",(dx,back+.086,2.40),(door_w+.201,.196,.128),CHAR,.013)
    box("Stone service doorstep",(dx,back+.19,.213),(door_w+.22,.44,.135),"Curb granite",.032)
    for i in range(6):
        x=dx+door_w*((i+.5)/6-.5)
        box("Solid service door boards",(x,back+.044,1.014),(door_w/6-.008,.106,1.49),CEDAR,.009,grain=2)
    sliding_window(brand+" entry transom",(dx,back+.085,2.025),(door_w-.074,.48),math.pi,2,4,.57)
    box("Service door threshold trim",(dx,back+.134,1.756),(door_w,.066,.085),FRAME,.010,grain=0)
    box("Service door escutcheon",(dx+.259,back+.119,1.12),(.092,.028,.106),IRON,.010)
    rod("Service door latch",(dx+.231,back+.147,1.12),(dx+.318,back+.147,1.12),.013,BRASS,8)
    side_sign(brand+" rear plaque","裏口",(dx,back+.102,2.574),(.47,.182),math.pi,ink="Ivory ink",panel=CHAR)
    edge=back+(.55 if weathered else .70)
    for i in range(8):
        x=dx+(i-3.5)*(door_w+.38)/8
        centerline=[(x,back+.102,2.879),(x,(back+edge)*.5,2.796),(x,edge,2.691)]
        sweep("Pressed steel service awning roll",centerline,[(.086,.024),(.086,.024),(.086,.025)],
              "Dried rain awning" if weathered else "Ceramic indigo",9,batch=brand+" / service eave")
    for x in (dx-door_w*.42,dx+door_w*.42):
        rod("Angled service eave stay",(x,back+.107,2.56),(x,edge-.088,2.714),.016,IRON,8)
    lx=dx+door_w*.60+.21
    box("Wall sconce key plate",(lx,back+.107,2.278),(.235,.12,.34),IRON,.025)
    box("Service sconce amber glass",(lx,back+.203,2.28),(.143,.112,.236),"Washi / amber",.018)
    for x in (lx-.091,lx+.091):
        box("Wall sconce side picket",(x,back+.203,2.282),(.027,.139,.271),CHAR,.008)
    box("Sconce rain cap",(lx,back+.208,2.423),(.239,.208,.052),IRON,.015)
    lamp(brand+" warm service sconce",(lx,back+.369,2.27),43,(1,.48,.23),.31)
    area(brand+" light across the rear threshold",(dx,back+.69,3.4),(dx,back+1.05,.30),37,(1,.52,.27),1.1)
    px=x1-.235
    sweep("Bent gutter downpipe",[(px,back+.29,height-.21),(px,back+.147,height-.44),
          (px,back+.147,.40),(px,back+.264,.263)],[.038]*4,IRON,10)
    for z in (.62,2.27,4.16):
        box("Downpipe saddle",(px,back+.139,z),(.104,.054,.052),BRASS,.009)


def neighbor(x0,x1,height,depth,brand,sign_ink,sign_height=2.72,weathered=False):
    center=(x0+x1)/2
    w=x1-x0
    front=ALLEY_FRONT
    back=front+depth
    middle=(front+back)*.5
    box(brand+" masonry base",(center,middle,.244),(w,depth,.202),"Curb granite",.035)
    box(brand+" closed back",(center,back-.104,height/2+.08),(w,.208,height-.12),"Cedar / midnight wall",.024,grain=2)
    service_facade(x0,x1,back,height,brand,weathered)
    slats=round(depth/.19)
    for x in (x0+.095,x1-.095):
        outward=-1 if x<center else 1
        box(brand+" closed return",(x,middle,height*.5+.07),(.19,depth-.058,height-.14),"Cedar / black stain",.026,grain=2)
        sx=x+outward*.096
        for i in range(slats):
            y=front+.107+(depth-.214)*(i+.5)/slats
            box("Deep side wall cedar boards",(sx,y,height*.5),(.045,.164,height-.42),
                RNG.choice([FRAME,"Cedar / midnight wall","Cedar / black stain"]),.008,grain=2,
                batch=brand+" / return siding")
        for z in (.34,2.76,height-.18):
            box("Side wall horizontal joinery",(sx+outward*.037,middle,z),(.117,depth-.027,.112),FRAME,.012,grain=1)
        sliding_window(brand+" side sash",(sx+outward*.057,middle+.22,4.02),(min(1.23,depth*.54),1.02),
                       outward*math.pi/2,3,4,.23)
    for z in (.30,2.90,height-.21):
        box("Alley facade beam",(center,front,z),(w+.035,.235,.19),FRAME,.025,grain=0)
    margins=[(2.91,height-.23),(2.57,2.80),(.34,.70)]
    for i in range(int(w/.179)):
        x=x0+.12+i*.179
        for low,high in margins:
            for a,b in [(low,high)] if low<2.9 else [(low,3.48),(height-.712,high)]:
                if b-a>.01:
                    box("Dark weathered siding",(x,front,(a+b)/2),(.17,.13,b-a),
                        RNG.choice(["Cedar / black stain","Cedar / midnight wall","Cedar / smoke gray"]),.009,
                        batch=brand+" / cedar facade",grain=2)
    upper_top=height-.73
    upper_bottom=3.50
    upper_h=upper_top-upper_bottom
    upper_z=(upper_top+upper_bottom)*.5
    central_post=.38 if weathered else .57
    left_width=(w-.56-central_post)*(.49 if weathered else .57)
    right_width=w-.56-central_post-left_width
    for i,(left,width) in enumerate(((x0+.28,left_width),(x1-.28-right_width,right_width))):
        wx=left+width*.5
        sliding_window(brand+f" upper bay {i+1}",(wx,front+.072,upper_z),(width,upper_h),0,3,
                       max(4,round(width/.31)),.67 if weathered else .53)
        box("Projected upper window sill",(wx,front-.065,upper_bottom-.006),(width+.13,.25,.079),CEDAR,.014,grain=0)
        # Bowl and potted leaves silhouette against the glazing.
        dx=RNG.uniform(-.22,.23)*width
        x=wx+dx
        fr=front-.049
        lathe("Upper sill ceramic planter",(x,fr-.031,upper_bottom+.034),
              [(.067,0),(.086,.027),(.10,.153),(.09,.17)],"Ceramic indigo",13)
        for j in range(5):
            q=(j-2)*.074
            a=(x,fr-.038,upper_bottom+.15)
            b=(x+q,fr-.041,upper_bottom+.27+(.18 if j%2 else .09))
            rod("Silhouette of a poinsettia stem",a,b,.009,"Leaf / dark",5,batch=brand+" / sill plants")
            sphere("Sill plant leaf",b,(.052,.021,.095),"Leaf / dark" if j%2 else "Leaf / olive",11,6)
    for start,end in [(x0,x0+.265),(x0+.28+left_width+.021,x1-.28-right_width-.021),(x1-.265,x1)]:
        box("Fitted panel between shoji windows",((start+end)*.5,front,upper_z),(end-start,.143,upper_h+.027),CHAR,.011,grain=2)
    sliding_window(brand+" ground floor",(center,front+.037,1.52),(w-.64,1.53),0,4,max(6,round(w/.52)),.39)
    for x in (x0+.162,x0+.28+left_width+.5*central_post,x1-.162):
        box("Facade vertical frame",(x,front-.10,height/2),(.134,.14,height-.38),FRAME,.018,grain=2)
    neighbor_roof(x0,x1,front,back,height,brand)
    side_sign(brand,brand,(center,front-.241,sign_height),(w*.55,.44),ink=sign_ink,panel="Chalkboard")
    for x in (x0+.34,x1-.41):
        box("Second-floor wall lantern housing",(x,front-.197,3.22),(.154,.202,.333),FRAME,.03)
        box("Second-floor wall lantern window",(x,front-.306,3.223),(.099,.043,.219),"Washi / amber",.016)
        lamp(brand+" wall lantern spill",(x,front-.43,3.199),13,(1,.50,.22),.31)
    area(brand+" warm spill",(center,front-.47,4.27),(center,1.7,2.55),48,(1,.38,.18),w*.66,"RECTANGLE",.7)


def west_neighbor(y0,y1,height,depth,brand,ink,weathered):
    finish_batches()
    coll=bpy.data.collections["06 ALLEY"]
    original=set(coll.objects)
    neighbor(y0,y1,height,depth,brand,ink,2.72,weathered)
    x=(y0+y1)*.5
    if weathered:
        side_sign("Izakaya projecting side sign","居\n酒\n屋",(x-.48,2.685,2.19),(.43,1.26),-.14,
                  ink="Ivory ink",panel="Ceramic indigo")
    else:
        side_sign("Small plates wall plaque","小\n料\n理",(x-.98,2.82,1.86),(.42,1.19),
                  ink="Ink black",panel="Washi / lettering")
    finish_batches()
    bpy.context.view_layer.update()
    transform=Matrix.Translation(Vector((WEST_FRONT+ALLEY_FRONT,0,0))) @ Matrix.Rotation(math.pi/2,4,"Z")
    for item in set(coll.objects)-original:
        item["corner_wing"]="west"
        item.matrix_world=transform @ item.matrix_world


def service_cabinet():
    x,y,z=4.99,2.834,3.59
    box("HVAC housing wall bracket",(x,y+.12,z-.28),(.82,.25,.079),IRON,.014)
    box("Rain-aged HVAC cabinet",(x,y,z),(.87,.29,.65),"Brushed steel",.049)
    box("Recessed HVAC grille",(x-.15,y-.15,z),(.54,.018,.51),IRON,.044)
    torus("Stamped fan guard",(x-.15,y-.167,z),.222,.017,"Brushed steel",28,7,axis="Y")
    for k in range(11):
        dx=(k-5)*.035
        dz=math.sqrt(.204**2-dx**2)
        rod("HVAC fan grille",(x-.15+dx,y-.179,z-dz),(x-.15+dx,y-.179,z+dz),.006,"Brushed steel",6,batch="HVAC grill strokes")
    lathe("Fan hub",(x-.15,y-.179,z),[(.052,0),(.060,.021)],"Brushed steel",17,axis="Y")
    for i in range(5):
        box("Service vent slats",(x+.262,y-.153,z+.14-i*.047),(.099,.018,.014),IRON,.003,batch="HVAC side vents")
    sweep("Copper drain line",[(x+.30,y+.133,z-.325),(x+.32,y+.079,z-.42),(x+.42,y+.054,z-.46),
          (x+.52,y+.054,z-.57)],[.017]*4,BRASS,8)


def vending_hood():
    x=4.91
    for i in range(8):
        x0=x-.81+i*.205
        vertices=[(x0,1.702,2.566),(x0+.20,1.702,2.566),(x0+.20,2.977,2.833),(x0,2.977,2.833)]
        vertices.extend((a,b,c-.022) for a,b,c in vertices[:4])
        mesh("Taut canvas awning bay",vertices,[(0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)],
             "Wet awning edge" if i%2==0 else "Dried rain awning",batch="Karaoke shelter canvas")
        v=[(x0+.2*j/8,1.69,2.565-.091*math.sin(j*math.pi/8)) for j in range(9)]
        v.extend([(x0+.20,1.69,2.589),(x0,1.69,2.589)])
        mesh("Scalloped cloth eave",v,[tuple(range(11))],"Dried rain awning",batch="Karaoke awning valance")
    for q in (-1,1):
        rod("Wrought-iron awning stay",(x+q*.71,2.982,2.303),(x+q*.71,1.77,2.55),.019,IRON,8)


def utility_post():
    x,y=-4.35,.51
    lathe("Dark rain-stained utility pole",(x,y,.145),[(.104,0),(.095,.44),(.084,3.96),(.078,4.89),
          (.084,4.95),(.061,4.995)],FRAME,20)
    rod("Utility bar",(x-.21,y,4.826),(x+.20,y,4.826),.032,IRON,10)
    for u,z in ((x-.174,4.707),(x+.165,4.877)):
        lathe("Glazed insulator",(u,y,z),[(.04,0),(.056,.052),(.047,.069),(.058,.09),(.037,.123)],"Ceramic indigo",14)
        rod("Insulator mount",(u,y,min(z,4.826)),(u,y,max(z,4.826)),.024,IRON,8)
    lathe("Ribbed pole transformer",(x-.18,y-.083,3.66),[(.102,0),(.127,.033),(.126,.56),(.113,.619),(.102,.645)],
          "Brushed steel",20)
    for j in range(18):
        a=j*TAU/18
        p=(x-.18+.127*math.cos(a),y-.083+.127*math.sin(a))
        rod("Transformer cooling rib",(*p,3.70),(*p,4.20),.012,IRON,6,batch="Utility cooling vanes")
    for a,b,dip in [
        ((x+.165,y,5.00),(-1.31,3.06,5.59),.14),
        ((x+.165,y+.062,4.93),(-1.31,3.06,5.49),.15),
        ((x-.174,y,4.82),(-5.21,-2.84,4.53),.43),
        ((x-.174,y+.084,4.74),(-5.21,-2.84,4.42),.47)
    ]:
        path=[]
        va,vb=Vector(a),Vector(b)
        for j in range(21):
            t=j/20
            pt=va.lerp(vb,t)
            pt.z-=4*dip*t*(1-t)
            path.append(tuple(pt))
        sweep("Overhead sagging cable",path,[.013]*len(path),IRON,7,batch="Rain-darkened utility cables")


def alley_architecture():
    coll=zone("06 ALLEY", "巷弄与街道道具")
    west_neighbor(-3.72,-.83,4.94,WEST_DEPTHS[0],"小料理","Alley violet",False)
    west_neighbor(-.67,2.37,5.66,WEST_DEPTHS[1],"居酒屋","Alley cyan",True)
    west_objects=set(coll.objects)
    neighbor(-4.94,-.63,5.83,REAR_DEPTHS[0],"やきとり","Alley violet",2.79,True)
    neighbor(-.46,6.16,6.13,REAR_DEPTHS[1],"カラオケ","Alley cyan",2.97,False)
    finish_batches()
    for item in set(coll.objects)-west_objects:
        item["corner_wing"]="rear"
    box("Dark corner connector",(-5.104,3.356,2.03),(.215,.55,3.77),"Cedar / midnight wall",.023,grain=2)
    side_sign("Karaoke alley hanging sign","カ\nラ\nオ\nケ",(5.77,2.765,4.1),(.48,1.44),.30,
              ink="Alley violet",panel="Cedar / lacquered frame")
    service_cabinet()
    vending_hood()
    utility_post()
    box("Drainage pipe",(6.02,2.944,1.58),(.079,.102,2.79),IRON,.03)
    for z in (.45,1.99,2.94):
        torus("Pipe bracket",(6.02,2.944,z),.065,.014,BRASS,13,6)
    for x,y in [(4.47,-4.85),(5.33,-4.29),(6.04,-3.60)]:
        box("Alley railing post",(x,y,.58),(.15,.15,.85),CHAR,.025,grain=2)
        box("Railing cap",(x,y,1.02),(.19,.19,.065),BRASS,.012)
    for a,b in [((4.47,-4.85),(5.33,-4.29)),((5.33,-4.29),(6.04,-3.60))]:
        for z in (.45,.81):
            rod("Alley timber railing",(*a,z),(*b,z),.056,CHAR,4)
    record("corner_enclosure",west_inner_x=-5.192,rear_inner_y=2.84,west_y=[-3.72,2.37],rear_x=[-4.94,6.16],
           shop_west_x=-3.092,shop_north_y=2.17)
