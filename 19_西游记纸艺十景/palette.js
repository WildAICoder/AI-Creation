// palette.js — Unified warm-paper classical Chinese palette, chunky papercraft outlines & layered collage painters
// Strictly obeys papercraft SKILL.md laws 1-7: warm archival paper harmony, 3-5 inks per piece, P.layer lips + shadows,
// quiet fibre (P.felt), contrasting accents, chunky silhouettes (no hairlines/spikes), flat hinge bases on y = 0.
import * as P2 from 'papercraft/lib/paperkit-2d.js';

export const C = {
  // Paper base & desk
  desk: '#ede1c8',
  stock: '#f6eee0',
  tileCream: '#f4ead6',
  road: '#e8d7b6',
  roadLight: '#f3e7ce',
  roadEdge: '#ccb48c',
  cream: '#faf2e0',
  ink: '#3a2617',

  // Earth, stone, wood
  ochre: '#c99b64',
  ochreLight: '#e0be8e',
  ochreDark: '#8f653d',
  rockGray: '#a89a84',
  rockWarm: '#bba88c',
  rockDeep: '#746350',
  stone: '#c8ba9f',
  stoneDark: '#91836c',
  stoneLight: '#dfd5c0',
  wood: '#a4693c',
  woodDark: '#6f4223',
  woodLight: '#c78f5d',

  // Classical Chinese architectural & symbolic paper inks (all muted warm-paper harmonized)
  vermilion: '#c45238',
  lacquer: '#993827',
  cinnabar: '#d66c4b',
  gold: '#dfa140',
  goldLight: '#f3cf80',
  goldDeep: '#b27622',
  pine: '#6e8a62',
  pineDark: '#4a6244',
  sage: '#93a67b',
  jade: '#6c9789',
  water: '#7ba39c',
  waterDeep: '#537b76',
  ice: '#e8eae0',
  flameA: '#d65e32',
  flameB: '#e6913a',
  flameC: '#f2c665',
  peach: '#e6a088',
  plum: '#8c5a67',
  slate: '#686e70',
  bronze: '#8f7245',
  glow: '#ffd278',

  // Shadow & atmosphere
  shadowLeak: '#9e6330',
  aoTint: '#5a3214',
  haze: '#e5d4b4',
};

const PI = Math.PI;

export function arcPts(cx, cy, rx, ry, a0, a1, n = 12) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + (a1 - a0) * (i / n);
    out.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
  }
  return out;
}

export function rrectPts(x, y, w, h, k = 0.12) {
  const r = Math.min(k, w * 0.45, h * 0.45);
  return [
    ...arcPts(x + w - r, y + r, r, r, -PI / 2, 0, 5),
    ...arcPts(x + w - r, y + h - r, r, r, 0, PI / 2, 5),
    ...arcPts(x + r, y + h - r, r, r, PI / 2, PI, 5),
    ...arcPts(x + r, y + r, r, r, PI, 1.5 * PI, 5),
  ];
}

/** Snap points close to y=0 flat onto the hinge line so folded cards sit flush with zero gaps. */
export function snapBase(pts, eps = 0.04) {
  return pts.map(([x, y]) => [x, y < eps ? 0 : y]);
}

/** Upturned Chinese flying-eave roof silhouette (base on y = 0). */
export function chineseRoofPts(w = 4.6, h = 1.6, curve = 0.35) {
  const hw = w / 2, ridgeW = w * 0.34;
  const pts = [[-hw * 0.88, 0], [hw * 0.88, 0]];
  // right upturned eave
  pts.push([hw * 1.05, h * 0.24], [hw * 0.96, h * 0.34]);
  // concave sweep up to ridge
  for (let i = 1; i <= 6; i++) {
    const t = i / 6;
    const x = hw * 0.96 + (ridgeW / 2 - hw * 0.96) * t;
    const y = h * 0.34 + (h - h * 0.34) * Math.pow(t, 1.45 - curve * 0.4);
    pts.push([x, y]);
  }
  pts.push([ridgeW / 2 + 0.12, h * 1.08], [-ridgeW / 2 - 0.12, h * 1.08]);
  for (let i = 6; i >= 1; i--) {
    const t = i / 6;
    const x = -(hw * 0.96 + (ridgeW / 2 - hw * 0.96) * t);
    const y = h * 0.34 + (h - h * 0.34) * Math.pow(t, 1.45 - curve * 0.4);
    pts.push([x, y]);
  }
  pts.push([-hw * 0.96, h * 0.34], [-hw * 1.05, h * 0.24]);
  return snapBase(pts);
}

/** Classical Chinese temple/gate facade with curved upturned eave crown and optional center arched pass-through hole. */
export function gateFacadePts(w = 7.6, wallH = 3.8, roofH = 1.8, archW = 3.6, archH = 2.8) {
  const hw = w / 2, eaveW = hw * 1.18, ridgeW = w * 0.38;
  const pts = [
    [-hw, 0], [hw, 0], [hw, wallH], [eaveW, wallH + 0.16], [eaveW * 0.94, wallH + 0.36],
    [ridgeW / 2 + 0.22, wallH + roofH * 0.92], [ridgeW / 2 + 0.12, wallH + roofH],
    [-ridgeW / 2 - 0.12, wallH + roofH], [-ridgeW / 2 - 0.22, wallH + roofH * 0.92],
    [-eaveW * 0.94, wallH + 0.36], [-eaveW, wallH + 0.16], [-hw, wallH],
  ];
  const holes = [];
  if (archW > 0 && archH > 0) {
    const ahw = archW / 2, r = Math.min(ahw, archH * 0.45), sy = Math.max(0.2, archH - r);
    // Keep bottom of arch slightly above y=0 if it's a hole, OR cut open to base?
    // For a clean open gate standing on y=0: cut an open-bottom outline so road runs straight through with zero sill!
    const openPts = [
      [-hw, 0], [-ahw, 0], [-ahw, sy],
      ...arcPts(0, sy, ahw, r, PI, 0, 12),
      [ahw, 0], [hw, 0], [hw, wallH], [eaveW, wallH + 0.16], [eaveW * 0.94, wallH + 0.36],
      [ridgeW / 2 + 0.22, wallH + roofH * 0.92], [ridgeW / 2 + 0.12, wallH + roofH],
      [-ridgeW / 2 - 0.12, wallH + roofH], [-ridgeW / 2 - 0.22, wallH + roofH * 0.92],
      [-eaveW * 0.94, wallH + 0.36], [-eaveW, wallH + 0.16], [-hw, wallH],
    ];
    return { pts: snapBase(openPts), holes: null };
  }
  return { pts: snapBase(pts), holes: holes.length ? holes : null };
}

