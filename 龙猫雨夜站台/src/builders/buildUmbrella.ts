import * as THREE from 'three';
import { GlobalShaderUniforms, SCENE_SPEC } from '../config/sceneSpec';
import { createGhibliToonMaterial } from '../shaders/ghibliToonMaterial';
import { createGiantLotusLeafTexture } from '../textures/painterlyTextures';

export type UmbrellaMode = 'umbrella' | 'leaf';

export interface UmbrellaRig {
  root: THREE.Group;
  canopyGroup: THREE.Group;
  umbrellaVisualGroup: THREE.Group;
  leafVisualGroup: THREE.Group;
  ribTipLocalPositions: THREE.Vector3[];
  sampleCanopyTopLocal: (angle: number, radialNorm: number) => THREE.Vector3;
  interactiveMeshes: THREE.Object3D[];
  getMode: () => UmbrellaMode;
  setMode: (mode: UmbrellaMode) => void;
}

const CANOPY_RADIUS = 0.94;
const CANOPY_DROP = 0.22;
const RIBS = 8;
const SHAFT_TOP_Y = 1.46;

/**
 * 宽浅微斜 8 骨半透明雨伞曲面
 */
function evaluateCanopyPoint(angle: number, rNorm: number): THREE.Vector3 {
  const ribPhase = ((angle / (Math.PI * 2)) * RIBS) % 1;
  const normalizedPhase = ribPhase < 0 ? ribPhase + 1 : ribPhase;
  const betweenRibs = Math.sin(normalizedPhase * Math.PI);

  const scallopRadial = 1.0 - betweenRibs * 0.045 * Math.pow(rNorm, 1.5);
  const scallopLift = betweenRibs * 0.025 * Math.pow(rNorm, 2.0);

  const r = CANOPY_RADIUS * rNorm * scallopRadial;
  const dome = Math.pow(rNorm, 1.55) * CANOPY_DROP - scallopLift;
  const y = SHAFT_TOP_Y - dome;

  return new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r);
}

