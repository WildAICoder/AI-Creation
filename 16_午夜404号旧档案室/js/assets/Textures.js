// 程序化材质与谜题专用贴图 —— 全部由内存 <canvas> 实时绘制，零外部图片依赖
import * as THREE from 'three';

export const FONT_SERIF = '"SimSun","Songti SC","Noto Serif CJK SC","Source Han Serif SC","STSong",serif';
export const FONT_KAI = '"KaiTi","STKaiti","Kaiti SC","楷体",serif';
export const FONT_SANS = '"Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif';

// ---------- 工具 ----------
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mk(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function toTex(canvas, { repeat = null, srgb = true } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  t.anisotropy = 4;
  return t;
}

function poly(g, cx, cy, r, rand, n = 9) {
  g.beginPath();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rr = r * (0.55 + rand() * 0.65);
    const x = cx + Math.cos(a) * rr;
    const y = cy + Math.sin(a) * rr;
    if (i) g.lineTo(x, y);
    else g.moveTo(x, y);
  }
  g.closePath();
}

function star(g, cx, cy, r, color) {
  g.fillStyle = color;
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.42;
    const x = cx + Math.cos(a) * rr;
    const y = cy + Math.sin(a) * rr;
    if (i) g.lineTo(x, y);
    else g.moveTo(x, y);
  }
  g.closePath();
  g.fill();
}

function wrapText(g, text, x, y, maxW, lh) {
  let line = '';
  let lines = 0;
  for (const ch of text) {
    const t = line + ch;
    if (g.measureText(t).width > maxW && line) {
      g.fillText(line, x, y + lines * lh);
      lines++;
      line = ch;
    } else {
      line = t;
    }
  }
  if (line) {
    g.fillText(line, x, y + lines * lh);
    lines++;
  }
  return lines;
}

function yellowing(g, W, H, rand, n = 30, alpha = 0.05) {
  for (let i = 0; i < n; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const r = 20 + rand() * 90;
    g.fillStyle = `rgba(${110 + rand() * 40},${80 + rand() * 30},${30 + rand() * 30},${alpha * (0.5 + rand())})`;
    g.beginPath();
    g.ellipse(x, y, r, r * (0.5 + rand() * 0.7), rand() * 3.14, 0, Math.PI * 2);
    g.fill();
  }
}

// ---------- 建筑材质 ----------
function drawWall(rand) {
  const W = 512;
  const H = 1024;
  const c = mk(W, H);
  const g = c.getContext('2d');
  const skirtY = Math.round(H * (1 - 1.3 / 3.2)); // 草绿墙裙高 1.3m

  // 上半：斑驳白灰墙
  const grad = g.createLinearGradient(0, 0, 0, skirtY);
  grad.addColorStop(0, '#a39c86');
  grad.addColorStop(0.35, '#bdb6a1');
  grad.addColorStop(1, '#b3ac97');
  g.fillStyle = grad;
  g.fillRect(0, 0, W, skirtY);

  const blob = (x, y, rx, ry, rot, color) => {
    g.fillStyle = color;
    for (const ox of [-W, 0, W]) {
      g.beginPath();
      g.ellipse(x + ox, y, rx, ry, rot, 0, Math.PI * 2);
      g.fill();
    }
  };
  for (let i = 0; i < 200; i++) {
    const r = 8 + rand() * 46;
    const a = 0.02 + rand() * 0.04;
    blob(
      rand() * W,
      rand() * skirtY,
      r,
      r * (0.5 + rand() * 0.7),
      rand() * 3.14,
      `rgba(${(100 + rand() * 40) | 0},${(88 + rand() * 30) | 0},${(64 + rand() * 26) | 0},${a})`
    );
  }
  // 顶部水渍（水平方向环绕，避免贴图接缝）
  for (let i = 0; i < 9; i++) {
    const x = rand() * W;
    const w = 5 + rand() * 22;
    const len = 120 + rand() * 420;
    const gg = g.createLinearGradient(0, 0, 0, len);
    gg.addColorStop(0, 'rgba(74,64,46,0.24)');
    gg.addColorStop(1, 'rgba(74,64,46,0)');
    g.fillStyle = gg;
    for (const ox of [-W, 0, W]) g.fillRect(x + ox, 0, w, len);
  }
  // 剥落
  for (let i = 0; i < 16; i++) {
    const x = rand() * W;
    const y = 40 + rand() * (skirtY - 90);
    const r = 12 + rand() * 34;
    const seed = (rand() * 1e6) | 0;
    for (const ox of [-W, 0, W]) {
      const pr = rng(seed);
      g.fillStyle = 'rgba(214,209,194,0.5)';
      poly(g, x + ox, y, r, pr, 9);
      g.fill();
      g.strokeStyle = 'rgba(90,82,64,0.25)';
      g.lineWidth = 1;
      g.stroke();
    }
  }
  // 裂纹
  g.strokeStyle = 'rgba(60,52,40,0.35)';
  g.lineWidth = 1;
  for (let i = 0; i < 7; i++) {
    let x = rand() * W;
    let y = rand() * skirtY * 0.7;
    g.beginPath();
    g.moveTo(x, y);
    for (let k = 0; k < 8; k++) {
      x += (rand() - 0.5) * 30;
      y += 10 + rand() * 22;
      g.lineTo(x, y);
    }
    g.stroke();
  }

  // 黑红分界线
  g.fillStyle = '#8e2b20';
  g.fillRect(0, skirtY - 22, W, 11);
  g.fillStyle = '#171512';
  g.fillRect(0, skirtY - 11, W, 11);
  g.fillStyle = 'rgba(255,255,255,0.08)';
  g.fillRect(0, skirtY - 23, W, 2);

  // 下半：草绿油漆墙裙
  const gg = g.createLinearGradient(0, skirtY, 0, H);
  gg.addColorStop(0, '#5d7b50');
  gg.addColorStop(1, '#486240');
  g.fillStyle = gg;
  g.fillRect(0, skirtY, W, H - skirtY);
  for (let i = 0; i < 120; i++) {
    const r = 6 + rand() * 40;
    blob(
      rand() * W,
      skirtY + rand() * (H - skirtY),
      r,
      r * (0.4 + rand() * 0.8),
      rand() * 3.14,
      `rgba(${(30 + rand() * 30) | 0},${(50 + rand() * 30) | 0},${(30 + rand() * 20) | 0},${0.04 + rand() * 0.06})`
    );
  }
  for (let i = 0; i < 26; i++) {
    const x = rand() * W;
    const y = skirtY + 10 + rand() * (H - skirtY - 20);
    const r = 4 + rand() * 14;
    g.fillStyle = 'rgba(210,204,186,0.55)';
    poly(g, x, y, r, rand, 7);
    g.fill();
  }
  g.strokeStyle = 'rgba(220,230,210,0.12)';
  for (let i = 0; i < 30; i++) {
    const x = rand() * W;
    const y = skirtY + rand() * (H - skirtY);
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (rand() - 0.5) * 60, y + (rand() - 0.5) * 16);
    g.stroke();
  }
  const bg = g.createLinearGradient(0, H - 90, 0, H);
  bg.addColorStop(0, 'rgba(20,18,14,0)');
  bg.addColorStop(1, 'rgba(20,18,14,0.45)');
  g.fillStyle = bg;
  g.fillRect(0, H - 90, W, 90);
  return c;
}

