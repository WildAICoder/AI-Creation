// tiles.js — 2x5 S-path sliding square cardstock tile system + warm cream desk + zero-overhang inward fold engine
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { paperMaterial, makeCard, crossCard, hinge, FlapSpring } from 'papercraft/lib/paperkit-3d.js';
import { C } from './palette.js';

export const TILE_SIZE = 22.0;
export const TILE_GAP = 0.16;
export const STRIDE = TILE_SIZE + TILE_GAP; // 22.16
export const TILE_THICK = 0.22;             // thick archival mat-board tile; top surface at y = 0.22 when settled
export const SLIDE_TOP = 0.045;             // emerging tile sits strictly under settled tile's top (0.22) during slide

// 2x5 S-path tile centers:
// Row 0 (far, z = -STRIDE/2): left -> right  (Tiles 0..4)
// Row 1 (near, z = +STRIDE/2): right -> left (Tiles 5..9)
export const TILE_COORDS = [
  { col: 0, row: 0, x: -2 * STRIDE, z: -STRIDE / 2, slideDir: [0, 0],  name: '五庄观人参果树' },
  { col: 1, row: 0, x: -1 * STRIDE, z: -STRIDE / 2, slideDir: [1, 0],  name: '白骨岭枯岩峭壁' },
  { col: 2, row: 0, x:  0 * STRIDE, z: -STRIDE / 2, slideDir: [1, 0],  name: '平顶山紫金葫芦' },
  { col: 3, row: 0, x:  1 * STRIDE, z: -STRIDE / 2, slideDir: [1, 0],  name: '车迟国祈雨高台' },
  { col: 4, row: 0, x:  2 * STRIDE, z: -STRIDE / 2, slideDir: [1, 0],  name: '通天河老鼋渡水' },
  { col: 4, row: 1, x:  2 * STRIDE, z:  STRIDE / 2, slideDir: [0, 1],  name: '女儿国画桥宫阙' },
  { col: 3, row: 1, x:  1 * STRIDE, z:  STRIDE / 2, slideDir: [-1, 0], name: '火焰山芭蕉扇' },
  { col: 2, row: 1, x:  0 * STRIDE, z:  STRIDE / 2, slideDir: [-1, 0], name: '盘丝洞镂空蛛网' },
  { col: 1, row: 1, x: -1 * STRIDE, z:  STRIDE / 2, slideDir: [-1, 0], name: '天竺国彩楼明月' },
  { col: 0, row: 1, x: -2 * STRIDE, z:  STRIDE / 2, slideDir: [-1, 0], name: '灵山大雷音寺' },
];

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/**
 * Exact arc-length parameterized smooth S-curve through all 10 tiles.
 * - Straight East (+X) along z = -STRIDE/2 across Tiles 0..4
 * - Smooth R=5.2 quarter-circle turn inside Tile 4 into South (+Z) along x = +2*STRIDE
 * - Straight South across Tile 4/5 seam
 * - Smooth R=5.2 quarter-circle turn inside Tile 5 into West (-X) along z = +STRIDE/2
 * - Straight West across Tiles 5..9 halting in front of Lingshan Thunderclap Temple
 */
