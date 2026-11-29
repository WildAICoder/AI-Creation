"""Joinery, ramen serving ware and kitchen equipment."""
import math
from mathutils import Vector
from model import RNG, TAU, area, box, lamp, lathe, record, register, rod, sphere, sweep, torus, zone

WOOD = "Cedar / warm grain"
HONEY = "Cedar / honey"
DARK = "Cedar / umber"
STEEL = "Brushed steel"
IRON = "Blackened iron"
BRASS = "Antique brass"
TOP = 1.60
FLOOR = .4285
SEATS = [
    ("A",(-1.91,-2.455),math.pi,"Cloth / ivory","Cloth / umber","long"),
    ("B",(-.51,-2.455),math.pi,"Cloth / smoke blue","Cloth / shadow","cropped"),
    ("C",(.93,-2.455),math.pi,"Cloth / ochre","Cloth / shadow","bob"),
    ("D",(2.926,-.765),-math.pi/2,"Cloth / moss","Cloth / shadow","cropped"),
]


def worktop():
    # Front and return meet on a single butt line, each with its own plank run.
    for k in range(5):
        ya=-1.995+(k+.5)*.142
        box("Front counter oiled cedar plank",(-.166,ya,1.551),(5.336,.137,.098),
            [HONEY,WOOD,HONEY,"Cedar / end grain",HONEY][k],.012,batch="Bar front tabletop",grain=0)
    for k in range(5):
        xa=1.798+(k+.5)*.140
        box("East counter oiled cedar plank",(xa,-.139,1.551),(.135,2.274,.098),
            [HONEY,WOOD,HONEY,"Cedar / end grain",HONEY][k],.012,batch="Bar return tabletop",grain=1)
    box("Front leading edge",(-.166,-2.02,1.551),(5.338,.050,.101),HONEY,.020,grain=0)
    box("Front table sill",(-.162,-1.36,.488),(5.18,.465,.121),DARK,.023,grain=0)
    box("East table sill",(2.10,-.17,.488),(.412,2.14,.121),DARK,.022,grain=1)
    for k in range(30):
        x=-2.71+k*.175
        box("Bar face tongue and groove",(x,-1.553,.992),(.164,.082,.971),
            RNG.choice([DARK,WOOD,"Cedar / aged slat"]),.01,batch="Front countertop front slats",grain=2)
    for k in range(12):
        y=-1.187+k*.185
        box("Bar return face tongue and groove",(2.285,y,.992),(.089,.173,.971),
            RNG.choice([DARK,WOOD,"Cedar / aged slat"]),.01,batch="East countertop front slats",grain=2)
    for z in (.564,1.418):
        box("Front bar horizontal brace",(-.207,-1.601,z),(5.22,.047,.078),DARK,.014,grain=0)
        box("East bar horizontal brace",(2.33,-.16,z),(.049,2.19,.082),DARK,.014,grain=1)
    lower=register("front_cabinet",box("Front inner cabinet volume",(-.186,-1.386,1.004),(5.20,.241,.987),DARK,.017,grain=0))
    register("east_cabinet",box("Return inner cabinet volume",(2.10,-.13,1.004),(.269,2.22,.987),DARK,.017,grain=1))
    record("counter", front_edge=-2.045, front_cabinet_edge=-1.625, east_edge=2.498, east_cabinet_edge=2.355,
           front_top=TOP, east_top=TOP, underside=1.502)


def stool(key,x,y):
    z=.979
    seat=box("Stool "+key+" / red seat",(x,y,z),(.445,.399,.102),"Lacquer red",.047)
    register("stool_"+key,seat)
    for sx in (-1,1):
        for sy in (-1,1):
            a=(x+sx*.174,y+sy*.159,FLOOR)
            b=(x+sx*.141,y+sy*.124,.948)
            rod("Tapered stool legs",a,b,.029,WOOD,4)
    for sy in (-1,1):
        rod("Stool cross rung",(x-.165,y+sy*.149,.615),(x+.165,y+sy*.149,.615),.023,DARK,4)
    for sx in (-1,1):
        rod("Stool cross rung",(x+sx*.167,y-.147,.644),(x+sx*.167,y+.147,.644),.021,DARK,4)
    record("stool_"+key, center=[x,y], seat_top=1.030, floor=FLOOR)