/** Multi-tiered pagoda / palace facade silhouette (base on y = 0). */
export function pagodaOutline(w = 4.2, h = 7.4, tiers = 3) {
  const right = [[w * 0.46, 0]];
  const tierH = (h * 0.84) / tiers;
  for (let i = 0; i < tiers; i++) {
    const s = 1 - i * 0.21;
    const y0 = i * tierH;
    const yWall = y0 + tierH * 0.56;
    const yEave = y0 + tierH * 0.72;
    const yTop = y0 + tierH;
    right.push([w * 0.42 * s, yWall]);
    right.push([w * 0.58 * s, yEave]);
    right.push([w * 0.52 * s, yEave + 0.12]);
    right.push([w * 0.34 * s, yTop]);
  }
  // spire finial (chunky stupa crown)
  const topY = h * 0.84;
  right.push([w * 0.12, topY + h * 0.04], [w * 0.09, topY + h * 0.11], [w * 0.14, topY + h * 0.13], [0, h]);
  const left = right.slice(0, -1).reverse().map(([x, y]) => [-x, y]);
  return snapBase([...right, ...left]);
}

/** Chunky dramatic Chinese mountain crag silhouette (base on y = 0). */
export function cragPts(w = 4.5, h = 6.0, lean = 0.22, seed = 1) {
  const r = P2.rng(seed);
  const pts = [[w / 2, 0]];
  const steps = 16;
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const x = w / 2 - t * w;
    const nx = x / (w / 2);
    const dist = Math.abs(nx - lean);
    const main = Math.max(0.08, 1 - Math.pow(dist / (1 + Math.abs(lean)), 1.35));
    const shoulder = 0.22 * Math.exp(-Math.pow((nx + lean * 1.4) * 2.4, 2));
    const notch = 1 + (r() - 0.5) * 0.12;
    const y = h * Math.min(1.0, (main + shoulder) * notch);
    pts.push([x, Math.max(0.2, y)]);
  }
  pts.push([-w / 2, 0]);
  return snapBase(pts);
}

/** Broadleaf / sacred fruit tree outline (chunky crown lobes + sturdy trunk, base on y = 0). */
export function sacredTreePts(r, { w = 4.8, h = 6.2, trunk = 0.24, lobes = 8, canopy = 0.7 } = {}) {
  const rx = w / 2, ry = (h * canopy) / 2, cy = h - ry;
  return snapBase(P2.roughen(P2.shape.radial(r, {
    cx: 0, cy, rx, ry, lobes, depth: 0.15, wobble: 0.04, stalk: { w: w * trunk, base: 0 },
  }), r, { amp: 0.015 }));
}

/** Twisted classical Chinese pine / dead pine silhouette (one connected chunky cut, base on y = 0). */
export function twistedPinePts(w = 4.2, h = 5.4, dir = 1, dead = false) {
  const D = P2.draw2;
  return P2.fromDrawing((g) => {
    // Sturdy gnarled trunk leaning gracefully
    D.poly(g, [[-0.42, 0], [0.44, 0], [0.28 + dir * 0.34, h * 0.42], [-0.28 + dir * 0.28, h * 0.44]]);
    D.poly(g, [[-0.28 + dir * 0.28, h * 0.36], [0.28 + dir * 0.34, h * 0.36], [0.22 - dir * 0.14, h * 0.78], [-0.22 - dir * 0.14, h * 0.78]]);
    // Dramatic jutting boughs (chunky enough to read cleanly like cut cardstock!)
    D.poly(g, [[dir * 0.14, h * 0.44], [dir * 0.18, h * 0.62], [dir * w * 0.44, h * 0.68], [dir * w * 0.40, h * 0.52]]);
    D.poly(g, [[-dir * 0.04, h * 0.66], [-dir * 0.08, h * 0.82], [-dir * w * 0.42, h * 0.88], [-dir * w * 0.36, h * 0.72]]);
    D.poly(g, [[-0.18 - dir * 0.1, h * 0.72], [0.18 - dir * 0.1, h * 0.72], [dir * 0.24, h * 0.94], [-0.14 + dir * 0.14, h * 0.96]]);
    if (!dead) {
      // Cloud-pad pine foliage clusters
      D.ell(g, dir * w * 0.36, h * 0.65, w * 0.25, h * 0.13);
      D.ell(g, -dir * w * 0.32, h * 0.84, w * 0.23, h * 0.12);
      D.ell(g, dir * 0.12, h * 0.92, w * 0.27, h * 0.13);
    } else {
      // Sculpted bonsai-like dead pine gnarled branch tips + craggy root mound
      D.ell(g, 0, h * 0.06, 0.62, 0.24);
      D.ell(g, dir * w * 0.40, h * 0.60, 0.30, 0.16, dir * 0.2);
      D.ell(g, -dir * w * 0.36, h * 0.80, 0.28, 0.15, -dir * 0.2);
      D.ell(g, dir * 0.16, h * 0.93, 0.32, 0.16);
      // Secondary curled upper bough
      D.poly(g, [[dir * w * 0.26, h * 0.58], [dir * w * 0.38, h * 0.62], [dir * w * 0.32, h * 0.84], [dir * w * 0.20, h * 0.80]]);
    }
  }, { w: w + 1.0, h: h + 0.5, name: dead ? 'deadPine' : 'chinesePine' });
}