export function createSPath() {
  const Z0 = -STRIDE / 2;
  const Z1 = +STRIDE / 2;
  const XR = 2 * STRIDE;
  const R = 5.2;
  const X_START = -2 * STRIDE - 5.90;  // -50.22 (gives full 4-member party unclipped spacing on Tile 0 from t=0!)
  const X_TURN = XR - R;               // 39.12
  const Z_T0 = Z0 + R;                 // -5.88
  const Z_T1 = Z1 - R;                 // +5.88
  const X_END = -2 * STRIDE - 2.30;    // -46.62 (gives full 4-member party unclipped spacing facing Lingshan Sutra!)

  const L0 = X_TURN - X_START;         // 89.34
  const L1 = R * Math.PI / 2;          // 8.168
  const L2 = Z_T1 - Z_T0;              // 11.76
  const L3 = R * Math.PI / 2;          // 8.168
  const L4 = X_TURN - X_END;           // 85.74
  const total = L0 + L1 + L2 + L3 + L4; // ~203.18
  // Party-center start/end arc-lengths strictly inside (0, total) so NO member is ever clamped at either end!
  const S_START = 5.40;                // Shaseng=0.55 (lx=-5.35), Bajie=2.95 (-2.95), Tang=5.60 (-0.30), Wukong=8.50 (+2.60)
  const S_END = total - 3.30;          // Wukong=total-0.20 (lx=-2.10), Tang=+0.80, Bajie=+3.45, Shaseng=+5.85 on Tile 9!

  // Smooth elevation profile (turtle back on Tile 4 & arched bridge on Tile 5)
  function bridgeY(x, z) {
    // Tile 4 Giant Turtle deck spans along straight South entry around x = XR, z in [-5.6, -0.8]
    if (Math.abs(x - XR) < 2.6 && z >= -5.6 && z <= -0.8) {
      const u = (z - (-5.6)) / 4.8;
      return 0.34 * Math.sin(u * Math.PI);
    }
    // Tile 5 Women's Kingdom arched bridge spans along straight South entry x = XR, z in [1.0, 5.6]
    if (Math.abs(x - XR) < 2.6 && z >= 1.0 && z <= 5.6) {
      const u = (z - 1.0) / 4.6;
      return 0.62 * Math.sin(u * Math.PI);
    }
    return 0;
  }

  function sample(sRaw) {
    const s = clamp(sRaw, 0, total);
    let x, z, tx, tz;
    if (s <= L0) {
      x = X_START + s; z = Z0; tx = 1; tz = 0;
    } else if (s <= L0 + L1) {
      const a = -Math.PI / 2 + (s - L0) / R;
      x = X_TURN + Math.cos(a) * R;
      z = Z_T0 + Math.sin(a) * R;
      tx = -Math.sin(a); tz = Math.cos(a);
    } else if (s <= L0 + L1 + L2) {
      x = XR; z = Z_T0 + (s - L0 - L1); tx = 0; tz = 1;
    } else if (s <= L0 + L1 + L2 + L3) {
      const a = (s - L0 - L1 - L2) / R;
      x = X_TURN + Math.cos(a) * R;
      z = Z_T1 + Math.sin(a) * R;
      tx = -Math.sin(a); tz = Math.cos(a);
    } else {
      x = X_TURN - (s - L0 - L1 - L2 - L3); z = Z1; tx = -1; tz = 0;
    }
    const y = TILE_THICK + bridgeY(x, z);
    const yaw = Math.atan2(tx, tz); // +z is forward for Three.js character models
    return { x, y, z, tx, tz, yaw, s };
  }

  // Exact arc-length when the party center enters each tile
  const tileEntryS = [
    0,                                         // Tile 0
    (-1.5 * STRIDE) - X_START,                 // Tile 1 (~11.6)
    (-0.5 * STRIDE) - X_START,                 // Tile 2 (~33.7)
    (+0.5 * STRIDE) - X_START,                 // Tile 3 (~55.9)
    (+1.5 * STRIDE) - X_START,                 // Tile 4 (~78.1)
    L0 + L1 + (0 - Z_T0),                      // Tile 5 (~98.0)
    L0 + L1 + L2 + L3 + (X_TURN - 1.5 * STRIDE), // Tile 6 (~117.9)
    L0 + L1 + L2 + L3 + (X_TURN - 0.5 * STRIDE), // Tile 7 (~140.1)
    L0 + L1 + L2 + L3 + (X_TURN + 0.5 * STRIDE), // Tile 8 (~162.2)
    L0 + L1 + L2 + L3 + (X_TURN + 1.5 * STRIDE), // Tile 9 (~184.4)
  ];

  // Local road polyline for painting each tile's ground canvas (in tile-local coordinates [-11..+11])
  function localRoadPts(idx) {
    const tc = TILE_COORDS[idx];
    const pts = [];
    const N = 480;
    for (let i = 0; i <= N; i++) {
      const p = sample((i / N) * total);
      const lx = p.x - tc.x, lz = p.z - tc.z;
      if (Math.abs(lx) <= TILE_SIZE / 2 + 1.2 && Math.abs(lz) <= TILE_SIZE / 2 + 1.2) {
        pts.push([lx, lz]);
      }
    }
    // Extend slightly to edges for seamless transitions across tiles
    if (idx === 0) pts.unshift([-TILE_SIZE / 2 + 2.2, 0]);
    if (idx === 9) pts.push([-4.2, 0]);
    return pts;
  }

  return { total, S_START, S_END, sample, tileEntryS, localRoadPts, bridgeY, Z0, Z1, XR, R };
}