def bowl(name,x,y,z, radius=.192, rim="Ceramic bone", toppings=True):
    profile=[(.40,0),(.44,.013),(.46,.022),(.63,.038),(.78,.052),(.94,.095),(1,.128),(.995,.142),
             (.921,.145),(.908,.129),(.84,.101),(.711,.059),(.51,.035),(.24,.033)]
    vscale=radius/.192
    spots=[(r*radius,h*vscale) for r,h in profile]
    obj=lathe(name,(x,y,z),spots,rim,32)
    if toppings:
        top=z+.121*vscale
        lathe(name+" / broth",(x,y,top-.006),[(radius*.872,0),(radius*.885,.006)],"Ramen broth",32)
        for k in range(4):
            a=k*1.46+.24
            line=[(x+vscale*(.05*math.cos(a)+.046*math.cos(i*.61)),
                   y+vscale*(.045*math.sin(a)+.026*math.sin(i*.61+.7*k)),top+.008+.003*math.sin(i*.6))
                  for i in range(12)]
            sweep("Wheat noodle garnish",line,[.0047*vscale]*12,"Noodle dough",6,batch="Wavy noodles in bowls")
        for i in range(2):
            px=x+vscale*(-.085+i*.046)
            py=y+vscale*(.057+i*.041)
            sphere("Sliced chashu",(px,py,top+.005),(.048*vscale,.035*vscale,.009),"Chashu",14,7,batch="Pork slices")
            sweep("Chashu marbling",[(px+.029*vscale*math.cos(k*.54),py+.018*vscale*math.sin(k*.54),top+.0145) for k in range(11)],
                  [.0026]*11,"Noodle dough",5,batch="Chashu marbling")
        sphere("Halved egg",(x+.067*vscale,y-.019*vscale,top+.014),(.046*vscale,.035*vscale,.017*vscale),
               "Egg white",14,8,batch="Egg whites")
        sphere("Yolk",(x+.074*vscale,y-.018*vscale,top+.028),(.021*vscale,.018*vscale,.007*vscale),
               "Egg yolk",13,7,batch="Egg yolks")
        zst=top+.032*vscale
        for k in range(2):
            box("Nori sheet",(x+(-.096+k*.046)*vscale,y-.067*vscale,zst),(.046*vscale,.008,.069*vscale),"Nori",.005,.12,
                batch="Nori garnish")
        for i in range(8):
            px=x+vscale*RNG.uniform(-.036,.082)
            py=y+vscale*RNG.uniform(.037,.066)
            torus("Cut scallion",(px,py,top+.014+.002*i),.007*vscale,.0021,"Scallion",8,5,batch="Scallion rings")
    return obj


def flask(x,y,z,scale=1,material="Soy glass"):
    height=.226*scale
    shape=[(.046,0),(.056,.018),(.051,.126),(.031,.168),(.022,.176),(.022,.216),(.017,.218),(.013,.213),(.013,.195)]
    lathe("Condiment flask",(x,y,z),[(r*scale,h*scale) for r,h in shape],material,16)
    lathe("Tin flask cap",(x,y,z+height-.035),[(.025*scale,0),(.029*scale,.005),(.027*scale,.026)],STEEL,12)
    box("Condiment paper band",(x,y-.048*scale,z+.084*scale),(.053*scale,.012,.057*scale),"Ceramic bone",.006)


def cup(x,y,z,color="Ceramic bone", scale=1):
    profile=[(.055,0),(.063,.013),(.067,.087),(.063,.096),(.059,.091),(.054,.019),(.03,.017)]
    lathe("Hand-thrown tea cup",(x,y,z),[(r*scale,h*scale) for r,h in profile],color,18,batch="Hand-thrown cups")


def sticks(x,y,z):
    lathe("Chopstick crock",(x,y,z),[(.076,0),(.086,.015),(.086,.176),(.078,.181),(.073,.172),(.069,.027),(.03,.025)],
          "Ceramic red",22)
    for i in range(12):
        a=i*2.39
        r=.014+.0051*i
        b=(x+r*math.cos(a),y+r*math.sin(a),z+.032)
        e=(x+r*1.17*math.cos(a),y+r*1.17*math.sin(a),z+.282+RNG.uniform(-.017,.022))
        rod("Cedar chopstick",b,e,.0048,"Cedar / end grain",6,batch="Bar chopstick bundles")


def soup_pot():
    x,y,z=-1.12,-.59,1.384
    box("Low charcoal cooker", (x,y,1.278), (1.2,.96,.212), IRON,.045)
    for xx in (-.328,.33):
        lathe("Cooker knob",(x+xx,y-.461,1.284),[(.05,0),(.056,.014),(.048,.045)],BRASS,14,axis="Y")
    lathe("Stock pot shell",(x,y,z),[(.376,0),(.413,.034),(.433,.072),(.437,.429),(.45,.457),(.449,.472),
        (.421,.474),(.407,.451),(.396,.088),(.298,.057)],STEEL,56)
    torus("Rolled stockpot rim",(x,y,z+.467),.436,.015,STEEL,n=56)
    lathe("Simmering stock",(x,y,z+.394),[(.399,-.007),(.402,.011)],"Stock",48)
    for q in (-1,1):
        path=[(x+q*(.416+.153*math.sin(i*math.pi/12)),y+.162*math.cos(i*math.pi/12),z+.307) for i in range(13)]
        sweep("Stock pot grip",path,[.019]*13,STEEL,10)
    for i in range(22):
        a=i*2.399
        r=.074+.014*i
        p=(x+r*math.cos(a),y+r*math.sin(a),z+.407)
        rr=RNG.uniform(.009,.022)
        torus("Simmer bubbles",p,rr,.0029,"Noodle dough",10,5,batch="Stock surface bubbles")
    rod("Stock ladle shaft",(-.90,-.84,1.82),(-.68,-1.02,2.14),.015,STEEL,10)
    record("stockpot", center=[x,y], outside_radius=.465, lip_z=1.858, broth_z=1.789)


