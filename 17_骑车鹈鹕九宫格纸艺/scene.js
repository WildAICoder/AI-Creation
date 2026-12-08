// scene.js
// Master orchestrator for the 40-second continuous one-take 3D papercraft visual-magic animation:
// Warm cream paper desk -> flat center square -> cycling pelican (real dual-foot IK pedaling)
// & scenery pop up and ride at constant speed through a 4-direction 3x3 spiral of 9 dense
// miniature paper worlds -> smooth side-front tracking -> majestic 3x3 finale pull-back & hold.
// Pure wooden music box audio (strictly zero paper foley).
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { FlapSpring, smootherstep } from 'papercraft/lib/paper-motion.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness } from './harness.js';
import {
  DURATION, TILES, TILE_TOP_SETTLED, TILE_SCHEDULE,
  getPathState, pelicanMotionAt, camEval, verifyCameraContinuity,
} from './js/path.js';
import { createCyclingPelican } from './js/pelican.js';
import { buildAllWorlds } from './js/worlds-build.js';
import { renderWoodenMusicBoxOffline } from './js/musicbox.js';

// ---- 1. Harness Setup: Unified Warm Cream Paper Tabletop Aesthetic ---------------------------------------
const DESK_COLOR = '#efe5d2';
const H = createHarness({
  autoOpen: false,
  roam: true,
  crossTurn: 40,
  ground: DESK_COLOR,
  stock: '#f6efe2',
  heroHeight: 3.7,
  bounds: { x0: -120, x1: 120, z0: -120, z1: 120 },
  view: { pitch: 42, dist: 33, fov: 26, target: [0, 1.5, 0] },
  light: {
    key: '#ffe2ba',
    keyIntensity: 3.05,
    keyDir: [-0.72, 1.0, 0.58],
    fill: '#f4dfc6',
    fillIntensity: 0.85,
    fillDir: [0.45, 0.55, 1.0],
    sky: '#fff2dc',
    ground: '#bea37c',
    skyIntensity: 0.44,
    leak: '#a46632',
    shadowExtent: 64,
    distance: 140,
    mapSize: 4096,
    softness: 0.24,
    maxPenumbra: 1.2,
  },
  lens: {
    focusBand: 0.34,
    ramp: 0.34,
    maxBlur: 12,
    nearGain: 1.45,
    farGain: 0.95,
    depthWeight: 0.82,
    exposure: 0.84,
    tint: [1.025, 0.988, 0.978],
    saturation: 0.96,
    contrast: 1.15,
    greenDesat: 0.16, // preserve crisp muted bamboo & aurora jade without turning khaki!
    ao: 1.15,
    aoRadius: 1.5,
    aoBias: 0.08,
    aoTint: '#5e3616',
    shadowTint: '#3e230e',
    shadowLift: 0.03,
    haze: '#e8dbc2',
    hazeStart: 48,
    hazeEnd: 150,
    hazeAmount: 0.16,
    vignette: 0.025,
    vignetteColor: '#3a2210',
    grain: 0.009,
    chroma: 0.42,
    sharpen: 0.32,
  },
});

// ---- 2. Warm Off-White Paper Desk Surface (runs seamlessly past every frame edge!) -----------------------
H.printGround(({ g, W, H: GH, ppu, rnd, washes }) => {
  washes(['#ece0ca', '#f3ead8', '#e7d9bf', '#f0e6d2'], {
    scales: [[45, 220, 560, 0.26], [140, 70, 190, 0.16], [350, 18, 48, 0.09]],
  });
  // Very subtle handmade cotton paper flecks across the warm desk
  for (let i = 0; i < 650; i++) {
    const x = rnd() * W, y = rnd() * GH, rad = (0.04 + rnd() * 0.06) * ppu;
    g.fillStyle = rnd() < 0.55 ? 'rgba(130,98,62,0.12)' : 'rgba(255,250,238,0.28)';
    g.beginPath(); g.ellipse(x, y, rad * 1.4, rad, rnd() * 3, 0, Math.PI * 2); g.fill();
  }
}, { ppu: 10, seed: 303 });

// ---- 3. Build All 9 Modular Pop-Up Worlds + Cycling Pelican Hero -----------------------------------------
const worlds = buildAllWorlds(H);
const pelican = createCyclingPelican(H.paper);
H.scene.add(pelican.root);

// Pelican opening pop-up FlapSpring (starts flat at t = 0 on Tile 0, pops upright crisply at t = 0.36 s!)
const pelicanFoldSpring = new FlapSpring({ p: 0, size: 0.34, jitter: 0.1 });
let pelicanFoldTriggered = false;
const T_PELICAN_POP = 0.36;

