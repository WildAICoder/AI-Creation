import * as THREE from 'three';

/**
 * High-Detail Procedural PBR Canvas Textures for the Nordic Lofoten Fjord Scene:
 * 1. Snow-laden spruce bough frond (RGBA colour + matching bump height)
 * 2. Nordic vertical timber plank siding (diffuse multiplier + bump)
 * 3. Craggy alpine rock detail + normal map (sampled triplanar in world space)
 * 4. Wind-rippled winter snow normal map (sampled triplanar in world space)
 * 5. Soft warm streetlamp halo, chimney smoke wisp and shoreline mist sprites
 */

function makeSeededRand(seedInit = 12345) {
  let s = seedInit;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function heightGridToNormalTexture(grid, size, strength = 2.0, anisotropy = 4) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const data = img.data;

  const at = (x, y) => grid[((y + size) % size) * size + ((x + size) % size)];

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
      const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
      const len = Math.sqrt(dx * dx + dy * dy + 1.0);
      const idx = (y * size + x) * 4;
      data[idx] = Math.round(((-dx / len) * 0.5 + 0.5) * 255);
      data[idx + 1] = Math.round(((-dy / len) * 0.5 + 0.5) * 255);
      data[idx + 2] = Math.round(((1.0 / len) * 0.5 + 0.5) * 255);
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = anisotropy;
  return tex;
}

/**
 * Tileable multi-octave value noise. `freqX` / `freqY` allow anisotropic (wind-stretched) patterns.
 */
function createTileableNoiseGrid(size, freqX = 6, octaves = 4, seed = 42, ridged = false, freqY = freqX) {
  const grid = new Float32Array(size * size);

  const hash2 = (ix, iy, px, py) => {
    const x = ((ix % px) + px) % px;
    const y = ((iy % py) + py) % py;
    const n = Math.sin(x * 127.1 + y * 311.7 + seed * 17.3) * 43758.5453123;
    return n - Math.floor(n);
  };

  const smoothNoise = (u, v, px, py) => {
    const x = u * px;
    const y = v * py;
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy, px, py);
    const b = hash2(ix + 1, iy, px, py);
    const c = hash2(ix, iy + 1, px, py);
    const d = hash2(ix + 1, iy + 1, px, py);
    return (a * (1 - sx) + b * sx) * (1 - sy) + (c * (1 - sx) + d * sx) * sy;
  };

  let amp = 0.5;
  let px = freqX;
  let py = freqY;
  let norm = 0;
  for (let o = 0; o < octaves; o++) {
    for (let y = 0; y < size; y++) {
      const v = y / size;
      for (let x = 0; x < size; x++) {
        let n = smoothNoise(x / size, v, px, py);
        if (ridged) {
          n = 1.0 - Math.abs(n * 2.0 - 1.0);
          n = n * n;
        }
        grid[y * size + x] += n * amp;
      }
    }
    norm += amp;
    amp *= 0.52;
    px *= 2;
    py *= 2;
  }
  for (let i = 0; i < grid.length; i++) grid[i] /= norm;
  return grid;
}

/**
 * 1. Snow-Laden Nordic Spruce Bough Frond (1024x1024 RGBA + matching bump height)
 * UV orientation: v=0 (bottom of canvas) = inner trunk attach; v=1 (top of canvas) = outer bough tip.
 * Every bough is drawn as a twig skeleton, three depth layers of needles (deep evergreen -> frosted
 * tips) and a continuous pillowy snow ridge resting on top of each shoot, so the boughs read as
 * heavy with snow rather than as black cut-outs.
 */
