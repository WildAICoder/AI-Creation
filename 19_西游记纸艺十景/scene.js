// scene.js — 45-second One-Take 3D Papercraft Journey to the West Ten-World Scroll Animation
//
// PAPER SPEC SUMMARY:
//   SUBJECT : 10 classic post-assembly Journey to the West worlds unfolding in a 2x5 scroll grid on a warm cream paper desk
//   PARTY   : Sun Wukong + Tang Sanzang riding White Dragon Horse (4-leg quadruped gait) + Zhu Bajie + Sha Wujing
//   LAYOUT  : 2x5 S-path (Row 0 left->right: Wuzhuang, White Bone, Pingding, Chechi, Tongtian;
//             Row 1 right->left: Women's Kingdom, Flaming Mts, Silken Web, Tianzhu, Lingshan)
//   MOTION  : 45.0s @ 60fps; flat paper opening -> rapid pop-up -> constant-speed march -> flat slide-out tiles
//             with strictly inward-folded zero-overhang parts -> early fast pop-up -> Lingshan finale & 2x5 pull-out
//   AUDIO   : Pure wooden ancient Chinese pentatonic music box ONLY (ZERO paper foley!)
//   OUTPUT  : 1920x1080 60fps MP4, zero clipping (cardClips === 0)
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { polarCameraPos, checkContinuity } from 'papercraft/lib/paper-motion.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness } from './harness.js';
import { C } from './palette.js';
import { TILE_COORDS, createSPath, buildWarmPaperDesk, createTile } from './tiles.js';
import { WORLD_BUILDERS } from './worlds.js';
import { createParty } from './party.js';
import { renderMusicBoxOffline } from './musicbox.js';
import { createTitleHud } from './titlehud.js';

const DURATION = 45.0;
const T_OPEN_POP = 0.30;     // Tile 0 & party hold flat cleanly (0..0.30s), then crisp pop-up wave!
const T_DEPART = 1.30;       // Party begins marching at constant speed
const T_ARRIVE = 40.15;      // Party arrives at Lingshan sacred lotus plaza
const T_PULL_START = 38.60;  // Ultra-silky 5.1s finale boom-out framing full 2x5 scroll!
const T_PULL_END = 43.70;    // Complete 2x5 scroll diorama locked cleanly in frame (hold 43.70..45.0s)

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const smootherstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k;

// ---- 1. Harness Setup (unified warm paper lighting, tilt-shift lens, roam=true, autoOpen=false) ----
const H = createHarness({
  ground: C.desk,
  stock: C.stock,
  autoOpen: false,
  roam: true,
  crossTurn: 38,
  heroHeight: 3.4,
  bounds: { x0: -100, x1: 100, z0: -60, z1: 60 },
  view: { fov: 26, pitch: 38, dist: 34, target: [TILE_COORDS[0].x, 1.8, TILE_COORDS[0].z] },
  light: {
    key: '#ffe0b8',
    keyIntensity: 3.05,
    keyDir: [-0.72, 0.96, 0.56],
    fill: '#f5e1c8',
    fillIntensity: 0.88,
    fillDir: [0.42, 0.56, 1.0],
    sky: '#fff2dc',
    ground: '#b8a080',
    skyIntensity: 0.45,
    leak: C.shadowLeak,
    shadowExtent: 42,
    distance: 140,
    mapSize: 2048,
    softness: 0.24,
    maxPenumbra: 1.25,
  },
  lens: {
    focusBand: 0.38,
    ramp: 0.34,
    maxBlur: 12,
    nearGain: 1.45,
    depthWeight: 0.78,
    ao: 1.05,
    aoRadius: 1.45,
    aoBias: 0.08,
    aoTint: C.aoTint,
    edgeLine: 0.26,
    edgeLineColor: '#bfa486',
    exposure: 0.84,
    tint: [1.025, 0.99, 0.975],
    saturation: 0.97,
    contrast: 1.15,
    greenDesat: 0.16, // preserve jade/celadon water & banana-leaf palm fan!
    shadowTint: '#3d230e',
    shadowLift: 0.032,
    haze: C.haze,
    hazeStart: 62,
    hazeEnd: 165,
    hazeAmount: 0.22,
    vignette: 0.025,
    vignetteColor: '#3a2210',
    grain: 0.009,
    sharpen: 0.32,
  },
});

