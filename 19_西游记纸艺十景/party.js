// party.js — The 4-member Journey to the West papercraft pilgrimage party:
//   1. Sun Wukong (孙悟空) leading with golden headband, tiger-skin kilt & Ruyi Jingu Bang
//   2. Tang Sanzang riding White Dragon Horse (唐僧骑白龙马) with authentic 4-leg diagonal quadruped gait
//   3. Zhu Bajie (猪八戒) carrying Nine-Tooth Rake (九齿钉耙)
//   4. Sha Wujing (沙僧) carrying shoulder yoke & luggage bundles (扁担行李)
// Every figure is a multi-card 3D T-layered paper puppet adhering strictly to mechanisms.md sec 12:
// overlapping cards separated by >= 2 thicknesses, limbs pivoted outside torso, profile cards wholly behind front cards,
// verified by cardClips() === 0 across standing & full stride cycle!
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, hinge, FlapSpring, cardClips } from 'papercraft/lib/paperkit-3d.js';
import { C } from './palette.js';

const D = P2.draw2;
const PROFILE = -Math.PI / 2; // profile card's +x points forward (+z)
const T = 0.044;                // paper card thickness for figures
const GAP = 0.030;              // guaranteed air clearance between layered cards
const SIDE = 0.026;             // lateral clearance beside torso so swinging limbs NEVER clip

function ext([pts]) {
  return pts.reduce((e, [x, y]) => ({
    x0: Math.min(e.x0, x), x1: Math.max(e.x1, x),
    y0: Math.min(e.y0, y), y1: Math.max(e.y1, y),
  }), { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity });
}

function behind(piece, z0) {
  return z0 - T / 2 - GAP - ext(piece).x1;
}

function band(pts, lo, hi, k = 1) {
  return [[lo, 1], [hi, -1]].reduce((poly, [v, s]) => {
    const out = [];
    const ok = (p) => s * (p[k] - v) >= 0;
    poly.forEach((a, i) => {
      const b = poly[(i + 1) % poly.length];
      if (ok(a)) out.push(a);
      if (ok(a) !== ok(b)) {
        const t = (v - a[k]) / (b[k] - a[k]);
        out.push(k ? [a[0] + (b[0] - a[0]) * t, v] : [v, a[1] + (b[1] - a[1]) * t]);
      }
    });
    return out;
  }, pts);
}

const plainBack = (col) => (P) => {
  P.gradient(P2.shade(col, 0.08), P2.shade(col, -0.10), 0.5);
  P.felt(0.7);
  P.innerShade(C.ink, { alpha: 0.24, blurPx: 6 });
};

/** Exact linear-stance stride angle (motion.md sec 8): planted foot NEVER skates! */
function legCycle(ph, gait, stepLen, legLen, liftAmp = 0.07) {
  const u = (((ph / Math.PI) % 2) + 2) % 2;
  const R = Math.min(0.52, stepLen / (2 * legLen));
  const A = gait * Math.asin(R);
  if (u >= 1) return [A * (3 - 2 * u), 0]; // stance: linear back-sweep while planted
  const e = u * u * (3 - 2 * u);           // swing: smoothstep forward with hoof/foot lift
  return [A * (2 * e - 1), gait * liftAmp * Math.sin(Math.PI * u)];
}

function makeFigureHelper(paper, seedStart) {
  let s = seedStart;
  return function card([pts, paint], { x = 0, y = 0, z = 0, ry = 0, rz = 0, rx = 0, parent, back = 'mirror', name = '', cut = null } = {}) {
    const m = makeCard(pts, {
      paint, paper, thickness: T, edgeWidth: 0.032, pxPerUnit: 64,
      seed: s++, back, folds: [], geomPts: cut,
    });
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.name = name;
    parent.add(m);
    return m;
  };
}

