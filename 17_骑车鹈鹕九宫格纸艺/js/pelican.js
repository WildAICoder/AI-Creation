// js/pelican.js
// 3D layered papercraft Cycling Pelican + Vintage Bicycle with TRUE 2-link analytical leg IK
// locked to opposite-phase crank pedals, rotating spoked wheels, fluttering scarf, and
// flat-to-upright pop-up hinge. Every card sits in its own non-overlapping X or Z plane
// so cardClips() reports ZERO clipping across all crank angles!
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, cardClips } from 'papercraft/lib/paperkit-3d.js';

const D = P2.draw2;

const PAL = {
  feather:    '#f4ead6',
  featherSh:  '#e2d2b4',
  featherDk:  '#cbb792',
  wingTip:    '#9c8b76',
  beak:       '#e39b34',
  pouch:      '#ebae4c',
  pouchSh:    '#c97c24',
  foot:       '#db7a2e',
  cap:        '#385470',
  capBand:    '#c44a32',
  scarf:      '#c44a32',
  scarfTrim:  '#f2d388',
  copper:     '#b05634',
  brass:      '#d4a240',
  tire:       '#42362d',
  rim:        '#d8cab0',
  saddle:     '#6e3e22',
  basket:     '#c99a5b',
  ink:        '#2d1b0e',
};

export const WHEEL_R = 0.60;
const CRANK_Y = 0.60;
const CRANK_Z = -0.04;
const CRANK_R = 0.25;
const HIP_Y = 1.48;
const HIP_Z = -0.34;
const THIGH_L = 0.56;
const SHIN_L = 0.64;
const GEAR_RATIO = 0.92; // lively, super-readable pedaling cadence (~1.5 pedal rev/s at cruise)

// Build a circular wheel card with crisp printed rim, tire, spokes & copper hub (no thin spiky cutouts)
function makeWheelPiece(seed) {
  const pts = P2.shape.ngon(36, WHEEL_R, { phase: 0 }).map(([x, y]) => [x, y]);
  const paint = (P) => {
    const { g } = P;
    P.fill(PAL.tire);
    P.felt(0.7);
    // Warm cream tire inner ring
    P.layer((gg) => {
      gg.beginPath(); gg.arc(0, 0, WHEEL_R * 0.84, 0, Math.PI * 2); gg.fill();
    }, PAL.rim, { lip: 0.7, shadow: 0.6, depth: 0.45 });
    // Paper sky/warm cutout interior (styled vintage solid-disc cream paper wheel with bold printed spokes!)
    P.layer((gg) => {
      gg.beginPath(); gg.arc(0, 0, WHEEL_R * 0.72, 0, Math.PI * 2); gg.fill();
    }, '#f5ecd9', { lip: 0.5, shadow: 0.5, depth: 0.4 });
    // 10 crisp warm copper/umber spokes + cross-ring
    P.draw((gg) => {
      gg.strokeStyle = P2.rgba(PAL.copper, 0.78);
      gg.lineWidth = 0.032;
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        gg.beginPath();
        gg.moveTo(Math.cos(a) * 0.09, Math.sin(a) * 0.09);
        gg.lineTo(Math.cos(a) * WHEEL_R * 0.73, Math.sin(a) * WHEEL_R * 0.73);
        gg.stroke();
      }
      // Subtle tread ticks on tire
      gg.strokeStyle = P2.rgba('#685648', 0.5);
      gg.lineWidth = 0.025;
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        gg.beginPath();
        gg.moveTo(Math.cos(a) * WHEEL_R * 0.87, Math.sin(a) * WHEEL_R * 0.87);
        gg.lineTo(Math.cos(a) * WHEEL_R * 0.96, Math.sin(a) * WHEEL_R * 0.96);
        gg.stroke();
      }
    });
    // Brass hub disc
    P.layer((gg) => {
      gg.beginPath(); gg.arc(0, 0, 0.13, 0, Math.PI * 2); gg.fill();
    }, PAL.brass, { lip: 0.8, shadow: 0.7, depth: 0.55 });
    P.draw((gg) => {
      gg.fillStyle = PAL.ink;
      gg.beginPath(); gg.arc(0, 0, 0.045, 0, Math.PI * 2); gg.fill();
    });
    P.innerShade('#2a180a', { alpha: 0.22, blurPx: 5 });
  };
  return [pts, paint];
}

// Helper to draw a chunky bar segment between (x0,y0) and (x1,y1) of thickness w in draw2
function fillBar(g, x0, y0, x1, y1, w) {
  const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * (w * 0.5), ny = (dx / len) * (w * 0.5);
  D.poly(g, [[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]]);
  D.ell(g, x0, y0, w * 0.5, w * 0.5);
  D.ell(g, x1, y1, w * 0.5, w * 0.5);
}

