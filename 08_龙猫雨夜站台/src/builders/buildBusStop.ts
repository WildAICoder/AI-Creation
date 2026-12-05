import * as THREE from 'three';
import { GlobalShaderUniforms, SCENE_SPEC } from '../config/sceneSpec';
import { createGhibliToonMaterial } from '../shaders/ghibliToonMaterial';
import {
  createBusStopSignBackTexture,
  createBusStopSignFrontTexture,
  createConcreteTexture,
  createRustedPoleTexture,
  createTimetableTexture,
} from '../textures/busStopTextures';

export interface BusStopRig {
  root: THREE.Group;
  swayPivot: THREE.Group;
  interactiveMeshes: THREE.Object3D[];
}

export function buildBusStop(globals: GlobalShaderUniforms): BusStopRig {
  const root = new THREE.Group();
  root.name = 'BusStopRoot';
  root.position.set(...SCENE_SPEC.anchors.busStopPos);
  root.rotation.y = SCENE_SPEC.anchors.busStopRotY;

  // 1. 风化苔藓圆形水泥底座（稳固扎根地面，充分承接路灯暖光）
  const concreteMat = createGhibliToonMaterial(globals, {
    map: createConcreteTexture(),
    shadowMultiply: [0.54, 0.58, 0.64],
    warmRimStrength: 0.36,
    lampInfluence: 1.48,
    skyStrength: 0.85,
    wetSpecular: 0.16,
  });

  const baseProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.18, 0.0),
    new THREE.Vector2(0.18, 0.085),
    new THREE.Vector2(0.155, 0.115),
    new THREE.Vector2(0.025, 0.115),
    new THREE.Vector2(0.0, 0.115),
  ];
  const baseMesh = new THREE.Mesh(new THREE.LatheGeometry(baseProfile, 28), concreteMat);
  baseMesh.name = 'BusStopConcreteBase';
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  root.add(baseMesh);

  // 摇晃枢轴位于水泥座顶口（y = 0.10），点击路牌时立柱与圆牌整体弹性摇曳！
  const pivotY = 0.10;
  const swayPivot = new THREE.Group();
  swayPivot.name = 'BusStopSwayPivot';
  swayPivot.position.set(0, pivotY, 0);
  root.add(swayPivot);

  // 2. 深棕锈蚀立柱
  const poleMat = createGhibliToonMaterial(globals, {
    map: createRustedPoleTexture(),
    shadowMultiply: [0.52, 0.54, 0.62],
    warmRimStrength: 0.62,
    lampInfluence: 1.52,
    wetSpecular: 0.32,
  });

  const poleHeight = 1.62;
  const poleMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.025, poleHeight, 16), poleMat);
  poleMesh.name = 'BusStopPole';
  poleMesh.position.set(0, poleHeight * 0.5, 0);
  poleMesh.castShadow = true;
  swayPivot.add(poleMesh);

  // 3. 中段复古时刻表牌
  const timetableMat = createGhibliToonMaterial(globals, {
    map: createTimetableTexture(),
    shadowMultiply: [0.60, 0.62, 0.68],
    warmRimStrength: 0.38,
    lampInfluence: 1.62,
    wetSpecular: 0.14,
  });

  const metalBackMat = createGhibliToonMaterial(globals, {
    map: createBusStopSignBackTexture(),
    shadowMultiply: [0.48, 0.50, 0.58],
    warmRimStrength: 0.42,
    lampInfluence: 1.35,
    wetSpecular: 0.22,
  });

  const ttWidth = 0.175;
  const ttHeight = 0.265;
  const ttDepth = 0.016;
  const ttGroup = new THREE.Group();
  ttGroup.position.set(0, 0.94 - pivotY, 0.022);

  const ttBox = new THREE.Mesh(new THREE.BoxGeometry(ttWidth, ttHeight, ttDepth), metalBackMat);
  ttBox.name = 'BusStopTimetableBox';
  ttBox.castShadow = true;
  ttGroup.add(ttBox);

  const ttFace = new THREE.Mesh(new THREE.PlaneGeometry(ttWidth - 0.004, ttHeight - 0.004), timetableMat);
  ttFace.name = 'BusStopTimetableFace';
  ttFace.position.z = ttDepth * 0.5 + 0.0015;
  ttGroup.add(ttFace);
  swayPivot.add(ttGroup);

  // 4. 顶部暗朱红双面圆形站牌（「七国山行 / 稲荷前 / バス停」）
  const signRadius = 0.235;
  const signDepth = 0.020;
  const signY = 1.48 - pivotY;
  const signGroup = new THREE.Group();
  signGroup.position.set(0, signY, 0.018);

  const rimGeom = new THREE.CylinderGeometry(signRadius, signRadius, signDepth, 36);
  rimGeom.rotateX(Math.PI / 2);
  const rimMesh = new THREE.Mesh(rimGeom, metalBackMat);
  rimMesh.name = 'BusStopSignRim';
  rimMesh.castShadow = true;
  signGroup.add(rimMesh);

  const frontMat = createGhibliToonMaterial(globals, {
    map: createBusStopSignFrontTexture(),
    shadowMultiply: [0.64, 0.66, 0.72],
    warmRimStrength: 0.56,
    lampInfluence: 1.72,
    wetSpecular: 0.28,
  });
  const frontDisc = new THREE.Mesh(new THREE.CircleGeometry(signRadius - 0.002, 40), frontMat);
  frontDisc.name = 'BusStopSignFront';
  frontDisc.position.z = signDepth * 0.5 + 0.0015;
  signGroup.add(frontDisc);

  const backDisc = new THREE.Mesh(new THREE.CircleGeometry(signRadius - 0.002, 40), metalBackMat);
  backDisc.name = 'BusStopSignBack';
  backDisc.rotation.y = Math.PI;
  backDisc.position.z = -signDepth * 0.5 - 0.0015;
  signGroup.add(backDisc);

  swayPivot.add(signGroup);

  for (const yOff of [-0.13, 0.13]) {
    const strap = new THREE.Mesh(new THREE.CylinderGeometry(0.029, 0.029, 0.022, 14), poleMat);
    strap.position.set(0, signY + yOff, 0);
    swayPivot.add(strap);
  }

  // 站牌与立柱隐形扩展点击热区，点击圆牌、时刻表或立柱周边都能顺畅触发摇晃
  const hitMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    colorWrite: false,
  });
  const signHitMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.16, 16), hitMat);
  signHitMesh.rotation.x = Math.PI / 2;
  signHitMesh.position.set(0, signY, 0.018);
  signHitMesh.name = 'BusStopSignHitTarget';
  swayPivot.add(signHitMesh);

  const poleHitMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 1.65, 12), hitMat);
  poleHitMesh.position.set(0, 0.84, 0.018);
  poleHitMesh.name = 'BusStopPoleHitTarget';
  swayPivot.add(poleHitMesh);

  return {
    root,
    swayPivot,
    interactiveMeshes: [
      poleMesh,
      ttBox,
      ttFace,
      rimMesh,
      frontDisc,
      backDisc,
      signHitMesh,
      poleHitMesh,
      baseMesh,
    ],
  };
}