// =================================================================================================================
// 1. SUN WUKONG (孙悟空) — Leading hero with golden headband, tiger-skin kilt & Ruyi Jingu Bang
// =================================================================================================================
function buildWukong(paper) {
  const g = new THREE.Group(), body = new THREE.Group();
  g.name = 'Wukong'; g.add(body);
  const card = makeFigureHelper(paper, 7100);

  const tunic = '#d99834', tunicSide = '#c08228', tiger = '#c8722c', cape = C.vermilion;
  const skin = '#efd0a4', fur = '#b57b42', boots = '#4d2e1c', gold = C.goldLight;
  const Z = { crown: 0.17, face: 0.09, torso: 0, legs: -0.17 };

  // Torso (saffron tunic + tiger-skin kilt + vermilion cape collar)
  const torsoF = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(tunic); D.rect(gg, -0.34, 0.28, 0.68, 0.90, 0.16);
    gg.fillStyle = ink(tiger); D.poly(gg, [[-0.38, 0], [0.38, 0], [0.32, 0.42], [-0.32, 0.42]]);
    gg.fillStyle = ink(cape); D.poly(gg, [[-0.36, 0.92], [0.36, 0.92], [0.24, 1.18], [-0.24, 1.18]]);
    gg.fillStyle = ink(C.ink, 'print');
    // Tiger stripes on kilt
    for (const sx of [-0.22, -0.06, 0.10, 0.24]) D.rect(gg, sx, 0.08, 0.05, 0.24, 0.02);
    gg.fillStyle = ink(gold, 'print');
    D.rect(gg, -0.34, 0.40, 0.68, 0.09, 0.03); // golden belt
  }, { w: 0.85, h: 1.24, name: 'wk_torso' });
  const ty = 0.72, tx = ext(torsoF), torsoTop = ty + tx.y1;
  card(torsoF, { y: ty, z: Z.torso, parent: body, back: plainBack(cape), name: 'wk_torso' });

  const torsoS = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(tunicSide); D.rect(gg, -0.22, 0, 0.44, 1.16, 0.14);
    gg.fillStyle = ink(cape); D.poly(gg, [[-0.24, 0.42], [-0.04, 1.16], [-0.26, 1.12]]);
  }, { w: 0.56, h: 1.2, name: 'wk_torso_side' });
  const tsZ = behind(torsoS, Z.torso), tsBack = Z.torso - T / 2 - GAP - 0.30;
  card(torsoS, { y: ty + 0.02, z: tsZ, ry: PROFILE, parent: body, name: 'wk_torso_side', cut: band(torsoS[0], tsBack - tsZ, 9, 0) });

  // Legs (set strictly outside torso profile width)
  const legF = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink('#c24b32'); D.rect(gg, -0.095, 0.22, 0.19, 0.68, 0.05);
    gg.fillStyle = ink(boots); D.rect(gg, -0.11, 0, 0.22, 0.26, 0.07);
  }, { w: 0.28, h: 0.94, name: 'wk_leg' });
  const legS = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink('#a63f2a'); D.rect(gg, -0.09, 0.22, 0.18, 0.68, 0.05);
    gg.fillStyle = ink(boots); D.rect(gg, -0.09, 0, 0.26, 0.26, 0.07);
  }, { w: 0.42, h: 0.94, name: 'wk_leg_side' });
  const hipX = ext(legF).x1 + T / 2 + SIDE;
  const legs = [-hipX, hipX].map((x, i) => {
    const hip = new THREE.Group(); hip.position.set(x, 0.86, Z.legs); body.add(hip);
    card(legF, { y: -0.86, parent: hip, name: `wk_leg_${i}` });
    card(legS, { y: -0.86, z: behind(legS, 0), ry: PROFILE, parent: hip, name: `wk_leg_side_${i}` });
    return hip;
  });

  // Head & Monkey Face + Golden Tightening Headband (紧箍)
  const headY = 1.78, crownY = 2.30;
  const face = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(fur); D.ell(gg, 0, 0.36, 0.35, 0.36);
    // Cute ears
    D.ell(gg, -0.35, 0.36, 0.09, 0.12); D.ell(gg, 0.35, 0.36, 0.09, 0.12);
    // Heart-shaped peach monkey mask
    gg.fillStyle = ink(skin);
    D.ell(gg, -0.11, 0.40, 0.15, 0.15); D.ell(gg, 0.11, 0.40, 0.15, 0.15);
    D.ell(gg, 0, 0.24, 0.22, 0.18);
    gg.fillStyle = ink(C.ink, 'print');
    D.ell(gg, -0.11, 0.41, 0.042, 0.052); D.ell(gg, 0.11, 0.41, 0.042, 0.052);
    gg.fillStyle = ink(C.vermilion, 'print');
    D.rect(gg, -0.07, 0.19, 0.14, 0.032, 0.015);
  }, { w: 0.92, h: 0.78, name: 'wk_face' });
  card(face, { y: headY, z: Z.face, parent: body, back: plainBack(fur), name: 'wk_face' });

  const headS = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(fur); D.ell(gg, 0, 0.36, 0.30, 0.35);
    gg.fillStyle = ink(skin); D.ell(gg, 0.14, 0.30, 0.16, 0.22);
    gg.fillStyle = ink(C.ink, 'print'); D.ell(gg, 0.20, 0.40, 0.035, 0.045);
  }, { w: 0.72, h: 0.76, name: 'wk_head_side' });
  const hsZ = behind(headS, Z.face);
  card(headS, {
    y: headY, z: hsZ, ry: PROFILE, parent: body, name: 'wk_head_side',
    cut: band(headS[0], torsoTop + GAP - headY, crownY - GAP - headY),
  });

  // Golden headband (紧箍) in front of forehead
  const crown = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(gold); D.rect(gg, -0.34, 0, 0.68, 0.14, 0.06);
    gg.fillStyle = ink(C.gold); D.ell(gg, -0.12, 0.14, 0.09, 0.09); D.ell(gg, 0.12, 0.14, 0.09, 0.09);
  }, { w: 0.76, h: 0.30, name: 'wk_crown' });
  card(crown, { y: crownY, z: Z.crown, parent: body, name: 'wk_crown' });

  // Arms outside torso + Golden Cudgel (如意金箍棒) carried on right shoulder!
  const armF = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(tunic); D.rect(gg, -0.09, 0.16, 0.18, 0.62, 0.08);
    gg.fillStyle = ink(gold); D.rect(gg, -0.095, 0.14, 0.19, 0.08, 0.03);
    gg.fillStyle = ink(skin); D.ell(gg, 0, 0.08, 0.085, 0.08);
  }, { w: 0.26, h: 0.82, name: 'wk_arm' });
  const armS = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(tunicSide); D.rect(gg, -0.09, 0.16, 0.18, 0.62, 0.08);
    gg.fillStyle = ink(skin); D.ell(gg, 0, 0.08, 0.085, 0.08);
  }, { w: 0.26, h: 0.82, name: 'wk_arm_side' });
  const shX = tx.x1 + ext(armF).x1 + SIDE;
  const arms = [-shX, shX].map((x, i) => {
    const sh = new THREE.Group(); sh.position.set(x, 1.76, Z.torso); body.add(sh);
    card(armF, { y: -0.76, parent: sh, name: `wk_arm_${i}` });
    card(armS, { y: -0.76, z: behind(armS, 0), ry: PROFILE, parent: sh, name: `wk_arm_side_${i}` });
    return sh;
  });

  // Iconic Ruyi Jingu Bang (如意金箍棒) held cleanly outside right arm (profile plane, tilted over shoulder)
  const cudgel = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(C.vermilion); D.rect(gg, -0.065, 0.42, 0.13, 1.72, 0.04);
    gg.fillStyle = ink(gold);
    D.rect(gg, -0.085, 0, 0.17, 0.46, 0.05);
    D.rect(gg, -0.085, 2.10, 0.17, 0.46, 0.05);
    gg.fillStyle = ink(C.goldDeep, 'print');
    D.rect(gg, -0.08, 0.22, 0.16, 0.04); D.rect(gg, -0.08, 2.30, 0.16, 0.04);
  }, { w: 0.26, h: 2.62, name: 'wk_cudgel' });
  const cudgelPivot = new THREE.Group();
  cudgelPivot.position.set(ext(armF).x1 + T + GAP, -0.45, 0.06);
  cudgelPivot.rotation.x = -0.52; // tilted jauntily upright over Wukong's shoulder, clear of the horse!
  arms[1].add(cudgelPivot);
  card(cudgel, { y: -0.95, ry: PROFILE, parent: cudgelPivot, name: 'wk_cudgel' });

  const stepLen = 1.25, legLen = 0.86;
  g.userData.stride = (walked, gait, t = 0, sceneIdx = 0, arrived = false) => {
    const ph = (walked / stepLen) * Math.PI;
    const [l0, lf0] = legCycle(ph, gait, stepLen, legLen, 0.05);
    const [l1, lf1] = legCycle(ph + Math.PI, gait, stepLen, legLen, 0.05);
    legs[0].rotation.x = -l0; legs[0].position.y = 0.86 + lf0;
    legs[1].rotation.x = -l1; legs[1].position.y = 0.86 + lf1;
    // Scene-aware lively Wukong reactions!
    const combat = (sceneIdx === 1 || sceneIdx === 2 || sceneIdx === 3 || sceneIdx === 7 || sceneIdx === 8) ? gait : 0;
    const swing = combat * (0.5 + 0.5 * Math.sin(t * 7.2));
    arms[0].rotation.x = l0 * 0.72 - 0.55 * swing;
    arms[1].rotation.x = -0.35 + l1 * 0.16 - 0.95 * swing; // raises & brandishes Golden Staff at demons!
    cudgelPivot.rotation.x = -0.52 - 0.42 * swing;
    body.position.y = Math.abs(Math.sin(ph)) * 0.055 * gait + 0.22 * combat * Math.abs(Math.sin(t * 7.2));
    body.rotation.z = Math.sin(ph) * 0.028 * gait;
    body.rotation.x = arrived ? 0.22 : (sceneIdx === 0 || sceneIdx === 5 ? 0.06 * Math.sin(t * 3.0) * gait : 0);
  };
  return g;
}

