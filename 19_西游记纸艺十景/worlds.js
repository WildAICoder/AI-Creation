// worlds.js — All 10 classic Journey to the West 3D papercraft worlds (post-assembly full-team pilgrimage!)
// Each builder creates:
//   1. Custom tile ground print (roads, rivers, courtyards, ember cracks, lotus plazas)
//   2. High-density, large-scale 3D papercraft landmarks & flanking clusters (strictly clear of the road!)
//   3. Subtle visual-magic animations (waving palm fan & dipping flames, spinning Dharma halo, unfolding sutra, etc.)
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, boxFold, prismFold, layeredCard, platform } from 'papercraft/lib/paperkit-3d.js';
import {
  C, arcPts, rrectPts, snapBase, chineseRoofPts, gateFacadePts, pagodaOutline,
  cragPts, sacredTreePts, twistedPinePts, cloudPts, gourdPts, palmFanPts,
  flameWavePts, waveStripPts, caveArchPts, tianzhuDomePts, lotusClusterPts,
  paintTempleFacade, paintPagoda, paintSacredTree, paintCrag, paintGnarledPine,
  paintCloud, paintWave, paintFlame, paintLantern, paintBanner, drawTileRoad,
} from './palette.js';
import { buildScenePlaque, buildNpcPuppet, buildInteractiveProp } from './npcs.js';

const PI = Math.PI;
const D = P2.draw2;

/** Smooth proximity weight [0..1] peaking as the pilgrimage party travels through this tile. */
function partyNear(partyPos, tc, inner = 4.5, span = 14.0) {
  const dist = Math.hypot(partyPos.x - tc.x, partyPos.z - tc.z);
  const u = Math.max(0, Math.min(1, 1 - (dist - inner) / span));
  return u * u * (3 - 2 * u);
}

/** Add a papercraft NPC puppet onto a tile (auto inward-fold, pops upright cleanly with the tile). */
function placeNpc(tile, npc, { x, z, yaw = 0, forceBack = false, orderBias = 0.14, glow = false } = {}) {
  return tile.add(null, null, {
    node: npc.root, height: npc.height, x, z, yaw, level: true, forceBack, orderBias, glow,
  });
}

/** Add an in-world calligraphic scene signboard plaque onto a tile. */
function placePlaque(H, tile, title, sub, { x, z, yaw = 0, forceBack = false } = {}) {
  const pl = buildScenePlaque(H.paper, title, sub);
  return tile.add(null, null, {
    node: pl.node, height: pl.height, x, z, yaw, level: true, forceBack, orderBias: 0.06,
  });
}

// Shared small-scale helper shapes & painters for rich, non-repetitive ground dressing
function paintWashBg(g, W, H, rnd, cols) {
  for (let i = 0; i < 24; i++) {
    const x = rnd() * W, y = rnd() * H, r = 70 + rnd() * 140;
    const col = cols[Math.floor(rnd() * cols.length)];
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, P2.rgba(col, 0.28));
    gr.addColorStop(0.8, P2.rgba(col, 0.22));
    gr.addColorStop(1, P2.rgba(col, 0));
    g.fillStyle = gr;
    g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
}

function drawTornPoly(g, pts, X, Z, rnd, fill, fringe = 'rgba(252,245,230,0.68)', ppu = 28) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const [x0, z0] = pts[i], [x1, z1] = pts[(i + 1) % pts.length];
    const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(2, Math.ceil(L / 0.45));
    for (let k = 0; k < n; k++) {
      const t = k / n, j = (rnd() - 0.5) * 0.16;
      out.push([x0 + (x1 - x0) * t + j, z0 + (z1 - z0) * t + j]);
    }
  }
  g.beginPath();
  out.forEach(([x, z], i) => (i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z))));
  g.closePath();
  g.fillStyle = fill; g.fill();
  if (fringe) { g.strokeStyle = fringe; g.lineWidth = 0.14 * ppu; g.stroke(); }
}

function makeStoneLanternOutline(h = 2.6) {
  // Single connected cutout: base -> sturdy shaft overlapping both base & glowing firebox -> flared pagoda cap!
  return P2.fromDrawing((g) => {
    D.rect(g, -0.40, 0, 0.80, 0.30, 0.07);
    D.rect(g, -0.17, 0.16, 0.34, h * 0.56, 0.04);
    D.rect(g, -0.36, h * 0.50, 0.72, h * 0.32, 0.07);
    D.poly(g, [[-0.54, h * 0.74], [0, h], [0.54, h * 0.74]]);
  }, { w: 1.45, h: h + 0.30, name: 'stoneLantern' });
}

function makePalaceLanternPost(h = 3.6) {
  // Single connected cutout: base -> lacquer pole -> top arm -> solid hanging cord -> glowing orb -> connected tassel!
  return P2.fromDrawing((g) => {
    D.rect(g, -0.45, 0, 0.52, 0.24, 0.06);
    D.rect(g, -0.26, 0.14, 0.19, h * 0.84, 0.04);
    D.rect(g, -0.26, h * 0.86, 0.78, 0.14, 0.04);
    // Solid continuous hanging stem from arm down through lantern into tassel
    D.rect(g, 0.28, h * 0.36, 0.12, h * 0.56, 0.03);
    D.ell(g, 0.34, h * 0.60, 0.30, 0.38);
    D.ell(g, 0.34, h * 0.36, 0.12, 0.16);
  }, { w: 1.75, h: h + 0.35, name: 'palaceLanternPost' });
}

function makeBannerOutline(w = 1.4, h = 4.6) {
  return P2.fromDrawing((g) => {
    D.rect(g, -0.35, 0, 0.20, h * 0.96, 0.04);
    D.rect(g, -0.35, h * 0.84, w * 0.80, 0.14, 0.04);
    D.poly(g, [[-0.22, h * 0.88], [w * 0.48, h * 0.88], [w * 0.44, h * 0.34], [w * 0.13, h * 0.18], [-0.22, h * 0.34]]);
  }, { w: w + 1.2, h: h + 0.40, name: 'banner' });
}

function makeBushOutline(r, w = 3.2, h = 1.7) {
  return snapBase(P2.roughen(P2.shape.mound(r, { w, h, lobes: 6, depth: 0.18 }), r, { amp: 0.014 }));
}

function paintSimpleBush(col = C.sage, accent = C.goldLight) {
  return (P) => {
    const { box, r, U } = P, cx = (box.x0 + box.x1) / 2;
    P.gradient(P2.shade(col, 0.12), P2.shade(col, -0.14), 0.45);
    P.felt(0.85);
    const inner = P2.shape.mound(r, { w: box.w * 0.72, h: box.h * 0.68, lobes: 5, depth: 0.14 }).map(([x, y]) => [x + cx, y + box.y0]);
    P.layer(inner, P2.mix(col, C.cream, 0.32), { lip: 0.7, rim: 0.6, depth: 0.75 });
    P.layer((g) => {
      for (let i = 0; i < 6; i++) {
        const x = box.x0 + box.w * (0.16 + 0.68 * (i / 5)), y = box.y0 + box.h * (0.36 + (i % 2) * 0.24);
        P2.fillLeaf(g, x, y, U * 0.24, PI / 2 + (i - 2.5) * 0.25);
      }
    }, P2.shade(col, -0.25), { lip: 0.55, depth: 0.65 });
    P.layer((g) => {
      for (let i = 0; i < 4; i++) {
        const x = box.x0 + box.w * (0.22 + i * 0.18), y = box.y0 + box.h * (0.48 + (i % 2) * 0.18);
        g.beginPath(); g.arc(x, y, U * 0.06, 0, PI * 2); g.fill();
      }
    }, accent, { lip: 0.5, depth: 0.55 });
    P.innerShade(C.ink, { alpha: 0.26, blurPx: 7 });
  };
}

function paintStoneProp(col = C.stone) {
  return (P) => {
    P.gradient(P2.shade(col, 0.14), P2.shade(col, -0.14), 0.5);
    P.felt(0.85);
    P.marks('brick', { color: P2.shade(col, -0.35), alpha: 0.42, size: 0.10 });
    P.innerShade(C.ink, { alpha: 0.28, blurPx: 6 });
  };
}

// =================================================================================================================
// WORLD 0 (Tile 0): 五庄观人参果树 — Wuzhuang Taoist Temple & Giant Baby-Fruit Ginseng Tree
// =================================================================================================================
export function buildWorld0(H, tile, sPath) {
  const rnd = P2.rng(101);
  const paintGround = ({ g, W, H: Hc, ppu, X, Z, rnd: r }) => {
    paintWashBg(g, W, Hc, r, ['#e7e1c9', '#dde0c5', '#efe3c6']);
    // Courtyard stone paving on north side before Wuzhuang Temple
    drawTornPoly(g, [[-8.2, -9.2], [8.2, -9.2], [7.8, -3.0], [-7.8, -3.0]], X, Z, r, '#e4d8be', 'rgba(255,248,232,0.7)', ppu);
    // Painted Bagua octagon stone plaza medallion around the Ginseng Tree!
    const bx = X(3.6), bz = Z(-6.2), br = 2.6 * ppu;
    g.strokeStyle = P2.rgba(C.woodDark, 0.42); g.lineWidth = 3;
    g.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * PI * 2 + PI / 8;
      (i ? g.lineTo : g.moveTo).call(g, bx + Math.cos(a) * br, bz + Math.sin(a) * br);
    }
    g.closePath(); g.stroke();
    // Subtle pine needles & stone slabs
    drawTileRoad(g, sPath.localRoadPts(0), { width: 5.2, ppu, X, Z, rnd: r, color: C.road, edgeColor: C.roadEdge });
  };

  function populate() {
    // 1. GRAND WUZHUANG TAOIST TEMPLE GATE (folds cleanly North with forceBack so opening road stays 100% open & face-up!)
    const gate = gateFacadePts(7.8, 3.7, 2.0, 2.2, 2.2);
    tile.add(gate.pts, paintTempleFacade({
      wall: C.tileCream, pillar: C.vermilion, roof: C.pine, trim: C.gold, glow: true,
    }), { x: -4.2, z: -5.2, yaw: 0.12, glow: true, forceBack: true, orderBias: 0.05 });

    // Courtyard side wing pavilion (folded 3D boxFold!)
    const wing = boxFold({
      w: 3.6, d: 2.6, wallH: 2.3, roofH: 1.5, overhang: 0.25,
      ...tile.cardOpts(1, 0.9),
      paints: {
        front: paintTempleFacade({ wall: C.tileCream, pillar: C.wood, roof: C.pine, trim: C.gold, wallRatio: 0.98, plaque: false }),
        gable: paintStoneProp(C.tileCream),
        roof: (P) => { P.fill(C.pine); P.felt(0.7); P2.scallopTiles(P, P.box, { color: C.pine, rows: 4 }); },
      },
    });
    tile.add(null, null, { node: wing, height: 3.8, x: -7.8, z: -5.2, yaw: 0.32, forceBack: true, glow: true });

    // South-West Daoist garden study pavilion (balances foreground of Tile 0 in finale!)
    const swPav = boxFold({
      w: 3.2, d: 2.2, wallH: 1.9, roofH: 1.25, overhang: 0.22,
      ...tile.cardOpts(1, 0.88),
      paints: {
        front: paintTempleFacade({ wall: C.tileCream, pillar: C.vermilion, roof: C.pine, trim: C.gold, wallRatio: 0.98, plaque: false }),
        gable: paintStoneProp(C.tileCream),
        roof: (P) => { P.fill(C.pine); P.felt(0.7); P2.scallopTiles(P, P.box, { color: C.pine, rows: 4 }); },
      },
    });
    tile.add(null, null, { node: swPav, height: 3.2, x: -5.6, z: 7.4, yaw: 0.22, forceBack: true, glow: true });

    // 2. HERO CENTERPIECE: TOWERING GINSENG FRUIT SACRED TREE (人参果宝树) — folds cleanly North into courtyard!
    const treePts = sacredTreePts(rnd, { w: 6.6, h: 7.4, lobes: 9, canopy: 0.72, trunk: 0.22 });
    const treePaint = paintSacredTree({
      leaf: C.pine, accents: [C.sage, C.goldLight], trunk: C.woodDark,
      fruits: { color: '#f6d59a', count: 9, babyShape: true }, trunkTop: 0.28,
    });
    tile.add(treePts, treePaint, { x: 3.8, z: -4.4, yaw: 0.18, cross: true, forceBack: true, sway: 0.45, orderBias: 0.08 });

    // Bagua stone railing flanking the sacred tree base
    const railPts = P2.fromDrawing((g) => {
      D.rect(g, -2.6, 0, 5.2, 0.22, 0.04);
      D.rect(g, -2.6, 0.74, 5.2, 0.16, 0.04);
      for (let i = -2; i <= 2; i++) D.rect(g, i * 1.15 - 0.12, 0, 0.24, 1.05, 0.05);
    }, { w: 5.5, h: 1.2, name: 'baguaRail' });
    tile.add(railPts, paintStoneProp(C.stoneLight), { x: 3.8, z: -3.7, yaw: 0.05 });

    // Auspicious scroll clouds framing the sacred tree crown
    const cldPts = cloudPts(3.6, 1.5);
    const cldMat = tile.stamp(cldPts, paintCloud({ base: C.cream, accent: C.goldLight }));
    tile.add(cldPts, null, { materials: cldMat, x: 7.8, z: -8.0, yaw: -0.22, scale: 1.05, sway: 0.3 });
    tile.add(cldPts, null, { materials: cldMat, x: -0.2, z: -8.6, yaw: 0.14, scale: 0.92, sway: 0.3 });

    // Crane silhouettes & Taoist stone lanterns
    const crane = P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(C.woodDark); D.rect(g, -0.06, 0, 0.07, 0.85); D.rect(g, 0.06, 0, 0.07, 0.85);
      g.fillStyle = ink(C.cream); D.ell(g, 0, 1.02, 0.42, 0.26, -0.2);
      D.poly(g, [[0.18, 1.10], [0.34, 1.16], [0.46, 1.68], [0.30, 1.66]]);
      D.ell(g, 0.40, 1.72, 0.14, 0.11);
      g.fillStyle = ink(C.vermilion); D.ell(g, 0.38, 1.82, 0.07, 0.05);
      g.fillStyle = ink(C.gold); D.poly(g, [[0.50, 1.75], [0.80, 1.68], [0.50, 1.64]]);
      g.fillStyle = ink(C.ink, 'print'); D.ell(g, -0.28, 0.96, 0.18, 0.10, -0.4);
    }, { w: 1.7, h: 1.95, name: 'crane' });
    tile.add(crane[0], crane[1], { x: 0.2, z: -4.6, yaw: 0.35, scale: 0.95 });
    tile.add(crane[0], crane[1], { x: 7.4, z: -4.2, yaw: -0.45, scale: 0.88 });

    // Classical Chinese pine trees & lush bushes flanking both sides (high density!)
    const pine1 = twistedPinePts(4.0, 5.2, 1, false);
    const pine2 = twistedPinePts(3.8, 4.8, -1, false);
    tile.add(pine1, paintGnarledPine({ bark: C.woodDark, foliage: C.pine }), { x: 8.2, z: -5.8, yaw: -0.35, cross: true, sway: 0.5 });
    tile.add(pine2, paintGnarledPine({ bark: C.woodDark, foliage: C.pineDark }), { x: -8.4, z: 5.4, yaw: 0.28, cross: true, sway: 0.5 });
    tile.add(pine1, paintGnarledPine({ bark: C.woodDark, foliage: C.pine }), { x: 6.8, z: 6.4, yaw: -0.25, cross: true, scale: 0.82, sway: 0.5 });

    // South foreground framing: stone lanterns, bushes, garden rocks (lower height so party reads clearly!)
    const slPts = makeStoneLanternOutline(2.4);
    const slMat = tile.stamp(slPts, paintLantern({ body: C.stone, core: C.glow, cap: C.stoneDark }));
    for (const [lx, lz] of [[-7.6, -4.0], [0.2, 4.2], [-4.8, 4.6], [4.4, 4.3]]) {
      tile.add(slPts, null, { materials: slMat, x: lx, z: lz, yaw: 0.15, cross: true, scale: 0.95, glow: true });
    }
    const bushPts = makeBushOutline(rnd, 3.2, 1.65);
    const bushMat = tile.stamp(bushPts, paintSimpleBush(C.sage, C.peach));
    for (const [lx, lz, sc] of [[-7.6, 3.8, 0.95], [-2.2, 6.2, 1.1], [2.4, 6.8, 1.0], [8.4, 4.2, 0.9], [7.8, -3.6, 0.85], [-1.2, -5.6, 0.9]]) {
      tile.add(bushPts, null, { materials: bushMat, x: lx, z: lz, yaw: (rnd() - 0.5) * 0.4, scale: sc, sway: 0.65 });
    }
    // Garden scholar rocks
    const rkPts = cragPts(2.8, 2.2, 0.2, 11);
    const rkMat = tile.stamp(rkPts, paintCrag({ stone: C.stone, dark: C.rockDeep }));
    tile.add(rkPts, null, { materials: rkMat, x: -6.2, z: 7.4, yaw: 0.2, cross: 'half' });
    tile.add(rkPts, null, { materials: rkMat, x: 1.4, z: 8.2, yaw: -0.3, scale: 0.88, cross: 'half' });

    // 3. IN-WORLD CALLIGRAPHIC PLAQUE & ICONIC CHARACTERS: 镇元大仙 + 清风明月二道童迎宾献果!
    placePlaque(H, tile, '五庄观', '人参果树', { x: -0.8, z: -4.25, yaw: 0.22, forceBack: true });
    const zhenyuan = buildNpcPuppet(H.paper, {
      name: 'zhenyuan', height: 2.65, robe: '#597a6e', robeTrim: C.goldLight, sash: C.gold,
      hat: 'daoist', hatCol: C.gold, beard: true, armProp: 'whisk', armSide: 1,
    });
    const qingfeng = buildNpcPuppet(H.paper, {
      name: 'qingfeng', height: 2.02, robe: '#789b82', robeTrim: C.cream, sash: C.vermilion,
      hat: 'twobun', armProp: 'ginsengTray', armSide: -1,
    });
    const mingyue = buildNpcPuppet(H.paper, {
      name: 'mingyue', height: 2.02, robe: '#698a77', robeTrim: C.cream, sash: C.gold,
      hat: 'twobun', armProp: 'wave', armSide: 1,
    });
    const zyH = placeNpc(tile, zhenyuan, { x: -4.1, z: -3.95, yaw: 0.24, forceBack: true });
    const qfH = placeNpc(tile, qingfeng, { x: 1.5, z: -3.95, yaw: 0.14, forceBack: true });
    const myH = placeNpc(tile, mingyue,  { x: 5.5, z: -3.85, yaw: -0.22, forceBack: true });

    // Interactive hovering baby Ginseng Fruit bobbing joyfully from Qingfeng's jade tray!
    const floatFruit = buildInteractiveProp(H.paper, 'ginseng', 0.85);
    floatFruit.position.set(-0.35, 2.35, 0.22);
    qingfeng.bodyPivot.add(floatFruit);
    tile.addMover({
      reset() { zhenyuan.pose(); qingfeng.pose(); mingyue.pose(); floatFruit.position.y = 2.35; },
      update(t, dt, partyPos) {
        if (zyH.p < 0.85) return;
        const near = partyNear(partyPos, tile.tc, 5.0, 14.0);
        // Zhenyuan bows courteously & sweeps his horsetail whisk to greet Tang & disciples
        zhenyuan.pose({
          bob: Math.abs(Math.sin(t * 2.2)) * 0.05,
          bowX: 0.14 * near + Math.sin(t * 2.1) * 0.04,
          armZ: -0.22 + Math.sin(t * 3.6) * (0.24 + 0.22 * near),
        });
        // Qingfeng lifts the glowing Ginseng Fruit tray toward the passing party; Mingyue jumps & waves!
        qingfeng.pose({
          bob: Math.abs(Math.sin(t * 4.0)) * (0.06 + 0.10 * near),
          bowX: 0.12 * near,
          armZ: 0.18 * near + Math.sin(t * 3.8) * 0.18,
        });
        mingyue.pose({
          bob: Math.abs(Math.sin(t * 4.4 + 0.8)) * (0.07 + 0.14 * near),
          swayZ: Math.sin(t * 4.4) * 0.08 * near,
          armZ: -0.35 - Math.sin(t * 6.2) * (0.30 + 0.35 * near),
        });
        floatFruit.position.y = 2.28 + Math.sin(t * 4.5) * 0.14 + 0.28 * near;
        floatFruit.rotation.y = Math.sin(t * 2.6) * 0.35;
      },
    });
  }

  return { paintGround, populate };
}