// ---- 2. Warm Cream Archival Paper Desk & Exact Arc-Length S-Path ----
buildWarmPaperDesk(H);
const sPath = createSPath();

// ---- 3. Constant-Speed Travel Profile (with gentle 0.48s start/stop ramps, strictly inside (0, total)!) ----
const RAMP_IN = 0.48;
const RAMP_OUT = 0.60;
const TRAVEL_DUR = T_ARRIVE - T_DEPART; // 38.85 s
const EFFECTIVE_DUR = TRAVEL_DUR - 0.5 * RAMP_IN - 0.5 * RAMP_OUT; // 38.31 s
const TRAVEL_DIST = sPath.S_END - sPath.S_START; // ~194.48 units
const CRUISE_SPEED = TRAVEL_DIST / EFFECTIVE_DUR; // ~5.08 units/sec (constant steady march!)

function partyMotionAt(t) {
  if (t <= T_DEPART) return { s: sPath.S_START, speed: 0 };
  if (t >= T_ARRIVE) return { s: sPath.S_END, speed: 0 };
  const u = t - T_DEPART;
  if (u < RAMP_IN) {
    // Smooth cosine acceleration: v(u) = V * 0.5*(1 - cos(pi*u/R))
    const k = u / RAMP_IN;
    const speed = CRUISE_SPEED * 0.5 * (1 - Math.cos(Math.PI * k));
    const s = sPath.S_START + CRUISE_SPEED * 0.5 * (u - (RAMP_IN / Math.PI) * Math.sin(Math.PI * k));
    return { s, speed };
  }
  const sAfterIn = sPath.S_START + CRUISE_SPEED * 0.5 * RAMP_IN;
  const flatDur = TRAVEL_DUR - RAMP_IN - RAMP_OUT;
  if (u <= RAMP_IN + flatDur) {
    return { s: sAfterIn + CRUISE_SPEED * (u - RAMP_IN), speed: CRUISE_SPEED };
  }
  const sBeforeOut = sAfterIn + CRUISE_SPEED * flatDur;
  const w = u - (RAMP_IN + flatDur); // 0..RAMP_OUT
  const k = w / RAMP_OUT;
  const speed = CRUISE_SPEED * 0.5 * (1 + Math.cos(Math.PI * k));
  const s = sBeforeOut + CRUISE_SPEED * 0.5 * (w + (RAMP_OUT / Math.PI) * Math.sin(Math.PI * k));
  return { s: Math.min(sPath.S_END, s), speed };
}

/** Invert partyMotionAt(t) to find the exact time t when s reaches targetS. */
function timeForS(targetS) {
  let lo = T_DEPART, hi = T_ARRIVE;
  for (let i = 0; i < 28; i++) {
    const mid = (lo + hi) * 0.5;
    if (partyMotionAt(mid).s < targetS) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}

// ---- 4. Build All 10 Sliding Square Cardstock Worlds (Early Fast Slide-Out & Rapid Pop-Up!) ----
const tiles = [];
const SLIDE_DUR = 0.76;
const SLIDE_LEAD_SEC = 2.45; // Tile k slides out 2.45s BEFORE lead character enters it -> rises well ahead!
const tileTimeline = [];
for (let i = 0; i < 10; i++) {
  const leadEntryS = Math.max(0, sPath.tileEntryS[i] - 2.75);
  const entryT = i === 0 ? 0 : timeForS(leadEntryS);
  const slideStart = i === 0 ? 0 : Math.max(1.35, entryT - SLIDE_LEAD_SEC);
  const popupStart = i === 0 ? T_OPEN_POP : slideStart + SLIDE_DUR - 0.04;
  tileTimeline.push({ i, name: TILE_COORDS[i].name, entryT: +entryT.toFixed(2), slideStart: +slideStart.toFixed(2), popupStart: +popupStart.toFixed(2) });

  let tileRef = null;
  const proxy = {
    get tc() { return tileRef.tc; },
    add: (...a) => tileRef.add(...a),
    cardOpts: (...a) => tileRef.cardOpts(...a),
    stamp: (...a) => tileRef.stamp(...a),
    addMover: (...a) => tileRef.addMover(...a),
  };
  const world = WORLD_BUILDERS[i](H, proxy, sPath);
  tileRef = createTile(H, i, world.paintGround, { slideStart, slideDur: SLIDE_DUR, popupStart });
  world.populate();
  tiles.push(tileRef);
}

// ---- 5. Build the 4-Member Journey to the West Traveling Party (verified ZERO card clips!) ----
const party = createParty(H, sPath);
const partyClips = party.checkClips();
if (partyClips.length) {
  console.warn('PARTY CLIP CHECK FAILED:', partyClips);
} else {
  console.log('party: ZERO card clips across all 4 characters standing & striding!');
}

// ---- 6. Subtle Warm-Paper Living Accents & Sharp WebGL Calligraphy Chapter Title Scroll ----
const titleHud = createTitleHud();
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.4, seed: 88, wind: [0.85, 0.25], box: { w: 28, d: 24, h: 6.5 } });