// =================================================================================================================
// 2. TANG SANZANG RIDING WHITE DRAGON HORSE (唐僧骑白龙马) — Authentic 4-leg quadruped gait!
// =================================================================================================================
function buildTangOnHorse(paper) {
  const g = new THREE.Group(), rig = new THREE.Group();
  g.name = 'TangOnHorse'; g.add(rig);
  const card = makeFigureHelper(paper, 7300);

  const horse = '#f6eedc', horseSide = '#eadcc2', mane = '#dfd0b4', hoof = '#5a3b24';
  const saddle = C.vermilion, gold = C.goldLight, kasaya = C.vermilion, innerRobe = '#f4ead2';
  const skin = '#f4d9b5';

  // ---- WHITE DRAGON HORSE: 3D layered paper horse (two flank barrel cards + SINGLE central sculpted neck/head/tail + 4 non-clipping legs!) ----
  const FLANK_X = 0.21; // half-width between left & right horse barrel flank cards
  const horseBarrelS = P2.drawnPiece((gg, ink) => {
    // Plump storybook paper horse barrel ONLY (single head lives on center plane so zero double-head!)
    gg.fillStyle = ink(horse);
    D.rect(gg, -0.84, 0, 1.68, 0.76, 0.26);
    // Vermilion & gold imperial saddle blanket
    gg.fillStyle = ink(saddle); D.rect(gg, -0.36, 0.12, 0.72, 0.64, 0.08);
    gg.fillStyle = ink(gold, 'print');
    D.rect(gg, -0.32, 0.18, 0.64, 0.08); D.rect(gg, -0.32, 0.64, 0.64, 0.07);
    D.ell(gg, 0, 0.44, 0.12, 0.12);
  }, { w: 1.90, h: 0.90, name: 'horse_barrel' });

  const horseY = 0.88;
  card(horseBarrelS, { x: -FLANK_X, y: horseY, z: 0, ry: PROFILE, parent: rig, name: 'horse_flank_L' });
  card(horseBarrelS, { x: +FLANK_X, y: horseY, z: 0, ry: PROFILE, parent: rig, name: 'horse_flank_R' });

  // SINGLE noble sculpted White Dragon Horse neck + head + mane on center plane (x = 0, strictly between flanks!)
  const horseNeckHead = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(horse);
    D.poly(gg, [[-0.22, 0], [0.22, 0], [0.46, 0.96], [0.06, 1.02]]);   // graceful arched neck
    D.ell(gg, 0.44, 1.00, 0.36, 0.21, -0.32);                           // noble horse head
    D.poly(gg, [[0.18, 1.12], [0.24, 1.38], [0.36, 1.14]]);             // alert ear
    // Flowing cream mane
    gg.fillStyle = ink(mane);
    D.poly(gg, [[-0.18, 0.28], [0.10, 1.06], [-0.08, 0.90], [-0.28, 0.34]]);
    // Vermilion bridle & golden brow stud & gentle eye
    gg.fillStyle = ink(C.vermilion, 'print'); D.rect(gg, 0.24, 0.82, 0.42, 0.055, 0.02);
    gg.fillStyle = ink(gold, 'print'); D.ell(gg, 0.40, 0.85, 0.055, 0.055);
    gg.fillStyle = ink(C.ink, 'print'); D.ell(gg, 0.40, 1.04, 0.038, 0.044);
  }, { w: 1.85, h: 1.52, name: 'horse_head' });
  card(horseNeckHead, { x: 0, y: horseY + 0.48, z: 0.66, ry: PROFILE, parent: rig, name: 'horse_head' });

  // Flowing cream paper tail strictly behind barrel & rump (x = 0, z = -1.04, zero overlap!)
  const horseTail = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(mane);
    D.poly(gg, [[0.14, 0.54], [-0.28, 0.14], [-0.14, 0], [0.18, 0.36]]);
  }, { w: 0.68, h: 0.66, name: 'horse_tail' });
  card(horseTail, { x: 0, y: horseY + 0.08, z: -1.04, ry: PROFILE, parent: rig, name: 'horse_tail' });

  // Full-width sculpted frontal chest & crimson breastplate (spans cleanly across both flanks, strictly below neck!)
  const chestW = 0.52;
  const horseChest = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(horse); D.rect(gg, -chestW / 2, 0, chestW, 0.44, 0.10);
    gg.fillStyle = ink(saddle); D.rect(gg, -chestW * 0.44, 0.15, chestW * 0.88, 0.15, 0.04);
    gg.fillStyle = ink(gold, 'print'); D.ell(gg, 0, 0.22, 0.065, 0.065);
  }, { w: chestW + 0.08, h: 0.50, name: 'horse_chest' });
  card(horseChest, { x: 0, y: horseY + 0.01, z: 0.90 + GAP, parent: rig, name: 'horse_chest' });

  // Solid horizontal saddle-back deck card (fills barrel top cleanly when viewed from front/above, ZERO overlap!)
  const horseBack = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(horse); D.rect(gg, -0.24, 0, 0.48, 1.14, 0.10);
    gg.fillStyle = ink(saddle); D.rect(gg, -0.23, 0.24, 0.46, 0.68, 0.06);
    gg.fillStyle = ink(gold, 'print'); D.rect(gg, -0.20, 0.30, 0.40, 0.07); D.rect(gg, -0.20, 0.80, 0.40, 0.07);
  }, { w: 0.56, h: 1.22, name: 'horse_back' });
  const backMesh = card(horseBack, { x: 0, y: horseY + 0.80, z: +0.34, parent: rig, name: 'horse_back' });
  backMesh.rotation.x = -Math.PI / 2;

  // Twin non-clipping front cheek & alert-ear cards strictly outside x=±0.055 so horse reads solid & cute head-on!
  const makeCheek = (side) => P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(horse);
    D.rect(gg, -0.09, 0.02, 0.18, 0.44, 0.07);                        // rounded horse cheek & brow
    D.poly(gg, [[side * -0.05, 0.42], [side * 0.07, 0.68], [side * 0.09, 0.40]]); // alert pointed ear
    gg.fillStyle = ink(C.vermilion, 'print'); D.rect(gg, -0.08, 0.14, 0.16, 0.06, 0.02);
    gg.fillStyle = ink(C.ink, 'print'); D.ell(gg, side * 0.03, 0.30, 0.032, 0.038);
  }, { w: 0.28, h: 0.74, name: side < 0 ? 'horse_cheek_L' : 'horse_cheek_R' });
  card(makeCheek(-1), { x: -0.145, y: horseY + 1.14, z: 1.02, parent: rig, name: 'horse_cheek_L' });
  card(makeCheek(+1), { x: +0.145, y: horseY + 1.14, z: 1.02, parent: rig, name: 'horse_cheek_R' });

  // 4 INDEPENDENT ARTICULATED HORSE LEGS on distinct X planes (fore at ±FORE_X, hind at ±HIND_X) -> MATHEMATICALLY ZERO CLIPS!
  const FORE_X = FLANK_X + T + GAP + 0.02;            // 0.304 — cleanly outside flanks
  const HIND_X = FORE_X + T + GAP + 0.015;            // 0.393 — cleanly outside forelegs so fore & hind NEVER overlap!
  const hLegS = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(horseSide); D.rect(gg, -0.095, 0.22, 0.19, 0.88, 0.07);
    gg.fillStyle = ink(hoof); D.rect(gg, -0.10, 0, 0.23, 0.24, 0.06);
  }, { w: 0.34, h: 1.16, name: 'horse_leg' });

  const makeHorseLeg = (x, z, name) => {
    const pv = new THREE.Group();
    pv.position.set(x, 1.04, z);
    rig.add(pv);
    card(hLegS, { y: -1.04, ry: PROFILE, parent: pv, name });
    return pv;
  };
  const foreL = makeHorseLeg(-FORE_X, +0.58, 'horse_fore_L');
  const foreR = makeHorseLeg(+FORE_X, +0.58, 'horse_fore_R');
  const hindL = makeHorseLeg(-HIND_X, -0.58, 'horse_hind_L');
  const hindR = makeHorseLeg(+HIND_X, -0.58, 'horse_hind_R');

  // ---- TANG SANZANG (唐僧) SEATED PROUDLY ABOVE THE SADDLE (y >= horseY + 0.88, ZERO overlap with horseBack!) ----
  const rider = new THREE.Group();
  rider.position.set(0, horseY + 0.88, -0.04); // cleanly above horseBack top (horseY + 0.83) + GAP!
  rig.add(rider);

  const RZ = { hat: 0.18, face: 0.10, robe: 0 };
  // Tang Sanzang Robe + Vermilion Jinlan Kasaya (锦襕袈裟)
  const robeF = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(innerRobe); D.poly(gg, [[-0.44, 0], [0.44, 0], [0.34, 1.12], [-0.34, 1.12]]);
    // Diagonal draped vermilion kasaya with golden patchwork bands
    gg.fillStyle = ink(kasaya); D.poly(gg, [[-0.42, 0.04], [0.42, 0.04], [0.34, 0.96], [-0.26, 1.10]]);
    gg.fillStyle = ink(gold, 'print');
    D.rect(gg, -0.36, 0.24, 0.72, 0.07); D.rect(gg, -0.34, 0.52, 0.68, 0.07); D.rect(gg, -0.30, 0.80, 0.60, 0.07);
    D.rect(gg, -0.04, 0.08, 0.08, 0.92);
    // Clasped praying hands in front
    gg.fillStyle = ink(skin); D.ell(gg, 0, 0.68, 0.10, 0.11);
  }, { w: 0.94, h: 1.16, name: 'ts_robe' });
  const rxR = ext(robeF), robeTop = rxR.y1;
  card(robeF, { y: 0, z: RZ.robe, parent: rider, back: plainBack(kasaya), name: 'ts_robe' });

  const robeS = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(P2.shade(kasaya, -0.1)); D.rect(gg, -0.22, 0, 0.44, 1.08, 0.14);
    gg.fillStyle = ink(gold, 'print'); D.rect(gg, -0.20, 0.32, 0.40, 0.07); D.rect(gg, -0.20, 0.64, 0.40, 0.07);
  }, { w: 0.52, h: 1.12, name: 'ts_robe_side' });
  card(robeS, { y: 0.02, z: behind(robeS, RZ.robe), ry: PROFILE, parent: rider, name: 'ts_robe_side' });

  // Tang Sanzang Serene Face
  const tsHeadY = 1.04, tsHatY = 1.56;
  const tsFace = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(skin); D.ell(gg, 0, 0.32, 0.31, 0.34);
    gg.fillStyle = ink(C.ink, 'print');
    D.ell(gg, -0.10, 0.34, 0.036, 0.042); D.ell(gg, 0.10, 0.34, 0.036, 0.042);
    gg.fillStyle = ink('#c26a52', 'print'); D.rect(gg, -0.055, 0.17, 0.11, 0.028, 0.012);
  }, { w: 0.72, h: 0.72, name: 'ts_face' });
  card(tsFace, { y: tsHeadY, z: RZ.face, parent: rider, back: plainBack(skin), name: 'ts_face' });

  const tsHeadS = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(P2.shade(skin, -0.06)); D.ell(gg, 0, 0.32, 0.28, 0.33);
    gg.fillStyle = ink(C.ink, 'print'); D.ell(gg, 0.18, 0.34, 0.03, 0.04);
  }, { w: 0.64, h: 0.70, name: 'ts_head_side' });
  card(tsHeadS, {
    y: tsHeadY, z: behind(tsHeadS, RZ.face), ry: PROFILE, parent: rider, name: 'ts_head_side',
    cut: band(tsHeadS[0], robeTop + GAP - tsHeadY, tsHatY - GAP - tsHeadY),
  });

  // Iconic Five-Petal Pilu Crown (毗卢帽) — crimson & gold lotus-petal Buddhist crown!
  const piluF = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(kasaya); D.rect(gg, -0.34, 0, 0.68, 0.24, 0.08);
    gg.fillStyle = ink(gold);
    for (const [ox, hh] of [[-0.26, 0.40], [-0.13, 0.50], [0, 0.58], [0.13, 0.50], [0.26, 0.40]]) {
      D.ell(gg, ox, hh * 0.58, 0.11, hh * 0.46);
    }
    gg.fillStyle = ink(kasaya, 'print'); D.ell(gg, 0, 0.32, 0.06, 0.09);
  }, { w: 0.80, h: 0.72, name: 'ts_pilu' });
  card(piluF, { y: tsHatY, z: RZ.hat, parent: rider, name: 'ts_pilu' });

  const piluS = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(P2.shade(kasaya, -0.1)); D.rect(gg, -0.26, 0, 0.52, 0.24, 0.08);
    gg.fillStyle = ink(C.gold); D.ell(gg, 0, 0.34, 0.22, 0.28);
  }, { w: 0.60, h: 0.68, name: 'ts_pilu_side' });
  card(piluS, { y: tsHatY, z: behind(piluS, RZ.face), ry: PROFILE, parent: rider, name: 'ts_pilu_side' });

  // Nine-Ring Khakkhara Staff (九环锡杖) upright beside Tang's right side
  const staff = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(C.woodDark); D.rect(gg, -0.045, 0, 0.09, 1.75, 0.03);
    gg.fillStyle = ink(gold);
    D.ell(gg, 0, 1.92, 0.20, 0.22);
    D.ell(gg, -0.18, 1.88, 0.07, 0.07); D.ell(gg, 0.18, 1.88, 0.07, 0.07);
  }, { w: 0.54, h: 2.22, name: 'ts_staff' });
  card(staff, { x: rxR.x1 + T + GAP, y: 0.08, z: RZ.robe, parent: rider, name: 'ts_staff' });

  // Authentic diagonal quadruped walk (motion.md sec 8): foreL + hindR together, foreR + hindL together!
  const stepLen = 1.48, legLen = 1.04;
  g.userData.stride = (walked, gait, t = 0, sceneIdx = 0, arrived = false) => {
    const ph = (walked / stepLen) * Math.PI;
    const [a0, lift0] = legCycle(ph, gait, stepLen, legLen, 0.10);
    const [a1, lift1] = legCycle(ph + Math.PI, gait, stepLen, legLen, 0.10);
    // Pair A: left fore + right hind
    foreL.rotation.x = -a0; foreL.position.y = 1.04 + lift0;
    hindR.rotation.x = -a0; hindR.position.y = 1.04 + lift0;
    // Pair B: right fore + left hind
    foreR.rotation.x = -a1; foreR.position.y = 1.04 + lift1;
    hindL.rotation.x = -a1; hindL.position.y = 1.04 + lift1;
    // Subtle natural trotting body bob & serene courteous Tang bows at Wuzhuang, Women's Kingdom & Lingshan!
    rig.position.y = Math.abs(Math.sin(ph)) * 0.055 * gait;
    rig.rotation.x = Math.sin(2 * ph) * 0.018 * gait;
    const greetBow = (sceneIdx === 0 || sceneIdx === 4 || sceneIdx === 5) ? (0.14 + 0.08 * Math.sin(t * 3.0)) * gait : 0;
    rider.rotation.x = -Math.sin(2 * ph - 0.5) * 0.025 * gait + greetBow + (arrived ? 0.24 : 0);
  };
  return g;
}