/**
 * Create the warm cream textured paper desk spanning seamlessly beyond every camera angle (even the 2x5 finale).
 */
export function buildWarmPaperDesk(H) {
  const { scene, paper, renderer } = H;
  // Print a soft warm cream archival paper table with very gentle studio vignette warmth & paper tooth
  const W = 1024, Hc = 1024;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = Hc;
  const g = cv.getContext('2d');
  g.fillStyle = C.desk;
  g.fillRect(0, 0, W, Hc);
  const rnd = P2.rng(404);
  // Very subtle warm handmade paper clouds
  for (let i = 0; i < 45; i++) {
    const x = rnd() * W, y = rnd() * Hc, r = 90 + rnd() * 220;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    const col = i % 2 ? '#f5ecd8' : '#e4d5b7';
    gr.addColorStop(0, P2.rgba(col, 0.14));
    gr.addColorStop(1, P2.rgba(col, 0));
    g.fillStyle = gr;
    g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  g.globalCompositeOperation = 'multiply';
  g.fillStyle = g.createPattern(paper.sheet, 'repeat');
  g.fillRect(0, 0, W, Hc);

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 9);
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();

  const nrm = paper.normalMap.clone();
  nrm.repeat.set(68, 68);
  nrm.needsUpdate = true;

  const deskMat = paperMaterial({ map: tex, normalMap: nrm, normalScale: 0.55 });
  const desk = new THREE.Mesh(new THREE.PlaneGeometry(540, 540), deskMat);
  desk.rotation.x = -Math.PI / 2;
  desk.position.set(0, 0, 0);
  desk.receiveShadow = true;
  scene.add(desk);
  return desk;
}

/**
 * Create one square archival cardstock tile with its own printed top canvas, crisp bevel-free card edges,
 * inward-folding pop-up registry (guaranteed zero overhang when flat), and flat slide-out animation state.
 */