/** Current active Journey to the West scene index (0..9) based on lead pilgrim position along S-path. */
function activeSceneIndex(s) {
  let idx = 0;
  for (let i = 1; i < 10; i++) {
    if (s + 1.5 >= sPath.tileEntryS[i]) idx = i;
  }
  return idx;
}
life.motes({ count: 34, colors: ['#f6df9e', '#faf2dc', '#ecc47a'], size: [0.032, 0.055], speed: [0.15, 0.35], height: [0.5, 2.4], rise: 0.05 });
life.flock({ size: 4, every: 18, cross: 12, height: 2.9, span: 44, wing: 0.28, flap: 5.5, colors: ['#faf2e2', '#f2e4c8'] });

// ---- 7. Silky One-Take Front-Three-Quarter Tracking Camera + Finale 2x5 Pull-Out ----
function evalCamera(t) {
  const { s } = partyMotionAt(t);
  const p = sPath.sample(s);

  // Opening gently cranes from a centered view on flat Tile 0 into the lively side-front tracking angle
  const openU = smootherstep(0.0, 2.2, t);

  // Smooth front-three-quarter azimuth along the S-path:
  //   Row 0 (Eastbound, s <= 74): +0.46 rad (ahead-right-south -> sees faces + emerging next tile!)
  //   Turn (s 74..118, Tongtian River -> Women's Kingdom): smoothly sweeps +0.46 -> 0 -> -0.46 rad!
  //   Row 1 (Westbound, s >= 118): -0.46 rad (ahead-left-south -> sees faces + emerging next tile + Row 0 bokeh behind!)
  const turnU = smootherstep(79.5, 123.5, s);
  const trackAzim = lerp(0.46, -0.46, turnU);
  const azim0 = lerp(0.14, trackAzim, openU);

  // Lookahead shifts target cleanly ahead of party along travel tangent so emerging tiles pop right in front!
  const lookAhead = lerp(0.8, 3.8, openU) * (1 - smootherstep(37.5, 40.5, t));
  const trackTgtX = p.x + p.tx * lookAhead;
  const trackTgtZ = p.z + p.tz * lookAhead - 0.7;
  const trackTgtY = 1.95;

  const trackPitch = lerp(47.0, 36.5, openU);
  const trackDist = lerp(33.5, 34.5, openU);

  // Finale smooth pull-out framing the complete 2x5 ten-scene scroll centered at (0, 0)!
  const pullU = smootherstep(T_PULL_START, T_PULL_END, t);
  const finaleDist = 152.0; // crisp generous 2x5 scroll framing with symmetrical warm paper desk margins!
  const finalePitch = 53.0; // elevated tabletop showcase angle so all 10 worlds read clearly

  const tgt = [
    lerp(trackTgtX, 0.0, pullU),
    lerp(trackTgtY, 1.2, pullU),
    lerp(trackTgtZ, 0.4, pullU),
  ];
  const azim = lerp(azim0, 0.0, pullU);
  const pitchDeg = lerp(trackPitch, finalePitch, pullU);
  const dist = lerp(trackDist, finaleDist, pullU);

  const pos = polarCameraPos({ target: tgt, azim, pitchDeg, dist, time: t, drift: 0.08 * (1 - pullU) });
  return { tgt, pos, yaw: azim, dist, pitchDeg, pullU };
}