/** Auspicious Chinese scroll cloud (祥云) on optional subtle stalk or flat base. */
export function cloudPts(w = 3.8, h = 1.6) {
  const D = P2.draw2;
  return P2.fromDrawing((g) => {
    D.rect(g, -w * 0.36, 0, w * 0.72, h * 0.42, h * 0.2);
    D.ell(g, -w * 0.28, h * 0.36, w * 0.2, h * 0.3);
    D.ell(g, 0, h * 0.56, w * 0.26, h * 0.4);
    D.ell(g, w * 0.28, h * 0.38, w * 0.21, h * 0.32);
    D.ell(g, -w * 0.12, h * 0.48, w * 0.18, h * 0.34);
    D.ell(g, w * 0.14, h * 0.46, w * 0.18, h * 0.32);
  }, { w: w + 0.3, h: h + 0.2, name: 'cloud' });
}

/** Giant Double-Bulb Crimson-Gold Gourd (紫金红葫芦) outline (base on y = 0). */
export function gourdPts(w = 3.2, h = 5.4) {
  const D = P2.draw2;
  return P2.fromDrawing((g) => {
    // Lower bulb
    D.ell(g, 0, h * 0.30, w * 0.46, h * 0.30);
    // Waist
    D.rect(g, -w * 0.22, h * 0.46, w * 0.44, h * 0.2, 0.1);
    // Upper bulb
    D.ell(g, 0, h * 0.70, w * 0.34, h * 0.22);
    // Neck & lip
    D.rect(g, -w * 0.14, h * 0.84, w * 0.28, h * 0.14, 0.06);
    D.rect(g, -w * 0.20, h * 0.92, w * 0.40, h * 0.08, 0.04);
    // Flat stand base / cloud pedestal at bottom
    D.rect(g, -w * 0.32, 0, w * 0.64, h * 0.08, 0.03);
  }, { w: w + 0.3, h: h + 0.2, name: 'gourd' });
}

/** Iconic Giant Banana-Leaf Palm Fan (芭蕉扇) outline (handle base on y = 0). */
export function palmFanPts(w = 5.4, h = 6.8) {
  const D = P2.draw2;
  return P2.fromDrawing((g) => {
    // Sturdy handle
    D.rect(g, -0.26, 0, 0.52, h * 0.34, 0.1);
    // Broad scalloped banana-leaf blade
    D.ell(g, 0, h * 0.56, w * 0.46, h * 0.38);
    D.ell(g, -w * 0.24, h * 0.62, w * 0.26, h * 0.24, 0.35);
    D.ell(g, w * 0.24, h * 0.62, w * 0.26, h * 0.24, -0.35);
    D.ell(g, 0, h * 0.80, w * 0.28, h * 0.19);
  }, { w: w + 0.5, h: h + 0.3, name: 'palmFan' });
}

/** Rounded layered flame tongues (base on y = 0, chunky teardrop silhouettes). */
export function flameWavePts(w = 5.0, h = 4.0, tongues = 5, seed = 1) {
  const r = P2.rng(seed);
  const D = P2.draw2;
  return P2.fromDrawing((g) => {
    D.rect(g, -w * 0.46, 0, w * 0.92, h * 0.26, 0.18);
    for (let i = 0; i < tongues; i++) {
      const u = (i + 0.5) / tongues - 0.5;
      const cx = u * w * 0.82;
      const th = h * (0.58 + 0.40 * (1 - Math.abs(u) * 1.4) + (r() - 0.5) * 0.16);
      const tw = (w / tongues) * (0.52 + r() * 0.16);
      const bend = (r() - 0.5) * 0.35;
      D.poly(g, [
        [cx - tw, h * 0.12],
        [cx + tw, h * 0.12],
        [cx + tw * 0.55 + bend, th * 0.62],
        [cx + bend * 1.3, th],
        [cx - tw * 0.55 + bend * 0.6, th * 0.62],
      ]);
      D.ell(g, cx + bend * 0.9, th * 0.82, tw * 0.36, th * 0.18, bend * 0.5);
    }
  }, { w: w + 0.6, h: h + 0.3, name: 'flameWave' });
}

/** Scalloped wave strip (base on y = 0). */
export function waveStripPts(w = 5.4, h = 1.6, crests = 5) {
  const pts = [[-w / 2, 0], [w / 2, 0]];
  const step = w / crests;
  for (let i = crests - 1; i >= 0; i--) {
    const x1 = -w / 2 + (i + 1) * step;
    const x0 = -w / 2 + i * step;
    pts.push([x1, h * 0.45], [(x0 + x1) / 2 + step * 0.14, h], [(x0 + x1) / 2 - step * 0.1, h * 0.84], [x0, h * 0.45]);
  }
  return snapBase(pts);
}

/** Cave arch card with elevated open passage (so 4-member party passes freely underneath). */
export function caveArchPts(w = 9.6, h = 6.6, openW = 5.8, openH = 4.6) {
  const hw = w / 2, ohw = openW / 2, r = Math.min(ohw, openH * 0.5), sy = Math.max(0.4, openH - r);
  const pts = [
    [-hw, 0], [-ohw, 0], [-ohw, sy],
    ...arcPts(0, sy, ohw, r, PI, 0, 14),
    [ohw, 0], [hw, 0],
    [hw * 0.96, h * 0.42], [hw * 0.82, h * 0.78], [hw * 0.44, h * 0.95],
    [0, h], [-hw * 0.46, h * 0.94], [-hw * 0.84, h * 0.76], [-hw * 0.96, h * 0.40],
  ];
  return snapBase(pts);
}