// =================================================================================================================
// WORLD 1 (Tile 1): 白骨岭枯岩峭壁 — White Bone Ridge Crags, Gnarled Dead Pines, Cliff Pavilion & Mountain Mist
// =================================================================================================================
export function buildWorld1(H, tile, sPath) {
  const rnd = P2.rng(202);
  const paintGround = ({ g, W, H: Hc, ppu, X, Z, rnd: r }) => {
    paintWashBg(g, W, Hc, r, ['#dfd5c0', '#cfc3ad', '#e6dcc8']);
    // Rocky scree patches flanking the lonely mountain pass
    drawTornPoly(g, [[-9.8, -9.8], [9.8, -9.8], [9.2, -3.4], [-9.2, -3.4]], X, Z, r, '#d5c7af', 'rgba(248,242,228,0.6)', ppu);
    drawTornPoly(g, [[-9.5, 3.6], [9.5, 3.6], [9.8, 9.6], [-9.8, 9.6]], X, Z, r, '#d8cab4', 'rgba(248,242,228,0.6)', ppu);
    drawTileRoad(g, sPath.localRoadPts(1), { width: 5.0, ppu, X, Z, rnd: r, color: '#e2d2b5', edgeColor: '#b7a080' });
  };

  function populate() {
    // 1. TOWERING LAYERED CRAG PEAKS ON NORTH RIDGE (stark warm-ochre/ivory layered cliff sails!)
    const bigCrag1 = cragPts(6.6, 7.8, 0.28, 21);
    const bigCrag2 = cragPts(5.8, 6.8, -0.24, 22);
    const bonePeak = cragPts(4.6, 6.2, 0.14, 23);
    tile.add(bigCrag1, paintCrag({ stone: C.rockGray, dark: C.rockDeep, accent: C.cream, mist: true }), { x: -5.4, z: -7.4, yaw: 0.18, cross: 'half' });
    tile.add(bigCrag2, paintCrag({ stone: C.rockWarm, dark: C.ochreDark, accent: C.cream, mist: true }), { x: 4.8, z: -7.2, yaw: -0.22, cross: 'half' });
    // Pale ivory "White Bone" dramatic spire ridge behind north-west
    tile.add(bonePeak, paintCrag({ stone: '#dfd7c6', dark: '#9c907c', accent: C.cream, mist: true }), { x: -1.6, z: -7.8, yaw: 0.08, scale: 0.92, cross: 'half' });

    // Layered nested mountain sails (mechanisms.md sec 8)
    const midCrag = cragPts(4.4, 4.4, -0.20, 24);
    const midMat = tile.stamp(midCrag, paintCrag({ stone: C.rockWarm, dark: C.rockDeep }));
    tile.add(midCrag, null, { materials: midMat, x: -8.2, z: -4.8, yaw: 0.35, scale: 0.95 });
    tile.add(midCrag, null, { materials: midMat, x: 8.2, z: -4.8, yaw: -0.32, scale: 0.92 });
    tile.add(midCrag, null, { materials: midMat, x: -7.6, z: 6.8, yaw: 0.24, scale: 0.85, cross: 'half' });
    tile.add(midCrag, null, { materials: midMat, x: 6.8, z: 6.4, yaw: -0.28, scale: 0.88, cross: 'half' });

    // 2. LONELY MOUNTAIN-PASS ANCIENT CLIFF PAVILION (荒野古亭 — prominently overlooking pass IN FRONT of back crags!)
    const pav = boxFold({
      w: 3.6, d: 2.6, wallH: 2.3, roofH: 1.65, overhang: 0.34,
      ...tile.cardOpts(1, 0.92),
      paints: {
        front: paintTempleFacade({ wall: C.stoneLight, pillar: C.woodDark, roof: C.slate, trim: C.ochre, wallRatio: 0.98, plaque: false, glow: true }),
        gable: paintStoneProp(C.stoneLight),
        roof: (P) => { P.fill('#7c7668'); P.felt(0.8); P2.scallopTiles(P, P.box, { color: '#7c7668', rows: 4 }); },
      },
    });
    tile.add(null, null, { node: pav, height: 3.9, x: 0.8, z: -4.2, yaw: 0.14, forceBack: true, glow: true });

    // 3. GNARLED TWISTED DEAD PINES (苍劲古枯松) jutting dramatically from cliff edges!
    const dp1 = twistedPinePts(4.6, 5.6, 1, true);
    const dp2 = twistedPinePts(4.2, 5.0, -1, true);
    const dpPaint = paintGnarledPine({ bark: '#6d5542', dead: true });
    tile.add(dp1, dpPaint, { x: -4.2, z: -4.4, yaw: 0.22, cross: true, sway: 0.3 });
    tile.add(dp2, dpPaint, { x: 4.8, z: -4.5, yaw: -0.25, cross: true, sway: 0.3 });
    tile.add(dp1, dpPaint, { x: -3.2, z: 5.8, yaw: 0.30, cross: true, scale: 0.78, sway: 0.3 });
    tile.add(dp2, dpPaint, { x: 3.4, z: 5.4, yaw: -0.35, cross: true, scale: 0.74, sway: 0.3 });

    // 4. LAYERED SEMI-TRANSLUCENT CREAM PAPER MOUNTAIN MIST BANDS (层层米白纸雕山岚)
    const mistPts = cloudPts(5.2, 1.55);
    const mistMat = tile.stamp(mistPts, paintCloud({ base: '#f5efe2', accent: '#dfd4be' }));
    for (const [lx, lz, sc] of [[-5.8, -3.9, 1.0], [3.6, -3.8, 0.95], [0.2, 4.4, 0.9], [-6.8, 4.5, 0.85], [7.4, 4.4, 0.82]]) {
      tile.add(mistPts, null, { materials: mistMat, x: lx, z: lz, yaw: (rnd() - 0.5) * 0.25, scale: sc, sway: 0.4 });
    }

    // Dry grass tufts & rugged boulders along pass borders
    const dryTuft = makeBushOutline(rnd, 2.8, 1.4);
    const dryMat = tile.stamp(dryTuft, paintSimpleBush('#b69e74', C.cream));
    for (const [lx, lz] of [[-8.6, 3.8], [-1.6, 7.6], [2.4, 7.8], [8.8, 3.9], [2.2, -5.8], [-2.6, -6.2]]) {
      tile.add(dryTuft, null, { materials: dryMat, x: lx, z: lz, yaw: (rnd() - 0.5) * 0.4, sway: 0.6 });
    }

    // 5. IN-WORLD PLAQUE & DRAMATIC CHARACTER INTERACTION: 白骨夫人化身村姑献斋 + 背后白骨妖影现形 + 荒野老翁警示!
    placePlaque(H, tile, '白骨岭', '三打白骨精', { x: 5.2, z: 3.45, yaw: 0.22 });
    const baiguMaiden = buildNpcPuppet(H.paper, {
      name: 'baigu_maiden', height: 2.42, robe: '#efe3cd', robeTrim: C.peach, sash: '#c97e68',
      hat: 'maiden', hatCol: C.goldLight, armProp: 'basket', armSide: -1,
    });
    const baiguGhost = buildNpcPuppet(H.paper, {
      name: 'baigu_ghost', height: 2.55, robe: '#d8cfc0', robeTrim: '#7c7668', sash: '#5a534a',
      skin: '#f4eee2', hair: '#4a433d', hat: 'demon', hatCol: '#e5dcc8', armProp: 'claw', armSide: -1,
    });
    const ridgeElder = buildNpcPuppet(H.paper, {
      name: 'ridge_elder', height: 2.25, robe: '#a68258', robeTrim: C.cream, sash: C.woodDark,
      hat: 'elder', hatCol: C.wood, beard: true, armProp: 'staff', armSide: 1,
    });
    const bgH = placeNpc(tile, baiguMaiden, { x: -1.4, z: -3.10, yaw: 0.22 });
    const ghH = placeNpc(tile, baiguGhost,  { x: 2.0, z: -3.25, yaw: -0.14 });
    placeNpc(tile, ridgeElder, { x: 0.4, z: 3.75, yaw: 0.26 });

    tile.addMover({
      reset() { baiguMaiden.pose(); baiguGhost.pose(); ridgeElder.pose(); },
      update(t, dt, partyPos) {
        if (bgH.p < 0.85) return;
        const near = partyNear(partyPos, tile.tc, 3.5, 13.0);
        // Relates cleanly to party passing Eastbound: dx < 0 approaching -> maiden entices; dx > -1 -> Wukong strikes & she recoils!
        const dx = partyPos.x - tile.tc.x;
        const strike = Math.max(0, Math.min(1, (dx + 2.5) / 4.5)) * near;
        // Maiden leans forward offering basket, then recoils backward when Wukong swings his Golden Staff!
        baiguMaiden.pose({
          bob: Math.abs(Math.sin(t * 4.2)) * 0.08 * near,
          bowX: 0.24 * near * (1 - strike) - 0.30 * strike,
          swayZ: -0.22 * strike,
          armZ: (0.45 * near - 0.65 * strike) + Math.sin(t * 5.0) * 0.16,
          zOff: 0.38 * near * (1 - strike) - 0.35 * strike,
        });
        // Spectral White Bone shadow behind cliff lunges up baring claw as party enters, then trembles back!
        baiguGhost.pose({
          bob: 0.45 * near + Math.sin(t * 5.5) * 0.12 * near,
          bowX: 0.26 * near - 0.25 * strike,
          swayZ: Math.sin(t * 8.0) * 0.10 * near,
          armZ: 0.55 * near + Math.sin(t * 7.5) * 0.32 * near,
        });
        // Mountain elder vigorously shakes his warning cane toward the pilgrims
        ridgeElder.pose({
          bowX: -0.08 * near,
          armZ: -0.20 + Math.sin(t * 6.5) * (0.18 + 0.32 * near),
        });
      },
    });
  }

  return { paintGround, populate };
}