function drawFloor(rand) {
  const S = 1024;
  const c = mk(S, S);
  const g = c.getContext('2d');
  g.fillStyle = '#73776b';
  g.fillRect(0, 0, S, S);
  const pal = ['#e8e5d8', '#cbc4ad', '#3b3f37', '#8b8f7b', '#b8a988', '#4a5045', '#d9d5c7', '#6d7265'];
  for (let i = 0; i < 7000; i++) {
    const x = rand() * S;
    const y = rand() * S;
    const s = 1 + rand() * 4.2;
    g.fillStyle = pal[(rand() * pal.length) | 0];
    g.globalAlpha = 0.5 + rand() * 0.45;
    g.beginPath();
    g.ellipse(x, y, s, s * (0.5 + rand() * 0.8), rand() * 3.14, 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 1;
  // 分格铜条（每格 0.5m）
  for (let i = 0; i <= 4; i++) {
    const p = i * 256;
    g.fillStyle = 'rgba(52,48,38,0.9)';
    g.fillRect(p - 3, 0, 6, S);
    g.fillRect(0, p - 3, S, 6);
    g.fillStyle = 'rgba(190,170,110,0.35)';
    g.fillRect(p - 1, 0, 2, S);
    g.fillRect(0, p - 1, S, 2);
  }
  for (let i = 0; i < 40; i++) {
    const r = 20 + rand() * 90;
    g.fillStyle = `rgba(30,28,22,${0.03 + rand() * 0.05})`;
    g.beginPath();
    g.ellipse(rand() * S, rand() * S, r, r * (0.5 + rand() * 0.6), rand() * 3.14, 0, Math.PI * 2);
    g.fill();
  }
  return c;
}

function drawCeiling(rand) {
  const S = 512;
  const c = mk(S, S);
  const g = c.getContext('2d');
  g.fillStyle = '#c7c0a4';
  g.fillRect(0, 0, S, S);
  yellowing(g, S, S, rand, 40, 0.06);
  for (let i = 0; i < 6; i++) {
    const x = rand() * S;
    const y = rand() * S;
    const r = 30 + rand() * 80;
    g.strokeStyle = 'rgba(90,74,40,0.22)';
    g.lineWidth = 2;
    g.beginPath();
    g.ellipse(x, y, r, r * 0.7, rand() * 3, 0, Math.PI * 2);
    g.stroke();
  }
  g.strokeStyle = 'rgba(70,62,44,0.4)';
  g.lineWidth = 2;
  g.strokeRect(1, 1, S - 2, S - 2);
  return c;
}

function drawDarkFloor(rand) {
  const S = 512;
  const c = mk(S, S);
  const g = c.getContext('2d');
  g.fillStyle = '#4b4d48';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 3500; i++) {
    const v = 40 + rand() * 60;
    g.fillStyle = `rgba(${v},${v},${v - 6},${0.15 + rand() * 0.25})`;
    g.fillRect(rand() * S, rand() * S, 1 + rand() * 2, 1 + rand() * 2);
  }
  for (let i = 0; i < 24; i++) {
    const r = 20 + rand() * 80;
    g.fillStyle = `rgba(18,18,16,${0.05 + rand() * 0.08})`;
    g.beginPath();
    g.ellipse(rand() * S, rand() * S, r, r * (0.5 + rand() * 0.7), rand() * 3.14, 0, Math.PI * 2);
    g.fill();
  }
  g.strokeStyle = 'rgba(20,20,18,0.4)';
  g.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    let x = rand() * S;
    let y = rand() * S;
    g.beginPath();
    g.moveTo(x, y);
    for (let k = 0; k < 7; k++) {
      x += (rand() - 0.5) * 70;
      y += (rand() - 0.5) * 70;
      g.lineTo(x, y);
    }
    g.stroke();
  }
  return c;
}

