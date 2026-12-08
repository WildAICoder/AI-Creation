// js/path.js
// Exact 3x3 center-out spiral geometry, C1 arc-length parameterized cycling path,
// constant-speed timeline, early flat-slide tile schedule, and silky side-front camera.
import { smootherstep, polarCameraPos, checkContinuity } from 'papercraft/lib/paper-motion.js';

export const DURATION = 40.0;
export const TILE_PITCH = 24.0;          // center-to-center tile spacing
export const TILE_SIZE = 23.92;          // hairline 0.08 craft seam between adjacent tiles
export const TILE_TOP_SETTLED = 0.40;    // settled tile top face above warm paper desk (y=0)
export const TILE_TOP_SLIDE = 0.04;      // sliding tile top face (0.33+ cavity under parent lid -> ZERO poke-through!)
export const CORNER_R = 6.5;             // smooth 90-deg corner turning radius

// 9 miniature worlds in exact spiral expansion order from center (0, 0):
// (+X East, -Z North, -X West, +Z South)
//   [4: Aurora]   <- [3: Desert]  <- [2: Firefly]
//        |                                ^
//        v                                |
//   [5: Lanterns]    [0: Compass] -> [1: Sakura]
//        |
//        v
//   [6: Reef]     -> [7: Bamboo]  -> [8: Starlight]
export const TILES = [
  { id: 'compass',   name: '罗盘',       gx:  0, gz:  0, fromIdx: -1, dir: [ 0,  0], entry: null,   exit: 'E' },
  { id: 'sakura',    name: '樱花',       gx:  1, gz:  0, fromIdx:  0, dir: [ 1,  0], entry: 'W',    exit: 'N' },
  { id: 'firefly',   name: '萤火虫夜林', gx:  1, gz: -1, fromIdx:  1, dir: [ 0, -1], entry: 'S',    exit: 'W' },
  { id: 'desert',    name: '风车沙漠',   gx:  0, gz: -1, fromIdx:  2, dir: [-1,  0], entry: 'E',    exit: 'W' },
  { id: 'aurora',    name: '极光晶石',   gx: -1, gz: -1, fromIdx:  3, dir: [-1,  0], entry: 'E',    exit: 'S' },
  { id: 'lanterns',  name: '天灯',       gx: -1, gz:  0, fromIdx:  4, dir: [ 0,  1], entry: 'N',    exit: 'S' },
  { id: 'reef',      name: '珊瑚海底',   gx: -1, gz:  1, fromIdx:  5, dir: [ 0,  1], entry: 'N',    exit: 'E' },
  { id: 'bamboo',    name: '翠竹热气球', gx:  0, gz:  1, fromIdx:  6, dir: [ 1,  0], entry: 'W',    exit: 'E' },
  { id: 'starlight', name: '星光齿轮',   gx:  1, gz:  1, fromIdx:  7, dir: [ 1,  0], entry: 'W',    exit: null },
].map((t, index) => ({
  ...t,
  index,
  cx: t.gx * TILE_PITCH,
  cz: t.gz * TILE_PITCH,
}));

// ---- C1 line-and-arc path with exact arc-length parameterization -----------------------------------------
// Heading convention: yaw = atan2(dx, dz), so +Z is 0, +X (East) is +PI/2, -Z (North) is +PI, -X (West) is +3PI/2, +Z (South) is +2PI.
// Heading monotonically increases from +PI/2 to +5PI/2 (+360 deg counter-clockwise spiral!).
const S = TILE_PITCH;
const R = CORNER_R;
const ARC_LEN = (Math.PI / 2) * R;