// =================================================================================================================
// WORLD 2 (Tile 2): 平顶山紫金葫芦 — Pingding Twin-Peak Gorge, Lotus Cave & Floating Giant Crimson-Gold Gourd
// =================================================================================================================
export function buildWorld2(H, tile, sPath) {
  const rnd = P2.rng(303);
  const paintGround = ({ g, W, H: Hc, ppu, X, Z, rnd: r }) => {
    paintWashBg(g, W, Hc, r, ['#e6d5b7', '#dcc6a0', '#eadcc2']);
    drawTornPoly(g, [[-9.6, -9.6], [9.6, -9.6], [9.4, -3.5], [-9.4, -3.5]], X, Z, r, '#d5ba92', 'rgba(252,244,228,0.65)', ppu);
    drawTileRoad(g, sPath.localRoadPts(2), { width: 5.2, ppu, X, Z, rnd: r, color: '#ebd9b8', edgeColor: '#c2a47a' });
  };

  function populate() {
    // 1. TWIN JAGGED GORGE PEAKS (奇险双峰峡谷) + LOTUS CAVE ENTRANCE (莲花洞洞门)
    const peakL = cragPts(6.4, 7.6, 0.25, 31);
    const peakR = cragPts(6.4, 7.8, -0.25, 32);
    tile.add(peakL, paintCrag({ stone: C.ochre, dark: C.ochreDark, accent: C.goldLight }), { x: -6.2, z: -7.2, yaw: 0.24, cross: 'half' });
    tile.add(peakR, paintCrag({ stone: C.ochre, dark: C.ochreDark, accent: C.goldLight }), { x: 6.2, z: -7.2, yaw: -0.24, cross: 'half' });

    // Stone Lotus Cave portal nestled on north cliff between peaks
    const cave = gateFacadePts(5.8, 3.6, 1.3, 2.4, 2.3);
    tile.add(cave.pts, paintTempleFacade({
      wall: C.rockWarm, pillar: C.lacquer, roof: C.ochreDark, trim: C.gold, wallRatio: 0.74, plaque: true, glow: true,
    }), { x: 0, z: -6.6, yaw: 0.04, glow: true });

    // 2. HERO CENTERPIECE: GIANT 3D CRIMSON-GOLD GOURD (巨型紫金红葫芦) cradled on golden cloud scrolls!
    // Built as a tall double-crossed sculptural gourd perched proudly on golden clouds behind the gorge pass!
    const gPts = gourdPts(4.0, 6.4);
    const paintGourd = (P) => {
      const { box, U } = P, cx = (box.x0 + box.x1) / 2;
      P.gradient('#c24634', '#7e2820', 0.45);
      P.felt(0.75);
      // Warm crimson-purple lustre highlight on lower & upper bulbs
      P.layer((g) => {
        g.beginPath(); g.ellipse(cx - box.w * 0.10, box.y0 + box.h * 0.30, box.w * 0.26, box.h * 0.18, -0.2, 0, PI * 2); g.fill();
        g.beginPath(); g.ellipse(cx - box.w * 0.08, box.y0 + box.h * 0.70, box.w * 0.20, box.h * 0.14, -0.2, 0, PI * 2); g.fill();
      }, '#d66044', { lip: 0.7, depth: 0.75 });
      // Imperial gilded waist band & lotus filigree collar
      P.layer((g) => {
        g.fillRect(box.x0, box.y0 + box.h * 0.49, box.w, box.h * 0.09);
        g.fillRect(box.x0, box.y0 + box.h * 0.89, box.w, box.h * 0.11);
      }, C.goldLight, { lip: 0.8, depth: 0.85, rim: 0.7 });
      // Swirling golden auspicious medallion on belly
      P.draw((g) => {
        g.strokeStyle = C.goldLight; g.lineWidth = U * 0.04;
        g.beginPath(); g.arc(cx, box.y0 + box.h * 0.30, box.w * 0.18, 0, PI * 2); g.stroke();
        g.fillStyle = C.glow;
        g.beginPath(); g.arc(cx, box.y0 + box.h * 0.30, box.w * 0.09, 0, PI * 2); g.fill();
      });
      P.glow((g) => {
        g.fillStyle = '#ffffff';
        g.beginPath(); g.arc(cx, box.y0 + box.h * 0.30, box.w * 0.09, 0, PI * 2); g.fill();
        g.fillRect(cx - box.w * 0.14, box.y0 + box.h * 0.90, box.w * 0.28, box.h * 0.08);
      });
      P.innerShade(C.ink, { alpha: 0.32, blurPx: 10 });
    };
    const gourdH = tile.add(gPts, paintGourd, { x: 0.0, z: -4.4, yaw: 0.22, cross: true, glow: true, orderBias: 0.10 });

    // Swirling golden cloud ribbons cradling the gourd
    const cldPts = cloudPts(4.2, 1.7);
    const cldMat = tile.stamp(cldPts, paintCloud({ base: C.goldLight, accent: C.cream }));
    tile.add(cldPts, null, { materials: cldMat, x: -3.4, z: -4.6, yaw: 0.22, sway: 0.4 });
    tile.add(cldPts, null, { materials: cldMat, x: 3.4, z: -4.6, yaw: -0.22, sway: 0.4 });

    // 3. VERMILION & GOLD DEMON-FORTRESS BANNERS (朱红与暖金妖寨幡旗) + STONE LANTERNS
    const bnPts = makeBannerOutline(1.6, 4.8);
    const bnMat = tile.stamp(bnPts, paintBanner({ cloth: C.vermilion, border: C.gold, emblem: C.goldLight }));
    for (const [lx, lz, yaw] of [[-4.8, -3.7, 0.2], [4.8, -3.7, -0.2], [-6.4, 4.2, 0.3], [6.4, 4.2, -0.3]]) {
      tile.add(bnPts, null, { materials: bnMat, x: lx, z: lz, yaw, sway: 0.95 });
    }

    // South foreground rocks, canyon cliffs & mountain shrubs
    const rkPts = cragPts(4.2, 3.8, 0.22, 35);
    const rkMat = tile.stamp(rkPts, paintCrag({ stone: C.ochre, dark: C.ochreDark }));
    for (const [lx, lz, sc] of [[-7.4, 6.6, 1.0], [-1.8, 7.2, 0.85], [4.2, 6.8, 0.95], [8.2, 5.4, 0.9]]) {
      tile.add(rkPts, null, { materials: rkMat, x: lx, z: lz, yaw: (rnd() - 0.5) * 0.5, scale: sc, cross: 'half' });
    }
    const slPts = makeStoneLanternOutline(2.4);
    const slMat = tile.stamp(slPts, paintLantern({ body: C.ochreDark, core: C.glow, cap: C.gold }));
    tile.add(slPts, null, { materials: slMat, x: -1.6, z: 4.2, cross: true, glow: true });
    tile.add(slPts, null, { materials: slMat, x: 2.8, z: 4.1, cross: true, glow: true });

    const pine = twistedPinePts(3.6, 4.4, 1, false);
    tile.add(pine, paintGnarledPine({ bark: C.woodDark, foliage: C.pineDark }), { x: -8.6, z: -4.2, yaw: 0.3, cross: true, sway: 0.45 });
    tile.add(pine, paintGnarledPine({ bark: C.woodDark, foliage: C.pineDark }), { x: 8.6, z: -4.2, yaw: -0.3, cross: true, sway: 0.45 });

    // 4. IN-WORLD PLAQUE & ICONIC CHARACTERS: 金角大王 + 银角大王驱动紫金葫芦 + 巡山小妖敲锣放哨!
    placePlaque(H, tile, '平顶山', '金角银角', { x: -4.2, z: 3.65, yaw: 0.24 });
    const jinjiao = buildNpcPuppet(H.paper, {
      name: 'jinjiao', height: 2.62, robe: '#cf9b3e', robeTrim: C.vermilion, sash: C.lacquer,
      hat: 'helmet', hatCol: C.gold, armProp: 'sword', propCol: C.goldLight, armSide: 1,
    });
    const yinjiao = buildNpcPuppet(H.paper, {
      name: 'yinjiao', height: 2.62, robe: '#8e9ea3', robeTrim: C.goldLight, sash: C.jade,
      hat: 'helmet', hatCol: '#d4dcde', armProp: 'flag', propCol: C.vermilion, armSide: -1,
    });
    const scoutDemon = buildNpcPuppet(H.paper, {
      name: 'scout_demon', height: 1.98, robe: '#b37a48', robeTrim: C.gold, sash: C.vermilion,
      hat: 'demon', hatCol: C.ochreDark, armProp: 'gong', armSide: 1,
    });
    const jjH = placeNpc(tile, jinjiao,    { x: -2.5, z: -3.35, yaw: 0.26 });
    placeNpc(tile, yinjiao,                { x:  2.5, z: -3.35, yaw: -0.22 });
    placeNpc(tile, scoutDemon,             { x:  0.0, z:  3.65, yaw: 0.20 });

    // Synchronized magical gourd surge + Golden/Silver Horn rallying + Patrol Demon banging gong!
    tile.addMover({
      reset() { gourdH.group.position.y = 0.02; gourdH.group.rotation.z = 0; jinjiao.pose(); yinjiao.pose(); scoutDemon.pose(); },
      update(t, dt, partyPos) {
        const near = partyNear(partyPos, tile.tc, 4.0, 14.0);
        if (gourdH.p > 0.9) {
          gourdH.group.position.y = 0.22 + 0.42 * near + Math.sin(t * (2.2 + 2.0 * near)) * (0.18 + 0.16 * near);
          gourdH.group.rotation.y = 0.22 + Math.sin(t * 1.4) * 0.10;
          gourdH.group.rotation.z = Math.sin(t * 4.0) * 0.14 * near; // gourd tilts dramatically toward passing party!
        }
        if (jjH.p < 0.85) return;
        jinjiao.pose({
          bob: Math.abs(Math.sin(t * 4.8)) * (0.05 + 0.14 * near),
          swayZ: Math.sin(t * 4.8) * 0.08 * near,
          armZ: -0.25 + Math.sin(t * 6.4) * (0.28 + 0.42 * near),
        });
        yinjiao.pose({
          bob: Math.abs(Math.sin(t * 4.8 + 1.1)) * (0.05 + 0.14 * near),
          bowX: 0.10 * near,
          armZ: 0.25 + Math.sin(t * 6.4 + 0.6) * (0.28 + 0.44 * near),
        });
        scoutDemon.pose({
          bob: Math.abs(Math.sin(t * 7.2)) * (0.10 + 0.22 * near),
          swayZ: Math.sin(t * 7.2) * 0.10,
          armZ: -0.20 + Math.sin(t * 10.5) * (0.25 + 0.35 * near),
        });
      },
    });
  }

  return { paintGround, populate };
}

// =================================================================================================================
// WORLD 3 (Tile 3): 车迟国祈雨高台 — Chechi Kingdom Vermilion Paifang, 3-Tier Rain-Prayer Altar & Daoist Banners
// =================================================================================================================
export function buildWorld3(H, tile, sPath) {
  const rnd = P2.rng(404);
  const paintGround = ({ g, W, H: Hc, ppu, X, Z, rnd: r }) => {
    paintWashBg(g, W, Hc, r, ['#ecdfc4', '#e5d4b2', '#f1e6d0']);
    // Royal courtyard flagstone plaza
    drawTornPoly(g, [[-9.6, -9.6], [9.6, -9.6], [9.6, 9.6], [-9.6, 9.6]], X, Z, r, '#e9dcc0', 'rgba(252,246,232,0.7)', ppu);
    g.strokeStyle = P2.rgba(C.ochreDark, 0.22); g.lineWidth = 1.5;
    for (let u = -9; u <= 9; u += 2.25) {
      g.beginPath(); g.moveTo(X(u), Z(-9.4)); g.lineTo(X(u), Z(9.4)); g.stroke();
      g.beginPath(); g.moveTo(X(-9.4), Z(u)); g.lineTo(X(9.4), Z(u)); g.stroke();
    }
    drawTileRoad(g, sPath.localRoadPts(3), { width: 5.4, ppu, X, Z, rnd: r, color: '#f1e5ca', edgeColor: '#c9ad84' });
  };

  function populate() {
    // 1. HERO CENTERPIECE: THREE-TIER OPENWORK WOODEN RAIN-PRAYER ALTAR (三层镂空木构纸雕祈雨高台)
    const altarPts = pagodaOutline(6.2, 8.2, 3);
    tile.add(altarPts, paintPagoda({
      wall: C.woodLight, roof: C.vermilion, pillar: C.lacquer, tiers: 3,
    }), { x: 0.0, z: -6.4, yaw: 0.14, cross: true, glow: true, orderBias: 0.06 });

    // Tall fluttering Daoist rain-prayer banners flanking the 3-tier altar (迎风微摆道幡符旗)
    const bnPts = makeBannerOutline(1.5, 5.4);
    const bnGold = tile.stamp(bnPts, paintBanner({ cloth: C.goldLight, border: C.vermilion, emblem: C.ink }));
    const bnTeal = tile.stamp(bnPts, paintBanner({ cloth: C.jade, border: C.gold, emblem: C.cream }));
    tile.add(bnPts, null, { materials: bnGold, x: -4.2, z: -5.4, yaw: 0.16, sway: 1.1 });
    tile.add(bnPts, null, { materials: bnTeal, x: 4.2, z: -5.4, yaw: -0.16, sway: 1.1 });
    tile.add(bnPts, null, { materials: bnGold, x: -6.2, z: 4.5, yaw: 0.28, scale: 0.85, sway: 1.1 });
    tile.add(bnPts, null, { materials: bnTeal, x: 6.2, z: 4.5, yaw: -0.28, scale: 0.85, sway: 1.1 });

    // 2. GRAND IMPERIAL PAIFANG ARCHWAYS (angled slightly ±0.22 so they show rich crimson/gold volume even in finale overview!)
    const paifang = gateFacadePts(9.2, 4.9, 1.8, 5.8, 4.5);
    const pfMat = tile.stamp(paifang.pts, paintTempleFacade({
      wall: C.vermilion, pillar: C.lacquer, roof: C.gold, trim: C.goldLight, wallRatio: 0.72, glow: false, plaque: true,
    }));
    tile.add(paifang.pts, null, { materials: pfMat, x: -7.2, z: 0, yaw: PI / 2 - 0.22, level: true, orderBias: 0.0 });
    tile.add(paifang.pts, null, { materials: pfMat, x: 7.2, z: 0, yaw: PI / 2 + 0.22, level: true, orderBias: 0.14 });

    // 3. FLANKING IMPERIAL HALLS & TILED TOWNHOUSES (boxFold! South halls widened to open royal viewing plaza!)
    for (const [lx, lz, yaw, roofCol] of [[-7.6, -6.2, 0.25, C.slate], [7.6, -6.2, -0.25, C.slate], [-5.6, 7.6, -0.18, C.ochreDark], [5.4, 7.6, 0.18, C.ochreDark]]) {
      const h = boxFold({
        w: 3.4, d: 2.5, wallH: 2.2, roofH: 1.4, overhang: 0.24,
        ...tile.cardOpts(1, 0.88),
        paints: {
          front: paintTempleFacade({ wall: C.tileCream, pillar: C.vermilion, roof: roofCol, trim: C.gold, wallRatio: 0.98, plaque: false }),
          gable: paintStoneProp(C.tileCream),
          roof: (P) => { P.fill(roofCol); P.felt(0.75); P2.scallopTiles(P, P.box, { color: roofCol, rows: 4 }); },
        },
      });
      tile.add(null, null, { node: h, height: 3.6, x: lx, z: lz, yaw, forceBack: true, glow: true });
    }

    // 4. STYLIZED MINIMAL PAPER SPECTATOR CROWD SILHOUETTES (connected by a carved low courtyard curb -> ALL 5 preserved!)
    const crowd = P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(C.stone); D.rect(g, -1.85, 0, 3.70, 0.28, 0.06);
      const cols = [C.ochre, C.jade, C.cinnabar, C.gold, C.slate];
      for (let i = 0; i < 5; i++) {
        const cx = (i - 2) * 0.72, hh = 1.32 + (i % 2) * 0.18;
        g.fillStyle = ink(cols[i]);
        D.rect(g, cx - 0.26, 0.18, 0.52, hh * 0.64, 0.12);
        g.fillStyle = ink('#efd4b0');
        D.ell(g, cx, hh * 0.84, 0.19, 0.20);
        g.fillStyle = ink(C.ink);
        D.ell(g, cx, hh * 0.98, 0.15, 0.09);
      }
    }, { w: 4.4, h: 1.95, name: 'crowd' });
    const crowdMat = tile.stamp(crowd[0], crowd[1]);
    tile.add(crowd[0], null, { materials: crowdMat, x: -4.9, z: -3.85, yaw: 0.14 });
    tile.add(crowd[0], null, { materials: crowdMat, x:  4.9, z: -3.85, yaw: -0.14 });
    tile.add(crowd[0], null, { materials: crowdMat, x:  1.4, z:  4.65, yaw: 0.05 });

    // Auspicious rain clouds hovering behind altar
    const cldPts = cloudPts(4.0, 1.6);
    const cldMat = tile.stamp(cldPts, paintCloud({ base: C.cream, accent: C.goldLight }));
    tile.add(cldPts, null, { materials: cldMat, x: -3.4, z: -8.6, yaw: 0.1, sway: 0.35 });
    tile.add(cldPts, null, { materials: cldMat, x: 3.4, z: -8.6, yaw: -0.1, sway: 0.35 });

    // 5. IN-WORLD PLAQUE & ICONIC CHARACTERS: 虎力/鹿力/羊力三大仙登台斗法 + 车迟国王观礼!
    placePlaque(H, tile, '车迟国', '三仙祈雨斗法', { x: 0.6, z: 3.65, yaw: 0.20 });
    const huli = buildNpcPuppet(H.paper, {
      name: 'huli', height: 2.65, robe: '#d49d46', robeTrim: C.vermilion, sash: C.lacquer,
      hat: 'tiger', hatCol: C.ochre, armProp: 'sword', propCol: C.goldLight, armSide: 1,
    });
    const luli = buildNpcPuppet(H.paper, {
      name: 'luli', height: 2.45, robe: '#5d7c58', robeTrim: C.goldLight, sash: C.vermilion,
      hat: 'deer', hatCol: C.gold, armProp: 'flag', propCol: C.goldLight, armSide: -1,
    });
    const yangli = buildNpcPuppet(H.paper, {
      name: 'yangli', height: 2.45, robe: '#668c84', robeTrim: C.cream, sash: C.gold,
      hat: 'ram', hatCol: C.cream, armProp: 'flag', propCol: C.jade, armSide: 1,
    });
    const chechiKing = buildNpcPuppet(H.paper, {
      name: 'chechi_king', height: 2.50, robe: C.vermilion, robeTrim: C.goldLight, sash: C.gold,
      hat: 'crown', hatCol: C.gold, beard: true, armProp: 'tablet', propCol: '#e9f2e4', armSide: 1,
    });
    const hlH = placeNpc(tile, huli,       { x:  0.0, z: -3.75, yaw: 0.16 });
    placeNpc(tile, luli,                   { x: -2.1, z: -3.65, yaw: 0.22 });
    placeNpc(tile, yangli,                 { x:  2.1, z: -3.65, yaw: -0.18 });
    placeNpc(tile, chechiKing,             { x: -2.5, z:  3.55, yaw: 0.22 });

    tile.addMover({
      reset() { huli.pose(); luli.pose(); yangli.pose(); chechiKing.pose(); },
      update(t, dt, partyPos) {
        if (hlH.p < 0.85) return;
        const near = partyNear(partyPos, tile.tc, 4.0, 14.0);
        // Three Daoist immortals cast frantic rain-prayer spells in synchronized choreography!
        huli.pose({
          bob: Math.abs(Math.sin(t * 5.6)) * (0.08 + 0.18 * near),
          swayZ: Math.sin(t * 5.6) * (0.07 + 0.08 * near),
          armZ: -0.25 + Math.sin(t * 7.8) * (0.34 + 0.45 * near),
        });
        luli.pose({
          bob: Math.abs(Math.sin(t * 5.6 + 1.0)) * (0.06 + 0.14 * near),
          armZ: 0.22 + Math.sin(t * 7.2 + 0.5) * (0.30 + 0.40 * near),
        });
        yangli.pose({
          bob: Math.abs(Math.sin(t * 5.6 + 2.0)) * (0.06 + 0.14 * near),
          armZ: -0.22 - Math.sin(t * 7.2 + 1.0) * (0.30 + 0.40 * near),
        });
        // King of Chechi bows & raises his royal jade tablet applauding the magical duel!
        chechiKing.pose({
          bob: Math.abs(Math.sin(t * 3.0)) * 0.05 * near,
          bowX: -0.06 + Math.sin(t * 3.2) * 0.08 * near,
          armZ: -0.15 + Math.sin(t * 4.4) * (0.16 + 0.24 * near),
        });
      },
    });
  }

  return { paintGround, populate };
}

