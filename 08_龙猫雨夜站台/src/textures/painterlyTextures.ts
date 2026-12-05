import * as THREE from 'three';

function createRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * 龙猫 2048x2048 丝滑柔和 3D 毛绒贴图（彻底去除硬黑描边框，奶油肚羽化融合 + 7 枚柔和倒 V 纹）
 */
export function createTotoroBodyTexture(yMin: number, yMax: number): THREE.CanvasTexture {
  const w = 2048;
  const h = 2048;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const rng = createRng(19885);

  const yToPy = (y: number) => {
    const v = THREE.MathUtils.clamp((y - yMin) / (yMax - yMin), 0, 1);
    return (1 - v) * h;
  };
  const angleToPx = (radFromFront: number) => {
    return w * (0.5 + radFromFront / (Math.PI * 2));
  };

  // 1. 柔和暖灰褐绒毛底色 + 细腻 3D 解剖体积明暗（顶部受光微暖、底部与腋下/眼窝柔和立体 AO）
  const bodyVertGrad = ctx.createLinearGradient(0, 0, 0, h);
  bodyVertGrad.addColorStop(0.0, '#665d55');
  bodyVertGrad.addColorStop(0.24, '#5a524b');
  bodyVertGrad.addColorStop(0.74, '#544c45');
  bodyVertGrad.addColorStop(0.92, '#413b37');
  bodyVertGrad.addColorStop(1.0, '#332e2c');
  ctx.fillStyle = bodyVertGrad;
  ctx.fillRect(0, 0, w, h);

  // 柔和 3D 腋下、眼窝与鼻下环境遮蔽（增强面部与躯干立体层次）
  const paintSoftAO = (cx: number, cy: number, rx: number, ry: number, alpha: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
    g.addColorStop(0.0, `rgba(24, 22, 26, ${alpha})`);
    g.addColorStop(0.55, `rgba(24, 22, 26, ${alpha * 0.45})`);
    g.addColorStop(1.0, 'rgba(24, 22, 26, 0.0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  // 双眼窝微阴影 + 鼻下微阴影 + 两侧手臂贴合阴影
  paintSoftAO(angleToPx(-0.30), yToPy(1.545), 62, 54, 0.34);
  paintSoftAO(angleToPx(0.30), yToPy(1.545), 62, 54, 0.34);
  paintSoftAO(angleToPx(0.0), yToPy(1.472), 70, 38, 0.24);
  paintSoftAO(angleToPx(-1.28), yToPy(1.06), 130, 260, 0.26);
  paintSoftAO(angleToPx(1.25), yToPy(1.16), 120, 180, 0.24);

  ctx.lineCap = 'round';
  for (let i = 0; i < 5200; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const len = 8 + rng() * 20;
    const shade = rng();
    ctx.strokeStyle =
      shade < 0.48 ? 'rgba(116, 106, 97, 0.16)' : 'rgba(54, 48, 44, 0.18)';
    ctx.lineWidth = 1.2 + rng() * 2.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rng() - 0.5) * 2.4, y + len);
    ctx.stroke();
  }

  // 2. 奶油肚皮（丝滑绒毛羽化交界，绝无生硬黑线）
  const bellyCenterX = w * 0.5;
  const bellyTopY = yToPy(1.36);
  const bellyBotY = yToPy(0.14);
  const bellyMidY = (bellyTopY + bellyBotY) * 0.5;
  const bellyHalfH = (bellyBotY - bellyTopY) * 0.5;

  const sampleBellyEdge = (a: number) => {
    const sinA = Math.sin(a);
    const cosA = Math.cos(a);
    const lowerWeight = Math.max(0, cosA);
    const halfWidthPx = w * (0.145 + 0.044 * lowerWeight);
    return {
      x: bellyCenterX + sinA * halfWidthPx,
      y: bellyMidY + cosA * bellyHalfH,
    };
  };

  const traceSmoothBelly = () => {
    ctx.beginPath();
    const steps = 96;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const p = sampleBellyEdge(a);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.closePath();
  };

  ctx.save();
  traceSmoothBelly();
  // 3D 球面鼓腹质感渐变：肚面中上圆润受光柔亮，两侧边缘与下腹柔和压暗转折，立体鼓出感十足！
  const bellyDomeGrad = ctx.createRadialGradient(
    bellyCenterX,
    yToPy(0.92),
    w * 0.03,
    bellyCenterX,
    yToPy(0.76),
    w * 0.24
  );
  bellyDomeGrad.addColorStop(0.0, '#dfd4bd');
  bellyDomeGrad.addColorStop(0.55, '#d2c5ac');
  bellyDomeGrad.addColorStop(0.84, '#b8ab95');
  bellyDomeGrad.addColorStop(1.0, '#968b7a');
  ctx.fillStyle = bellyDomeGrad;
  ctx.fill();
  ctx.clip();

  // 下腹贴地重力软阴影（增强圆滚滚肚皮的 3D 下垂体量）
  const bellyUnderGrad = ctx.createLinearGradient(0, yToPy(0.50), 0, bellyBotY);
  bellyUnderGrad.addColorStop(0.0, 'rgba(42, 38, 36, 0.0)');
  bellyUnderGrad.addColorStop(0.62, 'rgba(42, 38, 36, 0.14)');
  bellyUnderGrad.addColorStop(1.0, 'rgba(36, 32, 34, 0.34)');
  ctx.fillStyle = bellyUnderGrad;
  ctx.fillRect(bellyCenterX - w * 0.25, yToPy(0.50), w * 0.50, bellyBotY - yToPy(0.50) + 40);

  for (let i = 0; i < 1400; i++) {
    const px = bellyCenterX + (rng() - 0.5) * w * 0.38;
    const py = bellyTopY + rng() * (bellyBotY - bellyTopY);
    ctx.strokeStyle = rng() > 0.5 ? 'rgba(238, 228, 206, 0.24)' : 'rgba(166, 154, 134, 0.19)';
    ctx.lineWidth = 1.6 + rng() * 2.4;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + (rng() - 0.5) * 3.0, py + 10 + rng() * 16);
    ctx.stroke();
  }
  ctx.restore();

  // 极细腻顺毛羽化毛簇柔化交界（杜绝拉链锯齿感）
  const tuftCount = 340;
  ctx.save();
  for (let i = 0; i < tuftCount; i++) {
    const a = (i / tuftCount) * Math.PI * 2 + (rng() - 0.5) * 0.015;
    const p = sampleBellyEdge(a);
    const nx = Math.sin(a);
    const ny = Math.cos(a);
    const isCreamTuft = rng() > 0.42;
    ctx.globalAlpha = 0.68 + rng() * 0.28;
    ctx.fillStyle = isCreamTuft ? '#d5c9b2' : '#585049';
    const rLen = 4.5 + rng() * 5.5;
    const rWid = 1.8 + rng() * 2.4;
    const dir = isCreamTuft ? 1 : -1;
    ctx.beginPath();
    ctx.ellipse(
      p.x + nx * dir * 2.0,
      p.y + ny * dir * 2.0,
      rWid,
      rLen,
      Math.atan2(nx, -ny) * 0.35,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
  ctx.restore();

  // 3. 7 枚柔和手绘深灰棕倒 V 腹纹（上排 3 个 + 下排 4 个，无生硬黑线轮廓）
  const drawChevron = (cx: number, cy: number, width: number, height: number, tilt = 0) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);

    const hw = width * 0.5;
    ctx.beginPath();
    ctx.moveTo(-hw, height * 0.45);
    ctx.quadraticCurveTo(-hw * 0.32, -height * 0.44, 0, -height * 0.48);
    ctx.quadraticCurveTo(hw * 0.32, -height * 0.44, hw, height * 0.45);
    ctx.quadraticCurveTo(hw * 0.94, height * 0.62, hw * 0.72, height * 0.50);
    ctx.quadraticCurveTo(hw * 0.28, -height * 0.02, 0, -height * 0.04);
    ctx.quadraticCurveTo(-hw * 0.28, -height * 0.02, -hw * 0.72, height * 0.50);
    ctx.quadraticCurveTo(-hw * 0.94, height * 0.62, -hw, height * 0.45);
    ctx.closePath();

    // 毛簇下缘微弱柔和浮雕阴影，让腹纹呈现蓬松立体绒毛层次
    ctx.shadowColor = 'rgba(42, 36, 32, 0.26)';
    ctx.shadowBlur = 7;
    ctx.shadowOffsetY = 4;
    const chevGrad = ctx.createLinearGradient(0, -height * 0.48, 0, height * 0.55);
    chevGrad.addColorStop(0.0, '#625950');
    chevGrad.addColorStop(0.45, '#514942');
    chevGrad.addColorStop(1.0, '#433c36');
    ctx.fillStyle = chevGrad;
    ctx.fill();
    ctx.restore();
  };

  // 上排 3 个（居中对称，右手撑伞无遮挡）
  drawChevron(angleToPx(-0.22), yToPy(1.195), 86, 40, -0.06);
  drawChevron(angleToPx(0.0), yToPy(1.222), 90, 42, 0.0);
  drawChevron(angleToPx(0.22), yToPy(1.195), 86, 40, 0.06);

  // 下排 4 个
  drawChevron(angleToPx(-0.40), yToPy(1.032), 86, 42, -0.10);
  drawChevron(angleToPx(-0.135), yToPy(1.066), 90, 44, -0.04);
  drawChevron(angleToPx(0.135), yToPy(1.066), 90, 44, 0.04);
  drawChevron(angleToPx(0.40), yToPy(1.032), 86, 42, 0.10);

  // 4. 鼻梁上方细腻绒毛短线 + 温和抿嘴弧线
  const browY = yToPy(1.572);
  ctx.strokeStyle = 'rgba(32, 28, 26, 0.45)';
  ctx.lineCap = 'round';
  for (let i = -3; i <= 3; i++) {
    const px = bellyCenterX + i * 9;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(px - 2, browY + Math.abs(i) * 2.0);
    ctx.lineTo(px + 2, browY - 6 + Math.abs(i) * 2.0);
    ctx.stroke();
  }

  const mouthY = yToPy(1.432);
  ctx.strokeStyle = 'rgba(28, 26, 26, 0.72)';
  ctx.lineWidth = 3.8;
  ctx.beginPath();
  ctx.moveTo(bellyCenterX - 13, mouthY + 2);
  ctx.quadraticCurveTo(bellyCenterX, mouthY - 2, bellyCenterX + 13, mouthY + 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * 头顶绿叶手绘叶脉贴图 (512x512)
 */
export function createLeafTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#628344');
  grad.addColorStop(0.5, '#526f3c');
  grad.addColorStop(1, '#3e572b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(164, 196, 118, 0.48)';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(size * 0.5, size * 0.08);
  ctx.lineTo(size * 0.5, size * 0.92);
  ctx.stroke();

  ctx.lineWidth = 4;
  ctx.strokeStyle = 'rgba(155, 188, 110, 0.35)';
  for (let i = 1; i <= 5; i++) {
    const y = size * (0.14 + i * 0.13);
    ctx.beginPath();
    ctx.moveTo(size * 0.5, y);
    ctx.quadraticCurveTo(size * 0.34, y - 16, size * 0.16, y - 36);
    ctx.moveTo(size * 0.5, y);
    ctx.quadraticCurveTo(size * 0.66, y - 16, size * 0.84, y - 36);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 湿润深红褐色古杉树皮纵纹贴图 (1024x1024)
 */
export function createBarkTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rng = createRng(3309);

  ctx.fillStyle = '#362722';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 420; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const w = 4 + rng() * 20;
    const h = 50 + rng() * 240;
    const roll = rng();
    if (roll < 0.45) {
      ctx.fillStyle = `rgba(22, 16, 16, ${0.42 + rng() * 0.35})`;
    } else if (roll < 0.78) {
      ctx.fillStyle = `rgba(74, 52, 42, ${0.24 + rng() * 0.25})`;
    } else {
      ctx.fillStyle = `rgba(38, 56, 36, ${0.18 + rng() * 0.20})`;
    }
    ctx.beginPath();
    ctx.ellipse(x, y, w * 0.5, h * 0.5, (rng() - 0.5) * 0.06, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 4);
  return tex;
}

export type FoliageVariant = 'bush' | 'canopy' | 'ivy';

/**
 * 柔和梦幻手绘叶簇贴图（去掉生硬粗黑轮廓线，呈现自然森林绿簇）
 */
export function createFoliageClusterTexture(variant: FoliageVariant): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rng = createRng(variant === 'bush' ? 6011 : variant === 'canopy' ? 6022 : 6033);

  ctx.clearRect(0, 0, size, size);

  const count = variant === 'ivy' ? 20 : variant === 'bush' ? 42 : 46;
  const cx = size * 0.5;
  const cy = size * 0.52;

  for (let i = 0; i < count; i++) {
    const a = rng() * Math.PI * 2;
    const dist = variant === 'ivy' ? rng() * size * 0.30 : Math.pow(rng(), 0.72) * size * 0.34;
    const lx = cx + Math.cos(a) * dist;
    const ly = cy + Math.sin(a) * dist * 0.88;
    const len = variant === 'ivy' ? 32 + rng() * 26 : 38 + rng() * 44;
    const wid = len * (0.50 + rng() * 0.22);
    const rot = a + (rng() - 0.5) * 1.1;

    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rot);

    ctx.beginPath();
    ctx.moveTo(-len * 0.5, 0);
    ctx.quadraticCurveTo(0, -wid, len * 0.5, 0);
    ctx.quadraticCurveTo(0, wid, -len * 0.5, 0);
    ctx.closePath();

    const shade = 152 + Math.floor(rng() * 72);
    ctx.fillStyle = `rgb(${Math.floor(shade * 0.72)}, ${shade}, ${Math.floor(shade * 0.66)})`;
    ctx.fill();

    ctx.strokeStyle = 'rgba(22, 42, 30, 0.35)';
    ctx.lineWidth = 2.0;
    ctx.stroke();

    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 柔和丰茂路边嫩绿野草透明贴图 (512x512，无尖刺黑边)
 */
export function createGrassBladeTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rng = createRng(8842);

  ctx.clearRect(0, 0, size, size);

  const bladeCount = 10;
  for (let i = 0; i < bladeCount; i++) {
    const t = i / (bladeCount - 1);
    const baseX = size * (0.28 + t * 0.44);
    const spread = (t - 0.5) * 2.0;
    const tipX = baseX + spread * 140 + (rng() - 0.5) * 25;
    const tipY = size * (0.20 + Math.abs(spread) * 0.22 + rng() * 0.14);
    const midX = (baseX + tipX) * 0.5 + spread * 35;
    const midY = size * 0.60;
    const baseW = 30 + rng() * 14;

    ctx.beginPath();
    ctx.moveTo(baseX - baseW * 0.5, size);
    ctx.quadraticCurveTo(midX - baseW * 0.55, midY, tipX, tipY);
    ctx.quadraticCurveTo(midX + baseW * 0.55, midY, baseX + baseW * 0.5, size);
    ctx.closePath();

    const g = 172 + Math.floor(rng() * 52);
    ctx.fillStyle = `rgb(${Math.floor(g * 0.72)}, ${g}, ${Math.floor(g * 0.68)})`;
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 湿润苔藓表面质感贴图 (512x512，告别光滑塑料绿丘)
 */
export function createMossTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rng = createRng(7741);

  ctx.fillStyle = '#29441f';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 2600; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 1.5 + rng() * 5.0;
    const roll = rng();
    if (roll < 0.35) {
      ctx.fillStyle = 'rgba(20, 36, 16, 0.42)';
    } else if (roll < 0.72) {
      ctx.fillStyle = 'rgba(56, 88, 36, 0.36)';
    } else {
      ctx.fillStyle = 'rgba(84, 114, 48, 0.25)';
    }
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

/**
 * 柔和暖金径向光晕贴图 (256x256)
 */
export function createGlowSpriteTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  grad.addColorStop(0.0, 'rgba(255, 248, 212, 1.0)');
  grad.addColorStop(0.24, 'rgba(255, 206, 108, 0.62)');
  grad.addColorStop(0.58, 'rgba(255, 162, 54, 0.16)');
  grad.addColorStop(1.0, 'rgba(255, 140, 30, 0.0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 龙猫经典呲牙咧嘴大笑高精贴图 (1024x384，透明底 + 柔和手绘牙缝 + 温润象牙白牙齿光泽)
 */
export function createTotoroGrinTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 384;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, w, h);

  const traceSmilePath = () => {
    ctx.beginPath();
    // 左嘴角起步 -> 柔和微拱上唇 -> 右嘴角 -> 饱满弯月下唇回到左嘴角
    ctx.moveTo(46, 174);
    ctx.bezierCurveTo(270, 54, 754, 54, 978, 174);
    ctx.bezierCurveTo(790, 336, 234, 336, 46, 174);
    ctx.closePath();
  };

  // 1. 象牙白牙齿填充（带轻微上下唇立体软影与两侧弧面渐暗，融入 3D 体积）
  ctx.save();
  traceSmilePath();
  ctx.clip();

  const teethGrad = ctx.createLinearGradient(0, 68, 0, 316);
  teethGrad.addColorStop(0.0, '#e6e1d3');
  teethGrad.addColorStop(0.20, '#faf8f1');
  teethGrad.addColorStop(0.76, '#f6f3ea');
  teethGrad.addColorStop(1.0, '#ddd7c8');
  ctx.fillStyle = teethGrad;
  ctx.fillRect(0, 0, w, h);

  // 两侧嘴角曲面自然微暗
  const sideGrad = ctx.createLinearGradient(46, 0, 978, 0);
  sideGrad.addColorStop(0.0, 'rgba(60, 54, 48, 0.24)');
  sideGrad.addColorStop(0.14, 'rgba(60, 54, 48, 0.04)');
  sideGrad.addColorStop(0.50, 'rgba(255, 255, 255, 0.0)');
  sideGrad.addColorStop(0.86, 'rgba(60, 54, 48, 0.04)');
  sideGrad.addColorStop(1.0, 'rgba(60, 54, 48, 0.24)');
  ctx.fillStyle = sideGrad;
  ctx.fillRect(0, 0, w, h);

  // 2. 6 条经典弧形竖向牙缝线（中间门牙较宽、两侧顺嘴角微弯）
  const dividers = [
    { x: 0.145, bend: -14, width: 6.5 },
    { x: 0.265, bend: -9, width: 7.5 },
    { x: 0.420, bend: -3, width: 8.5 },
    { x: 0.575, bend: 3, width: 8.5 },
    { x: 0.735, bend: 9, width: 7.5 },
    { x: 0.855, bend: 14, width: 6.5 },
  ];

  ctx.lineCap = 'round';
  for (const d of dividers) {
    const px = w * d.x;
    // 牙缝旁柔和釉面立体高光阴影
    ctx.strokeStyle = 'rgba(130, 122, 112, 0.16)';
    ctx.lineWidth = d.width + 8;
    ctx.beginPath();
    ctx.moveTo(px, 50);
    ctx.quadraticCurveTo(px + d.bend, h * 0.5, px + d.bend * 0.45, 340);
    ctx.stroke();

    // 清晰手绘深炭灰牙缝线条
    ctx.strokeStyle = '#2c292a';
    ctx.lineWidth = d.width;
    ctx.beginPath();
    ctx.moveTo(px, 50);
    ctx.quadraticCurveTo(px + d.bend, h * 0.5, px + d.bend * 0.45, 340);
    ctx.stroke();
  }
  ctx.restore();

  // 3. 柔和而清晰的手绘深色嘴唇轮廓
  ctx.save();
  traceSmilePath();
  ctx.strokeStyle = '#252223';
  ctx.lineWidth = 10.5;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * 龙猫巨型遮雨大荷叶高精脉络贴图 (1024x1024，平面极坐标映射零接缝，透光嫩绿叶心 + 11 条分叉叶脉)
 */
export function createGiantLotusLeafTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rng = createRng(91988);

  const cx = size * 0.5;
  const cy = size * 0.5;
  const maxR = size * 0.49;

  // 1. 径向通透荷叶绿底色（中心叶脐嫩黄绿，向外过渡至饱满湿润翠绿与深翡翠叶缘）
  const baseGrad = ctx.createRadialGradient(cx, cy, 12, cx, cy, maxR);
  baseGrad.addColorStop(0.0, '#b5dd5c');
  baseGrad.addColorStop(0.14, '#7db83d');
  baseGrad.addColorStop(0.54, '#4e8a2e');
  baseGrad.addColorStop(0.86, '#356826');
  baseGrad.addColorStop(1.0, '#264f1f');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  // 2. 柔和有机水彩叶片纹理斑驳（模拟叶片透光厚薄差异）
  for (let i = 0; i < 420; i++) {
    const a = rng() * Math.PI * 2;
    const d = Math.sqrt(rng()) * maxR;
    const px = cx + Math.cos(a) * d;
    const py = cy + Math.sin(a) * d;
    const rad = 14 + rng() * 44;
    ctx.fillStyle =
      rng() > 0.46 ? 'rgba(156, 206, 78, 0.08)' : 'rgba(26, 62, 22, 0.11)';
    ctx.beginPath();
    ctx.arc(px, py, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. 11 条放射状主叶脉与自然 Y 形分叉细脉
  const veinCount = 11;
  ctx.lineCap = 'round';
  for (let i = 0; i < veinCount; i++) {
    const a = (i / veinCount) * Math.PI * 2 + (rng() - 0.5) * 0.12;
    const bend = (rng() - 0.5) * 0.18;
    const endX = cx + Math.cos(a) * maxR;
    const endY = cy + Math.sin(a) * maxR;
    const midX = cx + Math.cos(a + bend * 0.4) * maxR * 0.52;
    const midY = cy + Math.sin(a + bend * 0.4) * maxR * 0.52;

    // 柔和叶脉暗槽衬底
    ctx.strokeStyle = 'rgba(24, 54, 18, 0.30)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.quadraticCurveTo(midX, midY, endX, endY);
    ctx.stroke();

    // 明亮嫩黄绿透光主叶脉
    ctx.strokeStyle = 'rgba(196, 232, 108, 0.72)';
    ctx.lineWidth = 4.6;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.quadraticCurveTo(midX, midY, endX, endY);
    ctx.stroke();

    // 两侧二级分叉脉
    for (const frac of [0.42, 0.68]) {
      const bx = cx + (midX - cx) * frac * 1.45;
      const by = cy + (midY - cy) * frac * 1.45;
      for (const s of [-1, 1]) {
        const subA = a + s * (0.36 + rng() * 0.18);
        const subLen = maxR * (0.26 - frac * 0.10);
        ctx.strokeStyle = 'rgba(182, 220, 98, 0.46)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(subA) * subLen, by + Math.sin(subA) * subLen);
        ctx.stroke();
      }
    }
  }

  // 4. 中心叶脐暖亮浅绿柔点
  const hubGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 44);
  hubGrad.addColorStop(0.0, 'rgba(224, 246, 152, 0.92)');
  hubGrad.addColorStop(0.5, 'rgba(168, 214, 92, 0.45)');
  hubGrad.addColorStop(1.0, 'rgba(168, 214, 92, 0.0)');
  ctx.fillStyle = hubGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 44, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}
