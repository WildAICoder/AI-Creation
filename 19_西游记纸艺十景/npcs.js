// npcs.js — Iconic Journey to the West layered papercraft NPC puppets & in-world calligraphic title plaques
// Every NPC uses a thick double-sided printed body cutout (z = 0) + optional articulated arm/prop card
// strictly offset at z = +0.085 (gap > 0.03 -> mathematically ZERO card clipping at any rotation angle!).
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';
import { C } from './palette.js';

const D = P2.draw2;
const PI = Math.PI;
const THICK = 0.055;
const ARM_Z = 0.088; // strictly clear of bodyCard (half-thickness 0.0275 + 0.0275 = 0.055 < 0.088)

let npcSeed = 9100;

/**
 * Helper to create a clean papercraft card from a P2.drawnPiece tuple [pts, paint].
 */
function pieceCard(paper, piece, { back = 'mirror', res = 1.0, glow = false } = {}) {
  const m = makeCard(piece[0], {
    paint: piece[1],
    paper,
    seed: npcSeed++,
    thickness: THICK,
    edgeWidth: 0.052,
    pxPerUnit: 28 * res,
    effects: 1,
    back,
    folds: [],
  });
  return m;
}

/**
 * Build a charming in-world 3D papercraft wooden/rice-paper calligraphic signboard plaque
 * with crisp dark KaiTi calligraphy, vermilion chop seal, and twin carved legs.
 * Uses back: 'kraft' so Chinese characters never appear mirrored from behind.
 */
export function buildScenePlaque(paper, title, subtitle = '') {
  const w = 4.35, h = 2.05;
  const pts = P2.fromDrawing((g) => {
    // Sturdy twin wooden posts overlapping cleanly with the signboard tablet
    D.rect(g, -w * 0.34, 0, 0.24, 0.62, 0.04);
    D.rect(g,  w * 0.34 - 0.24, 0, 0.24, 0.62, 0.04);
    // Main carved horizontal tablet + scrolled wooden side rods
    D.rect(g, -w / 2, 0.44, w, h - 0.56, 0.14);
    D.rect(g, -w / 2 - 0.12, 0.38, 0.20, h - 0.44, 0.08);
    D.rect(g,  w / 2 - 0.08, 0.38, 0.20, h - 0.44, 0.08);
    // Small top cloud-knot ornament
    D.ell(g, 0, h - 0.08, 0.48, 0.16);
  }, { w: w + 0.55, h: h + 0.28, name: `plaque_${title}` });

  const paint = (P) => {
    const { box, U } = P;
    const cx = (box.x0 + box.x1) / 2;
    const tx0 = box.x0 + 0.22, tx1 = box.x1 - 0.22;
    const ty0 = box.y0 + 0.50, ty1 = box.y0 + h - 0.16;
    const tw = tx1 - tx0, th = ty1 - ty0;

    // Warm dark wood carved outer frame & legs
    P.gradient(C.wood, C.woodDark, 0.4);
    P.felt(0.7);
    // Cream handmade rice-paper calligraphy tablet inset
    P.layer((g) => {
      g.fillRect(tx0 + 0.16, ty0 + 0.10, tw - 0.32, th - 0.20);
    }, '#fbf3df', { lip: 0.75, depth: 0.7 });

    // Fine vermilion & gold double inner hairline border + Chinese KaiTi calligraphy
    P.draw((g) => {
      g.strokeStyle = C.vermilion;
      g.lineWidth = U * 0.022;
      g.strokeRect(tx0 + 0.24, ty0 + 0.18, tw - 0.48, th - 0.36);
      g.strokeStyle = C.gold;
      g.lineWidth = U * 0.012;
      g.strokeRect(tx0 + 0.31, ty0 + 0.25, tw - 0.62, th - 0.50);

      // Render Chinese KaiTi calligraphy at 100x font pixel scale so Chromium never quantizes sub-1px fonts!
      const drawText = (str, x, y, sizeU, color, bold = true) => {
        g.save();
        g.translate(x, y);
        g.scale(0.01, -0.01);
        g.font = `${bold ? '700' : '600'} ${Math.round(sizeU * 100)}px "KaiTi", "STKaiti", "FangSong", "SimSun", serif`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillStyle = color;
        g.fillText(str, 0, 0);
        g.restore();
      };

      // Vermilion seal stamp on left side
      const sx = tx0 + 0.56, sy = ty0 + th * 0.52;
      g.fillStyle = C.vermilion;
      g.fillRect(sx - 0.16, sy - 0.18, 0.32, 0.36);
      drawText('景', sx, sy, 0.23, '#fbf3df', true);

      // Main calligraphic title
      const textCx = cx + 0.16;
      if (subtitle) {
        drawText(title, textCx, ty0 + th * 0.63, 0.54, '#2a180c', true);
        drawText(subtitle, textCx, ty0 + th * 0.29, 0.24, '#7c4e2a', false);
      } else {
        drawText(title, textCx, ty0 + th * 0.50, 0.62, '#2a180c', true);
      }
    });
    P.innerShade(C.ink, { alpha: 0.22, blurPx: 5 });
  };

  const mesh = makeCard(pts, {
    paint,
    paper,
    seed: npcSeed++,
    thickness: 0.065,
    edgeWidth: 0.055,
    pxPerUnit: 44,
    effects: 1,
    back: 'kraft',
    folds: [],
  });
  const grp = new THREE.Group();
  grp.name = `Plaque_${title}`;
  grp.add(mesh);
  return { node: grp, height: h + 0.15 };
}