// Verify zero teleports / jumps across all 2,700 frames at 60 fps!
const camCheck = checkContinuity(evalCamera, { duration: DURATION, fps: 60, maxPosStep: 1.0 });
if (!camCheck.ok) {
  console.warn('CAMERA CONTINUITY ISSUES:', camCheck.issues);
} else {
  console.log('camera: 2700 frames @ 60fps verified continuous (zero jumps)!');
}

const _focusVec = new THREE.Vector3();
let lastExtent = -1;

H.setCameraController((t, dt, ctx) => {
  titleHud.attach(H.renderer, ctx.post);
  const c = evalCamera(t);
  ctx.target.set(c.tgt[0], c.tgt[1], c.tgt[2]);
  ctx.camera.position.set(c.pos[0], c.pos[1], c.pos[2]);
  ctx.camera.lookAt(ctx.target);

  // Dynamically expand shadow frustum smoothly during finale pull-out so ALL 10 worlds keep crisp soft shadows!
  const wantExtent = Math.round(lerp(36, 72, c.pullU) * 2) / 2;
  if (Math.abs(wantExtent - lastExtent) > 0.25) {
    lastExtent = wantExtent;
    const sc = ctx.lights.key.shadow.camera;
    sc.left = -wantExtent; sc.right = wantExtent; sc.top = wantExtent; sc.bottom = -wantExtent;
    sc.updateProjectionMatrix();
  }
  ctx.fitShadow(ctx.lights, ctx.target);

  // Keep tilt-shift macro lens crisp on party during travel, then open focus cleanly for the 2x5 finale hold!
  const { s } = partyMotionAt(t);
  const p = sPath.sample(s);
  _focusVec.set(lerp(p.x, 0, c.pullU), lerp(1.9, 1.2, c.pullU), lerp(p.z, 0, c.pullU));
  ctx.setFocus(_focusVec.x, _focusVec.y, _focusVec.z);

  ctx.post.o.maxBlur = lerp(11.5, 4.0, c.pullU);
  ctx.post.o.focusBand = lerp(0.40, 0.72, c.pullU);
  ctx.post.o.hazeStart = lerp(58, 220, c.pullU);
  ctx.post.o.hazeEnd = lerp(160, 380, c.pullU);
  ctx.post.o.hazeAmount = lerp(0.20, 0.04, c.pullU);
  ctx.post.apply();
});

// ---- 8. Deterministic Step & Restart Wiring ----
let partyPopped = false;
const _partyPos = new THREE.Vector3();

H.onRestart(() => {
  partyPopped = false;
  lastExtent = -1;
  for (const tile of tiles) tile.reset();
  party.reset();
  titleHud.reset();
  life.reset(new THREE.Vector3(TILE_COORDS[0].x, 0, TILE_COORDS[0].z));
});

H.onStep((t, dt) => {
  if (!partyPopped && t >= T_OPEN_POP) {
    partyPopped = true;
    party.popUp(0.0);
  }
  const { s, speed } = partyMotionAt(t);
  const sceneIdx = activeSceneIndex(s);
  const arrived = t >= T_ARRIVE - 0.12;
  party.update(t, dt, s, speed, sceneIdx, arrived);
  const p = sPath.sample(s);
  _partyPos.set(p.x, p.y, p.z);
  for (const tile of tiles) tile.update(t, dt, _partyPos);
  life.update(dt, _partyPos);
  titleHud.update(t, t >= 41.8 ? 10 : sceneIdx);
});

// ---- 9. Pure Wooden Pentatonic Music Box Renderer (ZERO paper foley!) ----
H.setMusicRenderer((sec, sr, from) => renderMusicBoxOffline(sec, sr, from));

// ---- 10. Start & Expose Diagnostic Metadata ----
H.start();
if (window.__papercraft) {
  window.__papercraft.partyClips = () => party.checkClips();
  window.__papercraft.tileTimeline = tileTimeline;
  window.__papercraft.camCheck = camCheck;
}