function createCanopyShellGeometry(): THREE.BufferGeometry {
  const segAng = 64;
  const segRad = 20;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let ir = 0; ir <= segRad; ir++) {
    const rNorm = ir / segRad;
    for (let ia = 0; ia <= segAng; ia++) {
      const u = ia / segAng;
      const angle = u * Math.PI * 2;
      const p = evaluateCanopyPoint(angle, rNorm);
      positions.push(p.x, p.y, p.z);
      uvs.push(u, rNorm);
    }
  }

  const stride = segAng + 1;
  for (let ir = 0; ir < segRad; ir++) {
    for (let ia = 0; ia < segAng; ia++) {
      const a = ir * stride + ia;
      const b = a + 1;
      const c = (ir + 1) * stride + ia;
      const d = c + 1;
      indices.push(a, d, b, a, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/**
 * 龙猫巨型遮雨荷叶 3D 波浪有机曲面（圆润舒展荷叶冠 + 自然荷叶波浪褶边 + 微凹小缺口）
 */
function evaluateLotusLeafPoint(angle: number, rNorm: number): THREE.Vector3 {
  // 有机微不对称荷叶轮廓 + 右前侧经典小叶缺口
  const cleftDiff = Math.atan2(Math.sin(angle - 0.85), Math.cos(angle - 0.85));
  const cleft = Math.exp(-Math.pow(cleftDiff / 0.22, 2)) * 0.14 * Math.pow(rNorm, 1.3);
  const edgeOrganic =
    1.0 +
    0.075 * Math.cos(angle - 0.3) +
    0.042 * Math.sin(angle * 3.0 + 0.5) +
    0.028 * Math.cos(angle * 7.0 - 0.4) -
    cleft;

  const rx = 1.05 * rNorm * edgeOrganic;
  const rz = 0.96 * rNorm * edgeOrganic;

  // 中心微拱、边缘自然柔垂且带荷叶波浪起伏
  const dome = Math.pow(rNorm, 1.75) * 0.21;
  const ruffle =
    (Math.sin(angle * 7.0 + 0.4) * 0.046 + Math.cos(angle * 11.0 - 0.2) * 0.022) *
    Math.pow(rNorm, 1.65);
  const veinLift = Math.cos(angle * 11.0) * 0.008 * Math.sin(rNorm * Math.PI);
  const y = SHAFT_TOP_Y - 0.04 - dome + ruffle + veinLift;

  return new THREE.Vector3(Math.cos(angle) * rx, y, Math.sin(angle) * rz);
}

function createGiantLotusLeafGeometry(): THREE.BufferGeometry {
  const segAng = 72;
  const segRad = 22;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let ir = 0; ir <= segRad; ir++) {
    const rNorm = ir / segRad;
    for (let ia = 0; ia <= segAng; ia++) {
      const angle = (ia / segAng) * Math.PI * 2;
      const p = evaluateLotusLeafPoint(angle, rNorm);
      positions.push(p.x, p.y, p.z);
      // 平面圆盘 UV 映射，彻底零接缝
      uvs.push(0.5 + Math.cos(angle) * rNorm * 0.48, 0.5 + Math.sin(angle) * rNorm * 0.48);
    }
  }

  const stride = segAng + 1;
  for (let ir = 0; ir < segRad; ir++) {
    for (let ia = 0; ia < segAng; ia++) {
      const a = ir * stride + ia;
      const b = a + 1;
      const c = (ir + 1) * stride + ia;
      const d = c + 1;
      indices.push(a, d, b, a, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

export function buildUmbrella(globals: GlobalShaderUniforms): UmbrellaRig {
  const root = new THREE.Group();
  root.name = 'UmbrellaRoot';

  // 从龙猫右手 (0.54, 1.22, 0.34) 向左上方倾斜延伸，伞面中心完全越过双耳且保持充足净空不穿模
  const targetDir = new THREE.Vector3(-0.34, 1.32, -0.14).normalize();
  root.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), targetDir);

  const canopyGroup = new THREE.Group();
  canopyGroup.name = 'UmbrellaCanopyGroup';
  root.add(canopyGroup);

  const umbrellaVisualGroup = new THREE.Group();
  umbrellaVisualGroup.name = 'DarkUmbrellaVisual';
  canopyGroup.add(umbrellaVisualGroup);

  const leafVisualGroup = new THREE.Group();
  leafVisualGroup.name = 'GiantLotusLeafVisual';
  leafVisualGroup.visible = false;
  canopyGroup.add(leafVisualGroup);

  // ==================== 1. 经典深炭不透明 8 骨雨伞（任意角度均不透底、不漏穿模） ====================
  const canopyMat = createGhibliToonMaterial(globals, {
    color: '#1b2029',
    shadowMultiply: [0.42, 0.46, 0.56],
    side: THREE.DoubleSide,
    transparent: false,
    opacity: 1.0,
    warmRimStrength: 0.48,
    lampInfluence: 0.72,
    skyStrength: 0.88,
    wetSpecular: 0.44,
    translucentGlow: 0.22,
    grainStrength: 0.012,
  });

  const ribMat = createGhibliToonMaterial(globals, {
    color: '#343840',
    shadowMultiply: [0.5, 0.52, 0.6],
    warmRimStrength: 0.28,
    lampInfluence: 0.7,
    wetSpecular: 0.24,
  });

  const woodShaftMat = createGhibliToonMaterial(globals, {
    color: SCENE_SPEC.colors.umbrellaShaft,
    shadowMultiply: [0.52, 0.50, 0.55],
    warmRimStrength: 0.35,
    lampInfluence: 0.9,
    wetSpecular: 0.20,
  });

  const canopyMesh = new THREE.Mesh(createCanopyShellGeometry(), canopyMat);
  canopyMesh.name = 'UmbrellaTranslucentCanopy';
  canopyMesh.castShadow = true;
  canopyMesh.receiveShadow = true;
  umbrellaVisualGroup.add(canopyMesh);

  // 8 根细金属伞骨、斜撑及滴水锚点
  const umbrellaRibTips: THREE.Vector3[] = [];
  for (let i = 0; i < RIBS; i++) {
    const angle = (i / RIBS) * Math.PI * 2 + Math.PI / RIBS;
    const pTop = evaluateCanopyPoint(angle, 0.04);
    const pMid = evaluateCanopyPoint(angle, 0.55);
    const pTip = evaluateCanopyPoint(angle, 1.0);
    umbrellaRibTips.push(pTip.clone());

    const ribCurve = new THREE.CatmullRomCurve3([
      pTop.clone().add(new THREE.Vector3(0, -0.020, 0)),
      pMid.clone().add(new THREE.Vector3(0, -0.022, 0)),
      pTip.clone().add(new THREE.Vector3(0, -0.014, 0)),
    ]);
    umbrellaVisualGroup.add(
      new THREE.Mesh(new THREE.TubeGeometry(ribCurve, 12, 0.0036, 6, false), ribMat)
    );

    const runnerPos = new THREE.Vector3(0, SHAFT_TOP_Y - 0.22, 0);
    const strutTarget = pMid.clone().add(new THREE.Vector3(0, -0.018, 0));
    const strutLen = runnerPos.distanceTo(strutTarget);
    const strutGeom = new THREE.CylinderGeometry(0.0028, 0.0028, strutLen, 6);
    const strutMesh = new THREE.Mesh(strutGeom, ribMat);
    strutMesh.position.copy(runnerPos).add(strutTarget).multiplyScalar(0.5);
    strutMesh.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      strutTarget.clone().sub(runnerPos).normalize()
    );
    umbrellaVisualGroup.add(strutMesh);
  }

  const ferrule = new THREE.Mesh(new THREE.ConeGeometry(0.015, 0.095, 10), woodShaftMat);
  ferrule.position.set(0, SHAFT_TOP_Y + 0.048, 0);
  umbrellaVisualGroup.add(ferrule);

  const shaftTop = SHAFT_TOP_Y + 0.01;
  const shaftBot = -0.14;
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.011, 0.011, shaftTop - shaftBot, 12),
    woodShaftMat
  );
  shaft.position.set(0, (shaftTop + shaftBot) * 0.5, 0);
  umbrellaVisualGroup.add(shaft);

  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 12), woodShaftMat);
  knob.scale.set(1.0, 1.35, 1.0);
  knob.position.set(0, shaftBot - 0.012, 0);
  umbrellaVisualGroup.add(knob);

  // ==================== 2. 经典吉卜力透光巨型绿荷叶 ====================
  const lotusLeafMat = createGhibliToonMaterial(globals, {
    map: createGiantLotusLeafTexture(),
    shadowMultiply: [0.36, 0.50, 0.40],
    side: THREE.DoubleSide,
    warmRimStrength: 0.58,
    lampInfluence: 1.35,
    skyStrength: 0.92,
    wetSpecular: 0.48,
    translucentGlow: 1.55,
    windSway: 0.018,
    grainStrength: 0.014,
  });

  const lotusStemMat = createGhibliToonMaterial(globals, {
    color: '#4f7d32',
    shadowMultiply: [0.38, 0.48, 0.40],
    warmRimStrength: 0.42,
    lampInfluence: 1.15,
    wetSpecular: 0.28,
  });

  // 荷叶冠轻柔摆平展开在龙猫头顶正上方，被路灯穿透发出治愈的翡翠黄绿光！
  const leafCrownPivot = new THREE.Group();
  leafCrownPivot.position.set(0, SHAFT_TOP_Y - 0.04, 0);
  leafCrownPivot.rotation.set(0.08, 0.0, -0.24);
  const lotusLeafGeom = createGiantLotusLeafGeometry();
  lotusLeafGeom.translate(0, -(SHAFT_TOP_Y - 0.04), 0);
  const lotusLeafMesh = new THREE.Mesh(lotusLeafGeom, lotusLeafMat);
  lotusLeafMesh.name = 'GiantLotusLeafCanopy';
  lotusLeafMesh.castShadow = true;
  lotusLeafMesh.receiveShadow = true;
  leafCrownPivot.add(lotusLeafMesh);

  // 叶底柔绿叶柄托结
  const petioleNode = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), lotusStemMat);
  petioleNode.scale.set(1.25, 0.72, 1.25);
  petioleNode.position.set(0, -0.022, 0);
  leafCrownPivot.add(petioleNode);
  leafVisualGroup.add(leafCrownPivot);

  // 自然微弯粗壮绿荷茎（从龙猫小爪中向上优雅托起大荷叶）
  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, -0.15, 0.0),
    new THREE.Vector3(0.025, 0.35, 0.015),
    new THREE.Vector3(0.038, 0.88, 0.010),
    new THREE.Vector3(0.0, SHAFT_TOP_Y - 0.055, 0.0),
  ]);
  const stemMesh = new THREE.Mesh(new THREE.TubeGeometry(stemCurve, 20, 0.0155, 10, false), lotusStemMat);
  stemMesh.name = 'GiantLotusLeafStem';
  stemMesh.castShadow = true;
  leafVisualGroup.add(stemMesh);

  // 共享滴水锚点（保持与当前道具边缘完美对齐）
  let currentMode: UmbrellaMode = 'umbrella';

  const setMode = (mode: UmbrellaMode) => {
    currentMode = mode;
    const isUmbrella = mode === 'umbrella';
    umbrellaVisualGroup.visible = isUmbrella;
    canopyMesh.visible = isUmbrella;
    shaft.visible = isUmbrella;
    knob.visible = isUmbrella;

    leafVisualGroup.visible = !isUmbrella;
    lotusLeafMesh.visible = !isUmbrella;
    stemMesh.visible = !isUmbrella;
  };
  setMode('umbrella');

  return {
    root,
    canopyGroup,
    umbrellaVisualGroup,
    leafVisualGroup,
    ribTipLocalPositions: umbrellaRibTips,
    sampleCanopyTopLocal: (angle: number, rNorm: number) => {
      if (currentMode === 'leaf') {
        const p = evaluateLotusLeafPoint(angle, rNorm);
        p.y += 0.012;
        return p;
      }
      const p = evaluateCanopyPoint(angle, rNorm);
      p.y += 0.008;
      return p;
    },
    interactiveMeshes: [canopyMesh, shaft, knob, lotusLeafMesh, stemMesh],
    getMode: () => currentMode,
    setMode,
  };
}
