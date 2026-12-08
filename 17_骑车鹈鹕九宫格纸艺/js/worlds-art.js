// js/worlds-art.js
// Bespoke die-cut cardstock silhouettes & multi-layer collage painters for all 9 miniature worlds:
// 0 Compass, 1 Sakura, 2 Firefly Woods, 3 Windmill Desert, 4 Aurora Crystal,
// 5 Sky Lanterns, 6 Coral Reef, 7 Bamboo Hot-Air Balloons, 8 Starlight Gears.
// Every piece uses chunky convex silhouettes, 3-5 muted artisanal cardstock inks,
// P.layer() lit-lip + soft-shadow collage depth, P.felt() quiet fibre, and P.glow() where lit.
import * as P2 from 'papercraft/lib/paperkit-2d.js';

const D = P2.draw2;
const { shape, shade, mix, rgba, roughen, fillLeaf, fillLimb, limbPoint, scallopTiles, fromDrawing, drawnPiece, rng } = P2;

// Unified warm-paper artisanal ink palette across all 9 worlds (zero neon, zero pure white/black)
export const W_PAL = {
  ink: '#332011',
  cream: '#f4ead6',
  parchment: '#e7dac0',
  road: '#f2e6cc',
  roadRim: '#c9b38c',
  // 0 Compass
  brass: '#cf9c3e', brassDk: '#9a6d22', navBlue: '#3b546e', compassStone: '#d9ccb2', cypress: '#667a4e',
  // 1 Sakura
  sakuraPink: '#e296a6', sakuraDeep: '#c86c82', sakuraCream: '#f6e8df', toriiRed: '#c04834',
  sakuraSage: '#9aa878', sakuraWood: '#76492d', sakuraTile: '#5a5054',
  // 2 Firefly Woods
  pineDeep: '#48603c', pineMid: '#5f7748', oakBark: '#6d472c', mossFloor: '#8c9665',
  shroomCap: '#c95c38', shroomGlow: '#f6cf6b', fernGreen: '#6d824b',
  // 3 Windmill Desert
  sandLight: '#e3c384', sandMid: '#d4a356', duneDeep: '#ba7a36', adobe: '#e6cfa8',
  terracotta: '#c25e38', oasisTeal: '#4f8e86', cactusGreen: '#69854a', tentRed: '#bf4c34',
  // 4 Aurora Crystal
  quartz: '#dfd7c6', auroraTeal: '#5ea096', auroraMint: '#8bbca8', auroraPlum: '#8e6788',
  auroraGold: '#e5b864', crystalDeep: '#46747a', stoneWarm: '#b8aa92',
  // 5 Sky Lanterns
  lanternRed: '#c8462f', lanternAmber: '#e8a23e', lanternGlow: '#ffd878',
  pagodaRoof: '#8f3c2c', pagodaWall: '#ead9ba', lanternWood: '#7a492c',
  // 6 Coral Reef
  reefSand: '#e2d2b0', lagoonTeal: '#6ba4a2', lagoonDeep: '#497d82',
  coralPink: '#d96e5c', coralGold: '#dba23c', coralPlum: '#946d8e', kelpGreen: '#6d874b', clamLilac: '#a88da0',
  // 7 Bamboo Balloons
  bambooGreen: '#68864c', bambooLight: '#94aa66', bambooNode: '#c9b97e',
  balloonRed: '#c84d38', balloonGold: '#dea03c', balloonTeal: '#4e8a88', balloonCream: '#f3e5c8',
  // 8 Starlight Gears
  starNavy: '#3d4f6b', starBrass: '#d4a242', starCopper: '#b46238', starCream: '#f2e4c2', starGold: '#f5cc66',
};

// Shared helper: smooth rounded arch or rectangle cutout
function archOutline(w, h, archW, archH) {
  const outer = shape.roundedRect(w, h, 0.25);
  const hw = archW / 2, topY = archH - hw;
  const hole = [[-hw, 0.08], [hw, 0.08], [hw, topY]];
  for (let i = 0; i <= 14; i++) {
    const a = (i / 14) * Math.PI;
    hole.push([Math.cos(a) * hw, topY + Math.sin(a) * hw]);
  }
  hole.push([-hw, topY]);
  return { outer, hole };
}

// Helper: chunky stepped foliage/hill mound
export function makeMound(r, w, h, lobes = 7, depth = 0.16) {
  return roughen(shape.mound(r, { w, h, lobes, depth }), r, { amp: 0.015 });
}

// Helper: layered bush / flower / fern mound painter (subject-tinted, zero countryside copy!)
export function paintFoliageMound(baseCol, innerCol, accent1, accent2, { flowers = true, blades = true, glowDots = false } = {}) {
  return (P) => {
    const { box, r, U } = P, cx = (box.x0 + box.x1) / 2;
    P.gradient(shade(baseCol, 0.12), shade(baseCol, -0.14), 0.45);
    P.felt(0.85);
    const inner = shape.mound(r, { w: box.w * 0.72, h: box.h * 0.70, lobes: 5, depth: 0.14 }).map(([x, y]) => [x + cx, y + box.y0]);
    P.layer(inner, innerCol, { rim: 0.75, lip: 0.75, depth: 0.8 });
    if (blades) {
      P.layer((g) => {
        for (let i = 0; i < 6; i++) {
          const u = (i + 0.5) / 6 - 0.5;
          g.fillStyle = i % 2 ? shade(baseCol, -0.22) : accent2;
          fillLeaf(g, cx + u * box.w * 0.68, box.y0 + box.h * 0.05, box.h * (0.36 + r() * 0.18), Math.PI / 2 - u * 1.15, 0.24);
        }
      }, accent2, { lip: 0.6, depth: 0.65 });
    }
    if (flowers) {
      const fls = Array.from({ length: 5 }, (_, i) => [
        cx + ((i + 0.5) / 5 - 0.5) * box.w * 0.66 + (r() - 0.5) * U * 0.12,
        box.y0 + box.h * (0.34 + r() * 0.42),
        U * (0.11 + r() * 0.04),
      ]);
      P.layer((g) => {
        for (const [x, y, rad] of fls) P2.motif.flower(g, x, y, rad, accent1, null);
      }, accent1, { lip: 0.65, depth: 0.65 });
      P.draw((g) => {
        for (const [x, y, rad] of fls) {
          g.fillStyle = accent2; g.beginPath(); g.arc(x, y, rad * 0.34, 0, Math.PI * 2); g.fill();
        }
      });
      if (glowDots) {
        P.glow((gc) => {
          for (const [x, y, rad] of fls) { gc.beginPath(); gc.arc(x, y, rad * 0.55, 0, Math.PI * 2); gc.fill(); }
        });
      }
    }
    P.innerShade(shade(baseCol, -0.6), { alpha: 0.28, blurPx: 9 });
  };
}

// ==========================================================================================================
// WORLD 0: COMPASS PLAZA (罗盘)
// ==========================================================================================================
export const ART_COMPASS = {
  // Monumental Astrolabe / Compass Arch Pillar (tall cross or arch flank)
  archPillar(r, h = 6.8) {
    const w = h * 0.54;
    const [pts, paint] = drawnPiece((g, ink) => {
      // Stepped stone plinth
      g.fillStyle = ink(W_PAL.compassStone);
      D.rect(g, -w * 0.48, 0, w * 0.96, h * 0.14, 0.08);
      D.rect(g, -w * 0.34, h * 0.12, w * 0.68, h * 0.48, 0.06);
      // Navy cartography inset panel
      g.fillStyle = ink(W_PAL.navBlue);
      D.rect(g, -w * 0.24, h * 0.18, w * 0.48, h * 0.36, 0.05);
      // Brass compass rose medallion crest at top
      g.fillStyle = ink(W_PAL.brass);
      D.ell(g, 0, h * 0.74, w * 0.42, w * 0.42);
      // 4 cardinal points poking out chunkily
      D.poly(g, [[0, h * 0.99], [w * 0.12, h * 0.76], [-w * 0.12, h * 0.76]]);
      D.poly(g, [[w * 0.48, h * 0.74], [w * 0.16, h * 0.82], [w * 0.16, h * 0.66]]);
      D.poly(g, [[-w * 0.48, h * 0.74], [-w * 0.16, h * 0.82], [-w * 0.16, h * 0.66]]);
      // Inner cream & navy dial face
      g.fillStyle = ink(W_PAL.cream);
      D.ell(g, 0, h * 0.74, w * 0.28, w * 0.28);
      g.fillStyle = ink(W_PAL.navBlue);
      D.poly(g, [[0, h * 0.90], [w * 0.06, h * 0.74], [0, h * 0.58], [-w * 0.06, h * 0.74]]);
      g.fillStyle = ink('#c24a34');
      D.poly(g, [[0, h * 0.90], [w * 0.05, h * 0.74], [-w * 0.05, h * 0.74]]);
      // Printed gold degree ticks & rivets
      g.fillStyle = ink(W_PAL.brass, 'print');
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        D.ell(g, Math.cos(a) * w * 0.34, h * 0.74 + Math.sin(a) * w * 0.34, 0.05, 0.05);
      }
      g.fillStyle = ink(W_PAL.cream, 'print');
      D.rect(g, -w * 0.16, h * 0.26, w * 0.32, 0.08);
      D.rect(g, -w * 0.12, h * 0.36, w * 0.24, 0.08);
    }, { w: w * 1.15, h: h * 1.05, res: 76, name: 'compassPillar' });
    return [pts, paint];
  },

  // Astrolabe Brass Ring Sculpture (large circular armillary sphere cross!)
  astrolabe(r, h = 7.4) {
    const rad = h * 0.36;
    const [pts, paint] = drawnPiece((g, ink) => {
      g.fillStyle = ink(W_PAL.compassStone);
      D.rect(g, -rad * 0.82, 0, rad * 1.64, h * 0.14, 0.10);
      D.rect(g, -rad * 0.52, h * 0.12, rad * 1.04, h * 0.16, 0.08);
      g.fillStyle = ink(W_PAL.brassDk);
      D.rect(g, -rad * 0.18, h * 0.24, rad * 0.36, h * 0.26);
      // Outer brass meridian ring (chunky filled circle with cream/navy core)
      g.fillStyle = ink(W_PAL.brass);
      D.ell(g, 0, h * 0.62, rad, rad);
      g.fillStyle = ink(W_PAL.navBlue);
      D.ell(g, 0, h * 0.62, rad * 0.74, rad * 0.74);
      g.fillStyle = ink(W_PAL.brass);
      D.rect(g, -rad * 0.78, h * 0.62 - 0.12, rad * 1.56, 0.24);
      D.rect(g, -0.11, h * 0.62 - rad * 0.78, 0.22, rad * 1.56);
      D.ell(g, 0, h * 0.62, rad * 0.32, rad * 0.32);
      g.fillStyle = ink(W_PAL.cream);
      D.ell(g, 0, h * 0.62, rad * 0.16, rad * 0.16);
      // Finial spike
      g.fillStyle = ink(W_PAL.brass);
      D.poly(g, [[-0.18, h * 0.90], [0, h * 1.0], [0.18, h * 0.90]]);
      // Printed star dots & rivets
      g.fillStyle = ink(W_PAL.cream, 'print');
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        D.ell(g, Math.cos(a) * rad * 0.86, h * 0.62 + Math.sin(a) * rad * 0.86, 0.06, 0.06);
      }
    }, { w: rad * 2.25, h: h * 1.05, res: 72, name: 'astrolabe' });
    return [pts, paint];
  },

  // Sculpted Cartographer's Cypress / Topiary Tree (chunky layered oval tree)
  cypress(r, h = 5.6) {
    const w = h * 0.44;
    const pts = roughen(shape.radial(r, { cx: 0, cy: h * 0.58, rx: w * 0.5, ry: h * 0.42, lobes: 7, depth: 0.12, stalk: { w: w * 0.24, base: 0 } }), r);
    const paint = (P) => {
      const { box, r: pr } = P, cx = (box.x0 + box.x1) / 2;
      P.gradient(shade(W_PAL.cypress, 0.12), shade(W_PAL.cypress, -0.15), 0.5); P.felt(0.9);
      P.layer((g) => fillLimb(g, cx, 0, cx, h * 0.25, cx, h * 0.45, w * 0.22, w * 0.10), W_PAL.sakuraWood, { lip: 0.7 });
      P.layer((g) => {
        for (let i = 0; i < 16; i++) {
          const y = h * (0.28 + (i / 16) * 0.64), spread = Math.sin(((y - h * 0.22) / (h * 0.76)) * Math.PI) * w * 0.36;
          const x = cx + (pr() - 0.5) * spread * 1.5;
          g.fillStyle = i % 3 === 0 ? W_PAL.brass : i % 2 === 0 ? shade(W_PAL.cypress, 0.22) : shade(W_PAL.cypress, -0.22);
          fillLeaf(g, x, y, w * 0.32, Math.PI / 2 + (pr() - 0.5) * 1.1, 0.32);
        }
      }, W_PAL.cypress, { lip: 0.7, depth: 0.75 });
      P.innerShade(W_PAL.ink, { alpha: 0.28, blurPx: 9 });
    };
    return [pts, paint];
  },

  // Map-scroll & Brass Lantern Bollard
  lanternPost(r, h = 4.2) {
    const [pts, paint] = drawnPiece((g, ink) => {
      g.fillStyle = ink(W_PAL.compassStone);
      D.rect(g, -0.42, 0, 0.84, 0.48, 0.08);
      g.fillStyle = ink(W_PAL.navBlue);
      D.rect(g, -0.14, 0.42, 0.28, h * 0.62, 0.05);
      g.fillStyle = ink(W_PAL.brass);
      D.rect(g, -0.40, h * 0.68, 0.80, 0.14, 0.04);
      D.rect(g, -0.34, h * 0.72, 0.68, h * 0.19, 0.06);
      D.poly(g, [[-0.46, h * 0.90], [0, h * 1.04], [0.46, h * 0.90]]);
      g.fillStyle = ink('#ffe28a');
      D.rect(g, -0.22, h * 0.75, 0.44, h * 0.13, 0.04);
    }, { w: 1.2, h: h * 1.1, res: 84, name: 'compassLamp' });
    const glowPaint = (P) => {
      paint(P);
      P.glow((gc) => gc.fillRect(-0.22, h * 0.75, 0.44, h * 0.13));
    };
    return [pts, glowPaint];
  },

  // Box-fold Cartographer's Map Kiosk paints
  kioskPaints() {
    return {
      front: (P) => {
        const { box } = P, cx = (box.x0 + box.x1) / 2;
        P.gradient(shade(W_PAL.compassStone, 0.08), shade(W_PAL.compassStone, -0.1), 0.5); P.felt(0.85);
        P.layer((g) => g.fillRect(box.x0 - 0.5, box.y0, box.w + 1, box.h * 0.18), W_PAL.navBlue, { lip: 0.7 });
        // Arched glowing map window
        P.layer((g) => {
          g.beginPath(); g.roundRect(cx - box.w * 0.28, box.h * 0.26, box.w * 0.56, box.h * 0.54, 0.2); g.fill();
        }, W_PAL.brass, { lip: 0.8 });
        P.draw((g) => {
          g.fillStyle = '#ffe59c'; g.fillRect(cx - box.w * 0.21, box.h * 0.32, box.w * 0.42, box.h * 0.42);
          g.strokeStyle = W_PAL.navBlue; g.lineWidth = 0.08;
          g.beginPath(); g.arc(cx, box.h * 0.53, box.w * 0.14, 0, Math.PI * 2); g.stroke();
        });
        P.glow((gc) => gc.fillRect(cx - box.w * 0.20, box.h * 0.33, box.w * 0.40, box.h * 0.40));
        P.innerShade(W_PAL.ink, { alpha: 0.26, blurPx: 8 });
      },
      gable: (P) => {
        const { box } = P;
        P.gradient(shade(W_PAL.compassStone, 0.05), shade(W_PAL.compassStone, -0.12), 0.5); P.felt(0.85);
        P.marks('brick', { color: shade(W_PAL.compassStone, -0.32), alpha: 0.35, size: 0.09 });
        P.layer((g) => g.fillRect(box.x0 - 0.5, box.y0, box.w + 1, box.h * 0.16), W_PAL.navBlue, { lip: 0.6 });
        P.innerShade(W_PAL.ink, { alpha: 0.28, blurPx: 8 });
      },
      roof: (P) => {
        P.gradient(shade(W_PAL.navBlue, 0.1), shade(W_PAL.navBlue, -0.12), 0); P.felt(0.8);
        scallopTiles(P, P.box, { color: W_PAL.navBlue, rows: 4 });
        P.layer((g) => g.fillRect(P.box.x0 - 0.5, P.box.y1 - P.box.h * 0.12, P.box.w + 1, P.box.h * 0.14), W_PAL.brass, { rim: 0.7 });
      },
    };
  },
};