// =================================================================================================================
// WORLD 4 (Tile 4): 通天河老鼋渡水 — Wide Frozen/Rippling Tongtian River, Giant Sacred Turtle Bridge & Chen Village
// =================================================================================================================
export function buildWorld4(H, tile, sPath) {
  const rnd = P2.rng(505);
  const paintGround = ({ g, W, H: Hc, ppu, X, Z, rnd: r }) => {
    paintWashBg(g, W, Hc, r, ['#e8e4d4', '#dde3dc', '#ece6d5']);
    // Wide Tongtian River sweeping across the southern portion of Tile 4 (lz in [4.2, 11.0])
    const riverPts = [[-11.2, 4.4], [11.2, 4.4], [11.2, 11.2], [-11.2, 11.2]];
    drawTornPoly(g, [[-11.2, 3.8], [11.2, 3.8], [11.2, 11.2], [-11.2, 11.2]], X, Z, r, C.ice, 'rgba(255,250,238,0.8)', ppu);
    drawTornPoly(g, riverPts, X, Z, r, C.water, 'rgba(248,246,236,0.75)', ppu);
    drawTornPoly(g, [[-11.2, 5.8], [11.2, 5.8], [11.2, 10.0], [-11.2, 10.0]], X, Z, r, P2.rgba(C.waterDeep, 0.55), null, ppu);
    // Painted ripples & frosted ice floe lines
    g.strokeStyle = P2.rgba(C.cream, 0.8); g.lineWidth = 0.10 * ppu; g.lineCap = 'round';
    for (let i = 0; i < 42; i++) {
      const rx = -10 + r() * 20, rz = 4.9 + r() * 5.6, rl = (0.7 + r() * 1.1) * ppu;
      g.beginPath(); g.moveTo(X(rx) - rl / 2, Z(rz)); g.quadraticCurveTo(X(rx), Z(rz) - 3, X(rx) + rl / 2, Z(rz)); g.stroke();
    }
    // Road entering from West & curving cleanly South to the river ferry!
    drawTileRoad(g, sPath.localRoadPts(4), { width: 5.0, ppu, X, Z, rnd: r, color: '#ebe2cc', edgeColor: '#c3b89e' });
  };

  function populate() {
    // 1. HERO CENTERPIECE: GIANT LAYERED-PAPER SACRED TURTLE BRIDGE (大规格层叠纸雕千年巨鼋)
    // Spans straight South across Tongtian River at lx = 0, lz = +7.8 so party walks right across its broad shell!
    const turtleGroup = new THREE.Group();
    turtleGroup.name = 'GiantTurtle';
    const copts = tile.cardOpts(1, 0.95);
    // Hexagonal-patterned warm-brown turtle shell deck (horizontal card at y = 0.34, with gentle ramp ends!)
    const shellDeckPts = arcPts(0, 0, 2.35, 2.65, 0, PI * 2, 14);
    const paintShell = (P) => {
      const { box } = P, cx = (box.x0 + box.x1) / 2, cy = (box.y0 + box.y1) / 2;
      P.gradient('#a47a4c', '#6f4e2e', 0.45);
      P.felt(0.9);
      // Iconic hexagonal turtle scute plates!
      P.layer((g) => {
        for (const [ox, oy, rx, ry] of [[0, 0, 0.95, 1.05], [-1.2, 0.9, 0.65, 0.62], [1.2, 0.9, 0.65, 0.62], [-1.2, -0.9, 0.65, 0.62], [1.2, -0.9, 0.65, 0.62], [0, 1.75, 0.72, 0.52], [0, -1.75, 0.72, 0.52]]) {
          g.beginPath();
          for (let k = 0; k < 6; k++) {
            const a = (k / 6) * PI * 2;
            const px = cx + ox + Math.cos(a) * rx, py = cy + oy + Math.sin(a) * ry;
            (k ? g.lineTo : g.moveTo).call(g, px, py);
          }
          g.closePath(); g.fill();
        }
      }, '#bd9362', { lip: 0.75, depth: 0.8, rim: 0.5 });
      P.innerShade(C.ink, { alpha: 0.3, blurPx: 10 });
    };
    const shellMesh = makeCard(shellDeckPts, { ...copts, paint: paintShell, thickness: 0.14, folds: [] });
    shellMesh.rotation.x = -PI / 2;
    shellMesh.position.y = 0.24;
    turtleGroup.add(shellMesh);

    // Side domed carapace shell rims (flanking left & right of walkway so path stays 100% clear!)
    const shellRimPts = P2.shape.mound(rnd, { w: 4.8, h: 0.78, lobes: 5, depth: 0.08 });
    const rimL = makeCard(shellRimPts, { ...copts, paint: paintShell, thickness: 0.08 });
    rimL.rotation.y = PI / 2; rimL.position.set(-2.25, 0, 0);
    const rimR = makeCard(shellRimPts, { ...copts, paint: paintShell, thickness: 0.08 });
    rimR.rotation.y = PI / 2; rimR.position.set(+2.25, 0, 0);
    turtleGroup.add(rimL, rimR);

    // Sculpted ancient turtle head & gentle whiskered snout centered properly inside fromDrawing box!
    const headPiece = P2.drawnPiece((g, ink) => {
      g.fillStyle = ink('#7e8b6a');
      D.poly(g, [[-1.15, 0.08], [0.35, 0.16], [0.80, 0.92], [0.15, 1.44], [-0.68, 1.10], [-1.15, 0.68]]);
      g.fillStyle = ink('#a4b08b'); D.ell(g, 0.18, 1.00, 0.46, 0.34);
      g.fillStyle = ink(C.goldLight, 'print'); D.ell(g, 0.36, 1.10, 0.10, 0.10);
      g.fillStyle = ink(C.ink, 'print'); D.ell(g, 0.38, 1.10, 0.05, 0.06);
      // Wise old turtle whiskers (connected solidly to snout!)
      g.fillStyle = ink(C.cream); D.poly(g, [[0.48, 0.78], [1.18, 0.48], [1.08, 0.34], [0.36, 0.64]]);
    }, { w: 2.85, h: 1.85, name: 'turtleHead' });
    const headMesh = makeCard(headPiece[0], { ...copts, paint: headPiece[1], back: 'mirror', folds: [] });
    headMesh.position.set(3.2, 0.02, 0);
    turtleGroup.add(headMesh);

    // Four paddling paper flippers (centered inside fromDrawing box!)
    const flipPts = P2.drawnPiece((g, ink) => {
      g.fillStyle = ink('#7b8868'); D.ell(g, 0, 0.28, 0.64, 0.24, -0.18);
    }, { w: 1.75, h: 0.72, name: 'flipper' });
    const flippers = [];
    for (const [fx, fz, fyaw] of [[-2.75, -1.65, PI + 0.32], [-2.75, 1.65, PI - 0.32], [2.75, -1.65, -0.32], [2.75, 1.65, 0.32]]) {
      const fm = makeCard(flipPts[0], { ...copts, paint: flipPts[1], back: 'mirror', folds: [] });
      fm.position.set(fx, 0.04, fz); fm.rotation.y = fyaw;
      turtleGroup.add(fm);
      flippers.push({ mesh: fm, baseYaw: fyaw });
    }
    turtleGroup.userData.follow = (p) => {
      // Turtle rises smoothly out of the flat water plane with a gentle buoyant lift!
      const s = Math.min(1, Math.max(0, p));
      turtleGroup.scale.y = Math.max(0.05, s);
      turtleGroup.position.y = (1 - s) * -0.02;
    };
    turtleGroup.userData.follow(0);
    const turtleH = tile.add(null, null, { node: turtleGroup, height: 1.5, x: 0, z: 7.8, yaw: 0, self: true, level: true, orderBias: 0.04 });

    // 2. MULTILAYERED RIPPLING PAPER RIVER WAVES & ICE PRISMS flanking the turtle!
    const wvPts = waveStripPts(5.6, 1.35, 5);
    const wvMat = tile.stamp(wvPts, paintWave({ base: C.water, deep: C.waterDeep, foam: C.cream }));
    const waveHandles = [];
    for (const [lx, lz, sc] of [[-6.8, 5.4, 1.0], [-6.6, 8.2, 1.1], [-7.2, 9.8, 0.92], [6.8, 5.4, 1.0], [7.2, 8.4, 1.08], [6.6, 9.8, 0.9]]) {
      const wh = tile.add(wvPts, null, { materials: wvMat, x: lx, z: lz, yaw: 0.06, scale: sc, sway: 0.85 });
      waveHandles.push(wh);
    }
    // Floating frosted ice prism cards on the river edges
    const icePts = cragPts(2.4, 1.9, 0.18, 51);
    const iceMat = tile.stamp(icePts, paintCrag({ stone: C.ice, dark: '#b8c5be', accent: C.cream }));
    for (const [lx, lz] of [[-4.4, 6.6], [4.6, 6.8], [-8.8, 6.8], [8.8, 7.2]]) {
      tile.add(icePts, null, { materials: iceMat, x: lx, z: lz, yaw: (rnd() - 0.5) * 0.4, scale: 0.88, cross: 'half' });
    }

    // 3. CHEN VILLAGE (陈家庄) COTTAGES, FROSTED WILLOWS & RIVER FERRY PAIFANG ON NORTH BANK
    const ferry = gateFacadePts(7.0, 3.6, 1.5, 4.4, 3.6);
    tile.add(ferry.pts, paintTempleFacade({
      wall: C.tileCream, pillar: C.woodDark, roof: C.slate, trim: C.gold, wallRatio: 0.72, glow: false,
    }), { x: -7.8, z: 0, yaw: PI / 2 - 0.22, level: true });

    for (const [lx, lz, yaw] of [[-5.6, -6.6, 0.2], [2.4, -6.8, -0.15], [7.2, -5.2, -0.45]]) {
      const hut = boxFold({
        w: 3.5, d: 2.6, wallH: 2.1, roofH: 1.5, overhang: 0.26,
        ...tile.cardOpts(1, 0.88),
        paints: {
          front: paintTempleFacade({ wall: '#f0e8d8', pillar: C.wood, roof: C.ice, trim: C.ochre, wallRatio: 0.98, plaque: false }),
          gable: paintStoneProp('#e8dfd0'),
          roof: (P) => { P.fill('#e4e6dd'); P.felt(0.7); P2.scallopTiles(P, P.box, { color: '#d4d8cc', rows: 4 }); },
        },
      });
      tile.add(null, null, { node: hut, height: 3.6, x: lx, z: lz, yaw, forceBack: true, glow: true });
    }

    // Frosted winter willows & riverside pines
    const fwPts = sacredTreePts(rnd, { w: 4.4, h: 5.6, lobes: 8, canopy: 0.74 });
    const fwPaint = paintSacredTree({ leaf: '#b8c4b2', accents: [C.ice, C.sage], trunk: C.woodDark, trunkTop: 0.28 });
    tile.add(fwPts, fwPaint, { x: -1.6, z: -6.4, yaw: 0.2, cross: true, sway: 0.55 });
    tile.add(fwPts, fwPaint, { x: 6.8, z: -0.6, yaw: -0.3, cross: true, scale: 0.95, sway: 0.55 });
    tile.add(fwPts, fwPaint, { x: -7.8, z: -4.2, yaw: 0.35, cross: true, scale: 0.85, sway: 0.55 });
    tile.add(fwPts, fwPaint, { x: 7.4, z: 2.4, yaw: -0.25, cross: true, scale: 0.88, sway: 0.55 });

    // 4. IN-WORLD PLAQUE & ICONIC CHARACTERS: 陈家庄陈老汉 & 村童渡口挥手送别 + 水妖探头缩回 + 千年老鼋点头划水!
    placePlaque(H, tile, '通天河', '老鼋渡水', { x: -4.4, z: 3.15, yaw: 0.14 });
    const chenElder = buildNpcPuppet(H.paper, {
      name: 'chen_elder', height: 2.38, robe: '#94704d', robeTrim: C.cream, sash: C.woodDark,
      hat: 'elder', hatCol: '#6d5542', beard: true, armProp: 'wave', armSide: 1,
    });
    const chenChild = buildNpcPuppet(H.paper, {
      name: 'chen_child', height: 1.82, robe: C.vermilion, robeTrim: C.goldLight, sash: C.gold,
      hat: 'twobun', armProp: 'wave', armSide: 1,
    });
    const riverImpL = buildNpcPuppet(H.paper, {
      name: 'river_imp_L', height: 1.92, robe: '#4b7474', robeTrim: C.ice, sash: C.gold,
      skin: '#b8c8ba', hat: 'fish', hatCol: '#598482', armProp: 'trident', armSide: 1,
    });
    const riverImpR = buildNpcPuppet(H.paper, {
      name: 'river_imp_R', height: 1.92, robe: '#527874', robeTrim: C.ice, sash: C.gold,
      skin: '#b8c8ba', hat: 'fish', hatCol: '#4b7070', armProp: 'trident', armSide: -1,
    });
    const ceH = placeNpc(tile, chenElder, { x: -3.8, z: -3.25, yaw: 0.30 });
    placeNpc(tile, chenChild,             { x: -1.8, z: -3.35, yaw: 0.24 });
    placeNpc(tile, riverImpL,             { x: -4.4, z:  4.95, yaw: 0.18 });
    placeNpc(tile, riverImpR,             { x:  4.5, z:  4.95, yaw: -0.18 });

    tile.addMover({
      reset() {
        chenElder.pose(); chenChild.pose(); riverImpL.pose(); riverImpR.pose();
        headMesh.rotation.z = 0;
        for (const f of flippers) f.mesh.rotation.y = f.baseYaw;
      },
      update(t, dt, partyPos) {
        const near = partyNear(partyPos, tile.tc, 4.5, 14.0);
        // Giant Sacred Turtle warmly nods its whiskered head & gently paddles all 4 flippers!
        if (turtleH.p > 0.85) {
          headMesh.rotation.z = Math.sin(t * (2.6 + 2.0 * near)) * (0.06 + 0.14 * near);
          headMesh.position.y = 0.02 + Math.abs(Math.sin(t * 2.6)) * 0.10 * near;
          flippers.forEach((f, idx) => {
            f.mesh.rotation.y = f.baseYaw + Math.sin(t * 3.8 + idx * 1.4) * (0.14 + 0.16 * near);
          });
        }
        if (ceH.p < 0.85) return;
        // Chen Village Elder & rescued child jump & wave warmly bidding farewell!
        chenElder.pose({
          bob: Math.abs(Math.sin(t * 3.4)) * 0.05 * near,
          bowX: 0.14 * near,
          armZ: -0.45 - Math.sin(t * 6.0) * (0.28 + 0.38 * near),
        });
        chenChild.pose({
          bob: Math.abs(Math.sin(t * 5.8)) * (0.08 + 0.22 * near),
          swayZ: Math.sin(t * 5.8) * 0.10 * near,
          armZ: -0.50 - Math.sin(t * 7.6) * (0.30 + 0.42 * near),
        });
        // River demon minions peek out brandishing tridents, then duck down when Wukong approaches!
        const duck = Math.max(0, Math.min(1, (partyPos.z - (tile.tc.z - 2)) / 6.0)) * near;
        riverImpL.pose({ bob: -0.65 * duck + Math.sin(t * 4.5) * 0.08 * (1 - duck), armZ: -0.20 + Math.sin(t * 6.0) * 0.30 });
        riverImpR.pose({ bob: -0.65 * duck + Math.sin(t * 4.5 + 1.2) * 0.08 * (1 - duck), armZ: 0.20 - Math.sin(t * 6.0) * 0.30 });
      },
    });
  }

  return { paintGround, populate };
}

