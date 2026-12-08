#!/usr/bin/env python3
"""Refine finale 3x3 framing: prefer axis-aligned nine-grid reading, maximize fill,
keep all 4 grid corners + tallest standing piece tops inside the frame."""
import math

FOV = 26.0
ASPECT = 16.0 / 9.0
HALF = 36.0
TOP_Y = 0.40

def cam_basis(pos, tgt):
    fx, fy, fz = tgt[0]-pos[0], tgt[1]-pos[1], tgt[2]-pos[2]
    n = math.sqrt(fx*fx+fy*fy+fz*fz); fx, fy, fz = fx/n, fy/n, fz/n
    rx, ry, rz = -fz, 0.0, fx
    n = math.sqrt(rx*rx+rz*rz); rx, rz = rx/n, rz/n
    return (fx, fy, fz), (rx, ry, rz), (ry*fz-rz*fy, rz*fx-rx*fz, rx*fy-ry*fx)

def project(p, pos, tgt):
    f, r, u = cam_basis(pos, tgt)
    dx, dy, dz = p[0]-pos[0], p[1]-pos[1], p[2]-pos[2]
    xc = dx*r[0]+dy*r[1]+dz*r[2]; yc = dx*u[0]+dy*u[1]+dz*u[2]; zc = dx*f[0]+dy*f[1]+dz*f[2]
    if zc <= 1e-6: return None
    t = math.tan(math.radians(FOV)/2.0)
    return (xc/(zc*t*ASPECT), yc/(zc*t))

def polar(tgt, azim_deg, pitch_deg, dist):
    a = math.radians(azim_deg); p = math.radians(pitch_deg)
    h = dist*math.cos(p)
    return (tgt[0]+math.sin(a)*h, tgt[1]+dist*math.sin(p), tgt[2]+math.cos(a)*h)

def eval_cfg(azim, pitch, dist, dz, piece_h, margin):
    tgt = (0.0, 1.0, dz)
    pos = polar(tgt, azim, pitch, dist)
    pts = []
    for sx in (-HALF, HALF):
        for sz in (-HALF, HALF):
            pts.append(project((sx, TOP_Y, sz), pos, tgt))
            pts.append(project((sx, TOP_Y+piece_h, sz), pos, tgt))
    if any(p is None for p in pts): return None
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    if max(abs(x) for x in xs) > margin or max(abs(y) for y in ys) > margin: return None
    g = [project((sx, TOP_Y, sz), pos, tgt) for sx in (-HALF, HALF) for sz in (-HALF, HALF)]
    gx = [p[0] for p in g]; gy = [p[1] for p in g]
    w = (max(gx)-min(gx))/2.0; h = (max(gy)-min(gy))/2.0
    return dict(w=w, h=h, area=w*h, xmax=max(abs(x) for x in xs), ymax=max(abs(y) for y in ys),
                cx=(max(gx)+min(gx))/2, cy=(max(gy)+min(gy))/2)

for piece_h in (6.5, 7.5, 8.5):
    print(f"=== tallest standing piece height = {piece_h} ===")
    rows = []
    for azim in (0, 3, 5, 7, 9, 12):
        best = None
        for pitch in range(40, 56):
            for dist in range(95, 180):
                for dz10 in range(-20, 30):
                    dz = dz10*0.25
                    r = eval_cfg(azim, pitch, dist, dz, piece_h, 0.95)
                    if r and (best is None or r['area'] > best[0]['area']):
                        best = (r, pitch, dist, dz)
        if best:
            r, pitch, dist, dz = best
            rows.append((azim, pitch, dist, dz, r))
    rows.sort(key=lambda x: -x[4]['area'])
    for azim, pitch, dist, dz, r in rows:
        print(f"  azim={azim:2d} pitch={pitch} dist={dist:3d} dz={dz:+6.2f} -> w={r['w']*100:5.1f}% h={r['h']*100:5.1f}% "
              f"area={r['area']:.3f} |x|max={r['xmax']:.3f} |y|max={r['ymax']:.3f} c=({r['cx']:+.3f},{r['cy']:+.3f})")
    print()