// =================================================================================================================
// 3. ZHU BAJIE (猪八戒) — Chunky silhouette, floppy pig ears & snout, carrying Nine-Tooth Rake (九齿钉耙)
// =================================================================================================================
function buildBajie(paper) {
  const g = new THREE.Group(), body = new THREE.Group();
  g.name = 'Bajie'; g.add(body);
  const card = makeFigureHelper(paper, 7500);

  const robe = '#55606a', robeSide = '#444e56', sash = C.vermilion, skin = '#f0c7a8', boots = '#473020';
  const Z = { hat: 0.17, face: 0.09, torso: 0, legs: -0.17 };

  // Round plump belly torso
  const torsoF = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(robe); D.ell(gg, 0, 0.62, 0.48, 0.62);
    D.rect(gg, -0.44, 0, 0.88, 0.56, 0.12);
    gg.fillStyle = ink(sash); D.rect(gg, -0.46, 0.34, 0.92, 0.14, 0.05);
    gg.fillStyle = ink('#e8d9bc', 'print'); D.poly(gg, [[-0.22, 1.18], [0.22, 1.18], [0, 0.90]]);
    gg.fillStyle = ink(C.gold, 'print'); D.ell(gg, 0, 0.41, 0.09, 0.08);
  }, { w: 1.04, h: 1.26, name: 'bj_torso' });
  const ty = 0.66, tx = ext(torsoF), torsoTop = ty + tx.y1;
  card(torsoF, { y: ty, z: Z.torso, parent: body, back: plainBack(robe), name: 'bj_torso' });

  const torsoS = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(robeSide); D.ell(gg, 0.04, 0.56, 0.30, 0.56);
    gg.fillStyle = ink(sash); D.rect(gg, -0.24, 0.32, 0.54, 0.13, 0.04);
  }, { w: 0.66, h: 1.18, name: 'bj_torso_side' });
  const tsZ = behind(torsoS, Z.torso), tsBack = Z.torso - T / 2 - GAP - 0.34;
  card(torsoS, { y: ty + 0.02, z: tsZ, ry: PROFILE, parent: body, name: 'bj_torso_side', cut: band(torsoS[0], tsBack - tsZ, 9, 0) });

  // Sturdy legs
  const legF = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(robeSide); D.rect(gg, -0.11, 0.20, 0.22, 0.62, 0.06);
    gg.fillStyle = ink(boots); D.rect(gg, -0.13, 0, 0.26, 0.24, 0.07);
  }, { w: 0.32, h: 0.88, name: 'bj_leg' });
  const legS = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(P2.shade(robeSide, -0.08)); D.rect(gg, -0.10, 0.20, 0.20, 0.62, 0.06);
    gg.fillStyle = ink(boots); D.rect(gg, -0.10, 0, 0.28, 0.24, 0.07);
  }, { w: 0.42, h: 0.88, name: 'bj_leg_side' });
  const hipX = ext(legF).x1 + T / 2 + SIDE + 0.04;
  const legs = [-hipX, hipX].map((x, i) => {
    const hip = new THREE.Group(); hip.position.set(x, 0.80, Z.legs); body.add(hip);
    card(legF, { y: -0.80, parent: hip, name: `bj_leg_${i}` });
    card(legS, { y: -0.80, z: behind(legS, 0), ry: PROFILE, parent: hip, name: `bj_leg_side_${i}` });
    return hip;
  });

  // Head with iconic big floppy pig ears + cute snout + monk cap
  const headY = 1.76, capY = 2.34;
  const face = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(skin);
    D.ell(gg, 0, 0.36, 0.38, 0.36);
    // Big floppy ears
    D.ell(gg, -0.42, 0.28, 0.16, 0.28, 0.28);
    D.ell(gg, +0.42, 0.28, 0.16, 0.28, -0.28);
    // Cute round snout
    gg.fillStyle = ink('#e6a892'); D.ell(gg, 0, 0.24, 0.18, 0.13);
    gg.fillStyle = ink(C.ink, 'print');
    D.ell(gg, -0.06, 0.24, 0.032, 0.04); D.ell(gg, 0.06, 0.24, 0.032, 0.04);
    D.ell(gg, -0.14, 0.44, 0.04, 0.045); D.ell(gg, 0.14, 0.44, 0.04, 0.045);
  }, { w: 1.24, h: 0.78, name: 'bj_face' });
  card(face, { y: headY, z: Z.face, parent: body, back: plainBack(skin), name: 'bj_face' });

  const headS = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(P2.shade(skin, -0.06));
    D.ell(gg, 0, 0.36, 0.32, 0.34);
    D.ell(gg, 0.28, 0.24, 0.14, 0.12); // projecting snout in profile
    gg.fillStyle = ink(C.ink, 'print'); D.ell(gg, 0.16, 0.44, 0.032, 0.04);
  }, { w: 0.88, h: 0.76, name: 'bj_head_side' });
  card(headS, {
    y: headY, z: behind(headS, Z.face), ry: PROFILE, parent: body, name: 'bj_head_side',
    cut: band(headS[0], torsoTop + GAP - headY, capY - GAP - headY),
  });

  const cap = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(robe); D.rect(gg, -0.34, 0, 0.68, 0.26, 0.12);
    gg.fillStyle = ink(C.gold, 'print'); D.ell(gg, 0, 0.12, 0.08, 0.08);
  }, { w: 0.76, h: 0.32, name: 'bj_cap' });
  card(cap, { y: capY, z: Z.hat, parent: body, name: 'bj_cap' });

  // Arms + Nine-Tooth Rake (九齿钉耙) on right shoulder
  const armF = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(robe); D.rect(gg, -0.10, 0.14, 0.20, 0.60, 0.08);
    gg.fillStyle = ink(skin); D.ell(gg, 0, 0.08, 0.09, 0.08);
  }, { w: 0.28, h: 0.80, name: 'bj_arm' });
  const armS = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(robeSide); D.rect(gg, -0.10, 0.14, 0.20, 0.60, 0.08);
    gg.fillStyle = ink(skin); D.ell(gg, 0, 0.08, 0.09, 0.08);
  }, { w: 0.28, h: 0.80, name: 'bj_arm_side' });
  const shX = tx.x1 + ext(armF).x1 + SIDE;
  const arms = [-shX, shX].map((x, i) => {
    const sh = new THREE.Group(); sh.position.set(x, 1.72, Z.torso); body.add(sh);
    card(armF, { y: -0.74, parent: sh, name: `bj_arm_${i}` });
    card(armS, { y: -0.74, z: behind(armS, 0), ry: PROFILE, parent: sh, name: `bj_arm_side_${i}` });
    return sh;
  });

  // Nine-Tooth Rake (九齿钉耙) carried over Bajie's right shoulder
  const rake = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(C.woodDark); D.rect(gg, -0.055, 0, 0.11, 2.05, 0.04);
    gg.fillStyle = ink(C.gold); D.rect(gg, -0.34, 1.98, 0.68, 0.14, 0.05);
    gg.fillStyle = ink(C.slate);
    // Chunky rake teeth (readable, no thin spikes)
    for (const rx of [-0.28, -0.14, 0, 0.14, 0.28]) D.rect(gg, rx - 0.04, 1.72, 0.08, 0.30, 0.03);
  }, { w: 0.78, h: 2.20, name: 'bj_rake' });
  const rakePv = new THREE.Group();
  rakePv.position.set(ext(armF).x1 + T + GAP, -0.40, 0.06);
  rakePv.rotation.x = -0.88;
  arms[1].add(rakePv);
  card(rake, { y: -0.85, ry: PROFILE, parent: rakePv, name: 'bj_rake' });

  const stepLen = 1.25, legLen = 0.80;
  g.userData.stride = (walked, gait, t = 0, sceneIdx = 0, arrived = false) => {
    const ph = (walked / stepLen) * Math.PI + 1.1; // offset phase from Wukong so team steps organically
    const [l0, lf0] = legCycle(ph, gait, stepLen, legLen, 0.045);
    const [l1, lf1] = legCycle(ph + Math.PI, gait, stepLen, legLen, 0.045);
    legs[0].rotation.x = -l0; legs[0].position.y = 0.80 + lf0;
    legs[1].rotation.x = -l1; legs[1].position.y = 0.80 + lf1;
    // Bajie waves eagerly at Ginseng Fruits, Women's Kingdom, Spider Spirits & Tianzhu Silk Ball!
    const excited = (sceneIdx === 0 || sceneIdx === 5 || sceneIdx === 7 || sceneIdx === 8) ? gait : 0;
    const wave = excited * (0.5 + 0.5 * Math.sin(t * 6.4));
    arms[0].rotation.x = l0 * 0.65 - 0.72 * wave;
    arms[1].rotation.x = -0.32 + l1 * 0.14 - 0.36 * wave;
    body.position.y = Math.abs(Math.sin(ph)) * 0.048 * gait + 0.08 * excited * Math.abs(Math.sin(t * 6.4));
    body.rotation.z = Math.sin(ph) * 0.038 * gait; // charming Bajie waddle!
    body.rotation.x = arrived ? 0.20 : 0;
  };
  return g;
}

