import * as THREE from 'three';
import { GlobalShaderUniforms } from '../config/sceneSpec';
import { createGhibliToonMaterial } from '../shaders/ghibliToonMaterial';
import { createVolumetricLampMaterial } from '../shaders/volumetricLampShader';
import { createGlowSpriteTexture } from '../textures/painterlyTextures';

export interface BusRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  doorFrontPivot: THREE.Group;
  doorRearPivot: THREE.Group;
  wheels: THREE.Group[];
  passengerAnchor: THREE.Group;
  headSpotLight: THREE.SpotLight;
  cabinLight: THREE.PointLight;
  taillightMaterial: THREE.ShaderMaterial;
  setLightsActive: (active: boolean) => void;
  setBraking: (braking: boolean) => void;
  setDoorOpenAmount: (open: number) => void;
}

function createDestinationTexture(
  text: string,
  bgHex = '#2a453b',
  fgHex = '#fff5cf',
  fontSize = 90
): THREE.CanvasTexture {
  const w = 512;
  const h = 160;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(255, 240, 190, 0.80)';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  ctx.fillStyle = fgHex;
  ctx.font = `700 ${fontSize}px "Yu Mincho", "SimSun", "Microsoft YaHei", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2, h / 2 + 4);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * 创建带有圆角轮拱与圆润前后收口的车身侧裙轮廓（彻底告别方盒子外形）
 */
function createRoundedSideSkirtGeometry(
  xStart: number,
  xEnd: number,
  yBot: number,
  yTop: number,
  wheelXs: number[],
  wheelArchR: number,
  depth: number
): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const rCorner = 0.12;

  shape.moveTo(xStart + rCorner, yBot);
  for (const wx of wheelXs) {
    if (wx - wheelArchR > xStart + rCorner && wx + wheelArchR < xEnd - rCorner) {
      shape.lineTo(wx - wheelArchR, yBot);
      shape.absarc(wx, yBot + 0.02, wheelArchR, Math.PI, 0, true);
    }
  }
  shape.lineTo(xEnd - rCorner, yBot);
  shape.quadraticCurveTo(xEnd, yBot, xEnd, yBot + rCorner);
  shape.lineTo(xEnd, yTop - 0.04);
  shape.quadraticCurveTo(xEnd, yTop, xEnd - 0.06, yTop);
  shape.lineTo(xStart + 0.06, yTop);
  shape.quadraticCurveTo(xStart, yTop, xStart, yTop - 0.04);
  shape.lineTo(xStart, yBot + rCorner);
  shape.quadraticCurveTo(xStart, yBot, xStart + rCorner, yBot);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.025,
    bevelThickness: 0.025,
  });
  geom.translate(0, 0, -depth * 0.5);
  return geom;
}

/**
 * 创建带圆角复古窗洞的上半车身侧壁（经典昭和圆形/圆角巴士窗框）
 */
function createRoundedWindowWallGeometry(
  xStart: number,
  xEnd: number,
  yBot: number,
  yTop: number,
  windows: [number, number][],
  depth: number
): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const rTop = 0.14;
  shape.moveTo(xStart, yBot);
  shape.lineTo(xEnd, yBot);
  shape.lineTo(xEnd, yTop - rTop);
  shape.quadraticCurveTo(xEnd, yTop, xEnd - rTop, yTop);
  shape.lineTo(xStart + rTop, yTop);
  shape.quadraticCurveTo(xStart, yTop, xStart, yTop - rTop);
  shape.closePath();

  const winYBot = yBot + 0.06;
  const winYTop = yTop - 0.16;
  const wr = 0.11;

  for (const [wx0, wx1] of windows) {
    const hole = new THREE.Path();
    hole.moveTo(wx0 + wr, winYBot);
    hole.lineTo(wx1 - wr, winYBot);
    hole.quadraticCurveTo(wx1, winYBot, wx1, winYBot + wr);
    hole.lineTo(wx1, winYTop - wr);
    hole.quadraticCurveTo(wx1, winYTop, wx1 - wr, winYTop);
    hole.lineTo(wx0 + wr, winYTop);
    hole.quadraticCurveTo(wx0, winYTop, wx0, winYTop - wr);
    hole.lineTo(wx0, winYBot + wr);
    hole.quadraticCurveTo(wx0, winYBot, wx0 + wr, winYBot);
    shape.holes.push(hole);
  }

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.018,
    bevelThickness: 0.018,
  });
  geom.translate(0, 0, -depth * 0.5);
  return geom;
}

/**
 * 构建圆润治愈系吉卜力昭和复古乡间班车（车头朝本地 -X，靠站车门在 -Z 侧 x∈[-2.62, -1.48]）
 */
export function buildBus(globals: GlobalShaderUniforms): BusRig {
  const root = new THREE.Group();
  root.name = 'RetroBusRoot';
  root.visible = false;
  // 真实比例巴士尺度（1.24 倍），使大龙猫无需缩小也能从容自然登车并坐在宽敞车厢内
  root.scale.setScalar(1.24);

  const bodyGroup = new THREE.Group();
  bodyGroup.name = 'RetroBusBodyGroup';
  root.add(bodyGroup);

  const headBeamUniform = { value: 0.0 };
  const doorGlowUniform = { value: 0.0 };
  const haloTex = createGlowSpriteTexture();

  // ==================== 温馨柔和吉卜力昭和色板 ====================
  const sageGreenMat = createGhibliToonMaterial(globals, {
    color: '#466e50',
    shadowMultiply: [0.52, 0.58, 0.58],
    warmRimStrength: 0.62,
    lampInfluence: 1.32,
    velvetFuzz: 0.16,
    wetSpecular: 0.22,
  });

  const butterCreamMat = createGhibliToonMaterial(globals, {
    color: '#f5e6c4',
    shadowMultiply: [0.68, 0.66, 0.66],
    warmRimStrength: 0.46,
    lampInfluence: 1.05,
    velvetFuzz: 0.12,
    wetSpecular: 0.18,
    side: THREE.DoubleSide,
  });

  const warmGoldMat = createGhibliToonMaterial(globals, {
    color: '#e5b85c',
    shadowMultiply: [0.68, 0.65, 0.60],
    warmRimStrength: 0.45,
    lampInfluence: 1.15,
    wetSpecular: 0.28,
  });

  const woodTrimMat = createGhibliToonMaterial(globals, {
    color: '#9c6434',
    shadowMultiply: [0.74, 0.64, 0.54],
    emissiveColor: '#663810',
    emissiveIntensity: 0.24,
    warmRimStrength: 0.36,
    lampInfluence: 0.95,
  });

  const chromeMat = createGhibliToonMaterial(globals, {
    color: '#c8cecc',
    shadowMultiply: [0.60, 0.62, 0.66],
    warmRimStrength: 0.48,
    lampInfluence: 0.95,
    wetSpecular: 0.60,
  });

  const darkChassisMat = createGhibliToonMaterial(globals, {
    color: '#25272b',
    shadowMultiply: [0.52, 0.52, 0.56],
    wetSpecular: 0.12,
  });

  // 内部暖光材质
  const woodFloorMat = createGhibliToonMaterial(globals, {
    color: '#9c6230',
    shadowMultiply: [0.76, 0.64, 0.52],
    emissiveColor: '#7a4514',
    emissiveIntensity: 0.38,
    lampInfluence: 0.60,
    wetSpecular: 0.12,
  });

  const innerWoodWallMat = createGhibliToonMaterial(globals, {
    color: '#b07138',
    shadowMultiply: [0.78, 0.66, 0.54],
    emissiveColor: '#8c4c16',
    emissiveIntensity: 0.40,
    lampInfluence: 0.60,
    side: THREE.DoubleSide,
  });

  const innerRoofMat = createGhibliToonMaterial(globals, {
    color: '#f5cb86',
    shadowMultiply: [0.84, 0.74, 0.62],
    emissiveColor: '#e89632',
    emissiveIntensity: 0.48,
    lampInfluence: 0.45,
    softFlat: true,
    side: THREE.BackSide,
  });

  const seatCushionMat = createGhibliToonMaterial(globals, {
    color: '#a3442e',
    shadowMultiply: [0.72, 0.58, 0.52],
    emissiveColor: '#6e2512',
    emissiveIntensity: 0.34,
    lampInfluence: 0.65,
    velvetFuzz: 0.30,
  });

  const seatTrimMat = createGhibliToonMaterial(globals, {
    color: '#cc8f48',
    shadowMultiply: [0.76, 0.66, 0.54],
    emissiveColor: '#8f551a',
    emissiveIntensity: 0.28,
    lampInfluence: 0.55,
  });

  const curtainMat = createGhibliToonMaterial(globals, {
    color: '#f2dab0',
    shadowMultiply: [0.80, 0.72, 0.62],
    emissiveColor: '#d98e34',
    emissiveIntensity: 0.32,
    lampInfluence: 0.45,
    softFlat: true,
    side: THREE.DoubleSide,
  });

  const brassMat = createGhibliToonMaterial(globals, {
    color: '#e0b356',
    emissiveColor: '#9c6b1c',
    emissiveIntensity: 0.28,
    lampInfluence: 0.55,
    wetSpecular: 0.48,
  });

  const strapRingMat = createGhibliToonMaterial(globals, {
    color: '#fae4b4',
    emissiveColor: '#e0a246',
    emissiveIntensity: 0.34,
    lampInfluence: 0.45,
    softFlat: true,
  });

  const markerAmberMat = createGhibliToonMaterial(globals, {
    color: '#ffdf88',
    emissiveColor: '#ffb338',
    emissiveIntensity: 1.95,
    softFlat: true,
  });

  const taillightMaterial = createGhibliToonMaterial(globals, {
    color: '#d93228',
    emissiveColor: '#ff3a28',
    emissiveIntensity: 0.55,
    softFlat: true,
  });

  const glassMat = new THREE.MeshStandardMaterial({
    color: '#ffd68c',
    emissive: new THREE.Color('#e6902c'),
    emissiveIntensity: 0.14,
    transparent: true,
    opacity: 0.15,
    roughness: 0.16,
    metalness: 0.05,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  // ==================== 1. 地板与内收底盘（完全隐藏于侧裙之内，不再露出黑方块） ====================
  const floor = new THREE.Mesh(new THREE.BoxGeometry(5.96, 0.10, 2.02), woodFloorMat);
  floor.position.set(0, 0.44, 0);
  floor.receiveShadow = true;
  bodyGroup.add(floor);

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(5.20, 0.14, 1.54), darkChassisMat);
  chassis.position.set(0, 0.34, 0);
  bodyGroup.add(chassis);

  // ==================== 2. 圆润雕塑性侧裙与前后圆弧包头（真实轮拱挖空 + 温润倒角） ====================
  const southSkirt = new THREE.Mesh(
    createRoundedSideSkirtGeometry(-3.06, 3.08, 0.38, 1.32, [-1.92, 1.88], 0.48, 0.10),
    sageGreenMat
  );
  southSkirt.position.set(0, 0, 1.00);
  southSkirt.castShadow = true;
  bodyGroup.add(southSkirt);

  // 北侧 (-Z) 门前段 + 门后段侧裙（加宽门洞 x ∈ [-2.72, -1.32]，净宽 1.40*1.24=1.74m，大龙猫原尺寸零穿模通过！）
  const northSkirtFront = new THREE.Mesh(
    createRoundedSideSkirtGeometry(-3.06, -2.70, 0.38, 1.32, [], 0.48, 0.10),
    sageGreenMat
  );
  northSkirtFront.position.set(0, 0, -1.00);
  bodyGroup.add(northSkirtFront);

  const northSkirtBack = new THREE.Mesh(
    createRoundedSideSkirtGeometry(-1.34, 3.08, 0.38, 1.32, [1.88], 0.48, 0.10),
    sageGreenMat
  );
  northSkirtBack.position.set(0, 0, -1.00);
  northSkirtBack.castShadow = true;
  bodyGroup.add(northSkirtBack);

  // 温润圆弧前脸与圆弧车尾（完整包裹并向顶部柔和收拢）
  const frontLowerCurve = new THREE.Mesh(
    new THREE.CylinderGeometry(1.04, 1.06, 0.90, 28, 1, false, Math.PI, Math.PI),
    sageGreenMat
  );
  frontLowerCurve.scale.set(0.36, 1, 1);
  frontLowerCurve.position.set(-2.98, 0.85, 0);
  frontLowerCurve.castShadow = true;
  bodyGroup.add(frontLowerCurve);

  const rearLowerCurve = new THREE.Mesh(
    new THREE.CylinderGeometry(1.04, 1.06, 0.90, 28, 1, false, 0, Math.PI),
    sageGreenMat
  );
  rearLowerCurve.scale.set(0.28, 1, 1);
  rearLowerCurve.position.set(3.00, 0.85, 0);
  bodyGroup.add(rearLowerCurve);

  // 拱形轮眉暖金饰条 + 暖木下裙边饰条
  const fenderGeom = new THREE.TorusGeometry(0.49, 0.042, 10, 22, Math.PI);
  for (const fx of [-1.92, 1.88]) {
    for (const fz of [-1.05, 1.05]) {
      const fender = new THREE.Mesh(fenderGeom, sageGreenMat);
      fender.position.set(fx, 0.40, fz);
      bodyGroup.add(fender);

      const fenderTrim = new THREE.Mesh(
        new THREE.TorusGeometry(0.515, 0.016, 6, 22, Math.PI),
        warmGoldMat
      );
      fenderTrim.position.set(fx, 0.40, fz + Math.sign(fz) * 0.016);
      bodyGroup.add(fenderTrim);
    }
  }

  // 双层暖金米圆润腰线饰条（包裹车身一周）
  const beltSouth = new THREE.Mesh(new THREE.BoxGeometry(6.02, 0.085, 0.05), warmGoldMat);
  beltSouth.position.set(0.01, 1.29, 1.07);
  bodyGroup.add(beltSouth);

  const beltSubSouth = new THREE.Mesh(new THREE.BoxGeometry(5.98, 0.032, 0.04), butterCreamMat);
  beltSubSouth.position.set(0.01, 1.21, 1.065);
  bodyGroup.add(beltSubSouth);

  const beltNorthBack = new THREE.Mesh(new THREE.BoxGeometry(4.38, 0.085, 0.05), warmGoldMat);
  beltNorthBack.position.set(0.87, 1.29, -1.07);
  bodyGroup.add(beltNorthBack);

  const beltFrontCurve = new THREE.Mesh(
    new THREE.CylinderGeometry(1.07, 1.07, 0.085, 28, 1, false, Math.PI, Math.PI),
    warmGoldMat
  );
  beltFrontCurve.scale.set(0.36, 1, 1);
  beltFrontCurve.position.set(-2.98, 1.29, 0);
  bodyGroup.add(beltFrontCurve);

  const beltRearCurve = new THREE.Mesh(
    new THREE.CylinderGeometry(1.07, 1.07, 0.085, 28, 1, false, 0, Math.PI),
    warmGoldMat
  );
  beltRearCurve.scale.set(0.28, 1, 1);
  beltRearCurve.position.set(3.00, 1.29, 0);
  bodyGroup.add(beltRearCurve);

  // 温暖木饰内衬护墙板
  const innerSouthWall = new THREE.Mesh(new THREE.PlaneGeometry(5.84, 0.80), innerWoodWallMat);
  innerSouthWall.rotation.y = Math.PI;
  innerSouthWall.position.set(0.02, 0.88, 0.93);
  bodyGroup.add(innerSouthWall);

  const innerNorthWall = new THREE.Mesh(new THREE.PlaneGeometry(4.42, 0.80), innerWoodWallMat);
  innerNorthWall.position.set(0.80, 0.88, -0.93);
  bodyGroup.add(innerNorthWall);

  const innerRearWall = new THREE.Mesh(new THREE.PlaneGeometry(1.88, 0.82), innerWoodWallMat);
  innerRearWall.rotation.y = -Math.PI / 2;
  innerRearWall.position.set(2.68, 0.89, 0);
  bodyGroup.add(innerRearWall);

  // 门洞温暖木踏板 + 暖灯踏板条
  const stepMesh = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.08, 0.42), woodFloorMat);
  stepMesh.position.set(-2.05, 0.24, -0.92);
  bodyGroup.add(stepMesh);

  const stepGlowMat = createGhibliToonMaterial(globals, {
    color: '#fff3c4',
    emissiveColor: '#ffca66',
    emissiveIntensity: 1.25,
    softFlat: true,
  });
  const stepStrip = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.03, 0.05), stepGlowMat);
  stepStrip.position.set(-2.05, 0.47, -0.96);
  bodyGroup.add(stepStrip);

  // ==================== 3. 圆角复古车窗侧壁 + 完整圆润奶油屋顶 + 行李架 ====================
  const southWindows: [number, number][] = [
    [-2.88, -1.96],
    [-1.78, -0.82],
    [-0.64, 0.36],
    [0.54, 1.54],
    [1.72, 2.86],
  ];
  const southUpperWall = new THREE.Mesh(
    createRoundedWindowWallGeometry(-3.06, 3.08, 1.32, 2.48, southWindows, 0.10),
    butterCreamMat
  );
  southUpperWall.position.set(0, 0, 1.00);
  southUpperWall.castShadow = true;
  bodyGroup.add(southUpperWall);

  const northWindows: [number, number][] = [
    [-1.16, -0.26],
    [-0.08, 0.86],
    [1.04, 2.00],
    [2.18, 2.90],
  ];
  const northUpperBackWall = new THREE.Mesh(
    createRoundedWindowWallGeometry(-1.34, 3.08, 1.32, 2.48, northWindows, 0.10),
    butterCreamMat
  );
  northUpperBackWall.position.set(0, 0, -1.00);
  northUpperBackWall.castShadow = true;
  bodyGroup.add(northUpperBackWall);

  const northUpperFrontWall = new THREE.Mesh(
    createRoundedWindowWallGeometry(-3.06, -2.70, 1.32, 2.48, [], 0.10),
    butterCreamMat
  );
  northUpperFrontWall.position.set(0, 0, -1.00);
  bodyGroup.add(northUpperFrontWall);

  // 门洞上方奶油门楣
  const doorHeader = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.22, 0.12), butterCreamMat);
  doorHeader.position.set(-2.02, 2.37, -1.00);
  bodyGroup.add(doorHeader);

  // 圆润前挡风与后窗立柱（弧形包角）
  const frontUpperCurve = new THREE.Mesh(
    createRoundedWindowWallGeometry(-0.92, 0.92, 1.32, 2.48, [
      [-0.84, -0.06],
      [0.06, 0.84],
    ], 0.10),
    butterCreamMat
  );
  frontUpperCurve.rotation.y = Math.PI / 2;
  frontUpperCurve.position.set(-3.06, 0, 0);
  bodyGroup.add(frontUpperCurve);

  const rearUpperCurve = new THREE.Mesh(
    createRoundedWindowWallGeometry(-0.92, 0.92, 1.32, 2.48, [
      [-0.80, -0.08],
      [0.08, 0.80],
    ], 0.10),
    butterCreamMat
  );
  rearUpperCurve.rotation.y = Math.PI / 2;
  rearUpperCurve.position.set(3.08, 0, 0);
  bodyGroup.add(rearUpperCurve);

  // 暖木下窗台压条与暖米窗帘帷幔
  const woodSillSouth = new THREE.Mesh(new THREE.BoxGeometry(5.92, 0.045, 0.05), woodTrimMat);
  woodSillSouth.position.set(0.01, 1.36, 1.01);
  bodyGroup.add(woodSillSouth);

  const woodSillNorth = new THREE.Mesh(new THREE.BoxGeometry(4.46, 0.045, 0.05), woodTrimMat);
  woodSillNorth.position.set(0.79, 1.36, -1.01);
  bodyGroup.add(woodSillNorth);

  const southValance = new THREE.Mesh(new THREE.BoxGeometry(5.86, 0.12, 0.04), curtainMat);
  southValance.position.set(0.02, 2.24, 0.91);
  bodyGroup.add(southValance);

  const northValance = new THREE.Mesh(new THREE.BoxGeometry(4.36, 0.12, 0.04), curtainMat);
  northValance.position.set(0.80, 2.24, -0.91);
  bodyGroup.add(northValance);

  for (const px of [-0.73, 0.45, 1.63, 2.94]) {
    for (const cz of [0.91, -0.91]) {
      const valance = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.56, 0.04), curtainMat);
      valance.position.set(px, 2.02, cz);
      bodyGroup.add(valance);
    }
  }

  // 双雨刮器
  for (const wz of [-0.46, 0.46]) {
    const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.40, 0.02), darkChassisMat);
    wiper.rotation.x = 0.25;
    wiper.position.set(-3.14, 1.54, wz);
    bodyGroup.add(wiper);
  }

  // 完整 100% 对称圆弧奶油屋顶 + 柔和屋檐雨槽饰边
  const roofGeom = new THREE.CylinderGeometry(1.06, 1.06, 6.22, 32, 1, false, 0, Math.PI);
  roofGeom.rotateZ(Math.PI / 2);
  roofGeom.scale(1, 0.36, 1.0);
  const roofMesh = new THREE.Mesh(roofGeom, butterCreamMat);
  roofMesh.name = 'BusFullCurvedRoof';
  roofMesh.position.set(0.01, 2.46, 0);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  bodyGroup.add(roofMesh);

  // 前后圆润车顶帽檐，柔和过渡毫无棱角
  const frontVisor = new THREE.Mesh(
    new THREE.SphereGeometry(1.06, 24, 14, 0, Math.PI, 0, Math.PI * 0.5),
    butterCreamMat
  );
  frontVisor.rotation.y = Math.PI / 2;
  frontVisor.scale.set(1.0, 0.36, 0.28);
  frontVisor.position.set(-3.10, 2.46, 0);
  bodyGroup.add(frontVisor);

  const rearCap = new THREE.Mesh(
    new THREE.SphereGeometry(1.06, 24, 14, 0, Math.PI, 0, Math.PI * 0.5),
    butterCreamMat
  );
  rearCap.rotation.y = -Math.PI / 2;
  rearCap.scale.set(1.0, 0.36, 0.26);
  rearCap.position.set(3.12, 2.46, 0);
  bodyGroup.add(rearCap);

  // 屋檐四周暖金细装饰槽线
  for (const rz of [-1.05, 1.05]) {
    const gutter = new THREE.Mesh(new THREE.BoxGeometry(6.14, 0.036, 0.036), warmGoldMat);
    gutter.position.set(0.01, 2.46, rz);
    bodyGroup.add(gutter);
  }

  // 车顶内部发光暖金顶棚
  const innerRoofGeom = new THREE.CylinderGeometry(1.00, 1.00, 6.08, 24, 1, true, 0, Math.PI);
  innerRoofGeom.rotateZ(Math.PI / 2);
  innerRoofGeom.scale(1, 0.30, 1.0);
  const innerRoofMesh = new THREE.Mesh(innerRoofGeom, innerRoofMat);
  innerRoofMesh.position.set(0.01, 2.44, 0);
  bodyGroup.add(innerRoofMesh);

  // 昭和复古车顶木条行李架 + 小巧绑带旅行皮箱（极致温馨吉卜力生活感！）
  const rackGroup = new THREE.Group();
  rackGroup.position.set(0.92, 2.83, 0);
  for (const rz of [-0.62, 0.62]) {
    const sideRail = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 3.0, 8), chromeMat);
    sideRail.rotation.z = Math.PI / 2;
    sideRail.position.set(0, 0.08, rz);
    rackGroup.add(sideRail);
    for (const rx of [-1.4, 0, 1.4]) {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.11, 6), chromeMat);
      foot.position.set(rx, 0.02, rz);
      rackGroup.add(foot);
    }
  }
  for (const rx of [-1.50, 1.50]) {
    const endRail = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.24, 8), chromeMat);
    endRail.rotation.x = Math.PI / 2;
    endRail.position.set(rx, 0.08, 0);
    rackGroup.add(endRail);
  }
  for (let s = -2; s <= 2; s++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(2.94, 0.022, 0.09), woodTrimMat);
    slat.position.set(0, 0.01, s * 0.24);
    rackGroup.add(slat);
  }
  // 两只温润复古手提行李箱
  const case1 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.24, 0.48), seatCushionMat);
  case1.position.set(-0.55, 0.14, 0.12);
  case1.rotation.y = 0.06;
  rackGroup.add(case1);
  const case2 = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.20, 0.42), woodTrimMat);
  case2.position.set(0.32, 0.12, -0.14);
  case2.rotation.y = -0.08;
  rackGroup.add(case2);
  bodyGroup.add(rackGroup);

  // 车顶暖黄复古示廓灯
  for (const mz of [-0.56, 0.0, 0.56]) {
    const frontMarker = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 8), markerAmberMat);
    frontMarker.position.set(-3.19, 2.58, mz);
    bodyGroup.add(frontMarker);

    const rearMarker = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), taillightMaterial);
    rearMarker.position.set(3.21, 2.58, mz);
    bodyGroup.add(rearMarker);
  }
  for (const sx of [-2.35, 0.05, 2.45]) {
    for (const sz of [-1.06, 1.06]) {
      const sideLamp = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.045, 0.025), markerAmberMat);
      sideLamp.position.set(sx, 2.38, sz);
      bodyGroup.add(sideLamp);
    }
  }

  // ==================== 4. 暖光微透玻璃窗 ====================
  const southGlass = new THREE.Mesh(new THREE.PlaneGeometry(5.86, 0.90), glassMat);
  southGlass.position.set(0.02, 1.84, 0.98);
  bodyGroup.add(southGlass);

  const northGlass = new THREE.Mesh(new THREE.PlaneGeometry(4.42, 0.90), glassMat);
  northGlass.position.set(0.79, 1.84, -0.98);
  bodyGroup.add(northGlass);

  const frontGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.88, 0.90), glassMat);
  frontGlass.rotation.y = Math.PI / 2;
  frontGlass.position.set(-3.04, 1.84, 0);
  bodyGroup.add(frontGlass);

  const rearGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.88, 0.90), glassMat);
  rearGlass.rotation.y = -Math.PI / 2;
  rearGlass.position.set(3.06, 1.84, 0);
  bodyGroup.add(rearGlass);

  // ==================== 5. 温馨车厢内饰（让出前排净空给龙猫，小白龙猫稳坐窗边软座） ====================
  for (let i = 1; i < 4; i++) {
    const sx = -0.78 + i * 1.04;
    for (const sz of [-0.66, 0.66]) {
      const seatBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.48), seatCushionMat);
      seatBase.position.set(sx, 0.72, sz);
      bodyGroup.add(seatBase);

      const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.48, 0.48), seatCushionMat);
      seatBack.position.set(sx + 0.19, 0.99, sz);
      bodyGroup.add(seatBack);

      const seatTopRail = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.05, 0.50), seatTrimMat);
      seatTopRail.position.set(sx + 0.19, 1.24, sz);
      bodyGroup.add(seatTopRail);
    }
  }

  // 复古驾驶区
  const dashMesh = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.46, 0.84), innerWoodWallMat);
  dashMesh.position.set(-2.72, 0.94, 0.48);
  bodyGroup.add(dashMesh);

  const gaugeMat = createGhibliToonMaterial(globals, {
    color: '#fff6d0',
    emissiveColor: '#ffd478',
    emissiveIntensity: 1.4,
    softFlat: true,
  });
  const gauge = new THREE.Mesh(new THREE.CircleGeometry(0.08, 16), gaugeMat);
  gauge.rotation.y = Math.PI / 2;
  gauge.position.set(-2.50, 1.06, 0.50);
  bodyGroup.add(gauge);

  const steeringWheel = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.018, 8, 20), seatTrimMat);
  steeringWheel.rotation.set(0.35, Math.PI / 2, 0.48);
  steeringWheel.position.set(-2.36, 1.18, 0.50);
  bodyGroup.add(steeringWheel);

  // 黄铜扶手杆与环形吊环
  const railGeom = new THREE.CylinderGeometry(0.014, 0.014, 4.4, 8);
  railGeom.rotateZ(Math.PI / 2);
  const strapCordGeom = new THREE.CylinderGeometry(0.006, 0.006, 0.16, 6);
  const strapRingGeom = new THREE.TorusGeometry(0.048, 0.009, 6, 14);
  for (const rz of [-0.52, 0.52]) {
    const rail = new THREE.Mesh(railGeom, brassMat);
    rail.position.set(0.25, 2.34, rz);
    bodyGroup.add(rail);

    for (let s = 0; s < 5; s++) {
      const rx = -1.35 + s * 0.82;
      const cord = new THREE.Mesh(strapCordGeom, strapRingMat);
      cord.position.set(rx, 2.25, rz);
      bodyGroup.add(cord);

      const ring = new THREE.Mesh(strapRingGeom, strapRingMat);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(rx, 2.13, rz);
      bodyGroup.add(ring);
    }
  }

  // 四盏暖金钨丝顶灯 + 柔金氛围光晕
  const ceilingLightMat = createGhibliToonMaterial(globals, {
    color: '#fff2c4',
    emissiveColor: '#ffc960',
    emissiveIntensity: 1.75,
    softFlat: true,
    grainStrength: 0.0,
  });

  const cabinGlowSprites: THREE.Sprite[] = [];
  for (const lx of [-1.85, -0.62, 0.62, 1.85]) {
    const domeBase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.04, 16), brassMat);
    domeBase.position.set(lx, 2.58, 0);
    bodyGroup.add(domeBase);

    const domeGlass = new THREE.Mesh(
      new THREE.SphereGeometry(0.15, 16, 10, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5),
      ceilingLightMat
    );
    domeGlass.scale.set(1.25, 0.55, 1.0);
    domeGlass.position.set(lx, 2.57, 0);
    bodyGroup.add(domeGlass);

    const warmHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTex,
        color: '#ffaa38',
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    warmHalo.scale.set(1.55, 1.25, 1);
    warmHalo.position.set(lx, 2.15, 0);
    bodyGroup.add(warmHalo);
    cabinGlowSprites.push(warmHalo);
  }

  const cabinCenterHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: haloTex,
      color: '#ff9e2c',
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  cabinCenterHalo.scale.set(4.2, 1.8, 1);
  cabinCenterHalo.position.set(0.0, 1.75, 0.05);
  bodyGroup.add(cabinCenterHalo);
  cabinGlowSprites.push(cabinCenterHalo);

  const cabinLight = new THREE.PointLight('#ffcc6e', 0.0, 8.0, 1.25);
  cabinLight.position.set(0.0, 2.15, 0.0);
  bodyGroup.add(cabinLight);

  // 车门迎宾暖光锥
  const doorGlowMat = createVolumetricLampMaterial(globals, {
    color: '#ffc45c',
    opacity: 0.34,
    intensityUniform: doorGlowUniform,
  });
  const doorConeGeom = new THREE.CylinderGeometry(0.28, 1.38, 2.35, 22, 1, true);
  doorConeGeom.translate(0, -1.17, 0);
  const doorGlowCone = new THREE.Mesh(doorConeGeom, doorGlowMat);
  doorGlowCone.position.set(-2.05, 2.28, -1.04);
  doorGlowCone.rotation.x = -0.34;
  doorGlowCone.raycast = () => {};
  bodyGroup.add(doorGlowCone);

  const doorGlowSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: haloTex,
      color: '#ffd078',
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  doorGlowSprite.scale.set(1.65, 1.65, 1);
  doorGlowSprite.position.set(-2.05, 1.35, -1.05);
  bodyGroup.add(doorGlowSprite);

  // ==================== 6. 加宽双折式乘客门（净宽 1.40*1.24=1.74m，大龙猫原尺寸 100% 轻松登车） ====================
  const doorFrontPivot = new THREE.Group();
  doorFrontPivot.position.set(-2.70, 0.46, -0.98);
  const doorPanelGeom = new THREE.BoxGeometry(0.68, 1.78, 0.06);
  const dFront = new THREE.Mesh(doorPanelGeom, sageGreenMat);
  dFront.position.set(0.34, 0.89, 0);
  const dFrontGlass = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.78, 0.07), glassMat);
  dFrontGlass.position.set(0.34, 1.30, 0);
  doorFrontPivot.add(dFront, dFrontGlass);
  bodyGroup.add(doorFrontPivot);

  const doorRearPivot = new THREE.Group();
  doorRearPivot.position.set(-1.34, 0.46, -0.98);
  const dRear = new THREE.Mesh(doorPanelGeom, sageGreenMat);
  dRear.position.set(-0.34, 0.89, 0);
  const dRearGlass = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.78, 0.07), glassMat);
  dRearGlass.position.set(-0.34, 1.30, 0);
  doorRearPivot.add(dRear, dRearGlass);
  bodyGroup.add(doorRearPivot);

  // ==================== 7. 侧面路牌 + 圆润镀铬保险杠 + 格栅 + 后视镜 ====================
  const sideRouteMat = createGhibliToonMaterial(globals, {
    map: createDestinationTexture('稲荷前 · 七国山', '#f2e6c8', '#232820', 52),
    emissiveColor: '#ffe7aa',
    emissiveIntensity: 0.48,
    softFlat: true,
  });
  const sideSign = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.22), sideRouteMat);
  sideSign.rotation.y = Math.PI;
  sideSign.position.set(-0.88, 1.12, -1.08);
  bodyGroup.add(sideSign);

  const buildRoundedBumper = (xPos: number) => {
    const bGroup = new THREE.Group();
    bGroup.position.set(xPos, 0.44, 0);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 2.04, 12), chromeMat);
    bar.rotation.x = Math.PI / 2;
    bGroup.add(bar);
    for (const bz of [-1.02, 1.02]) {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.070, 12, 10), chromeMat);
      cap.position.set(0, 0, bz);
      bGroup.add(cap);
    }
    bodyGroup.add(bGroup);
  };
  buildRoundedBumper(-3.36);
  buildRoundedBumper(3.28);

  for (let g = 0; g < 4; g++) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.86, 8), chromeMat);
    bar.rotation.x = Math.PI / 2;
    bar.position.set(-3.35, 0.68 + g * 0.085, 0);
    bodyGroup.add(bar);
  }

  for (const mz of [-1.14, 1.14]) {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.28, 6), chromeMat);
    arm.rotation.x = Math.PI / 2;
    arm.position.set(-3.04, 1.86, mz * 0.96);
    bodyGroup.add(arm);

    const mirror = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.04, 14), chromeMat);
    mirror.rotation.z = Math.PI / 2;
    mirror.scale.set(1, 1, 0.85);
    mirror.position.set(-3.06, 1.86, mz * 1.06);
    bodyGroup.add(mirror);
  }

  // ==================== 8. 圆润黄铜大灯 + 体积光束 + 尾灯 ====================
  const headlightMat = createGhibliToonMaterial(globals, {
    color: '#fff9df',
    emissiveColor: '#ffebb0',
    emissiveIntensity: 2.55,
    softFlat: true,
  });

  const beamMat = createVolumetricLampMaterial(globals, {
    color: '#ffd67d',
    opacity: 0.30,
    intensityUniform: headBeamUniform,
  });
  const beamGeom = new THREE.CylinderGeometry(0.11, 1.48, 6.8, 20, 1, true);
  beamGeom.rotateZ(-Math.PI / 2);
  beamGeom.translate(-3.4, 0, 0);

  for (const hz of [-0.74, 0.74]) {
    const lampRing = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.07, 18), brassMat);
    lampRing.rotation.z = Math.PI / 2;
    lampRing.position.set(-3.26, 0.84, hz);
    bodyGroup.add(lampRing);

    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), headlightMat);
    bulb.scale.set(0.45, 1, 1);
    bulb.position.set(-3.29, 0.84, hz);
    bodyGroup.add(bulb);

    const beam = new THREE.Mesh(beamGeom, beamMat);
    beam.position.set(-3.30, 0.84, hz);
    beam.rotation.z = 0.06;
    beam.raycast = () => {};
    bodyGroup.add(beam);

    const hSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTex,
        color: '#ffe6a6',
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    hSprite.scale.set(0.84, 0.84, 1);
    hSprite.position.set(-3.34, 0.84, hz);
    bodyGroup.add(hSprite);

    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.05, 12), taillightMaterial);
    tail.rotation.z = Math.PI / 2;
    tail.position.set(3.26, 0.88, hz * 1.02);
    bodyGroup.add(tail);
  }

  const headSpotLight = new THREE.SpotLight('#ffdf98', 0.0, 16.0, Math.PI * 0.28, 0.75, 1.35);
  headSpotLight.position.set(-3.32, 0.92, 0);
  headSpotLight.target.position.set(-10.5, 0.0, 0);
  bodyGroup.add(headSpotLight);
  bodyGroup.add(headSpotLight.target);

  // ==================== 9. 4 只白边复古滚动车轮 ====================
  const wheels: THREE.Group[] = [];
  const wheelPositions: [number, number][] = [
    [-1.92, -0.94],
    [-1.92, 0.94],
    [1.88, -0.94],
    [1.88, 0.94],
  ];

  for (const [wx, wz] of wheelPositions) {
    const wGroup = new THREE.Group();
    wGroup.position.set(wx, 0.40, wz);

    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.40, 0.40, 0.24, 28), darkChassisMat);
    tire.rotation.x = Math.PI / 2;
    tire.castShadow = true;
    wGroup.add(tire);

    const whitewall = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.30, 0.25, 24), butterCreamMat);
    whitewall.rotation.x = Math.PI / 2;
    wGroup.add(whitewall);

    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.26, 20), sageGreenMat);
    dish.rotation.x = Math.PI / 2;
    wGroup.add(dish);

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.28, 16), chromeMat);
    hub.rotation.x = Math.PI / 2;
    wGroup.add(hub);

    bodyGroup.add(wGroup);
    wheels.push(wGroup);
  }

  // ==================== 10. 乘客挂载锚点 ====================
  const passengerAnchor = new THREE.Group();
  passengerAnchor.name = 'BusPassengerAnchor';
  passengerAnchor.position.set(-0.35, 0.48, 0.08);
  bodyGroup.add(passengerAnchor);

  return {
    root,
    bodyGroup,
    doorFrontPivot,
    doorRearPivot,
    wheels,
    passengerAnchor,
    headSpotLight,
    cabinLight,
    taillightMaterial,
    setLightsActive: (active: boolean) => {
      headSpotLight.intensity = active ? 20.0 : 0.0;
      cabinLight.intensity = active ? 9.5 : 0.0;
      headBeamUniform.value = active ? 1.05 : 0.0;
      for (const s of cabinGlowSprites) {
        s.visible = active;
      }
      if (!active) {
        doorGlowUniform.value = 0.0;
        doorGlowSprite.material.opacity = 0.0;
      }
    },
    setBraking: (braking: boolean) => {
      taillightMaterial.uniforms.uEmissiveIntensity.value = braking ? 2.05 : 0.55;
    },
    setDoorOpenAmount: (open: number) => {
      const a = THREE.MathUtils.clamp(open, 0, 1);
      doorFrontPivot.rotation.y = a * 1.52;
      doorRearPivot.rotation.y = -a * 1.52;
      doorGlowUniform.value = a * 0.85;
      doorGlowSprite.material.opacity = a * 0.24;
    },
  };
}
