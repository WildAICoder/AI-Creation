// js/worlds-build.js
// Builds all 9 modular square cardstock tiles (23.92 x 23.92), custom ground textures,
// high-density large-scale 3D pop-up constructions, automatic inward-fold + flat-stack solver,
// animated world movers (windmill sails, meshing clockwork gears, compass pointer, bobbing lanterns/balloons),
// and automated zero-overhang verification.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { paperMaterial, makeCard, crossCard, layeredCard, boxFold, prismFold, hinge } from 'papercraft/lib/paperkit-3d.js';
import { FlapSpring, windSway } from 'papercraft/lib/paper-motion.js';
import { TILES, TILE_SIZE, TILE_PITCH, TILE_TOP_SETTLED, TILE_TOP_SLIDE, PATH_SAMPLES, distToPath, tileStateAt, pieceClearTime } from './path.js';
import {
  W_PAL, makeMound, paintFoliageMound,
  ART_COMPASS, ART_SAKURA, ART_FIREFLY, ART_DESERT, ART_AURORA,
  ART_LANTERNS, ART_REEF, ART_BAMBOO, ART_STARLIGHT, paintTileGround,
} from './worlds-art.js';

const { rng, shade, mix, shape, roughen } = P2;

const CARD_T = 0.052;          // ~1.4% of hero height: crisp cardstock, fits cleanly under parent tile when folded!
const TILE_BOUND = 11.40;      // strict inner safety margin inside [-11.96, +11.96] so ZERO flat piece overhangs!

// Compute the 4 corners of a piece's folded-flat 2D bounding box in tile-local (lx, lz) coords
function flatCorners(lx, lz, yaw, foldSign, flatLen, flatHW, backMargin = 0.25) {
  // Hinge rotates about local X by foldSign * PI/2:
  //   foldSign = -1 -> +Y maps to local -Z -> world (-sin(yaw), -cos(yaw))
  //   foldSign = +1 -> +Y maps to local +Z -> world (+sin(yaw), +cos(yaw))
  const fx = foldSign * Math.sin(yaw), fz = foldSign * Math.cos(yaw);
  const rx = Math.cos(yaw), rz = -Math.sin(yaw);
  return [
    [lx - fx * backMargin - rx * flatHW, lz - fz * backMargin - rz * flatHW],
    [lx - fx * backMargin + rx * flatHW, lz - fz * backMargin + rz * flatHW],
    [lx + fx * flatLen    - rx * flatHW, lz + fz * flatLen    - rz * flatHW],
    [lx + fx * flatLen    + rx * flatHW, lz + fz * flatLen    + rz * flatHW],
  ];
}

function maxOutOfBounds(corners) {
  let m = 0;
  for (const [x, z] of corners) m = Math.max(m, Math.abs(x) - TILE_BOUND, Math.abs(z) - TILE_BOUND);
  return m;
}

function boxesOverlap(a, b, pad = 0.15) {
  return a.x0 - pad < b.x1 && a.x1 + pad > b.x0 && a.z0 - pad < b.z1 && a.z1 + pad > b.z0;
}

function cornersBBox(corners) {
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (const [x, z] of corners) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
  return { x0, x1, z0, z1 };
}

/**
 * Automatic Inward-Fold Solver ("部件滑出时已平贴且向内折防穿帮"):
 * Guarantees ALL 4 corners of the folded-flat silhouette sit strictly inside [-TILE_BOUND, +TILE_BOUND]^2!
 */
function solveInwardFold(lx, lz, yaw0, flatLen, flatHW, { allowForward = true, isBox = false } = {}) {
  let x = lx, z = lz, yaw = yaw0, foldSign = -1;

  const evalCfg = (cx, cz, cyaw, fs) => {
    const c = flatCorners(cx, cz, cyaw, fs, flatLen, flatHW, isBox ? 0.5 : 0.2);
    return { corners: c, over: maxOutOfBounds(c) };
  };

  // 1. Try preferred face-up back fold (-1) and forward fold (+1)
  let best = { ...evalCfg(x, z, yaw, -1), yaw, fs: -1, x, z };
  if (allowForward && best.over > 0) {
    const fwd = evalCfg(x, z, yaw, +1);
    if (fwd.over < best.over) best = { ...fwd, yaw, fs: +1, x, z };
  }

  // 2. If still overhanging any tile edge, rotate cleanly inward toward tile center (0, 0)!
  if (best.over > 0) {
    // When yaw = atan2(x, z), local -Z points directly toward (0, 0)!
    const inwardYaw = Math.atan2(x, z);
    const cands = [inwardYaw, inwardYaw + 0.35, inwardYaw - 0.35, inwardYaw + 0.7, inwardYaw - 0.7];
    for (const cy of cands) {
      for (const fs of (allowForward ? [-1, 1] : [-1])) {
        const res = evalCfg(x, z, cy, fs);
        if (res.over < best.over) best = { ...res, yaw: cy, fs, x, z };
      }
    }
  }

  // 3. If a very wide/tall piece is still right on a corner, gently step its anchor inward toward (0, 0)
  //    while respecting road clearance!
  let guard = 0;
  while (best.over > 0.01 && guard++ < 16) {
    const d = Math.hypot(x, z) || 1;
    x -= (x / d) * 0.45;
    z -= (z / d) * 0.45;
    const inwardYaw = Math.atan2(x, z);
    const res = evalCfg(x, z, inwardYaw, -1);
    best = { ...res, yaw: inwardYaw, fs: -1, x, z };
  }

  return best;
}

// Build one physical square cardstock tile slab (top lid + crisp kraft side skirt with exit-side clearance!)
function buildTileBoard(tile, renderer, paper) {
  const group = new THREE.Group();
  group.name = `tile_${tile.index}_${tile.id}`;

  // Collect cycling path points inside this tile (in tile-local coordinates)
  const localPath = [];
  for (let i = 0; i < PATH_SAMPLES.length; i++) {
    const [wx, wz] = PATH_SAMPLES[i];
    const lx = wx - tile.cx, lz = wz - tile.cz;
    if (Math.abs(lx) <= TILE_PITCH * 0.54 && Math.abs(lz) <= TILE_PITCH * 0.54) {
      localPath.push([lx, lz]);
    }
  }

  // High-res custom tile ground canvas (1024x1024 -> ~42.8 px/unit!)
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 1024;
  paintTileGround(c.getContext('2d'), 1024, 1024, tile, paper.sheet, localPath);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();

  const nrm = paper.normalMap.clone();
  nrm.repeat.set(TILE_SIZE / 5, TILE_SIZE / 5);
  nrm.needsUpdate = true;

  const topMat = paperMaterial({ map: tex, normalMap: nrm, normalScale: 0.72 });
  const sideMat = paperMaterial({ color: '#d8c7a8', map: paper.map, normalMap: paper.normalMap, normalScale: 0.25 });

  // Top cardstock lid: thin crisp 0.028 slab (y in [-0.028, 0.000] so y=0 is exact top road surface!)
  const lidH = 0.028;
  const lidGeo = new THREE.BoxGeometry(TILE_SIZE, lidH, TILE_SIZE);
  const lidMesh = new THREE.Mesh(lidGeo, [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]);
  lidMesh.position.y = -lidH / 2;
  lidMesh.receiveShadow = true;
  lidMesh.castShadow = true;
  group.add(lidMesh);

  // Lower board skirt (extends down 0.372 units to y = -0.400 so settled tile sits 100% flush on y = 0 table
  // while leaving a generous 0.33+ vertical cavity underneath for the next tile to slide out with ZERO poke-through!).
  const skirtH = TILE_TOP_SETTLED - lidH;
  const skirtGroup = new THREE.Group();
  skirtGroup.position.y = -lidH;
  group.add(skirtGroup);
  const skirtMat = sideMat;
  const makeWall = (w, d, x, z, name) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, skirtH, d), skirtMat);
    m.position.set(x, -skirtH / 2, z);
    m.castShadow = true; m.receiveShadow = true;
    m.name = name;
    skirtGroup.add(m);
    return m;
  };
  const wt = 0.06, half = TILE_SIZE / 2 - wt / 2;
  const walls = {
    E: makeWall(wt, TILE_SIZE, +half, 0, 'wallE'),
    W: makeWall(wt, TILE_SIZE, -half, 0, 'wallW'),
    S: makeWall(TILE_SIZE, wt, 0, +half, 'wallS'),
    N: makeWall(TILE_SIZE, wt, 0, -half, 'wallN'),
  };

  return { group, skirtGroup, walls, lidMesh };
}