// ==========================================================================================================
// WORLD 1: SAKURA GARDEN (樱花)
// ==========================================================================================================
export const ART_SAKURA = {
  // Giant Lush Full-Cross Blooming Sakura Tree (heights 6.0 - 8.5!)
  tree(r, h = 7.4, variant = 0) {
    const w = h * (0.86 + r() * 0.12);
    const pts = roughen(shape.radial(r, {
      cx: 0, cy: h * 0.63, rx: w * 0.5, ry: h * 0.38, lobes: 8 + (variant % 2), depth: 0.15,
      stalk: { w: w * 0.22, base: 0 },
    }), r);
    const base = variant % 3 === 0 ? W_PAL.sakuraPink : variant % 3 === 1 ? '#eab2bc' : W_PAL.sakuraCream;
    const acc1 = variant % 3 === 2 ? W_PAL.sakuraPink : W_PAL.sakuraDeep;
    const acc2 = variant % 3 === 2 ? W_PAL.sakuraDeep : W_PAL.sakuraCream;
    const paint = (P) => {
      const { box, r: pr } = P, cx = (box.x0 + box.x1) / 2;
      const cy0 = box.y0 + box.h * 0.28, rx = box.w * 0.48, ry = (box.y1 - cy0) * 0.48, cy = cy0 + ry;
      const T = box.w * 0.15;
      P.gradient(shade(base, 0.1), shade(base, -0.1), 0.55); P.felt(0.95);
      // Gnarled warm timber trunk & graceful spreading sakura boughs
      const tips = [];
      P.layer((g) => {
        fillLimb(g, cx, -0.1, cx + (pr() - 0.5) * 0.3, cy0 * 0.7, cx, cy0 + ry * 0.28, T, T * 0.52);
        for (let i = 0; i < 6; i++) {
          const a = (i / 5 - 0.5) * 2.15 + (pr() - 0.5) * 0.2;
          const ex = cx + Math.sin(a) * rx * 0.76, ey = cy0 + ry * 0.25 + Math.cos(a) * ry * 1.15;
          const mx = cx + (ex - cx) * 0.35, my = cy0 + ry * 0.25 + (ey - (cy0 + ry * 0.25)) * 0.68;
          fillLimb(g, cx, cy0 + ry * 0.24, mx, my, ex, ey, T * 0.36, T * 0.11);
          tips.push([ex, ey]);
          const [bx, by] = limbPoint(cx, cy0 + ry * 0.24, mx, my, ex, ey, 0.62);
          tips.push([bx + (i % 2 ? 0.5 : -0.5), by + 0.35]);
        }
      }, W_PAL.sakuraWood, { lip: 0.75 });
      // Dense countable 5-petal sakura blossom clusters!
      const fls = [...tips];
      for (let i = 0; i < 16; i++) {
        const ang = pr() * Math.PI * 2, rr = Math.sqrt(pr()) * 0.85;
        fls.push([cx + Math.cos(ang) * rx * rr, cy + Math.sin(ang) * ry * rr]);
      }
      const rad0 = box.w * 0.11;
      P.layer((g) => {
        fls.forEach(([x, y], i) => {
          g.fillStyle = i % 3 === 0 ? acc1 : i % 3 === 1 ? acc2 : shade(base, 0.15);
          P2.motif.flower(g, x, y, rad0 * (0.78 + pr() * 0.38), null, null);
        });
      }, acc1, { lip: 0.7, depth: 0.8 });
      P.draw((g) => {
        fls.forEach(([x, y]) => {
          g.fillStyle = '#e8b852'; g.beginPath(); g.arc(x, y, rad0 * 0.25, 0, Math.PI * 2); g.fill();
        });
      });
      P.innerShade(shade(W_PAL.sakuraDeep, -0.55), { alpha: 0.25, blurPx: 11 });
    };
    return [pts, paint];
  },

  // Grand Vermilion Torii Gate (cutout center opening, layered curved lintels!)
  torii(r, w = 5.4, h = 5.8) {
    const { outer, hole } = archOutline(w, h, w * 0.56, h * 0.62);
    // Use drawnPiece for silhouette with curved kasagi top, and real cut hole for archway!
    const topPts = [
      [-w * 0.42, 0], [-w * 0.26, 0], [-w * 0.26, h * 0.64], [w * 0.26, h * 0.64],
      [w * 0.26, 0], [w * 0.42, 0], [w * 0.40, h * 0.68], [w * 0.50, h * 0.70],
      [w * 0.50, h * 0.79], [w * 0.40, h * 0.80], [w * 0.56, h * 0.88], [w * 0.56, h * 1.00],
      [0, h * 0.94], [-w * 0.56, h * 1.00], [-w * 0.56, h * 0.88], [-w * 0.40, h * 0.80],
      [-w * 0.50, h * 0.79], [-w * 0.50, h * 0.70], [-w * 0.40, h * 0.68],
    ];
    const paint = (P) => {
      const { box } = P;
      P.gradient(shade(W_PAL.toriiRed, 0.1), shade(W_PAL.toriiRed, -0.14), 0.4); P.felt(0.9);
      // Black-umber base boots & top cap beam
      P.layer((g) => {
        g.fillRect(-w * 0.46, 0, w * 0.24, h * 0.14);
        g.fillRect(w * 0.22, 0, w * 0.24, h * 0.14);
        g.fillRect(-w * 0.58, h * 0.92, w * 1.16, h * 0.12);
      }, '#3f2a22', { lip: 0.7 });
      // Center gold plaque tablet
      P.layer((g) => g.fillRect(-w * 0.11, h * 0.72, w * 0.22, h * 0.19), W_PAL.brass, { rim: 0.8, lip: 0.8 });
      P.draw((g) => {
        g.fillStyle = '#3f2a22'; g.fillRect(-w * 0.06, h * 0.76, w * 0.12, h * 0.11);
        g.fillStyle = W_PAL.sakuraPink;
        for (const sx of [-w * 0.34, w * 0.34]) P2.motif.flower(g, sx, h * 0.68, 0.26, null, W_PAL.cream);
      });
      P.innerShade(W_PAL.ink, { alpha: 0.28, blurPx: 8 });
    };
    return [topPts, paint];
  },

  // Stone Toro Lantern (crossCard)
  stoneLantern(r, h = 3.5) {
    return drawnPiece((g, ink) => {
      g.fillStyle = ink('#b8aa94');
      D.rect(g, -0.58, 0, 1.16, 0.38, 0.07);
      D.rect(g, -0.24, 0.32, 0.48, h * 0.36, 0.06);
      D.rect(g, -0.52, h * 0.45, 1.04, 0.24, 0.06);
      D.rect(g, -0.38, h * 0.50, 0.76, h * 0.24, 0.05);
      g.fillStyle = ink('#ffd87a');
      D.rect(g, -0.22, h * 0.55, 0.44, h * 0.14, 0.04);
      g.fillStyle = ink('#9e907a');
      D.poly(g, [[-0.78, h * 0.72], [0, h * 0.94], [0.78, h * 0.72]]);
      D.ell(g, 0, h * 0.96, 0.16, 0.14);
      g.fillStyle = ink(W_PAL.sakuraPink, 'print');
      D.ell(g, -0.34, h * 0.75, 0.12, 0.08);
      D.ell(g, 0.28, 0.24, 0.10, 0.08);
    }, { w: 1.75, h: h * 1.08, res: 84, name: 'stoneLantern' });
  },

  // Japanese Tea Pavilion boxFold paints
  teaHousePaints() {
    return {
      front: (P) => {
        const { box } = P, cx = (box.x0 + box.x1) / 2;
        P.gradient('#efe2ca', '#dfd0b4', 0.5); P.felt(0.85);
        // Dark timber beams & warm shoji lattice
        P.layer((g) => {
          g.fillRect(box.x0 - 0.5, box.y0, box.w + 1, box.h * 0.14);
          g.fillRect(box.x0, box.y0, box.w * 0.09, box.h);
          g.fillRect(box.x1 - box.w * 0.09, box.y0, box.w * 0.09, box.h);
          g.fillRect(box.x0, box.y1 - box.h * 0.12, box.w, box.h * 0.12);
        }, W_PAL.sakuraWood, { lip: 0.7 });
        // Glowing warm shoji sliding doors
        P.layer((g) => g.fillRect(cx - box.w * 0.34, box.h * 0.16, box.w * 0.68, box.h * 0.66), '#ffe4a2', { lip: 0.5 });
        P.draw((g) => {
          g.strokeStyle = W_PAL.sakuraWood; g.lineWidth = 0.07;
          for (let i = 1; i <= 3; i++) { const x = cx - box.w * 0.34 + box.w * 0.68 * (i / 4); g.beginPath(); g.moveTo(x, box.h * 0.16); g.lineTo(x, box.h * 0.82); g.stroke(); }
          for (let j = 1; j <= 3; j++) { const y = box.h * (0.16 + 0.66 * (j / 4)); g.beginPath(); g.moveTo(cx - box.w * 0.34, y); g.lineTo(cx + box.w * 0.34, y); g.stroke(); }
        });
        P.glow((gc) => gc.fillRect(cx - box.w * 0.32, box.h * 0.18, box.w * 0.64, box.h * 0.62));
      },
      gable: (P) => {
        const { box } = P;
        P.gradient('#efe2ca', '#d9c8aa', 0.5); P.felt(0.85);
        P.layer((g) => g.fillRect(box.x0 - 0.5, box.y0, box.w + 1, box.h * 0.15), W_PAL.sakuraWood, { lip: 0.6 });
        P.layer((g) => { g.beginPath(); g.arc((box.x0 + box.x1) / 2, box.h * 0.45, box.w * 0.22, 0, Math.PI * 2); g.fill(); }, '#ffe29c', { rim: 0.8 });
        P.glow((gc) => { gc.beginPath(); gc.arc((box.x0 + box.x1) / 2, box.h * 0.45, box.w * 0.18, 0, Math.PI * 2); gc.fill(); });
      },
      roof: (P) => {
        P.gradient(shade(W_PAL.sakuraTile, 0.12), shade(W_PAL.sakuraTile, -0.14), 0); P.felt(0.8);
        scallopTiles(P, P.box, { color: W_PAL.sakuraTile, rows: 5 });
        P.layer((g) => g.fillRect(P.box.x0 - 0.5, P.box.y1 - P.box.h * 0.10, P.box.w + 1, P.box.h * 0.12), W_PAL.toriiRed, { rim: 0.7 });
      },
    };
  },
};