// Helper to build exact segments:
// Type 'line': [x0, z0] -> [x1, z1], constant yaw
// Type 'arc': center [cx, cz], radius R, startAngle a0 -> a0 - PI/2 (turning left/CCW on XZ where +X right, -Z up)
// Let's verify XZ parametric circle:
//   x(a) = cx + R * cos(a)
//   z(a) = cz + R * sin(a)
//   dx/da = -R * sin(a), dz/da = R * cos(a).
//   At a = PI/2 (south of center): pos = (cx, cz + R), going East (+1, 0) as a DECREASES!
//   Let's check: with da < 0, dx = +R*sin(a)*|da| > 0 (+X East!), dz = -R*cos(a)*|da|.
//   As a goes PI/2 -> 0: moves from (cx, cz+R) East->North to (cx+R, cz) with tangent (0, -1) North!
//   As a goes 0 -> -PI/2: moves from (cx+R, cz) North->West to (cx, cz-R) with tangent (-1, 0) West!
//   As a goes -PI/2 -> -PI: moves from (cx, cz-R) West->South to (cx-R, cz) with tangent (0, +1) South!
//   As a goes -PI -> -3PI/2: moves from (cx-R, cz) South->East to (cx, cz+R) with tangent (+1, 0) East!
const RAW_SEGS = [
  // 0: East from Tile 0 (-3.5, 0) into Tile 1 up to (S - R, 0)
  { kind: 'line', x0: -3.5, z0: 0, x1: S - R, z1: 0, yaw: Math.PI * 0.5 },
  // 1: Corner 1 in Tile 1 (East -> North): center (S - R, -R), a: PI/2 -> 0
  { kind: 'arc', cx: S - R, cz: -R, r: R, a0: Math.PI * 0.5, a1: 0, yaw0: Math.PI * 0.5, yaw1: Math.PI },
  // 2: North from Tile 1 (S, -R) into Tile 2 up to (S, -S + R)
  { kind: 'line', x0: S, z0: -R, x1: S, z1: -S + R, yaw: Math.PI },
  // 3: Corner 2 in Tile 2 (North -> West): center (S - R, -S + R), a: 0 -> -PI/2
  { kind: 'arc', cx: S - R, cz: -S + R, r: R, a0: 0, a1: -Math.PI * 0.5, yaw0: Math.PI, yaw1: Math.PI * 1.5 },
  // 4: West from Tile 2 across Tile 3 into Tile 4: (S - R, -S) -> (-S + R, -S)
  { kind: 'line', x0: S - R, z0: -S, x1: -S + R, z1: -S, yaw: Math.PI * 1.5 },
  // 5: Corner 3 in Tile 4 (West -> South): center (-S + R, -S + R), a: -PI/2 -> -PI
  { kind: 'arc', cx: -S + R, cz: -S + R, r: R, a0: -Math.PI * 0.5, a1: -Math.PI, yaw0: Math.PI * 1.5, yaw1: Math.PI * 2.0 },
  // 6: South from Tile 4 across Tile 5 into Tile 6: (-S, -S + R) -> (-S, S - R)
  { kind: 'line', x0: -S, z0: -S + R, x1: -S, z1: S - R, yaw: Math.PI * 2.0 },
  // 7: Corner 4 in Tile 6 (South -> East): center (-S + R, S - R), a: -PI -> -3PI/2
  { kind: 'arc', cx: -S + R, cz: S - R, r: R, a0: -Math.PI, a1: -Math.PI * 1.5, yaw0: Math.PI * 2.0, yaw1: Math.PI * 2.5 },
  // 8: East from Tile 6 across Tile 7 into Tile 8 finish plaza: (-S + R, S) -> (S + 2.5, S)
  { kind: 'line', x0: -S + R, z0: S, x1: S + 2.5, z1: S, yaw: Math.PI * 2.5 },
];

let accS = 0;
export const PATH_SEGS = RAW_SEGS.map((seg) => {
  const len = seg.kind === 'line' ? Math.hypot(seg.x1 - seg.x0, seg.z1 - seg.z0) : ARC_LEN;
  const out = { ...seg, s0: accS, s1: accS + len, len };
  accS += len;
  return out;
});
export const TOTAL_PATH_LEN = accS; // ~186.84 units

/** Evaluate exact position, tangent, continuous yaw (unwrapped), and curvature at arc-length s in [0, TOTAL_PATH_LEN]. */
export function getPathState(sRaw) {
  const s = Math.max(0, Math.min(TOTAL_PATH_LEN, sRaw));
  let seg = PATH_SEGS[PATH_SEGS.length - 1];
  for (let i = 0; i < PATH_SEGS.length; i++) {
    if (s <= PATH_SEGS[i].s1 + 1e-9) { seg = PATH_SEGS[i]; break; }
  }
  const u = seg.len > 1e-9 ? Math.max(0, Math.min(1, (s - seg.s0) / seg.len)) : 0;
  if (seg.kind === 'line') {
    const x = seg.x0 + (seg.x1 - seg.x0) * u;
    const z = seg.z0 + (seg.z1 - seg.z0) * u;
    const tx = (seg.x1 - seg.x0) / seg.len;
    const tz = (seg.z1 - seg.z0) / seg.len;
    return { x, z, tx, tz, yaw: seg.yaw, curv: 0, s };
  }
  const a = seg.a0 + (seg.a1 - seg.a0) * u;
  const x = seg.cx + Math.cos(a) * seg.r;
  const z = seg.cz + Math.sin(a) * seg.r;
  // Since a decreases (da/ds = -1/r), dx/ds = sin(a), dz/ds = -cos(a)
  const tx = Math.sin(a);
  const tz = -Math.cos(a);
  const yaw = seg.yaw0 + (seg.yaw1 - seg.yaw0) * u;
  return { x, z, tx, tz, yaw, curv: 1 / seg.r, s };
}

