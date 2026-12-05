import * as THREE from 'three';
import {
  GlobalShaderUniforms,
  getRoadCenterZ,
  ROAD_HALF_WIDTH,
  SCENE_SPEC,
} from '../config/sceneSpec';
import { createGhibliToonMaterial } from '../shaders/ghibliToonMaterial';
import { createWetGroundMaterial } from '../shaders/wetGroundShader';
import { createMossTexture } from '../textures/painterlyTextures';

/**
 * 构建前景右侧湿润青苔绿丘与小碎野花（绒毛苔藓肌理，绝非塑料反光球）
 */
function buildMossMoundAndFlowers(globals: GlobalShaderUniforms): THREE.Group {
  const group = new THREE.Group();
  group.name = 'MossMoundAndFlowers';
  group.position.set(...SCENE_SPEC.anchors.mossMoundPos);

  const moundGeom = new THREE.SphereGeometry(1.0, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.54);
  const pos = moundGeom.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const bump =
      1.0 +
      Math.sin(x * 4.5 + z * 3.4) * 0.11 +
      Math.cos(z * 6.0 - x * 3.1) * 0.08 +
      Math.sin(x * 11.0 - z * 9.0) * 0.025;
    pos.setXYZ(i, x * 0.88 * bump, Math.max(0, y * 0.28 * bump), z * 0.48 * bump);
  }
  moundGeom.computeVertexNormals();

  const mossMat = createGhibliToonMaterial(globals, {
    map: createMossTexture(),
    shadowMultiply: [0.42, 0.50, 0.42],
    warmRimStrength: 0.18,
    lampInfluence: 0.78,
    skyStrength: 0.86,
    wetSpecular: 0.08,
    velvetFuzz: 0.28,
    grainStrength: 0.035,
  });

  const moundMesh = new THREE.Mesh(moundGeom, mossMat);
  moundMesh.rotation.y = -0.18;
  moundMesh.receiveShadow = true;
  moundMesh.castShadow = true;
  group.add(moundMesh);

  // 14 朵森林小白/浅粉碎野花点缀在青苔土丘后缘
  const stemMat = createGhibliToonMaterial(globals, {
    color: '#32582c',
    shadowMultiply: [0.5, 0.6, 0.5],
    lampInfluence: 0.85,
  });
  const petalWhiteMat = createGhibliToonMaterial(globals, {
    color: '#ece6da',
    shadowMultiply: [0.68, 0.72, 0.78],
    lampInfluence: 0.95,
    emissiveColor: '#dcd5c6',
    emissiveIntensity: 0.08,
  });
  const petalPinkMat = createGhibliToonMaterial(globals, {
    color: '#e6b8c4',
    shadowMultiply: [0.68, 0.68, 0.74],
    lampInfluence: 0.95,
  });

  const flowerCoords: [number, number, number, boolean][] = [
    [-0.45, 0.22, -0.32, true],
    [-0.32, 0.26, -0.38, false],
    [-0.18, 0.28, -0.26, true],
    [-0.04, 0.25, -0.40, true],
    [0.08, 0.29, -0.30, false],
    [0.22, 0.24, -0.36, true],
    [0.36, 0.21, -0.28, false],
    [0.48, 0.18, -0.24, true],
    [-0.56, 0.16, -0.18, false],
    [0.14, 0.27, -0.16, true],
    [-0.12, 0.24, -0.14, false],
  ];

  for (const [fx, fy, fz, isWhite] of flowerCoords) {
    const h = 0.12 + Math.abs(Math.sin(fx * 12)) * 0.12;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.005, h, 5), stemMat);
    stem.position.set(fx, fy + h * 0.4, fz);
    stem.rotation.z = fx * 0.25;
    group.add(stem);

    const blossom = new THREE.Mesh(
      new THREE.SphereGeometry(0.022, 8, 6),
      isWhite ? petalWhiteMat : petalPinkMat
    );
    blossom.scale.set(1.2, 0.55, 1.2);
    blossom.position.set(fx - Math.sin(fx * 0.25) * h * 0.35, fy + h * 0.88, fz);
    group.add(blossom);
  }

  return group;
}

export interface GroundRig {
  root: THREE.Group;
  groundMesh: THREE.Mesh;
}

export function buildGround(globals: GlobalShaderUniforms): GroundRig {
  const root = new THREE.Group();
  root.name = 'GroundRoot';

  // 1. 72m x 72m 柔和林间公路与森林地面（无硬灰色切边路缘石）
  const size = 72;
  const segs = 140;
  const planeGeom = new THREE.PlaneGeometry(size, size, segs, segs);
  planeGeom.rotateX(-Math.PI / 2);

  const pos = planeGeom.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);

    const roadZ = getRoadCenterZ(x);
    const distFromRoad = Math.abs(z - roadZ);

    let y = 0;
    if (distFromRoad < ROAD_HALF_WIDTH) {
      const norm = distFromRoad / ROAD_HALF_WIDTH;
      y = (1 - norm * norm) * 0.024;
    } else if (distFromRoad < ROAD_HALF_WIDTH + 1.4 && z < roadZ) {
      y = 0;
    } else {
      const outside = Math.max(0, distFromRoad - (ROAD_HALF_WIDTH + 0.9));
      const undulation = (Math.sin(x * 0.35 + z * 0.25) + Math.cos(z * 0.42 - x * 0.28)) * 0.08;
      const gentleSlope = Math.min(outside * 0.05, 0.50);
      const dStop = Math.hypot(x - SCENE_SPEC.anchors.totoroPos[0], z - SCENE_SPEC.anchors.totoroPos[2]);
      const dBus = Math.hypot(x - SCENE_SPEC.anchors.busStopPos[0], z - SCENE_SPEC.anchors.busStopPos[2]);
      const flatMask =
        THREE.MathUtils.smoothstep(dStop, 1.4, 3.2) * THREE.MathUtils.smoothstep(dBus, 0.9, 2.2);
      y = (gentleSlope + undulation) * flatMask;
    }
    pos.setY(i, y);
  }
  planeGeom.computeVertexNormals();

  const groundMesh = new THREE.Mesh(planeGeom, createWetGroundMaterial(globals));
  groundMesh.name = 'ForestRoadAndGround';
  groundMesh.receiveShadow = true;
  root.add(groundMesh);

  // 2. 右侧前景湿润青苔土丘与小白野花（已移除公路南侧围挡，视野通透无遮挡）
  root.add(buildMossMoundAndFlowers(globals));

  return { root, groundMesh };
}