// ---------- 家具材质 ----------
function drawCabinet(rand) {
  const S = 512;
  const c = mk(S, S);
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, S);
  grad.addColorStop(0, '#587a55');
  grad.addColorStop(1, '#3f5a3e');
  g.fillStyle = grad;
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 2600; i++) {
    g.fillStyle = `rgba(${rand() < 0.5 ? '255,255,255' : '0,0,0'},${0.02 + rand() * 0.04})`;
    g.fillRect(rand() * S, rand() * S, 1 + rand() * 2, 1 + rand() * 2);
  }
  for (let i = 0; i < 26; i++) {
    const r = 3 + rand() * 16;
    g.fillStyle = `rgba(${(120 + rand() * 50) | 0},${(60 + rand() * 30) | 0},${(30 + rand() * 20) | 0},${0.25 + rand() * 0.4})`;
    poly(g, rand() * S, rand() * S, r, rand, 8);
    g.fill();
  }
  g.strokeStyle = 'rgba(210,225,205,0.16)';
  g.lineWidth = 1;
  for (let i = 0; i < 40; i++) {
    const x = rand() * S;
    const y = rand() * S;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (rand() - 0.5) * 90, y + (rand() - 0.5) * 30);
    g.stroke();
  }
  return c;
}

function drawDrawer(rand, label) {
  const W = 512;
  const H = 320;
  const c = mk(W, H);
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#5f835b');
  grad.addColorStop(1, '#466343');
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 1200; i++) {
    g.fillStyle = `rgba(${rand() < 0.5 ? '255,255,255' : '0,0,0'},${0.02 + rand() * 0.04})`;
    g.fillRect(rand() * W, rand() * H, 1 + rand() * 2, 1 + rand() * 2);
  }
  g.strokeStyle = 'rgba(20,32,20,0.55)';
  g.lineWidth = 6;
  g.strokeRect(14, 14, W - 28, H - 28);
  g.strokeStyle = 'rgba(200,225,195,0.14)';
  g.lineWidth = 2;
  g.strokeRect(20, 20, W - 40, H - 40);
  // 标签卡
  const cw = 230;
  const ch = 84;
  const cx = (W - cw) / 2;
  const cy = 42;
  g.fillStyle = '#dcd5be';
  g.fillRect(cx, cy, cw, ch);
  g.strokeStyle = '#2b2a26';
  g.lineWidth = 3;
  g.strokeRect(cx, cy, cw, ch);
  g.fillStyle = '#1b1a17';
  g.font = `bold 58px ${FONT_SERIF}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(label, W / 2, cy + ch / 2 + 3);
  // 把手投影
  g.fillStyle = 'rgba(0,0,0,0.32)';
  g.fillRect(W / 2 - 115, H - 96, 230, 24);
  for (let i = 0; i < 8; i++) {
    const r = 3 + rand() * 10;
    g.fillStyle = `rgba(${(120 + rand() * 50) | 0},${(60 + rand() * 30) | 0},${(30 + rand() * 20) | 0},0.35)`;
    poly(g, rand() * W, rand() * H, r, rand, 7);
    g.fill();
  }
  return c;
}

function drawWood(rand) {
  const S = 512;
  const c = mk(S, S);
  const g = c.getContext('2d');
  g.fillStyle = '#4a2c1e';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 90; i++) {
    const y = rand() * S;
    g.strokeStyle = `rgba(${(20 + rand() * 30) | 0},${(10 + rand() * 15) | 0},${(5 + rand() * 10) | 0},${0.15 + rand() * 0.3})`;
    g.lineWidth = 1 + rand() * 3;
    g.beginPath();
    g.moveTo(0, y);
    for (let x = 0; x <= S; x += 32) g.lineTo(x, y + Math.sin(x * 0.02 + i) * 4 + (rand() - 0.5) * 3);
    g.stroke();
  }
  for (let i = 0; i < 30; i++) {
    const y = rand() * S;
    g.strokeStyle = `rgba(190,140,100,${0.05 + rand() * 0.08})`;
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(S, y + (rand() - 0.5) * 8);
    g.stroke();
  }
  return c;
}

// ---------- 谜题专用贴图 ----------
function drawCalendar(rand) {
  const W = 640;
  const H = 800;
  const c = mk(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#e6dfc8';
  g.fillRect(0, 0, W, H);

  // 上半：褪色风景画
  const ph = 430;
  const sky = g.createLinearGradient(0, 0, 0, ph);
  sky.addColorStop(0, '#7d95a8');
  sky.addColorStop(0.6, '#c9c2a4');
  sky.addColorStop(1, '#d8b98a');
  g.fillStyle = sky;
  g.fillRect(0, 0, W, ph);
  g.fillStyle = '#6f7f6a';
  g.beginPath();
  g.moveTo(0, 300);
  for (let x = 0; x <= W; x += 40) g.lineTo(x, 300 - Math.abs(Math.sin(x * 0.011)) * 70 - Math.sin(x * 0.03) * 18);
  g.lineTo(W, ph);
  g.lineTo(0, ph);
  g.closePath();
  g.fill();
  g.fillStyle = '#55664f';
  g.beginPath();
  g.moveTo(0, 345);
  for (let x = 0; x <= W; x += 32) g.lineTo(x, 345 - Math.abs(Math.sin(x * 0.017 + 1)) * 50);
  g.lineTo(W, ph);
  g.lineTo(0, ph);
  g.closePath();
  g.fill();
  // 厂门与烟囱
  g.fillStyle = '#7a6a5a';
  g.fillRect(90, 170, 26, 250);
  g.fillRect(540, 200, 22, 220);
  g.fillStyle = '#8b3a2c';
  g.fillRect(180, 250, 26, 180);
  g.fillRect(434, 250, 26, 180);
  g.fillRect(168, 234, 304, 36);
  g.fillStyle = '#efe6cb';
  g.font = `bold 26px ${FONT_SERIF}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('红星无线电厂', 320, 253);
  star(g, 320, 190, 28, '#b3261e');
  g.fillStyle = '#6a6552';
  g.fillRect(0, 410, W, 20);
  g.strokeStyle = '#3b342a';
  g.lineWidth = 4;
  g.strokeRect(10, 10, W - 20, ph - 20);
  g.fillStyle = '#b3261e';
  g.font = `bold 60px ${FONT_SANS}`;
  g.textAlign = 'left';
  g.fillText('1998', 28, 64);
  g.font = `bold 30px ${FONT_SERIF}`;
  g.fillText('10月', 30, 108);

  // 下半：月历（1998-10-01 为周四）
  const top = ph + 12;
  g.fillStyle = '#b3261e';
  g.font = `bold 28px ${FONT_SERIF}`;
  g.textAlign = 'center';
  g.fillText('1998年10月   戊寅年 九月', W / 2, top + 16);
  const days = ['日', '一', '二', '三', '四', '五', '六'];
  const gx = 40;
  const gy = top + 46;
  const cw = (W - 80) / 7;
  const ch = 46;
  g.font = `bold 24px ${FONT_SERIF}`;
  days.forEach((d, i) => {
    g.fillStyle = i === 0 || i === 6 ? '#b3261e' : '#2a2620';
    g.fillText(d, gx + cw * (i + 0.5), gy + 12);
  });
  g.strokeStyle = '#2a2620';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(gx, gy + 30);
  g.lineTo(W - gx, gy + 30);
  g.stroke();
  const start = 4;
  for (let d = 1; d <= 31; d++) {
    const idx = start + d - 1;
    const col = idx % 7;
    const row = (idx / 7) | 0;
    const x = gx + cw * (col + 0.5);
    const y = gy + 30 + ch * (row + 0.5) + 6;
    g.fillStyle = col === 0 || col === 6 ? '#a52a20' : '#25221c';
    g.font = `bold 26px ${FONT_SERIF}`;
    g.fillText(String(d), x, y);
    if (d === 17) {
      g.strokeStyle = '#b3261e';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(x, y - 2, 22, 0, Math.PI * 2);
      g.stroke();
    }
  }
  yellowing(g, W, H, rand, 26, 0.05);
  return c;
}

