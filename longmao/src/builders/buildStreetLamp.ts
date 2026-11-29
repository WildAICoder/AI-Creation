import * as THREE from 'three';
import { GlobalShaderUniforms, getRoadCenterZ, ROAD_HALF_WIDTH, SCENE_SPEC } from '../config/sceneSpec';
import { createGhibliToonMaterial } from '../shaders/ghibliToonMaterial';
import { createVolumetricLampMaterial } from '../shaders/volumetricLampShader';
import { createGlowSpriteTexture } from '../textures/painterlyTextures';

export interface StreetLampRig {
  root: THREE.Group;
  spotLight: THREE.SpotLight;
  fillPointLight: THREE.PointLight;
  bulbMaterial: THREE.ShaderMaterial;
  hoodInnerMat: THREE.ShaderMaterial;
  haloSprite: THREE.Sprite;
  coneMaterial: THREE.ShaderMaterial;
  interactiveMeshes: THREE.Object3D[];
}

export function buildStreetLamp(globals: GlobalShaderUniforms): StreetLampRig {
  const root = new THREE.Group();
  root.name = 'StreetLampRoot';

  const polePos = new THREE.Vector3(...SCENE_SPEC.anchors.lampPolePos);
  const bulbPos = new THREE.Vector3(...SCENE_SPEC.anchors.lampBulbPos);
  const neckPos = new THREE.Vector3(bulbPos.x, bulbPos.y + 0.12, bulbPos.z);

  // 优雅墨绿青铜金属杆（强暖边光 + 湿润高光，使灯杆内缘自然泛出参考图同款金边！）
  const bronzePoleMat = createGhibliToonMaterial(globals, {
    color: SCENE_SPEC.colors.poleBronze,
    shadowMultiply: [0.42, 0.48, 0.56],
    warmRimStrength: 0.92,
    lampInfluence: 1.35,
    wetSpecular: 0.45,
    grainStrength: 0.01,
  });

  // 1. 复古三层阶梯式铸铁灯座
  const basePts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.14, 0.0),
    new THREE.Vector2(0.14, 0.055),
    new THREE.Vector2(0.105, 0.075),
    new THREE.Vector2(0.095, 0.22),
    new THREE.Vector2(0.068, 0.28),
    new THREE.Vector2(0.056, 0.42),
    new THREE.Vector2(0.044, 0.46),
  ];
  const pedestal = new THREE.Mesh(new THREE.LatheGeometry(basePts, 24), bronzePoleMat);
  pedestal.position.copy(polePos);
  pedestal.castShadow = true;
  root.add(pedestal);

  // 2. 柔美弧形弯颈灯杆（加高灯头至 Y=3.46m，确保龙猫跳起撑伞也绝对不会与灯罩穿模）
  const archCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(polePos.x, 0.42, polePos.z),
    new THREE.Vector3(polePos.x, 1.85, polePos.z),
    new THREE.Vector3(polePos.x, 3.22, polePos.z + 0.02),
    new THREE.Vector3(polePos.x + 0.14, 3.72, polePos.z + 0.04),
    new THREE.Vector3((polePos.x + neckPos.x) * 0.5, 3.92, (polePos.z + neckPos.z) * 0.5 + 0.03),
    new THREE.Vector3(neckPos.x - 0.14, 3.74, neckPos.z - 0.02),
    neckPos,
  ]);

  // 变径弧形管：采用无扭转参考标架 (Binormal 始终指向 +Z)，彻底消除 Frenet 翻转导致的条纹环！
  const archSegs = 56;
  const radSegs = 16;
  const posArr: number[] = [];
  const uvArr: number[] = [];
  const idxArr: number[] = [];
  const pt = new THREE.Vector3();
  const tan = new THREE.Vector3();
  const refZ = new THREE.Vector3(0, 0, 1);
  const N = new THREE.Vector3();
  const B = new THREE.Vector3();
  const nrm = new THREE.Vector3();

  for (let i = 0; i <= archSegs; i++) {
    const t = i / archSegs;
    archCurve.getPointAt(t, pt);
    archCurve.getTangentAt(t, tan).normalize();
    N.crossVectors(tan, refZ).normalize();
    B.crossVectors(N, tan).normalize();

    const r = THREE.MathUtils.lerp(0.042, 0.024, Math.pow(t, 0.8));
    for (let j = 0; j <= radSegs; j++) {
      const a = (j / radSegs) * Math.PI * 2;
      nrm.set(
        Math.cos(a) * N.x + Math.sin(a) * B.x,
        Math.cos(a) * N.y + Math.sin(a) * B.y,
        Math.cos(a) * N.z + Math.sin(a) * B.z
      ).normalize();
      posArr.push(pt.x + r * nrm.x, pt.y + r * nrm.y, pt.z + r * nrm.z);
      uvArr.push(j / radSegs, t);
    }
  }
  for (let i = 0; i < archSegs; i++) {
    for (let j = 0; j < radSegs; j++) {
      const a = i * (radSegs + 1) + j;
      const b = a + 1;
      const c = (i + 1) * (radSegs + 1) + j;
      const d = c + 1;
      idxArr.push(a, d, b, a, c, d);
    }
  }
  const archGeom = new THREE.BufferGeometry();
  archGeom.setAttribute('position', new THREE.Float32BufferAttribute(posArr, 3));
  archGeom.setAttribute('uv', new THREE.Float32BufferAttribute(uvArr, 2));
  archGeom.setIndex(idxArr);
  archGeom.computeVertexNormals();

  const archMesh = new THREE.Mesh(archGeom, bronzePoleMat);
  archMesh.name = 'ArchedLampPost';
  archMesh.castShadow = true;
  root.add(archMesh);

  // 3. 复古深墨绿铁皮灯罩（顶部外壁严格保持深色不发光，仅底碗内壁与下方灯泡向下洒出暖光！）
  const headGroup = new THREE.Group();
  headGroup.position.copy(neckPos);
  headGroup.rotation.set(0.0, 0.0, 0.0);
  root.add(headGroup);

  const hoodOuterMat = createGhibliToonMaterial(globals, {
    color: '#202c2a',
    shadowMultiply: [0.46, 0.54, 0.64],
    warmRimStrength: 0.0,
    lampInfluence: 0.0,
    skyStrength: 0.95,
    wetSpecular: 0.28,
  });

  const hoodInnerMat = createGhibliToonMaterial(globals, {
    color: '#ffe49c',
    emissiveColor: '#ffc856',
    emissiveIntensity: 1.05,
    softFlat: true,
    side: THREE.BackSide,
  });

  // 严格自下而上定义经典复古钟形深墨绿铁皮灯罩（顶部圆润钟形轮廓清晰可见，绝不泛黄，仅灯罩底口向下照亮）
  const hoodPoints = [
    new THREE.Vector2(0.305, -0.116),
    new THREE.Vector2(0.285, -0.095),
    new THREE.Vector2(0.215, -0.042),
    new THREE.Vector2(0.140, 0.020),
    new THREE.Vector2(0.088, 0.072),
    new THREE.Vector2(0.056, 0.106),
    new THREE.Vector2(0.036, 0.130),
    new THREE.Vector2(0.020, 0.138),
  ];
  const hoodOuter = new THREE.Mesh(new THREE.LatheGeometry(hoodPoints, 36), hoodOuterMat);
  hoodOuter.name = 'LampHoodOuter';
  hoodOuter.castShadow = true;
  headGroup.add(hoodOuter);

  // 细金属卷边圈，清晰勾勒灯罩深色下沿轮廓
  const rimCollar = new THREE.Mesh(new THREE.TorusGeometry(0.302, 0.009, 10, 36), hoodOuterMat);
  rimCollar.rotation.x = Math.PI / 2;
  rimCollar.position.y = -0.116;
  headGroup.add(rimCollar);

  // 内壁嵌套于深色外壳之内（仅仰视灯底可见明亮暖光内碗，绝不穿透顶部外壳）
  const hoodInnerPts = hoodPoints
    .slice(0, 4)
    .map((p) => new THREE.Vector2(p.x * 0.92, p.y - 0.008));
  const hoodInner = new THREE.Mesh(new THREE.LatheGeometry(hoodInnerPts, 32), hoodInnerMat);
  hoodInner.name = 'LampHoodInner';
  headGroup.add(hoodInner);

  // 4. 暖白钨丝灯泡（悬于深色灯罩正下方，仅向下发出柔和温润光晕）
  const bulbMaterial = createGhibliToonMaterial(globals, {
    color: '#fff9dc',
    emissiveColor: '#ffeaad',
    emissiveIntensity: 2.35,
    softFlat: true,
    grainStrength: 0.0,
  });
  const bulbGeom = new THREE.SphereGeometry(0.056, 20, 16);
  bulbGeom.scale(1.18, 0.80, 1.18);
  const bulbMesh = new THREE.Mesh(bulbGeom, bulbMaterial);
  bulbMesh.name = 'StreetLampBulb';
  bulbMesh.position.set(0, -0.128, 0);
  headGroup.add(bulbMesh);

  // 灯头隐形扩展点击热区，确保用户点击灯罩/灯泡附近都能轻松触发开关灯
  const lampHitMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    colorWrite: false,
  });
  const lampHeadHit = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), lampHitMat);
  lampHeadHit.name = 'StreetLampHeadHitTarget';
  lampHeadHit.position.set(0, -0.08, 0);
  headGroup.add(lampHeadHit);

  // 5. 宽幅柔和向下金色体积光柱（温柔笼罩龙猫、荷叶/雨伞、红色站牌与前方水洼）
  const coneHeight = 3.65;
  const coneGeom = new THREE.CylinderGeometry(0.24, 2.95, coneHeight, 36, 1, true);
  coneGeom.translate(-0.18, -coneHeight * 0.5 - 0.115, 0.15);
  const coneMaterial = createVolumetricLampMaterial(globals, {
    color: SCENE_SPEC.colors.lampWarm,
    opacity: 0.29,
  });
  const coneMesh = new THREE.Mesh(coneGeom, coneMaterial);
  coneMesh.raycast = () => {};
  headGroup.add(coneMesh);

  // 扁平暖光光晕紧贴灯泡正下方，绝不向上溢出染亮深色灯罩顶盖！
  const haloTex = createGlowSpriteTexture();
  const haloMat = new THREE.SpriteMaterial({
    map: haloTex,
    color: '#ffd876',
    transparent: true,
    opacity: 0.46,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const haloSprite = new THREE.Sprite(haloMat);
  haloSprite.scale.set(0.58, 0.24, 1.0);
  haloSprite.position.set(0, -0.148, 0);
  headGroup.add(haloSprite);

  // 6. 宽角聚光灯 + 广域暖光补光（范围覆盖红色站牌与周围草丛）
  const spotLight = new THREE.SpotLight('#ffc85a', 20.0, 15.5, Math.PI * 0.54, 0.85, 1.25);
  spotLight.position.set(bulbPos.x, bulbPos.y - 0.06, bulbPos.z + 0.04);
  spotLight.target.position.set(-0.35, 0.0, 0.65);
  spotLight.castShadow = true;
  spotLight.shadow.mapSize.set(2048, 2048);
  spotLight.shadow.bias = -0.0007;
  spotLight.shadow.normalBias = 0.02;
  spotLight.shadow.camera.near = 0.3;
  spotLight.shadow.camera.far = 13.0;
  root.add(spotLight);
  root.add(spotLight.target);

  const fillPointLight = new THREE.PointLight('#ffbe52', 7.8, 11.5, 1.22);
  fillPointLight.position.set(bulbPos.x - 0.12, bulbPos.y - 0.18, bulbPos.z + 0.16);
  root.add(fillPointLight);

  // 7. 公路远端两侧延展同款复古弧形路灯（使用独立常亮材质，关掉主站台路灯时远方灯火依然闪烁守候）
  const distantBulbMat = createGhibliToonMaterial(globals, {
    color: '#fff9dc',
    emissiveColor: '#ffeaad',
    emissiveIntensity: 2.1,
    softFlat: true,
    grainStrength: 0.0,
  });
  const distantConeMat = createVolumetricLampMaterial(globals, {
    color: SCENE_SPEC.colors.lampWarm,
    opacity: 0.22,
    intensityUniform: { value: 0.88 },
  });

  for (const px of [-14.5, 15.0]) {
    const roadZ = getRoadCenterZ(px);
    const pz = roadZ - ROAD_HALF_WIDTH - 0.48;

    const dCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(px, 0, pz),
      new THREE.Vector3(px, 2.75, pz),
      new THREE.Vector3(px, 3.35, pz + 0.52),
      new THREE.Vector3(px, 3.05, pz + 1.05),
    ]);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(dCurve, 20, 0.032, 8, false), bronzePoleMat));

    const dHead = new THREE.Group();
    dHead.position.set(px, 3.05, pz + 1.05);
    dHead.add(new THREE.Mesh(new THREE.LatheGeometry(hoodPoints, 18), hoodOuterMat));
    const dBulb = new THREE.Mesh(bulbGeom, distantBulbMat);
    dBulb.position.set(0, -0.128, 0);
    dHead.add(dBulb);

    const dHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTex,
        color: '#ffd478',
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    dHalo.scale.set(0.50, 0.22, 1);
    dHalo.position.set(0, -0.145, 0);
    dHead.add(dHalo);

    const dCone = new THREE.Mesh(coneGeom, distantConeMat);
    dCone.scale.set(0.75, 0.92, 0.75);
    dCone.raycast = () => {};
    dHead.add(dCone);
    root.add(dHead);
  }

  return {
    root,
    spotLight,
    fillPointLight,
    bulbMaterial,
    hoodInnerMat,
    haloSprite,
    coneMaterial,
    interactiveMeshes: [pedestal, archMesh, hoodOuter, hoodInner, bulbMesh, lampHeadHit],
  };
}