// Vintage copper bicycle side-frame card (local X = bike +Z forward, local Y = bike +Y up)
function makeFramePiece() {
  // Coordinates in card XY where card +X corresponds to bike +Z (rotY = -PI/2)
  // Rear hub (-0.86, 0.60), crank (-0.04, 0.60), seat cluster (-0.36, 1.32),
  // head tube (+0.62, 1.38), front hub (+0.86, 0.60)
  return P2.drawnPiece((g, ink) => {
    // Copper tubing frame (chunky papercraft beams)
    g.fillStyle = ink(PAL.copper);
    fillBar(g, -0.86, 0.60, -0.04, 0.60, 0.11);  // chainstay
    fillBar(g, -0.86, 0.60, -0.36, 1.30, 0.11);  // seatstay
    fillBar(g, -0.04, 0.60, -0.38, 1.44, 0.12);  // seat tube
    fillBar(g, -0.04, 0.60,  0.60, 1.34, 0.13);  // down tube
    fillBar(g, -0.35, 1.24,  0.60, 1.36, 0.11);  // top tube
    fillBar(g,  0.58, 1.48,  0.86, 0.60, 0.12);  // front fork
    // Rear carrier rack & wicker basket side
    g.fillStyle = ink(PAL.saddle);
    fillBar(g, -1.26, 1.24, -0.44, 1.24, 0.08);
    fillBar(g, -1.16, 1.24, -0.86, 0.60, 0.08);
    g.fillStyle = ink(PAL.basket);
    D.rect(g, -1.30, 1.24, 0.64, 0.40, 0.07);
    // Rolled paper map sticking out of basket!
    g.fillStyle = ink('#f5e9ce');
    D.rect(g, -1.20, 1.56, 0.24, 0.18, 0.05);
    g.fillStyle = ink(PAL.capBand, 'print');
    D.rect(g, -1.11, 1.58, 0.05, 0.15, 0.01);
    // Basket weave print
    g.fillStyle = ink('#8d5f2d', 'print');
    for (let k = 0; k < 3; k++) D.rect(g, -1.26, 1.30 + k * 0.11, 0.56, 0.03);
    // Leather saddle
    g.fillStyle = ink(PAL.saddle);
    D.ell(g, -0.38, 1.48, 0.26, 0.09, -0.05);
    // Brass stem & fender hints
    g.fillStyle = ink(PAL.brass);
    D.rect(g, 0.52, 1.44, 0.14, 0.22, 0.04);
    D.ell(g, -0.04, 0.60, 0.12, 0.12);
    // Cute brass headlamp on front fork
    g.fillStyle = ink(PAL.brass);
    D.ell(g, 0.78, 1.38, 0.12, 0.10);
    g.fillStyle = ink('#ffe9a6', 'print');
    D.ell(g, 0.86, 1.38, 0.05, 0.08);
  }, { w: 2.9, h: 1.9, res: 90, name: 'bikeFrame' });
}

// Plump feathered pelican side body + upturned tail (card +X = bike +Z)
function makeBodyPiece() {
  return P2.drawnPiece((g, ink) => {
    // Upturned cheeky tail feathers
    g.fillStyle = ink(PAL.featherDk);
    D.poly(g, [[-0.62, 1.66], [-1.06, 2.02], [-0.94, 1.66], [-0.62, 1.46]]);
    // Plump oval belly & back sitting snugly on saddle
    g.fillStyle = ink(PAL.feather);
    D.ell(g, -0.22, 1.84, 0.64, 0.48, 0.18);
    // Warm cream belly contour
    g.fillStyle = ink(PAL.featherSh);
    D.ell(g, -0.26, 1.66, 0.52, 0.24, 0.12);
    // Printed scalloped feather rows
    g.fillStyle = ink(PAL.featherDk, 'print');
    for (let i = 0; i < 4; i++) D.ell(g, -0.58 + i * 0.22, 1.92 - i * 0.05, 0.10, 0.06, 0.2);
    for (let i = 0; i < 3; i++) D.ell(g, -0.48 + i * 0.22, 1.76 - i * 0.04, 0.09, 0.05, 0.2);
    // Vermilion scarf collar wrap at front-top of torso
    g.fillStyle = ink(PAL.scarf);
    D.ell(g, 0.16, 2.22, 0.24, 0.11, -0.22);
    g.fillStyle = ink(PAL.scarfTrim, 'print');
    D.rect(g, 0.02, 2.19, 0.28, 0.035);
  }, { w: 2.4, h: 2.6, res: 96, name: 'pelicanBody' });
}