// ==========================================================================================================
// WORLD 2: FIREFLY WOODS (萤火虫夜林)
// ==========================================================================================================
export const ART_FIREFLY = {
  // Towering Tiered Forest Pine (crossCard, heights 6.5 - 9.0!)
  pine(r, h = 8.0, variant = 0) {
    const w = h * (0.56 + r() * 0.08);
    const tiers = 4 + (variant % 2);
    const trunkW = w * 0.18, trunkH = h * 0.12;
    const tierH = (h - trunkH) / tiers, tip = [];
    for (let i = 0; i < tiers; i++) tip.push([(w / 2) * (1 - (i / tiers) * 0.65) * (0.94 + r() * 0.10), trunkH + i * tierH * 0.90]);
    const right = [[trunkW / 2, 0], [trunkW / 2, trunkH]];
    for (let i = 0; i < tiers; i++) {
      right.push(tip[i]);
      if (i < tiers - 1) right.push([tip[i + 1][0] * 0.66, tip[i + 1][1] + tierH * 0.06]);
    }
    right.push([0, h]);
    const left = right.slice(0, -1).reverse().map(([x, y]) => [-x, y]);
    const pts = roughen([...right, ...left], r, { amp: 0.015 });
    const leafCol = variant % 2 === 0 ? W_PAL.pineDeep : W_PAL.pineMid;
    const paint = (P) => {
      const { box, r: pr } = P, cx = (box.x0 + box.x1) / 2;
      P.fill(shade(leafCol, -0.18)); P.felt(0.95);
      P.layer((g) => g.fillRect(cx - trunkW * 0.6, 0, trunkW * 1.2, trunkH + 0.4), W_PAL.oakBark, { lip: 0.6 });
      for (let k = 0; k < tiers; k++) {
        const [hw, yb] = tip[k];
        const top = k + 1 < tiers ? tip[k + 1][1] + tierH * 0.45 : h + 0.2;
        const tone = k % 2 ? shade(leafCol, 0.12) : leafCol;
        const ns = 4, sw = (hw * 2.1) / ns, dep = tierH * 0.16;
        P.layer((g) => {
          g.beginPath(); g.moveTo(cx - hw * 1.05, yb + dep);
          for (let i = 0; i < ns; i++) { const x0 = cx - hw * 1.05 + i * sw; g.quadraticCurveTo(x0 + sw / 2, yb - dep, x0 + sw, yb + dep); }
          g.lineTo(cx, top); g.closePath(); g.fill();
        }, tone, { rim: 0.9, lip: 0.7, depth: 0.95 });
        P.draw((g) => {
          g.fillStyle = mix(leafCol, '#f0e2a4', 0.55);
          for (let i = 0; i < 6; i++) {
            const u = (pr() - 0.5) * 1.3;
            fillLeaf(g, cx + u * hw * 0.75, yb + dep * 1.4 + pr() * (top - yb) * 0.45, tierH * 0.34, -Math.PI / 2 + u * 0.45, 0.22);
          }
        });
      }
      // Little warm glowing firefly specks perched in the branches!
      P.draw((g) => {
        g.fillStyle = W_PAL.shroomGlow;
        for (let i = 0; i < 4; i++) {
          const [hw, yb] = tip[i % tip.length];
          g.beginPath(); g.arc(cx + (pr() - 0.5) * hw * 1.1, yb + tierH * 0.45, 0.14, 0, Math.PI * 2); g.fill();
        }
      });
      P.innerShade(W_PAL.ink, { alpha: 0.32, blurPx: 10 });
    };
    return [pts, paint];
  },

  // Giant Glowing Toadstool Cluster (crossCard, warm terracotta cap + glowing golden spots!)
  giantShroom(r, h = 4.2) {
    const w = h * 0.92;
    const [pts, paint] = drawnPiece((g, ink) => {
      // Fat cream stem + mossy collar
      g.fillStyle = ink('#efe2c4');
      D.rect(g, -w * 0.17, 0, w * 0.34, h * 0.62, 0.14);
      // Companion mini mushroom on left
      D.rect(g, -w * 0.42, 0, w * 0.16, h * 0.34, 0.06);
      g.fillStyle = ink(W_PAL.shroomCap);
      D.ell(g, -w * 0.34, h * 0.34, w * 0.24, h * 0.16);
      // Main giant dome cap
      D.ell(g, 0.04 * w, h * 0.64, w * 0.48, h * 0.35);
      D.rect(g, -w * 0.42, h * 0.49, w * 0.90, h * 0.16, 0.08);
      // Glowing warm honey spots
      g.fillStyle = ink(W_PAL.shroomGlow);
      D.ell(g, -w * 0.14, h * 0.72, w * 0.10, h * 0.08);
      D.ell(g, w * 0.16, h * 0.78, w * 0.12, h * 0.09);
      D.ell(g, w * 0.30, h * 0.61, w * 0.08, h * 0.07);
      D.ell(g, -w * 0.34, h * 0.38, w * 0.07, h * 0.05);
      // Printed gill lines
      g.fillStyle = ink('#b89b6e', 'print');
      for (let i = -2; i <= 2; i++) D.rect(g, i * w * 0.07 - 0.02, h * 0.44, 0.04, h * 0.08);
    }, { w: w * 1.15, h: h * 1.06, res: 80, name: 'giantShroom' });
    const glowPaint = (P) => {
      paint(P);
      P.glow((gc) => {
        gc.beginPath(); gc.arc(-w * 0.14, h * 0.72, w * 0.09, 0, Math.PI * 2); gc.fill();
        gc.beginPath(); gc.arc(w * 0.16, h * 0.78, w * 0.11, 0, Math.PI * 2); gc.fill();
        gc.beginPath(); gc.arc(w * 0.30, h * 0.61, w * 0.07, 0, Math.PI * 2); gc.fill();
      });
    };
    return [pts, glowPaint];
  },

  // Woodland Lantern Tree-Stump Shrine (boxFold paints)
  shrinePaints() {
    return {
      front: (P) => {
        const { box } = P, cx = (box.x0 + box.x1) / 2;
        P.gradient(shade(W_PAL.oakBark, 0.14), shade(W_PAL.oakBark, -0.14), 0.5); P.felt(0.95);
        P.marks('hatch', { color: shade(W_PAL.oakBark, -0.45), alpha: 0.35, size: 0.08, angle: 1.5 });
        // Arched glowing honey-gold forest fairy door
        P.layer((g) => {
          g.beginPath(); g.roundRect(cx - box.w * 0.24, 0, box.w * 0.48, box.h * 0.68, 0.35); g.fill();
        }, '#ffd878', { rim: 0.9, lip: 0.6 });
        P.draw((g) => {
          g.strokeStyle = W_PAL.oakBark; g.lineWidth = 0.09;
          g.beginPath(); g.moveTo(cx, 0); g.lineTo(cx, box.h * 0.66); g.stroke();
          g.beginPath(); g.moveTo(cx - box.w * 0.22, box.h * 0.36); g.lineTo(cx + box.w * 0.22, box.h * 0.36); g.stroke();
        });
        P.glow((gc) => gc.fillRect(cx - box.w * 0.20, box.h * 0.08, box.w * 0.40, box.h * 0.54));
      },
      gable: (P) => {
        P.gradient(shade(W_PAL.oakBark, 0.08), shade(W_PAL.oakBark, -0.16), 0.5); P.felt(0.95);
        P.marks('hatch', { color: shade(W_PAL.oakBark, -0.45), alpha: 0.35, size: 0.08, angle: 1.5 });
        P.layer((g) => { g.beginPath(); g.arc((P.box.x0 + P.box.x1) / 2, P.box.h * 0.42, P.box.w * 0.16, 0, Math.PI * 2); g.fill(); }, '#ffd878', { rim: 0.8 });
        P.glow((gc) => { gc.beginPath(); gc.arc((P.box.x0 + P.box.x1) / 2, P.box.h * 0.42, P.box.w * 0.13, 0, Math.PI * 2); gc.fill(); });
      },
      roof: (P) => {
        P.gradient(shade(W_PAL.pineMid, 0.1), shade(W_PAL.pineDeep, -0.1), 0); P.felt(0.9);
        scallopTiles(P, P.box, { color: W_PAL.mossFloor, rows: 4 });
      },
    };
  },
};