function drawCalendarRed() {
  const W = 640;
  const H = 800;
  const c = mk(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#000';
  g.fillRect(0, 0, W, H);
  g.save();
  g.shadowColor = '#ff5a3c';
  g.shadowBlur = 20;
  g.fillStyle = '#ffffff';
  g.font = `bold 124px ${FONT_KAI}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('174', W / 2, 300);
  g.lineWidth = 5;
  g.strokeStyle = '#ffffff';
  g.beginPath();
  g.ellipse(W / 2, 300, 205, 88, -0.06, 0, Math.PI * 2);
  g.stroke();
  g.font = `bold 34px ${FONT_KAI}`;
  g.fillText('红光之下', W / 2, 420);
  g.restore();
  return c;
}

function drawPoster(rand) {
  const W = 600;
  const H = 800;
  const c = mk(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#e4dcc2';
  g.fillRect(0, 0, W, H);
  g.strokeStyle = '#8e2b20';
  g.lineWidth = 8;
  g.strokeRect(16, 16, W - 32, H - 32);
  g.fillStyle = '#9c2419';
  g.fillRect(40, 44, W - 80, 122);
  g.fillStyle = '#f1e8cf';
  g.font = `bold 38px ${FONT_SERIF}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('红星无线电厂', W / 2, 82);
  g.font = `bold 58px ${FONT_SERIF}`;
  g.fillText('保 密 守 则', W / 2, 138);

  const rules = [
    '一、凡本厂职工，均须严守国家机密，不该说的绝对不说，不该问的绝对不问。',
    '二、档案室、监听台、配电间为要害部位，非值班人员不得入内。',
    '三、值班电话仅限内线使用。号码由厂部不定期更换，以荧光漆书于本守则空白处，须用 365nm 紫外灯查验。',
    '四、值班记录须逐项登记，交接班时当面清点封存件。',
    '五、凡涂写、隐匿、传递机密者，一律移交保卫科查办。',
    '六、本守则张贴于档案室西墙，严禁撕毁、污损。'
  ];
  g.textAlign = 'left';
  g.fillStyle = '#231f1a';
  g.font = `25px ${FONT_SERIF}`;
  let y = 214;
  for (const r of rules) {
    y += wrapText(g, r, 58, y, W - 116, 36) * 36 + 16;
  }
  // 公章
  g.save();
  g.translate(W - 130, H - 120);
  g.rotate(-0.18);
  g.strokeStyle = 'rgba(160,36,26,0.78)';
  g.lineWidth = 5;
  g.beginPath();
  g.arc(0, 0, 62, 0, Math.PI * 2);
  g.stroke();
  star(g, 0, -6, 26, 'rgba(160,36,26,0.78)');
  g.fillStyle = 'rgba(160,36,26,0.85)';
  g.font = `bold 18px ${FONT_SERIF}`;
  g.textAlign = 'center';
  g.fillText('保卫科', 0, 40);
  g.restore();
  yellowing(g, W, H, rand, 24, 0.05);
  return c;
}

function drawPosterUV() {
  const W = 600;
  const H = 800;
  const c = mk(W, H);
  const g = c.getContext('2d');
  g.clearRect(0, 0, W, H);
  g.save();
  g.shadowColor = '#ffffff';
  g.shadowBlur = 16;
  g.fillStyle = '#ffffff';
  g.strokeStyle = '#ffffff';
  g.font = `bold 112px ${FONT_KAI}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('4048', W / 2, 640);
  g.lineWidth = 4;
  g.beginPath();
  g.ellipse(W / 2, 640, 195, 82, -0.05, 0, Math.PI * 2);
  g.stroke();
  g.font = `bold 34px ${FONT_KAI}`;
  g.fillText('内线', W / 2, 540);
  g.fillText('夜间拨打', W / 2, 738);
  g.restore();
  return c;
}

function drawMirror(rand) {
  const W = 512;
  const H = 400;
  const c = mk(W, H);
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#394245');
  grad.addColorStop(0.5, '#59656a');
  grad.addColorStop(1, '#2b3336');
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(255,255,255,0.07)';
  g.beginPath();
  g.moveTo(70, 0);
  g.lineTo(190, 0);
  g.lineTo(70, H);
  g.lineTo(-50, H);
  g.closePath();
  g.fill();
  for (let i = 0; i < 40; i++) {
    const r = 6 + rand() * 30;
    g.fillStyle = `rgba(20,26,28,${0.05 + rand() * 0.1})`;
    g.beginPath();
    g.ellipse(rand() * W, rand() * H, r, r * 0.7, rand() * 3, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = 'rgba(238,238,228,0.94)';
  g.font = `bold 66px ${FONT_KAI}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('真言在反', W / 2, H / 2);
  g.strokeStyle = 'rgba(230,235,235,0.2)';
  g.lineWidth = 1;
  for (let i = 0; i < 12; i++) {
    const x = rand() * W;
    const y = rand() * H;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (rand() - 0.5) * 80, y + (rand() - 0.5) * 30);
    g.stroke();
  }
  return c;
}