// =================================================================================================================
// WORLD 5 (Tile 5): 女儿国画桥宫阙 — Zimu River Arched Vermilion Bridge, Weeping Willows, Lanterns & Han Palaces
// =================================================================================================================
export function buildWorld5(H, tile, sPath) {
  const rnd = P2.rng(606);
  const paintGround = ({ g, W, H: Hc, ppu, X, Z, rnd: r }) => {
    paintWashBg(g, W, Hc, r, ['#efe4cf', '#e8dfc5', '#f3e7d2']);
    // Zimu River (子母河) gently flowing horizontally across north half (lz in [-10.6, -4.4])
    drawTornPoly(g, [[-11.2, -10.8], [11.2, -10.8], [11.2, -4.0], [-11.2, -4.0]], X, Z, r, C.cream, 'rgba(255,248,232,0.8)', ppu);
    drawTornPoly(g, [[-11.2, -10.2], [11.2, -10.2], [11.2, -4.6], [-11.2, -4.6]], X, Z, r, '#7ca89d', 'rgba(252,246,232,0.65)', ppu);
    drawTornPoly(g, [[-11.2, -8.8], [11.2, -8.8], [11.2, -5.8], [-11.2, -5.8]], X, Z, r, P2.rgba('#59867d', 0.52), null, ppu);
    // Soft painted willow-blossom ripples on Zimu River
    g.strokeStyle = P2.rgba(C.cream, 0.8); g.lineWidth = 0.09 * ppu; g.lineCap = 'round';
    for (let i = 0; i < 36; i++) {
      const rx = -10 + r() * 20, rz = -9.6 + r() * 4.4, rl = (0.7 + r() * 1.1) * ppu;
      g.beginPath(); g.moveTo(X(rx) - rl / 2, Z(rz)); g.quadraticCurveTo(X(rx), Z(rz) - 2.5, X(rx) + rl / 2, Z(rz)); g.stroke();
    }
    drawTileRoad(g, sPath.localRoadPts(5), { width: 5.0, ppu, X, Z, rnd: r, color: '#f2e5cb', edgeColor: '#d1b792' });
  };

  function populate() {
    // 1. HERO CENTERPIECE: GRACEFUL ARCHED VERMILION BRIDGE (镂空朱栏画桥) over Zimu River (lx = 0, lz = -7.8)
    const bridgeG = new THREE.Group();
    bridgeG.name = 'ZimuBridge';
    const copts = tile.cardOpts(1, 0.95);
    const span = 4.8, archH = 0.62, railH = 0.72, deckW = 4.2;

    // Arched parapet side cards (with cut arch opening underneath & decorative balustrade!)
    const sidePts = [];
    for (let i = 0; i <= 16; i++) {
      const u = i / 16, x = -span / 2 + u * span;
      sidePts.push([x, archH * Math.sin(u * PI) + railH]);
    }
    sidePts.push([span / 2, 0], [span * 0.34, 0]);
    for (let i = 10; i >= 0; i--) {
      const u = i / 10, x = -span * 0.34 + u * span * 0.68;
      sidePts.push([x, (archH - 0.12) * Math.sin(u * PI)]);
    }
    sidePts.push([-span / 2, 0]);
    const paintBridge = (P) => {
      const { box } = P;
      P.gradient(C.stoneLight, C.stone, 0.3); P.felt(0.8);
      P.marks('brick', { color: P2.shade(C.stone, -0.35), alpha: 0.4, size: 0.08 });
      // Vermilion carved wooden rail top band
      P.layer((g) => g.fillRect(box.x0 - 0.2, box.y0 + box.h * 0.50, box.w + 0.4, box.h * 0.52), C.vermilion, { lip: 0.8, rim: 0.7, depth: 0.8 });
      P.layer((g) => g.fillRect(box.x0 - 0.2, box.y0 + box.h * 0.86, box.w + 0.4, box.h * 0.15), C.goldLight, { lip: 0.7, depth: 0.7 });
      P.innerShade(C.ink, { alpha: 0.26, blurPx: 7 });
    };
    const sideL = makeCard(snapBase(sidePts), { ...copts, paint: paintBridge, back: 'mirror', thickness: 0.07 });
    sideL.rotation.y = PI / 2; sideL.position.set(-deckW / 2, 0, 0);
    const sideR = makeCard(snapBase(sidePts), { ...copts, paint: paintBridge, back: 'mirror', thickness: 0.07 });
    sideR.rotation.y = PI / 2; sideR.position.set(+deckW / 2, 0, 0);
    bridgeG.add(sideL, sideR);

    // Arched plank deck slabs following exact cosine arch height
    const nSlabs = 7;
    const plankPaint = (P) => { P.fill(C.woodLight); P.felt(0.7); P.marks('stripe', { color: C.woodDark, alpha: 0.35, size: 0.14 }); };
    const slabMat = makeCard(P2.shape.rect(deckW - 0.14, span / nSlabs + 0.12), { ...copts, paint: plankPaint, thickness: 0.06, folds: [] }).material;
    for (let i = 0; i < nSlabs; i++) {
      const u = (i + 0.5) / nSlabs, z = -span / 2 + u * span;
      const y = archH * Math.sin(u * PI);
      const slope = Math.atan2(archH * PI * Math.cos(u * PI), span);
      const m = makeCard(P2.shape.rect(deckW - 0.14, span / nSlabs + 0.12), { materials: slabMat, thickness: 0.06 });
      m.position.set(0, y, z);
      m.rotation.x = -PI / 2 - slope;
      bridgeG.add(m);
    }
    bridgeG.userData.follow = (p) => {
      const s = Math.min(1, Math.max(0.04, p));
      bridgeG.scale.y = s;
    };
    bridgeG.userData.follow(0);
    tile.add(null, null, { node: bridgeG, height: 1.4, x: 0, z: -7.8, yaw: 0, self: true, level: true, orderBias: 0.02 });

    // 2. GRACEFUL HAN-STYLE WOMEN'S KINGDOM PALACE TOWERS & PAVILIONS (汉风重檐城阙、亭台回廊)
    const palace = gateFacadePts(7.4, 4.2, 2.2, 2.2, 2.2);
    tile.add(palace.pts, paintTempleFacade({
      wall: '#f7eedc', pillar: C.vermilion, roof: C.jade, trim: C.goldLight, wallRatio: 0.64, glow: true,
    }), { x: 6.2, z: 3.4, yaw: -0.45, glow: true, orderBias: 0.06 });

    const tower = pagodaOutline(4.4, 6.8, 2);
    tile.add(tower, paintPagoda({
      wall: '#f7eedc', roof: C.jade, pillar: C.vermilion, tiers: 2,
    }), { x: -5.6, z: 6.6, yaw: 0.25, cross: true, glow: true, orderBias: 0.08 });

    const sideHall = boxFold({
      w: 3.8, d: 2.6, wallH: 2.3, roofH: 1.5, overhang: 0.26,
      ...tile.cardOpts(1, 0.9),
      paints: {
        front: paintTempleFacade({ wall: '#f7eedc', pillar: C.vermilion, roof: C.jade, trim: C.goldLight, wallRatio: 0.98, plaque: false }),
        gable: paintStoneProp('#f0e5cf'),
        roof: (P) => { P.fill(C.jade); P.felt(0.7); P2.scallopTiles(P, P.box, { color: C.jade, rows: 4 }); },
      },
    });
      tile.add(null, null, { node: sideHall, height: 3.8, x: 2.2, z: 6.8, yaw: -0.15, forceBack: true, glow: true });

    // 3. WEEPING WILLOWS & BLOSSOMING PEACH TREES (垂柳花树掩映)
    const willowPts = sacredTreePts(rnd, { w: 4.8, h: 6.0, lobes: 9, canopy: 0.78 });
    const willowPaint = paintSacredTree({ leaf: C.sage, accents: [C.pine, C.goldLight], trunk: C.wood, trunkTop: 0.22 });
    const blossomPaint = paintSacredTree({ leaf: C.peach, accents: [C.cream, C.vermilion], trunk: C.woodDark, trunkTop: 0.26 });
    tile.add(willowPts, willowPaint, { x: -6.4, z: -6.2, yaw: 0.25, cross: true, sway: 0.75 });
    tile.add(willowPts, willowPaint, { x: 6.4, z: -6.4, yaw: -0.25, cross: true, sway: 0.75 });
    tile.add(willowPts, blossomPaint, { x: -7.2, z: -2.4, yaw: 0.2, cross: true, scale: 0.85, sway: 0.65 });
    tile.add(willowPts, blossomPaint, { x: 6.8, z: -2.4, yaw: -0.3, cross: true, scale: 0.88, sway: 0.65 });
    tile.add(willowPts, blossomPaint, { x: -8.6, z: 5.2, yaw: 0.15, cross: true, scale: 0.82, sway: 0.65 });

    // 4. GLOWING PALACE LANTERN POSTS (高悬暖黄镂空宫灯) & RIVER WAVES
    const lpPts = makePalaceLanternPost(3.6);
    const lpMat = tile.stamp(lpPts, paintLantern({ body: C.vermilion, core: C.glow, cap: C.goldLight }));
    for (const [lx, lz, yaw] of [[-3.4, -3.6, 0.2], [3.6, -3.6, -0.2], [-3.8, 3.8, 0.4], [3.4, 3.8, -0.4]]) {
      tile.add(lpPts, null, { materials: lpMat, x: lx, z: lz, yaw, cross: true, glow: true, sway: 0.35 });
    }
    const wvPts = waveStripPts(4.6, 1.15, 4);
    const wvMat = tile.stamp(wvPts, paintWave({ base: '#7ca89d', deep: '#59867d', foam: C.cream }));
    tile.add(wvPts, null, { materials: wvMat, x: -6.2, z: -8.8, sway: 0.8 });
    tile.add(wvPts, null, { materials: wvMat, x: 6.2, z: -8.8, sway: 0.8 });

    // 5. IN-WORLD PLAQUE & ICONIC CHARACTERS: 女儿国国王桥畔惜别 + 太师捧通关文牒 + 宫娥摇扇相送!
    placePlaque(H, tile, '女儿国', '桥畔惜别', { x: -4.4, z: -3.55, yaw: -0.18 });
    const queen = buildNpcPuppet(H.paper, {
      name: 'nverguo_queen', height: 2.62, robe: C.vermilion, robeTrim: C.goldLight, sash: C.gold,
      hat: 'phoenix', armProp: 'fan', propCol: C.goldLight, armSide: -1,
    });
    const advisor = buildNpcPuppet(H.paper, {
      name: 'nverguo_advisor', height: 2.38, robe: '#61847c', robeTrim: C.goldLight, sash: C.vermilion,
      hat: 'maiden', hatCol: C.gold, armProp: 'scroll', propCol: '#fbf1d8', armSide: -1,
    });
    const maid = buildNpcPuppet(H.paper, {
      name: 'nverguo_maid', height: 2.25, robe: C.peach, robeTrim: C.cream, sash: C.vermilion,
      hat: 'twobun', armProp: 'fan', propCol: C.peach, armSide: 1,
    });
    const qH = placeNpc(tile, queen, { x: 3.1, z: -1.4, yaw: -0.34 });
    placeNpc(tile, advisor,          { x: 5.1, z: -0.7, yaw: -0.44 });
    placeNpc(tile, maid,             { x: 1.8, z: -2.8, yaw: -0.26 });

    tile.addMover({
      reset() { queen.pose(); advisor.pose(); maid.pose(); },
      update(t, dt, partyPos) {
        if (qH.p < 0.85) return;
        const near = partyNear(partyPos, tile.tc, 4.5, 14.0);
        // Queen of Women's Kingdom bows gracefully & waves her golden silk fan in fond farewell!
        queen.pose({
          bob: Math.abs(Math.sin(t * 2.2)) * 0.04,
          bowX: 0.22 * near + Math.sin(t * 2.0) * 0.04,
          swayZ: Math.sin(t * 2.4) * 0.05 * near,
          armZ: 0.25 + Math.sin(t * 4.2) * (0.24 + 0.34 * near),
        });
        // Royal Advisor raises the stamped Travel Passport Scroll & bows respectfully
        advisor.pose({
          bowX: 0.16 * near,
          armZ: 0.28 * near + Math.sin(t * 3.0) * 0.14,
        });
        // Palace Maid softly fans beside the Queen
        maid.pose({
          swayZ: Math.sin(t * 2.6 + 0.6) * 0.05,
          armZ: -0.22 - Math.sin(t * 4.5) * (0.20 + 0.24 * near),
        });
      },
    });
  }

  return { paintGround, populate };
}