// ==========================================================================================================
// WORLD 3: WINDMILL DESERT (风车沙漠)
// ==========================================================================================================
export const ART_DESERT = {
  // Adobe Windmill Tower prismFold paints
  windmillPaints() {
    return {
      wall: (P) => {
        const { box } = P, cx = (box.x0 + box.x1) / 2;
        P.gradient(shade(W_PAL.adobe, 0.08), shade(W_PAL.adobe, -0.14), 0.5); P.felt(0.9);
        P.marks('brick', { color: shade(W_PAL.adobe, -0.35), alpha: 0.32, size: 0.09 });
        P.layer((g) => g.fillRect(box.x0 - 0.5, box.y0, box.w + 1, box.h * 0.12), W_PAL.terracotta, { lip: 0.6 });
        P.layer((g) => { g.beginPath(); g.roundRect(cx - box.w * 0.24, box.h * 0.44, box.w * 0.48, box.h * 0.26, 0.14); g.fill(); }, '#7a4526', { lip: 0.7 });
        P.draw((g) => { g.fillStyle = '#ffd57e'; g.fillRect(cx - box.w * 0.16, box.h * 0.49, box.w * 0.32, box.h * 0.16); });
        P.glow((gc) => gc.fillRect(cx - box.w * 0.14, box.h * 0.50, box.w * 0.28, box.h * 0.14));
        P.innerShade(W_PAL.ink, { alpha: 0.25, blurPx: 8 });
      },
      roof: (P) => {
        P.gradient(shade(W_PAL.terracotta, 0.12), shade(W_PAL.terracotta, -0.12), 0); P.felt(0.85);
        scallopTiles(P, P.box, { color: W_PAL.terracotta, rows: 4 });
      },
    };
  },

  // Real Rotating 4-Blade Lattice Paper Windmill Sails (spinner card!)
  windmillSails(rad = 3.2) {
    const [pts, paint] = drawnPiece((g, ink) => {
      const cy = rad * 1.05;
      // Central brass hub
      g.fillStyle = ink(W_PAL.terracotta);
      D.ell(g, 0, cy, rad * 0.18, rad * 0.18);
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2 + Math.PI / 4;
        const ca = Math.cos(a), sa = Math.sin(a), nx = -sa, ny = ca;
        // Main chunky wooden spar
        g.fillStyle = ink(W_PAL.sakuraWood);
        D.poly(g, [
          [nx * 0.10, cy + ny * 0.10],
          [ca * rad + nx * 0.08, cy + sa * rad + ny * 0.08],
          [ca * rad - nx * 0.08, cy + sa * rad - ny * 0.08],
          [-nx * 0.10, cy - ny * 0.10],
        ]);
        // Cream lattice sail panel attached along trailing edge of spar
        g.fillStyle = ink(W_PAL.cream);
        D.poly(g, [
          [ca * rad * 0.24 + nx * 0.06, cy + sa * rad * 0.24 + ny * 0.06],
          [ca * rad * 0.96 + nx * 0.06, cy + sa * rad * 0.96 + ny * 0.06],
          [ca * rad * 0.94 + nx * 0.56, cy + sa * rad * 0.94 + ny * 0.56],
          [ca * rad * 0.26 + nx * 0.44, cy + sa * rad * 0.26 + ny * 0.44],
        ]);
        // Terracotta accent stripe on sail
        g.fillStyle = ink(W_PAL.terracotta, 'print');
        D.poly(g, [
          [ca * rad * 0.72 + nx * 0.08, cy + sa * rad * 0.72 + ny * 0.08],
          [ca * rad * 0.86 + nx * 0.08, cy + sa * rad * 0.86 + ny * 0.08],
          [ca * rad * 0.85 + nx * 0.50, cy + sa * rad * 0.85 + ny * 0.50],
          [ca * rad * 0.72 + nx * 0.48, cy + sa * rad * 0.72 + ny * 0.48],
        ]);
      }
      g.fillStyle = ink(W_PAL.brass);
      D.ell(g, 0, cy, rad * 0.12, rad * 0.12);
    }, { w: rad * 2.25, h: rad * 2.15, res: 72, name: 'windmillSails' });
    // Center at (0,0) for spinning axle!
    const centered = pts.map(([x, y]) => [x, y - rad * 1.05]);
    return [centered, (P) => {
      P.g.save();
      P.g.translate(0, -rad * 1.05);
      paint({ ...P, box: { x0: P.box.x0, x1: P.box.x1, y0: P.box.y0 + rad * 1.05, y1: P.box.y1 + rad * 1.05, w: P.box.w, h: P.box.h } });
      P.g.restore();
    }];
  },

  // Simple direct-centered windmill sails (cleaner UV alignment for spinner!)
  windmillSailsClean(rad = 3.1) {
    const pts = [];
    // Build chunky 4-wing pinwheel outline directly around (0, 0)
    for (let i = 0; i < 4; i++) {
      const a0 = i * (Math.PI / 2), a1 = a0 + 0.52, a2 = a0 + 0.16;
      const rIn = rad * 0.24;
      pts.push([Math.cos(a0) * rIn, Math.sin(a0) * rIn]);
      pts.push([Math.cos(a0 + 0.04) * rad, Math.sin(a0 + 0.04) * rad]);
      pts.push([Math.cos(a1) * rad * 0.96, Math.sin(a1) * rad * 0.96]);
      pts.push([Math.cos(a1 + 0.18) * rad * 0.34, Math.sin(a1 + 0.18) * rad * 0.34]);
    }
    const paint = (P) => {
      P.fill(W_PAL.cream); P.felt(0.8);
      for (let i = 0; i < 4; i++) {
        const a = i * (Math.PI / 2);
        P.layer((g) => {
          g.save(); g.rotate(a);
          g.fillRect(0, -0.14, rad, 0.24);
          g.fillStyle = W_PAL.terracotta;
          g.fillRect(rad * 0.68, 0.08, rad * 0.16, rad * 0.42);
          g.restore();
        }, W_PAL.sakuraWood, { lip: 0.7, depth: 0.6 });
        P.draw((g) => {
          g.save(); g.rotate(a);
          g.strokeStyle = rgba(W_PAL.sakuraWood, 0.55); g.lineWidth = 0.06;
          for (let k = 1; k <= 4; k++) { g.beginPath(); g.moveTo(rad * (0.25 + k * 0.16), 0.04); g.lineTo(rad * (0.25 + k * 0.16), rad * 0.46); g.stroke(); }
          g.restore();
        });
      }
      P.layer((g) => { g.beginPath(); g.arc(0, 0, rad * 0.20, 0, Math.PI * 2); g.fill(); }, W_PAL.terracotta, { rim: 0.8, lip: 0.8 });
      P.layer((g) => { g.beginPath(); g.arc(0, 0, rad * 0.10, 0, Math.PI * 2); g.fill(); }, W_PAL.brass, { lip: 0.8 });
    };
    return [pts, paint];
  },

  // V-fold Desert Dune (half-ellipse ridge with cream sunlit crest strip!)
  dune(r, w = 5.6, h = 3.2, col = W_PAL.sandMid) {
    const pts = [[-w / 2, 0]];
    for (let i = 0; i <= 24; i++) {
      const a = Math.PI - (i / 24) * Math.PI;
      pts.push([Math.cos(a) * (w / 2), Math.sin(a) * h]);
    }
    pts.push([w / 2, 0]);
    const paint = (P) => {
      const { box } = P;
      P.gradient(shade(col, 0.16), shade(col, -0.14), 0.35); P.felt(0.95);
      // Sunlit cream crest ribbon along top edge
      P.layer((g) => {
        g.beginPath();
        for (let i = 0; i <= 24; i++) {
          const a = Math.PI - (i / 24) * Math.PI;
          const x = Math.cos(a) * (w / 2), y = Math.sin(a) * h;
          i ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        g.lineWidth = h * 0.22; g.stroke();
      }, W_PAL.cream, { lip: 0.7, shadow: 0.7 });
      P.marks('wave', { color: shade(col, -0.30), alpha: 0.38, size: 0.08, density: 0.8 });
      P.innerShade(shade(col, -0.58), { alpha: 0.30, blurPx: 12 });
    };
    return [pts, paint];
  },

  // Desert Date Palm (crossCard, chevron trunk + lush drooping frond crown!)
  palm(r, h = 6.6) {
    const w = h * 0.72;
    const [pts, paint] = drawnPiece((g, ink) => {
      // Gently curved fat chevron trunk
      g.fillStyle = ink('#a86832');
      fillLimb(g, 0, 0, -w * 0.08, h * 0.38, 0, h * 0.74, w * 0.14, w * 0.09);
      // 6 chunky drooping palm fronds
      g.fillStyle = ink('#698744');
      for (const [ang, len] of [[-2.5, 0.44], [-1.9, 0.42], [-0.4, 0.44], [0.2, 0.42], [-1.2, 0.36], [0.9, 0.34]]) {
        const a = Math.PI / 2 + ang * 0.68;
        fillLeaf(g, 0, h * 0.74, w * len, a, 0.28);
      }
      // Warm golden-olive upper fronds & terracotta date cluster
      g.fillStyle = ink('#97a852');
      fillLeaf(g, 0, h * 0.75, w * 0.36, Math.PI * 0.28, 0.26);
      fillLeaf(g, 0, h * 0.75, w * 0.36, Math.PI * 0.72, 0.26);
      g.fillStyle = ink(W_PAL.terracotta);
      D.ell(g, -0.22, h * 0.67, 0.16, 0.18);
      D.ell(g, 0.22, h * 0.67, 0.16, 0.18);
      // Printed chevron bark bands
      g.fillStyle = ink('#6a3c18', 'print');
      for (let i = 1; i <= 7; i++) D.rect(g, -w * 0.06, i * h * 0.088, w * 0.12, 0.09);
    }, { w: w * 1.15, h: h * 1.05, res: 76, name: 'desertPalm' });
    return [pts, paint];
  },

  // Desert Striped Caravan Tent (crossCard)
  tent(r, h = 3.6) {
    const w = h * 1.25;
    const pts = roughen([[-w / 2, 0], [w / 2, 0], [w * 0.38, h * 0.45], [0, h], [-w * 0.38, h * 0.45]], r);
    const paint = (P) => {
      const { box } = P, cx = (box.x0 + box.x1) / 2;
      P.gradient(shade(W_PAL.cream, 0.05), shade(W_PAL.sandLight, -0.06), 0.4); P.felt(0.9);
      P.layer((g) => {
        for (let i = -3; i <= 3; i += 2) {
          g.beginPath(); g.moveTo(cx, box.y1); g.lineTo(cx + i * w * 0.14, 0); g.lineTo(cx + (i + 1) * w * 0.14, 0); g.closePath(); g.fill();
        }
      }, W_PAL.tentRed, { lip: 0.6, depth: 0.6 });
      P.layer((g) => { g.beginPath(); g.moveTo(cx - w * 0.16, 0); g.lineTo(cx, h * 0.56); g.lineTo(cx + w * 0.16, 0); g.closePath(); g.fill(); }, '#5e321a', { rim: 0.8 });
      P.layer((g) => g.fillRect(box.x0 - 0.5, h * 0.36, box.w + 1, h * 0.10), W_PAL.brass, { lip: 0.7 });
      P.innerShade(W_PAL.ink, { alpha: 0.28, blurPx: 8 });
    };
    return [pts, paint];
  },

  // Flowering Saguaro Cactus (crossCard)
  cactus(r, h = 4.4) {
    return drawnPiece((g, ink) => {
      g.fillStyle = ink(W_PAL.cactusGreen);
      D.rect(g, -0.34, 0, 0.68, h * 0.92, 0.30);
      D.rect(g, -1.02, h * 0.36, 0.72, 0.36, 0.16);
      D.rect(g, -1.02, h * 0.36, 0.38, h * 0.42, 0.18);
      D.rect(g, 0.30, h * 0.48, 0.66, 0.34, 0.16);
      D.rect(g, 0.62, h * 0.48, 0.36, h * 0.36, 0.17);
      // Warm coral-gold cactus blooms on tips!
      g.fillStyle = ink(W_PAL.terracotta);
      D.ell(g, 0, h * 0.94, 0.22, 0.16);
      D.ell(g, -0.83, h * 0.79, 0.18, 0.14);
      D.ell(g, 0.80, h * 0.85, 0.16, 0.13);
      g.fillStyle = ink('#3e5528', 'print');
      for (const x of [-0.14, 0.0, 0.14]) D.rect(g, x - 0.02, 0.14, 0.04, h * 0.72);
    }, { w: 2.35, h: h * 1.08, res: 80, name: 'cactus' });
  },
};