// ---- 4. Subtle World-Specific Paper Life (drifting petals, glowing fireflies, bubbles, starlight motes) --
// Each emitter is localized to its own world tile and fades in only AFTER that tile pops up!
const lifeEmitters = [];
function makeTileLife(tileIdx, setupFn) {
  const tile = TILES[tileIdx];
  const life = createLife({
    scene: H.scene,
    camera: H.camera,
    heroHeight: 3.6,
    seed: 500 + tileIdx * 37,
    wind: [0.85, 0.35],
    box: { w: 6.0, d: 6.0, h: 2.3 },
  });
  setupFn(life);
  life.group.visible = false;
  lifeEmitters.push({ tileIdx, center: new THREE.Vector3(tile.cx, TILE_TOP_SETTLED, tile.cz), life });
}

// Sakura drifting petals (Tile 1)
makeTileLife(1, (life) => {
  life.fallers({ count: 36, cut: 'petal', colors: ['#e89eb0', '#f6e8df', '#d97a92'], size: [0.16, 0.25], fall: [0.42, 0.72], sway: 0.45, ground: 0.3 });
});
// Warm glowing fireflies over Firefly Woods (Tile 2)
makeTileLife(2, (life) => {
  life.flyers({ count: 24, colors: ['#ffdf7a', '#f6c858', '#ffe99e'], size: 0.13, roam: 2.6, height: [0.35, 1.85], glow: 1.45, day: 1, night: 1 });
});
// Golden desert dust motes (Tile 3)
makeTileLife(3, (life) => {
  life.motes({ count: 24, colors: ['#f2dca4', '#e5c176'], cut: 'disc', size: [0.05, 0.08], speed: [0.25, 0.55], height: [0.3, 1.8] });
});
// Shimmering aurora crystal motes (Tile 4)
makeTileLife(4, (life) => {
  life.motes({ count: 26, colors: ['#8fd4c4', '#f2cf7e', '#d9b2d0'], cut: 'flake', size: [0.07, 0.11], speed: [0.18, 0.42], height: [0.4, 2.2], rise: 0.14, glow: 1.25 });
});
// Rising warm lantern embers (Tile 5)
makeTileLife(5, (life) => {
  life.motes({ count: 28, colors: ['#ffdb78', '#f2a648', '#ffe8a8'], cut: 'disc', size: [0.055, 0.09], speed: [0.15, 0.35], height: [0.3, 2.4], rise: 0.32, glow: 1.40 });
});
// Rising cream coral-reef bubbles (Tile 6)
makeTileLife(6, (life) => {
  life.motes({ count: 28, colors: ['#f6efe0', '#bfe0dc'], cut: 'disc', size: [0.06, 0.11], speed: [0.12, 0.28], height: [0.25, 2.2], rise: 0.36 });
});
// Drifting bamboo leaves (Tile 7)
makeTileLife(7, (life) => {
  life.fallers({ count: 26, cut: 'leaf', colors: ['#86a15e', '#a5b874', '#d9be6e'], size: [0.18, 0.26], fall: [0.45, 0.78], sway: 0.5, ground: 0.3 });
});
// Starlight clockwork sparkles (Tile 8)
makeTileLife(8, (life) => {
  life.motes({ count: 32, colors: ['#ffe28a', '#f6ecd2', '#e8b952'], cut: 'flake', size: [0.075, 0.12], speed: [0.14, 0.32], height: [0.4, 2.3], rise: 0.10, glow: 1.38 });
});

// ---- 5. Deterministic Simulation Step & Reset ------------------------------------------------------------
let smoothBank = 0;

function updatePelican(time, dt) {
  if (!pelicanFoldTriggered && time >= T_PELICAN_POP) {
    pelicanFoldTriggered = true;
    pelicanFoldSpring.set(1);
  }
  const fp = pelicanFoldSpring.step(dt);
  pelican.setFold(fp);

  const { s, speed } = pelicanMotionAt(time);
  const st = getPathState(s);

  // Sit strictly on settled tile top surface (y = TILE_TOP_SETTLED = 0.26)
  pelican.root.position.set(st.x, TILE_TOP_SETTLED, st.z);
  pelican.root.rotation.y = st.yaw;

  // Gentle realistic bicycle lean into left turns (~3.2 deg max, damped smoothly)
  const targetBank = st.curv > 0 ? Math.min(0.065, st.curv * speed * 0.085) : 0;
  smoothBank += (targetBank - smoothBank) * (1 - Math.exp(-Math.max(0, dt) * 8));
  pelican.bikeRig.rotation.z = smoothBank;

  pelican.setPedalState(s, time, speed);
}

H.onStep((time, dt) => {
  worlds.update(time, dt);
  updatePelican(time, dt);

  for (let i = 0; i < lifeEmitters.length; i++) {
    const em = lifeEmitters[i];
    const sch = TILE_SCHEDULE[em.tileIdx];
    const show = time >= sch.slideEnd + 0.15;
    em.life.group.visible = show;
    if (show) em.life.update(dt, em.center);
  }
});