/** Exotic Tianzhu onion-dome pavilion silhouette (base on y = 0). */
export function tianzhuDomePts(w = 4.6, h = 6.4) {
  const hw = w / 2;
  const pts = [
    [-hw, 0], [hw, 0], [hw, h * 0.48], [hw * 1.06, h * 0.52], [hw * 0.88, h * 0.56],
    // onion dome right side
    [hw * 0.92, h * 0.68], [hw * 0.72, h * 0.80], [hw * 0.34, h * 0.90], [hw * 0.10, h * 0.94], [0, h],
    [-hw * 0.10, h * 0.94], [-hw * 0.34, h * 0.90], [-hw * 0.72, h * 0.80], [-hw * 0.92, h * 0.68],
    [-hw * 0.88, h * 0.56], [-hw * 1.06, h * 0.52], [-hw, h * 0.48],
  ];
  return snapBase(pts);
}

/** Sacred lotus petal pedestal / cluster silhouette (base on y = 0). */
export function lotusClusterPts(w = 4.2, h = 2.0) {
  const D = P2.draw2;
  return P2.fromDrawing((g) => {
    D.rect(g, -w * 0.36, 0, w * 0.72, h * 0.34, 0.12);
    for (const [ox, ang, s] of [[-0.28, 0.42, 0.78], [-0.15, 0.20, 0.92], [0, 0, 1.0], [0.15, -0.20, 0.92], [0.28, -0.42, 0.78]]) {
      D.ell(g, ox * w, h * 0.44 * s, w * 0.14 * s, h * 0.44 * s, ang);
    }
  }, { w: w + 1.0, h: h + 0.45, name: 'lotus' });
}

// =================================================================================================================
// LAYERED COLLAGE PAINTERS (Law 4: 3-5 inks, 3+ value steps, P.layer lip+shadow, P.felt(), contrasting accents)
// =================================================================================================================

/** Layered Chinese temple / palace facade painter (wood columns, plaster, frieze, glowing lattice windows, roof tiles). */
export function paintTempleFacade({
  wall = C.tileCream,
  pillar = C.vermilion,
  roof = C.pine,
  trim = C.gold,
  glow = true,
  wallRatio = 0.66,
  plaque = true,
} = {}) {
  return (P) => {
    const { box, U } = P;
    const wY = box.y0 + box.h * wallRatio;
    P.gradient(P2.shade(wall, 0.08), P2.shade(wall, -0.10), 0.5);
    P.felt(0.75);
    // Stone plinth at base
    P.layer((g) => g.fillRect(box.x0 - 0.5, box.y0 - 0.2, box.w + 1, box.h * 0.12), C.stone, { lip: 0.7, depth: 0.7 });
    P.marks('brick', { color: P2.shade(C.stone, -0.35), alpha: 0.45, size: 0.055, region: { ...box, y1: box.y0 + box.h * 0.12 } });
    // Red/vermilion lacquer pillars
    const nCols = box.w > 5 ? 4 : 2;
    P.layer((g) => {
      for (let i = 0; i < nCols; i++) {
        const u = nCols === 2 ? (i === 0 ? 0.12 : 0.88) : [0.09, 0.27, 0.73, 0.91][i];
        const cx = box.x0 + box.w * u, pw = Math.max(0.24, box.w * 0.065);
        g.fillRect(cx - pw / 2, box.y0 + box.h * 0.10, pw, wY - box.y0 - box.h * 0.10);
      }
      // Horizontal beam lintel
      g.fillRect(box.x0 - 0.5, wY - box.h * 0.10, box.w + 1, box.h * 0.11);
    }, pillar, { lip: 0.75, depth: 0.85 });
    // Decorative golden bracket frieze under eaves
    P.layer((g) => {
      g.fillRect(box.x0 - 0.5, wY - box.h * 0.055, box.w + 1, box.h * 0.045);
      if (plaque) {
        const pw = box.w * 0.26, ph = box.h * 0.095;
        g.fillRect((box.x0 + box.x1) / 2 - pw / 2, wY - ph * 1.15, pw, ph);
      }
    }, trim, { lip: 0.7, depth: 0.75 });
    if (plaque) {
      P.draw((g) => {
        const pw = box.w * 0.21, ph = box.h * 0.062;
        g.fillStyle = C.lacquer;
        g.fillRect((box.x0 + box.x1) / 2 - pw / 2, wY - ph * 1.5, pw, ph);
        // Stylised gold calligraphy strokes
        g.fillStyle = C.goldLight;
        for (let k = -1; k <= 1; k++) {
          g.fillRect((box.x0 + box.x1) / 2 + k * pw * 0.26 - pw * 0.07, wY - ph * 1.32, pw * 0.14, ph * 0.26);
        }
      });
    }
    // Glowing Chinese lattice windows on flanking bays
    if (glow) {
      const winPositions = box.w > 5 ? [0.18, 0.82] : [0.34, 0.66];
      const ww = box.w * (box.w > 5 ? 0.11 : 0.18), wh = box.h * 0.20;
      const wy = box.y0 + box.h * 0.26;
      P.layer((g) => {
        for (const u of winPositions) {
          const cx = box.x0 + box.w * u;
          g.fillRect(cx - ww / 2 - 0.08, wy - 0.08, ww + 0.16, wh + 0.16);
        }
      }, C.woodDark, { lip: 0.6, depth: 0.7 });
      P.draw((g) => {
        for (const u of winPositions) {
          const cx = box.x0 + box.w * u;
          g.fillStyle = C.glow;
          g.fillRect(cx - ww / 2, wy, ww, wh);
          g.strokeStyle = C.woodDark; g.lineWidth = Math.max(0.035, U * 0.015);
          g.strokeRect(cx - ww / 2, wy, ww, wh);
          g.beginPath();
          g.moveTo(cx, wy); g.lineTo(cx, wy + wh);
          g.moveTo(cx - ww / 2, wy + wh / 2); g.lineTo(cx + ww / 2, wy + wh / 2);
          g.stroke();
        }
      });
      P.glow((g) => {
        g.fillStyle = '#ffffff';
        for (const u of winPositions) {
          const cx = box.x0 + box.w * u;
          g.fillRect(cx - ww / 2 + 0.04, wy + 0.04, ww - 0.08, wh - 0.08);
        }
      });
    }
    // Scalloped ceramic tile roof band above wallRatio
    P.layer((g) => {
      g.fillRect(box.x0 - 0.6, wY, box.w + 1.2, box.y1 - wY + 0.5);
    }, roof, { rim: 0.9, lip: 0.8, depth: 0.95 });
    P2.scallopTiles(P, { x0: box.x0 - 0.2, x1: box.x1 + 0.2, y0: wY, y1: box.y1 }, { color: roof, rows: 4 });
    // Golden ridge crest
    P.layer((g) => g.fillRect(box.x0 + box.w * 0.25, box.y1 - box.h * 0.06, box.w * 0.5, box.h * 0.07), trim, { lip: 0.7, depth: 0.7 });
    P.innerShade(C.ink, { alpha: 0.28, blurPx: 10 });
  };
}