def shelf():
    for z in (1.074,1.735,2.32,2.83):
        box("Cedar rear kitchen shelf",(-.26,1.57,z),(4.98,.53,.085),WOOD,.018,grain=0)
        for x in (-2.46,-.74,1.34,2.18):
            box("Shelf bracket",(x,1.761,z-.105),(.121,.154,.191),DARK,.014,grain=2)
    for lv,z in enumerate((1.118,1.779,2.364,2.874)):
        for i in range(10):
            x=-2.40+i*.462+.077*(lv%2)
            y=1.51+RNG.uniform(-.07,.09)
            if (i+lv*2)%5 in (0,1):
                flask(x,y,z,RNG.uniform(.71,1.19),RNG.choice(["Soy glass","Ceramic red","Pale glass"]))
            elif (i+lv)%3 in (0,1):
                for j in range(2+int((i+lv)%2==0)):
                    bowl("Stacked porcelain",(x),(y),z+j*.041,.134,RNG.choice(["Ceramic bone","Ceramic celadon","Ceramic indigo"]),False)
            else:
                cup(x,y,z,"Ceramic bone",1.22)
    for x in (-2.45,-1.04,1.43,2.03):
        box("Back shelf base doors",(x,1.59,.726),(.440,.39,.57),DARK,.021,grain=2)
        box("Door pull",(x+.12,1.383,.835),(.038,.03,.113),BRASS,.013)
    x,y=1.46,.754
    box("Chef's mise-en-place cabinet",(x,y,.897),(.524,.983,.935),DARK,.021,grain=1)
    box("Chef's cutting block",(x,y,1.397),(.554,1.08,.073),HONEY,.018,grain=1)
    for dy in (-.19,.08,.36):
        bowl("Portioned ingredients",x,y+dy,1.436,.098,"Ceramic celadon",True)
    for x,z in [(-2.74,2.56),(-2.74,2.27),(-2.65,2.39)]:
        rod("Rail-hung utensil",(x,1.274,z+.27),(x,1.274,z-.16),.014,STEEL,10)
        sphere("Utensil spoon",(x,1.267,z-.195),(.063,.019,.077),STEEL,14,8)
    rod("Kitchen utensil rail",(-2.84,1.287,2.8),(-2.26,1.287,2.8),.022,BRASS)


def kitchen():
    zone("04 KITCHEN", "吧台与厨房")
    worktop()
    shelf()
    soup_pot()
    for i,(key,(x,y),angle,*_) in enumerate(SEATS):
        stool(key,x,y)
        bx,by=(x,-1.781) if i<3 else (2.231,y)
        register("bowl_"+key,bowl("Ramen bowl "+key,bx,by,TOP,.190,["Ceramic red","Ceramic indigo","Ceramic bone","Ceramic celadon"][i]))
        record("bowl_"+key,center=[bx,by], radius=.190,z=TOP)
        if i<3:
            cup(bx+.304,-1.705,TOP,"Ceramic celadon")
            flask(bx-.327,-1.549,TOP,.8)
        else:
            cup(2.197,by+.28,TOP,"Ceramic red")
            flask(1.976,by-.267,TOP,.8)
    for p in [(-1.18,-1.548),(.226,-1.548),(1.65,-1.573),(2.078,.287)]:
        sticks(*p,TOP)
    bowl("Counter pickup dish",.39,-1.364,TOP,.142,"Ceramic celadon")
    bowl("East pickup dish",2.152,.677,TOP,.156,"Ceramic bone")
    lamp("Kitchen range illumination",(-1.13,-.60,3.05),91,(1,.55,.26),.43)
    area("Amber light under front eave",(-.55,-2.34,3.75),(-.55,-2.87,.90),152,(1,.45,.20),5.0,"RECTANGLE",.43)
    area("East eave amber wash",(3.30,-.4,3.70),(2.57,-.64,.83),127,(1,.50,.25),3.1,"RECTANGLE",.62)
    area("Kitchen bounce under header",(.3,-.52,3.17),(.3,-.55,1.38),67,(1,.62,.35),3.2,"RECTANGLE",.86)
    area("Warm reflection beyond the bar",(-.82,-2.25,2.07),(.20,-4.02,.14),70,(1,.32,.10),1.77,"RECTANGLE",.16)