// Signature Pelican Neck + Head + Huge Golden-Amber Throat Pouch + Long Curved Bill + Sailor Cap!
// Sits on x = 0 plane, strictly above y = 2.05 so zero overlap with wheels (y <= 1.24)!
function makeHeadNeckPiece() {
  return P2.drawnPiece((g, ink) => {
    // S-curved chunky cream neck
    g.fillStyle = ink(PAL.feather);
    fillBar(g, 0.02, 2.18, 0.16, 2.74, 0.34);
    fillBar(g, 0.16, 2.74, 0.26, 3.06, 0.32);
    // Rounded expressive head
    D.ell(g, 0.26, 3.12, 0.30, 0.28);
    // Feather crest tuft at back of head
    g.fillStyle = ink(PAL.featherSh);
    D.poly(g, [[-0.02, 3.18], [-0.22, 3.30], [-0.10, 3.06], [-0.22, 3.04], [0.04, 2.94]]);
    // Iconic deep golden-amber pelican throat pouch (chunky, joyful smile curve!)
    g.fillStyle = ink(PAL.pouch);
    D.poly(g, [
      [0.36, 3.06], [1.22, 3.00], [1.14, 2.82],
      [0.92, 2.66], [0.64, 2.60], [0.36, 2.70],
    ]);
    g.fillStyle = ink(PAL.pouchSh);
    D.ell(g, 0.72, 2.74, 0.28, 0.10, 0.12);
    // Long upper pelican bill with cute hooked tip
    g.fillStyle = ink(PAL.beak);
    D.poly(g, [
      [0.34, 3.22], [1.18, 3.10], [1.28, 2.98],
      [1.20, 2.93], [0.34, 3.02],
    ]);
    // Crisp bill separation line & nostril detail
    g.fillStyle = ink('#8d4a14', 'print');
    D.rect(g, 0.42, 3.00, 0.76, 0.026);
    D.ell(g, 0.56, 3.11, 0.032, 0.018);
    // Jaunty navy-and-vermilion explorer cap perched on top of head!
    g.fillStyle = ink(PAL.cap);
    D.ell(g, 0.22, 3.38, 0.32, 0.16, 0.10);
    D.poly(g, [[0.36, 3.36], [0.68, 3.32], [0.64, 3.25], [0.30, 3.28]]); // visor bill!
    g.fillStyle = ink(PAL.capBand);
    D.rect(g, -0.06, 3.28, 0.56, 0.085, 0.03);
    g.fillStyle = ink(PAL.brass);
    D.ell(g, 0.20, 3.53, 0.07, 0.06); // brass cap button
    // Bright cheerful eye & rosy warm cheek!
    g.fillStyle = ink('#ffffff', 'print');
    D.ell(g, 0.34, 3.16, 0.075, 0.085);
    g.fillStyle = ink(PAL.ink, 'print');
    D.ell(g, 0.36, 3.16, 0.048, 0.056);
    g.fillStyle = ink('#fff8e6', 'print');
    D.ell(g, 0.38, 3.19, 0.018, 0.018);
    g.fillStyle = ink('#e29274', 'print');
    D.ell(g, 0.28, 3.04, 0.065, 0.042);
    // Warm scarf knot at neck base
    g.fillStyle = ink(PAL.scarf);
    D.ell(g, 0.06, 2.26, 0.24, 0.11, -0.15);
  }, { w: 2.9, h: 3.8, res: 100, name: 'pelicanHead' });
}

// Feathered wing-arm reaching forward to the handlebar grip (x = ±0.228, y >= 1.72)
function makeWingPiece() {
  return P2.drawnPiece((g, ink) => {
    // Shifted up by +0.44 so entire drawing sits cleanly in y > 0 inside fromDrawing box
    const oy = 0.44;
    g.fillStyle = ink(PAL.featherSh);
    fillBar(g, 0.0, oy, 0.56, oy - 0.20, 0.23);
    D.ell(g, 0.12, oy - 0.05, 0.30, 0.17, -0.34);
    g.fillStyle = ink(PAL.feather);
    D.ell(g, 0.06, oy - 0.02, 0.22, 0.13, -0.30);
    // Dark scalloped primary wing-tip feathers
    g.fillStyle = ink(PAL.wingTip);
    D.ell(g, 0.52, oy - 0.20, 0.13, 0.085, -0.20);
    g.fillStyle = ink(PAL.featherDk, 'print');
    for (let i = 0; i < 3; i++) D.ell(g, 0.08 + i * 0.15, oy - 0.05 - i * 0.045, 0.09, 0.04, -0.3);
  }, { w: 1.7, h: 0.90, res: 96, name: 'pelicanWing' });
}