// =================================================================================================================
// WORLD 6 (Tile 6): 火焰山芭蕉扇 — Scorched Crags, Layered Paper Flame Waves & Giant Waving Jade Palm-Leaf Fan!
// =================================================================================================================
export function buildWorld6(H, tile, sPath) {
  const rnd = P2.rng(707);
  const paintGround = ({ g, W, H: Hc, ppu, X, Z, rnd: r }) => {
    paintWashBg(g, W, Hc, r, ['#e8cbb0', '#dfb893', '#eccfa8']);
    // Scorched warm-ochre volcanic earth zones on north & south flanks
    drawTornPoly(g, [[-10.2, -10.2], [10.2, -10.2], [10.0, -3.3], [-10.0, -3.3]], X, Z, r, '#d59d6d', 'rgba(248,226,192,0.65)', ppu);
    drawTornPoly(g, [[-10.2, 3.4], [10.2, 3.4], [10.2, 10.2], [-10.2, 10.2]], X, Z, r, '#d6a172', 'rgba(248,226,192,0.65)', ppu);
    // Warm amber ember fissures printed into scorched rock flanks
    g.strokeStyle = P2.rgba(C.flameA, 0.55); g.lineWidth = 0.16 * ppu; g.lineCap = 'round';
    for (const [x0, z0, x1, z1] of [[-8, -5.5, -3, -7.2], [1, -7.8, 7.5, -5.2], [-7, 6.2, -2, 8.2], [2, 7.6, 8, 5.4]]) {
      g.beginPath(); g.moveTo(X(x0), Z(z0)); g.quadraticCurveTo(X((x0 + x1) / 2), Z((z0 + z1) / 2 + 0.8), X(x1), Z(z1)); g.stroke();
    }
    drawTileRoad(g, sPath.localRoadPts(6), { width: 5.2, ppu, X, Z, rnd: r, color: '#ecd8b6', edgeColor: '#c99364' });
  };

  function populate() {
    // 1. SCORCHED VOLCANIC CRAG PEAKS (焦岩裂谷)
    const crag1 = cragPts(6.4, 7.4, 0.25, 71);
    const crag2 = cragPts(6.2, 7.2, -0.25, 72);
    tile.add(crag1, paintCrag({ stone: '#b06d44', dark: '#6d3922', accent: C.flameC }), { x: -6.4, z: -7.2, yaw: 0.18, cross: 'half' });
    tile.add(crag2, paintCrag({ stone: '#b87246', dark: '#723c24', accent: C.flameC }), { x: 6.4, z: -7.2, yaw: -0.18, cross: 'half' });
    const fgCrag = cragPts(4.4, 3.6, 0.18, 73);
    const fgMat = tile.stamp(fgCrag, paintCrag({ stone: '#b5744a', dark: '#733e25', accent: C.flameB }));
    tile.add(fgCrag, null, { materials: fgMat, x: -7.2, z: 6.8, yaw: 0.25, cross: 'half' });
    tile.add(fgCrag, null, { materials: fgMat, x: 7.2, z: 6.8, yaw: -0.25, cross: 'half' });

    // 2. HERO CENTERPIECE: GIANT PLEATED JADE PALM-LEAF FAN (大规格翠绿巨型芭蕉扇) on central north peak!
    const fanPts = palmFanPts(6.2, 7.8);
    const paintPalmFan = (P) => {
      const { box, U } = P, cx = (box.x0 + box.x1) / 2;
      P.gradient('#789c68', '#4e7348', 0.45);
      P.felt(0.8);
      // Pleated banana-leaf rib bands radiating from center stem
      P.layer((g) => {
        for (let i = -4; i <= 4; i++) {
          const ang = i * 0.26;
          P2.fillLimb(g, cx, box.y0 + box.h * 0.28, cx + Math.sin(ang) * box.w * 0.22, box.y0 + box.h * 0.56, cx + Math.sin(ang) * box.w * 0.44, box.y0 + box.h * (0.86 - Math.abs(i) * 0.05), U * 0.075, U * 0.03);
        }
      }, '#a7bf84', { lip: 0.75, depth: 0.75 });
      // Sturdy golden-bound wooden handle & midrib
      P.layer((g) => {
        g.fillRect(cx - box.w * 0.048, box.y0 - 0.1, box.w * 0.096, box.h * 0.78);
      }, C.wood, { lip: 0.7, depth: 0.8 });
      P.layer((g) => {
        g.fillRect(cx - box.w * 0.07, box.y0 + box.h * 0.24, box.w * 0.14, box.h * 0.07);
      }, C.goldLight, { lip: 0.7, depth: 0.7 });
      P.innerShade(C.pineDark, { alpha: 0.30, blurPx: 10 });
    };
    const fanH = tile.add(fanPts, paintPalmFan, { x: 0.0, z: -6.4, yaw: 0.10, orderBias: 0.06 });

    // 3. MULTI-LAYERED PAPER FLAME WAVES (连绵起伏立体烈焰浪涛) flanking both sides of the mountain pass!
    const flBig = flameWavePts(5.6, 4.6, 5, 74);
    const flMid = flameWavePts(4.8, 3.5, 4, 75);
    const flMatA = tile.stamp(flBig, paintFlame({ outer: C.flameA, mid: C.flameB, core: C.flameC }), { cross: true });
    const flMatB = tile.stamp(flMid, paintFlame({ outer: C.vermilion, mid: C.flameA, core: C.flameC }), { cross: true });

    const flameNodes = [];
    const flameSpecs = [
      [-5.6, -4.4, flBig, flMatA, 1.0], [5.6, -4.4, flBig, flMatA, 1.0],
      [-2.4, -4.2, flMid, flMatB, 0.92], [2.4, -4.2, flMid, flMatB, 0.92],
      [-4.6, 4.6, flMid, flMatB, 0.88], [0.0, 5.2, flBig, flMatA, 0.85], [4.6, 4.6, flMid, flMatB, 0.88],
      [-8.4, -4.2, flMid, flMatB, 0.82], [8.4, -4.2, flMid, flMatB, 0.82],
    ];
    for (const [lx, lz, pts, mat, sc] of flameSpecs) {
      const h = tile.add(pts, null, { materials: mat, x: lx, z: lz, yaw: (rnd() - 0.5) * 0.3, scale: sc, cross: true, glow: true, sway: 0.7 });
      flameNodes.push({ h, baseScale: sc });
    }

    // 4. IN-WORLD PLAQUE & ICONIC CHARACTERS: 铁扇公主挥扇灭火 + 牛魔王举棍助威 + 土地公指路!
    placePlaque(H, tile, '火焰山', '三借芭蕉扇', { x: -0.1, z: -3.45, yaw: -0.18 });
    const ironFan = buildNpcPuppet(H.paper, {
      name: 'tieshan', height: 2.55, robe: '#598057', robeTrim: C.goldLight, sash: C.vermilion,
      hat: 'phoenix', armProp: 'fan', propCol: '#6e995f', armSide: -1,
    });
    const bullKing = buildNpcPuppet(H.paper, {
      name: 'niumowang', height: 2.85, robe: '#4a3528', robeTrim: C.gold, sash: C.vermilion,
      skin: '#dfbc98', plump: true, hat: 'bull', hatCol: C.gold, beard: true, armProp: 'club', propCol: '#59504a', armSide: 1,
    });
    const earthDeity = buildNpcPuppet(H.paper, {
      name: 'tudigong', height: 2.02, robe: C.ochre, robeTrim: C.goldLight, sash: C.woodDark,
      hat: 'elder', hatCol: C.gold, beard: true, armProp: 'staff', propCol: C.woodDark, armSide: -1,
    });
    const tsH = placeNpc(tile, ironFan, { x:  2.7, z: -3.35, yaw: -0.24 });
    placeNpc(tile, bullKing,            { x: -3.1, z: -3.45, yaw:  0.20 });
    placeNpc(tile, earthDeity,          { x:  2.6, z:  3.65, yaw: -0.26 });

    // Visual-magic mover: Princess Iron Fan waves her miniature jade fan in EXACT sync with the giant mountain-top
    // Banana-Leaf Palm Fan to press down the flames while Bull Demon King brandishes his club & Earth Deity guides!
    tile.addMover({
      reset() {
        fanH.group.rotation.z = 0;
        for (const f of flameNodes) f.h.pivot.scale.y = 1;
        ironFan.pose(); bullKing.pose(); earthDeity.pose();
      },
      update(t, dt, partyPos) {
        if (fanH.p < 0.88) return;
        const near = partyNear(partyPos, tile.tc, 4.0, 18.0);
        // Graceful fanning oscillation
        const fanWave = Math.sin(t * 3.4) * (0.12 + 0.24 * near);
        fanH.group.rotation.z = fanWave;
        fanH.group.rotation.x = Math.sin(t * 3.4 + 0.5) * (0.06 + 0.14 * near);
        // Flames gracefully dip down as the fan cools the pass!
        const cool = 1.0 - 0.36 * near * (0.75 + 0.25 * Math.cos(t * 3.4));
        for (const f of flameNodes) f.h.pivot.scale.y = cool;

        if (tsH.p < 0.85) return;
        ironFan.pose({
          bob: Math.abs(Math.sin(t * 3.4)) * (0.05 + 0.08 * near),
          swayZ: fanWave * 0.45,
          armZ: 0.20 + Math.sin(t * 3.4) * (0.35 + 0.55 * near),
        });
        bullKing.pose({
          bob: Math.abs(Math.sin(t * 4.6)) * (0.06 + 0.14 * near),
          swayZ: Math.sin(t * 4.6) * 0.08 * near,
          armZ: -0.28 + Math.sin(t * 5.8) * (0.30 + 0.48 * near),
        });
        earthDeity.pose({
          bowX: 0.14 * near,
          armZ: 0.18 + Math.sin(t * 3.8) * (0.16 + 0.26 * near),
        });
      },
    });
  }

  return { paintGround, populate };
}

// =================================================================================================================
// WORLD 7 (Tile 7): 盘丝洞镂空蛛网 — Layered Cavern Arches, Elevated Laser-Cut Cobwebs, Zhogou Spring & Stone Lamps
// =================================================================================================================
export function buildWorld7(H, tile, sPath) {
  const rnd = P2.rng(808);
  const paintGround = ({ g, W, H: Hc, ppu, X, Z, rnd: r }) => {
    paintWashBg(g, W, Hc, r, ['#dfd2bc', '#d3c2a8', '#e6dac4']);
    // Zhogou Spring (濯垢泉) warm-celadon pool tucked on North-East side
    const pool = arcPts(3.8, -6.8, 4.4, 2.6, 0, PI * 2, 18);
    drawTornPoly(g, arcPts(3.8, -6.8, 4.9, 3.0, 0, PI * 2, 18), X, Z, r, C.cream, 'rgba(252,246,232,0.7)', ppu);
    drawTornPoly(g, pool, X, Z, r, '#7ea59c', 'rgba(250,244,230,0.65)', ppu);
    drawTornPoly(g, arcPts(3.8, -6.8, 2.8, 1.6, 0, PI * 2, 14), X, Z, r, P2.rgba('#59827a', 0.52), null, ppu);
    // Warm-paper spider-silk pattern lines subtly embossed onto cave floor edges
    g.strokeStyle = P2.rgba(C.cream, 0.45); g.lineWidth = 1.4;
    for (const [cx, cz] of [[-6.5, -6.5], [6.8, 6.8]]) {
      for (let k = 1; k <= 3; k++) {
        g.beginPath(); g.arc(X(cx), Z(cz), k * 0.9 * ppu, 0, PI * 2); g.stroke();
      }
    }
    drawTileRoad(g, sPath.localRoadPts(7), { width: 5.2, ppu, X, Z, rnd: r, color: '#e6d7bb', edgeColor: '#b99f7e' });
  };

  function populate() {
    // 1. HERO CENTERPIECE: TWO TOWERING LAYERED CAVERN ARCHWAYS + ELEVATED LASER-CUT PAPER COBWEB VAULTS!
    // Open passage: openW = 6.0, openH = 4.9 -> party (height ~3.85) walks freely underneath with ZERO clipping!
    const archPts = caveArchPts(11.6, 7.6, 6.0, 4.9);
    const paintCaveArch = (P) => {
      const { box, U } = P, cx = (box.x0 + box.x1) / 2;
      P.gradient('#9e7e5c', '#6e523a', 0.45);
      P.felt(0.95);
      // Faceted rocky cave ribs & hanging stalactite relief layers
      P.layer((g) => {
        g.fillRect(box.x0, box.y0, box.w * 0.22, box.h * 0.72);
        g.fillRect(box.x1 - box.w * 0.22, box.y0, box.w * 0.22, box.h * 0.72);
      }, '#836447', { lip: 0.7, depth: 0.8 });
      // Delicate laser-cut silk cobweb tracery embossed in warm cream & gold across upper arch vault!
      P.draw((g) => {
        const wy = box.y0 + box.h * 0.82;
        g.strokeStyle = P2.rgba(C.cream, 0.90); g.lineWidth = Math.max(0.055, U * 0.012);
        for (let k = 0; k < 10; k++) {
          const a = PI + (k / 9) * PI;
          g.beginPath(); g.moveTo(cx, wy); g.lineTo(cx + Math.cos(a) * box.w * 0.42, wy + Math.sin(a) * box.h * 0.28); g.stroke();
        }
        for (const rFrac of [0.16, 0.28, 0.38]) {
          g.beginPath();
          for (let k = 0; k <= 12; k++) {
            const a = PI + (k / 12) * PI;
            const px = cx + Math.cos(a) * box.w * rFrac, py = wy + Math.sin(a) * box.h * rFrac * 0.72;
            (k ? g.lineTo : g.moveTo).call(g, px, py);
          }
          g.stroke();
        }
      });
      // Hanging moss vines along upper rock rim
      P.layer((g) => {
        for (let i = -3; i <= 3; i++) {
          P2.fillLeaf(g, cx + i * 1.15, box.y1 - 0.85 - (i % 2) * 0.3, 1.1, -PI / 2 + i * 0.08);
        }
      }, C.pine, { lip: 0.6, depth: 0.7 });
      P.innerShade(C.ink, { alpha: 0.35, blurPx: 11 });
    };
    const archMat = tile.stamp(archPts, paintCaveArch);
    // Angled cavern vaults (±0.28 rad) so BOTH tracking view and 2x5 finale overview see rich carved cobwebbed cave depth!
    tile.add(archPts, null, { materials: archMat, x: 4.2, z: 0, yaw: PI / 2 - 0.28, level: true, orderBias: 0.02 });
    tile.add(archPts, null, { materials: archMat, x: -4.2, z: 0, yaw: PI / 2 + 0.28, level: true, orderBias: 0.12 });

    // Grand North-facing Spider Cave Backdrop & Perforated Web Curtain (looks dramatic in finale overview too!)
    const webPts = P2.shape.mound(rnd, { w: 5.2, h: 4.8, lobes: 7, depth: 0.12 });
    const webHoles = [
      arcPts(-1.05, 2.45, 0.56, 0.56, 0, PI * 2, 10),
      arcPts(+1.05, 2.45, 0.56, 0.56, 0, PI * 2, 10),
      arcPts(0.0, 3.55, 0.50, 0.45, 0, PI * 2, 10),
      arcPts(0.0, 1.40, 0.65, 0.55, 0, PI * 2, 10),
    ];
    const paintWebCard = (P) => {
      const { box, U } = P, cx = (box.x0 + box.x1) / 2, cy = box.y0 + box.h * 0.52;
      P.gradient(C.cream, '#e5d8be', 0.4);
      P.felt(0.55);
      P.draw((g) => {
        g.strokeStyle = C.goldDeep; g.lineWidth = Math.max(0.05, U * 0.016);
        for (let k = 0; k < 12; k++) {
          const a = (k / 12) * PI * 2;
          g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * box.w * 0.5, cy + Math.sin(a) * box.h * 0.5); g.stroke();
        }
        for (const r of [0.65, 1.30, 1.95]) {
          g.beginPath(); g.arc(cx, cy, r, 0, PI * 2); g.stroke();
        }
      });
      P.innerShade(C.ochreDark, { alpha: 0.24, blurPx: 6 });
    };
    const webMat = tile.stamp(webPts, paintWebCard, { holes: webHoles });
    // Separated cleanly from crags -> ZERO rock-web overlap!
    tile.add(webPts, null, { materials: webMat, holes: webHoles, x: 0.0, z: -6.2, yaw: 0.08, sway: 0.35 });
    tile.add(webPts, null, { materials: webMat, holes: webHoles, x: -5.4, z: -5.4, yaw: 0.24, scale: 0.78, sway: 0.35 });
    tile.add(webPts, null, { materials: webMat, holes: webHoles, x: 5.2, z: 5.4, yaw: -0.22, scale: 0.80, sway: 0.35 });
    tile.add(webPts, null, { materials: webMat, holes: webHoles, x: 0.0, z: 6.2, yaw: -0.06, scale: 0.82, sway: 0.35 });

    // Flanking layered cave crags (spaced cleanly clear of webs!), stone lanterns & spring ripples
    const cragP = cragPts(4.6, 5.4, 0.22, 81);
    const cragM = tile.stamp(cragP, paintCrag({ stone: '#987c5d', dark: '#664e38', accent: C.cream }));
    for (const [lx, lz, sc] of [[-8.6, -7.2, 1.05], [8.6, -7.0, 1.0], [-8.4, 6.8, 0.88], [8.6, 7.0, 0.85]]) {
      tile.add(cragP, null, { materials: cragM, x: lx, z: lz, yaw: (rnd() - 0.5) * 0.35, scale: sc, cross: 'half' });
    }
    const slPts = makeStoneLanternOutline(2.5);
    const slMat = tile.stamp(slPts, paintLantern({ body: '#7c6248', core: C.glow, cap: C.gold }));
    for (const [lx, lz] of [[-1.6, -4.0], [1.6, -4.0], [-5.8, 4.2], [5.8, 4.2]]) {
      tile.add(slPts, null, { materials: slMat, x: lx, z: lz, cross: true, glow: true });
    }
    const wvPts = waveStripPts(4.2, 1.0, 4);
    tile.add(wvPts, paintWave({ base: '#7ea59c', deep: '#59827a', foam: C.cream }), { x: 4.0, z: -7.2, sway: 0.6 });

    // 2. IN-WORLD PLAQUE & ICONIC CHARACTERS: 红/紫/翠/金四位蜘蛛精舞袖结网 + 悬空垂丝灵蛛上下弹跳!
    placePlaque(H, tile, '盘丝洞', '七蛛女结网', { x: 7.9, z: -3.45, yaw: -0.26 });
    const spRed = buildNpcPuppet(H.paper, {
      name: 'spider_red', height: 2.40, robe: C.vermilion, robeTrim: C.goldLight, sash: C.peach,
      hat: 'spider', hatCol: C.goldLight, armProp: 'ribbon', propCol: C.peach, armSide: -1,
    });
    const spPlum = buildNpcPuppet(H.paper, {
      name: 'spider_plum', height: 2.40, robe: '#7e586a', robeTrim: C.cream, sash: C.goldLight,
      hat: 'spider', hatCol: C.goldLight, armProp: 'ribbon', propCol: '#d9aebc', armSide: 1,
    });
    const spJade = buildNpcPuppet(H.paper, {
      name: 'spider_jade', height: 2.28, robe: C.jade, robeTrim: C.cream, sash: C.gold,
      hat: 'spider', hatCol: C.goldLight, armProp: 'ribbon', propCol: C.cream, armSide: -1,
    });
    const spGold = buildNpcPuppet(H.paper, {
      name: 'spider_gold', height: 2.28, robe: C.gold, robeTrim: C.cream, sash: C.vermilion,
      hat: 'spider', hatCol: C.vermilion, armProp: 'ribbon', propCol: C.goldLight, armSide: 1,
    });
    const spH = placeNpc(tile, spRed, { x:  1.6, z: -3.35, yaw: -0.20 });
    placeNpc(tile, spPlum,            { x: -1.8, z: -3.35, yaw:  0.22 });
    placeNpc(tile, spJade,            { x:  2.2, z:  3.65, yaw: -0.26 });
    placeNpc(tile, spGold,            { x: -2.2, z:  3.65, yaw:  0.26 });

    // Two playful paper spiders dangling on silk threads safely high overhead under the cave arches!
    const danglingSpiders = [];
    for (const [sx, sz, ph] of [[2.8, -0.4, 0], [-2.8, 0.4, 1.7]]) {
      const spNode = new THREE.Group();
      const spMesh = buildInteractiveProp(H.paper, 'spider', 0.90);
      spMesh.position.y = 4.45; // safely clear above Tang's Pilu crown (~3.85) -> ZERO clipping!
      spNode.add(spMesh);
      spNode.userData.follow = (p) => { spNode.visible = p > 0.7; spNode.scale.setScalar(Math.min(1, Math.max(0.01, (p - 0.7) / 0.3))); };
      spNode.userData.follow(0);
      const h = tile.add(null, null, { node: spNode, height: 2.0, x: sx, z: sz, yaw: -0.22, self: true, level: true, orderBias: 0.16 });
      danglingSpiders.push({ mesh: spMesh, h, ph });
    }

    tile.addMover({
      reset() {
        spRed.pose(); spPlum.pose(); spJade.pose(); spGold.pose();
        for (const s of danglingSpiders) s.mesh.position.y = 4.45;
      },
      update(t, dt, partyPos) {
        if (spH.p < 0.85) return;
        const near = partyNear(partyPos, tile.tc, 4.0, 14.0);
        // Four Spider Spirits dance & cast colorful silk ribbons in counter-phase!
        const dance = (npc, phase, dir) => npc.pose({
          bob: Math.abs(Math.sin(t * 4.4 + phase)) * (0.06 + 0.14 * near),
          swayZ: Math.sin(t * 3.8 + phase) * (0.07 + 0.10 * near),
          xOff: Math.sin(t * 2.2 + phase) * 0.25 * near,
          armZ: dir * (0.28 + Math.sin(t * 6.0 + phase) * (0.34 + 0.44 * near)),
        });
        dance(spRed, 0.0, 1);
        dance(spPlum, 1.4, -1);
        dance(spJade, 2.6, 1);
        dance(spGold, 3.8, -1);
        for (const s of danglingSpiders) {
          s.mesh.position.y = 4.65 - (0.30 + 0.35 * near) * Math.abs(Math.sin(t * 3.2 + s.ph));
          s.mesh.rotation.y = Math.sin(t * 2.5 + s.ph) * 0.45;
        }
      },
    });
  }

  return { paintGround, populate };
}