/** Distance from any world point (x, z) to the cycling lane (sampled finely for placement keepout & ground printing). */
export const PATH_SAMPLES = [];
for (let s = 0; s <= TOTAL_PATH_LEN; s += 0.4) {
  const p = getPathState(s);
  PATH_SAMPLES.push([p.x, p.z, p.tx, p.tz, s]);
}
export function distToPath(x, z) {
  let best = Infinity;
  for (let i = 0; i < PATH_SAMPLES.length; i++) {
    const d = Math.hypot(x - PATH_SAMPLES[i][0], z - PATH_SAMPLES[i][1]);
    if (d < best) best = d;
  }
  return best;
}

/** Smoothly averaged heading over a wide Gaussian window along arc length (C-infinity smooth camera rotation!). */
export function smoothHeadingAt(s) {
  const sigma = 8.5;
  let num = 0, den = 0;
  for (let k = -16; k <= 16; k++) {
    const ds = k * 1.4;
    const w = Math.exp(-0.5 * (ds / sigma) ** 2);
    // Extrapolate constant heading cleanly beyond endpoints so start & end stay dead steady
    const ss = s + ds;
    const yaw = ss < 0 ? Math.PI * 0.5 : ss > TOTAL_PATH_LEN ? Math.PI * 2.5 : getPathState(ss).yaw;
    num += w * yaw;
    den += w;
  }
  return num / den;
}

// ---- Exact Constant-Speed Pelican Motion Schedule (40.0 s) -----------------------------------------------
// t = 0.00 .. 1.85 s : Tile 0 flat -> brisk pop-up of scenery + cycling pelican!
// t = 1.85 .. 2.35 s : Smooth 0.50 s acceleration from 0 to constant cruise speed V
// t = 2.35 .. 36.85 s: Strictly constant speed V = 5.331 units/s ("鹈鹕匀速")!
// t = 36.85 .. 37.45 s: Smooth 0.60 s coast to gentle stop in Starlight Plaza (during wide 3x3 pull-back!)
// t = 37.45 .. 40.00 s: Pelican proud at Starlight Plaza; camera finishes pull-back at 38.4s & holds 3x3 to 40.0s!
export const T_DEPART = 1.85;
export const T_RAMP_IN = 0.50;
export const T_CRUISE_END = 36.85;
export const T_RAMP_OUT = 0.60;
const EFF_TIME = 0.5 * T_RAMP_IN + (T_CRUISE_END - (T_DEPART + T_RAMP_IN)) + 0.5 * T_RAMP_OUT;
export const CRUISE_SPEED = TOTAL_PATH_LEN / EFF_TIME; // ~5.331 units/s

export function pelicanMotionAt(t) {
  const t1 = T_DEPART;
  const t2 = T_DEPART + T_RAMP_IN;
  const t3 = T_CRUISE_END;
  const t4 = T_CRUISE_END + T_RAMP_OUT;
  if (t <= t1) return { s: 0, speed: 0 };
  if (t < t2) {
    const u = (t - t1) / T_RAMP_IN;
    // Quintic velocity ramp? Use cosine half-wave: v(u) = V * 0.5 * (1 - cos(pi*u)), integral = V * T * 0.5 * (u - sin(pi*u)/pi)
    const speed = CRUISE_SPEED * 0.5 * (1 - Math.cos(Math.PI * u));
    const s = CRUISE_SPEED * T_RAMP_IN * 0.5 * (u - Math.sin(Math.PI * u) / Math.PI);
    return { s, speed };
  }
  const sRampIn = CRUISE_SPEED * T_RAMP_IN * 0.5;
  if (t <= t3) {
    return { s: sRampIn + CRUISE_SPEED * (t - t2), speed: CRUISE_SPEED };
  }
  const sCruiseEnd = sRampIn + CRUISE_SPEED * (t3 - t2);
  if (t < t4) {
    const u = (t - t3) / T_RAMP_OUT;
    const speed = CRUISE_SPEED * 0.5 * (1 + Math.cos(Math.PI * u));
    const s = sCruiseEnd + CRUISE_SPEED * T_RAMP_OUT * 0.5 * (u + Math.sin(Math.PI * u) / Math.PI);
    return { s: Math.min(TOTAL_PATH_LEN, s), speed };
  }
  return { s: TOTAL_PATH_LEN, speed: 0 };
}