// ==========================================================================================================
// WORLD 4: AURORA CRYSTAL SPIRE (极光晶石)
// ==========================================================================================================
export const ART_AURORA = {
  // Monumental Faceted Crystal Cluster (crossCard, heights 5.5 - 8.5, glowing crystalline facets!)
  crystalCluster(r, h = 7.2, variant = 0) {
    const w = h * 0.68;
    const colA = variant % 3 === 0 ? W_PAL.auroraTeal : variant % 3 === 1 ? W_PAL.auroraPlum : W_PAL.auroraMint;
    const colB = variant % 3 === 0 ? W_PAL.auroraMint : variant % 3 === 1 ? W_PAL.auroraGold : W_PAL.auroraTeal;
    const [pts, paint] = drawnPiece((g, ink) => {
      // Rear flank crystal shards
      g.fillStyle = ink(shade(colA, -0.18));
      D.poly(g, [[-w * 0.46, 0], [-w * 0.16, 0], [-w * 0.12, h * 0.56], [-w * 0.36, h * 0.68], [-w * 0.48, h * 0.42]]);
      D.poly(g, [[w * 0.14, 0], [w * 0.46, 0], [w * 0.48, h * 0.46], [w * 0.32, h * 0.74], [w * 0.10, h * 0.58]]);
      // Hero center tall faceted spire
      g.fillStyle = ink(colA);
      D.poly(g, [[-w * 0.24, 0], [w * 0.24, 0], [w * 0.28, h * 0.74], [0, h * 1.0], [-w * 0.28, h * 0.74]]);
      // Bright lit facet layer
      g.fillStyle = ink(colB);
      D.poly(g, [[-w * 0.22, 0.08], [0, 0.08], [0, h * 0.96], [-w * 0.24, h * 0.72]]);
      // Warm golden quartz base stones
      g.fillStyle = ink(W_PAL.stoneWarm);
      D.poly(g, [[-w * 0.50, 0], [w * 0.50, 0], [w * 0.38, h * 0.16], [-w * 0.38, h * 0.16]]);
      // Luminous inner prism veins
      g.fillStyle = ink('#f6ecd2', 'print');
      D.poly(g, [[-w * 0.05, h * 0.20], [w * 0.04, h * 0.20], [0, h * 0.86]]);
    }, { w: w * 1.15, h: h * 1.06, res: 76, name: 'crystalCluster' });
    const glowPaint = (P) => {
      paint(P);
      P.glow((gc) => {
        gc.beginPath(); gc.moveTo(-w * 0.10, h * 0.25); gc.lineTo(w * 0.08, h * 0.25); gc.lineTo(0, h * 0.88); gc.closePath(); gc.fill();
      });
    };
    return [pts, glowPaint];
  },

  // Sweeping Layered Aurora Paper Ribbon Wave (tall sculptural scalloped ribbon sail!)
  auroraRibbon(r, w = 8.4, h = 6.2) {
    const pts = [[-w / 2, 0]];
    for (let i = 0; i <= 32; i++) {
      const u = i / 32, x = -w / 2 + u * w;
      const y = h * (0.42 + 0.44 * Math.sin(u * Math.PI) + 0.14 * Math.sin(u * Math.PI * 3 + 0.4));
      pts.push([x, y]);
    }
    pts.push([w / 2, 0]);
    const paint = (P) => {
      const { box } = P;
      P.gradient(W_PAL.auroraTeal, W_PAL.auroraPlum, 0.3); P.felt(0.9);
      // Wavy aurora silk bands as glued cardstock strips!
      const bands = [
        [0.72, W_PAL.auroraGold],
        [0.52, W_PAL.auroraMint],
        [0.32, W_PAL.auroraTeal],
        [0.14, W_PAL.auroraPlum],
      ];
      for (const [fy, col] of bands) {
        P.layer((g) => {
          g.beginPath(); g.moveTo(box.x0 - 0.5, 0);
          for (let i = 0; i <= 30; i++) {
            const u = i / 30, x = box.x0 + u * box.w;
            const y = h * (fy * (0.55 + 0.45 * Math.sin(u * Math.PI)) + 0.08 * Math.sin(u * Math.PI * 4 + fy * 5));
            g.lineTo(x, y);
          }
          g.lineTo(box.x1 + 0.5, 0); g.closePath(); g.fill();
        }, col, { rim: 0.8, lip: 0.75, depth: 0.8 });
      }
      // Delicate printed vertical aurora curtain rays & stars
      P.draw((g) => {
        g.strokeStyle = rgba(W_PAL.cream, 0.55); g.lineWidth = 0.09;
        for (let i = 1; i < 12; i++) {
          const x = box.x0 + (i / 12) * box.w;
          g.beginPath(); g.moveTo(x, h * 0.18); g.lineTo(x, h * 0.78); g.stroke();
        }
      });
      P.glow((gc) => {
        gc.fillStyle = 'rgba(255,255,255,0.65)';
        gc.fillRect(box.x0 + box.w * 0.15, h * 0.45, box.w * 0.7, h * 0.22);
      });
      P.innerShade(W_PAL.ink, { alpha: 0.25, blurPx: 10 });
    };
    return [pts, paint];
  },
};

// ==========================================================================================================
// WORLD 5: SKY LANTERNS (天灯)
// ==========================================================================================================
export const ART_LANTERNS = {
  // Floating Paper Sky Lantern mounted on a delicate rigid cardstock display riser stalk (crossCard!)
  // Base stands at y = 0 so it folds cleanly flat and pops upright with zero floating disconnection!
  skyLantern(r, totalH = 7.4, lanternScale = 1.0, variant = 0) {
    const lw = 1.85 * lanternScale, lh = 2.35 * lanternScale;
    const baseY = totalH - lh;
    const bodyCol = variant % 3 === 0 ? W_PAL.lanternRed : variant % 3 === 1 ? W_PAL.lanternAmber : '#d66838';
    const [pts, paint] = drawnPiece((g, ink) => {
      // Graceful slender craft riser ribbon + decorative cloud base plinth
      g.fillStyle = ink(W_PAL.lanternWood);
      D.rect(g, -0.52, 0, 1.04, 0.26, 0.08);
      D.rect(g, -0.09, 0.18, 0.18, baseY + 0.15);
      // Hanging golden tassel under lantern
      g.fillStyle = ink(W_PAL.brass);
      D.poly(g, [[-0.16, baseY - 0.52], [0.16, baseY - 0.52], [0.09, baseY + 0.05], [-0.09, baseY + 0.05]]);
      // Classic rounded hexagonal Kongming sky lantern silhouette!
      g.fillStyle = ink(bodyCol);
      D.poly(g, [
        [-lw * 0.34, baseY], [lw * 0.34, baseY],
        [lw * 0.52, baseY + lh * 0.54], [lw * 0.44, baseY + lh * 0.88],
        [0, baseY + lh * 1.02],
        [-lw * 0.44, baseY + lh * 0.88], [-lw * 0.52, baseY + lh * 0.54],
      ]);
      // Warm glowing honey inner heart!
      g.fillStyle = ink(W_PAL.lanternGlow);
      D.ell(g, 0, baseY + lh * 0.44, lw * 0.30, lh * 0.34);
      // Decorative gold horizontal trim bands & ribs
      g.fillStyle = ink(W_PAL.brass);
      D.rect(g, -lw * 0.36, baseY, lw * 0.72, 0.14, 0.04);
      D.rect(g, -lw * 0.46, baseY + lh * 0.80, lw * 0.92, 0.13, 0.04);
      g.fillStyle = ink(shade(bodyCol, -0.4), 'print');
      D.rect(g, -0.03, baseY + 0.12, 0.06, lh * 0.74);
    }, { w: lw * 1.25, h: totalH * 1.06, res: 76, name: 'skyLantern' });
    const glowPaint = (P) => {
      paint(P);
      P.glow((gc) => {
        gc.beginPath(); gc.ellipse(0, baseY + lh * 0.44, lw * 0.28, lh * 0.32, 0, 0, Math.PI * 2); gc.fill();
      });
    };
    return [pts, glowPaint];
  },

  // Stepped Festival Pagoda Tower (layered multi-eave cross/box silhouette, heights 7.5-8.5!)
  pagoda(r, h = 8.0) {
    const w = h * 0.58;
    const [pts, paint] = drawnPiece((g, ink) => {
      // Stone plinth
      g.fillStyle = ink(W_PAL.compassStone);
      D.rect(g, -w * 0.44, 0, w * 0.88, h * 0.10, 0.08);
      // 3 stacked pagoda stories with flared crimson tiled eaves!
      const stories = [
        { y: h * 0.10, sw: w * 0.68, sh: h * 0.24, ew: w * 0.96 },
        { y: h * 0.36, sw: w * 0.54, sh: h * 0.21, ew: w * 0.80 },
        { y: h * 0.59, sw: w * 0.40, sh: h * 0.19, ew: w * 0.64 },
      ];
      for (const st of stories) {
        g.fillStyle = ink(W_PAL.pagodaWall);
        D.rect(g, -st.sw / 2, st.y, st.sw, st.sh, 0.05);
        g.fillStyle = ink(W_PAL.lanternGlow);
        D.rect(g, -st.sw * 0.22, st.y + st.sh * 0.22, st.sw * 0.44, st.sh * 0.52, 0.05);
        g.fillStyle = ink(W_PAL.pagodaRoof);
        D.poly(g, [
          [-st.ew / 2, st.y + st.sh - 0.04],
          [st.ew / 2, st.y + st.sh - 0.04],
          [st.sw * 0.42, st.y + st.sh + h * 0.10],
          [-st.sw * 0.42, st.y + st.sh + h * 0.10],
        ]);
      }
      // Spire finial
      g.fillStyle = ink(W_PAL.brass);
      D.poly(g, [[-0.14, h * 0.86], [0, h * 1.02], [0.14, h * 0.86]]);
      D.ell(g, 0, h * 0.90, 0.18, 0.14);
    }, { w: w * 1.15, h: h * 1.06, res: 76, name: 'pagoda' });
    const glowPaint = (P) => {
      paint(P);
      P.glow((gc) => {
        gc.fillRect(-w * 0.14, h * 0.15, w * 0.28, h * 0.12);
        gc.fillRect(-w * 0.11, h * 0.41, w * 0.22, h * 0.10);
        gc.fillRect(-w * 0.08, h * 0.63, w * 0.16, h * 0.09);
      });
    };
    return [pts, glowPaint];
  },

  // Festive Red Lantern Archway Gate
  lanternArch(r, w = 5.4, h = 5.6) {
    const pts = [
      [-w * 0.44, 0], [-w * 0.28, 0], [-w * 0.28, h * 0.68], [w * 0.28, h * 0.68],
      [w * 0.28, 0], [w * 0.44, 0], [w * 0.46, h * 0.78], [w * 0.54, h * 0.84],
      [w * 0.36, h * 0.96], [0, h * 1.0], [-w * 0.36, h * 0.96], [-w * 0.54, h * 0.84], [-w * 0.46, h * 0.78],
    ];
    const paint = (P) => {
      P.gradient(shade(W_PAL.lanternRed, 0.1), shade(W_PAL.lanternRed, -0.14), 0.4); P.felt(0.9);
      P.layer((g) => {
        g.fillRect(-w * 0.52, h * 0.78, w * 1.04, h * 0.16);
      }, W_PAL.pagodaRoof, { rim: 0.8, lip: 0.7 });
      // Hanging glowing lanterns under the lintel beam
      P.layer((g) => {
        for (const lx of [-w * 0.18, 0, w * 0.18]) {
          g.beginPath(); g.ellipse(lx, h * 0.73, 0.24, 0.30, 0, 0, Math.PI * 2); g.fill();
        }
      }, W_PAL.lanternGlow, { lip: 0.7 });
      P.glow((gc) => {
        for (const lx of [-w * 0.18, 0, w * 0.18]) { gc.beginPath(); gc.arc(lx, h * 0.73, 0.20, 0, Math.PI * 2); gc.fill(); }
      });
      P.innerShade(W_PAL.ink, { alpha: 0.25, blurPx: 8 });
    };
    return [pts, paint];
  },
};