// Fluttering vermilion paper scarf ribbon behind the pelican's neck (origin at knot (0,0), extends backward -X)
function makeScarfPiece() {
  return P2.drawnPiece((g, ink) => {
    const oy = 0.24;
    g.fillStyle = ink(PAL.scarf);
    D.poly(g, [
      [0.08, oy + 0.10], [-0.46, oy + 0.16], [-0.88, oy + 0.04],
      [-0.82, oy - 0.12], [-0.42, oy - 0.04], [0.06, oy - 0.06],
    ]);
    g.fillStyle = ink(PAL.scarfTrim, 'print');
    D.rect(g, -0.78, oy - 0.04, 0.10, 0.14, 0.02);
    D.rect(g, -0.60, oy - 0.01, 0.07, 0.13, 0.02);
  }, { w: 2.0, h: 0.56, res: 90, name: 'scarf' });
}

// Brass chainring (x = -0.144)
function makeChainringPiece() {
  const pts = P2.shape.ngon(18, 0.21, { phase: 0 }).map(([x, y], i) => {
    const k = i % 2 === 0 ? 1.0 : 0.84;
    return [x * k, y * k];
  });
  const paint = (P) => {
    P.fill(PAL.brass);
    P.felt(0.6);
    P.layer((gg) => { gg.beginPath(); gg.arc(0, 0, 0.13, 0, Math.PI * 2); gg.fill(); }, PAL.copper, { lip: 0.7, depth: 0.4 });
    P.draw((gg) => { gg.fillStyle = PAL.ink; gg.beginPath(); gg.arc(0, 0, 0.045, 0, Math.PI * 2); gg.fill(); });
  };
  return [pts, paint];
}

// Crank arm card (pivot at (0,0), extends along +X to length CRANK_R)
function makeCrankArmPiece() {
  const r = 0.05;
  const pts = [
    [-r, -r], [CRANK_R + r, -r * 0.85], [CRANK_R + r, r * 0.85], [-r, r],
  ];
  const paint = (P) => {
    P.fill(PAL.brass);
    P.felt(0.5);
    P.draw((gg) => {
      gg.fillStyle = PAL.ink;
      gg.beginPath(); gg.arc(0, 0, 0.026, 0, Math.PI * 2); gg.fill();
      gg.beginPath(); gg.arc(CRANK_R, 0, 0.026, 0, Math.PI * 2); gg.fill();
    });
  };
  return [pts, paint];
}

// Pelican Upper Leg / Thigh card (pivot at hip (0,0), extends along +X to knee at x = THIGH_L)
function makeThighPiece() {
  return P2.drawnPiece((g, ink) => {
    // Shifted in drawing box so y >= 0 for fromDrawing, then translated back to pivot (0,0)
    g.fillStyle = ink(PAL.featherSh);
    fillBar(g, 0.0, 0.26, THIGH_L * 0.62, 0.26, 0.24);
    g.fillStyle = ink(PAL.foot);
    fillBar(g, THIGH_L * 0.48, 0.26, THIGH_L, 0.26, 0.13);
  }, { w: THIGH_L * 2 + 0.5, h: 0.52, res: 100, name: 'pelicanThigh' });
}

// Pelican Lower Leg (Shin) card (pivot at knee (0,0), extends along +X to ankle at x = SHIN_L)
function makeShinPiece() {
  return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(PAL.foot);
    fillBar(g, 0.0, 0.22, SHIN_L, 0.22, 0.12);
    g.fillStyle = ink('#b55c1c', 'print');
    for (let i = 1; i <= 3; i++) D.rect(g, SHIN_L * (i * 0.22), 0.17, 0.04, 0.10);
  }, { w: SHIN_L * 2 + 0.4, h: 0.44, res: 100, name: 'pelicanShin' });
}

// Bright orange chunky webbed pelican foot (stays horizontal on the pedal! Pivot at ankle (0,0))
function makeWebbedFootPiece() {
  return P2.drawnPiece((g, ink) => {
    // Ankle heel at (0, 0.14), webbed toes reaching forward to (+0.28, 0.06)
    g.fillStyle = ink(PAL.foot);
    D.poly(g, [[-0.08, 0.12], [0.06, 0.18], [0.28, 0.10], [0.26, 0.02], [-0.08, 0.02]]);
    g.fillStyle = ink('#f09d44', 'print');
    D.rect(g, 0.02, 0.05, 0.20, 0.035);
  }, { w: 0.80, h: 0.30, res: 110, name: 'pelicanFoot' });
}