// =================================================================================================================
// 4. SHA WUJING (沙僧) — Warm ochre monk robe, 9-bead necklace, curved shoulder pole + hanging luggage bundles
// =================================================================================================================
function buildShaseng(paper) {
  const g = new THREE.Group(), body = new THREE.Group();
  g.name = 'Shaseng'; g.add(body);
  const card = makeFigureHelper(paper, 7700);

  const robe = '#8c724c', robeSide = '#735c3b', trim = '#4e5d4a', skin = '#e6c39c', beard = '#4a301e', boots = '#46301f';
  const Z = { band: 0.17, face: 0.09, torso: 0, legs: -0.17 };

  // Sturdy monk torso with prominent 9-bead prayer necklace (大佛珠)
  const torsoF = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(robe); D.rect(gg, -0.38, 0, 0.76, 1.22, 0.16);
    gg.fillStyle = ink(trim); D.rect(gg, -0.40, 0.42, 0.80, 0.12, 0.04);
    // Prominent monk prayer beads curving across chest
    gg.fillStyle = ink('#dfd0b0');
    for (const [bx, by] of [[-0.24, 1.06], [-0.15, 0.90], [0, 0.82], [0.15, 0.90], [0.24, 1.06]]) {
      D.ell(gg, bx, by, 0.075, 0.075);
    }
    gg.fillStyle = ink(C.ink, 'print'); D.rect(gg, -0.025, 0.04, 0.05, 0.36);
  }, { w: 0.88, h: 1.26, name: 'ss_torso' });
  const ty = 0.70, tx = ext(torsoF), torsoTop = ty + tx.y1;
  card(torsoF, { y: ty, z: Z.torso, parent: body, back: plainBack(robe), name: 'ss_torso' });

  const torsoS = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(robeSide); D.rect(gg, -0.22, 0, 0.44, 1.18, 0.14);
    gg.fillStyle = ink(trim); D.rect(gg, -0.23, 0.42, 0.46, 0.12, 0.04);
  }, { w: 0.54, h: 1.22, name: 'ss_torso_side' });
  const tsZ = behind(torsoS, Z.torso), tsBack = Z.torso - T / 2 - GAP - 0.30;
  card(torsoS, { y: ty + 0.02, z: tsZ, ry: PROFILE, parent: body, name: 'ss_torso_side', cut: band(torsoS[0], tsBack - tsZ, 9, 0) });

  // Legs
  const legF = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(robeSide); D.rect(gg, -0.10, 0.20, 0.20, 0.66, 0.05);
    gg.fillStyle = ink(boots); D.rect(gg, -0.12, 0, 0.24, 0.24, 0.07);
  }, { w: 0.30, h: 0.90, name: 'ss_leg' });
  const legS = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(P2.shade(robeSide, -0.08)); D.rect(gg, -0.095, 0.20, 0.19, 0.66, 0.05);
    gg.fillStyle = ink(boots); D.rect(gg, -0.095, 0, 0.26, 0.24, 0.07);
  }, { w: 0.42, h: 0.90, name: 'ss_leg_side' });
  const hipX = ext(legF).x1 + T / 2 + SIDE;
  const legs = [-hipX, hipX].map((x, i) => {
    const hip = new THREE.Group(); hip.position.set(x, 0.84, Z.legs); body.add(hip);
    card(legF, { y: -0.84, parent: hip, name: `ss_leg_${i}` });
    card(legS, { y: -0.84, z: behind(legS, 0), ry: PROFILE, parent: hip, name: `ss_leg_side_${i}` });
    return hip;
  });

  // Head + Beard + Monk Headband (月牙戒箍)
  const headY = 1.80, bandY = 2.34;
  const face = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(skin); D.ell(gg, 0, 0.36, 0.34, 0.36);
    gg.fillStyle = ink(beard); D.ell(gg, 0, 0.18, 0.28, 0.16);
    gg.fillStyle = ink(C.ink, 'print');
    D.ell(gg, -0.11, 0.40, 0.04, 0.045); D.ell(gg, 0.11, 0.40, 0.04, 0.045);
    gg.fillStyle = ink(beard, 'print'); D.rect(gg, -0.18, 0.48, 0.14, 0.04); D.rect(gg, 0.04, 0.48, 0.14, 0.04);
  }, { w: 0.90, h: 0.88, name: 'ss_face' });
  card(face, { y: headY, z: Z.face, parent: body, back: plainBack(beard), name: 'ss_face' });

  const headS = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(P2.shade(skin, -0.05)); D.ell(gg, 0, 0.36, 0.30, 0.35);
    gg.fillStyle = ink(beard); D.ell(gg, -0.10, 0.34, 0.20, 0.28); D.ell(gg, 0.14, 0.16, 0.16, 0.14);
    gg.fillStyle = ink(C.ink, 'print'); D.ell(gg, 0.18, 0.40, 0.032, 0.04);
  }, { w: 0.72, h: 0.76, name: 'ss_head_side' });
  card(headS, {
    y: headY, z: behind(headS, Z.face), ry: PROFILE, parent: body, name: 'ss_head_side',
    cut: band(headS[0], torsoTop + GAP - headY, bandY - GAP - headY),
  });

  const headband = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(C.gold); D.rect(gg, -0.34, 0, 0.68, 0.12, 0.05);
    gg.fillStyle = ink(C.goldLight); D.ell(gg, 0, 0.12, 0.09, 0.08);
  }, { w: 0.74, h: 0.26, name: 'ss_band' });
  card(headband, { y: bandY, z: Z.band, parent: body, name: 'ss_band' });

  // Arms + Curved Shoulder Pole (扁担) with hanging luggage bundles!
  const armF = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(robe); D.rect(gg, -0.095, 0.14, 0.19, 0.64, 0.08);
    gg.fillStyle = ink(skin); D.ell(gg, 0, 0.08, 0.085, 0.08);
  }, { w: 0.26, h: 0.84, name: 'ss_arm' });
  const armS = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(robeSide); D.rect(gg, -0.095, 0.14, 0.19, 0.64, 0.08);
    gg.fillStyle = ink(skin); D.ell(gg, 0, 0.08, 0.085, 0.08);
  }, { w: 0.26, h: 0.84, name: 'ss_arm_side' });
  const shX = tx.x1 + ext(armF).x1 + SIDE;
  const arms = [-shX, shX].map((x, i) => {
    const sh = new THREE.Group(); sh.position.set(x, 1.78, Z.torso); body.add(sh);
    card(armF, { y: -0.78, parent: sh, name: `ss_arm_${i}` });
    card(armS, { y: -0.78, z: behind(armS, 0), ry: PROFILE, parent: sh, name: `ss_arm_side_${i}` });
    return sh;
  });

  // Shoulder pole & front/back luggage bundles (positioned strictly OUTSIDE right arm in profile plane!)
  const yoke = P2.drawnPiece((gg, ink) => {
    // Curved pole along x (-1.05..+1.05, mapped to z in world via ry=PROFILE)
    gg.fillStyle = ink(C.wood); D.rect(gg, -1.06, 0.78, 2.12, 0.11, 0.04);
    // Straps & twin cloth-wrapped luggage baskets hanging cleanly at front & back ends
    gg.fillStyle = ink(C.woodDark);
    D.rect(gg, -0.88, 0.44, 0.09, 0.38, 0.03); D.rect(gg, +0.79, 0.44, 0.09, 0.38, 0.03);
    gg.fillStyle = ink(C.ochre);
    D.rect(gg, -1.12, 0.04, 0.56, 0.44, 0.10); D.rect(gg, +0.56, 0.04, 0.56, 0.44, 0.10);
    gg.fillStyle = ink(C.vermilion, 'print');
    D.rect(gg, -1.10, 0.22, 0.52, 0.08); D.rect(gg, +0.58, 0.22, 0.52, 0.08);
  }, { w: 2.38, h: 0.96, name: 'ss_yoke' });
  const yokePv = new THREE.Group();
  yokePv.position.set(shX + ext(armF).x1 + T + GAP, 1.88, 0.02); // outside right arm, resting on shoulder height!
  body.add(yokePv);
  card(yoke, { y: -0.84, ry: PROFILE, parent: yokePv, name: 'ss_yoke' });

  const stepLen = 1.25, legLen = 0.84;
  g.userData.stride = (walked, gait, t = 0, sceneIdx = 0, arrived = false) => {
    const ph = (walked / stepLen) * Math.PI + 2.2;
    const [l0, lf0] = legCycle(ph, gait, stepLen, legLen, 0.045);
    const [l1, lf1] = legCycle(ph + Math.PI, gait, stepLen, legLen, 0.045);
    legs[0].rotation.x = -l0; legs[0].position.y = 0.84 + lf0;
    legs[1].rotation.x = -l1; legs[1].position.y = 0.84 + lf1;
    arms[0].rotation.x = l0 * 0.62;
    arms[1].rotation.x = -0.25 + l1 * 0.12;
    yokePv.rotation.x = Math.sin(ph) * 0.045 * gait; // subtle luggage bounce
    body.position.y = Math.abs(Math.sin(ph)) * 0.042 * gait;
    body.rotation.x = arrived ? 0.18 : 0;
  };
  return g;
}

