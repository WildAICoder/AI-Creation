#!/usr/bin/env python3
"""Compute the finale 3x3 grid screen projection and search for camera params that
maximize grid fill while keeping all 4 corners (+ standing piece height) inside frame."""
import math, itertools

FOV = 26.0
ASPECT = 16.0 / 9.0
HALF = 36.0          # 3 tiles * 24 pitch / 2
TOP_Y = 0.40         # settled tile top
PIECE_H = 7.5        # tallest standing piece (windmill / tower)

def cam_basis(pos, tgt):
    fx, fy, fz = tgt[0]-pos[0], tgt[1]-pos[1], tgt[2]-pos[2]
    n = math.sqrt(fx*fx+fy*fy+fz*fz); fx, fy, fz = fx/n, fy/n, fz/n
    # right = cross(f, up=(0,1,0)) = (fy*0 - fz*1, fz*0 - fx*0, fx*1 - fy*0) = (-fz, 0, fx)
    rx, ry, rz = -fz, 0.0, fx
    n = math.sqrt(rx*rx+rz*rz); rx, rz = rx/n, rz/n
    # up = cross(r, f)
    ux = ry*fz - rz*fy
    uy = rz*fx - rx*fz
    uz = rx*fy - ry*fx
    return (fx, fy, fz), (rx, ry, rz), (ux, uy, uz)

def project(p, pos, tgt):
    f, r, u = cam_basis(pos, tgt)
    dx, dy, dz = p[0]-pos[0], p[1]-pos[1], p[2]-pos[2]
    xc = dx*r[0] + dy*r[1] + dz*r[2]
    yc = dx*u[0] + dy*u[1] + dz*u[2]
    zc = dx*f[0] + dy*f[1] + dz*f[2]
    if zc <= 1e-6:
        return None
    t = math.tan(math.radians(FOV)/2.0)
    return (xc/(zc*t*ASPECT), yc/(zc*t))

def polar(tgt, azim_deg, pitch_deg, dist):
    a = math.radians(azim_deg); p = math.radians(pitch_deg)
    horiz = dist*math.cos(p)
    return (tgt[0]+math.sin(a)*horiz, tgt[1]+dist*math.sin(p), tgt[2]+math.cos(a)*horiz)

def eval_cfg(azim, pitch, dist, dz, margin=0.94):
    tgt = (0.0, 1.0, dz)
    pos = polar(tgt, azim, pitch, dist)
    pts = []
    for sx in (-HALF, HALF):
        for sz in (-HALF, HALF):
            pts.append(project((sx, TOP_Y, sz), pos, tgt))
            pts.append(project((sx, TOP_Y+PIECE_H, sz), pos, tgt))
    if any(p is None for p in pts):
        return None
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    if max(abs(x) for x in xs) > margin or max(abs(y) for y in ys) > margin:
        return None
    # grid ground footprint only (4 corners at TOP_Y)
    g = [project((sx, TOP_Y, sz), pos, tgt) for sx in (-HALF, HALF) for sz in (-HALF, HALF)]
    gx = [p[0] for p in g]; gy = [p[1] for p in g]
    w = (max(gx)-min(gx))/2.0; h = (max(gy)-min(gy))/2.0
    return dict(w=w, h=h, area=w*h, xmax=max(abs(x) for x in xs), ymax=max(abs(y) for y in ys),
                cx=(max(gx)+min(gx))/2, cy=(max(gy)+min(gy))/2)

# Current delivered finale
cur = eval_cfg(24.0, 52.0, 168.0, 4.4, margin=1.5)
print("CURRENT (azim=24 pitch=52 dist=168 dz=4.4):")
print(f"  grid half-width NDC={cur['w']:.3f} ({cur['w']*100:.1f}% of half-frame)  half-height={cur['h']:.3f} ({cur['h']*100:.1f}%)")
print(f"  extreme |x|={cur['xmax']:.3f} |y|={cur['ymax']:.3f}   centre=({cur['cx']:+.3f},{cur['cy']:+.3f})")
print()

best = None
for azim in (0, 4, 6, 8, 10, 12):
    for pitch in (44, 46, 48, 50, 52):
        for dist in range(90, 175, 2):
            for dz in [x*0.5 for x in range(-10, 16)]:
                r = eval_cfg(azim, pitch, dist, dz)
                if r is None:
                    continue
                if best is None or r['area'] > best[0]['area']:
                    best = (r, azim, pitch, dist, dz)
r, azim, pitch, dist, dz = best
print("BEST FILL (all corners + piece tops inside 94% of frame):")
print(f"  azim={azim} pitch={pitch} dist={dist} dz={dz}")
print(f"  grid half-width NDC={r['w']:.3f} ({r['w']*100:.1f}%)  half-height={r['h']:.3f} ({r['h']*100:.1f}%)")
print(f"  extreme |x|={r['xmax']:.3f} |y|={r['ymax']:.3f}   centre=({r['cx']:+.3f},{r['cy']:+.3f})")
print()

# Show a few readable candidates near axis-aligned
print("Candidates (azim, pitch, dist, dz) -> grid w% / h% :")
for azim in (0, 6, 8, 10):
    for pitch in (46, 48, 50):
        for dist in range(100, 170, 6):
            for dz in [x*0.5 for x in range(-8, 14)]:
                rr = eval_cfg(azim, pitch, dist, dz)
                if rr and rr['area'] > 0.60:
                    print(f"  azim={azim:2d} pitch={pitch} dist={dist:3d} dz={dz:+5.1f} -> w={rr['w']*100:5.1f}% h={rr['h']*100:5.1f}% area={rr['area']:.3f} xmax={rr['xmax']:.3f} ymax={rr['ymax']:.3f}")
                    break