/** Inverse lookup: exact time t when pelican reaches arc length sTarget. */
export function timeAtArcLength(sTarget) {
  let lo = T_DEPART, hi = T_CRUISE_END + T_RAMP_OUT;
  for (let i = 0; i < 32; i++) {
    const mid = (lo + hi) * 0.5;
    if (pelicanMotionAt(mid).s < sTarget) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}

// Compute exact seam-entry arc lengths & times for Tiles 1..8
const SEAM_ARCS = [
  0,
  15.5,                                              // Tile 1 (x = +12)
  PATH_SEGS[1].s1 + 5.5,                             // Tile 2 (z = -12)
  PATH_SEGS[3].s1 + 5.5,                             // Tile 3 (x = +12)
  PATH_SEGS[3].s1 + 5.5 + 24.0,                      // Tile 4 (x = -12)
  PATH_SEGS[5].s1 + 5.5,                             // Tile 5 (z = -12)
  PATH_SEGS[5].s1 + 5.5 + 24.0,                      // Tile 6 (z = +12)
  PATH_SEGS[7].s1 + 5.5,                             // Tile 7 (x = -12)
  PATH_SEGS[7].s1 + 5.5 + 24.0,                      // Tile 8 (x = +12)
];

export const SLIDE_DUR = 1.05;       // swift, silky flat slide out from under tile k-1
export const LIFT_DUR = 0.24;        // smooth flush rise (0.055 -> 0.26) after clearing tile k-1
export const EARLY_LEAD = 2.25;      // start sliding 2.25 s BEFORE pelican enters tile k ("提前快速弹立")

export const TILE_SCHEDULE = TILES.map((tile, k) => {
  if (k === 0) {
    return {
      enterS: 0,
      enterTime: 0,
      slideStart: -10,
      slideEnd: -10,
      liftStart: -10,
      liftEnd: -10,
    };
  }
  const enterS = SEAM_ARCS[k];
  const enterTime = timeAtArcLength(enterS);
  const slideStart = enterTime - EARLY_LEAD;
  const slideEnd = slideStart + SLIDE_DUR;
  const liftStart = slideEnd;
  const liftEnd = liftStart + LIFT_DUR;
  return { enterS, enterTime, slideStart, slideEnd, liftStart, liftEnd };
});

/** Exact world position (x, yTop, z), slide progress u in [0, 1], lift progress l in [0, 1], and visibility for tile k at time t. */
export function tileStateAt(k, t) {
  const tile = TILES[k];
  if (k === 0) {
    return { visible: true, u: 1, lift: 1, x: tile.cx, z: tile.cz, yTop: TILE_TOP_SETTLED };
  }
  const sch = TILE_SCHEDULE[k];
  const prev = TILES[tile.fromIdx];
  if (t < sch.slideStart) {
    return { visible: false, u: 0, lift: 0, x: prev.cx, z: prev.cz, yTop: TILE_TOP_SLIDE };
  }
  const u = smootherstep(sch.slideStart, sch.slideEnd, t);
  const lift = smootherstep(sch.liftStart, sch.liftEnd, t);
  const x = prev.cx + (tile.cx - prev.cx) * u;
  const z = prev.cz + (tile.cz - prev.cz) * u;
  const yTop = TILE_TOP_SLIDE + (TILE_TOP_SETTLED - TILE_TOP_SLIDE) * lift;
  return { visible: true, u, lift, x, z, yTop };
}

/**
 * Exact time when a piece on Tile k (with local flat-folded bounding extent along slide dir `minAlongDir`)
 * has 100% cleared Tile k-1's edge so it can pop upright immediately with ZERO clipping!
 */
export function pieceClearTime(k, minAlongDir, extraStagger = 0) {
  if (k === 0) {
    // Center tile opens rapidly right at start (0.25 .. 1.05 s)
    return 0.25 + extraStagger;
  }
  const sch = TILE_SCHEDULE[k];
  // Piece clears parent tile when (minAlongDir + u * TILE_PITCH) > TILE_SIZE / 2 + 0.35
  const reqU = Math.max(0.18, Math.min(1.0, (TILE_SIZE * 0.5 + 0.35 - minAlongDir) / TILE_PITCH));
  // Invert smootherstep(slideStart, slideEnd, t) = reqU via binary search
  let lo = sch.slideStart, hi = sch.slideEnd;
  for (let i = 0; i < 20; i++) {
    const mid = (lo + hi) * 0.5;
    if (smootherstep(sch.slideStart, sch.slideEnd, mid) < reqU) lo = mid; else hi = mid;
  }
  return hi + 0.03 + extraStagger;
}

// ---- Silky Side-Front Tracking Camera + Grand 3x3 Pull-Back Finale ---------------------------------------
const DEG = Math.PI / 180;
export const T_PULLBACK_START = 33.6;
export const T_PULLBACK_END = 37.9;

export function camEval(t) {
  const { s } = pelicanMotionAt(t);
  const p = getPathState(s);
  const hSmooth = smoothHeadingAt(s);

  // Opening breath: start nicely centered on Tile 0 (t=0..2.4), blend smoothly to leading side-front tracking
  const departBlend = smootherstep(1.3, 3.0, t);
  // Grand finale pull-back (t=33.6..37.9 -> hold 37.9..40.0 = 2.1 s freeze on the complete 3x3!)
  const pullU = smootherstep(T_PULLBACK_START, T_PULLBACK_END, t);

  // Tracking target: slightly ahead of the pelican so the pelican rides comfortably left-back of center
  // while the newly emerging & popping world unfolds right in front of it!
  const leadDist = 3.2 * departBlend;
  const trackTgtX = (p.x + p.tx * leadDist) * departBlend + 0.0 * (1 - departBlend);
  const trackTgtZ = (p.z + p.tz * leadDist) * departBlend + 0.0 * (1 - departBlend);
  const trackTgtY = 1.65;

  // Side-front camera azimuth: hSmooth - 56 deg (34 deg ahead of broadside, clear side-front 3/4 view!)
  // At start (East, +90 deg): azim = +34 deg.
  // At end (East, +450 deg): azim = +394 deg (= +34 deg mod 360!).
  // Finale overview target azimuth: +360 deg (= 0 deg mod 360) so the 3x3 grid sits AXIS-ALIGNED in frame and
  // reads as a true square nine-grid (a diagonal azimuth turned it into a diamond and wasted the 16:9 frame!).
  const openAzim = 34 * DEG;
  const trackAzim = hSmooth - 56 * DEG;
  const baseAzim = openAzim + (trackAzim - openAzim) * departBlend;
  const finalAzim = 2 * Math.PI; // seamless 34-deg gentle ease from +394 deg -> +360 deg during the pull-back!

  const azim = baseAzim + (finalAzim - baseAzim) * pullU;

  // Distance & pitch:
  // Opening (t=0): dist 33, pitch 42 deg (full Tile 0 cleanly framed on warm cream paper desk!)
  // Tracking: dist 37.5, pitch 40 deg (intimate side-front macro tracking: pelican ~21% frame height, emerging tile fills right-ahead!)
  // Finale 3x3 hold: dist 122, pitch 42 deg, tgt (0, 1.0, +4.5): axis-aligned 3x3 fills ~88.6% x 84.9% of the frame with
  // ALL 4 grid corners AND the tallest standing piece tops safely inside the frame (the old 168/52/24deg setup clipped
  // the far-corner piece tops at the top edge and left the grid as a small diamond).
  const trackDist = 33.0 + 4.5 * departBlend;
  const trackPitch = 42.0 - 2.0 * departBlend;

  const dist = trackDist + (122.0 - trackDist) * pullU;
  const pitchDeg = trackPitch + (42.0 - trackPitch) * pullU;

  const tgt = [
    trackTgtX * (1 - pullU) + 0.0 * pullU,
    trackTgtY * (1 - pullU) + 1.0 * pullU,
    trackTgtZ * (1 - pullU) + 4.5 * pullU,
  ];

  // Subtle tripod breathing drift (zeroed softly during finale freeze hold)
  const drift = 0.08 * (1 - pullU);
  const pos = polarCameraPos({ target: tgt, azim, pitchDeg, dist, time: t, drift });

  // Focus point: track pelican chest during cruise, shift smoothly to grid center during pull-back
  const focus = [
    p.x * (1 - pullU) + 0.0 * pullU,
    1.8 * (1 - pullU) + 1.5 * pullU,
    p.z * (1 - pullU) + 0.0 * pullU,
  ];

  return { pos, tgt, focus, azim, yaw: azim, pitchDeg, dist, pullU };
}

export function verifyCameraContinuity() {
  return checkContinuity(camEval, {
    duration: DURATION,
    fps: 60,
    maxPosStep: 1.5,
    maxDistStep: 1.2,
    maxAngleStep: 0.15,
    maxPitchStep: 1.5,
  });
}