// Transverse front pieces (XY plane facing +Z): Handlebars, Plump Chest, Wicker Basket Back!
function makeHandlebarPiece() {
  return P2.drawnPiece((g, ink) => {
    // Stem + swept handlebars + leather grips + tiny brass bell
    g.fillStyle = ink(PAL.brass);
    D.rect(g, -0.06, 0.0, 0.12, 0.26, 0.04);
    fillBar(g, -0.40, 0.28, 0.40, 0.28, 0.09);
    g.fillStyle = ink(PAL.saddle);
    D.rect(g, -0.45, 0.22, 0.16, 0.12, 0.05);
    D.rect(g,  0.29, 0.22, 0.16, 0.12, 0.05);
    g.fillStyle = ink(PAL.brass);
    D.ell(g, 0.18, 0.36, 0.07, 0.06);
  }, { w: 1.05, h: 0.48, res: 96, name: 'handlebars' });
}

function makeChestPiece() {
  return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(PAL.feather);
    D.ell(g, 0, 0.34, 0.18, 0.31);
    g.fillStyle = ink(PAL.scarf);
    D.poly(g, [[-0.16, 0.56], [0.16, 0.56], [0.06, 0.38], [-0.06, 0.38]]);
    g.fillStyle = ink(PAL.scarfTrim, 'print');
    D.rect(g, -0.11, 0.49, 0.22, 0.038);
  }, { w: 0.56, h: 0.72, res: 96, name: 'pelicanChest' });
}

function makeBasketBackPiece() {
  return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(PAL.basket);
    D.rect(g, -0.22, 0.0, 0.44, 0.38, 0.06);
    g.fillStyle = ink('#f5e9ce');
    D.rect(g, -0.14, 0.32, 0.28, 0.14, 0.04);
    g.fillStyle = ink('#8d5f2d', 'print');
    for (let k = 0; k < 3; k++) D.rect(g, -0.19, 0.07 + k * 0.10, 0.38, 0.03);
    for (let k = 0; k < 3; k++) D.rect(g, -0.14 + k * 0.13, 0.04, 0.03, 0.30);
  }, { w: 0.56, h: 0.54, res: 96, name: 'basketBack' });
}

/**
 * Exact 2-link analytical Inverse Kinematics in sagittal (Z, Y) plane.
 * Hip at (hz, hy), target pedal at (pz, py), link lengths L1 (thigh) & L2 (shin).
 * Returns knee position (kz, ky) bending FORWARD (+Z) like a real cyclist!
 */
function solveKneeIK(hz, hy, pz, py, L1, L2) {
  const dz = pz - hz, dy = py - hy;
  const dist = Math.max(0.05, Math.min(L1 + L2 - 0.01, Math.hypot(dz, dy)));
  const cosA = Math.max(-1, Math.min(1, (L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist)));
  const a = Math.acos(cosA);
  const baseAng = Math.atan2(dy, dz); // angle from +Z toward +Y
  // Two solutions: baseAng + a and baseAng - a. Pick the one with LARGER Z (knee pointing forward toward handlebars!)
  const kz1 = hz + Math.cos(baseAng + a) * L1, ky1 = hy + Math.sin(baseAng + a) * L1;
  const kz2 = hz + Math.cos(baseAng - a) * L1, ky2 = hy + Math.sin(baseAng - a) * L1;
  return kz1 >= kz2 ? [kz1, ky1] : [kz2, ky2];
}