/** Layered pagoda / tower multi-tier painter (alternating upturned roofs & glowing shrines). */
export function paintPagoda({
  wall = C.tileCream,
  roof = C.gold,
  pillar = C.vermilion,
  tiers = 3,
} = {}) {
  return (P) => {
    const { box, U } = P;
    P.gradient(P2.shade(wall, 0.09), P2.shade(wall, -0.10), 0.5);
    P.felt(0.75);
    const tierH = (box.h * 0.84) / tiers;
    for (let i = 0; i < tiers; i++) {
      const y0 = box.y0 + i * tierH;
      const yRoof = y0 + tierH * 0.54;
      const s = 1 - i * 0.20;
      const cx = (box.x0 + box.x1) / 2;
      // Red columns & glowing central niche per tier
      const nw = box.w * 0.16 * s, nh = tierH * 0.34;
      P.layer((g) => {
        g.fillRect(cx - box.w * 0.36 * s, y0, box.w * 0.09 * s, tierH * 0.56);
        g.fillRect(cx + box.w * 0.27 * s, y0, box.w * 0.09 * s, tierH * 0.56);
        g.fillRect(cx - nw / 2 - 0.06, y0 + tierH * 0.1, nw + 0.12, nh + 0.1);
      }, pillar, { lip: 0.7, depth: 0.75 });
      P.draw((g) => {
        g.fillStyle = C.glow;
        g.fillRect(cx - nw / 2, y0 + tierH * 0.12, nw, nh);
        g.strokeStyle = C.ink; g.lineWidth = U * 0.012;
        g.strokeRect(cx - nw / 2, y0 + tierH * 0.12, nw, nh);
      });
      P.glow((g) => {
        g.fillStyle = '#ffffff';
        g.fillRect(cx - nw / 2 + 0.03, y0 + tierH * 0.14, nw - 0.06, nh - 0.04);
      });
      // Upturned tile eave band
      P.layer((g) => {
        g.fillRect(box.x0 - 0.5, yRoof, box.w + 1, tierH * 0.48);
      }, roof, { rim: 0.9, lip: 0.8, depth: 0.9 });
      P2.scallopTiles(P, { x0: box.x0, x1: box.x1, y0: yRoof, y1: y0 + tierH }, { color: roof, rows: 3 });
    }
    // Gilded stupa finial
    P.layer((g) => g.fillRect(box.x0, box.y0 + box.h * 0.84, box.w, box.h * 0.18), C.goldLight, { lip: 0.8, depth: 0.85 });
    P.innerShade(C.ink, { alpha: 0.28, blurPx: 10 });
  };
}