/**
 * Build all 9 tiles, populate each with high-density bespoke papercraft worlds,
 * and return deterministic update/reset/verify handles.
 */
export function buildAllWorlds(H) {
  const { renderer, scene, paper } = H;
  const tiles = [];
  const allPieces = [];
  const movers = [];
  let pieceSeed = 100;

  // Shared print-variant cache so build time stays snappy (~5-8s) while maintaining 4-5 distinct variants per kind!
  const cache = new Map();
  const cachedCard = (key, maker, { cross = false, res = 0.92 } = {}) => {
    let entry = cache.get(key);
    if (!entry) {
      const [pts, paint] = maker();
      const baseCard = makeCard(pts, {
        paint, paper, seed: pieceSeed++, thickness: CARD_T, edgeWidth: 0.065,
        pxPerUnit: 38 * res, back: false, effects: 1,
      });
      entry = { pts, paint, materials: baseCard.material, box: P2.bbox(pts) };
      cache.set(key, entry);
    }
    return entry;
  };

  // Register a pop-up piece on a tile with automatic inward-fold + flat-stack layering + early clear-time trigger!
  function addPiece(tileObj, {
    lx, lz, yaw = 0, pts = null, paint = null, node = null, cross = false,
    height = 0, width = 0, scale = 1, sway = 0, allowForward = true, isBox = false,
    materials = null, flatLen = null, flatHW = null, res = 0.92, extraStagger = 0,
    bobAmp = 0, bobRate = 1.6, bobPhase = 0, name = '', forceFoldSign = null,
  }) {
    const tile = tileObj.tile;
    const box = pts ? P2.bbox(pts) : { w: width || 3, h: height || 4 };
    const H_eff = (height || box.h) * scale;
    const W_eff = (width || box.w) * scale;
    const fLen = (flatLen ?? H_eff) + 0.15;
    const fHW = (flatHW ?? (W_eff * 0.5)) + 0.10;

    // Solve inward fold strictly inside [-TILE_BOUND, +TILE_BOUND]
    let solved = solveInwardFold(lx, lz, yaw, fLen, fHW, { allowForward: (!isBox || forceFoldSign === 1) && allowForward, isBox });
    if (forceFoldSign != null) {
      const c = flatCorners(lx, lz, yaw, forceFoldSign, fLen, fHW, isBox ? 0.5 : 0.2);
      if (maxOutOfBounds(c) <= 0.15) {
        solved = { x: lx, z: lz, yaw, fs: forceFoldSign, corners: c, over: maxOutOfBounds(c) };
      }
    }

    // Compute flat-stack layer index against earlier pieces on this tile (zero z-fighting while flat!)
    const myBox = cornersBBox(solved.corners);
    let stackLayer = 0;
    for (const prev of tileObj.flatBoxes) {
      if (boxesOverlap(myBox, prev.box)) stackLayer = Math.max(stackLayer, prev.layer + 1);
    }
    stackLayer = Math.min(stackLayer, 6);
    tileObj.flatBoxes.push({ box: myBox, layer: stackLayer });

    // Build mesh / node (back: false -> 100% pixel-aligned double-sided art on BOTH lids, even for asymmetric silhouettes!)
    let cardNode = node;
    if (!cardNode) {
      const opts = {
        paint, paper, seed: pieceSeed++, thickness: CARD_T, edgeWidth: 0.068 / scale,
        pxPerUnit: (38 * res) / scale, back: false, effects: 1, materials,
      };
      cardNode = cross
        ? crossCard(pts, { ...opts, ...(cross === 'half' ? { halves: 'back', second: { scale: 0.80 } } : cross === 'V' ? { main: 'right', halves: 'front', angle: 122 } : {}) })
        : makeCard(pts, opts);
      cardNode.scale.setScalar(scale);
    }
    if (name) cardNode.name = name;

    // Register glowing panes (gentle warm glow under unified sunlit desk light!)
    cardNode.traverse((o) => {
      if (o.userData && o.userData.setGlow) o.userData.setGlow(0.88);
    });

    // Exact flat lift when folded: keeps back half of crossCard/boxFold/prismFold cleanly ABOVE tile top (y_local >= 0.005)
    // and strictly BELOW parent tile's underside lid (y_world <= 0.32 < 0.372)!
    const baseFlatLift = (isBox ? (solved.fs > 0 ? 0.110 : 0.088) : cross ? 0.072 : 0.026) + stackLayer * 0.0045;
    const flatAngle = solved.fs * (Math.PI / 2 - 0.012);
    const lean = ((pieceSeed % 17) / 17 - 0.5) * 0.045;

    const spring = new FlapSpring({
      p: 0,
      size: Math.min(0.42, H_eff / 17), // brisk, lively paper pop-up with authentic 4.5 Hz quiver!
      jitter: ((pieceSeed % 11) / 11 - 0.5) * 2,
    });
    const h = hinge(cardNode, {
      at: new THREE.Vector3(solved.x, baseFlatLift, solved.z),
      yaw: solved.yaw,
      open: 0,
      flat: flatAngle,
      rest: isBox ? 0 : lean,
      spring,
    });

    // Compute exact trigger time: the instant this piece's entire folded footprint clears Tile k-1's edge!
    let minAlong = 0;
    if (tile.index > 0) {
      const [dx, dz] = tile.dir;
      minAlong = Infinity;
      for (const [cx, cz] of solved.corners) {
        minAlong = Math.min(minAlong, cx * dx + cz * dz);
      }
    }
    // Higher stack layers pop slightly earlier (top of flat stack leaves first!)
    const stackLead = (6 - stackLayer) * 0.025;
    const triggerT = pieceClearTime(tile.index, minAlong, extraStagger + stackLead);

    tileObj.board.group.add(h.group);

    const rec = {
      tileIndex: tile.index,
      hinge: h,
      node: cardNode,
      baseFlatLift,
      lx: solved.x,
      lz: solved.z,
      wx: tile.cx + solved.x,
      wz: tile.cz + solved.z,
      sway,
      triggerT,
      triggered: false,
      corners: solved.corners,
      over: solved.over,
      bobAmp,
      bobRate,
      bobPhase,
      name: name || `${tile.id}_${tileObj.pieces.length}`,
    };
    tileObj.pieces.push(rec);
    allPieces.push(rec);
    return rec;
  }

  // Helper: check if local (lx, lz) on tile is strictly clear of the cycling road!
  const roadOk = (tile, lx, lz, margin = 2.75) => distToPath(tile.cx + lx, tile.cz + lz) >= margin;

  // Helper: scatter dense varied foliage/rock/prop clusters in valid off-road zones of a tile
  function fillClusters(tileObj, r, candidates, makerFn, { margin = 2.65, maxCount = 14 } = {}) {
    let placed = 0;
    for (const [lx, lz, sc, yawHint] of candidates) {
      if (placed >= maxCount) break;
      if (!roadOk(tileObj.tile, lx, lz, margin)) continue;
      makerFn(lx, lz, sc ?? (0.88 + r() * 0.24), yawHint ?? (r() * Math.PI * 2), placed);
      placed++;
    }
  }

  // =========================================================================================================
  // POPULATE EACH OF THE 9 MINIATURE WORLDS (HIGH DENSITY, LARGE SCALE, ZERO ROAD COLLISION!)
  // =========================================================================================================
  for (const tile of TILES) {
    const board = buildTileBoard(tile, renderer, paper);
    scene.add(board.group);
    const tileObj = { tile, board, pieces: [], flatBoxes: [] };
    tiles.push(tileObj);
    const r = rng(tile.index * 4099 + 17);

    // ------------------------------------------------------------------
    // WORLD 0 (0, 0): COMPASS PLAZA (罗盘) — Road: (-3.5, 0) -> (+12, 0)
    // ------------------------------------------------------------------
    if (tile.id === 'compass') {
      // Hero Astrolabe Sculpture with real rotating brass compass pointer on north plaza!
      const [astPts, astPaint] = ART_COMPASS.astrolabe(r, 7.6);
      const astRec = addPiece(tileObj, { lx: -0.5, lz: -6.8, yaw: 0.25, pts: astPts, paint: astPaint, cross: true, extraStagger: 0.12, name: 'astrolabeHero' });
      // Add a rotating brass compass needle mounted atop the astrolabe!
      const needlePts = [[-0.24, -1.6], [0.24, -1.6], [0.0, 1.9], [-0.24, -1.6]].slice(0, 3);
      const needleCard = makeCard([[-0.22, -1.35], [0, -1.7], [0.22, -1.35], [0.18, 0.2], [0, 1.85], [-0.18, 0.2]], {
        paper, seed: 881, thickness: 0.04, edgeWidth: 0.04, pxPerUnit: 40, back: false, folds: [],
        paint: (P) => {
          P.fill(W_PAL.brass); P.felt(0.7);
          P.layer((g) => { g.beginPath(); g.moveTo(0, 1.85); g.lineTo(0.22, 0); g.lineTo(-0.22, 0); g.closePath(); g.fill(); }, '#c44a32', { lip: 0.7 });
          P.layer((g) => { g.beginPath(); g.arc(0, 0, 0.24, 0, Math.PI * 2); g.fill(); }, W_PAL.cream, { lip: 0.7 });
        },
      });
      const needlePivot = new THREE.Group();
      needlePivot.position.set(0, 4.72, 0.16);
      needlePivot.add(needleCard);
      astRec.node.add(needlePivot);
      const astOrigFollow = astRec.node.userData.follow;
      astRec.node.userData.follow = (p) => {
        if (astOrigFollow) astOrigFollow(p);
        needlePivot.position.z = 0.08 + 0.14 * Math.min(1, Math.max(0, p));
      };
      movers.push((t) => { needlePivot.rotation.z = Math.sin(t * 0.9) * 0.85 + t * 0.35; });

      // Cartographer's Kiosk boxFold on southeast quadrant (well clear of the flat pelican at (-3.5, 0)!)
      const kiosk = boxFold({ w: 4.4, d: 3.4, wallH: 3.2, roofH: 2.0, paper, seed: 201, thickness: CARD_T, edgeWidth: 0.06, paints: ART_COMPASS.kioskPaints(), print: { pxPerUnit: 36, effects: 1 } });
      addPiece(tileObj, { lx: 5.4, lz: 6.4, yaw: -2.45, node: kiosk, isBox: true, width: 5.0, height: 5.2, flatLen: 6.2, flatHW: 3.4, extraStagger: 0.16, name: 'compassKiosk' });

      // Flanking Grand Compass Arch Pillars along the East departure avenue + SW landmark!
      const pillarV = cachedCard('c_pillar', () => ART_COMPASS.archPillar(r, 6.6), { cross: true });
      for (const [lx, lz, yw] of [[6.2, -5.2, 0.4], [-7.2, 6.8, -0.7], [-6.8, -5.6, -0.5]]) {
        addPiece(tileObj, { lx, lz, yaw: yw, pts: pillarV.pts, materials: pillarV.materials, cross: true, extraStagger: 0.20 });
      }

      // Sculpted Cypress Trees & Brass Map Lamps densely ringing the compass rose
      const cyp0 = cachedCard('c_cyp0', () => ART_COMPASS.cypress(r, 5.8), { cross: true });
      const cyp1 = cachedCard('c_cyp1', () => ART_COMPASS.cypress(r, 4.9), { cross: true });
      const lamp0 = cachedCard('c_lamp', () => ART_COMPASS.lanternPost(r, 4.2), { cross: true });
      const bush0 = cachedCard('c_bush0', () => [makeMound(r, 4.2, 2.2, 7), paintFoliageMound(W_PAL.cypress, '#9da66e', W_PAL.cream, W_PAL.brass)], {});

      fillClusters(tileObj, r, [
        [-9.4, -2.0, 1.05], [-9.2, 3.8, 0.95], [0.4, 8.0, 1.0], [9.4, -7.8, 1.05], [9.6, 7.6, 1.0],
        [-3.4, -9.2, 0.92], [3.6, -9.0, 0.96], [-9.2, -8.4, 1.0],
      ], (lx, lz, sc, yw, i) => {
        const v = i % 2 === 0 ? cyp0 : cyp1;
        addPiece(tileObj, { lx, lz, yaw: yw, pts: v.pts, materials: v.materials, cross: true, scale: sc, sway: 0.45, extraStagger: 0.08 + i * 0.04 });
      });

      for (const [lx, lz] of [[2.2, -3.6], [2.2, 3.6], [-4.8, -3.5], [9.2, -3.6], [9.2, 3.6]]) {
        addPiece(tileObj, { lx, lz, yaw: 0.4, pts: lamp0.pts, materials: lamp0.materials, cross: true, extraStagger: 0.14 });
      }
      for (const [lx, lz, sc] of [[-1.8, 7.2, 1.05], [4.4, 9.2, 0.98], [-8.4, 1.2, 0.92], [0.8, -9.6, 1.05], [7.8, -9.2, 0.9], [-4.4, 9.4, 0.95]]) {
        if (roadOk(tile, lx, lz, 2.6)) {
          addPiece(tileObj, { lx, lz, yaw: Math.atan2(lx, lz) + 0.45, pts: bush0.pts, materials: bush0.materials, cross: 'half', scale: sc, sway: 0.5, extraStagger: 0.05 });
        }
      }
    }

    // ------------------------------------------------------------------
    // WORLD 1 (1, 0): SAKURA GARDEN (樱花) — Road curves West(-12,0) -> North(0,-12)
    // ------------------------------------------------------------------
    else if (tile.id === 'sakura') {
      // Hero Japanese Tea Pavilion on the lush outer SE garden!
      const tea = boxFold({ w: 4.8, d: 3.6, wallH: 3.0, roofH: 2.1, paper, seed: 211, thickness: CARD_T, edgeWidth: 0.06, paints: ART_SAKURA.teaHousePaints(), print: { pxPerUnit: 36, effects: 1 } });
      addPiece(tileObj, { lx: 5.2, lz: 5.4, yaw: -2.45, node: tea, isBox: true, width: 5.4, height: 5.1, flatLen: 6.2, flatHW: 3.6, name: 'teaPavilion' });

      // Grand Vermilion Torii Gate framing the garden quadrant!
      const [tPts, tPaint] = ART_SAKURA.torii(r, 5.6, 5.9);
      addPiece(tileObj, { lx: -4.8, lz: -5.4, yaw: 0.72, pts: tPts, paint: tPaint, allowForward: true, name: 'toriiGate' });

      // 8 Giant Blooming Sakura Trees (pushed gently clear of foreground camera sightline to pelican!)
      const sk = [0, 1, 2].map((v) => cachedCard(`sk_tree_${v}`, () => ART_SAKURA.tree(r, 7.2 + v * 0.45, v), { cross: true }));
      const toro = cachedCard('sk_toro', () => ART_SAKURA.stoneLantern(r, 3.6), { cross: true });
      const hedge = cachedCard('sk_hedge', () => [makeMound(r, 4.6, 2.3, 9), paintFoliageMound(W_PAL.sakuraSage, '#c2c896', W_PAL.sakuraPink, W_PAL.sakuraCream)], {});
      const peony = cachedCard('sk_peony', () => [makeMound(r, 3.8, 2.0, 7), paintFoliageMound(W_PAL.sakuraDeep, W_PAL.sakuraPink, W_PAL.sakuraCream, W_PAL.brass)], {});

      fillClusters(tileObj, r, [
        [-8.4, -7.8, 1.06], [-0.8, 8.2, 1.02], [-8.0, 7.6, 1.00], [8.2, -1.6, 1.08],
        [7.6, -7.8, 1.02], [0.8, 9.4, 0.92], [9.4, 2.4, 0.96], [-8.8, -2.8, 0.94],
      ], (lx, lz, sc, yw, i) => {
        const v = sk[i % sk.length];
        addPiece(tileObj, { lx, lz, yaw: yw, pts: v.pts, materials: v.materials, cross: true, scale: sc, sway: 0.65 });
      }, { margin: 3.1 });

      for (const [lx, lz] of [[-5.6, 3.8], [3.8, -6.2], [4.6, 1.4], [-9.2, 4.0], [5.8, -9.2]]) {
        if (roadOk(tile, lx, lz, 2.6)) {
          addPiece(tileObj, { lx, lz, yaw: 0.5, pts: toro.pts, materials: toro.materials, cross: true });
        }
      }
      for (const [lx, lz, i] of [[-4.4, 8.6, 0], [1.6, 4.0, 1], [8.6, 8.4, 0], [-9.4, -5.2, 1], [5.2, -3.4, 0], [-3.2, -9.2, 1], [8.8, -5.2, 1]]) {
        if (roadOk(tile, lx, lz, 2.45)) {
          const v = i % 2 === 0 ? hedge : peony;
          addPiece(tileObj, { lx, lz, yaw: Math.atan2(lx, lz) + 0.35, pts: v.pts, materials: v.materials, cross: 'half', sway: 0.5 });
        }
      }
    }

    // ------------------------------------------------------------------
    // WORLD 2 (1, -1): FIREFLY WOODS (萤火虫夜林) — Road curves South(0,+12) -> West(-12,0)
    // ------------------------------------------------------------------
    else if (tile.id === 'firefly') {
      // Cozy Woodland Tree-Stump Lantern Shrine on outer NE glade!
      const shrine = boxFold({ w: 4.2, d: 3.2, wallH: 3.1, roofH: 2.2, paper, seed: 221, thickness: CARD_T, edgeWidth: 0.06, paints: ART_FIREFLY.shrinePaints(), print: { pxPerUnit: 36, effects: 1 } });
      addPiece(tileObj, { lx: 5.4, lz: -5.8, yaw: 0.65, node: shrine, isBox: true, width: 4.8, height: 5.3, flatLen: 6.4, flatHW: 3.4, name: 'woodlandShrine' });

      const pines = [0, 1, 2].map((v) => cachedCard(`ff_pine_${v}`, () => ART_FIREFLY.pine(r, 7.6 + v * 0.65, v), { cross: true }));
      const shroom = cachedCard('ff_shroom', () => ART_FIREFLY.giantShroom(r, 4.3), { cross: true });
      const fern = cachedCard('ff_fern', () => [makeMound(r, 4.6, 2.5, 9, 0.24), paintFoliageMound(W_PAL.fernGreen, '#97a66a', W_PAL.shroomGlow, W_PAL.pineDeep, { glowDots: true })], {});

      // Dense cathedral of 9 towering layered pines!
      fillClusters(tileObj, r, [
        [-7.6, -7.8, 1.08], [-1.2, -7.6, 1.04], [8.8, -1.6, 1.06], [8.4, 5.4, 1.00],
        [7.6, 9.2, 0.94], [-6.8, 6.4, 1.04], [-9.2, 4.6, 0.96], [2.4, -9.2, 0.98], [-8.8, -3.4, 0.92],
      ], (lx, lz, sc, yw, i) => {
        const v = pines[i % pines.length];
        addPiece(tileObj, { lx, lz, yaw: yw, pts: v.pts, materials: v.materials, cross: true, scale: sc, sway: 0.45 });
      }, { margin: 3.0 });

      // Giant glowing toadstool clusters around the glade (clear inner bend for crisp pelican silhouette!)
      for (const [lx, lz, sc] of [[-5.4, 4.4, 1.02], [-7.6, 9.0, 0.92], [4.6, 3.4, 0.98], [-3.8, -5.2, 0.95], [6.2, -1.4, 0.90], [0.4, -4.8, 0.88]]) {
        if (roadOk(tile, lx, lz, 2.75)) {
          addPiece(tileObj, { lx, lz, yaw: r() * Math.PI * 2, pts: shroom.pts, materials: shroom.materials, cross: true, scale: sc });
        }
      }
      for (const [lx, lz] of [[-1.6, 8.2], [4.2, 7.6], [-5.8, -9.4], [9.2, -8.2], [-9.6, 8.8], [9.0, 1.8]]) {
        if (roadOk(tile, lx, lz, 2.5)) {
          addPiece(tileObj, { lx, lz, yaw: Math.atan2(lx, lz) + 0.3, pts: fern.pts, materials: fern.materials, cross: 'half', sway: 0.65 });
        }
      }
    }

    // ------------------------------------------------------------------
    // WORLD 3 (0, -1): WINDMILL DESERT (风车沙漠) — Straight East(+12,0) -> West(-12,0)
    // Tracking camera sits North-West (lz < 0, lx < 0) looking South-East!
    // Place BOTH grand spinning windmills on the sunlit South backdrop (lz > 0) with sails facing NW directly toward camera!
    // ------------------------------------------------------------------
    else if (tile.id === 'desert') {
      // TWO Hero Adobe Windmill Towers with REAL SPINNING 4-BLADE PAPER SAILS facing the camera!
      const [sailPts, sailPaint] = ART_DESERT.windmillSailsClean(3.15);
      const sailMats = makeCard(sailPts, { paint: sailPaint, paper, seed: 333, thickness: 0.045, edgeWidth: 0.055, pxPerUnit: 40, back: false, folds: [] }).material;

      const buildWindmill = (lx, lz, yaw, h, speedDir, idx) => {
        const fp = shape.ngon(8, 1.85);
        // center: false keeps front wall strictly on z = 0 so the entire tube + sail lie 100% FLAT on the tile when sliding!
        const tower = prismFold(fp, {
          h, roof: 'pyramid', roofH: 1.65, center: false, paper, seed: 230 + idx * 17,
          thickness: CARD_T, edgeWidth: 0.06, paints: ART_DESERT.windmillPaints(), print: { pxPerUnit: 34, effects: 1 },
        });
        // Mount spinning 4-blade sail hub right on the front wall (z = +0.075 flat -> +0.185 open: zero clipping!)
        const sailHub = new THREE.Group();
        sailHub.position.set(0, h * 0.78, 0.075);
        const sailMesh = makeCard(sailPts, { materials: sailMats, thickness: 0.042 });
        sailHub.add(sailMesh);
        tower.add(sailHub);
        const origFollow = tower.userData.follow;
        tower.userData.follow = (p) => {
          origFollow(p);
          const k = Math.min(1, Math.max(0, p));
          sailHub.position.z = 0.075 + 0.11 * k;
        };
        movers.push((t) => {
          const p = tower.parent ? Math.max(0, 1 - Math.abs(tower.parent.rotation.x) / (Math.PI * 0.5)) : 1;
          sailHub.rotation.z = p > 0.75 ? (t * 1.15 * speedDir + idx * 1.2) : (0.785);
        });
        // Fold forward (+1) so sails face NW toward camera when standing AND tower lays neatly inward across the tile when flat!
        addPiece(tileObj, { lx, lz, yaw, node: tower, isBox: true, forceFoldSign: 1, width: 6.2, height: h + 1.7, flatLen: h + 3.2, flatHW: 3.6, name: `windmill_${idx}` });
      };
      // Both windmills stand cleanly behind the road (south side, framing the central oasis pool) with spinning sails facing the camera!
      buildWindmill( 5.8, 5.4, -2.75, 5.3,  1.00, 0);
      buildWindmill(-5.2, 5.8, -2.92, 4.8, -0.88, 1);

      // Stepped V-Fold Sand Dunes, Date Palms, Striped Caravan Tents & Flowering Cacti!
      const duneA = cachedCard('ds_duneA', () => ART_DESERT.dune(r, 5.8, 3.2, W_PAL.sandMid), { cross: true });
      const duneB = cachedCard('ds_duneB', () => ART_DESERT.dune(r, 5.0, 2.7, W_PAL.duneDeep), { cross: true });
      const palm = cachedCard('ds_palm', () => ART_DESERT.palm(r, 6.8), { cross: true });
      const tent = cachedCard('ds_tent', () => ART_DESERT.tent(r, 3.7), { cross: true });
      const cactus = cachedCard('ds_cactus', () => ART_DESERT.cactus(r, 4.4), { cross: true });

      for (const [lx, lz, yw, i] of [[-5.6, -7.4, 0.2, 0], [1.4, -7.8, -0.3, 1], [7.6, -7.2, -0.45, 0], [-0.2, 8.6, 3.1, 1], [-9.2, -6.2, 0.5, 1]]) {
        const v = i % 2 === 0 ? duneA : duneB;
        addPiece(tileObj, { lx, lz, yaw: yw, pts: v.pts, materials: v.materials, cross: 'V' });
      }
      for (const [lx, lz, sc] of [[8.8, 4.2, 1.06], [1.6, 6.6, 1.02], [-2.0, 7.2, 0.96], [8.8, -5.0, 1.00], [-8.8, 5.4, 0.94]]) {
        addPiece(tileObj, { lx, lz, yaw: r() * 6.28, pts: palm.pts, materials: palm.materials, cross: true, scale: sc, sway: 0.75 });
      }
      for (const [lx, lz, sc] of [[-1.8, -4.8, 1.0], [4.8, -4.6, 0.96], [0.4, 4.2, 0.92], [-8.8, -3.4, 0.90]]) {
        addPiece(tileObj, { lx, lz, yaw: 0.4, pts: tent.pts, materials: tent.materials, cross: true, scale: sc });
      }
      for (const [lx, lz, sc] of [[8.8, -2.9, 0.96], [-5.2, -3.8, 1.02], [4.2, 3.2, 0.90], [-8.8, 3.4, 0.98], [-2.8, 4.6, 0.88]]) {
        addPiece(tileObj, { lx, lz, yaw: r() * 6.28, pts: cactus.pts, materials: cactus.materials, cross: true, scale: sc });
      }
    }

    // ------------------------------------------------------------------
    // WORLD 4 (-1, -1): AURORA CRYSTAL SPIRE (极光晶石) — Road curves East(+12,0) -> South(0,+12)
    // ------------------------------------------------------------------
    else if (tile.id === 'aurora') {
      // Sweeping Monumental Aurora Paper Ribbon Sails arching around the outer NW rim!
      const [ribPts, ribPaint] = ART_AURORA.auroraRibbon(r, 8.2, 6.4);
      const ribMats = makeCard(ribPts, { paint: ribPaint, paper, seed: 241, thickness: CARD_T, edgeWidth: 0.065, pxPerUnit: 34, back: false, effects: 1 }).material;
      addPiece(tileObj, { lx: -4.2, lz: -6.4, yaw: 0.48, pts: ribPts, materials: ribMats, sway: 0.35, name: 'auroraRibbonN' });
      addPiece(tileObj, { lx: -6.4, lz:  2.2, yaw: 1.42, pts: ribPts, materials: ribMats, scale: 0.88, sway: 0.35, name: 'auroraRibbonW' });

      // Towering Faceted Glowing Crystal Spire Clusters (dense crystalline cathedral!)
      const crys = [0, 1, 2].map((v) => cachedCard(`au_crys_${v}`, () => ART_AURORA.crystalCluster(r, 6.8 + v * 0.55, v), { cross: true }));
      const mound = cachedCard('au_mound', () => [makeMound(r, 4.4, 2.2, 6, 0.14), paintFoliageMound(W_PAL.stoneWarm, W_PAL.quartz, W_PAL.auroraMint, W_PAL.auroraTeal, { blades: false, glowDots: true })], {});

      fillClusters(tileObj, r, [
        [5.6, -7.2, 1.08], [6.4, 6.2, 1.06], [-8.4, -8.2, 1.04], [-0.4, -8.4, 0.96],
        [-8.6, 7.6, 1.02], [4.4, 3.8, 0.94], [8.8, 3.8, 0.96], [8.6, -5.2, 0.92], [-7.4, -2.4, 0.96],
        [-5.2, 8.4, 0.94], [8.6, 8.4, 0.92], [1.8, 8.4, 0.90],
      ], (lx, lz, sc, yw, i) => {
        const v = crys[i % crys.length];
        addPiece(tileObj, { lx, lz, yaw: 0.38 + i * 0.62, pts: v.pts, materials: v.materials, cross: true, scale: sc });
      }, { margin: 2.9, maxCount: 14 });

      for (const [lx, lz] of [[3.2, -4.4], [8.4, -8.6], [-4.8, 5.2], [-9.0, -5.2], [5.8, -3.4], [4.8, 8.8]]) {
        if (roadOk(tile, lx, lz, 2.5)) {
          addPiece(tileObj, { lx, lz, yaw: Math.atan2(lx, lz) + 0.35, pts: mound.pts, materials: mound.materials, cross: 'half' });
        }
      }
    }

    // ------------------------------------------------------------------
    // WORLD 5 (-1, 0): SKY LANTERNS (天灯) — Straight North(0,-12) -> South(0,+12)
    // Tracking camera sits West-South (lx < 0) looking East! Keep foreground (west) airy & put grand pagoda on East backdrop!
    // ------------------------------------------------------------------
    else if (tile.id === 'lanterns') {
      // Grand Stepped Festival Pagoda on the sunlit East courtyard backdrop (unobstructed hero view!)
      const [pagPts, pagPaint] = ART_LANTERNS.pagoda(r, 8.2);
      addPiece(tileObj, { lx: 6.4, lz: -3.2, yaw: -1.45, pts: pagPts, paint: pagPaint, cross: true, name: 'festivalPagoda' });
      // Companion Festival Pagoda Pavilion on the South-East corner!
      addPiece(tileObj, { lx: 6.8, lz: 6.2, yaw: -1.75, pts: pagPts, paint: pagPaint, cross: true, scale: 0.78, name: 'festivalPagodaSE' });

      // Festive Red Lantern Archway Gate on the North-West courtyard!
      const [archPts, archPaint] = ART_LANTERNS.lanternArch(r, 5.4, 5.8);
      addPiece(tileObj, { lx: -6.4, lz: -5.4, yaw: 1.45, pts: archPts, paint: archPaint, name: 'lanternArch' });

      // 13 Large Glowing Floating Paper Sky Lanterns at staggered majestic heights (5.2 - 8.4!), gently bobbing!
      const lans = [0, 1, 2].map((v) => cachedCard(`ln_sky_${v}`, () => ART_LANTERNS.skyLantern(r, 5.8 + v * 1.15, 0.96 + v * 0.08, v), { cross: true }));
      const lanternSlots = [
        [-6.4, -8.8, 0], [5.8, -8.2, 1], [-6.8, 7.6, 2], [3.8, 8.4, 0],
        [-4.2, -3.6, 2], [3.8, -5.4, 0], [-4.4, 4.4, 1], [3.8, 3.6, 2],
        [8.8, -6.2, 1], [-8.8, -1.6, 0], [8.8, 1.8, 2], [-8.6, 4.8, 1], [-5.2, 0.8, 2],
      ];
      lanternSlots.forEach(([lx, lz, v], idx) => {
        if (!roadOk(tile, lx, lz, 2.75)) return;
        const lv = lans[v % lans.length];
        addPiece(tileObj, {
          lx, lz, yaw: 0.35 + idx * 0.55, pts: lv.pts, materials: lv.materials, cross: true,
          sway: 0.65, bobAmp: 0.16, bobRate: 1.2 + (idx % 4) * 0.25, bobPhase: idx * 1.3,
        });
      });

      // Decorative courtyard glowing flower-lantern planters along borders (3D half-cross -> zero edge-on slivers!)
      const planter = cachedCard('ln_planter', () => [makeMound(r, 4.2, 2.2, 7), paintFoliageMound(W_PAL.lanternRed, W_PAL.lanternAmber, W_PAL.lanternGlow, W_PAL.brass, { blades: false, glowDots: true })], {});
      for (const [lx, lz] of [[-8.6, 2.2], [8.8, -9.0], [-8.6, 9.0], [8.8, 9.0], [-9.0, -8.8], [4.2, -0.4], [-4.2, 7.8]]) {
        if (roadOk(tile, lx, lz, 2.55)) {
          addPiece(tileObj, { lx, lz, yaw: Math.atan2(lx, lz) + 0.4, pts: planter.pts, materials: planter.materials, cross: 'half' });
        }
      }
    }

    // ------------------------------------------------------------------
    // WORLD 6 (-1, 1): CORAL REEF FLOOR (珊瑚海底) — Road curves North(0,-12) -> East(+12,0)
    // ------------------------------------------------------------------
    else if (tile.id === 'reef') {
      // TWO Giant Scalloped Pearl Clam Showpieces cradling glowing pearls!
      const [clamPts, clamPaint] = ART_REEF.pearlClam(r, 4.6, 3.4);
      const clamMats = makeCard(clamPts, { paint: clamPaint, paper, seed: 261, thickness: CARD_T, edgeWidth: 0.065, pxPerUnit: 38, back: false, effects: 1 }).material;
      addPiece(tileObj, { lx: -5.4, lz: 5.4, yaw: 0.82, pts: clamPts, materials: clamMats, cross: 'half', name: 'pearlClamSW' });
      addPiece(tileObj, { lx:  5.4, lz: -5.4, yaw: -2.25, pts: clamPts, materials: clamMats, cross: 'half', scale: 0.92, name: 'pearlClamNE' });

      // Lush Giant Branching Coral Fans (dense reef garden!), Towering Kelp & Broadside Bobbing Striped Fish!
      const corals = [0, 1, 2].map((v) => cachedCard(`rf_cor_${v}`, () => ART_REEF.coralFan(r, 5.4 + v * 0.65, v), { cross: true }));
      const kelp = cachedCard('rf_kelp', () => ART_REEF.kelp(r, 7.2), { cross: true });
      const fish0 = cachedCard('rf_fish0', () => ART_REEF.reefFish(r, 3.8, 0), {});
      const fish1 = cachedCard('rf_fish1', () => ART_REEF.reefFish(r, 4.2, 1), {});
      const anemone = cachedCard('rf_anem', () => [makeMound(r, 4.2, 2.1, 8, 0.22), paintFoliageMound(W_PAL.coralPink, W_PAL.coralGold, W_PAL.cream, W_PAL.lagoonTeal)], {});

      fillClusters(tileObj, r, [
        [7.4, -7.2, 1.06], [-8.2, -5.8, 1.02], [-1.2, 8.2, 1.05], [5.8, 6.8, 1.02],
        [-8.6, 1.4, 0.98], [8.8, -4.4, 0.96], [-8.2, 8.6, 1.00], [8.6, 5.8, 0.96],
        [-4.2, -8.4, 0.94], [2.4, 8.4, 0.96], [8.8, 8.4, 0.92],
      ], (lx, lz, sc, yw, i) => {
        const v = corals[i % corals.length];
        addPiece(tileObj, { lx, lz, yaw: 0.35 + i * 0.58, pts: v.pts, materials: v.materials, cross: true, scale: sc, sway: 0.45 });
      }, { margin: 2.9, maxCount: 14 });

      for (const [lx, lz, sc] of [[-7.6, -8.4, 1.05], [4.0, -8.6, 1.0], [-9.0, 5.4, 0.96], [1.2, 8.8, 0.98], [8.8, -8.6, 0.94], [-8.8, -2.0, 0.94]]) {
        if (roadOk(tile, lx, lz, 2.7)) {
          addPiece(tileObj, { lx, lz, yaw: 0.4 + lx * 0.1, pts: kelp.pts, materials: kelp.materials, cross: true, scale: sc, sway: 0.95 });
        }
      }
      // Orient swimming fish broadside-3/4 toward camera so ZERO fish reads as a thin edge!
      for (const [lx, lz, i, yw] of [[3.6, -4.4, 0, -0.55], [-4.8, -4.8, 1, -0.35], [-4.8, 1.4, 0, 0.65], [3.6, 4.6, 1, 0.55], [7.8, 8.4, 0, 0.45], [-6.8, -7.2, 1, -0.45]]) {
        if (roadOk(tile, lx, lz, 2.55)) {
          const fv = i % 2 === 0 ? fish0 : fish1;
          addPiece(tileObj, { lx, lz, yaw: yw, pts: fv.pts, materials: fv.materials, bobAmp: 0.14, bobRate: 2.0 + i * 0.3, bobPhase: i * 1.1 });
        }
      }
      for (const [lx, lz] of [[-5.2, 9.0], [7.6, -3.2], [-9.0, -3.2], [0.8, 5.4], [5.8, -8.4]]) {
        if (roadOk(tile, lx, lz, 2.45)) {
          addPiece(tileObj, { lx, lz, yaw: Math.atan2(lx, lz) + 0.35, pts: anemone.pts, materials: anemone.materials, cross: 'half', sway: 0.5 });
        }
      }
    }

    // ------------------------------------------------------------------
    // WORLD 7 (0, 1): BAMBOO & HOT-AIR BALLOONS (翠竹热气球) — Straight West(-12,0) -> East(+12,0)
    // ------------------------------------------------------------------
    else if (tile.id === 'bamboo') {
      // 6 Grand Striped Paper Hot-Air Balloons soaring on both sides of the bamboo valley road!
      const bV = [0, 1, 2].map((v) => cachedCard(`bm_bal_${v}`, () => ART_BAMBOO.hotAirBalloon(r, 7.6 + v * 0.55, v), { cross: true }));
      const balloonSpots = [
        [-4.8, -6.2, 0], [5.4, -6.0, 1], [-5.2, 6.2, 2], [5.6, 6.4, 0], [-0.4, -8.4, 2], [9.2, 7.2, 1],
      ];
      balloonSpots.forEach(([lx, lz, v], idx) => {
        const bv = bV[v];
        addPiece(tileObj, {
          lx, lz, yaw: 0.35 + idx * 0.65, pts: bv.pts, materials: bv.materials, cross: true,
          sway: 0.55, bobAmp: 0.22, bobRate: 1.05 + idx * 0.18, bobPhase: idx * 1.5, name: `balloon_${idx}`,
        });
      });

      // Bamboo Launch Gazebo boxFold (set cleanly back from road foreground!)
      const gaz = boxFold({ w: 4.0, d: 3.0, wallH: 2.9, roofH: 1.7, paper, seed: 271, thickness: CARD_T, edgeWidth: 0.06, paints: ART_BAMBOO.gazeboPaints(), print: { pxPerUnit: 34, effects: 1 } });
      addPiece(tileObj, { lx: 0.2, lz: 7.0, yaw: 3.10, node: gaz, isBox: true, width: 4.4, height: 4.6, flatLen: 5.5, flatHW: 3.2, name: 'bambooGazebo' });

      // Dense Groves of Towering Lush Jade Bamboo Clumps!
      const bams = [0, 1].map((v) => cachedCard(`bm_clump_${v}`, () => ART_BAMBOO.bambooClump(r, 7.2 + v * 0.8, v), { cross: true }));
      const bmMound = cachedCard('bm_mound', () => [makeMound(r, 4.4, 2.2, 7), paintFoliageMound(W_PAL.bambooGreen, W_PAL.bambooLight, W_PAL.balloonCream, W_PAL.balloonGold)], {});

      fillClusters(tileObj, r, [
        [-9.0, -7.4, 1.06], [1.8, -7.6, 1.06], [9.0, -7.4, 1.04], [-9.0, 7.2, 1.04],
        [8.4, 3.6, 1.00], [-9.2, -3.6, 0.94], [9.2, -3.6, 0.96], [-9.2, 3.8, 0.94],
        [-3.4, 8.6, 0.96], [3.6, 8.6, 0.96], [-4.2, -8.8, 0.94],
      ], (lx, lz, sc, yw, i) => {
        const v = bams[i % bams.length];
        addPiece(tileObj, { lx, lz, yaw: 0.3 + i * 0.55, pts: v.pts, materials: v.materials, cross: true, scale: sc, sway: 0.80 });
      }, { margin: 2.9, maxCount: 14 });

      for (const [lx, lz] of [[-2.4, -3.8], [2.6, -3.8], [-2.8, 4.0], [3.2, 4.0], [0.2, -4.4]]) {
        if (roadOk(tile, lx, lz, 2.55)) {
          addPiece(tileObj, { lx, lz, yaw: Math.atan2(lx, lz) + 0.3, pts: bmMound.pts, materials: bmMound.materials, cross: 'half', sway: 0.55 });
        }
      }
    }

    // ------------------------------------------------------------------
    // WORLD 8 (1, 1): STARLIGHT CLOCKWORK GEARS (星光齿轮) — Finale Plaza! Road: West(-12,0) -> (+2.5,0)
    // ------------------------------------------------------------------
    else if (tile.id === 'starlight') {
      // Grand Celestial Observatory Prism Tower on the East-North grand backdrop (center: false -> 100% flat when sliding!)
      const obs = prismFold(shape.ngon(8, 2.05), {
        h: 4.5, roof: 'pyramid', roofH: 2.3, center: false, paper, seed: 281,
        thickness: CARD_T, edgeWidth: 0.06, paints: ART_STARLIGHT.observatoryPaints(), print: { pxPerUnit: 36, effects: 1 },
      });
      addPiece(tileObj, { lx: 5.8, lz: -5.4, yaw: -0.55, node: obs, isBox: true, width: 6.4, height: 6.8, flatLen: 7.4, flatHW: 4.0, name: 'celestialObservatory' });

      // THREE Monumental Clockwork Gear Towers with REAL MESHING SPINNING BRASS GEARS!
      const gBig   = cachedCard('st_g12', () => ART_STARLIGHT.gearDisc(12, 2.05, W_PAL.starBrass), {});
      const gSmall = cachedCard('st_g8',  () => ART_STARLIGHT.gearDisc(8,  1.38, W_PAL.starCopper), {});
      const gGold  = cachedCard('st_g10', () => ART_STARLIGHT.gearDisc(10, 1.75, W_PAL.starGold), {});
      const [twrPts, twrPaint] = ART_STARLIGHT.gearTower(r, 7.0);

      const addGearTower = (lx, lz, yaw, idx) => {
        const rec = addPiece(tileObj, { lx, lz, yaw, pts: twrPts, paint: twrPaint, cross: 'half', flatLen: 7.6, flatHW: 3.3, name: `gearTower_${idx}` });
        const p1 = new THREE.Group(); p1.position.set(-0.62, 3.60, 0.06);
        p1.add(makeCard(gBig.pts, { materials: gBig.materials, thickness: 0.042 }));
        const p2 = new THREE.Group(); p2.position.set(1.56, 5.54, 0.105);
        p2.add(makeCard(gSmall.pts, { materials: gSmall.materials, thickness: 0.042 }));
        rec.node.add(p1, p2);
        const origFollow = rec.node.userData.follow;
        rec.node.userData.follow = (p) => {
          if (origFollow) origFollow(p);
          const k = Math.min(1, Math.max(0, p));
          p1.position.z = 0.055 + 0.095 * k;
          p2.position.z = 0.102 + 0.125 * k;
        };
        movers.push((t) => {
          const w1 = t * 0.72 * (idx % 2 === 0 ? 1 : -1);
          p1.rotation.z = w1;
          p2.rotation.z = -w1 * (12 / 8) + 0.22; // exact inverse meshing tooth ratio!
        });
      };
      addGearTower(-3.6, -6.2,  0.30, 0);
      addGearTower( 5.4,  5.6, -2.55, 1);
      addGearTower(-5.2,  6.2,  2.65, 2);

      // Standalone Rotating Celestial Orrery Gear Arch on the Far East Plaza!
      const [gArchPts, gArchPaint] = ART_STARLIGHT.gearTower(r, 5.8);
      const orrRec = addPiece(tileObj, { lx: 7.8, lz: 0.2, yaw: -1.45, pts: gArchPts, paint: gArchPaint, cross: true, flatLen: 6.4, flatHW: 2.2, name: 'orreryPillar' });
      const p3 = new THREE.Group(); p3.position.set(0, 3.6, 0.06);
      p3.add(makeCard(gGold.pts, { materials: gGold.materials, thickness: 0.042 }));
      orrRec.node.add(p3);
      const orrFollow = orrRec.node.userData.follow;
      orrRec.node.userData.follow = (p) => {
        if (orrFollow) orrFollow(p);
        p3.position.z = 0.06 + 0.16 * Math.min(1, Math.max(0, p));
      };
      movers.push((t) => { p3.rotation.z = -t * 0.95; });

      // Crescent Moon & Starlight Pillars ringing the grand finale square!
      const cres = cachedCard('st_cres', () => ART_STARLIGHT.crescentPillar(r, 6.2), { cross: true });
      const starBush = cachedCard('st_bush', () => [makeMound(r, 4.2, 2.1, 7), paintFoliageMound(W_PAL.starNavy, '#566886', W_PAL.starGold, W_PAL.starCream, { blades: false, glowDots: true })], {});

      fillClusters(tileObj, r, [
        [-8.6, 5.4, 1.02], [-0.4, 7.8, 1.06], [-8.4, -5.8, 1.00], [1.4, -7.8, 1.02],
        [8.8, 8.6, 0.94], [-8.8, 8.8, 0.92], [8.8, -8.2, 0.94], [-8.8, -8.8, 0.92],
      ], (lx, lz, sc, yw, i) => {
        addPiece(tileObj, { lx, lz, yaw: 0.4 + i * 0.55, pts: cres.pts, materials: cres.materials, cross: true, scale: sc });
      }, { margin: 2.9, maxCount: 10 });

      for (const [lx, lz] of [[-5.6, 3.6], [2.4, 4.8], [-5.2, -3.8], [2.8, -4.4], [8.8, -4.2], [8.8, 4.2]]) {
        if (roadOk(tile, lx, lz, 2.55)) {
          addPiece(tileObj, { lx, lz, yaw: Math.atan2(lx, lz) + 0.35, pts: starBush.pts, materials: starBush.materials, cross: 'half' });
        }
      }
    }
  }

  // ---- Deterministic Per-Frame Update ----
  function update(time, dt) {
    // 1. Update every tile's flat-slide position, flush-lift Y, skirt scale, and exit-wall clearance
    for (let k = 0; k < tiles.length; k++) {
      const st = tileStateAt(k, time);
      const { board } = tiles[k];
      board.group.visible = st.visible;
      board.group.position.set(st.x, st.yTop, st.z);
      board.skirtGroup.scale.y = Math.max(0.03, (st.yTop - 0.028) / (TILE_TOP_SETTLED - 0.028));

      // Hide exit-side lower skirt while the next tile k+1 is actively sliding out from underneath k!
      const exitDir = TILES[k].exit;
      if (exitDir && k + 1 < tiles.length) {
        const nextSt = tileStateAt(k + 1, time);
        board.walls[exitDir].visible = !nextSt.visible || nextSt.u >= 0.99;
      }
    }

    // 2. Trigger & step every pop-up piece's FlapSpring + smooth flatLift-to-flush + wind sway + gentle bob
    for (let i = 0; i < allPieces.length; i++) {
      const rec = allPieces[i];
      if (!rec.triggered && time >= rec.triggerT) {
        rec.triggered = true;
        rec.hinge.set(1, 0);
      }
      const p = rec.hinge.update(dt);
      // Smoothly drop flat-clearance lift to 0.000 as card stands up (by p = 0.38 -> 100% flush on tile!)
      const liftY = rec.baseFlatLift * Math.max(0, 1 - Math.max(0, p) * 2.6);
      // Gentle bobbing for floating lanterns / hot-air balloons / reef fish ONLY once upright
      const bobY = (rec.bobAmp > 0 && p > 0.85) ? rec.bobAmp * Math.sin(time * rec.bobRate + rec.bobPhase) * Math.min(1, (p - 0.85) / 0.15) : 0;
      rec.hinge.group.position.y = liftY + bobY;

      if (rec.sway > 0 && p > 0.75) {
        rec.hinge.sway = windSway(time, rec.wx, rec.wz, { amp: 1.45 * rec.sway, heroHeight: 3.8 });
      } else {
        rec.hinge.sway = 0;
      }
    }

    // 3. Drive animated world movers (windmill sails, meshing brass gears, compass pointer!)
    for (let i = 0; i < movers.length; i++) movers[i](time, dt);
  }

  function reset() {
    for (let i = 0; i < allPieces.length; i++) {
      const rec = allPieces[i];
      rec.triggered = false;
      rec.hinge.reset(0);
      rec.hinge.group.position.y = rec.baseFlatLift;
    }
    update(0, 0);
  }

  /** Automated 3D geometric verification: measures REAL world-space Box3 of EVERY flat-folded piece at p=0! */
  function verifyFlatBounds() {
    reset();
    const issues = [];
    const lidBottom = TILE_TOP_SETTLED - 0.028; // 0.372 — underside of parent tile lid
    const maxFlatLocalY = lidBottom - TILE_TOP_SLIDE - 0.032; // <= 0.300 guarantees ZERO poke-through!
    const tmpBox = new THREE.Box3();
    for (let k = 0; k < tiles.length; k++) {
      const { board, pieces } = tiles[k];
      const wasVis = board.group.visible;
      board.group.visible = true;
      board.group.position.set(0, 0, 0);
      board.group.updateMatrixWorld(true);
      for (const rec of pieces) {
        tmpBox.setFromObject(rec.hinge.group);
        const maxXZ = Math.max(Math.abs(tmpBox.min.x), Math.abs(tmpBox.max.x), Math.abs(tmpBox.min.z), Math.abs(tmpBox.max.z));
        if (maxXZ > TILE_SIZE * 0.5 - 0.02) {
          issues.push({ name: rec.name, tile: rec.tileIndex, kind: 'overhang', maxXZ: +maxXZ.toFixed(2), limit: +(TILE_SIZE * 0.5 - 0.02).toFixed(2) });
        }
        if (rec.tileIndex > 0 && tmpBox.max.y > maxFlatLocalY) {
          issues.push({ name: rec.name, tile: rec.tileIndex, kind: 'height', realMaxY: +tmpBox.max.y.toFixed(3), limit: +maxFlatLocalY.toFixed(3) });
        }
        if (tmpBox.min.y < -0.025) {
          issues.push({ name: rec.name, tile: rec.tileIndex, kind: 'sink', minY: +tmpBox.min.y.toFixed(3) });
        }
      }
      board.group.visible = wasVis;
    }
    reset();
    return { ok: issues.length === 0, totalPieces: allPieces.length, issues };
  }

  reset();
  return { tiles, allPieces, update, reset, verifyFlatBounds };
}