function drawMirrorUV() {
  const W = 512;
  const H = 400;
  const c = mk(W, H);
  const g = c.getContext('2d');
  g.clearRect(0, 0, W, H);
  g.save();
  g.translate(W, 0);
  g.scale(-1, 1); // 整幅左右镜像 —— 镜中读作 925，真实密码 529
  g.shadowColor = '#ffffff';
  g.shadowBlur = 16;
  g.fillStyle = '#ffffff';
  g.strokeStyle = '#ffffff';
  g.font = `bold 116px ${FONT_KAI}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('529', W / 2, H * 0.27);
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(120, H * 0.27 + 68);
  g.lineTo(392, H * 0.27 + 68);
  g.stroke();
  g.font = `bold 30px ${FONT_KAI}`;
  g.fillText('真言在反', W / 2, H * 0.84);
  g.restore();
  return c;
}

function drawDoorUV() {
  const W = 640;
  const H = 1000;
  const c = mk(W, H);
  const g = c.getContext('2d');
  g.clearRect(0, 0, W, H);
  g.save();
  g.shadowColor = '#ffffff';
  g.shadowBlur = 16;
  g.fillStyle = '#ffffff';
  g.strokeStyle = '#ffffff';
  g.font = `bold 88px ${FONT_KAI}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  // 门楣上方
  g.fillText('2340', W / 2, 88);
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(W / 2 - 150, 136);
  g.lineTo(W / 2 + 150, 136);
  g.stroke();
  // 门框两侧的指示刻痕
  g.font = `bold 30px ${FONT_KAI}`;
  g.fillText('↓', 74, 300);
  g.fillText('↓', W - 74, 300);
  g.font = `bold 26px ${FONT_KAI}`;
  g.fillText('23:40', W / 2, 172);
  g.restore();
  return c;
}