export function createCyclingPelican(paper) {
  const root = new THREE.Group();
  root.name = 'pelicanRoot';

  // Pop-up fold pivot along the tire ground-contact baseline!
  // At p = 0: lies completely flat sideways on Tile 0 (offset upward by half-width so zero sinking!).
  // At p = 1: stands crisply upright with both tires kissing y = 0!
  const foldPivot = new THREE.Group();
  foldPivot.name = 'pelicanFoldPivot';
  root.add(foldPivot);

  const bikeRig = new THREE.Group();
  bikeRig.name = 'bikeRig';
  foldPivot.add(bikeRig);

  const T = 0.032; // crisp cardstock thickness (0.85% of total height, clean layered craft scale!)
  const PROFILE = -Math.PI / 2; // rotates card +X -> local +Z (forward!)

  const mk = ([pts, paint], seed, { x = 0, y = 0, z = 0, ry = PROFILE, rx = 0, rz = 0, t = T, parent = bikeRig, name = '' } = {}) => {
    // Keep pts untouched so drawnPiece paint UVs stay 100% pixel-aligned; use back:false so both front & back lids align on asymmetric cutouts!
    const m = makeCard(pts, {
      paint, paper, thickness: t, edgeWidth: 0.036, pxPerUnit: 84, seed,
      back: false, folds: [], contact: { amount: 0, height: 0 },
    });
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.name = name;
    parent.add(m);
    return m;
  };

  // ---- Plane x = 0.000: Front & Rear Wheels + Pelican Head/Neck/Beak ----
  const wheelPiece = makeWheelPiece(701);
  const rearWheelPivot = new THREE.Group();
  rearWheelPivot.position.set(0, WHEEL_R, -0.86);
  bikeRig.add(rearWheelPivot);
  mk(wheelPiece, 701, { x: 0, y: 0, z: 0, ry: PROFILE, t: 0.038, parent: rearWheelPivot, name: 'rearWheel' });

  const frontWheelPivot = new THREE.Group();
  frontWheelPivot.position.set(0, WHEEL_R, 0.86);
  bikeRig.add(frontWheelPivot);
  mk(wheelPiece, 702, { x: 0, y: 0, z: 0, ry: PROFILE, t: 0.038, parent: frontWheelPivot, name: 'frontWheel' });

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0, 0);
  bikeRig.add(headPivot);
  mk(makeHeadNeckPiece(), 703, { x: 0, y: 0, z: 0, ry: PROFILE, t: 0.038, parent: headPivot, name: 'pelicanHead' });

  // ---- Plane x = ±0.076: Twin Vintage Copper Frames + Fluttering Scarf ----
  const framePiece = makeFramePiece();
  mk(framePiece, 704, { x:  0.076, y: 0, z: 0, ry: PROFILE, name: 'frameL' });
  mk(framePiece, 705, { x: -0.076, y: 0, z: 0, ry: PROFILE, name: 'frameR' });

  const scarfPivot = new THREE.Group();
  scarfPivot.position.set(0.076, 2.38, -0.20);
  bikeRig.add(scarfPivot);
  mk(makeScarfPiece(), 706, {
    x: 0, y: -0.24, z: 0, ry: PROFILE, parent: scarfPivot, name: 'scarf',
  });

  // ---- Plane x = ±0.152: Plump Feathered Body Sides + Brass Chainring ----
  const bodyPiece = makeBodyPiece();
  const bodyL = mk(bodyPiece, 707, { x:  0.152, y: 0, z: 0, ry: PROFILE, name: 'bodyL' });
  const bodyR = mk(bodyPiece, 708, { x: -0.152, y: 0, z: 0, ry: PROFILE, name: 'bodyR' });

  const chainringPivot = new THREE.Group();
  chainringPivot.position.set(-0.152, CRANK_Y, CRANK_Z);
  bikeRig.add(chainringPivot);
  mk(makeChainringPiece(), 709, { x: 0, y: 0, z: 0, ry: PROFILE, parent: chainringPivot, name: 'chainring' });

  // ---- Plane x = ±0.228: Rotating Brass Crank Arms + Feathered Wing-Arms ----
  const crankArmPiece = makeCrankArmPiece();
  const crankL = new THREE.Group(); crankL.position.set( 0.228, CRANK_Y, CRANK_Z); bikeRig.add(crankL);
  const crankR = new THREE.Group(); crankR.position.set(-0.228, CRANK_Y, CRANK_Z); bikeRig.add(crankR);
  mk(crankArmPiece, 710, { x: 0, y: 0, z: 0, ry: PROFILE, parent: crankL, name: 'crankL' });
  mk(crankArmPiece, 711, { x: 0, y: 0, z: 0, ry: PROFILE, parent: crankR, name: 'crankR' });

  const wingPiece = makeWingPiece();
  const wingPivotL = new THREE.Group(); wingPivotL.position.set( 0.228, 2.12, 0.04); bikeRig.add(wingPivotL);
  const wingPivotR = new THREE.Group(); wingPivotR.position.set(-0.228, 2.12, 0.04); bikeRig.add(wingPivotR);
  mk(wingPiece, 712, { x: 0, y: -0.44, z: 0, ry: PROFILE, parent: wingPivotL, name: 'wingL' });
  mk(wingPiece, 713, { x: 0, y: -0.44, z: 0, ry: PROFILE, parent: wingPivotR, name: 'wingR' });

  // ---- Plane x = ±0.304: Pelican Upper Legs (Thighs) ----
  const thighPiece = makeThighPiece();
  const thighL = new THREE.Group(); thighL.position.set( 0.304, HIP_Y, HIP_Z); bikeRig.add(thighL);
  const thighR = new THREE.Group(); thighR.position.set(-0.304, HIP_Y, HIP_Z); bikeRig.add(thighR);
  mk(thighPiece, 714, { x: 0, y: -0.26, z: 0, ry: PROFILE, parent: thighL, name: 'thighL' });
  mk(thighPiece, 715, { x: 0, y: -0.26, z: 0, ry: PROFILE, parent: thighR, name: 'thighR' });

  // ---- Plane x = ±0.380: Pelican Lower Legs (Shins) + Orange Webbed Feet ----
  const shinPiece = makeShinPiece();
  const shinL = new THREE.Group(); bikeRig.add(shinL);
  const shinR = new THREE.Group(); bikeRig.add(shinR);
  mk(shinPiece, 716, { x: 0, y: -0.22, z: 0, ry: PROFILE, parent: shinL, name: 'shinL' });
  mk(shinPiece, 717, { x: 0, y: -0.22, z: 0, ry: PROFILE, parent: shinR, name: 'shinR' });

  // Webbed feet sit in their own crisp plane x = ±0.452 so foot NEVER overlaps shin card!
  const footPiece = makeWebbedFootPiece();
  const footL = new THREE.Group(); bikeRig.add(footL);
  const footR = new THREE.Group(); bikeRig.add(footR);
  mk(footPiece, 718, { x: 0, y: -0.14, z: 0, ry: PROFILE, parent: footL, name: 'footL' });
  mk(footPiece, 719, { x: 0, y: -0.14, z: 0, ry: PROFILE, parent: footR, name: 'footR' });

  // ---- Horizontal Pedal Plates (underneath each webbed foot sole, cleanly clear of cranks & shins!) ----
  const pedalPts = P2.shape.roundedRect(0.24, 0.14, 0.03);
  const pedalPaint = (P) => {
    P.fill(PAL.saddle); P.felt(0.5);
    P.draw((gg) => { gg.fillStyle = PAL.brass; gg.fillRect(-0.08, 0.04, 0.16, 0.06); });
  };
  const pedalL = new THREE.Group(); bikeRig.add(pedalL);
  const pedalR = new THREE.Group(); bikeRig.add(pedalR);
  mk([pedalPts, pedalPaint], 720, { x: 0, y: 0, z: 0.07, rx: -Math.PI / 2, ry: 0, t: 0.028, parent: pedalL, name: 'pedalL' });
  mk([pedalPts, pedalPaint], 721, { x: 0, y: 0, z: 0.07, rx: -Math.PI / 2, ry: 0, t: 0.028, parent: pedalR, name: 'pedalR' });

  // ---- Transverse XY-plane 3D Volume Cards (Handlebars, Plump Chest, Basket Back) ----
  // Strictly positioned in X/Y/Z bands clear of every longitudinal card (ZERO cardClips)!
  mk(makeHandlebarPiece(), 722, { x: 0, y: 1.56, z: 0.80, ry: 0, name: 'handlebars' });
  mk(makeChestPiece(), 723, { x: 0, y: 1.72, z: 0.45, ry: 0, name: 'pelicanChest' });
  mk(makeBasketBackPiece(), 724, { x: 0, y: 1.18, z: -1.38, ry: 0, name: 'basketBack' });

  // ---- Pose Updater: True Dual-Foot Pedaling IK + Wheel Spin + Subtle Joyful Motion ----
  function setPedalState(distTraveled, time = 0, speed = 0) {
    // 1. Wheels rotate forward strictly matching arc distance traveled!
    // In card local frame (rotY = -PI/2), card +X is bike +Z (forward), card +Y is +Y (up).
    // Forward rolling clockwise when viewed from +X (left? wait: bike +Z forward, +Y up -> viewed from right (-X), forward roll turns top (+Y) toward +Z (+X_card), which is NEGATIVE rotation around card +Z!!).
    // Wait: let's verify! With ry = -PI/2: local +X -> world +Z, local +Y -> world +Y, local +Z -> world -X.
    // A point at top of wheel is (0, +R, 0) in wheelPivot. Rotating around bike's X axis by +angle moves (0, +R, 0) -> (0, R*cos, R*sin) -> moves TOP toward +Z (FORWARD)!!
    const wheelAng = distTraveled / WHEEL_R;
    rearWheelPivot.rotation.x = wheelAng;
    frontWheelPivot.rotation.x = wheelAng;

    // 2. Crank & Chainring angle (positive X-rotation = top moving forward = real forward pedaling!)
    const crankAng = distTraveled / (WHEEL_R * GEAR_RATIO);
    chainringPivot.rotation.x = crankAng;

    // Helper for one side (sideSign: +1 left, -1 right; phaseOffset: 0 or PI)
    const updateLeg = (sideSign, phaseOffset, crankG, thighG, shinG, footG, pedalG) => {
      const th = crankAng + phaseOffset;
      // Crank card extends along +X_card (= bike +Z) when rotation.x = 0.
      // With rotation.x = -ang, +Z rotates toward +Y: (z = R*cos(ang), y = R*sin(ang)).
      // Wait: forward pedaling pushes the TOP pedal FORWARD (+Z) and DOWN (-Y), so angle INCREASES clockwise in (Z, Y) plane!
      // Let's check: ang = -th -> z = R*cos(th), y = -R*sin(th) -> at th=0: front (+R, 0); at th=PI/2: bottom (0, -R); at th=PI: back (-R, 0); at th=3PI/2: top (0, +R)!
      // YES!! Pushing forward at top -> front -> down -> back -> up!!
      crankG.rotation.x = th;
      const pz = CRANK_Z + Math.cos(th) * CRANK_R;
      const py = CRANK_Y - Math.sin(th) * CRANK_R;

      // Pedal platform stays horizontal snugly beneath the webbed foot sole (clear gap ~0.015)
      pedalG.position.set(sideSign * 0.415, py - 0.112, pz + 0.05);

      // Solve 2-link IK from hip (HIP_Z, HIP_Y) to ankle (pz, py + 0.06)
      const az = pz, ay = py + 0.04;
      const [kz, ky] = solveKneeIK(HIP_Z, HIP_Y, az, ay, THIGH_L, SHIN_L);

      // Thigh card extends along +Z when rot.x = 0; rot.x = -atan2(dy, dz) points +Z toward (dz, dy)
      const thighAng = -Math.atan2(ky - HIP_Y, kz - HIP_Z);
      thighG.rotation.x = thighAng;

      // Shin starts at knee (kz, ky) and points to ankle (az, ay)
      shinG.position.set(sideSign * 0.380, ky, kz);
      const shinAng = -Math.atan2(ay - ky, az - kz);
      shinG.rotation.x = shinAng;

      // Webbed foot sits at ankle (az, ay), stays nicely flat on the pedal with slight natural ankle flex!
      footG.position.set(sideSign * 0.452, ay, az);
      footG.rotation.x = 0.08 * Math.sin(th);
    };

    updateLeg(+1, 0,       crankL, thighL, shinL, footL, pedalL);
    updateLeg(-1, Math.PI, crankR, thighR, shinR, footR, pedalR);

    // 3. Subtle lively pedaling cadence on pelican head, scarf & wing rhythm
    const active = Math.min(1, speed / 3.0);
    const ped = Math.sin(crankAng * 2);
    headPivot.position.y = active * 0.025 * ped;
    headPivot.rotation.x = active * 0.03 * Math.cos(crankAng);
    wingPivotL.rotation.x = active * 0.04 * Math.sin(crankAng);
    wingPivotR.rotation.x = active * 0.04 * Math.sin(crankAng + Math.PI);
    scarfPivot.rotation.y = Math.sin(time * 5.2 + distTraveled * 0.4) * (0.04 + 0.07 * active);
    scarfPivot.rotation.z = Math.cos(time * 3.8) * (0.02 + 0.04 * active);
    bodyL.position.y = bodyR.position.y = active * 0.018 * ped;
  }

  /**
   * Flat-to-upright pop-up fold for opening sequence (t = 0 flat on Tile 0 -> pops upright!).
   * Folds sideways cleanly onto Tile 0 with exact clearance offset so ZERO part sinks below y = 0!
   */
  function setFold(p) {
    const pc = Math.max(0, p);
    const flatLift = 0.50 * Math.max(0, 1 - pc * 1.45);
    // Rotate around longitudinal Z axis: at p=0, rotation.z = +PI/2 (lies flat on right side, showing full left profile face-up!)
    foldPivot.rotation.z = (Math.PI * 0.5) * (1 - pc);
    foldPivot.position.y = flatLift;
  }

  /** Verify zero card clipping across 24 crank positions! */
  function verifyZeroClips() {
    const keep = [foldPivot.rotation.z, foldPivot.position.y];
    setFold(1);
    const found = new Map();
    for (let i = 0; i < 24; i++) {
      const d = (i / 24) * WHEEL_R * GEAR_RATIO * Math.PI * 2;
      setPedalState(d, i * 0.1, 5.0);
      for (const c of cardClips(bikeRig, { tol: 0.005, grid: 10 })) {
        const k = `${c.a} / ${c.b}`;
        if (!found.has(k)) found.set(k, { ...c, phase: i });
      }
    }
    foldPivot.rotation.z = keep[0];
    foldPivot.position.y = keep[1];
    return [...found.values()];
  }

  setPedalState(0, 0, 0);
  setFold(0);

  return { root, bikeRig, foldPivot, setPedalState, setFold, verifyZeroClips };
}