// =================================================================================================================
// PARTY ASSEMBLY: Compact single-file column on Tile 0, starting FLAT on paper and popping upright before marching!
// =================================================================================================================
export function createParty(H, sPath) {
  const { scene, paper } = H;
  const root = new THREE.Group();
  root.name = 'PilgrimageParty';
  scene.add(root);

  // Compact column offsets along arc-length s (Wukong leading, Tang+Horse center, Bajie, Shaseng rear)
  const specs = [
    { id: 'wukong',  build: buildWukong,      sOff: +3.10, scale: 1.06, popDelay: 0.10, flatLift: 0.24 },
    { id: 'tang',    build: buildTangOnHorse, sOff: +0.20, scale: 1.08, popDelay: 0.18, flatLift: 0.44 },
    { id: 'bajie',   build: buildBajie,       sOff: -2.45, scale: 1.05, popDelay: 0.26, flatLift: 0.28 },
    { id: 'shaseng', build: buildShaseng,     sOff: -4.85, scale: 1.06, popDelay: 0.34, flatLift: 0.26 },
  ];

  const members = specs.map((sp) => {
    const model = sp.build(paper);
    model.scale.setScalar(sp.scale);
    // Sideways fold-flat hinge around local +Z (so all 4 characters lie side-by-side facing upward on Tile 0
    // with ZERO overlap between them when flat, and zero sinking below the paper via flatLift!)
    const yawG = new THREE.Group();
    const foldPv = new THREE.Group();
    yawG.add(foldPv);
    foldPv.add(model);
    const spring = new FlapSpring({ p: 0, size: 0.32 });
    const h = {
      group: yawG, pivot: foldPv, spring, pending: false, wait: 0, open: 0,
      set(o, d = 0) { h.open = o; h.wait = d; h.pending = true; },
      reset(p = 0) {
        spring.reset(p); h.pending = false; h.wait = 0; h.open = p;
        foldPv.rotation.z = -(Math.PI / 2 - 0.015) * (1 - p);
        foldPv.position.y = sp.flatLift * (1 - Math.min(1, p));
      },
      update(dt) {
        if (h.pending) { h.wait -= dt; if (h.wait <= 0) { h.pending = false; spring.set(h.open); } }
        const p = spring.step(dt);
        // On Row 0 heading +X (yaw = +PI/2), local +X points North (-Z_world).
        // Rotating by -PI/2 around local Z tips +Y onto +X_local (North, cleanly into Tile 0 interior!).
        foldPv.rotation.z = -(Math.PI / 2 - 0.015) * (1 - p);
        foldPv.position.y = sp.flatLift * Math.max(0, 1 - p);
        return p;
      },
      get p() { return spring.p; },
    };
    h.reset(0);
    root.add(yawG);
    return { ...sp, model, hinge: h };
  });

  let popped = false;
  let walked = 0;

  function placeAt(sCenter, gait = 0, t = 0, sceneIdx = 0, arrived = false) {
    for (const m of members) {
      const sample = sPath.sample(Math.max(0, sCenter + m.sOff));
      // Slight lateral micro-offset? Keep centered on the clean road lane!
      m.hinge.group.position.set(sample.x, sample.y + 0.01, sample.z);
      m.hinge.group.rotation.y = sample.yaw;
      m.model.userData.stride?.(walked, gait, t, sceneIdx, arrived);
    }
  }

  function reset() {
    popped = false;
    walked = 0;
    for (const m of members) m.hinge.reset(0);
    placeAt(sPath.S_START, 0, 0, 0, false);
  }

  function popUp(startDelay = 0) {
    if (popped) return;
    popped = true;
    for (const m of members) m.hinge.set(1, startDelay + m.popDelay);
  }

  function update(t, dt, sCenter, speed, sceneIdx = 0, arrived = false) {
    for (const m of members) m.hinge.update(dt);
    const gait = Math.min(1, speed / 2.2);
    walked += speed * dt;
    placeAt(sCenter, gait, t, sceneIdx, arrived);
  }

  /** Run papercraft's exact geometric cardClips() across ALL 4 characters standing & through 24 stride phases! */
  function checkClips() {
    const all = [];
    for (const m of members) {
      const keepP = m.hinge.p;
      m.hinge.reset(1);
      m.hinge.group.updateMatrixWorld(true);
      const found = new Map();
      const scan = (at) => {
        for (const c of cardClips(m.model)) {
          const k = `${m.id}:${c.a}/${c.b}`;
          if (!found.has(k)) found.set(k, { member: m.id, ...c, at });
        }
      };
      m.model.userData.stride?.(0, 0);
      scan('standing');
      for (let i = 0; i < 24; i++) {
        m.model.userData.stride?.((i / 24) * 3.2, 1);
        scan(`stride_${i}`);
      }
      m.model.userData.stride?.(0, 0);
      m.hinge.reset(keepP);
      all.push(...found.values());
    }
    return all;
  }

  reset();
  return { root, members, reset, popUp, update, placeAt, checkClips };
}