// ==========================================================================================================
// WORLD 6: CORAL REEF FLOOR (珊瑚海底)
// ==========================================================================================================
export const ART_REEF = {
  // Giant Branching Coral Fan / Staghorn (crossCard, chunky organic coral arms!)
  coralFan(r, h = 6.2, variant = 0) {
    const w = h * 0.92;
    const base = variant % 3 === 0 ? W_PAL.coralPink : variant % 3 === 1 ? W_PAL.coralGold : W_PAL.coralPlum;
    const acc = variant % 3 === 0 ? W_PAL.cream : variant % 3 === 1 ? W_PAL.coralPink : W_PAL.coralGold;
    const [pts, paint] = drawnPiece((g, ink) => {
      g.fillStyle = ink(base);
      // Chunky base stem + 5 branching organic lobes (nothing thin or spiky!)
      fillLimb(g, 0, 0.05, 0, h * 0.25, 0, h * 0.88, w * 0.20, w * 0.13);
      fillLimb(g, 0, h * 0.20, -w * 0.22, h * 0.42, -w * 0.36, h * 0.74, w * 0.16, w * 0.12);
      fillLimb(g, 0, h * 0.24,  w * 0.22, h * 0.44,  w * 0.36, h * 0.78, w * 0.16, w * 0.12);
      fillLimb(g, -w * 0.18, h * 0.46, -w * 0.14, h * 0.68, -w * 0.19, h * 0.85, w * 0.12, w * 0.10);
      fillLimb(g,  w * 0.18, h * 0.48,  w * 0.15, h * 0.68,  w * 0.19, h * 0.87, w * 0.12, w * 0.10);
      D.rect(g, -w * 0.28, 0, w * 0.56, 0.32, 0.12);
      // Darker inner branching veins
      g.fillStyle = ink(shade(base, -0.34), 'print');
      fillLimb(g, 0, 0.12, 0, h * 0.36, 0, h * 0.78, w * 0.05, w * 0.025);
      // Polyp ring dots
      g.fillStyle = ink(acc, 'print');
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 0.9 + 0.15;
        const rr = h * (0.35 + (i % 3) * 0.18);
        D.ell(g, Math.cos(a) * rr * 0.48, Math.sin(a) * rr * 0.85, 0.10, 0.10);
      }
    }, { w: w * 1.35, h: h * 1.15, res: 76, name: 'coralFan' });
    return [pts, paint];
  },

  // Towering Swaying Kelp Forest Ribbons (crossCard, heights 5.5-8.0!)
  kelp(r, h = 6.8) {
    const w = h * 0.42;
    const [pts, paint] = drawnPiece((g, ink) => {
      g.fillStyle = ink(W_PAL.kelpGreen);
      // Holdfast base bar + 3 plump wavy kelp blades joined cleanly into one cut!
      D.rect(g, -w * 0.32, 0, w * 0.64, 0.36, 0.14);
      fillLimb(g, 0, 0.08, -w * 0.24, h * 0.45, -w * 0.05, h * 0.94, w * 0.20, w * 0.10);
      g.fillStyle = ink(shade(W_PAL.kelpGreen, 0.14));
      fillLimb(g, 0.1, 0.08, w * 0.30, h * 0.38, w * 0.14, h * 0.82, w * 0.18, w * 0.09);
      g.fillStyle = ink(shade(W_PAL.kelpGreen, -0.12));
      fillLimb(g, -0.1, 0.08, -w * 0.35, h * 0.30, -w * 0.22, h * 0.68, w * 0.16, w * 0.09);
      // Golden sea-berry floats
      g.fillStyle = ink(W_PAL.coralGold);
      D.ell(g, -w * 0.12, h * 0.56, 0.15, 0.15);
      D.ell(g,  w * 0.20, h * 0.46, 0.14, 0.14);
      D.ell(g, -w * 0.24, h * 0.34, 0.13, 0.13);
    }, { w: w * 1.45, h: h * 1.12, res: 74, name: 'kelp' });
    return [pts, paint];
  },

  // Giant Scalloped Pearl Clam Shell cradling a glowing cream pearl!
  pearlClam(r, w = 4.2, h = 3.2) {
    const [pts, paint] = drawnPiece((g, ink) => {
      g.fillStyle = ink(W_PAL.clamLilac);
      D.ell(g, 0, h * 0.50, w * 0.44, h * 0.40);
      for (let i = -3; i <= 3; i++) {
        const a = Math.PI * 0.5 + i * 0.34;
        D.ell(g, Math.cos(a) * w * 0.34, h * 0.50 + Math.sin(a) * h * 0.34, w * 0.11, h * 0.13);
      }
      g.fillStyle = ink('#dfd0d8');
      D.ell(g, 0, h * 0.46, w * 0.32, h * 0.28);
      // Luminous pearl orb at center
      g.fillStyle = ink('#fff6df');
      D.ell(g, 0, h * 0.46, w * 0.15, w * 0.15);
      // Lower lip
      g.fillStyle = ink(shade(W_PAL.clamLilac, -0.15));
      D.rect(g, -w * 0.40, 0.04, w * 0.80, h * 0.22, 0.09);
      g.fillStyle = ink(shade(W_PAL.clamLilac, -0.4), 'print');
      for (let i = -2; i <= 2; i++) D.rect(g, i * w * 0.11 - 0.02, h * 0.60, 0.04, h * 0.24);
    }, { w: w * 1.60, h: h * 1.32, res: 80, name: 'pearlClam' });
    const glowPaint = (P) => {
      paint(P);
      P.glow((gc) => { gc.beginPath(); gc.arc(0, h * 0.46, w * 0.13, 0, Math.PI * 2); gc.fill(); });
    };
    return [pts, glowPaint];
  },

  // Tropical Cut-Paper Striped Fish on a sleek cardstock stem riser (matching reef.jpg gallery craft!)
  reefFish(r, totalH = 3.8, variant = 0) {
    const col = variant % 2 === 0 ? W_PAL.coralGold : W_PAL.coralPink;
    const stripe = variant % 2 === 0 ? W_PAL.lagoonDeep : W_PAL.cream;
    const fy = totalH * 0.72;
    return drawnPiece((g, ink) => {
      g.fillStyle = ink(W_PAL.reefSand);
      D.rect(g, -0.35, 0, 0.70, 0.22, 0.06);
      g.fillStyle = ink(W_PAL.lagoonTeal);
      D.rect(g, -0.07, 0.14, 0.14, fy - 0.10);
      // Chunky almond fish + forked tail
      g.fillStyle = ink(col);
      D.ell(g, 0.06, fy, 0.92, 0.46);
      D.poly(g, [[-0.68, fy], [-1.24, fy + 0.44], [-1.05, fy], [-1.24, fy - 0.44]]);
      D.poly(g, [[-0.10, fy + 0.38], [0.22, fy + 0.72], [0.46, fy + 0.32]]);
      g.fillStyle = ink(stripe, 'print');
      D.rect(g, -0.26, fy - 0.36, 0.16, 0.72);
      D.rect(g,  0.14, fy - 0.40, 0.16, 0.80);
      g.fillStyle = ink(W_PAL.ink, 'print');
      D.ell(g, 0.64, fy + 0.08, 0.09, 0.09);
    }, { w: 2.7, h: totalH * 1.06, res: 80, name: 'reefFish' });
  },
};

// ==========================================================================================================
// WORLD 7: BAMBOO & HOT-AIR BALLOONS (翠竹热气球)
// ==========================================================================================================
export const ART_BAMBOO = {
  // Grand Striped Paper Hot-Air Balloon (crossCard, heights 6.5 - 8.6, anchored via braided craft tether!)
  hotAirBalloon(r, totalH = 8.2, variant = 0) {
    const bw = 3.2, bh = 3.8;
    const bBot = totalH - bh - 0.85;
    const c1 = variant % 3 === 0 ? W_PAL.balloonRed : variant % 3 === 1 ? W_PAL.balloonGold : W_PAL.balloonTeal;
    const c2 = W_PAL.balloonCream;
    const c3 = variant % 3 === 0 ? W_PAL.balloonGold : variant % 3 === 1 ? W_PAL.balloonTeal : W_PAL.balloonRed;
    const [pts, paint] = drawnPiece((g, ink) => {
      // Decorative mooring base + sturdy ribbon tether rising to wicker gondola
      g.fillStyle = ink(W_PAL.sakuraWood);
      D.rect(g, -0.58, 0, 1.16, 0.28, 0.08);
      D.rect(g, -0.10, 0.20, 0.20, bBot + 0.20);
      // Wicker passenger basket
      g.fillStyle = ink('#b88446');
      D.rect(g, -0.52, bBot, 1.04, 0.66, 0.09);
      // Ropes connecting basket to envelope
      g.fillStyle = ink(W_PAL.sakuraWood);
      D.rect(g, -0.34, bBot + 0.56, 0.14, 0.52);
      D.rect(g,  0.20, bBot + 0.56, 0.14, 0.52);
      // Big chunky teardrop balloon envelope!
      const envY = bBot + 0.96;
      g.fillStyle = ink(c1);
      D.ell(g, 0, envY + bh * 0.56, bw * 0.50, bh * 0.48);
      D.poly(g, [[-bw * 0.44, envY + bh * 0.44], [bw * 0.44, envY + bh * 0.44], [bw * 0.22, envY], [-bw * 0.22, envY]]);
      // Vertical cream & accent gores
      g.fillStyle = ink(c2);
      D.ell(g, 0, envY + bh * 0.54, bw * 0.28, bh * 0.46);
      g.fillStyle = ink(c3);
      D.ell(g, 0, envY + bh * 0.54, bw * 0.12, bh * 0.46);
      // Horizontal scalloped decorative belt!
      g.fillStyle = ink(c3);
      D.rect(g, -bw * 0.49, envY + bh * 0.48, bw * 0.98, 0.30, 0.06);
      g.fillStyle = ink(c2, 'print');
      for (let i = -3; i <= 3; i++) D.ell(g, i * 0.40, envY + bh * 0.52, 0.10, 0.10);
      // Basket weave print
      g.fillStyle = ink('#6d4720', 'print');
      D.rect(g, -0.44, bBot + 0.18, 0.88, 0.07);
      D.rect(g, -0.44, bBot + 0.40, 0.88, 0.07);
    }, { w: bw * 1.20, h: totalH * 1.06, res: 76, name: 'hotAirBalloon' });
    return [pts, paint];
  },

  // Dense Segmented Bamboo Grove Cluster (crossCard, heights 6.0 - 8.6!)
  bambooClump(r, h = 7.4, variant = 0) {
    const w = h * 0.52;
    const baseCol = variant % 2 === 0 ? W_PAL.bambooGreen : '#587846';
    const [pts, paint] = drawnPiece((g, ink) => {
      // Rich deep-jade inner bamboo grove backing (fills interior cleanly so ZERO cream gaps show between culms!)
      g.fillStyle = ink(shade(baseCol, -0.24));
      D.rect(g, -w * 0.34, 0, w * 0.68, 0.46, 0.16);
      D.poly(g, [[-w * 0.28, 0.18], [w * 0.28, 0.18], [w * 0.24, h * 0.72], [0, h * 0.90], [-w * 0.24, h * 0.74]]);
      // Secondary shadow culm depth inside the grove
      g.fillStyle = ink(shade(baseCol, -0.10));
      D.rect(g, -w * 0.14, 0.14, w * 0.28, h * 0.74, 0.08);
      // 3 fat segmented bamboo stalks standing slightly fanned in front
      const stalks = [
        [-w * 0.22, h * 0.80, -0.05],
        [ 0.0,      h * 0.96,  0.01],
        [ w * 0.22, h * 0.74,  0.06],
      ];
      for (const [sx, sh, tilt] of stalks) {
        g.fillStyle = ink(baseCol);
        fillLimb(g, sx, 0.10, sx + tilt * 1.0, sh * 0.5, sx + tilt * 1.8, sh, 0.40, 0.31);
        // Pale cream bamboo joint nodes
        g.fillStyle = ink(W_PAL.bambooNode);
        for (let k = 1; k <= 5; k++) {
          const t = k / 6;
          D.rect(g, sx + tilt * 1.8 * t - 0.22, sh * t - 0.05, 0.44, 0.11, 0.03);
        }
      }
      // Lush sprays of chunky pointed bamboo leaf fans anchored right onto the stalks!
      g.fillStyle = ink(W_PAL.bambooLight);
      for (let i = 0; i < 16; i++) {
        const y = h * (0.28 + (i / 16) * 0.64);
        const side = i % 2 ? 1 : -1;
        const x = side * w * 0.08;
        fillLeaf(g, x, y, w * 0.39, side > 0 ? 0.35 + (i % 3) * 0.25 : Math.PI - 0.35 - (i % 3) * 0.25, 0.26);
      }
      g.fillStyle = ink(shade(baseCol, -0.25));
      for (let i = 0; i < 10; i++) {
        const y = h * (0.34 + (i / 10) * 0.56);
        const side = i % 2 ? -1 : 1;
        fillLeaf(g, side * w * 0.04, y, w * 0.33, side > 0 ? 0.2 : Math.PI - 0.2, 0.25);
      }
    }, { w: w * 1.50, h: h * 1.12, res: 74, name: 'bambooClump' });
    return [pts, paint];
  },

  // Bamboo Launch Gazebo boxFold paints
  gazeboPaints() {
    return {
      front: (P) => {
        const { box } = P;
        P.gradient('#efe2c4', '#dfd0b0', 0.5); P.felt(0.85);
        P.layer((g) => {
          for (let i = 0; i <= 4; i++) g.fillRect(box.x0 + (box.w - 0.22) * (i / 4), 0, 0.22, box.h);
          g.fillRect(box.x0, box.h * 0.32, box.w, 0.22);
        }, W_PAL.bambooGreen, { lip: 0.7 });
      },
      gable: (P) => {
        const { box } = P;
        P.gradient('#e8d8b6', '#d8c6a0', 0.5); P.felt(0.85);
        P.layer((g) => {
          g.fillRect(box.x0, 0, 0.22, box.h);
          g.fillRect(box.x1 - 0.22, 0, 0.22, box.h);
          g.fillRect(box.x0, box.h * 0.32, box.w, 0.22);
        }, W_PAL.bambooGreen, { lip: 0.7 });
      },
      roof: (P) => {
        P.gradient(shade(W_PAL.balloonGold, 0.1), shade(W_PAL.balloonGold, -0.12), 0); P.felt(0.85);
        scallopTiles(P, P.box, { color: '#c48938', rows: 4 });
      },
    };
  },
};