export function createSpruceFrondTextures() {
  const size = 1024;
  const S = size / 512;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const c = colorCanvas.getContext('2d');
  const b = bumpCanvas.getContext('2d');

  c.clearRect(0, 0, size, size);
  b.fillStyle = '#000000';
  b.fillRect(0, 0, size, size);
  c.lineCap = 'round';
  b.lineCap = 'round';

  const rand = makeSeededRand(7741);
  const stemBase = { x: 256, y: 498 };
  const stemTip = { x: 256, y: 24 };

  // --- Bough skeleton: main stem + 14 pairs of side shoots (longest in the middle, drooping low down)
  const shoots = [];
  const nPairs = 14;
  for (let i = 0; i < nPairs; i++) {
    const f = i / (nPairs - 1);
    const yAttach = stemBase.y - f * (stemBase.y - stemTip.y - 20);
    const env = Math.pow(Math.sin(Math.PI * (0.10 + 0.82 * f)), 0.75);
    const len = 192 * env * (0.88 + rand() * 0.22);
    for (const side of [-1, 1]) {
      const ang = -Math.PI / 2 + side * (1.12 - 0.52 * f + (rand() - 0.5) * 0.16);
      shoots.push({
        x0: 256,
        y0: yAttach,
        x1: 256 + Math.cos(ang) * len,
        y1: yAttach + Math.sin(ang) * len,
        f,
        env,
        len,
      });
    }
  }

  // --- Woody twigs
  const twig = (x0, y0, x1, y1, w) => {
    for (const [ctx, style] of [
      [c, 'rgb(38, 28, 22)'],
      [b, 'rgb(88, 88, 88)'],
    ]) {
      ctx.strokeStyle = style;
      ctx.lineWidth = w * S;
      ctx.beginPath();
      ctx.moveTo(x0 * S, y0 * S);
      ctx.lineTo(x1 * S, y1 * S);
      ctx.stroke();
    }
  };
  twig(stemBase.x, stemBase.y, stemTip.x, stemTip.y, 7);
  for (const sh of shoots) twig(sh.x0, sh.y0, sh.x1, sh.y1, 3.4);

  // --- Needles: three depth layers painted back to front
  function needles(x0, y0, x1, y1, baseLen, density, layer) {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const segLen = Math.hypot(dx, dy);
    const dir = Math.atan2(dy, dx);
    const steps = Math.max(6, Math.floor(segLen * density));

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const px = x0 + dx * t;
      const py = y0 + dy * t;
      const taper = 1.0 - t * 0.38;

      for (const side of [-1, 1]) {
        const ang = dir + side * (0.50 + rand() * 0.45);
        const nLen = baseLen * taper * (0.70 + rand() * 0.55);
        const ex = px + Math.cos(ang) * nLen;
        const ey = py + Math.sin(ang) * nLen;
        const g = Math.floor(rand() * 16);

        if (layer === 0) {
          c.strokeStyle = `rgb(${12 + g}, ${38 + g}, ${28 + g})`;
          c.lineWidth = (2.6 + rand() * 1.6) * S;
          b.strokeStyle = 'rgb(70,70,70)';
          b.lineWidth = 3.0 * S;
        } else if (layer === 1) {
          c.strokeStyle = `rgb(${22 + g}, ${64 + g}, ${44 + g})`;
          c.lineWidth = (2.0 + rand() * 1.3) * S;
          b.strokeStyle = 'rgb(108,108,108)';
          b.lineWidth = 2.2 * S;
        } else {
          c.strokeStyle = `rgb(${64 + g}, ${112 + g}, ${86 + g})`;
          c.lineWidth = (1.1 + rand() * 0.8) * S;
          b.strokeStyle = 'rgb(140,140,140)';
          b.lineWidth = 1.3 * S;
        }

        c.beginPath();
        c.moveTo(px * S, py * S);
        c.lineTo(ex * S, ey * S);
        c.stroke();
        b.beginPath();
        b.moveTo(px * S, py * S);
        b.lineTo(ex * S, ey * S);
        b.stroke();
      }
    }
  }

  for (let layer = 0; layer < 3; layer++) {
    const density = [0.40, 0.26, 0.10][layer];
    needles(stemBase.x, stemBase.y, stemTip.x, stemTip.y + 10, [30, 25, 17][layer], density, layer);
    for (const sh of shoots) {
      needles(sh.x0, sh.y0, sh.x1, sh.y1, [24, 20, 14][layer] + (1 - sh.f) * 9, density, layer);
    }
  }

  // --- Pillowy snow ridge resting on top of every shoot
  function snowBand(x0, y0, x1, y1, r0, r1, startT = 0.10, endT = 0.95) {
    const len = Math.hypot(x1 - x0, y1 - y0);
    const steps = Math.max(4, Math.ceil(len / (Math.max(r0, r1) * 0.40)));
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const t = startT + (endT - startT) * u;
      const taper = Math.sin(Math.PI * (0.06 + 0.88 * u));
      const r = (r0 + (r1 - r0) * u) * (0.30 + 0.70 * taper) * (0.84 + rand() * 0.30);
      const px = (x0 + (x1 - x0) * t) * S;
      const py = (y0 + (y1 - y0) * t) * S;
      const rr = r * S;

      // Cool shadowed underside
      c.fillStyle = 'rgba(108, 138, 182, 0.96)';
      c.beginPath();
      c.arc(px, py + rr * 0.44, rr, 0, Math.PI * 2);
      c.fill();
      // Snow body
      c.fillStyle = 'rgba(202, 220, 244, 0.98)';
      c.beginPath();
      c.arc(px, py, rr * 0.92, 0, Math.PI * 2);
      c.fill();
      // Bright frosty crest
      c.fillStyle = 'rgba(248, 252, 255, 1.0)';
      c.beginPath();
      c.arc(px, py - rr * 0.30, rr * 0.60, 0, Math.PI * 2);
      c.fill();

      b.fillStyle = 'rgb(240,240,240)';
      b.beginPath();
      b.arc(px, py, rr, 0, Math.PI * 2);
      b.fill();
    }
  }

  snowBand(stemBase.x, stemBase.y, stemTip.x, stemTip.y, 9.5, 4.0, 0.12, 0.97);
  for (const sh of shoots) {
    // Leave a few shoots bare so the snow load looks wind-sculpted rather than painted on
    if (sh.f < 0.05 || rand() < 0.16) continue;
    const load = 0.72 + rand() * 0.56;
    snowBand(sh.x0, sh.y0, sh.x1, sh.y1, (8.0 + 6.5 * sh.env) * load, (4.2 + 2.2 * sh.env) * load, 0.14, 0.95);
  }

  // --- A few needle tips poking back through the snow for a natural, un-painted edge
  for (const sh of shoots) {
    const count = 5 + Math.floor(rand() * 5);
    for (let i = 0; i < count; i++) {
      const t = 0.18 + rand() * 0.74;
      const px = sh.x0 + (sh.x1 - sh.x0) * t;
      const py = sh.y0 + (sh.y1 - sh.y0) * t;
      const dir = Math.atan2(sh.y1 - sh.y0, sh.x1 - sh.x0);
      const side = rand() > 0.5 ? 1 : -1;
      const ang = dir + side * (0.7 + rand() * 0.5);
      const nLen = 7 + rand() * 9;
      const g = Math.floor(rand() * 16);
      c.strokeStyle = `rgb(${22 + g}, ${62 + g}, ${50 + g})`;
      c.lineWidth = (1.3 + rand() * 0.9) * S;
      c.beginPath();
      c.moveTo(px * S, py * S);
      c.lineTo((px + Math.cos(ang) * nLen) * S, (py + Math.sin(ang) * nLen) * S);
      c.stroke();
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

/**
 * 2. High-Detail Nordic Vertical Timber Plank Siding (1024x1024 diffuse + tangent normal + roughness maps)
 * Features organic wood-fiber grain, subtle knots, horizontal board butt-joints, beveled plank seams,
 * and wrought iron nail heads for crisp close-up architectural realism.
 */
export function createWoodPlankTextures() {
  const size = 1024;
  const diffCanvas = document.createElement('canvas');
  diffCanvas.width = size;
  diffCanvas.height = size;
  const dCtx = diffCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  const heightGrid = new Float32Array(size * size);
  heightGrid.fill(0.76);

  const rand = makeSeededRand(4411);
  const nPlanks = 14;
  const plankW = size / nPlanks;

  for (let p = 0; p < nPlanks; p++) {
    const x0 = Math.floor(p * plankW);
    const x1 = Math.floor((p + 1) * plankW);
    const pw = x1 - x0;

    // Natural per-board pigment & aging variation (never sterile flat paint!)
    const baseTone = 210 + Math.floor((rand() - 0.5) * 44);
    const warmShift = Math.floor((rand() - 0.5) * 10);
    dCtx.fillStyle = `rgb(${Math.min(255, baseTone + warmShift)}, ${Math.max(0, baseTone - 5)}, ${Math.max(0, baseTone - 12)})`;
    dCtx.fillRect(x0, 0, pw, size);

    const roughBase = 198 + Math.floor((rand() - 0.5) * 32);
    rCtx.fillStyle = `rgb(${roughBase},${roughBase},${roughBase})`;
    rCtx.fillRect(x0, 0, pw, size);

    // Subtle vertical height dome per plank + recessed V-groove edge in heightGrid
    const boardHeight = 0.72 + rand() * 0.14;
    for (let y = 0; y < size; y++) {
      const row = y * size;
      for (let x = x0; x < x1; x++) {
        const u = (x - x0) / pw;
        let h = boardHeight;
        // Deep bevel groove at left/right seam of each vertical board
        if (x - x0 < 5) h = 0.12 + ((x - x0) / 5) * 0.58;
        else if (x1 - 1 - x < 3) h = 0.25 + ((x1 - 1 - x) / 3) * 0.45;
        // Fine continuous wood grain ridges
        const grain =
          Math.sin(u * 28.0 + p * 3.7 + Math.sin(y * 0.014 + p) * 1.4) * 0.045 +
          Math.sin(u * 65.0 + y * 0.02 + p * 7.1) * 0.022;
        heightGrid[row + x] = Math.max(0.05, Math.min(1.0, h + grain));
      }
    }

    // Fine organic wood fiber streaks
    for (let g = 0; g < 34; g++) {
      const gx = x0 + 5 + rand() * Math.max(4, pw - 10);
      const alpha = 0.04 + rand() * 0.09;
      dCtx.strokeStyle = rand() > 0.45 ? `rgba(26,16,8,${alpha})` : `rgba(255,248,234,${alpha * 0.55})`;
      dCtx.lineWidth = 0.9 + rand() * 1.8;
      dCtx.beginPath();
      dCtx.moveTo(gx, 0);
      dCtx.bezierCurveTo(gx + (rand() - 0.5) * 8, size * 0.33, gx + (rand() - 0.5) * 8, size * 0.66, gx, size);
      dCtx.stroke();
    }

    // Occasional subtle wood knots
    const nKnots = rand() > 0.45 ? 1 : 0;
    for (let k = 0; k < nKnots; k++) {
      const kx = x0 + pw * (0.28 + rand() * 0.44);
      const ky = size * (0.12 + rand() * 0.76);
      const krx = 3.5 + rand() * 3.5;
      const kry = krx * (1.8 + rand() * 1.0);
      dCtx.fillStyle = 'rgba(28, 16, 8, 0.36)';
      dCtx.beginPath();
      dCtx.ellipse(kx, ky, krx, kry, 0, 0, Math.PI * 2);
      dCtx.fill();
      dCtx.strokeStyle = 'rgba(22, 12, 6, 0.24)';
      dCtx.lineWidth = 1.4;
      dCtx.beginPath();
      dCtx.ellipse(kx, ky, krx * 1.7, kry * 1.5, 0, 0, Math.PI * 2);
      dCtx.stroke();
    }

    // Occasional staggered horizontal plank butt-joint + tiny twin nail dimples
    if (p % 2 === 0) {
      const jy = Math.floor(size * (0.22 + ((p * 0.31) % 0.58)));
      dCtx.fillStyle = 'rgba(14, 9, 5, 0.62)';
      dCtx.fillRect(x0 + 4, jy, pw - 6, 3);
      for (let dy = -1; dy <= 2; dy++) {
        const yy = (jy + dy + size) % size;
        for (let x = x0 + 4; x < x1 - 2; x++) heightGrid[yy * size + x] *= 0.38;
      }
      // Two tiny nail heads just above & below the joint
      dCtx.fillStyle = 'rgba(20, 16, 14, 0.55)';
      for (const ny of [jy - 9, jy + 11]) {
        dCtx.beginPath();
        dCtx.arc(x0 + pw * 0.32, (ny + size) % size, 1.8, 0, Math.PI * 2);
        dCtx.arc(x0 + pw * 0.68, (ny + size) % size, 1.8, 0, Math.PI * 2);
        dCtx.fill();
      }
    }

    // Crisp recessed shadow groove & subtle beveled highlight catch along each plank seam
    dCtx.fillStyle = 'rgba(10, 6, 4, 0.88)';
    dCtx.fillRect(x0, 0, 4.5, size);
    dCtx.fillStyle = 'rgba(255, 246, 228, 0.18)';
    dCtx.fillRect(x0 + 4.5, 0, 2.5, size);
    rCtx.fillStyle = 'rgb(245,245,245)';
    rCtx.fillRect(x0, 0, 5.0, size);
  }

  const map = new THREE.CanvasTexture(diffCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const normalMap = heightGridToNormalTexture(heightGrid, size, 4.2, 8);

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.anisotropy = 4;

  return { map, normalMap, roughnessMap };
}

/**
 * 3. Craggy Alpine Rock Detail (ridged crags + cracks + strata) + Normal Map (512x512, tileable)
 * Sampled triplanar in world space by the terrain enhancer, so it needs no UVs.
 */
export function createCraggyRockTextures() {
  const size = 512;
  const ridge = createTileableNoiseGrid(size, 5, 5, 711, true);
  const cracks = createTileableNoiseGrid(size, 9, 4, 1303, true);
  const micro = createTileableNoiseGrid(size, 20, 3, 919, false);

  const combined = new Float32Array(size * size);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      // Tileable horizontal strata (6 bands) bent by the crag field
      const strata = 0.5 + 0.5 * Math.sin((y / size) * Math.PI * 2 * 6 + ridge[i] * 9.0);
      const h = ridge[i] * 0.52 + cracks[i] * 0.24 + micro[i] * 0.19 + strata * 0.05;
      combined[i] = h;

      const v = Math.min(255, Math.floor(40 + h * 235));
      img.data[i * 4] = Math.max(0, v - 5);
      img.data[i * 4 + 1] = v;
      img.data[i * 4 + 2] = Math.min(255, v + 9);
      img.data[i * 4 + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.NoColorSpace;
  map.anisotropy = 8;

  const normalMap = heightGridToNormalTexture(combined, size, 5.0, 8);
  return { map, normalMap };
}

/**
 * 4. Wind-Rippled Winter Snow Normal Map (512x512, tileable)
 * Combines broad drifts, wind-stretched sastrugi ridges and fine crystalline grain.
 */
export function createSnowNormalTexture() {
  const size = 512;
  const drift = createTileableNoiseGrid(size, 4, 4, 307, false);
  const sastrugi = createTileableNoiseGrid(size, 3, 3, 577, false, 11);
  const grain = createTileableNoiseGrid(size, 26, 2, 811, false);

  const combined = new Float32Array(size * size);
  for (let i = 0; i < size * size; i++) {
    combined[i] = drift[i] * 0.50 + sastrugi[i] * 0.32 + grain[i] * 0.18;
  }
  return heightGridToNormalTexture(combined, size, 2.6, 8);
}

/**
 * 5. Soft Warm Streetlamp Halo, Chimney Smoke Puff & Shoreline Mist Sprites
 */
export function createGlowSpriteTexture(
  innerColor = 'rgba(255,228,175,0.92)',
  midColor = 'rgba(255,168,76,0.34)'
) {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
  g.addColorStop(0.0, innerColor);
  g.addColorStop(0.28, midColor);
  g.addColorStop(0.65, 'rgba(255,140,45,0.08)');
  g.addColorStop(1.0, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSmokeTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  g.addColorStop(0.0, 'rgba(185,205,225,0.45)');
  g.addColorStop(0.5, 'rgba(140,165,190,0.18)');
  g.addColorStop(1.0, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Soft horizontally-stretched mist bank sprite (shoreline haze at the mountain feet).
 */
export function createMistTexture() {
  const w = 256;
  const h = 128;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const rand = makeSeededRand(5150);

  ctx.clearRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) {
    const cx = w * (0.14 + rand() * 0.72);
    const cy = h * (0.46 + rand() * 0.22);
    const rx = w * (0.10 + rand() * 0.16);
    const ry = h * (0.14 + rand() * 0.16);
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx);
    g.addColorStop(0.0, 'rgba(255,255,255,0.16)');
    g.addColorStop(0.55, 'rgba(255,255,255,0.06)');
    g.addColorStop(1.0, 'rgba(255,255,255,0.0)');
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1.0, ry / rx);
    ctx.translate(-cx, -cy);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Build & cache the full procedural texture bundle once.
 */
export function createProceduralTextureBundle() {
  const frond = createSpruceFrondTextures();
  return {
    spruceFrond: frond.map,
    spruceFrondBump: frond.bumpMap,
    wood: createWoodPlankTextures(),
    rock: createCraggyRockTextures(),
    snowNormal: createSnowNormalTexture(),
    lampHalo: createGlowSpriteTexture(),
    smoke: createSmokeTexture(),
    mist: createMistTexture(),
  };
}