function drawPhotoUV() {
  const W = 512;
  const H = 256;
  const c = mk(W, H);
  const g = c.getContext('2d');
  g.clearRect(0, 0, W, H);
  g.save();
  g.shadowColor = '#ffffff';
  g.shadowBlur = 14;
  g.fillStyle = '#ffffff';
  g.font = `bold 58px ${FONT_KAI}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('他们还在听', W / 2, H / 2);
  g.restore();
  return c;
}

function drawDoor(rand) {
  const W = 512;
  const H = 1024;
  const c = mk(W, H);
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, W, 0);
  grad.addColorStop(0, '#3f5a44');
  grad.addColorStop(0.5, '#4f6f52');
  grad.addColorStop(1, '#3a523e');
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 3000; i++) {
    g.fillStyle = `rgba(${rand() < 0.5 ? '255,255,255' : '0,0,0'},${0.02 + rand() * 0.04})`;
    g.fillRect(rand() * W, rand() * H, 1 + rand() * 2, 1 + rand() * 2);
  }
  g.strokeStyle = 'rgba(15,25,16,0.6)';
  g.lineWidth = 8;
  g.strokeRect(40, 60, W - 80, 400);
  g.strokeRect(40, 520, W - 80, 440);
  g.strokeStyle = 'rgba(190,215,190,0.14)';
  g.lineWidth = 2;
  g.strokeRect(46, 66, W - 92, 388);
  g.strokeRect(46, 526, W - 92, 428);
  for (let i = 0; i < 9; i++) {
    for (const y of [30, 490, 1000]) {
      const x = 50 + (i * (W - 100)) / 8;
      g.fillStyle = 'rgba(15,25,16,0.55)';
      g.beginPath();
      g.arc(x + 1, y + 1, 7, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#6f8f70';
      g.beginPath();
      g.arc(x, y, 6, 0, Math.PI * 2);
      g.fill();
    }
  }
  for (let i = 0; i < 30; i++) {
    const r = 4 + rand() * 20;
    g.fillStyle = `rgba(${(120 + rand() * 50) | 0},${(60 + rand() * 30) | 0},${(30 + rand() * 20) | 0},${0.2 + rand() * 0.35})`;
    poly(g, rand() * W, rand() * H, r, rand, 8);
    g.fill();
  }
  const bg = g.createLinearGradient(0, H - 120, 0, H);
  bg.addColorStop(0, 'rgba(15,15,12,0)');
  bg.addColorStop(1, 'rgba(15,15,12,0.5)');
  g.fillStyle = bg;
  g.fillRect(0, H - 120, W, 120);
  return c;
}

function drawDial() {
  const S = 256;
  const c = mk(S, S);
  const g = c.getContext('2d');
  g.clearRect(0, 0, S, S);
  g.fillStyle = '#161616';
  g.beginPath();
  g.arc(128, 128, 126, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#4a4a4a';
  g.lineWidth = 4;
  g.stroke();
  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
  for (let i = 0; i < 10; i++) {
    const th = ((40 + i * 29) * Math.PI) / 180;
    const x = 128 + Math.sin(th) * 90;
    const y = 128 - Math.cos(th) * 90;
    g.fillStyle = '#d8d2bf';
    g.beginPath();
    g.arc(x, y, 19, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#161616';
    g.font = `bold 24px ${FONT_SANS}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(digits[i], x, y + 1);
  }
  g.fillStyle = '#0c0c0c';
  g.beginPath();
  g.arc(128, 128, 34, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#5a5a5a';
  g.lineWidth = 2;
  g.stroke();
  g.fillStyle = '#b3261e';
  g.font = `bold 14px ${FONT_SERIF}`;
  g.textAlign = 'center';
  g.fillText('红星', 128, 128);
  // 止指钩
  const th = (330 * Math.PI) / 180;
  g.strokeStyle = '#8a8a8a';
  g.lineWidth = 6;
  g.beginPath();
  g.moveTo(128 + Math.sin(th) * 120, 128 - Math.cos(th) * 120);
  g.lineTo(128 + Math.sin(th) * 88, 128 - Math.cos(th) * 88);
  g.stroke();
  return c;
}