// ==========================================================================================================
// WORLD 8: STARLIGHT CLOCKWORK GEARS (星光齿轮)
// ==========================================================================================================
export const ART_STARLIGHT = {
  // Real Rotating Chunky Die-Cut Brass Clockwork Gear (centered at (0,0) for meshing axles!)
  gearDisc(teeth = 10, rOuter = 2.0, col = W_PAL.starBrass) {
    const rInner = rOuter * 0.78, pts = [];
    const step = (Math.PI * 2) / teeth;
    for (let i = 0; i < teeth; i++) {
      const a0 = i * step;
      pts.push([Math.cos(a0) * rInner, Math.sin(a0) * rInner]);
      pts.push([Math.cos(a0 + step * 0.14) * rOuter, Math.sin(a0 + step * 0.14) * rOuter]);
      pts.push([Math.cos(a0 + step * 0.44) * rOuter, Math.sin(a0 + step * 0.44) * rOuter]);
      pts.push([Math.cos(a0 + step * 0.58) * rInner, Math.sin(a0 + step * 0.58) * rInner]);
    }
    const paint = (P) => {
      P.gradient(shade(col, 0.14), shade(col, -0.14), 0.5); P.felt(0.85);
      // Recessed navy starlit gear web with chunky brass spokes!
      P.layer((g) => { g.beginPath(); g.arc(0, 0, rOuter * 0.62, 0, Math.PI * 2); g.fill(); }, W_PAL.starNavy, { lip: 0.7, depth: 0.7 });
      P.layer((g) => {
        for (let k = 0; k < 4; k++) {
          const a = (k / 4) * Math.PI;
          g.save(); g.rotate(a); g.fillRect(-rOuter * 0.64, -rOuter * 0.10, rOuter * 1.28, rOuter * 0.20); g.restore();
        }
        g.beginPath(); g.arc(0, 0, rOuter * 0.26, 0, Math.PI * 2); g.fill();
      }, col, { lip: 0.8, depth: 0.7 });
      P.layer((g) => { g.beginPath(); g.arc(0, 0, rOuter * 0.12, 0, Math.PI * 2); g.fill(); }, W_PAL.starCream, { lip: 0.7 });
      P.draw((g) => {
        g.fillStyle = W_PAL.starGold;
        for (let k = 0; k < teeth; k++) {
          const a = (k + 0.3) * step;
          g.beginPath(); g.arc(Math.cos(a) * rOuter * 0.70, Math.sin(a) * rOuter * 0.70, rOuter * 0.045, 0, Math.PI * 2); g.fill();
        }
      });
      P.innerShade(W_PAL.ink, { alpha: 0.25, blurPx: 8 });
    };
    return [pts, paint];
  },

  // Clockwork Gear Tower Stanchion (holds spinning meshing gears!)
  gearTower(r, h = 6.8) {
    const w = h * 0.52;
    const [pts, paint] = drawnPiece((g, ink) => {
      g.fillStyle = ink(W_PAL.starNavy);
      D.rect(g, -w * 0.48, 0, w * 0.96, h * 0.16, 0.08);
      D.poly(g, [[-w * 0.36, h * 0.14], [w * 0.36, h * 0.14], [w * 0.24, h * 0.86], [-w * 0.24, h * 0.86]]);
      g.fillStyle = ink(W_PAL.starBrass);
      D.rect(g, -w * 0.40, h * 0.12, w * 0.80, 0.24, 0.06);
      D.rect(g, -w * 0.32, h * 0.78, w * 0.64, 0.24, 0.06);
      // Glowing star dial & spire finial
      D.ell(g, 0, h * 0.90, w * 0.22, w * 0.22);
      D.poly(g, [[-0.12, h * 0.94], [0, h * 1.08], [0.12, h * 0.94]]);
      g.fillStyle = ink(W_PAL.starGold);
      D.ell(g, 0, h * 0.50, w * 0.18, w * 0.18);
      g.fillStyle = ink(W_PAL.starCream, 'print');
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        D.ell(g, Math.cos(a) * w * 0.26, h * 0.50 + Math.sin(a) * w * 0.26, 0.05, 0.05);
      }
    }, { w: w * 1.15, h: h * 1.12, res: 76, name: 'gearTower' });
    const glowPaint = (P) => {
      paint(P);
      P.glow((gc) => { gc.beginPath(); gc.arc(0, h * 0.50, w * 0.16, 0, Math.PI * 2); gc.fill(); });
    };
    return [pts, glowPaint];
  },

  // Crescent Moon & Hanging Paper Starlight Pillar (crossCard)
  crescentPillar(r, h = 6.2) {
    const w = h * 0.60;
    const [pts, paint] = drawnPiece((g, ink) => {
      g.fillStyle = ink(W_PAL.starNavy);
      D.rect(g, -w * 0.34, 0, w * 0.68, h * 0.14, 0.08);
      D.rect(g, -0.18, h * 0.10, 0.36, h * 0.52, 0.06);
      // Big golden crescent moon cradle
      g.fillStyle = ink(W_PAL.starBrass);
      D.ell(g, 0, h * 0.74, w * 0.44, w * 0.44);
      g.fillStyle = ink(W_PAL.starNavy);
      D.ell(g, w * 0.14, h * 0.78, w * 0.30, w * 0.30);
      // Bright glowing 4-point star nested in the crescent!
      g.fillStyle = ink(W_PAL.starGold);
      const sx = w * 0.14, sy = h * 0.78, sr = w * 0.22;
      D.poly(g, [
        [sx, sy + sr], [sx + sr * 0.32, sy + sr * 0.32], [sx + sr, sy], [sx + sr * 0.32, sy - sr * 0.32],
        [sx, sy - sr], [sx - sr * 0.32, sy - sr * 0.32], [sx - sr, sy], [sx - sr * 0.32, sy + sr * 0.32],
      ]);
    }, { w: w * 1.15, h: h * 1.08, res: 80, name: 'crescentPillar' });
    const glowPaint = (P) => {
      paint(P);
      P.glow((gc) => { gc.beginPath(); gc.arc(w * 0.14, h * 0.78, w * 0.16, 0, Math.PI * 2); gc.fill(); });
    };
    return [pts, glowPaint];
  },

  // Celestial Observatory Dome Prism Paints
  observatoryPaints() {
    return {
      wall: (P) => {
        const { box } = P, cx = (box.x0 + box.x1) / 2;
        P.gradient(shade(W_PAL.starNavy, 0.12), shade(W_PAL.starNavy, -0.10), 0.5); P.felt(0.9);
        P.layer((g) => g.fillRect(box.x0 - 0.5, box.y0, box.w + 1, box.h * 0.14), W_PAL.starBrass, { lip: 0.7 });
        P.layer((g) => g.fillRect(box.x0 - 0.5, box.y1 - box.h * 0.12, box.w + 1, box.h * 0.12), W_PAL.starBrass, { lip: 0.7 });
        P.layer((g) => { g.beginPath(); g.arc(cx, box.h * 0.50, box.w * 0.24, 0, Math.PI * 2); g.fill(); }, W_PAL.starGold, { rim: 0.8 });
        P.glow((gc) => { gc.beginPath(); gc.arc(cx, box.h * 0.50, box.w * 0.19, 0, Math.PI * 2); gc.fill(); });
      },
      roof: (P) => {
        P.gradient(shade(W_PAL.starBrass, 0.14), shade(W_PAL.starCopper, -0.06), 0); P.felt(0.85);
        scallopTiles(P, P.box, { color: W_PAL.starBrass, rows: 4 });
      },
    };
  },
};