/** Layered sacred tree painter (trunk + spreading limbs + countable bold leaves + optional glowing fruits/blossoms). */
export function paintSacredTree({
  leaf = C.pine,
  accents = [C.sage, C.goldLight],
  trunk = C.woodDark,
  fruits = null, // { color, count, babyShape }
  trunkTop = 0.28,
} = {}) {
  return (P) => {
    const { box, r, pts } = P;
    const cx = (box.x0 + box.x1) / 2;
    const cy0 = box.y0 + box.h * trunkTop;
    const rx = box.w / 2, ry = (box.y1 - cy0) / 2, cy = cy0 + ry;
    const st = P2.spanAt(pts, box.y0 + box.h * 0.03);
    const T = Math.min(st ? (st[1] - st[0]) * 1.05 : box.w * 0.16, box.w * 0.18);
    P.gradient(P2.shade(leaf, 0.12), P2.shade(leaf, -0.14), 0.55);
    P.felt(0.9);
    const tips = [], sx = cx + (r() - 0.5) * T * 0.25, sy = cy0 + ry * 0.28;
    // Trunk + 6 spreading boughs
    P.layer((g) => {
      P2.fillLimb(g, cx, box.y0 - 0.1, cx, (box.y0 + sy) / 2, sx, sy, T, T * 0.52);
      for (let i = 0; i < 6; i++) {
        const u = i / 5 - 0.5, a = u * 2.15 + (r() - 0.5) * 0.2;
        const len = 0.72 + r() * 0.14;
        const ex = sx + Math.sin(a) * rx * len, ey = sy + Math.cos(a) * (cy + ry * 0.65 - sy) * len;
        const mx = sx + (ex - sx) * 0.32, my = sy + (ey - sy) * 0.72;
        P2.fillLimb(g, sx, sy, mx, my, ex, ey, T * 0.36, T * 0.10);
        const ea = Math.atan2(ey - my, ex - mx);
        tips.push([ex, ey, ea]);
        for (const f of [0.48, 0.72]) {
          const [bx, by] = P2.limbPoint(sx, sy, mx, my, ex, ey, f);
          const ta = ea + (f < 0.6 ? 1 : -1) * (u >= 0 ? 1 : -1) * 0.8;
          const tl = Math.min(rx, ry) * 0.27;
          const kx = bx + Math.cos(ta) * tl, ky = by + Math.sin(ta) * tl;
          P2.fillLimb(g, bx, by, (bx + kx) / 2, (by + ky) / 2, kx, ky, T * 0.15, T * 0.06);
          tips.push([kx, ky, ta]);
        }
      }
    }, trunk, { lip: 0.8 });
    // Countable bold almond leaves
    const Lb = box.w * 0.145, placed = [];
    for (const [x, y, a] of tips) placed.push({ x, y, a: a + (r() - 0.5) * 0.35, L: Lb * (0.9 + r() * 0.22) });
    for (let g0 = 0; placed.length < 22 && g0 < 500; g0++) {
      const ang = r() * PI * 2, rr = Math.sqrt(r()) * 0.85;
      const x = cx + Math.cos(ang) * rx * rr, y = cy + Math.sin(ang) * ry * rr;
      if (Math.abs(x - cx) < T * 0.75 && y < sy + ry * 0.15) continue;
      if (placed.some((q) => Math.hypot(q.x - x, q.y - y) < Lb * 0.88)) continue;
      const a = Math.atan2(y - sy, x - sx) + (r() - 0.5) * 1.1;
      placed.push({ x: x - Math.cos(a) * Lb * 0.45, y: y - Math.sin(a) * Lb * 0.45, a, L: Lb * (0.86 + r() * 0.25) });
    }
    const tones = [accents[0], accents[1], P2.shade(leaf, -0.26)];
    P.layer((g) => {
      placed.forEach((q, i) => {
        g.fillStyle = tones[i % 10 < 5 ? 0 : i % 10 < 8 ? 1 : 2];
        P2.fillLeaf(g, q.x, q.y, q.L, q.a);
      });
    }, accents[0], { lip: 0.7, depth: 0.82 });
    // Special fruits (e.g. Wuzhuang baby-shaped Ginseng Fruits!)
    if (fruits) {
      const ptsF = [];
      for (let i = 0; i < (fruits.count || 7); i++) {
        const ang = (i / (fruits.count || 7)) * PI * 2 + 0.4;
        const rr = 0.36 + (i % 2) * 0.28;
        ptsF.push([cx + Math.cos(ang) * rx * rr, cy + Math.sin(ang) * ry * rr * 0.82]);
      }
      P.layer((g) => {
        for (const [fx, fy] of ptsF) {
          const fr = box.w * 0.052;
          if (fruits.babyShape) {
            // Iconic little baby-shaped ginseng fruit (head + plump body + tiny limbs)
            g.beginPath(); g.arc(fx, fy + fr * 0.75, fr * 0.62, 0, PI * 2); g.fill();
            g.beginPath(); g.ellipse(fx, fy - fr * 0.22, fr * 0.58, fr * 0.72, 0, 0, PI * 2); g.fill();
            g.beginPath(); g.ellipse(fx - fr * 0.55, fy + fr * 0.05, fr * 0.28, fr * 0.16, -0.4, 0, PI * 2); g.fill();
            g.beginPath(); g.ellipse(fx + fr * 0.55, fy + fr * 0.05, fr * 0.28, fr * 0.16, 0.4, 0, PI * 2); g.fill();
          } else {
            g.beginPath(); g.arc(fx, fy, fr, 0, PI * 2); g.fill();
          }
        }
      }, fruits.color || C.goldLight, { lip: 0.85, depth: 0.75 });
      if (fruits.babyShape) {
        P.draw((g) => {
          for (const [fx, fy] of ptsF) {
            const fr = box.w * 0.052;
            g.fillStyle = C.peach;
            g.beginPath(); g.arc(fx - fr * 0.22, fy + fr * 0.68, fr * 0.13, 0, PI * 2); g.fill();
            g.beginPath(); g.arc(fx + fr * 0.22, fy + fr * 0.68, fr * 0.13, 0, PI * 2); g.fill();
            g.fillStyle = C.ink;
            g.beginPath(); g.arc(fx - fr * 0.18, fy + fr * 0.82, fr * 0.09, 0, PI * 2); g.fill();
            g.beginPath(); g.arc(fx + fr * 0.18, fy + fr * 0.82, fr * 0.09, 0, PI * 2); g.fill();
          }
        });
      }
    }
    P.innerShade(P2.shade(leaf, -0.6), { alpha: 0.28, blurPx: 10 });
  };
}