/**
 * Draw a standardized, charming storybook papercraft character silhouette & articulated prop arm!
 * All shapes intentionally overlap so P2.fromDrawing produces a single clean cutout with ZERO warnings.
 */
export function buildNpcPuppet(paper, {
  name = 'npc',
  height = 2.45,
  robe = '#5d8174',
  robeTrim = C.goldLight,
  sash = C.vermilion,
  skin = '#f5d8b4',
  hair = '#3a2417',
  hat = 'bun',      // 'bun' | 'twobun' | 'daoist' | 'crown' | 'phoenix' | 'bull' | 'tiger' | 'deer' | 'ram' | 'helmet' | 'maiden' | 'spider' | 'tianzhu' | 'elder' | 'buddha' | 'guanyin' | 'monk' | 'demon' | 'fish'
  hatCol = C.gold,
  beard = false,
  plump = false,
  seated = false,
  armProp = 'none', // 'none' | 'whisk' | 'ginsengTray' | 'basket' | 'claw' | 'sword' | 'flag' | 'gong' | 'tablet' | 'wave' | 'fan' | 'scroll' | 'club' | 'staff' | 'ribbon' | 'silkBall' | 'pipa' | 'willow' | 'trident'
  propCol = C.goldLight,
  armSide = 1,      // +1 right side, -1 left side
  flipX = false,
  glow = false,
} = {}) {
  const S = height / 2.45;
  const bw = (plump ? 0.96 : 0.78) * S;
  const bh = (seated ? 1.55 : 1.50) * S;
  const headR = 0.34 * S;
  const headY = (seated ? 1.48 : 1.66) * S;

  // 1. Main single-cutout layered papercraft body + head + headgear
  const bodyPiece = P2.drawnPiece((gg, ink) => {
    if (seated) {
      // Radiant golden lotus throne for seated Buddha
      gg.fillStyle = ink(C.gold);
      D.ell(gg, 0, 0.34 * S, 0.88 * S, 0.34 * S);
      gg.fillStyle = ink(C.peach);
      for (const ox of [-0.52, -0.26, 0, 0.26, 0.52]) D.ell(gg, ox * S, 0.42 * S, 0.24 * S, 0.26 * S);
      // Cross-legged golden robe body
      gg.fillStyle = ink(robe);
      D.ell(gg, 0, 0.86 * S, 0.72 * S, 0.52 * S);
      D.poly(gg, [[-0.56 * S, 0.72 * S], [0.56 * S, 0.72 * S], [0.42 * S, 1.44 * S], [-0.42 * S, 1.44 * S]]);
      gg.fillStyle = ink(sash);
      D.poly(gg, [[-0.44 * S, 0.82 * S], [0.44 * S, 0.82 * S], [0.36 * S, 1.38 * S], [-0.28 * S, 1.44 * S]]);
      gg.fillStyle = ink(robeTrim, 'print');
      D.rect(gg, -0.36 * S, 0.94 * S, 0.72 * S, 0.08 * S);
      D.ell(gg, 0, 1.18 * S, 0.12 * S, 0.12 * S);
    } else {
      // Sturdy boots / hem base
      gg.fillStyle = ink('#4c3220');
      D.rect(gg, -bw * 0.34, 0, bw * 0.26, 0.26 * S, 0.05 * S);
      D.rect(gg,  bw * 0.08, 0, bw * 0.26, 0.26 * S, 0.05 * S);
      // Flowing robe / tunic / armor silhouette
      gg.fillStyle = ink(robe);
      D.poly(gg, [
        [-bw * 0.56, 0.16 * S], [bw * 0.56, 0.16 * S],
        [bw * 0.42, bh], [-bw * 0.42, bh],
      ]);
      // Wide flowing sleeves connected solidly to torso
      D.ell(gg, -bw * 0.44, bh * 0.68, bw * 0.22, bh * 0.28, 0.22);
      D.ell(gg,  bw * 0.44, bh * 0.68, bw * 0.22, bh * 0.28, -0.22);
      // Sash / belt + collar trim
      gg.fillStyle = ink(sash);
      D.rect(gg, -bw * 0.48, bh * 0.46, bw * 0.96, 0.15 * S, 0.04 * S);
      gg.fillStyle = ink(robeTrim, 'print');
      D.rect(gg, -bw * 0.10, 0.22 * S, bw * 0.20, bh * 0.72, 0.03 * S);
      D.poly(gg, [[-bw * 0.26, bh], [bw * 0.26, bh], [0, bh * 0.76]]);
      // Resting non-prop hand
      gg.fillStyle = ink(skin);
      D.ell(gg, -armSide * bw * 0.48, bh * 0.56, 0.11 * S, 0.11 * S);
    }

    // Neck connecting torso & head solidly
    gg.fillStyle = ink(skin);
    D.rect(gg, -0.14 * S, headY - headR * 1.15, 0.28 * S, 0.34 * S);

    // Optional halo behind Buddha / Guanyin head (drawn BEFORE head so head sits cleanly in front!)
    if (hat === 'buddha' || hat === 'guanyin') {
      gg.fillStyle = ink(hat === 'buddha' ? C.goldLight : '#f7efd6');
      D.ell(gg, 0, headY + 0.06 * S, headR * 1.65, headR * 1.65);
      gg.fillStyle = ink(C.gold, 'print');
      D.ell(gg, 0, headY + 0.06 * S, headR * 1.32, headR * 1.32);
    }

    // Hair backdrop for maidens / queens / spider spirits / princesses
    if (hat === 'maiden' || hat === 'phoenix' || hat === 'spider' || hat === 'tianzhu' || hat === 'guanyin') {
      gg.fillStyle = ink(hair);
      D.ell(gg, 0, headY + 0.04 * S, headR * 1.18, headR * 1.16);
      D.rect(gg, -headR * 1.05, headY - headR * 0.95, headR * 2.1, headR * 0.92, 0.12 * S);
    }

    // Face
    gg.fillStyle = ink(skin);
    D.ell(gg, 0, headY, headR, headR * 1.04);

    // Headgear / hair topknots / horns / crowns (all solidly overlapping top of head!)
    if (hat === 'twobun') {
      gg.fillStyle = ink(hair);
      D.ell(gg, -headR * 0.85, headY + headR * 0.85, 0.16 * S, 0.16 * S);
      D.ell(gg,  headR * 0.85, headY + headR * 0.85, 0.16 * S, 0.16 * S);
      D.rect(gg, -headR * 0.90, headY + headR * 0.55, headR * 1.80, 0.18 * S, 0.06 * S);
      gg.fillStyle = ink(C.vermilion, 'print');
      D.rect(gg, -headR * 0.96, headY + headR * 0.72, 0.14 * S, 0.07 * S);
      D.rect(gg,  headR * 0.82, headY + headR * 0.72, 0.14 * S, 0.07 * S);
    } else if (hat === 'daoist') {
      gg.fillStyle = ink(hair);
      D.rect(gg, -headR * 0.95, headY + headR * 0.55, headR * 1.9, 0.24 * S, 0.08 * S);
      gg.fillStyle = ink(hatCol);
      D.rect(gg, -0.18 * S, headY + headR * 0.72, 0.36 * S, 0.34 * S, 0.08 * S);
      gg.fillStyle = ink(C.goldLight);
      D.rect(gg, -0.34 * S, headY + headR * 0.90, 0.68 * S, 0.07 * S, 0.02 * S);
    } else if (hat === 'crown' || hat === 'tianzhu') {
      gg.fillStyle = ink(hatCol);
      D.poly(gg, [
        [-headR * 0.95, headY + headR * 0.62], [headR * 0.95, headY + headR * 0.62],
        [headR * 0.72, headY + headR * 1.48], [0, headY + headR * 1.72], [-headR * 0.72, headY + headR * 1.48],
      ]);
      gg.fillStyle = ink(C.vermilion, 'print');
      D.ell(gg, 0, headY + headR * 1.06, 0.09 * S, 0.10 * S);
      if (hat === 'tianzhu') {
        // Subtle twin rabbit-ear plumes peeking on Jade Rabbit Princess crown!
        gg.fillStyle = ink(C.cream);
        D.ell(gg, -0.14 * S, headY + headR * 1.85, 0.09 * S, 0.28 * S, 0.14);
        D.ell(gg,  0.14 * S, headY + headR * 1.85, 0.09 * S, 0.28 * S, -0.14);
      }
    } else if (hat === 'phoenix') {
      gg.fillStyle = ink(C.gold);
      D.ell(gg, 0, headY + headR * 0.95, headR * 1.15, 0.30 * S);
      D.poly(gg, [[-0.22 * S, headY + headR * 1.0], [0, headY + headR * 1.72], [0.22 * S, headY + headR * 1.0]]);
      gg.fillStyle = ink(C.vermilion);
      D.ell(gg, -0.32 * S, headY + headR * 0.92, 0.09 * S, 0.09 * S);
      D.ell(gg,  0.32 * S, headY + headR * 0.92, 0.09 * S, 0.09 * S);
      D.ell(gg, 0, headY + headR * 1.24, 0.09 * S, 0.09 * S);
    } else if (hat === 'bull') {
      gg.fillStyle = ink(hatCol);
      D.rect(gg, -headR * 0.95, headY + headR * 0.56, headR * 1.9, 0.26 * S, 0.08 * S);
      // Iconic curved Bull Demon King horns!
      gg.fillStyle = ink('#ede0c4');
      D.poly(gg, [[-headR * 0.72, headY + headR * 0.72], [-headR * 1.65, headY + headR * 1.48], [-headR * 0.42, headY + headR * 0.96]]);
      D.poly(gg, [[ headR * 0.72, headY + headR * 0.72], [ headR * 1.65, headY + headR * 1.48], [ headR * 0.42, headY + headR * 0.96]]);
    } else if (hat === 'tiger' || hat === 'deer' || hat === 'ram') {
      gg.fillStyle = ink(hatCol);
      D.rect(gg, -headR * 0.90, headY + headR * 0.58, headR * 1.80, 0.28 * S, 0.08 * S);
      if (hat === 'tiger') {
        D.ell(gg, -headR * 0.72, headY + headR * 1.05, 0.15 * S, 0.16 * S);
        D.ell(gg,  headR * 0.72, headY + headR * 1.05, 0.15 * S, 0.16 * S);
      } else if (hat === 'deer') {
        gg.fillStyle = ink(C.wood);
        D.poly(gg, [[-0.18 * S, headY + headR * 0.80], [-0.46 * S, headY + headR * 1.65], [-0.08 * S, headY + headR * 0.92]]);
        D.poly(gg, [[ 0.18 * S, headY + headR * 0.80], [ 0.46 * S, headY + headR * 1.65], [ 0.08 * S, headY + headR * 0.92]]);
      } else {
        gg.fillStyle = ink('#e8d9be');
        D.ell(gg, -headR * 0.85, headY + headR * 0.95, 0.20 * S, 0.14 * S, -0.4);
        D.ell(gg,  headR * 0.85, headY + headR * 0.95, 0.20 * S, 0.14 * S, 0.4);
      }
    } else if (hat === 'helmet' || hat === 'demon' || hat === 'fish') {
      gg.fillStyle = ink(hatCol);
      D.ell(gg, 0, headY + headR * 0.78, headR * 1.08, 0.34 * S);
      D.poly(gg, [[-0.14 * S, headY + headR * 0.98], [0, headY + headR * 1.68], [0.14 * S, headY + headR * 0.98]]);
      if (hat === 'demon') {
        D.poly(gg, [[-headR * 0.75, headY + headR * 0.75], [-headR * 1.15, headY + headR * 1.45], [-headR * 0.42, headY + headR * 0.92]]);
        D.poly(gg, [[ headR * 0.75, headY + headR * 0.75], [ headR * 1.15, headY + headR * 1.45], [ headR * 0.42, headY + headR * 0.92]]);
      }
    } else if (hat === 'spider' || hat === 'maiden') {
      gg.fillStyle = ink(hair);
      D.ell(gg, 0, headY + headR * 0.98, 0.24 * S, 0.22 * S);
      gg.fillStyle = ink(hatCol);
      D.ell(gg, 0, headY + headR * 0.98, 0.12 * S, 0.12 * S);
      D.rect(gg, -0.36 * S, headY + headR * 0.92, 0.72 * S, 0.06 * S, 0.02 * S);
    } else if (hat === 'elder') {
      gg.fillStyle = ink('#e6dcc8');
      D.ell(gg, 0, headY + headR * 0.78, headR * 1.04, 0.26 * S);
      gg.fillStyle = ink(hatCol);
      D.rect(gg, -headR * 0.82, headY + headR * 0.76, headR * 1.64, 0.24 * S, 0.08 * S);
    } else if (hat === 'buddha') {
      gg.fillStyle = ink('#525866');
      D.ell(gg, 0, headY + headR * 0.78, headR * 0.90, 0.22 * S);
      D.ell(gg, 0, headY + headR * 1.06, headR * 0.42, 0.20 * S);
      gg.fillStyle = ink(C.goldLight, 'print');
      D.ell(gg, 0, headY + headR * 1.08, headR * 0.18, 0.10 * S);
      // Golden forehead urna dot
      gg.fillStyle = ink(C.vermilion, 'print');
      D.ell(gg, 0, headY + 0.10 * S, 0.055 * S, 0.055 * S);
    } else if (hat === 'guanyin') {
      gg.fillStyle = ink('#faf2e0');
      D.ell(gg, 0, headY + headR * 0.92, headR * 1.10, 0.42 * S);
      gg.fillStyle = ink(C.gold);
      D.ell(gg, 0, headY + headR * 1.02, 0.14 * S, 0.18 * S);
    } else if (hat === 'monk') {
      // Shaved serene head with subtle golden rim
      gg.fillStyle = ink(skin);
      D.ell(gg, 0, headY + headR * 0.2, headR * 0.98, headR * 0.98);
    } else {
      gg.fillStyle = ink(hair);
      D.ell(gg, 0, headY + headR * 0.88, 0.22 * S, 0.20 * S);
    }

    // Crisp storybook eyes, rosy cheeks & expression
    gg.fillStyle = ink(C.ink, 'print');
    D.ell(gg, -0.12 * S, headY + 0.02 * S, 0.040 * S, 0.046 * S);
    D.ell(gg,  0.12 * S, headY + 0.02 * S, 0.040 * S, 0.046 * S);
    gg.fillStyle = ink('#df9c82', 'print');
    D.ell(gg, -0.20 * S, headY - 0.07 * S, 0.055 * S, 0.036 * S);
    D.ell(gg,  0.20 * S, headY - 0.07 * S, 0.055 * S, 0.036 * S);
    if (beard) {
      gg.fillStyle = ink(hat === 'elder' || hat === 'daoist' ? '#f4ead6' : hair);
      D.poly(gg, [[-0.18 * S, headY - 0.14 * S], [0.18 * S, headY - 0.14 * S], [0, headY - 0.54 * S]]);
    } else {
      gg.fillStyle = ink('#b85942', 'print');
      D.rect(gg, -0.065 * S, headY - 0.14 * S, 0.13 * S, 0.032 * S, 0.014 * S);
    }
  }, { w: Math.max(2.1 * S, bw * 2.2), h: (headY + headR * 2.78), name: `npc_${name}` });

  const root = new THREE.Group();
  root.name = `NPC_${name}`;
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);
  if (flipX) bodyPivot.scale.x = -1;

  const bodyMesh = pieceCard(paper, bodyPiece, { res: 1.0 });
  bodyPivot.add(bodyMesh);

  // 2. Separate articulated arm + signature interactive prop card (strictly at z = +ARM_Z -> ZERO clip!)
  const armPivot = new THREE.Group();
  const ax = armSide * bw * 0.42;
  const ay = (seated ? 1.18 : bh * 0.80);
  armPivot.position.set(ax, ay, ARM_Z);
  bodyPivot.add(armPivot);

  if (armProp !== 'none') {
    const dir = armSide;
    const armPiece = P2.drawnPiece((gg, ink) => {
      // Sleeve + hand anchored around (0, 0.40) so pivot sits cleanly at shoulder!
      gg.fillStyle = ink(robe);
      D.rect(gg, -0.12 * S, 0.18 * S, 0.24 * S, 0.46 * S, 0.08 * S);
      gg.fillStyle = ink(skin);
      D.ell(gg, dir * 0.08 * S, 0.56 * S, 0.11 * S, 0.11 * S);

      if (armProp === 'whisk') {
        gg.fillStyle = ink(C.woodDark); D.rect(gg, dir * 0.05 * S, 0.44 * S, 0.07 * S, 0.48 * S, 0.02 * S);
        gg.fillStyle = ink('#faf2df'); D.ell(gg, dir * 0.10 * S, 1.06 * S, 0.18 * S, 0.30 * S, -dir * 0.25);
      } else if (armProp === 'ginsengTray') {
        gg.fillStyle = ink(C.jade); D.rect(gg, -0.34 * S, 0.52 * S, 0.68 * S, 0.12 * S, 0.05 * S);
        // Cute glowing golden baby-shaped Ginseng Fruit on the tray!
        gg.fillStyle = ink('#f6d59a');
        D.ell(gg, 0, 0.78 * S, 0.16 * S, 0.18 * S);
        D.ell(gg, 0, 1.00 * S, 0.13 * S, 0.13 * S);
        gg.fillStyle = ink(C.pine); D.ell(gg, 0, 1.14 * S, 0.10 * S, 0.06 * S);
        gg.fillStyle = ink(C.ink, 'print');
        D.ell(gg, -0.04 * S, 1.01 * S, 0.022 * S, 0.025 * S);
        D.ell(gg,  0.04 * S, 1.01 * S, 0.022 * S, 0.025 * S);
      } else if (armProp === 'basket') {
        gg.fillStyle = ink(C.ochre);
        D.rect(gg, -0.26 * S, 0.12 * S, 0.52 * S, 0.34 * S, 0.10 * S);
        D.rect(gg, -0.22 * S, 0.38 * S, 0.44 * S, 0.18 * S, 0.06 * S);
        gg.fillStyle = ink(C.peach); D.ell(gg, 0, 0.48 * S, 0.20 * S, 0.12 * S);
      } else if (armProp === 'claw') {
        gg.fillStyle = ink('#efe8d8');
        D.poly(gg, [[-0.08 * S, 0.52 * S], [0.28 * S, 0.92 * S], [0.06 * S, 0.88 * S], [0.34 * S, 1.14 * S], [-0.14 * S, 0.74 * S]]);
      } else if (armProp === 'sword') {
        gg.fillStyle = ink(C.gold); D.rect(gg, -0.18 * S, 0.54 * S, 0.36 * S, 0.08 * S, 0.02 * S);
        gg.fillStyle = ink(propCol); D.poly(gg, [[-0.06 * S, 0.60 * S], [0.06 * S, 0.60 * S], [0, 1.48 * S]]);
      } else if (armProp === 'flag') {
        gg.fillStyle = ink(C.woodDark); D.rect(gg, -0.04 * S, 0.24 * S, 0.08 * S, 1.24 * S, 0.02 * S);
        gg.fillStyle = ink(propCol); D.poly(gg, [[0.02 * S, 1.46 * S], [0.62 * S, 1.22 * S], [0.02 * S, 0.96 * S]]);
        gg.fillStyle = ink(C.gold, 'print'); D.ell(gg, 0.24 * S, 1.22 * S, 0.09 * S, 0.09 * S);
      } else if (armProp === 'gong') {
        gg.fillStyle = ink(C.gold); D.ell(gg, dir * 0.26 * S, 0.72 * S, 0.28 * S, 0.28 * S);
        gg.fillStyle = ink(C.goldDeep, 'print'); D.ell(gg, dir * 0.26 * S, 0.72 * S, 0.12 * S, 0.12 * S);
      } else if (armProp === 'tablet' || armProp === 'scroll') {
        gg.fillStyle = ink(propCol);
        D.rect(gg, -0.12 * S, 0.50 * S, 0.24 * S, 0.56 * S, 0.05 * S);
        gg.fillStyle = ink(C.vermilion, 'print'); D.rect(gg, -0.08 * S, 0.64 * S, 0.16 * S, 0.08 * S);
      } else if (armProp === 'fan') {
        gg.fillStyle = ink(C.woodDark); D.rect(gg, -0.04 * S, 0.44 * S, 0.08 * S, 0.44 * S, 0.02 * S);
        gg.fillStyle = ink(propCol); D.ell(gg, 0, 1.06 * S, 0.34 * S, 0.38 * S);
        gg.fillStyle = ink(C.goldLight, 'print'); D.rect(gg, -0.03 * S, 0.72 * S, 0.06 * S, 0.52 * S);
      } else if (armProp === 'club' || armProp === 'staff') {
        gg.fillStyle = ink(propCol); D.rect(gg, -0.06 * S, 0.06 * S, 0.12 * S, 1.44 * S, 0.04 * S);
        gg.fillStyle = ink(C.gold); D.ell(gg, 0, 1.46 * S, 0.14 * S, 0.14 * S);
      } else if (armProp === 'ribbon') {
        gg.fillStyle = ink(propCol);
        D.poly(gg, [[-0.06 * S, 0.52 * S], [dir * 0.48 * S, 0.94 * S], [dir * 0.68 * S, 0.62 * S], [dir * 0.32 * S, 0.40 * S]]);
      } else if (armProp === 'silkBall') {
        gg.fillStyle = ink(C.vermilion); D.ell(gg, 0, 0.78 * S, 0.24 * S, 0.24 * S);
        gg.fillStyle = ink(C.goldLight); D.rect(gg, -0.22 * S, 0.74 * S, 0.44 * S, 0.08 * S);
        D.rect(gg, -0.04 * S, 0.56 * S, 0.08 * S, 0.44 * S);
      } else if (armProp === 'pipa') {
        gg.fillStyle = ink(C.ochre);
        D.ell(gg, 0.04 * S, 0.66 * S, 0.20 * S, 0.28 * S);
        D.rect(gg, -0.04 * S, 0.86 * S, 0.12 * S, 0.44 * S, 0.03 * S);
        gg.fillStyle = ink(C.woodDark, 'print'); D.rect(gg, 0, 0.52 * S, 0.04 * S, 0.70 * S);
      } else if (armProp === 'willow') {
        gg.fillStyle = ink('#f4efe4'); D.ell(gg, 0, 0.68 * S, 0.15 * S, 0.22 * S);
        gg.fillStyle = ink(C.sage); D.poly(gg, [[-0.04 * S, 0.82 * S], [0.28 * S, 1.28 * S], [0.10 * S, 1.32 * S], [-0.10 * S, 0.86 * S]]);
      } else if (armProp === 'trident') {
        gg.fillStyle = ink('#6c7b82');
        D.rect(gg, -0.05 * S, 0.14 * S, 0.10 * S, 1.24 * S, 0.03 * S);
        D.rect(gg, -0.24 * S, 1.18 * S, 0.48 * S, 0.09 * S, 0.03 * S);
        D.rect(gg, -0.24 * S, 1.18 * S, 0.08 * S, 0.34 * S, 0.03 * S);
        D.rect(gg,  0.16 * S, 1.18 * S, 0.08 * S, 0.34 * S, 0.03 * S);
      }
    }, { w: 1.75 * S, h: 1.75 * S, name: `arm_${name}` });

    const armMesh = pieceCard(paper, armPiece, { res: 1.0 });
    armMesh.position.y = -0.38 * S; // anchor shoulder pivot cleanly at (0, 0)
    armPivot.add(armMesh);
  }

  return {
    root,
    bodyPivot,
    armPivot,
    height: headY + headR * 2.1,
    /** Set lively puppet animation cleanly & deterministically. */
    pose({ bob = 0, swayZ = 0, bowX = 0, armZ = 0, yawY = 0, xOff = 0, zOff = 0 } = {}) {
      bodyPivot.position.set(xOff, bob, zOff);
      bodyPivot.rotation.set(bowX, yawY, swayZ);
      armPivot.rotation.z = armZ;
    },
  };
}

