import * as THREE from 'three';

function createRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * 绘制参考图同款暗朱红色复古日式站牌「稲荷前 / 七国山行 / バス停」(1024x1024)
 */
export function createBusStopSignFrontTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rng = createRng(40119);

  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.49;

  // 1. 暗朱红色复古珐琅底色
  const bgGrad = ctx.createRadialGradient(cx, cy - r * 0.2, 30, cx, cy, r);
  bgGrad.addColorStop(0, '#9a2a24');
  bgGrad.addColorStop(0.75, '#82201c');
  bgGrad.addColorStop(1, '#581512');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, size, size);

  // 轻微水渍老化纹理
  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(42, 12, 10, 0.08)' : 'rgba(220, 145, 110, 0.05)';
    ctx.beginPath();
    ctx.ellipse(rng() * size, rng() * size, 8 + rng() * 40, 12 + rng() * 80, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. 白色外环线与两条水平白分割线
  ctx.beginPath();
  ctx.arc(cx, cy, r - 24, 0, Math.PI * 2);
  ctx.lineWidth = 10;
  ctx.strokeStyle = 'rgba(242, 236, 218, 0.88)';
  ctx.stroke();

  const splitTopY = cy - r * 0.30;
  const splitBotY = cy + r * 0.34;
  ctx.strokeStyle = 'rgba(242, 236, 218, 0.85)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.90, splitTopY);
  ctx.lineTo(cx + r * 0.90, splitTopY);
  ctx.moveTo(cx - r * 0.88, splitBotY);
  ctx.lineTo(cx + r * 0.88, splitBotY);
  ctx.stroke();

  // 3. 白色文字排版：七国山行（上）、稲荷前（中）、バス停（下）
  const serifStack = '"Yu Mincho", "MS Mincho", "NSimSun", "SimSun", serif';
  const gothicStack = '"Yu Gothic", "SimHei", "Microsoft YaHei", sans-serif';

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f4efe0';

  ctx.font = `700 66px ${gothicStack}`;
  ctx.fillText('七国山行', cx, cy - r * 0.55);

  ctx.font = `700 185px ${serifStack}`;
  ctx.fillText('稲荷前', cx, cy + r * 0.03);

  ctx.font = `700 64px ${gothicStack}`;
  ctx.fillStyle = 'rgba(242, 236, 218, 0.85)';
  ctx.fillText('バス停', cx, cy + r * 0.58);

  // 4. 外周微锈与雨水旧化斑点
  for (let i = 0; i < 65; i++) {
    const a = rng() * Math.PI * 2;
    const dist = r * (0.82 + rng() * 0.16);
    ctx.fillStyle = `rgba(68, 28, 16, ${0.28 + rng() * 0.36})`;
    ctx.beginPath();
    ctx.ellipse(
      cx + Math.cos(a) * dist,
      cy + Math.sin(a) * dist,
      6 + rng() * 22,
      6 + rng() * 18,
      rng() * Math.PI,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * 站牌背面暗朱红铁皮贴图
 */
export function createBusStopSignBackTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rng = createRng(9931);

  ctx.fillStyle = '#5e1a18';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 120; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(92, 46, 24, 0.24)' : 'rgba(26, 12, 12, 0.26)';
    ctx.beginPath();
    ctx.ellipse(rng() * size, rng() * size, 6 + rng() * 24, 8 + rng() * 34, rng() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 站牌中段竖版日式时刻表铁牌贴图 (512x768)
 */
export function createTimetableTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const rng = createRng(7712);

  ctx.fillStyle = '#d6cfb9';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#6a3822';
  ctx.lineWidth = 28;
  ctx.strokeRect(10, 10, w - 20, h - 20);

  ctx.strokeStyle = '#2b2d29';
  ctx.lineWidth = 5;
  ctx.strokeRect(38, 38, w - 76, h - 76);

  ctx.fillStyle = '#222522';
  ctx.font = '700 32px "Yu Mincho", "SimSun", serif';
  ctx.textAlign = 'center';
  ctx.fillText('時刻表 · 稲荷前', w / 2, 84);

  ctx.beginPath();
  ctx.moveTo(38, 112);
  ctx.lineTo(w - 38, 112);
  ctx.stroke();

  const cols = 4;
  const rows = 13;
  const left = 50;
  const top = 126;
  const gridW = w - 100;
  const gridH = h - 182;
  const colW = gridW / cols;
  const rowH = gridH / rows;

  ctx.strokeStyle = 'rgba(38, 42, 39, 0.65)';
  ctx.lineWidth = 2.5;
  for (let c = 1; c < cols; c++) {
    ctx.beginPath();
    ctx.moveTo(left + c * colW, top);
    ctx.lineTo(left + c * colW, top + gridH);
    ctx.stroke();
  }
  for (let r = 1; r < rows; r++) {
    ctx.beginPath();
    ctx.moveTo(left, top + r * rowH);
    ctx.lineTo(left + gridW, top + r * rowH);
    ctx.stroke();
  }

  ctx.font = '600 20px monospace';
  ctx.textAlign = 'left';
  for (let r = 0; r < rows; r++) {
    const hour = 6 + r;
    ctx.fillStyle = '#252825';
    ctx.fillText(`${String(hour).padStart(2, ' ')}`, left + 12, top + (r + 0.65) * rowH);
    for (let c = 1; c < cols; c++) {
      if (rng() > 0.24) {
        const min = Math.floor(rng() * 59);
        ctx.fillText(`${String(min).padStart(2, '0')}`, left + c * colW + 16, top + (r + 0.65) * rowH);
      }
    }
  }

  for (let i = 0; i < 65; i++) {
    const x = rng() * w;
    const y = rng() * h;
    ctx.fillStyle = `rgba(110, 62, 30, ${0.08 + rng() * 0.20})`;
    ctx.beginPath();
    ctx.ellipse(x, y, 6 + rng() * 20, 8 + rng() * 26, rng() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * 深棕锈蚀立柱贴图
 */
export function createRustedPoleTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const rng = createRng(5123);

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#5a4a42');
  grad.addColorStop(0.55, '#4b3b34');
  grad.addColorStop(1, '#3b2b24');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 120; i++) {
    ctx.fillStyle = rng() < 0.5 ? 'rgba(112, 58, 28, 0.28)' : 'rgba(32, 26, 24, 0.26)';
    ctx.fillRect(rng() * w, rng() * h, 3 + rng() * 14, 16 + rng() * 80);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 风化苔藓水泥底座贴图
 */
export function createConcreteTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rng = createRng(8241);

  ctx.fillStyle = '#6c6f6a';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 800; i++) {
    const v = 80 + Math.floor(rng() * 45);
    ctx.fillStyle = `rgba(${v}, ${v + 2}, ${v - 2}, ${0.14 + rng() * 0.2})`;
    ctx.fillRect(rng() * size, rng() * size, 3 + rng() * 12, 3 + rng() * 10);
  }

  const mossGrad = ctx.createLinearGradient(0, size * 0.65, 0, size);
  mossGrad.addColorStop(0, 'rgba(36, 54, 30, 0)');
  mossGrad.addColorStop(1, 'rgba(32, 48, 26, 0.72)');
  ctx.fillStyle = mossGrad;
  ctx.fillRect(0, size * 0.65, size, size * 0.35);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