export function createTile(H, idx, paintGroundFn, { slideStart = 0, slideDur = 0.78, popupStart = 0.25 } = {}) {
  const { scene, paper, renderer } = H;
  const tc = TILE_COORDS[idx];
  const prev = idx > 0 ? TILE_COORDS[idx - 1] : tc;

  const root = new THREE.Group();
  root.name = `tile_${idx}_${tc.name}`;
  root.position.set(idx === 0 ? tc.x : prev.x, 0, idx === 0 ? tc.z : prev.z);
  scene.add(root);

  // ---- Printed top face canvas of this square sheet (22x22 units @ 28 px/unit = 616x616 crisp) ----
  const ppu = 28;
  const W = Math.round(TILE_SIZE * ppu), Hc = W;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = Hc;
  const g = cv.getContext('2d');
  const rnd = P2.rng(1000 + idx * 97);
  const X = (lx) => (lx + TILE_SIZE / 2) * ppu;
  const Z = (lz) => (lz + TILE_SIZE / 2) * ppu;

  // Base archival warm cream cardstock fill
  g.fillStyle = C.tileCream;
  g.fillRect(0, 0, W, Hc);

  // World-specific printed ground art
  if (paintGroundFn) {
    paintGroundFn({ g, W, H: Hc, ppu, X, Z, rnd, size: TILE_SIZE });
  }

  // Crisp subtle archival square card inner cut border (no fold crease!)
  g.strokeStyle = P2.rgba(C.woodDark, 0.26);
  g.lineWidth = 2.5;
  g.strokeRect(1.5, 1.5, W - 3, Hc - 3);
  g.strokeStyle = P2.rgba(C.cream, 0.55);
  g.lineWidth = 1.5;
  g.strokeRect(4, 4, W - 8, Hc - 8);

  // Multiply paper fibre grain across the tile sheet
  g.globalCompositeOperation = 'multiply';
  g.fillStyle = g.createPattern(paper.sheet, 'repeat');
  g.fillRect(0, 0, W, Hc);

  const topTex = new THREE.CanvasTexture(cv);
  topTex.colorSpace = THREE.SRGBColorSpace;
  topTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

  const nrm = paper.normalMap.clone();
  nrm.repeat.set(TILE_SIZE / 5, TILE_SIZE / 5);
  nrm.needsUpdate = true;

  const topMat = paperMaterial({ map: topTex, normalMap: nrm, normalScale: 0.72 });
  const edgeMat = paperMaterial({ color: '#c4ae8c', map: paper.map, normalMap: paper.normalMap, normalScale: 0.3 });
  const botMat = paperMaterial({ color: '#d8c7a8', map: paper.map });

  // Thick square cardstock slab: bottom at local y = 0, top at local y = 1 (scaled by sheetY)
  const slabGeo = new THREE.BoxGeometry(TILE_SIZE, 1, TILE_SIZE);
  slabGeo.translate(0, 0.5, 0);
  const slab = new THREE.Mesh(slabGeo, [edgeMat, edgeMat, topMat, botMat, edgeMat, edgeMat]);
  slab.castShadow = true;
  slab.receiveShadow = true;
  slab.scale.y = idx === 0 ? TILE_THICK : SLIDE_TOP;
  root.add(slab);

  // Container for all pop-up pieces resting on top of this tile's surface
  const propsGroup = new THREE.Group();
  propsGroup.position.y = idx === 0 ? TILE_THICK : SLIDE_TOP;
  root.add(propsGroup);

  const hinges = [];
  const movers = [];
  let pieceSeed = 2000 + idx * 500;
  const leanRng = P2.rng(3000 + idx * 71);
  const HALF = TILE_SIZE / 2;
  const MARGIN = 0.55; // strict interior safe boundary when folded flat

  /**
   * Compute inward fold direction (`-PI/2 + 0.01` vs `+PI/2 - 0.01`) and clamp placement so that
   * when folded flat (`p = 0`), ZERO geometry overhangs the square tile edge (`向内折防穿帮`).
   */
  function pickInwardFold(lx, lz, yaw, height, forceBack = false) {
    // Local +Z vector in tile XZ: (sin(yaw), cos(yaw))
    const sx = Math.sin(yaw), cz = Math.cos(yaw);
    // flat = -PI/2 -> +Y tips onto -Z = (-sx, -cz)
    // flat = +PI/2 -> +Y tips onto +Z = (+sx, +cz)
    const tipNegX = lx - sx * height, tipNegZ = lz - cz * height;
    const tipPosX = lx + sx * height, tipPosZ = lz + cz * height;
    const overNeg = Math.max(0, Math.abs(tipNegX) - (HALF - MARGIN), Math.abs(tipNegZ) - (HALF - MARGIN));
    const overPos = Math.max(0, Math.abs(tipPosX) - (HALF - MARGIN), Math.abs(tipPosZ) - (HALF - MARGIN));

    let flat;
    if (forceBack) {
      flat = -Math.PI / 2 + 0.012;
    } else if (overPos < overNeg - 0.05) {
      flat = +Math.PI / 2 - 0.012;
    } else if (overNeg < overPos - 0.05) {
      flat = -Math.PI / 2 + 0.012;
    } else {
      // Both fit inside! Prefer whichever folds closer toward tile center (0, 0)
      const dNeg = tipNegX * tipNegX + tipNegZ * tipNegZ;
      const dPos = tipPosX * tipPosX + tipPosZ * tipPosZ;
      flat = dPos < dNeg ? (+Math.PI / 2 - 0.012) : (-Math.PI / 2 + 0.012);
    }

    // Verify and gently nudge inward if an oversized tall piece would still poke past border
    const sign = flat > 0 ? 1 : -1;
    const tx = lx + sign * sx * height;
    const tz = lz + sign * cz * height;
    let nx = lx, nz = lz;
    if (tx > HALF - MARGIN) nx -= (tx - (HALF - MARGIN));
    if (tx < -(HALF - MARGIN)) nx -= (tx + (HALF - MARGIN));
    if (tz > HALF - MARGIN) nz -= (tz - (HALF - MARGIN));
    if (tz < -(HALF - MARGIN)) nz -= (tz + (HALF - MARGIN));
    return { lx: nx, lz: nz, flat };
  }

  /**
   * Add a papercraft card, cross, or custom folded construction onto this tile.
   * Automatically folds INWARD when flat (`p = 0`), staggers flat-stack height to eliminate z-fighting,
   * and registers with the tile's rapid pop-up wave (ZERO paper foley!).
   */
  function add(pts, paint, {
    x = 0, z = 0, yaw = 0, cross = false, second = null, angle = 90,
    scale = 1, node = null, height = 0, sway = 0, res = 0.92,
    edge = 0.07, holes = null, materials = null, self = false,
    level = false, delay = null, glow = false, forceBack = false,
    back = 'mirror', orderBias = 0,
  } = {}) {
    const box = pts ? P2.bbox(pts) : { h: height || 4.0, w: 3.0 };
    const realH = (box.h || height || 4.0) * scale;
    const useBack = forceBack || cross === 'half';
    const folded = pickInwardFold(x, z, yaw, realH, useBack);

    const opts = {
      paint, paper, seed: pieceSeed++, thickness: 0.055,
      edgeWidth: edge / scale, pxPerUnit: 36 * res / scale,
      effects: 1, materials, back,
    };
    const CROSS = {
      full: {},
      half: { halves: 'back', second: { scale: 0.82 } },
      'half-front': { halves: 'front' },
      quarter: { main: 'right', halves: 'front' },
    };
    const kind = cross === true ? 'full' : cross || null;
    const card = node || (kind
      ? crossCard(pts, { ...opts, ...CROSS[kind], angle, second: { ...(CROSS[kind].second || {}), ...(second || {}) } })
      : makeCard(pts, { ...opts, holes }));
    card.scale.setScalar(scale);
    if (glow) H.glowing(card);

    // Distinct micro-elevation in [0.004, 0.048] so flat cards NEVER z-fight and stay well under TILE_THICK (0.22)!
    const stackY = 0.004 + (hinges.length % 14) * 0.0032;
    const size = clamp(realH / 12, 0.08, 0.85);
    const lean = level ? 0 : (leanRng() - 0.5) * 0.055;
    // Slightly snappier FlapSpring for rapid crisp pop-up (`提前快速弹立`)
    const spring = new FlapSpring({ p: 0, size: size * 0.72 });
    const h = hinge(card, {
      at: new THREE.Vector3(folded.lx, stackY, folded.lz),
      yaw, open: 0, size,
      ...(self ? { flat: 0, rest: 0 } : { flat: folded.flat, rest: lean }),
      spring,
    });
    h.swayAmp = sway;
    h.lx = folded.lx; h.lz = folded.lz;
    h.x = tc.x + folded.lx; h.z = tc.z + folded.lz;
    // Order pop-up along direction of travel so landmarks spring up cleanly ahead of arrival
    const prog = tc.slideDir[0] !== 0
      ? (folded.lx * tc.slideDir[0] + HALF) / TILE_SIZE
      : tc.slideDir[1] !== 0
        ? (folded.lz * tc.slideDir[1] + HALF) / TILE_SIZE
        : (folded.lx + HALF) / TILE_SIZE;
    h.popDelay = delay ?? clamp(0.03 + prog * 0.28 + orderBias + (hinges.length % 5) * 0.018, 0.01, 0.48);

    propsGroup.add(h.group);
    hinges.push(h);
    return h;
  }

  /** Helper for boxFold/prismFold cardOpts inside this tile. */
  const cardOpts = (scale = 1, res = 0.9) => ({
    paper, thickness: 0.055, edgeWidth: 0.07 / scale,
    pxPerUnit: 34 * res / scale, effects: 1, seed: pieceSeed++ * 17,
  });

  /** Stamp one print across multiple similar props in a tile (huge build speedup!). */
  const stamp = (pts, paint, { res = 0.9, cross = false, holes = null, back = 'mirror' } = {}) =>
    makeCard(pts, {
      paint, paper, seed: pieceSeed++, thickness: 0.055, edgeWidth: 0.07,
      pxPerUnit: 36 * res, effects: 1, back: cross ? 'mirror' : back, holes,
    }).material;

  let popped = false;
  let settled = idx === 0;

  function reset() {
    popped = false;
    settled = idx === 0;
    root.visible = idx === 0;
    root.position.set(idx === 0 ? tc.x : prev.x, 0, idx === 0 ? tc.z : prev.z);
    slab.scale.y = idx === 0 ? TILE_THICK : SLIDE_TOP;
    propsGroup.position.y = idx === 0 ? TILE_THICK : SLIDE_TOP;
    for (const h of hinges) {
      h.reset(0);
      h.sway = 0;
    }
    for (const mv of movers) mv.reset?.();
  }

  function update(t, dt, partyPos) {
    if (idx > 0) {
      if (t < slideStart) {
        root.visible = false;
        return;
      }
      root.visible = true;
      const uRaw = (t - slideStart) / slideDur;
      const u = smoothstep(0, 1, uRaw);
      root.position.x = prev.x + (tc.x - prev.x) * u;
      root.position.z = prev.z + (tc.z - prev.z) * u;

      // Once tile clears the previous tile's edge (uRaw >= 1.0), smoothly lock flush to TILE_THICK
      const settleU = smoothstep(0, 1, (t - (slideStart + slideDur)) / 0.14);
      const curTop = SLIDE_TOP + (TILE_THICK - SLIDE_TOP) * settleU;
      slab.scale.y = curTop;
      propsGroup.position.y = curTop;
      settled = settleU >= 1;
    } else {
      root.visible = true;
      slab.scale.y = TILE_THICK;
      propsGroup.position.y = TILE_THICK;
    }

    if (!popped && t >= popupStart) {
      popped = true;
      for (const h of hinges) {
        h.set(1, h.popDelay); // Silent FlapSpring rise — ZERO paper foley!
      }
    }

    for (const h of hinges) {
      h.update(dt);
      if (h.swayAmp && h.p > 0.85) {
        // Gentle idle paper breeze sway once upright
        const ph = t * 1.9 + h.x * 0.23 + h.z * 0.19;
        h.sway = (Math.sin(ph) * 0.65 + Math.sin(ph * 1.7 + 1.1) * 0.35) * 0.022 * h.swayAmp;
      } else {
        h.sway = 0;
      }
    }

    for (const mv of movers) mv.update(t, dt, partyPos, popped);
  }

  return {
    idx, tc, root, slab, propsGroup, hinges, movers,
    add, cardOpts, stamp, reset, update,
    addMover: (mv) => movers.push(mv),
    isPopped: () => popped,
    isSettled: () => settled,
  };
}