/**
 * Helper to build a cute flying/dangling 3D papercraft prop (glowing Ginseng Fruit, Crimson Silk Ball,
 * Dangling Paper Spider) used in lively character interactions!
 */
export function buildInteractiveProp(paper, kind, scale = 1.0) {
  const piece = P2.drawnPiece((gg, ink) => {
    if (kind === 'ginseng') {
      gg.fillStyle = ink('#f6d59a');
      D.ell(gg, 0, 0.34, 0.24, 0.28);
      D.ell(gg, 0, 0.68, 0.20, 0.20);
      gg.fillStyle = ink(C.pine); D.ell(gg, 0, 0.88, 0.16, 0.08);
      gg.fillStyle = ink(C.ink, 'print'); D.ell(gg, -0.06, 0.70, 0.03, 0.035); D.ell(gg, 0.06, 0.70, 0.03, 0.035);
    } else if (kind === 'silkBall') {
      // Tassels hanging cleanly below crimson embroidered silk ball
      gg.fillStyle = ink(C.gold); D.rect(gg, -0.07, 0.02, 0.14, 0.38, 0.04);
      gg.fillStyle = ink(C.vermilion); D.ell(gg, 0, 0.62, 0.34, 0.34);
      gg.fillStyle = ink(C.goldLight);
      D.rect(gg, -0.30, 0.56, 0.60, 0.11, 0.03);
      D.rect(gg, -0.055, 0.32, 0.11, 0.60, 0.03);
      gg.fillStyle = ink(C.cream, 'print'); D.ell(gg, 0, 0.62, 0.10, 0.10);
    } else if (kind === 'spider') {
      // Cute dangling paper spider + vertical silk thread
      gg.fillStyle = ink('#f4ead2'); D.rect(gg, -0.025, 0.54, 0.05, 1.40);
      gg.fillStyle = ink('#4c3024');
      D.ell(gg, 0, 0.42, 0.28, 0.24);
      D.ell(gg, 0, 0.18, 0.16, 0.14);
      for (const s of [-1, 1]) {
        D.rect(gg, s > 0 ? 0.16 : -0.52, 0.46, 0.36, 0.06, 0.02);
        D.rect(gg, s > 0 ? 0.16 : -0.50, 0.32, 0.34, 0.06, 0.02);
        D.rect(gg, s > 0 ? 0.14 : -0.44, 0.20, 0.30, 0.06, 0.02);
      }
      gg.fillStyle = ink(C.goldLight, 'print'); D.ell(gg, 0, 0.42, 0.10, 0.08);
    }
  }, { w: 1.35, h: kind === 'spider' ? 2.15 : 1.15, name: `prop_${kind}` });

  const m = pieceCard(paper, piece, { res: 1.0 });
  m.scale.setScalar(scale);
  return m;
}