/** Layered faceted Chinese crag / mountain rock painter. */
export function paintCrag({ stone = C.rockWarm, dark = C.rockDeep, accent = C.cream, mist = false } = {}) {
  return (P) => {
    const { box, r } = P;
    P.gradient(P2.shade(stone, 0.16), P2.shade(stone, -0.12), 0.55);
    P.felt(0.95);
    // Crisp folded shadow facet on right side
    P.layer((g) => {
      g.beginPath();
      g.moveTo(box.x0 + box.w * 0.48, box.y1 + 0.2);
      g.lineTo(box.x0 + box.w * 0.64, box.y0 + box.h * 0.56);
      g.lineTo(box.x0 + box.w * 0.52, box.y0 - 0.1);
      g.lineTo(box.x1 + 0.2, box.y0 - 0.1);
      g.lineTo(box.x1 + 0.2, box.y1 + 0.2);
      g.closePath(); g.fill();
    }, dark, { lip: 0.7, depth: 0.85 });
    // Stepped warm sandstone ridge strata / highlight ledge
    P.layer((g) => {
      g.beginPath();
      g.moveTo(box.x0 - 0.1, box.y0 + box.h * 0.62);
      g.lineTo(box.x0 + box.w * 0.36, box.y0 + box.h * 0.74);
      g.lineTo(box.x0 + box.w * 0.50, box.y0 + box.h * 0.62);
      g.lineTo(box.x0 + box.w * 0.44, box.y0 + box.h * 0.52);
      g.lineTo(box.x0 - 0.1, box.y0 + box.h * 0.48);
      g.closePath(); g.fill();
    }, P2.mix(stone, accent, 0.38), { lip: 0.8, depth: 0.75 });
    P.marks('tick', { color: P2.shade(dark, -0.25), alpha: 0.35, size: 0.05, angle: 0.85 });
    if (mist) {
      P.layer((g) => {
        g.beginPath();
        g.ellipse(box.x0 + box.w * 0.3, box.y0 + box.h * 0.15, box.w * 0.38, box.h * 0.12, 0, 0, PI * 2);
        g.ellipse(box.x0 + box.w * 0.68, box.y0 + box.h * 0.12, box.w * 0.32, box.h * 0.10, 0, 0, PI * 2);
        g.fill();
      }, C.cream, { lip: 0.5, depth: 0.6, shadow: 0.4 });
    }
    P.innerShade(C.ink, { alpha: 0.3, blurPx: 9 });
  };
}

/** Layered wooden / pine bark painter (twisted pines, dead trees, pillars). */
export function paintGnarledPine({ bark = C.woodDark, foliage = C.pine, dead = false } = {}) {
  return (P) => {
    const { box } = P;
    P.gradient(P2.shade(bark, 0.16), P2.shade(bark, -0.14), 0.5);
    P.felt(0.95);
    P.marks('hatch', { color: P2.shade(bark, -0.35), alpha: 0.45, size: 0.055, angle: 1.35 });
    if (!dead) {
      P.layer((g) => {
        g.fillRect(box.x0 - 0.3, box.y0 + box.h * 0.52, box.w + 0.6, box.h * 0.50);
      }, foliage, { lip: 0.8, depth: 0.85, rim: 0.6 });
      P.marks('leaf', { color: C.sage, alpha: 0.85, size: 0.09, region: { ...box, y0: box.y0 + box.h * 0.54 } });
      P.marks('dot', { color: C.goldLight, alpha: 0.65, size: 0.035, density: 0.4, region: { ...box, y0: box.y0 + box.h * 0.58 } });
    } else {
      // Pale weathered wood ridges on dead pine
      P.layer((g) => {
        g.fillRect(box.x0 + box.w * 0.2, box.y0 + box.h * 0.25, box.w * 0.22, box.h * 0.58);
      }, P2.mix(bark, C.cream, 0.32), { lip: 0.65, depth: 0.65 });
    }
    P.innerShade(C.ink, { alpha: 0.32, blurPx: 8 });
  };
}

/** Auspicious cloud painter (layered cream & warm gold ruyi swirls). */
export function paintCloud({ base = C.cream, accent = C.goldLight } = {}) {
  return (P) => {
    const { box, U } = P;
    P.gradient(P2.shade(base, 0.05), P2.shade(base, -0.10), 0.5);
    P.felt(0.6);
    P.layer((g) => {
      g.beginPath();
      g.ellipse((box.x0 + box.x1) / 2, box.y0 + box.h * 0.48, box.w * 0.36, box.h * 0.26, 0, 0, PI * 2);
      g.fill();
    }, P2.mix(base, accent, 0.35), { lip: 0.6, depth: 0.65 });
    P.draw((g) => {
      g.strokeStyle = P2.rgba(C.goldDeep, 0.48);
      g.lineWidth = Math.max(0.04, U * 0.03);
      g.lineCap = 'round';
      for (const sx of [-0.24, 0.24]) {
        const cx = (box.x0 + box.x1) / 2 + sx * box.w, cy = box.y0 + box.h * 0.42;
        g.beginPath(); g.arc(cx, cy, U * 0.18, 0.4, PI * 1.65); g.stroke();
      }
    });
    P.innerShade(C.ochreDark, { alpha: 0.2, blurPx: 8 });
  };
}

/** Layered water / river wave strip painter. */
export function paintWave({ base = C.water, deep = C.waterDeep, foam = C.cream } = {}) {
  return (P) => {
    const { box, U } = P;
    P.gradient(P2.shade(base, 0.08), deep, 0.0);
    P.felt(0.75);
    P.layer((g) => {
      g.fillRect(box.x0 - 0.2, box.y0 + box.h * 0.62, box.w + 0.4, box.h * 0.42);
    }, foam, { lip: 0.6, depth: 0.65, shadow: 0.4 });
    P.marks('wave', { color: P2.rgba(foam, 0.72), alpha: 0.75, size: 0.14, region: { ...box, y1: box.y0 + box.h * 0.65 } });
    P.innerShade(deep, { alpha: 0.28, blurPx: 7 });
  };
}