// ==========================================================================================================
// CUSTOM PRINTED GROUND SHEET FOR EACH OF THE 9 SQUARE TILES (23.92 x 23.92)
// Paints unified warm cardstock base + world washes + torn paper regions + world motifs + seamless spiral road!
// ==========================================================================================================
export function paintTileGround(ctx, W, H, tile, paperSheet, pathSamplesLocal) {
  const r = rng(tile.index * 997 + 41);
  const S = 23.92;
  const X = (lx) => ((lx + S / 2) / S) * W;
  const Z = (lz) => ((lz + S / 2) / S) * H;
  const ppu = W / S;

  // Base warm cardstock tone per biome (harmonized under unified warm desk lighting — never dark muddy black!)
  const BASES = {
    compass:   ['#eadec6', ['#dfd0b2', '#e5d8bc', '#d4c39e']],
    sakura:    ['#e7dfc4', ['#d9dfb9', '#ecd9d6', '#d6d4b2']],
    firefly:   ['#c7caa0', ['#b0b988', '#9eaa7c', '#cdd0aa']],
    desert:    ['#ebd39e', ['#e2be78', '#eccf92', '#d7ae64']],
    aurora:    ['#e2ddd0', ['#cde0d8', '#ddd2dc', '#e5dece']],
    lanterns:  ['#e8d4b4', ['#dfb88e', '#e7cb9f', '#d7a87e']],
    reef:      ['#dfdac2', ['#a8cdc8', '#c8dad0', '#e4d5b6']],
    bamboo:    ['#d7ddb4', ['#bed098', '#ccd6a6', '#e0dcba']],
    starlight: ['#d7d4c6', ['#aeb8c8', '#c9c6be', '#dcd4be']],
  };
  const [baseCol, washCols] = BASES[tile.id];

  ctx.fillStyle = baseCol;
  ctx.fillRect(0, 0, W, H);

  // Soft watercolour blotches with wet edges
  for (let i = 0; i < 42; i++) {
    const x = r() * W, y = r() * H, rad = (1.6 + r() * 4.5) * ppu;
    const col = washCols[Math.floor(r() * washCols.length)];
    const gr = ctx.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, rgba(col, 0.24));
    gr.addColorStop(0.8, rgba(col, 0.34));
    gr.addColorStop(0.92, rgba(shade(col, -0.14), 0.38));
    gr.addColorStop(1, rgba(col, 0));
    ctx.fillStyle = gr;
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }

  // Torn-edge paper patch helper
  const torn = (pts, fill, fringe = 'rgba(255,248,232,0.72)') => {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const [x0, z0] = pts[i], [x1, z1] = pts[(i + 1) % pts.length];
      const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(2, Math.ceil(L / 0.45));
      for (let k = 0; k < n; k++) {
        const t = k / n, j = (r() - 0.5) * 0.16;
        out.push([x0 + (x1 - x0) * t + j, z0 + (z1 - z0) * t + j]);
      }
    }
    ctx.beginPath();
    out.forEach(([x, z], i) => (i ? ctx.lineTo(X(x), Z(z)) : ctx.moveTo(X(x), Z(z))));
    ctx.closePath();
    ctx.fillStyle = fill; ctx.fill();
    ctx.strokeStyle = fringe; ctx.lineWidth = 0.14 * ppu; ctx.stroke();
  };

  // World-specific printed ground artistry!
  if (tile.id === 'compass') {
    // Grand cartographer's compass rose & golden rings printed across Tile 0!
    ctx.save(); ctx.translate(X(0), Z(0));
    for (const [rad, lw, col] of [[9.8, 0.14, W_PAL.brass], [8.8, 0.08, W_PAL.navBlue], [5.8, 0.12, W_PAL.brass]]) {
      ctx.strokeStyle = rgba(col, 0.52); ctx.lineWidth = lw * ppu;
      ctx.beginPath(); ctx.arc(0, 0, rad * ppu, 0, Math.PI * 2); ctx.stroke();
    }
    // 16 compass azimuth rays + 8-point rose star
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ctx.strokeStyle = rgba(W_PAL.navBlue, i % 4 === 0 ? 0.42 : 0.20);
      ctx.lineWidth = (i % 4 === 0 ? 0.12 : 0.06) * ppu;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * 1.4 * ppu, Math.sin(a) * 1.4 * ppu);
      ctx.lineTo(Math.cos(a) * 9.8 * ppu, Math.sin(a) * 9.8 * ppu); ctx.stroke();
    }
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2, len = (i % 2 === 0 ? 6.2 : 4.2) * ppu, hw = 0.65 * ppu;
      ctx.save(); ctx.rotate(a);
      ctx.fillStyle = rgba(W_PAL.brass, 0.45);
      ctx.beginPath(); ctx.moveTo(0, -hw); ctx.lineTo(len, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgba(W_PAL.navBlue, 0.40);
      ctx.beginPath(); ctx.moveTo(0, hw); ctx.lineTo(len, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  } else if (tile.id === 'sakura') {
    // Koi-stream crescent in lower-right + scattered printed sakura petals
    const pond = Array.from({ length: 28 }, (_, i) => {
      const a = (i / 28) * Math.PI * 2;
      return [5.6 + Math.cos(a) * 4.4, 5.4 + Math.sin(a) * 3.1];
    });
    torn(pond, '#84b4ad', 'rgba(246,238,220,0.85)');
    for (let i = 0; i < 75; i++) {
      ctx.fillStyle = i % 2 ? rgba(W_PAL.sakuraPink, 0.75) : rgba(W_PAL.sakuraCream, 0.85);
      ctx.beginPath(); ctx.ellipse(r() * W, r() * H, 0.16 * ppu, 0.09 * ppu, r() * 3, 0, Math.PI * 2); ctx.fill();
    }
  } else if (tile.id === 'firefly') {
    // Mossy woodland clearings & golden glowing firefly pond glow
    const glade = Array.from({ length: 24 }, (_, i) => {
      const a = (i / 24) * Math.PI * 2;
      return [-5.2 + Math.cos(a) * 4.6, 4.8 + Math.sin(a) * 3.8];
    });
    torn(glade, '#77988c', 'rgba(232,230,204,0.65)');
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = i % 3 === 0 ? rgba(W_PAL.shroomGlow, 0.65) : rgba(W_PAL.pineDeep, 0.35);
      ctx.beginPath(); ctx.arc(r() * W, r() * H, (0.08 + r() * 0.10) * ppu, 0, Math.PI * 2); ctx.fill();
    }
  } else if (tile.id === 'desert') {
    // Curved wind-ripple sand dashes + small turquoise oasis pool
    ctx.strokeStyle = rgba(W_PAL.duneDeep, 0.30); ctx.lineWidth = 0.09 * ppu; ctx.lineCap = 'round';
    for (let i = 0; i < 95; i++) {
      const x = r() * W, y = r() * H, len = (0.9 + r() * 1.6) * ppu;
      ctx.beginPath(); ctx.moveTo(x - len / 2, y); ctx.quadraticCurveTo(x, y - 0.18 * ppu, x + len / 2, y); ctx.stroke();
    }
    const oasis = Array.from({ length: 24 }, (_, i) => {
      const a = (i / 24) * Math.PI * 2;
      return [0.0 + Math.cos(a) * 3.8, 6.8 + Math.sin(a) * 2.5];
    });
    torn(oasis, W_PAL.oasisTeal, 'rgba(248,236,204,0.85)');
  } else if (tile.id === 'aurora') {
    // Sweeping mineral aurora veins & crystalline facets on warm ivory stone
    for (let k = 0; k < 4; k++) {
      ctx.strokeStyle = rgba(k % 2 ? W_PAL.auroraTeal : W_PAL.auroraPlum, 0.32);
      ctx.lineWidth = (0.65 + k * 0.25) * ppu; ctx.lineCap = 'round';
      ctx.beginPath();
      for (let i = 0; i <= 20; i++) {
        const u = i / 20, x = u * W, y = (0.18 + k * 0.22 + 0.09 * Math.sin(u * 5 + k)) * H;
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
    }
  } else if (tile.id === 'lanterns') {
    // Warm courtyard stone paving grid & golden festival medallion rings
    ctx.strokeStyle = rgba(W_PAL.lanternWood, 0.20); ctx.lineWidth = 0.08 * ppu;
    for (let p = -10; p <= 10; p += 2.5) {
      ctx.beginPath(); ctx.moveTo(X(p), 0); ctx.lineTo(X(p), H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, Z(p)); ctx.lineTo(W, Z(p)); ctx.stroke();
    }
    ctx.strokeStyle = rgba(W_PAL.lanternRed, 0.38); ctx.lineWidth = 0.16 * ppu;
    ctx.strokeRect(0.8 * ppu, 0.8 * ppu, W - 1.6 * ppu, H - 1.6 * ppu);
  } else if (tile.id === 'reef') {
    // Sunlit shallow lagoon turquoise bands + cream sand ripple waves!
    for (let k = 0; k < 3; k++) {
      const bandPts = [];
      for (let i = 0; i <= 18; i++) { const u = i / 18; bandPts.push([-11.5 + u * 23, -7 + k * 6.5 + Math.sin(u * 5 + k) * 1.4]); }
      for (let i = 18; i >= 0; i--) { const u = i / 18; bandPts.push([-11.5 + u * 23, -4.5 + k * 6.5 + Math.sin(u * 5 + k) * 1.4]); }
      torn(bandPts, rgba(W_PAL.lagoonTeal, 0.42), 'rgba(246,238,218,0.55)');
    }
    ctx.strokeStyle = rgba(W_PAL.cream, 0.65); ctx.lineWidth = 0.09 * ppu;
    for (let i = 0; i < 65; i++) {
      const x = r() * W, y = r() * H, len = (0.7 + r() * 1.1) * ppu;
      ctx.beginPath(); ctx.moveTo(x - len / 2, y); ctx.quadraticCurveTo(x, y - 0.12 * ppu, x + len / 2, y); ctx.stroke();
    }
  } else if (tile.id === 'bamboo') {
    // Muted bamboo valley meadow + printed drifting bamboo leaf clusters
    for (let i = 0; i < 85; i++) {
      ctx.fillStyle = i % 2 ? rgba(W_PAL.bambooGreen, 0.36) : rgba(W_PAL.balloonGold, 0.32);
      fillLeaf(ctx, r() * W, r() * H, (0.35 + r() * 0.35) * ppu, r() * Math.PI * 2, 0.25);
    }
  } else if (tile.id === 'starlight') {
    // Grand Celestial Star Chart & Gilded Clockwork Rings!
    ctx.save(); ctx.translate(X(2.0), Z(0));
    for (const [rad, col] of [[9.4, W_PAL.starNavy], [7.2, W_PAL.starBrass], [4.6, W_PAL.starNavy], [2.4, W_PAL.starBrass]]) {
      ctx.strokeStyle = rgba(col, 0.48); ctx.lineWidth = 0.14 * ppu;
      ctx.beginPath(); ctx.arc(0, 0, rad * ppu, 0, Math.PI * 2); ctx.stroke();
    }
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      ctx.fillStyle = i % 2 ? rgba(W_PAL.starBrass, 0.65) : rgba(W_PAL.starNavy, 0.45);
      ctx.beginPath(); ctx.arc(Math.cos(a) * 8.3 * ppu, Math.sin(a) * 8.3 * ppu, 0.14 * ppu, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  // Seamless continuous spiral cycling road printed across the tile!
  if (pathSamplesLocal.length >= 2) {
    const drawRibbon = (widthWorld, col) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = widthWorld * ppu;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      pathSamplesLocal.forEach(([lx, lz], i) => (i ? ctx.lineTo(X(lx), Z(lz)) : ctx.moveTo(X(lx), Z(lz))));
      ctx.stroke();
    };
    drawRibbon(3.65, rgba(W_PAL.roadRim, 0.52));
    drawRibbon(3.05, W_PAL.road);
    drawRibbon(1.65, rgba('#fbf3df', 0.55));
    // Subtle cobblestone / gravel grit dots along the cycling lane
    for (let i = 0; i < pathSamplesLocal.length; i += 2) {
      const [lx, lz] = pathSamplesLocal[i];
      for (let k = 0; k < 2; k++) {
        const ox = (r() - 0.5) * 2.2, oz = (r() - 0.5) * 2.2;
        ctx.fillStyle = k % 2 ? rgba(W_PAL.roadRim, 0.48) : rgba('#fff7e4', 0.65);
        ctx.beginPath(); ctx.arc(X(lx + ox), Z(lz + oz), (0.06 + r() * 0.06) * ppu, 0, Math.PI * 2); ctx.fill();
      }
    }
    // Delicate stitched craft dashes along road centerline
    ctx.save();
    ctx.strokeStyle = rgba(W_PAL.brassDk, 0.32);
    ctx.lineWidth = 0.08 * ppu;
    ctx.setLineDash([0.55 * ppu, 0.75 * ppu]);
    ctx.beginPath();
    pathSamplesLocal.forEach(([lx, lz], i) => (i ? ctx.lineTo(X(lx), Z(lz)) : ctx.moveTo(X(lx), Z(lz))));
    ctx.stroke();
    ctx.restore();
  }

  // Subtle artisanal printed craft border margin right inside each square cardstock edge
  ctx.strokeStyle = rgba(W_PAL.ink, 0.16);
  ctx.lineWidth = 0.10 * ppu;
  ctx.strokeRect(0.24 * ppu, 0.24 * ppu, W - 0.48 * ppu, H - 0.48 * ppu);

  // Multiply real cotton paper fibre sheet over the entire tile print!
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = ctx.createPattern(paperSheet, 'repeat');
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}