H.onRestart(() => {
  worlds.reset();
  pelicanFoldTriggered = false;
  pelicanFoldSpring.reset(0);
  smoothBank = 0;
  pelican.setFold(0);
  updatePelican(0, 0);
  for (const em of lifeEmitters) {
    em.life.reset(em.center);
    em.life.group.visible = false;
  }
});

// ---- 6. Silky Side-Front Tracking Camera + Grand 3x3 Pull-Back Finale Controller -------------------------
const _fillOff = new THREE.Vector3();
H.setCameraController((time, dt, ctx) => {
  const c = camEval(time);
  ctx.target.set(c.tgt[0], c.tgt[1], c.tgt[2]);
  ctx.camera.position.set(c.pos[0], c.pos[1], c.pos[2]);
  ctx.camera.lookAt(ctx.target);
  ctx.setFocus(c.focus[0], c.focus[1], c.focus[2]);

  // Dynamically tune tilt-shift macro band & far haze smoothly during finale 3x3 pull-back!
  const pu = c.pullU;
  ctx.post.o.focusBand = 0.34 + 0.24 * pu;
  ctx.post.o.ramp = 0.34 + 0.14 * pu;
  ctx.post.o.maxBlur = 12.0 - 4.0 * pu;
  ctx.post.o.hazeStart = 48 + 110 * pu;
  ctx.post.o.hazeEnd = 150 + 210 * pu;
  ctx.post.o.hazeAmount = 0.16 - 0.10 * pu;
  ctx.post.apply();

  // Keep shadow frustum smoothly centered on focus (snapped to texels via fitShadow -> zero shadow shimmer!)
  // During finale pull-back, center shadows on (0, 0, 0) covering all 9 tiles!
  ctx.shadowAt.set(c.tgt[0], 0, c.tgt[2]);
  ctx.fitShadow(ctx.lights, ctx.shadowAt);

  // Gently orbit the soft frontal fill light with the camera so upright cards stay luminous on all 4 spiral legs,
  // while the warm main key light stays FIXED in world space for rock-steady, believable tabletop shadows!
  if (ctx.lights.fill) {
    const camDirX = Math.sin(c.azim + 0.32), camDirZ = Math.cos(c.azim + 0.32);
    _fillOff.set(camDirX * 0.88, 0.58, camDirZ * 0.88).normalize().multiplyScalar(140);
    ctx.lights.fill.position.copy(ctx.lights.fill.target.position).add(_fillOff);
  }
});

// ---- 7. Pure Wooden Music Box Score (ZERO paper foley!) --------------------------------------------------
H.setMusicRenderer((seconds, sampleRate, from) => renderWoodenMusicBoxOffline(seconds, sampleRate, from));

// ---- 8. Start & Attach Automated QA Diagnostics ----------------------------------------------------------
H.start();

// Expose automated zero-clipping & continuity diagnostics for render.py QA gate
const flatCheck = worlds.verifyFlatBounds();
const pelicanClips = pelican.verifyZeroClips();
const camCheck = verifyCameraContinuity();

if (!flatCheck.ok) console.warn('QA FLAT BOUNDS ISSUES:', flatCheck.issues);
if (pelicanClips.length) console.warn('QA PELICAN CLIPS:', pelicanClips);
if (!camCheck.ok) console.warn('QA CAMERA CONTINUITY ISSUES:', camCheck.issues);

window.__papercraft.qa = {
  duration: DURATION,
  flatCheck,
  pelicanClips,
  camCheck,
  totalPieces: worlds.allPieces.length,
  // Helper for close-up inspection of the cycling pelican & pedaling mechanics at any film time!
  // Hide every world piece while inspecting so no foreground card can block the pedaling legs.
  inspectPelican(t, azimDeg = -52, dist = 9.0, pitchDeg = 30) {
    window.__papercraft.restart();
    window.__papercraft.step(t, 60);
    const { s } = pelicanMotionAt(t);
    const st = getPathState(s);
    const a = st.yaw + (azimDeg * Math.PI) / 180;
    const p = (pitchDeg * Math.PI) / 180;
    const tx = st.x, ty = TILE_TOP_SETTLED + 1.65, tz = st.z;
    for (const w of worlds.tiles) w.board.group.visible = false;
    for (const pc of worlds.allPieces) { pc.hinge.group.visible = false; pc.node.visible = false; }
    H.camera.position.set(tx + Math.sin(a) * Math.cos(p) * dist, ty + Math.sin(p) * dist, tz + Math.cos(a) * Math.cos(p) * dist);
    H.target.set(tx, ty, tz);
    H.camera.lookAt(H.target);
    H.camera.updateMatrixWorld();
    window.__papercraft.post.focus.set(tx, ty, tz);
    window.__papercraft.post.o.focusBand = 0.75;
    window.__papercraft.post.o.maxBlur = 3;
    window.__papercraft.post.apply();
    window.__papercraft.post.render(t);
  },
};