function drawRecorder() {
  const W = 512;
  const H = 256;
  const c = mk(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#2b2d2c';
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#3b3e3c';
  g.fillRect(8, 8, W - 16, H - 16);
  for (const x of [24, 268]) {
    g.fillStyle = '#121413';
    g.fillRect(x, 36, 220, 116);
    g.strokeStyle = '#8a8f8a';
    g.lineWidth = 3;
    g.strokeRect(x, 36, 220, 116);
  }
  for (let i = 0; i < 6; i++) {
    g.fillStyle = i === 2 ? '#b3261e' : '#6b6f6c';
    g.fillRect(28 + i * 40, 176, 32, 44);
    g.fillStyle = 'rgba(255,255,255,0.15)';
    g.fillRect(28 + i * 40, 176, 32, 6);
  }
  g.fillStyle = '#c9c2a8';
  g.font = `bold 19px ${FONT_SANS}`;
  g.textAlign = 'left';
  g.textBaseline = 'middle';
  g.fillText('红星 HX-2000', 290, 192);
  g.font = `15px ${FONT_SANS}`;
  g.fillText('双卡录音机', 290, 216);
  return c;
}

function drawReel() {
  const S = 64;
  const c = mk(S, S);
  const g = c.getContext('2d');
  g.clearRect(0, 0, S, S);
  g.fillStyle = '#d8d2c0';
  g.beginPath();
  g.arc(32, 32, 30, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#2b2d2c';
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3;
    g.beginPath();
    g.arc(32 + Math.cos(a) * 18, 32 + Math.sin(a) * 18, 7, 0, Math.PI * 2);
    g.fill();
  }
  g.beginPath();
  g.arc(32, 32, 7, 0, Math.PI * 2);
  g.fill();
  return c;
}

function drawBreakerPanel() {
  const W = 512;
  const H = 640;
  const c = mk(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#3c4240';
  g.fillRect(0, 0, W, H);
  g.strokeStyle = '#1c201f';
  g.lineWidth = 6;
  g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = '#c9a227';
  g.fillRect(40, 36, W - 80, 56);
  g.fillStyle = '#1b1b1b';
  g.font = `bold 32px ${FONT_SANS}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('高压危险  禁止带电作业', W / 2, 66);
  const names = ['1 主照明', '2 监听台', '3 电磁锁', '4 应急灯'];
  for (let i = 0; i < 4; i++) {
    const y = 122 + i * 92;
    g.fillStyle = '#232827';
    g.fillRect(56, y, W - 112, 74);
    g.fillStyle = '#d9d2bb';
    g.font = `bold 26px ${FONT_SERIF}`;
    g.textAlign = 'left';
    g.fillText(names[i], 76, y + 38);
    g.fillStyle = '#8b918e';
    g.font = `18px ${FONT_SANS}`;
    g.textAlign = 'right';
    g.fillText('开 ↑ / 关 ↓', W - 150, y + 38);
  }
  g.fillStyle = '#232827';
  g.fillRect(56, 500, W - 112, 96);
  g.fillStyle = '#d9d2bb';
  g.font = `bold 26px ${FONT_SERIF}`;
  g.textAlign = 'left';
  g.fillText('陶瓷保险丝  10A', 76, 548);
  g.fillStyle = '#8b918e';
  g.font = `18px ${FONT_SANS}`;
  g.textAlign = 'right';
  g.fillText('装入后合闸', W - 76, 548);
  return c;
}

function drawPhoto(rand, kind) {
  const W = 256;
  const H = 320;
  const c = mk(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#e8e2cf';
  g.fillRect(0, 0, W, H);
  const m = 16;
  g.save();
  g.beginPath();
  g.rect(m, m, W - 2 * m, H - 2 * m - 22);
  g.clip();
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#8d8a80');
  bg.addColorStop(1, '#4a4842');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#2e2c28';
  if (kind === 0) {
    // 厂门
    g.fillRect(60, 130, 18, 130);
    g.fillRect(178, 130, 18, 130);
    g.fillRect(52, 118, 152, 22);
    g.fillRect(20, 250, 216, 40);
  } else if (kind === 1) {
    // 无线电铁塔
    g.beginPath();
    g.moveTo(128, 40);
    g.lineTo(160, 280);
    g.lineTo(96, 280);
    g.closePath();
    g.fill();
    g.fillRect(60, 250, 136, 40);
  } else if (kind === 2) {
    // 背影
    g.beginPath();
    g.arc(128, 130, 34, 0, Math.PI * 2);
    g.fill();
    g.fillRect(84, 168, 88, 120);
    g.fillRect(40, 262, 176, 30);
  } else {
    // 合影
    for (let i = 0; i < 4; i++) {
      g.beginPath();
      g.arc(58 + i * 46, 150, 20, 0, Math.PI * 2);
      g.fill();
      g.fillRect(36 + i * 46, 172, 44, 100);
    }
    g.fillRect(20, 262, 216, 30);
  }
  g.restore();
  g.strokeStyle = '#b8b09a';
  g.lineWidth = 2;
  g.strokeRect(m, m, W - 2 * m, H - 2 * m - 22);
  g.fillStyle = '#6b6457';
  g.font = `16px ${FONT_KAI}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(['厂大门 · 一九九八', '监听天线', '值班员', '科室合影'][kind], W / 2, H - 20);
  yellowing(g, W, H, rand, 14, 0.07);
  return c;
}

function drawBookCover(rand) {
  const W = 256;
  const H = 320;
  const c = mk(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#b79a68';
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 900; i++) {
    g.fillStyle = `rgba(${rand() < 0.5 ? '255,255,255' : '60,40,20'},${0.03 + rand() * 0.05})`;
    g.fillRect(rand() * W, rand() * H, 1 + rand() * 3, 1 + rand() * 2);
  }
  g.fillStyle = '#e9e1c9';
  g.fillRect(36, 60, W - 72, 100);
  g.strokeStyle = '#3b2c1c';
  g.lineWidth = 3;
  g.strokeRect(36, 60, W - 72, 100);
  g.fillStyle = '#2a2118';
  g.font = `bold 34px ${FONT_SERIF}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('值班登记簿', W / 2, 110);
  g.fillStyle = '#8e2b20';
  g.fillRect(36, 200, W - 72, 5);
  g.fillRect(36, 224, W - 72, 5);
  g.fillRect(36, 248, W - 72, 5);
  return c;
}

function drawSky() {
  const W = 256;
  const H = 128;
  const c = mk(W, H);
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#0b1526');
  grad.addColorStop(1, '#22364f');
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) {
    g.fillStyle = `rgba(220,230,255,${0.3 + Math.random() * 0.6})`;
    g.fillRect(Math.random() * W, Math.random() * H * 0.7, 1.5, 1.5);
  }
  g.fillStyle = '#e9eeff';
  g.beginPath();
  g.arc(180, 44, 20, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = 'rgba(233,238,255,0.2)';
  g.beginPath();
  g.arc(180, 44, 34, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#0a0f18';
  g.fillRect(0, 100, 60, 28);
  g.fillRect(70, 88, 40, 40);
  g.fillRect(120, 108, 90, 20);
  return c;
}

function drawShaft() {
  const c = mk(64, 256);
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, 'rgba(255,255,255,0.55)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 256);
  return c;
}

function drawDust() {
  const c = mk(32, 32);
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 32, 32);
  return c;
}

function drawWheelAtlas() {
  const W = 640;
  const H = 64;
  const c = mk(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#d9d2bd';
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 10; i++) {
    g.fillStyle = i % 2 ? '#cfc8b2' : '#dcd5c0';
    g.fillRect(i * 64, 0, 64, H);
    g.strokeStyle = 'rgba(40,36,28,0.35)';
    g.lineWidth = 1;
    g.strokeRect(i * 64 + 0.5, 0.5, 63, H - 1);
    g.fillStyle = '#191814';
    g.font = 'bold 46px "Courier New",monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(String(i), i * 64 + 32, H / 2 + 3);
  }
  return c;
}

function drawLabel(text, { w = 256, h = 96, bg = '#b9b199', fg = '#1c1a16', size = 40, border = '#2b2a26', font = FONT_SERIF } = {}) {
  const c = mk(w, h);
  const g = c.getContext('2d');
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  g.strokeStyle = border;
  g.lineWidth = 4;
  g.strokeRect(3, 3, w - 6, h - 6);
  g.fillStyle = fg;
  g.font = `bold ${size}px ${font}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, w / 2, h / 2 + 2);
  return c;
}

function drawTape() {
  const W = 128;
  const H = 80;
  const c = mk(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#1d1d1c';
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#e4dcc4';
  g.fillRect(10, 10, W - 20, 34);
  g.fillStyle = '#8e2b20';
  g.font = `bold 14px ${FONT_SERIF}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('1998 · 封存', W / 2, 28);
  g.fillStyle = '#d8d2c0';
  g.beginPath();
  g.arc(36, 60, 11, 0, Math.PI * 2);
  g.arc(92, 60, 11, 0, Math.PI * 2);
  g.fill();
  return c;
}

// ---------- 示波器动态屏幕 ----------
export class ScopeScreen {
  constructor() {
    this.canvas = mk(256, 192);
    this.g = this.canvas.getContext('2d');
    this.texture = toTex(this.canvas);
    this.draw(60, 0, false, 0);
  }

  draw(freq, phase, locked, t) {
    const g = this.g;
    const W = 256;
    const H = 192;
    g.fillStyle = '#04140a';
    g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(60,255,120,0.18)';
    g.lineWidth = 1;
    for (let i = 1; i < 8; i++) {
      g.beginPath();
      g.moveTo((i * W) / 8, 0);
      g.lineTo((i * W) / 8, H);
      g.stroke();
    }
    for (let i = 1; i < 6; i++) {
      g.beginPath();
      g.moveTo(0, (i * H) / 6);
      g.lineTo(W, (i * H) / 6);
      g.stroke();
    }
    const cy = H / 2;
    const amp = H * 0.3;
    const wave = (f, p, dash, color, lw) => {
      g.setLineDash(dash);
      g.strokeStyle = color;
      g.lineWidth = lw;
      g.beginPath();
      for (let x = 0; x <= W; x += 2) {
        const u = x / W;
        const y = cy + Math.sin(u * Math.PI * 2 * (f / 10) + (p * Math.PI) / 6) * amp;
        if (x) g.lineTo(x, y);
        else g.moveTo(x, y);
      }
      g.stroke();
      g.setLineDash([]);
    };
    // 目标虚线波（74MHz / 相位 3）
    wave(74, 3, [4, 4], 'rgba(130,255,170,0.5)', 1.5);
    // 当前实线波
    wave(freq, phase, [], locked ? '#8dffb5' : '#39ff7a', 2.6);
    // 扫描亮线
    g.fillStyle = 'rgba(160,255,190,0.10)';
    g.fillRect(((t * 60) % (W + 40)) - 40, 0, 30, H);
    g.fillStyle = '#5dff96';
    g.font = 'bold 14px "Courier New",monospace';
    g.textAlign = 'left';
    g.textBaseline = 'top';
    g.fillText(`FREQ ${String(freq).padStart(2, '0')} MHz`, 8, 8);
    g.fillText(`PHASE ${phase}`, 8, 26);
    if (locked) {
      g.fillStyle = '#d0ffe0';
      g.textAlign = 'center';
      g.fillText('LOCKED  波形锁定', W / 2, H - 22);
    }
    this.texture.needsUpdate = true;
  }
}

// ---------- 汇总 ----------
export function createTextures() {
  const r = (seed) => rng(seed);
  const T = {};
  T.wall = toTex(drawWall(r(11)), { repeat: [1, 1] });
  T.floor = toTex(drawFloor(r(23)), { repeat: [1, 1] });
  T.ceiling = toTex(drawCeiling(r(37)), { repeat: [1, 1] });
  T.darkFloor = toTex(drawDarkFloor(r(41)), { repeat: [1, 1] });
  T.cabinet = toTex(drawCabinet(r(53)), { repeat: [1, 1] });
  T.wood = toTex(drawWood(r(67)), { repeat: [1, 1] });
  T.calendar = toTex(drawCalendar(r(71)));
  T.calendarRed = toTex(drawCalendarRed());
  T.poster = toTex(drawPoster(r(83)));
  T.posterUV = toTex(drawPosterUV());
  T.mirror = toTex(drawMirror(r(97)));
  T.mirrorUV = toTex(drawMirrorUV());
  T.doorUV = toTex(drawDoorUV());
  T.photoUV = toTex(drawPhotoUV());
  T.door = toTex(drawDoor(r(101)));
  T.dial = toTex(drawDial());
  T.recorder = toTex(drawRecorder());
  T.reel = toTex(drawReel());
  T.breakerPanel = toTex(drawBreakerPanel());
  T.bookCover = toTex(drawBookCover(r(113)));
  T.sky = toTex(drawSky());
  T.shaft = toTex(drawShaft());
  T.dust = toTex(drawDust());
  T.wheelAtlas = toTex(drawWheelAtlas());
  T.tape = toTex(drawTape());
  T.photos = [0, 1, 2, 3].map((k) => toTex(drawPhoto(r(131 + k * 7), k)));
  T.plate404 = toTex(drawLabel('404 档案室', { w: 384, h: 112, size: 54 }));
  T.plateSwitch = toTex(drawLabel('照明总闸', { w: 256, h: 96, size: 44, bg: '#a8a48f' }));
  T.plateB = toTex(drawLabel('B', { w: 128, h: 128, size: 88, bg: '#dcd5be' }));
  T.plateA = toTex(drawLabel('A', { w: 128, h: 128, size: 88, bg: '#dcd5be' }));
  T.plateC = toTex(drawLabel('C', { w: 128, h: 128, size: 88, bg: '#dcd5be' }));
  T.scope = new ScopeScreen();
  const drawerCache = new Map();
  T.drawer = (label) => {
    if (!drawerCache.has(label)) {
      const t = toTex(drawDrawer(r(151 + label.charCodeAt(0) * 7 + label.charCodeAt(2)), label));
      drawerCache.set(label, t);
    }
    return drawerCache.get(label);
  };
  return T;
}