// =================================================================================================================
// WORLD 8 (Tile 8): 天竺国彩楼明月 — Exotic Tianzhu Domed Pavilions, Silk-Ball Tower, Date Palms & Giant Full Moon!
// =================================================================================================================
export function buildWorld8(H, tile, sPath) {
  const rnd = P2.rng(909);
  const paintGround = ({ g, W, H: Hc, ppu, X, Z, rnd: r }) => {
    paintWashBg(g, W, Hc, r, ['#f1e1c1', '#e8d0a6', '#f4e6c9']);
    // Ornate Tianzhu woven festival carpet running down the ceremonial avenue
    drawTileRoad(g, sPath.localRoadPts(8), { width: 5.4, ppu, X, Z, rnd: r, color: '#edd4ab', edgeColor: C.vermilion, stones: false });
    // Decorative warm-vermilion & gold carpet trim lines
    g.strokeStyle = P2.rgba(C.vermilion, 0.55); g.lineWidth = 0.22 * ppu;
    g.beginPath(); g.moveTo(X(-11), Z(-2.1)); g.lineTo(X(11), Z(-2.1)); g.stroke();
    g.beginPath(); g.moveTo(X(-11), Z(2.1)); g.lineTo(X(11), Z(2.1)); g.stroke();
    // Festival carpet diamonds
    g.fillStyle = P2.rgba(C.gold, 0.45);
    for (let u = -8; u <= 8; u += 3.2) {
      g.beginPath();
      g.moveTo(X(u), Z(-0.7)); g.lineTo(X(u + 0.9), Z(0)); g.lineTo(X(u), Z(0.7)); g.lineTo(X(u - 0.9), Z(0));
      g.closePath(); g.fill();
    }
  };

  function populate() {
    // 1. HERO CENTERPIECE: HUGE WARM CREAM FULL MOON DISC WITH CASSIA TREE & JADE RABBIT (frames completely inside view!)
    const moonR = 3.25;
    const moonCY = 4.15;
    const moonPts = snapBase([
      [-1.25, 0], [1.25, 0], [1.25, 1.1],
      ...arcPts(0, moonCY, moonR, moonR, -PI * 0.38, PI * 1.38, 28),
      [-1.25, 1.1],
    ]);
    const paintMoon = (P) => {
      const { box } = P, cx = (box.x0 + box.x1) / 2, cy = box.y0 + moonCY;
      P.gradient('#fbf4e2', '#eeddb8', 0.45);
      P.felt(0.5);
      // Glowing golden moon aura ring
      P.layer((g) => {
        g.beginPath(); g.arc(cx, cy, moonR * 0.88, 0, PI * 2); g.fill();
      }, '#faecc6', { lip: 0.7, depth: 0.7 });
      // Sculpted Cassia tree (桂树) & leaping Jade Rabbit (玉兔) silhouette inside the moon!
      P.layer((g) => {
        P2.fillLimb(g, cx - 1.0, cy - 1.9, cx - 1.2, cy - 0.5, cx - 0.5, cy + 0.95, 0.30, 0.12);
        P2.fillLimb(g, cx - 0.85, cy + 0.1, cx - 0.15, cy + 0.7, cx + 0.5, cy + 1.35, 0.16, 0.07);
        for (const [lx, ly, a] of [[-1.35, 1.0, 2.4], [-0.75, 1.45, 1.7], [0.1, 1.5, 1.1], [0.68, 1.15, 0.6], [-1.6, 0.25, 2.8]]) {
          P2.fillLeaf(g, cx + lx, cy + ly, 0.98, a);
        }
        g.beginPath();
        g.ellipse(cx + 0.75, cy - 0.62, 0.76, 0.48, 0.22, 0, PI * 2);
        g.ellipse(cx + 1.35, cy - 0.18, 0.36, 0.29, 0.1, 0, PI * 2);
        g.ellipse(cx + 1.15, cy + 0.38, 0.13, 0.42, -0.35, 0, PI * 2);
        g.ellipse(cx + 1.38, cy + 0.35, 0.13, 0.38, -0.1, 0, PI * 2);
        g.ellipse(cx - 0.02, cy - 0.74, 0.21, 0.21, 0, 0, PI * 2);
        g.fill();
      }, C.gold, { lip: 0.75, depth: 0.8 });
      // Ornate vermilion cloud pedestal concealing moon foot
      P.layer((g) => {
        g.fillRect(box.x0 - 0.2, box.y0, box.w + 0.4, 1.35);
      }, C.vermilion, { lip: 0.7, depth: 0.8 });
      P.glow((g) => {
        g.fillStyle = '#ffffff';
        g.beginPath(); g.arc(cx, cy, moonR * 0.80, 0, PI * 2); g.fill();
      });
      P.innerShade(C.goldDeep, { alpha: 0.2, blurPx: 10 });
    };
    tile.add(moonPts, paintMoon, { x: 0.0, z: -7.8, yaw: 0.04, glow: true, orderBias: 0.08 });

    // 2. EXOTIC TIANZHU ONION-DOME SILK-BALL PAVILIONS (异域穹顶彩楼) flanking both sides!
    const domeP = tianzhuDomePts(4.8, 6.4);
    const paintTianzhu = (mainCol = C.gold, domeCol = C.vermilion) => (P) => {
      const { box, U } = P, cx = (box.x0 + box.x1) / 2;
      P.gradient(P2.shade(mainCol, 0.12), P2.shade(mainCol, -0.10), 0.45);
      P.felt(0.75);
      // Exotic pointed horseshoe-arch glowing windows
      P.layer((g) => {
        g.fillRect(box.x0, box.y0, box.w, box.h * 0.12);
        g.fillRect(box.x0, box.y0 + box.h * 0.46, box.w, box.h * 0.09);
      }, domeCol, { lip: 0.75, depth: 0.8 });
      P.draw((g) => {
        for (const ox of [-0.24, 0, 0.24]) {
          const wx = cx + ox * box.w, wy = box.y0 + box.h * 0.20, ww = box.w * 0.14, wh = box.h * 0.20;
          g.fillStyle = C.glow;
          g.beginPath(); g.arc(wx, wy + wh * 0.65, ww * 0.55, PI, 0); g.lineTo(wx + ww * 0.55, wy); g.lineTo(wx - ww * 0.55, wy); g.closePath(); g.fill();
          g.strokeStyle = C.lacquer; g.lineWidth = U * 0.015; g.stroke();
        }
      });
      P.glow((g) => {
        g.fillStyle = '#ffffff';
        for (const ox of [-0.24, 0, 0.24]) {
          const wx = cx + ox * box.w, wy = box.y0 + box.h * 0.21, ww = box.w * 0.11, wh = box.h * 0.18;
          g.fillRect(wx - ww / 2, wy, ww, wh);
        }
      });
      // Ribbed exotic onion dome crown
      P.layer((g) => g.fillRect(box.x0 - 0.3, box.y0 + box.h * 0.54, box.w + 0.6, box.h * 0.48), domeCol, { rim: 0.85, lip: 0.8, depth: 0.9 });
      P.draw((g) => {
        g.strokeStyle = P2.rgba(C.goldLight, 0.68); g.lineWidth = U * 0.022;
        for (const ox of [-0.22, 0, 0.22]) {
          g.beginPath(); g.moveTo(cx + ox * box.w, box.y0 + box.h * 0.55); g.quadraticCurveTo(cx + ox * box.w * 1.4, box.y0 + box.h * 0.78, cx, box.y1); g.stroke();
        }
      });
      P.innerShade(C.ink, { alpha: 0.28, blurPx: 9 });
    };
    const tzMatA = tile.stamp(domeP, paintTianzhu('#f0d8a8', C.vermilion), { cross: true });
    const tzMatB = tile.stamp(domeP, paintTianzhu('#eed2a2', C.gold), { cross: true });
    tile.add(domeP, null, { materials: tzMatA, x: -6.2, z: -5.8, yaw: 0.22, cross: true, glow: true });
    tile.add(domeP, null, { materials: tzMatB, x: 6.2, z: -5.8, yaw: -0.22, cross: true, glow: true });
    tile.add(domeP, null, { materials: tzMatB, x: -5.4, z: 6.2, yaw: 0.30, scale: 0.80, cross: true, glow: true });
    tile.add(domeP, null, { materials: tzMatA, x: 5.4, z: 6.2, yaw: -0.30, scale: 0.80, cross: true, glow: true });

    // 3. SILK-BALL FESTIVAL GATEWAY ARCH (angled ±0.28 rad so full crimson/gold facade shows from BOTH tracking & finale!)
    const festGate = gateFacadePts(9.2, 5.0, 1.6, 5.8, 4.6);
    tile.add(festGate.pts, paintTempleFacade({
      wall: C.gold, pillar: C.vermilion, roof: C.lacquer, trim: C.goldLight, wallRatio: 0.74, glow: true,
    }), { x: 0.0, z: 0, yaw: PI / 2 - 0.28, level: true, glow: true, orderBias: 0.04 });

    // 4. DATE PALMS (椰枣树 — trunk overlaps all 5 fronds cleanly so 100% single connected cutout!) & GLOWING FESTIVAL LANTERNS
    const palmPts = P2.fromDrawing((g) => {
      D.poly(g, [[-0.26, 0], [0.28, 0], [0.20, 4.15], [-0.18, 4.15]]);
      D.ell(g, 0, 3.95, 0.42, 0.34); // solid crown hub uniting all fronds!
      for (const [dx, dy, a] of [[-0.92, 3.65, 0.48], [-0.68, 4.10, 0.22], [0, 4.28, 0], [0.68, 4.10, -0.22], [0.92, 3.65, -0.48]]) {
        D.ell(g, dx, dy, 0.74, 0.26, a);
      }
    }, { w: 4.0, h: 4.9, name: 'datePalm' });
    const palmPaint = (P) => {
      const { box } = P;
      P.gradient(C.sage, C.pine, 0.4); P.felt(0.8);
      P.layer((g) => g.fillRect(box.x0 + box.w * 0.38, box.y0, box.w * 0.24, box.h * 0.74), C.wood, { lip: 0.7 });
      P.marks('stripe', { color: C.woodDark, alpha: 0.45, size: 0.06, region: { ...box, y1: box.y0 + box.h * 0.72 } });
      P.innerShade(C.ink, { alpha: 0.26, blurPx: 7 });
    };
    const palmMat = tile.stamp(palmPts, palmPaint, { cross: true });
    for (const [lx, lz, sc] of [[-8.6, -4.4, 1.0], [8.6, -4.4, 1.0], [-8.4, 4.8, 0.88], [8.4, 4.8, 0.88]]) {
      tile.add(palmPts, null, { materials: palmMat, x: lx, z: lz, yaw: 0.28, scale: sc, cross: true, sway: 0.65 });
    }
    const lpPts = makePalaceLanternPost(3.6);
    const lpMat = tile.stamp(lpPts, paintLantern({ body: C.vermilion, core: C.glow, cap: C.goldLight }));
    for (const [lx, lz] of [[-3.2, -3.7], [3.2, -3.7], [-2.8, 4.0], [4.6, 4.0]]) {
      tile.add(lpPts, null, { materials: lpMat, x: lx, z: lz, cross: true, glow: true, sway: 0.35 });
    }

    // 5. IN-WORLD PLAQUE & ICONIC CHARACTERS: 玉兔假公主抛大红绣球 + 天竺国王欢庆 + 琵琶乐女起舞!
    placePlaque(H, tile, '天竺国', '彩楼抛绣球', { x: 1.8, z: 3.65, yaw: -0.24 });
    const rabbitPrincess = buildNpcPuppet(H.paper, {
      name: 'yutu_princess', height: 2.58, robe: C.vermilion, robeTrim: C.goldLight, sash: C.gold,
      hat: 'tianzhu', hatCol: C.gold, armProp: 'silkBall', armSide: -1,
    });
    const tianzhuKing = buildNpcPuppet(H.paper, {
      name: 'tianzhu_king', height: 2.62, robe: C.gold, robeTrim: C.vermilion, sash: C.lacquer,
      hat: 'crown', hatCol: C.vermilion, beard: true, armProp: 'wave', armSide: -1,
    });
    const pipaDancer = buildNpcPuppet(H.paper, {
      name: 'tianzhu_pipa', height: 2.32, robe: C.ochre, robeTrim: C.goldLight, sash: C.vermilion,
      hat: 'maiden', hatCol: C.gold, armProp: 'pipa', armSide: 1,
    });
    const rpH = placeNpc(tile, rabbitPrincess, { x: -1.6, z: -3.35, yaw: -0.22 });
    placeNpc(tile, tianzhuKing,                { x:  2.2, z: -3.45, yaw: -0.26 });
    placeNpc(tile, pipaDancer,                 { x: -1.6, z:  3.65, yaw: -0.22 });

    // Real animated 3D Crimson Silk Ball flying in a joyful parabolic arc from Jade Rabbit Princess out over the street!
    const ballRoot = new THREE.Group();
    const flyingBall = buildInteractiveProp(H.paper, 'silkBall', 1.15);
    ballRoot.add(flyingBall);
    ballRoot.userData.follow = (p) => { ballRoot.visible = p > 0.8; };
    ballRoot.userData.follow(0);
    tile.add(null, null, { node: ballRoot, height: 1.5, x: -1.6, z: -3.0, yaw: -0.22, self: true, level: true, orderBias: 0.18 });

    tile.addMover({
      reset() {
        rabbitPrincess.pose(); tianzhuKing.pose(); pipaDancer.pose();
        flyingBall.position.set(0, 2.2, 0.3);
      },
      update(t, dt, partyPos) {
        if (rpH.p < 0.85) return;
        const near = partyNear(partyPos, tile.tc, 4.0, 14.0);
        // Periodic lively silk-ball toss cycle (1.6s period) peaking as Tang Monk rides past!
        const cyc = (t * 0.72) % 1;
        const arc = Math.sin(cyc * PI); // 0 -> 1 -> 0
        flyingBall.position.set(
          Math.sin(cyc * PI) * 0.8,
          2.25 + arc * (1.85 + 0.85 * near),
          0.35 + cyc * (2.2 + 1.2 * near),
        );
        flyingBall.rotation.z = t * 4.5;
        flyingBall.rotation.y = Math.sin(t * 3.0) * 0.5;
        // Jade Rabbit Princess tosses joyfully & sways as Wukong spots her moon reflection!
        rabbitPrincess.pose({
          bob: Math.abs(Math.sin(t * 4.5)) * (0.06 + 0.14 * near),
          swayZ: Math.sin(t * 4.5) * 0.08 * near,
          armZ: 0.25 + arc * (0.55 + 0.40 * near),
        });
        tianzhuKing.pose({
          bob: Math.abs(Math.sin(t * 3.6)) * (0.05 + 0.10 * near),
          armZ: 0.30 + Math.sin(t * 5.8) * (0.25 + 0.35 * near),
        });
        pipaDancer.pose({
          bob: Math.abs(Math.sin(t * 4.8)) * (0.06 + 0.12 * near),
          swayZ: Math.sin(t * 3.2) * 0.10,
          armZ: -0.15 + Math.sin(t * 9.0) * 0.22,
        });
      },
    });
  }

  return { paintGround, populate };
}

