import * as THREE from 'three';
import { GlobalShaderUniforms, getRoadCenterZ, ROAD_HALF_WIDTH, SCENE_SPEC } from '../config/sceneSpec';
import { createGhibliToonMaterial } from '../shaders/ghibliToonMaterial';
import {
  createBarkTexture,
  createFoliageClusterTexture,
  createGrassBladeTexture,
} from '../textures/painterlyTextures';

function createRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function createAncientTrunkGeometry(
  height: number,
  baseRadius: number,
  topRadius: number,
  bendX: number,
  seed: number
): THREE.BufferGeometry {
  const segR = 28;
  const segY = 34;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iy = 0; iy <= segY; iy++) {
    const v = iy / segY;
    const y = v * height;
    const rootFlare = Math.exp(-v * 7.5) * 0.42 * baseRadius;
    const rMain = THREE.MathUtils.lerp(baseRadius, topRadius, Math.pow(v, 0.72)) + rootFlare;
    const cx = Math.sin(v * Math.PI * 0.85) * bendX;
    const cz = Math.cos(v * Math.PI * 0.65) * bendX * 0.28;

    for (let ix = 0; ix <= segR; ix++) {
      const u = ix / segR;
      const a = u * Math.PI * 2;
      const buttress = Math.pow(Math.max(0, Math.cos(a * 4.0 + seed)), 2.2) * Math.exp(-v * 5.2) * 0.28;
      const furrow = Math.sin(a * 11.0 + v * 3.5 + seed) * 0.022 + Math.cos(a * 19.0 - v * 2.0) * 0.010;
      const r = rMain * (1.0 + buttress) + furrow;

      positions.push(cx + Math.cos(a) * r, y, cz + Math.sin(a) * r);
      uvs.push(u * 2.0, v * 3.5);
    }
  }

  const stride = segR + 1;
  for (let iy = 0; iy < segY; iy++) {
    for (let ix = 0; ix < segR; ix++) {
      const a = iy * stride + ix;
      const b = a + 1;
      const c = (iy + 1) * stride + ix;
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

function createCrossedCardGeometry(width: number, height: number): THREE.BufferGeometry {
  const g1 = new THREE.PlaneGeometry(width, height);
  g1.translate(0, height * 0.45, 0);

  const g2 = new THREE.PlaneGeometry(width, height);
  g2.rotateY(Math.PI * 0.48);
  g2.rotateX(0.18);
  g2.translate(0, height * 0.45, 0);

  const pos1 = g1.getAttribute('position');
  const pos2 = g2.getAttribute('position');
  const uv1 = g1.getAttribute('uv');
  const uv2 = g2.getAttribute('uv');
  const norm1 = g1.getAttribute('normal');
  const norm2 = g2.getAttribute('normal');

  const positions = new Float32Array((pos1.count + pos2.count) * 3);
  positions.set(pos1.array as Float32Array, 0);
  positions.set(pos2.array as Float32Array, pos1.count * 3);

  const uvs = new Float32Array((uv1.count + uv2.count) * 2);
  uvs.set(uv1.array as Float32Array, 0);
  uvs.set(uv2.array as Float32Array, uv1.count * 2);

  const normals = new Float32Array((norm1.count + norm2.count) * 3);
  normals.set(norm1.array as Float32Array, 0);
  normals.set(norm2.array as Float32Array, norm1.count * 3);

  const idx1 = g1.getIndex()!.array;
  const idx2 = g2.getIndex()!.array;
  const indices = new Uint16Array(idx1.length + idx2.length);
  indices.set(idx1, 0);
  for (let i = 0; i < idx2.length; i++) {
    indices[idx1.length + i] = idx2[i] + pos1.count;
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  merged.setIndex(new THREE.BufferAttribute(indices, 1));
  return merged;
}

export function buildForest(globals: GlobalShaderUniforms): THREE.Group {
  const root = new THREE.Group();
  root.name = 'ForestRoot';
  const rng = createRng(20263609);

  const barkTex = createBarkTexture();
  const barkMat = createGhibliToonMaterial(globals, {
    map: barkTex,
    shadowMultiply: [0.42, 0.44, 0.56],
    warmRimStrength: 0.25,
    lampInfluence: 1.0,
    skyStrength: 0.78,
    wetSpecular: 0.20,
    grainStrength: 0.025,
  });

  // 1. 360° 深靛蓝暮夜迷雾天穹球
  const skyDomeMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTopCol: { value: new THREE.Color(SCENE_SPEC.colors.skyTop) },
      uMistCol: { value: new THREE.Color(SCENE_SPEC.colors.skyMist) },
      uBotCol: { value: new THREE.Color(SCENE_SPEC.colors.skyBottom) },
    },
    vertexShader: /* glsl */ `
      varying vec3 vLocalDir;
      void main() {
        vLocalDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uTopCol;
      uniform vec3 uMistCol;
      uniform vec3 uBotCol;
      varying vec3 vLocalDir;
      void main() {
        float h = vLocalDir.y;
        float mistBand = exp(-pow((h - 0.12) * 4.8, 2.0));
        vec3 base = mix(uBotCol, uTopCol, smoothstep(-0.15, 0.55, h));
        vec3 col = mix(base, uMistCol, mistBand * 0.90);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(54, 32, 20), skyDomeMat);
  skyDome.raycast = () => {};
  root.add(skyDome);

  // 2. 站台左后方与右后方湿润深红褐色古杉树干 + 粗壮枝桠与常春藤攀援叶簇
  const leftTree = new THREE.Group();
  leftTree.position.set(...SCENE_SPEC.anchors.leftTreePos);
  const leftTrunk = new THREE.Mesh(createAncientTrunkGeometry(8.0, 0.56, 0.38, -0.14, 4.2), barkMat);
  leftTrunk.castShadow = true;
  leftTrunk.receiveShadow = true;
  leftTree.add(leftTrunk);

  const addHeroBranch = (
    parent: THREE.Group,
    pts: [number, number, number][],
    rStart: number,
    rEnd: number
  ) => {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    const bGeom = new THREE.TubeGeometry(curve, 14, rStart, 8, false);
    const posAttr = bGeom.getAttribute('position');
    const center = new THREE.Vector3();
    for (let i = 0; i < posAttr.count; i++) {
      const ring = Math.floor(i / 9) / 14;
      curve.getPointAt(THREE.MathUtils.clamp(ring, 0, 1), center);
      const scale = THREE.MathUtils.lerp(1.0, rEnd / rStart, ring);
      posAttr.setXYZ(
        i,
        center.x + (posAttr.getX(i) - center.x) * scale,
        center.y + (posAttr.getY(i) - center.y) * scale,
        center.z + (posAttr.getZ(i) - center.z) * scale
      );
    }
    bGeom.computeVertexNormals();
    const bMesh = new THREE.Mesh(bGeom, barkMat);
    bMesh.castShadow = true;
    parent.add(bMesh);
  };

  // 左古树向林间舒展枝桠
  addHeroBranch(leftTree, [[0.1, 2.75, 0.0], [0.85, 3.15, -0.15], [1.65, 3.45, -0.35]], 0.14, 0.04);
  addHeroBranch(leftTree, [[-0.1, 2.25, -0.1], [-0.95, 2.65, -0.45], [-1.75, 2.95, -0.65]], 0.13, 0.04);
  addHeroBranch(leftTree, [[0.05, 3.55, 0.15], [0.95, 3.92, 0.35], [1.85, 4.05, 0.25]], 0.12, 0.035);
  root.add(leftTree);

  const rightTree = new THREE.Group();
  rightTree.position.set(...SCENE_SPEC.anchors.rightTreePos);
  const rightTrunk = new THREE.Mesh(createAncientTrunkGeometry(8.0, 0.58, 0.40, 0.14, 1.4), barkMat);
  rightTrunk.castShadow = true;
  rightTrunk.receiveShadow = true;
  rightTree.add(rightTrunk);

  // 右古树自然垂伸枝桠
  addHeroBranch(rightTree, [[-0.15, 2.85, -0.05], [-0.95, 3.22, -0.25], [-1.75, 3.48, -0.35]], 0.14, 0.04);
  addHeroBranch(rightTree, [[0.12, 2.15, -0.1], [0.95, 2.55, -0.35], [1.85, 2.85, -0.55]], 0.13, 0.04);
  addHeroBranch(rightTree, [[-0.10, 3.65, 0.12], [-1.05, 3.98, 0.22], [-1.95, 4.10, 0.15]], 0.12, 0.035);
  root.add(rightTree);

  // 3. 360° 环绕森林树干群（公路南北两侧与东西远处，柔滑雾化暮蓝树影）
  const distantMat = createGhibliToonMaterial(globals, {
    color: SCENE_SPEC.colors.distantTrunk,
    shadowMultiply: [0.46, 0.52, 0.65],
    warmRimStrength: 0.06,
    lampInfluence: 0.35,
    skyStrength: 0.72,
    wetSpecular: 0.04,
    grainStrength: 0.015,
  });

  const trunkSpecs: { x: number; z: number; r: number; h: number; tilt: number }[] = [];
  const isClearOfRoadAndCamera = (x: number, z: number) => {
    const roadZ = getRoadCenterZ(x);
    if (Math.abs(z - roadZ) < ROAD_HALF_WIDTH + 1.05) return false;
    if (x > -3.1 && x < 2.2 && z > -1.35 && z < roadZ) return false;
    // 公路南侧（默认相机所在一侧）留出充裕拉远视野净空，彻底避免拉远视角被树干遮挡
    if (z > roadZ) {
      if (Math.abs(x) < 12.5 && z < 20.5) return false;
      if (z - roadZ < ROAD_HALF_WIDTH + 5.2) return false;
    }
    return true;
  };

  for (let i = 0; i < 220; i++) {
    const x = (rng() - 0.5) * 56;
    const z = -22 + rng() * 52;
    if (!isClearOfRoadAndCamera(x, z)) continue;
    trunkSpecs.push({
      x,
      z,
      r: 0.16 + rng() * 0.28,
      h: 7.5 + rng() * 5.0,
      tilt: (rng() - 0.5) * 0.055,
    });
  }

  const baseTrunkGeom = new THREE.CylinderGeometry(0.72, 1.15, 1.0, 10);
  baseTrunkGeom.translate(0, 0.5, 0);
  const forestTrunksInst = new THREE.InstancedMesh(baseTrunkGeom, distantMat, trunkSpecs.length);
  const dummy = new THREE.Object3D();
  const colorTmp = new THREE.Color();

  trunkSpecs.forEach((t, idx) => {
    dummy.position.set(t.x, 0, t.z);
    dummy.rotation.set(0, rng() * Math.PI * 2, t.tilt);
    dummy.scale.set(t.r, t.h, t.r);
    dummy.updateMatrix();
    forestTrunksInst.setMatrixAt(idx, dummy.matrix);
  });
  forestTrunksInst.instanceMatrix.needsUpdate = true;
  root.add(forestTrunksInst);

  // 4. 360° 柔和深翠绿灌木丛、中层林木树冠枝叶、常春藤与顶部垂叶树冠
  const bushTex = createFoliageClusterTexture('bush');
  const canopyTex = createFoliageClusterTexture('canopy');
  const ivyTex = createFoliageClusterTexture('ivy');

  const bushMat = createGhibliToonMaterial(globals, {
    map: bushTex,
    alphaTest: 0.32,
    side: THREE.DoubleSide,
    shadowMultiply: [0.46, 0.55, 0.62],
    warmRimStrength: 0.22,
    lampInfluence: 1.48,
    skyStrength: 0.92,
    windSway: 0.05,
  });

  const canopyMat = createGhibliToonMaterial(globals, {
    map: canopyTex,
    alphaTest: 0.28,
    side: THREE.DoubleSide,
    shadowMultiply: [0.44, 0.54, 0.66],
    warmRimStrength: 0.14,
    lampInfluence: 0.85,
    skyStrength: 0.88,
    windSway: 0.04,
  });

  const ivyMat = createGhibliToonMaterial(globals, {
    map: ivyTex,
    alphaTest: 0.30,
    side: THREE.DoubleSide,
    shadowMultiply: [0.44, 0.54, 0.58],
    warmRimStrength: 0.22,
    lampInfluence: 1.25,
    skyStrength: 0.88,
    windSway: 0.03,
  });

  // 4a. 古树干攀援常春藤（为左右前景古杉增添浓郁自然森系细节）
  const ivyCardGeom = new THREE.PlaneGeometry(0.46, 0.46);
  const ivySpecs: { pos: THREE.Vector3; rot: THREE.Euler; sc: number; col: string }[] = [];
  const heroTrunks: { pos: [number, number, number]; r: number; dir: number }[] = [
    { pos: SCENE_SPEC.anchors.leftTreePos, r: 0.52, dir: 1 },
    { pos: SCENE_SPEC.anchors.rightTreePos, r: 0.54, dir: -1 },
  ];
  for (const ht of heroTrunks) {
    for (let k = 0; k < 28; k++) {
      const f = k / 28;
      const y = 0.55 + f * 3.85;
      const ang = ht.dir * (f * Math.PI * 2.2 - 0.8) + (rng() - 0.5) * 0.35;
      const rad = THREE.MathUtils.lerp(ht.r, ht.r * 0.78, f) + 0.05;
      ivySpecs.push({
        pos: new THREE.Vector3(ht.pos[0] + Math.cos(ang) * rad, y, ht.pos[2] + Math.sin(ang) * rad),
        rot: new THREE.Euler((rng() - 0.5) * 0.25, -ang + Math.PI * 0.5, (rng() - 0.5) * 0.4),
        sc: 0.72 + rng() * 0.65,
        col: rng() > 0.45 ? '#355e34' : '#23462c',
      });
    }
  }
  const ivyInst = new THREE.InstancedMesh(ivyCardGeom, ivyMat, ivySpecs.length);
  ivySpecs.forEach((sp, idx) => {
    dummy.position.copy(sp.pos);
    dummy.rotation.copy(sp.rot);
    dummy.scale.setScalar(sp.sc);
    dummy.updateMatrix();
    ivyInst.setMatrixAt(idx, dummy.matrix);
    ivyInst.setColorAt(idx, colorTmp.set(sp.col));
  });
  ivyInst.instanceMatrix.needsUpdate = true;
  if (ivyInst.instanceColor) ivyInst.instanceColor.needsUpdate = true;
  root.add(ivyInst);

  // 4b. 为每棵背景森林树干生成多层茂密树冠枝叶（彻底消除光秃秃只有树干的空荡感！）
  const isInsideHeroClearance = (x: number, y: number, z: number): boolean =>
    x > -2.15 && x < 2.35 && z > -2.05 && z < 1.85 && y < 4.15;

  const treeCrownSpecs: { x: number; y: number; z: number; sc: number; col: string }[] = [];
  for (const t of trunkSpecs) {
    // 跳过南侧相机近区（已有安全过滤，此处再保险）
    if (t.z > 4.0 && Math.abs(t.x) < 12.0 && t.z < 19.5) continue;
    const layers = 4;
    for (let l = 0; l < layers; l++) {
      const frac = l / (layers - 1);
      const cy = THREE.MathUtils.lerp(1.95, Math.min(t.h * 0.66, 5.4), frac) + (rng() - 0.5) * 0.55;
      const spread = (1.15 - frac * 0.35) * (0.75 + t.r * 2.2);
      const countPerLayer = l === 0 ? 2 : 3;
      for (let m = 0; m < countPerLayer; m++) {
        const ang = rng() * Math.PI * 2;
        const dist = (0.18 + rng() * 0.85) * spread;
        const px = t.x + Math.cos(ang) * dist;
        const py = cy + (rng() - 0.5) * 0.35;
        const pz = t.z + Math.sin(ang) * dist;
        if (isInsideHeroClearance(px, py, pz)) continue;
        const isWarmNear = Math.hypot(t.x, t.z) < 6.8 && cy < 3.6;
        const palette = isWarmNear
          ? ['#325838', '#264a34', '#3f673a']
          : ['#183430', '#1d3d36', '#132a2a', '#24473b'];
        treeCrownSpecs.push({
          x: px,
          y: py,
          z: pz,
          sc: (0.95 + rng() * 0.95) * (1.05 - frac * 0.22),
          col: palette[Math.floor(rng() * palette.length)],
        });
      }
    }
  }
  const treeCrownGeom = createCrossedCardGeometry(1.05, 0.92);
  const treeCrownInst = new THREE.InstancedMesh(treeCrownGeom, canopyMat, treeCrownSpecs.length);
  treeCrownSpecs.forEach((sp, idx) => {
    dummy.position.set(sp.x, sp.y, sp.z);
    dummy.rotation.set((rng() - 0.5) * 0.45, rng() * Math.PI * 2, (rng() - 0.5) * 0.38);
    dummy.scale.setScalar(sp.sc);
    dummy.updateMatrix();
    treeCrownInst.setMatrixAt(idx, dummy.matrix);
    treeCrownInst.setColorAt(idx, colorTmp.set(sp.col));
  });
  treeCrownInst.instanceMatrix.needsUpdate = true;
  if (treeCrownInst.instanceColor) treeCrownInst.instanceColor.needsUpdate = true;
  root.add(treeCrownInst);

  interface BushZone {
    x: number;
    y: number;
    z: number;
    rx: number;
    ry: number;
    rz: number;
    count: number;
    warmBias: number;
  }

  const bushZones: BushZone[] = [
    // 站台后方连续柔和灌木墙（填满林底不漏光秃平面）
    { x: -3.2, y: 0.45, z: -0.75, rx: 1.2, ry: 0.70, rz: 0.9, count: 105, warmBias: 0.15 },
    { x: -1.7, y: 0.46, z: -1.35, rx: 1.3, ry: 0.72, rz: 0.9, count: 115, warmBias: 0.30 },
    { x: 0.1, y: 0.46, z: -1.65, rx: 1.5, ry: 0.70, rz: 0.9, count: 120, warmBias: 0.65 },
    { x: 1.9, y: 0.50, z: -1.15, rx: 1.3, ry: 0.74, rz: 0.9, count: 120, warmBias: 0.75 },
    { x: 3.3, y: 0.48, z: -0.55, rx: 1.2, ry: 0.70, rz: 0.9, count: 105, warmBias: 0.35 },
    // 中深景森林灌木层
    { x: -3.8, y: 0.54, z: -3.5, rx: 2.3, ry: 0.84, rz: 1.5, count: 115, warmBias: 0.0 },
    { x: -0.4, y: 0.54, z: -3.9, rx: 2.6, ry: 0.85, rz: 1.6, count: 125, warmBias: 0.10 },
    { x: 3.2, y: 0.56, z: -3.6, rx: 2.3, ry: 0.85, rz: 1.5, count: 115, warmBias: 0.10 },
    { x: -2.4, y: 0.64, z: -6.2, rx: 3.2, ry: 0.94, rz: 1.8, count: 105, warmBias: 0.0 },
    { x: 2.2, y: 0.64, z: -6.2, rx: 3.2, ry: 0.94, rz: 1.8, count: 105, warmBias: 0.0 },
  ];

  // 沿东西公路南北两侧密植灌木带；南侧中央大视野区域推后至 Z=17.2，拉远绝不挡镜头
  for (let x = -22; x <= 22; x += 4.2) {
    const roadZ = getRoadCenterZ(x);
    if (Math.abs(x) > 3.6) {
      bushZones.push({
        x: x + (rng() - 0.5) * 1.2,
        y: 0.46,
        z: roadZ - ROAD_HALF_WIDTH - 1.15 - rng() * 0.9,
        rx: 1.35,
        ry: 0.68,
        rz: 0.95,
        count: 60,
        warmBias: 0.15,
      });
    }
    if (Math.abs(x) > 8.5) {
      bushZones.push({
        x: x + (rng() - 0.5) * 1.2,
        y: 0.46,
        z: roadZ + ROAD_HALF_WIDTH + 2.4 + rng() * 1.2,
        rx: 1.4,
        ry: 0.68,
        rz: 1.0,
        count: 60,
        warmBias: 0.15,
      });
    }
  }
  // 远南侧森林边缘灌丛（360° 转头可见，距相机拉远极限仍留足空间）
  bushZones.push(
    { x: -5.0, y: 0.58, z: 20.4, rx: 3.0, ry: 0.84, rz: 1.6, count: 80, warmBias: 0.0 },
    { x: 0.0, y: 0.58, z: 20.6, rx: 3.0, ry: 0.84, rz: 1.6, count: 80, warmBias: 0.0 },
    { x: 5.0, y: 0.58, z: 20.4, rx: 3.0, ry: 0.84, rz: 1.6, count: 80, warmBias: 0.0 }
  );

  const totalBushCards = bushZones.reduce((acc, z) => acc + z.count, 0);
  const bushCardGeom = createCrossedCardGeometry(0.56, 0.48);
  const bushInstanced = new THREE.InstancedMesh(bushCardGeom, bushMat, totalBushCards);

  let bIdx = 0;
  for (const zone of bushZones) {
    for (let i = 0; i < zone.count; i++) {
      const phi = rng() * Math.PI * 2;
      const cosT = rng() * 0.94;
      const sinT = Math.sqrt(1 - cosT * cosT);
      const rad = 0.25 + rng() * 0.78;

      const px = zone.x + Math.cos(phi) * sinT * zone.rx * rad;
      const py = Math.max(0.0, zone.y * 0.48 + cosT * zone.ry * rad - 0.14);
      const pz = zone.z + Math.sin(phi) * sinT * zone.rz * rad;

      dummy.position.set(px, py, pz);
      dummy.rotation.set((rng() - 0.5) * 0.45, rng() * Math.PI * 2, (rng() - 0.5) * 0.35);
      const sc = 0.75 + rng() * 0.75;
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      bushInstanced.setMatrixAt(bIdx, dummy.matrix);

      const topMix = THREE.MathUtils.clamp(cosT * 0.8 + zone.warmBias * 0.6, 0, 1);
      if (zone.warmBias > 0.45 && topMix > 0.5) {
        colorTmp.set('#557539').lerp(new THREE.Color('#274736'), rng() * 0.35);
      } else if (topMix > 0.45) {
        colorTmp.set('#284c3e').lerp(new THREE.Color('#3b5d42'), rng() * 0.5);
      } else {
        colorTmp.set('#142a28').lerp(new THREE.Color('#1d3a36'), rng() * 0.6);
      }
      bushInstanced.setColorAt(bIdx, colorTmp);
      bIdx++;
    }
  }
  bushInstanced.instanceMatrix.needsUpdate = true;
  if (bushInstanced.instanceColor) bushInstanced.instanceColor.needsUpdate = true;
  root.add(bushInstanced);

  // 顶部与中层森林垂叶树冠（左右古树枝叶 + 丰茂中层树冠层次，保留龙猫正后方一点深蓝暮色呼吸窗）
  const canopyZones = [
    // 左右前景古杉垂枝密叶（饱满包裹画面两侧中高层）
    { x: -3.2, y: 3.35, z: -1.45, rx: 2.1, ry: 1.05, rz: 1.4, count: 135 },
    { x: -4.4, y: 2.25, z: -2.1, rx: 1.8, ry: 0.95, rz: 1.3, count: 95 },
    { x: 2.8, y: 3.35, z: -1.35, rx: 2.1, ry: 1.05, rz: 1.4, count: 140 },
    { x: 4.2, y: 2.25, z: -2.0, rx: 1.8, ry: 0.95, rz: 1.3, count: 95 },
    // 中景林间中层树冠与高低错落枝叶（彻底填补树干之间的空荡感！）
    { x: -2.6, y: 2.35, z: -4.2, rx: 2.3, ry: 1.05, rz: 1.6, count: 105 },
    { x: 0.0, y: 2.55, z: -5.6, rx: 2.8, ry: 1.05, rz: 1.8, count: 95 },
    { x: 2.8, y: 2.35, z: -4.1, rx: 2.3, ry: 1.05, rz: 1.6, count: 105 },
    { x: 0.0, y: 3.85, z: -3.2, rx: 3.8, ry: 1.05, rz: 1.9, count: 145 },
    { x: -7.2, y: 3.5, z: -2.8, rx: 4.2, ry: 1.45, rz: 3.0, count: 120 },
    { x: 7.2, y: 3.5, z: -2.8, rx: 4.2, ry: 1.45, rz: 3.0, count: 120 },
    { x: 0.0, y: 5.0, z: 22.2, rx: 14.5, ry: 1.4, rz: 3.5, count: 130 },
  ];
  const canopySpecs: { x: number; y: number; z: number; sc: number; col: string }[] = [];
  for (const cz of canopyZones) {
    for (let i = 0; i < cz.count; i++) {
      const phi = rng() * Math.PI * 2;
      const r = Math.sqrt(rng());
      const px = cz.x + Math.cos(phi) * r * cz.rx;
      const py = cz.y + (rng() - 0.5) * cz.ry;
      const pz = cz.z + Math.sin(phi) * r * cz.rz;
      if (isInsideHeroClearance(px, py, pz)) continue;
      canopySpecs.push({
        x: px,
        y: py,
        z: pz,
        sc: 0.85 + rng() * 0.95,
        col: rng() > 0.5 ? '#204237' : '#152e2d',
      });
    }
  }
  const canopyGeom = createCrossedCardGeometry(0.95, 0.85);
  const canopyInstanced = new THREE.InstancedMesh(canopyGeom, canopyMat, canopySpecs.length);
  canopySpecs.forEach((sp, idx) => {
    dummy.position.set(sp.x, sp.y, sp.z);
    dummy.rotation.set((rng() - 0.5) * 0.5, rng() * Math.PI * 2, (rng() - 0.5) * 0.4);
    dummy.scale.setScalar(sp.sc);
    dummy.updateMatrix();
    canopyInstanced.setMatrixAt(idx, dummy.matrix);
    canopyInstanced.setColorAt(idx, colorTmp.set(sp.col));
  });
  canopyInstanced.instanceMatrix.needsUpdate = true;
  if (canopyInstanced.instanceColor) canopyInstanced.instanceColor.needsUpdate = true;
  root.add(canopyInstanced);

  // 5. 路边柔和嫩绿野草带（围绕站牌、电线杆及右侧青苔石，自然舒展）
  const grassTex = createGrassBladeTexture();
  const grassMat = createGhibliToonMaterial(globals, {
    map: grassTex,
    alphaTest: 0.30,
    side: THREE.DoubleSide,
    shadowMultiply: [0.46, 0.56, 0.52],
    warmRimStrength: 0.10,
    lampInfluence: 0.95,
    skyStrength: 0.82,
    windSway: 0.08,
  });

  const grassSpecs: { x: number; y: number; z: number; sx: number; sy: number; ry: number; color: string }[] = [
    { x: -2.65, y: 0.0, z: 0.15, sx: 0.68, sy: 0.56, ry: 0.25, color: '#39613b' },
    { x: -2.28, y: 0.0, z: 0.02, sx: 0.56, sy: 0.46, ry: -0.2, color: '#477041' },
    { x: -1.78, y: 0.0, z: 0.08, sx: 0.54, sy: 0.44, ry: 0.45, color: '#4d7743' },
    { x: -1.25, y: 0.0, z: 0.02, sx: 0.56, sy: 0.48, ry: -0.35, color: '#4c7542' },
    { x: -0.82, y: 0.0, z: -0.25, sx: 0.62, sy: 0.52, ry: 0.2, color: '#3f683d' },
    { x: 0.95, y: 0.0, z: -0.15, sx: 0.64, sy: 0.54, ry: -0.3, color: '#456f3f' },
    { x: 1.38, y: 0.0, z: 0.18, sx: 0.62, sy: 0.52, ry: 0.22, color: '#4e7944' },
    { x: 2.35, y: 0.0, z: 0.35, sx: 0.72, sy: 0.62, ry: -0.45, color: '#3a623a' },
    { x: 2.85, y: 0.0, z: -0.25, sx: 0.76, sy: 0.65, ry: 0.3, color: '#2f5335' },
    { x: -3.2, y: 0.0, z: getRoadCenterZ(-3.2) + ROAD_HALF_WIDTH + 0.55, sx: 0.72, sy: 0.62, ry: 0.4, color: '#2a4d3a' },
    { x: 3.4, y: 0.0, z: getRoadCenterZ(3.4) + ROAD_HALF_WIDTH + 0.55, sx: 0.72, sy: 0.62, ry: -0.4, color: '#2d523d' },
  ];

  const grassGeom = createCrossedCardGeometry(0.70, 0.72);
  const fgGrassInst = new THREE.InstancedMesh(grassGeom, grassMat, grassSpecs.length);
  grassSpecs.forEach((sp, idx) => {
    dummy.position.set(sp.x, sp.y, sp.z);
    dummy.rotation.set(0.06, sp.ry, 0);
    dummy.scale.set(sp.sx, sp.sy, sp.sx);
    dummy.updateMatrix();
    fgGrassInst.setMatrixAt(idx, dummy.matrix);
    fgGrassInst.setColorAt(idx, colorTmp.set(sp.color));
  });
  fgGrassInst.instanceMatrix.needsUpdate = true;
  if (fgGrassInst.instanceColor) fgGrassInst.instanceColor.needsUpdate = true;
  root.add(fgGrassInst);

  return root;
}