/** Layered warm-paper flame wave painter (vermilion / amber / gold inner tongues — matte dyed paper, never blown white). */
export function paintFlame({ outer = C.flameA, mid = C.flameB, core = C.flameC } = {}) {
  return (P) => {
    const { box } = P;
    P.gradient(mid, outer, 0.15);
    P.felt(0.8);
    // Scalloped warm amber inner flame waves
    P.layer((g) => {
      for (let i = -2; i <= 2; i++) {
        const cx = (box.x0 + box.x1) / 2 + i * box.w * 0.16;
        g.beginPath(); g.ellipse(cx, box.y0 + box.h * (0.34 - Math.abs(i) * 0.03), box.w * 0.12, box.h * 0.28, i * 0.08, 0, PI * 2); g.fill();
      }
    }, mid, { lip: 0.75, depth: 0.8 });
    // Soft warm-gold inner licks (no clipped white bulb!)
    P.layer((g) => {
      for (let i = -1; i <= 1; i++) {
        const cx = (box.x0 + box.x1) / 2 + i * box.w * 0.18;
        g.beginPath(); g.ellipse(cx, box.y0 + box.h * 0.22, box.w * 0.09, box.h * 0.18, 0, 0, PI * 2); g.fill();
      }
    }, core, { lip: 0.65, depth: 0.7 });
    P.innerShade(C.lacquer, { alpha: 0.30, blurPx: 8 });
  };
}

/** Palace lantern painter (warm glowing golden paper ribs + lacquer caps). */
export function paintLantern({ body = C.vermilion, core = C.glow, cap = C.gold } = {}) {
  return (P) => {
    const { box, U } = P;
    const cx = (box.x0 + box.x1) / 2;
    P.gradient(P2.shade(body, 0.15), P2.shade(body, -0.12), 0.4);
    P.felt(0.65);
    P.layer((g) => {
      g.beginPath();
      g.ellipse(cx, box.y0 + box.h * 0.62, box.w * 0.32, box.h * 0.24, 0, 0, PI * 2);
      g.fill();
    }, core, { lip: 0.6, depth: 0.7 });
    P.draw((g) => {
      g.strokeStyle = C.lacquer; g.lineWidth = Math.max(0.03, U * 0.025);
      for (const s of [-0.18, 0, 0.18]) {
        g.beginPath(); g.ellipse(cx + s * box.w * 0.35, box.y0 + box.h * 0.62, Math.abs(s) * box.w + 0.02, box.h * 0.24, 0, 0, PI * 2); g.stroke();
      }
      g.fillStyle = cap;
      g.fillRect(cx - box.w * 0.24, box.y0 + box.h * 0.84, box.w * 0.48, box.h * 0.07);
      g.fillRect(cx - box.w * 0.22, box.y0 + box.h * 0.35, box.w * 0.44, box.h * 0.06);
    });
    P.glow((g) => {
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.ellipse(cx, box.y0 + box.h * 0.62, box.w * 0.28, box.h * 0.20, 0, 0, PI * 2);
      g.fill();
    });
    P.innerShade(C.ink, { alpha: 0.24, blurPx: 5 });
  };
}

/** Daoist / Imperial tall paper banner painter. */
export function paintBanner({ cloth = C.gold, border = C.vermilion, emblem = C.ink } = {}) {
  return (P) => {
    const { box, U } = P;
    const cx = (box.x0 + box.x1) / 2;
    P.gradient(P2.shade(cloth, 0.1), P2.shade(cloth, -0.1), 0.4);
    P.felt(0.75);
    P.layer((g) => {
      g.fillRect(box.x0 + box.w * 0.12, box.y0 + box.h * 0.24, box.w * 0.76, box.h * 0.68);
    }, border, { lip: 0.65, depth: 0.7 });
    P.layer((g) => {
      g.fillRect(box.x0 + box.w * 0.22, box.y0 + box.h * 0.32, box.w * 0.56, box.h * 0.52);
    }, cloth, { lip: 0.6, depth: 0.65 });
    P.draw((g) => {
      // Bagua / cloud roundel emblem
      g.fillStyle = emblem;
      g.beginPath(); g.arc(cx, box.y0 + box.h * 0.58, box.w * 0.18, 0, PI * 2); g.fill();
      g.fillStyle = cloth;
      g.beginPath(); g.arc(cx, box.y0 + box.h * 0.58, box.w * 0.11, 0, PI * 2); g.fill();
      g.fillStyle = border;
      g.beginPath(); g.arc(cx, box.y0 + box.h * 0.58, box.w * 0.05, 0, PI * 2); g.fill();
    });
    P.innerShade(C.ink, { alpha: 0.25, blurPx: 6 });
  };
}

/** Ground-print helper: warm paper road strip with pale highlight center + subtle stone grit dots. */
export function drawTileRoad(g, pts, { width = 5.4, ppu, X, Z, rnd, color = C.road, edgeColor = C.roadEdge, stones = true } = {}) {
  const strokePath = (w, col) => {
    g.strokeStyle = col; g.lineWidth = w * ppu; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath();
    pts.forEach(([x, z], i) => (i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z))));
    g.stroke();
  };
  strokePath(width + 0.65, P2.rgba(edgeColor, 0.55));
  strokePath(width, color);
  strokePath(width * 0.52, P2.rgba(C.roadLight, 0.5));
  if (stones) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, z0] = pts[i], [x1, z1] = pts[i + 1];
      const segL = Math.hypot(x1 - x0, z1 - z0);
      const nx = -(z1 - z0) / (segL || 1), nz = (x1 - x0) / (segL || 1);
      const count = Math.round(segL * 3.5);
      for (let k = 0; k < count; k++) {
        const t = rnd(), off = (rnd() - 0.5) * (width * 0.85);
        const px = x0 + (x1 - x0) * t + nx * off;
        const pz = z0 + (z1 - z0) * t + nz * off;
        const rad = (0.07 + rnd() * 0.10) * ppu;
        g.fillStyle = rnd() < 0.55 ? P2.rgba(edgeColor, 0.42) : P2.rgba(C.cream, 0.55);
        g.beginPath(); g.ellipse(X(px), Z(pz), rad * 1.4, rad, rnd() * PI, 0, PI * 2); g.fill();
      }
    }
  }
}