// =================================================================================================================
// WORLD 9 (Tile 9): 灵山大雷音寺 — Grand Thunderclap Temple, Twin Golden Pagodas, Spinning Dharma Halo & Unfolding Sutra!
// =================================================================================================================
export function buildWorld9(H, tile, sPath) {
  const rnd = P2.rng(1010);
  const paintGround = ({ g, W, H: Hc, ppu, X, Z, rnd: r }) => {
    paintWashBg(g, W, Hc, r, ['#f6ebd2', '#efe0be', '#f8f0dc']);
    // Radiant golden sacred lotus courtyard floor!
    drawTornPoly(g, [[-10.2, -10.2], [10.2, -10.2], [10.2, 10.2], [-10.2, 10.2]], X, Z, r, '#f3e7cb', 'rgba(255,250,236,0.85)', ppu);
    // Sacred golden lotus medallion right at party arrival plaza (lx = +2.8, lz = 0)
    const cx = X(2.4), cz = Z(0);
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * PI * 2;
      g.fillStyle = k % 2 ? P2.rgba(C.goldLight, 0.55) : P2.rgba(C.peach, 0.42);
      g.beginPath(); g.ellipse(cx + Math.cos(a) * 2.4 * ppu, cz + Math.sin(a) * 2.4 * ppu, 1.3 * ppu, 0.62 * ppu, a, 0, PI * 2); g.fill();
    }
    g.strokeStyle = P2.rgba(C.gold, 0.72); g.lineWidth = 3;
    g.beginPath(); g.arc(cx, cz, 3.6 * ppu, 0, PI * 2); g.stroke();
    // Stepped golden Lingyun approach stairs on West side
    for (let i = 0; i < 4; i++) {
      const sx = -2.2 - i * 0.7;
      g.fillStyle = P2.rgba(C.goldLight, 0.25 + i * 0.12);
      g.fillRect(X(sx - 0.65), Z(-4.6), 0.65 * ppu, 9.2 * ppu);
      g.strokeStyle = P2.rgba(C.goldDeep, 0.4); g.lineWidth = 2;
      g.strokeRect(X(sx - 0.65), Z(-4.6), 0.65 * ppu, 9.2 * ppu);
    }
    drawTileRoad(g, sPath.localRoadPts(9), { width: 5.4, ppu, X, Z, rnd: r, color: '#f6ebd0', edgeColor: C.gold });
  };

  function populate() {
    // 1. CROWNING HERO LANDMARK: GRAND THUNDERCLAP TEMPLE (大雷音寺重檐金殿) angled heroically SE
    // so BOTH the approaching Westbound tracking camera AND the 2x5 finale camera see its majestic gilded facade!
    const temple = gateFacadePts(9.2, 4.8, 2.8, 2.8, 2.8);
    tile.add(temple.pts, paintTempleFacade({
      wall: '#fbf2dc', pillar: C.vermilion, roof: C.gold, trim: C.goldLight, wallRatio: 0.60, glow: true, plaque: true,
    }), { x: -3.4, z: -5.4, yaw: 0.36, glow: true, level: true, orderBias: 0.04 });

    // 2. RADIANT SPINNING GOLDEN DHARMA HALO WHEEL (暖金镂空放射状佛光纸轮) framed right BEHIND Thunderclap Temple!
    // Folds cleanly INWARD (SE) so ZERO nudging onto the road!
    const haloR = 4.2;
    const haloPts = [];
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * PI * 2;
      const rad = i % 2 === 0 ? haloR : haloR * 0.80;
      haloPts.push([Math.cos(a) * rad, Math.sin(a) * rad + haloR + 1.0]);
    }
    const haloHoles = [];
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * PI * 2;
      haloHoles.push(arcPts(Math.cos(a) * 2.25, Math.sin(a) * 2.25 + haloR + 1.0, 0.55, 0.55, 0, PI * 2, 8));
    }
    const paintHalo = (P) => {
      const { box, U } = P, cx = (box.x0 + box.x1) / 2, cy = box.y0 + haloR + 1.0;
      P.gradient(C.goldLight, C.gold, 0.4);
      P.felt(0.45);
      P.draw((g) => {
        g.strokeStyle = C.cream; g.lineWidth = U * 0.025;
        g.beginPath(); g.arc(cx, cy, haloR * 0.72, 0, PI * 2); g.stroke();
        g.beginPath(); g.arc(cx, cy, haloR * 0.36, 0, PI * 2); g.stroke();
      });
      P.glow((g) => {
        g.fillStyle = '#ffffff';
        g.beginPath(); g.arc(cx, cy, haloR * 0.76, 0, PI * 2); g.fill();
      });
    };
    const haloWheelGroup = new THREE.Group();
    const hub = new THREE.Group();
    hub.position.set(0, 5.2, 0);
    const centeredHaloPts = haloPts.map(([x, y]) => [x, y - (haloR + 1.0)]);
    const centeredHoles = haloHoles.map((h) => h.map(([x, y]) => [x, y - (haloR + 1.0)]));
    const wheelMesh = makeCard(centeredHaloPts, {
      ...tile.cardOpts(1, 0.9), paint: paintHalo, holes: centeredHoles, back: 'mirror', folds: [],
    });
    H.glowing(wheelMesh);
    hub.add(wheelMesh);
    haloWheelGroup.add(hub);
    // Placed right behind Thunderclap Temple (-4.2, -7.2) with yaw=0.36 -> pickInwardFold folds it cleanly SE (+Z) inside tile!
    tile.add(null, null, { node: haloWheelGroup, height: 8.4, x: -4.2, z: -7.2, yaw: 0.36, glow: true, level: true, orderBias: 0.08 });
    tile.addMover({
      reset() { hub.rotation.z = 0; },
      update(t) { hub.rotation.z = t * 0.32; },
    });

    // 3. TWIN MULTI-TIER GILDED PAGODAS (多层鎏金宝塔) framing West & South-West of the sanctum!
    const pagPts = pagodaOutline(4.4, 8.0, 3);
    const pagMat = tile.stamp(pagPts, paintPagoda({ wall: '#faf1dc', roof: C.gold, pillar: C.vermilion, tiers: 3 }), { cross: true });
    tile.add(pagPts, null, { materials: pagMat, x: -8.2, z: -3.2, yaw: 0.25, cross: true, glow: true, orderBias: 0.06 });
    tile.add(pagPts, null, { materials: pagMat, x: -7.4, z: 6.2, yaw: -0.22, cross: true, glow: true, orderBias: 0.06 });
    // East golden guardian pavilion on North-East flank for lush temple complex silhouette
    const nePag = pagodaOutline(3.6, 5.8, 2);
    tile.add(nePag, paintPagoda({ wall: '#faf1dc', roof: C.gold, pillar: C.vermilion, tiers: 2 }), { x: 4.8, z: -6.8, yaw: -0.18, cross: true, glow: true, orderBias: 0.07 });

    // 4. SACRED UNFOLDING GOLDEN SUTRA SCROLL ON LOTUS ALTAR (positioned heroically in front of halting pilgrims at (-4.8, 0.4)!)
    const scrollGroup = new THREE.Group();
    const copts = tile.cardOpts(1, 1.0);
    const altarBase = makeCard(lotusClusterPts(2.8, 1.45), {
      ...copts, back: 'mirror',
      paint: (P) => {
        P.gradient(C.peach, C.vermilion, 0.3); P.felt(0.6);
        P.layer((g) => g.fillRect(P.box.x0, P.box.y0, P.box.w, P.box.h * 0.32), C.gold, { lip: 0.7 });
      },
    });
    scrollGroup.add(altarBase);
    const paintSutraWing = (P) => {
      const { box } = P;
      P.gradient('#fdf6e2', '#eed9a8', 0.4); P.felt(0.5);
      P.layer((g) => g.fillRect(box.x0, box.y0, box.w * 0.14, box.h), C.gold, { lip: 0.7 });
      P.layer((g) => g.fillRect(box.x1 - box.w * 0.14, box.y0, box.w * 0.14, box.h), C.gold, { lip: 0.7 });
      P.draw((g) => {
        g.fillStyle = P2.rgba(C.goldDeep, 0.65);
        for (let i = 0; i < 4; i++) g.fillRect(box.x0 + box.w * (0.24 + i * 0.16), box.y0 + box.h * 0.18, box.w * 0.06, box.h * 0.64);
      });
      P.glow((g) => { g.fillStyle = '#ffffff'; g.fillRect(box.x0 + 0.1, box.y0 + 0.1, box.w - 0.2, box.h - 0.2); });
    };
    const wingL = new THREE.Group(); wingL.position.set(0, 1.35, 0.05);
    const wingR = new THREE.Group(); wingR.position.set(0, 1.35, 0.05);
    const sCardL = makeCard(P2.shape.rect(1.30, 1.05).map(([x, y]) => [x - 0.65, y]), { ...copts, paint: paintSutraWing, back: 'mirror', folds: ['right'] });
    const sCardR = makeCard(P2.shape.rect(1.30, 1.05).map(([x, y]) => [x + 0.65, y]), { ...copts, paint: paintSutraWing, back: 'mirror', folds: ['left'] });
    H.glowing(sCardL); H.glowing(sCardR);
    wingL.add(sCardL); wingR.add(sCardR);
    scrollGroup.add(wingL, wingR);
    const scrollH = tile.add(null, null, { node: scrollGroup, height: 2.5, x: -4.4, z: 0.6, yaw: 0.62, glow: true, level: true, orderBias: 0.10 });
    tile.addMover({
      reset() { wingL.rotation.y = 1.15; wingR.rotation.y = -1.15; },
      update(t) {
        // Sutra scroll unfolds radiantly open as pilgrims arrive at Lingshan (t = 38..41s)!
        const u = Math.max(0, Math.min(1, (t - 37.5) / 2.8));
        const e = u * u * (3 - 2 * u);
        wingL.rotation.y = 1.15 * (1 - e);
        wingR.rotation.y = -1.15 * (1 - e);
        if (scrollH.p > 0.9) {
          wingL.position.y = 1.25 + Math.sin(t * 2.2) * 0.06;
          wingR.position.y = 1.25 + Math.sin(t * 2.2) * 0.06;
        }
      },
    });

    // 5. CARVED LOTUS BALUSTRADES, SUTRA PILLARS (经幢) & AUSPICIOUS GOLDEN CLOUDS (祥云)
    const lotPts = lotusClusterPts(3.6, 1.8);
    const lotMat = tile.stamp(lotPts, (P) => {
      P.gradient('#f2bc9e', C.peach, 0.35); P.felt(0.6);
      P.layer((g) => g.fillRect(P.box.x0, P.box.y0, P.box.w, P.box.h * 0.32), C.goldLight, { lip: 0.7 });
      P.innerShade(C.vermilion, { alpha: 0.22, blurPx: 6 });
    });
    for (const [lx, lz] of [[0.6, -4.4], [0.6, 4.4], [5.8, -4.6], [5.8, 4.6]]) {
      tile.add(lotPts, null, { materials: lotMat, x: lx, z: lz, yaw: 0.1, scale: 0.95 });
    }
    const cldPts = cloudPts(4.4, 1.8);
    const cldMat = tile.stamp(cldPts, paintCloud({ base: C.cream, accent: C.goldLight }));
    for (const [lx, lz, sc] of [[-1.6, -7.8, 1.1], [3.6, -7.6, 1.0], [7.8, -7.2, 0.95], [1.6, 7.6, 1.0], [7.4, 7.2, 0.95]]) {
      tile.add(cldPts, null, { materials: cldMat, x: lx, z: lz, yaw: (rnd() - 0.5) * 0.3, scale: sc, sway: 0.38 });
    }
    // Gilded sutra pillars & palace lanterns lining the sacred Lingyun avenue
    const pillarPts = makeStoneLanternOutline(3.6);
    const pillarMat = tile.stamp(pillarPts, paintLantern({ body: C.gold, core: C.glow, cap: C.vermilion }));
    for (const [lx, lz] of [[-1.6, -4.4], [-1.6, 4.4], [3.4, -4.6], [3.4, 4.6], [8.2, -4.2], [8.2, 4.2]]) {
      tile.add(pillarPts, null, { materials: pillarMat, x: lx, z: lz, cross: true, glow: true });
    }

    // 6. IN-WORLD PLAQUE & SACRED FINALE CHARACTERS: 如来佛祖莲台授经 + 阿傩迦叶二尊者奉卷 + 观音菩萨净瓶洒福!
    placePlaque(H, tile, '大雷音寺', '灵山取经功成', { x: 2.2, z: -3.55, yaw: -0.18 });
    const buddha = buildNpcPuppet(H.paper, {
      name: 'rulai_buddha', height: 3.45, robe: C.gold, robeTrim: C.goldLight, sash: C.vermilion,
      skin: '#f8dca6', seated: true, hat: 'buddha', armProp: 'wave', armSide: 1,
    });
    const ananda = buildNpcPuppet(H.paper, {
      name: 'ananda', height: 2.35, robe: '#d69c46', robeTrim: C.goldLight, sash: C.vermilion,
      hat: 'monk', armProp: 'scroll', propCol: '#fdf3d6', armSide: 1,
    });
    const kasyapa = buildNpcPuppet(H.paper, {
      name: 'kasyapa', height: 2.35, robe: '#c88c3c', robeTrim: C.goldLight, sash: C.vermilion,
      hat: 'monk', armProp: 'scroll', propCol: '#fdf3d6', armSide: -1,
    });
    const guanyin = buildNpcPuppet(H.paper, {
      name: 'guanyin', height: 2.68, robe: '#faf2e0', robeTrim: C.goldLight, sash: C.jade,
      hat: 'guanyin', armProp: 'willow', armSide: -1,
    });
    const bdH = placeNpc(tile, buddha, { x: -2.4, z: -3.55, yaw:  0.34, glow: true });
    placeNpc(tile, ananda,             { x: -5.4, z: -1.75, yaw:  0.55 });
    placeNpc(tile, kasyapa,            { x: -5.0, z:  2.75, yaw:  0.78 });
    placeNpc(tile, guanyin,            { x:  5.0, z: -3.55, yaw: -0.22 });

    tile.addMover({
      reset() { buddha.pose(); ananda.pose(); kasyapa.pose(); guanyin.pose(); },
      update(t, dt, partyPos) {
        if (bdH.p < 0.85) return;
        const near = partyNear(partyPos, tile.tc, 6.0, 16.0);
        // Radiant Tathagata Buddha gently nods & raises golden blessing hand as pilgrims arrive!
        buddha.pose({
          bob: Math.sin(t * 1.8) * 0.06,
          bowX: -0.05 + 0.04 * Math.sin(t * 1.8),
          armZ: -0.22 - 0.25 * near + Math.sin(t * 2.2) * 0.12,
        });
        // Ananda & Kasyapa bow reverently presenting the unfolding Golden Sutra Scroll!
        ananda.pose({ bowX: 0.22 * near, armZ: -0.18 - 0.18 * near + Math.sin(t * 2.4) * 0.08 });
        kasyapa.pose({ bowX: 0.22 * near, armZ: 0.18 + 0.18 * near - Math.sin(t * 2.4) * 0.08 });
        // Guanyin Bodhisattva gracefully waves her willow branch & jade vase bestowing blessings!
        guanyin.pose({
          bob: Math.sin(t * 2.0 + 0.7) * 0.05,
          bowX: 0.12 * near,
          armZ: 0.18 + Math.sin(t * 2.8) * (0.16 + 0.24 * near),
        });
      },
    });
  }

  return { paintGround, populate };
}

export const WORLD_BUILDERS = [
  buildWorld0, buildWorld1, buildWorld2, buildWorld3, buildWorld4,
  buildWorld5, buildWorld6, buildWorld7, buildWorld8, buildWorld9,
];
