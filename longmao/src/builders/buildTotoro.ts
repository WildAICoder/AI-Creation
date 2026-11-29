import * as THREE from 'three';
import { GlobalShaderUniforms, SCENE_SPEC } from '../config/sceneSpec';
import { createGhibliToonMaterial } from '../shaders/ghibliToonMaterial';
import {
  createLeafTexture,
  createTotoroBodyTexture,
  createTotoroGrinTexture,
} from '../textures/painterlyTextures';

export interface TotoroRig {
  root: THREE.Group;
  breathGroup: THREE.Group;
  leftEarPivot: THREE.Group;
  rightEarPivot: THREE.Group;
  headLeafPivot: THREE.Group;
  leftEyelid: THREE.Mesh;
  rightEyelid: THREE.Mesh;
  grinMaterial: THREE.ShaderMaterial;
  umbrellaAnchor: THREE.Group;
  chibiGroup: THREE.Group;
  interactiveMeshes: THREE.Object3D[];
  chibiInteractiveMeshes: THREE.Object3D[];
}

const Y_MIN = 0.02;
const Y_MAX = 1.92;

/**
 * 使用单一 Catmull-Rom 连续样条构建丝滑蛋梨轮廓，彻底消除分段 smoothstep 的波浪台阶
 */
const BODY_PROFILE_SPLINE = new THREE.SplineCurve([
  new THREE.Vector2(0.0, Y_MIN),
  new THREE.Vector2(0.46, 0.08),
  new THREE.Vector2(0.67, 0.24),
  new THREE.Vector2(0.75, 0.50),
  new THREE.Vector2(0.72, 0.78),
  new THREE.Vector2(0.63, 1.06),
  new THREE.Vector2(0.52, 1.34),
  new THREE.Vector2(0.44, 1.58),
  new THREE.Vector2(0.36, 1.76),
  new THREE.Vector2(0.20, 1.88),
  new THREE.Vector2(0.0, Y_MAX),
]);

const PROFILE_LUT_SIZE = 256;
const PROFILE_RADII = (() => {
  const pts = BODY_PROFILE_SPLINE.getPoints(PROFILE_LUT_SIZE * 2);
  const lut = new Float32Array(PROFILE_LUT_SIZE + 1);
  for (let i = 0; i <= PROFILE_LUT_SIZE; i++) {
    const targetY = THREE.MathUtils.lerp(Y_MIN, Y_MAX, i / PROFILE_LUT_SIZE);
    // 查找最接近 targetY 的线性插值半径
    let found = 0;
    for (let j = 0; j < pts.length - 1; j++) {
      if (targetY >= pts[j].y && targetY <= pts[j + 1].y) {
        const span = Math.max(pts[j + 1].y - pts[j].y, 1e-6);
        found = THREE.MathUtils.lerp(pts[j].x, pts[j + 1].x, (targetY - pts[j].y) / span);
        break;
      }
    }
    lut[i] = found;
  }
  lut[PROFILE_LUT_SIZE] = 0;
  return lut;
})();

function sampleBaseRadius(y: number): number {
  const t = THREE.MathUtils.clamp((y - Y_MIN) / (Y_MAX - Y_MIN), 0, 1);
  const fIdx = t * PROFILE_LUT_SIZE;
  const i0 = Math.min(Math.floor(fIdx), PROFILE_LUT_SIZE - 1);
  const frac = fIdx - i0;
  return THREE.MathUtils.lerp(PROFILE_RADII[i0], PROFILE_RADII[i0 + 1], frac);
}

export function sampleTotoroSurface(y: number, thetaFromFront: number): THREE.Vector3 {
  const r = sampleBaseRadius(y);
  const t = THREE.MathUtils.clamp((y - Y_MIN) / (Y_MAX - Y_MIN), 0, 1);

  const sinT = Math.sin(thetaFromFront);
  const cosT = Math.cos(thetaFromFront);
  const frontMask = Math.max(0, cosT);

  // 饱满圆润 3D 鼓腹：前腹浑圆外鼓，呈现真实立体胖萌玩偶体积
  const bellyArc = Math.sin(Math.min(t * 1.16, 1) * Math.PI);
  const frontBellyBoost = Math.pow(frontMask, 1.28) * bellyArc * 0.118;

  // 3D 脸部雕塑起伏：鼓鼓双颊 + 凸起圆润口鼻吻部 + 微隆眉弓 + 凹陷眼窝
  const cheekZone = Math.exp(-Math.pow((y - 1.455) / 0.125, 2));
  const cheekBoostX = cheekZone * Math.pow(Math.abs(sinT), 1.35) * 0.030;
  const cheekBoostZ = cheekZone * Math.exp(-Math.pow((Math.abs(thetaFromFront) - 0.44) / 0.24, 2)) * 0.022;

  const muzzleBump =
    Math.exp(-Math.pow((y - 1.488) / 0.072, 2) - Math.pow(thetaFromFront / 0.24, 2)) * 0.032;
  const browBump =
    (Math.exp(-Math.pow((y - 1.612) / 0.052, 2) - Math.pow((thetaFromFront + 0.28) / 0.19, 2)) +
      Math.exp(-Math.pow((y - 1.612) / 0.052, 2) - Math.pow((thetaFromFront - 0.28) / 0.19, 2))) *
    0.015;

  const eyeSocketL = Math.exp(
    -Math.pow((y - 1.545) / 0.058, 2) - Math.pow((thetaFromFront + 0.30) / 0.125, 2)
  );
  const eyeSocketR = Math.exp(
    -Math.pow((y - 1.545) / 0.058, 2) - Math.pow((thetaFromFront - 0.30) / 0.125, 2)
  );
  const socketIndent = (eyeSocketL + eyeSocketR) * 0.021;

  // 胸腹交界处轻微饱满过渡弧度
  const chestCurve =
    Math.exp(-Math.pow((y - 1.33) / 0.06, 2)) * Math.pow(frontMask, 1.5) * -0.008;

  const x = r * sinT * 1.03 + Math.sign(sinT) * cheekBoostX;
  const z =
    r * cosT * 0.94 +
    frontBellyBoost +
    cheekBoostZ +
    muzzleBump +
    browBump +
    chestCurve -
    socketIndent * frontMask;

  return new THREE.Vector3(x, y, z);
}

function createSculptedTotoroBodyGeometry(): THREE.BufferGeometry {
  const radialSegs = 96;
  const heightSegs = 84;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iy = 0; iy <= heightSegs; iy++) {
    const v = iy / heightSegs;
    const y = THREE.MathUtils.lerp(Y_MIN, Y_MAX, v);
    for (let ix = 0; ix <= radialSegs; ix++) {
      const u = ix / radialSegs;
      const theta = (u - 0.5) * Math.PI * 2;
      const p = sampleTotoroSurface(y, theta);
      positions.push(p.x, p.y, p.z);
      uvs.push(u, v);
    }
  }

  const rowStride = radialSegs + 1;
  for (let iy = 0; iy < heightSegs; iy++) {
    for (let ix = 0; ix < radialSegs; ix++) {
      const a = iy * rowStride + ix;
      const b = a + 1;
      const c = (iy + 1) * rowStride + ix;
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

function createEarGeometry(): THREE.BufferGeometry {
  const radialSegs = 32;
  const heightSegs = 28;
  const height = 0.31;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iy = 0; iy <= heightSegs; iy++) {
    const v = iy / heightSegs;
    const y = v * height;
    const rootFlare = Math.exp(-v * 6.5) * 0.032;
    const rx = Math.sin(Math.pow(v, 0.62) * Math.PI * 0.96) * 0.080 + (1 - v) * 0.020 + rootFlare;
    const rz = rx * 0.68;

    for (let ix = 0; ix <= radialSegs; ix++) {
      const u = ix / radialSegs;
      const a = (u - 0.5) * Math.PI * 2;
      const x = Math.sin(a) * rx;
      let z = Math.cos(a) * rz;
      if (Math.cos(a) > 0.22 && v > 0.12 && v < 0.86) {
        z -= Math.cos(a) * Math.sin(v * Math.PI) * 0.024;
      }
      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  const stride = radialSegs + 1;
  for (let iy = 0; iy < heightSegs; iy++) {
    for (let ix = 0; ix < radialSegs; ix++) {
      const a = iy * stride + ix;
      const b = a + 1;
      const c = (iy + 1) * stride + ix;
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

function createSolidLeafGeometry(): THREE.BufferGeometry {
  const segX = 24;
  const segZ = 18;
  const topPos: number[] = [];
  const botPos: number[] = [];
  const uvs: number[] = [];
  const thickness = 0.009;

  for (let iz = 0; iz <= segZ; iz++) {
    const vz = iz / segZ;
    const tz = (vz - 0.5) * 2;
    for (let ix = 0; ix <= segX; ix++) {
      const ux = ix / segX;
      const tx = (ux - 0.5) * 2;
      const widthEnv = Math.sqrt(Math.max(0.02, 1 - tz * tz * 0.82));
      const x = tx * 0.14 * widthEnv;
      const z = tz * 0.10 * (1 - Math.abs(tx) * 0.15);
      const groove = -Math.exp(-Math.pow(tx * 4.5, 2)) * 0.010;
      const fold = -(x * x * 1.4 + z * z * 1.6) + Math.abs(tx) * 0.016;
      const h = thickness * 0.85;
      topPos.push(x, fold + groove + h * 0.5, z);
      botPos.push(x, fold + groove - h * 0.5, z);
      uvs.push(ux, vz);
    }
  }

  const vCount = (segX + 1) * (segZ + 1);
  const positions = new Float32Array(vCount * 2 * 3);
  positions.set(topPos, 0);
  positions.set(botPos, vCount * 3);
  const uvBoth = new Float32Array(vCount * 2 * 2);
  uvBoth.set(uvs, 0);
  uvBoth.set(uvs, vCount * 2);

  const indices: number[] = [];
  const stride = segX + 1;
  for (let iz = 0; iz < segZ; iz++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iz * stride + ix;
      const b = a + 1;
      const c = (iz + 1) * stride + ix;
      const d = c + 1;
      indices.push(a, c, d, a, d, b);
      indices.push(vCount + a, vCount + d, vCount + c, vCount + a, vCount + b, vCount + d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvBoth, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

function createSculptedNoseGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.019);
  shape.quadraticCurveTo(0.050, -0.006, 0.044, 0.015);
  shape.quadraticCurveTo(0.032, 0.023, 0, 0.021);
  shape.quadraticCurveTo(-0.032, 0.023, -0.044, 0.015);
  shape.quadraticCurveTo(-0.050, -0.006, 0, -0.019);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.012,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.008,
    bevelThickness: 0.009,
  });
  geom.center();
  return geom;
}

function createTaperedLimbGeometry(
  curve: THREE.Curve<THREE.Vector3>,
  radiusFn: (t: number) => number,
  tubularSegs = 28,
  radialSegs = 20
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const pt = new THREE.Vector3();
  const tan = new THREE.Vector3();
  const ref = new THREE.Vector3(0, 0, 1);
  const N = new THREE.Vector3();
  const B = new THREE.Vector3();
  const normal = new THREE.Vector3();

  for (let i = 0; i <= tubularSegs; i++) {
    const t = i / tubularSegs;
    curve.getPointAt(t, pt);
    curve.getTangentAt(t, tan).normalize();
    if (Math.abs(tan.dot(ref)) > 0.92) {
      ref.set(1, 0, 0);
    } else {
      ref.set(0, 0, 1);
    }
    N.crossVectors(tan, ref).normalize();
    B.crossVectors(N, tan).normalize();

    const r = radiusFn(t);
    for (let j = 0; j <= radialSegs; j++) {
      const u = j / radialSegs;
      const phi = u * Math.PI * 2;
      normal
        .set(
          Math.cos(phi) * N.x + Math.sin(phi) * B.x,
          Math.cos(phi) * N.y + Math.sin(phi) * B.y,
          Math.cos(phi) * N.z + Math.sin(phi) * B.z
        )
        .normalize();

      positions.push(pt.x + r * normal.x, pt.y + r * normal.y, pt.z + r * normal.z);
      uvs.push(u, t);
    }
  }

  const stride = radialSegs + 1;
  for (let i = 0; i < tubularSegs; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * stride + j;
      const b = a + 1;
      const c = (i + 1) * stride + j;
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
 * 贴合龙猫脸部曲面的 3D 弧形大笑嘴巴网格（严格沿 sampleTotoroSurface 外扩 0.011m，360° 旋转零穿模）
 */
function createCurvedGrinGeometry(): THREE.BufferGeometry {
  const segU = 34;
  const segV = 14;
  const thetaSpan = 0.56;
  const yMin = 1.355;
  const yMax = 1.495;
  const offset = 0.011;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const dT = new THREE.Vector3();
  const dY = new THREE.Vector3();
  const nrm = new THREE.Vector3();

  for (let iy = 0; iy <= segV; iy++) {
    const v = iy / segV;
    const y = THREE.MathUtils.lerp(yMin, yMax, v);
    for (let ix = 0; ix <= segU; ix++) {
      const u = ix / segU;
      const theta = THREE.MathUtils.lerp(-thetaSpan, thetaSpan, u);
      const p = sampleTotoroSurface(y, theta);
      const pT = sampleTotoroSurface(y, theta + 0.01);
      const pY = sampleTotoroSurface(y + 0.005, theta);
      dT.subVectors(pT, p);
      dY.subVectors(pY, p);
      nrm.crossVectors(dT, dY).normalize();
      positions.push(p.x + nrm.x * offset, p.y + nrm.y * offset, p.z + nrm.z * offset);
      uvs.push(u, v);
    }
  }

  const stride = segU + 1;
  for (let iy = 0; iy < segV; iy++) {
    for (let ix = 0; ix < segU; ix++) {
      const a = iy * stride + ix;
      const b = a + 1;
      const c = (iy + 1) * stride + ix;
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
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
 * 龙猫呲牙咧嘴大笑着色器（支持 uGrinOpen 0..1 丝滑张嘴扩笑，同步接收路灯与夜空柔光）
 */
function createTotoroGrinMaterial(
  globals: GlobalShaderUniforms,
  grinTex: THREE.Texture
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    uniforms: {
      uMap: { value: grinTex },
      uGrinOpen: { value: 0.0 },
      uSkyLightDir: globals.uSkyLightDir,
      uSkyColor: { value: new THREE.Color(SCENE_SPEC.colors.skyLight) },
      uLampPos: globals.uLampPos,
      uLampColor: globals.uLampColor,
      uLampIntensity: globals.uLampIntensity,
      uBusCabinPos: globals.uBusCabinPos,
      uBusCabinColor: globals.uBusCabinColor,
      uBusCabinIntensity: globals.uBusCabinIntensity,
      uFogColor: globals.uFogColor,
      uFogDensity: globals.uFogDensity,
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform float uGrinOpen;
      uniform vec3 uSkyLightDir;
      uniform vec3 uSkyColor;
      uniform vec3 uLampPos;
      uniform vec3 uLampColor;
      uniform float uLampIntensity;
      uniform vec3 uBusCabinPos;
      uniform vec3 uBusCabinColor;
      uniform float uBusCabinIntensity;
      uniform vec3 uFogColor;
      uniform float uFogDensity;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        if (uGrinOpen <= 0.005) discard;

        // 从嘴中心丝滑横向咧开 + 纵向露齿
        float openX = mix(0.24, 1.0, smoothstep(0.0, 0.60, uGrinOpen));
        float openY = mix(0.05, 1.0, smoothstep(0.06, 1.0, uGrinOpen));
        vec2 sampleUv = vec2(0.5) + (vUv - vec2(0.5)) / vec2(openX, openY);
        if (sampleUv.x < 0.0 || sampleUv.x > 1.0 || sampleUv.y < 0.0 || sampleUv.y > 1.0) discard;

        vec4 tex = texture2D(uMap, sampleUv);
        float alpha = tex.a * smoothstep(0.0, 0.14, uGrinOpen);
        if (alpha < 0.02) discard;

        vec3 N = normalize(vWorldNormal);
        float skyFactor = clamp(dot(N, normalize(uSkyLightDir)) * 0.5 + 0.5, 0.0, 1.0);
        vec3 color = tex.rgb * mix(vec3(0.68, 0.72, 0.80), mix(vec3(0.84, 0.86, 0.90), uSkyColor * 1.15, 0.28), skyFactor);

        // 柔和接收头顶路灯暖光与班车暖光
        vec3 toLamp = uLampPos - vWorldPos;
        float dist = length(toLamp);
        float lampAtten = (1.0 / (1.0 + 0.14 * dist + 0.045 * dist * dist)) * uLampIntensity;
        color += tex.rgb * uLampColor * (lampAtten * 0.42);

        if (uBusCabinIntensity > 0.001) {
          float cDist = length(uBusCabinPos - vWorldPos);
          float cAtten = (1.0 / (1.0 + 0.22 * cDist + 0.10 * cDist * cDist)) * uBusCabinIntensity;
          color += tex.rgb * uBusCabinColor * (cAtten * 0.35);
        }

        // 高光肩部压缩，保证牙齿温润洁白绝不刺眼过曝
        vec3 excess = max(color - vec3(0.76), vec3(0.0));
        color = min(color, vec3(0.76)) + excess / (vec3(1.0) + excess * 1.75);

        float viewDist = length(cameraPosition - vWorldPos);
        float fogAmount = clamp(1.0 - exp(-pow(viewDist * uFogDensity, 1.48)), 0.0, 0.92);
        color = mix(color, uFogColor, fogAmount);

        gl_FragColor = vec4(color, alpha);
      }
    `,
  });
}

export function buildTotoro(globals: GlobalShaderUniforms): TotoroRig {
  const root = new THREE.Group();
  root.name = 'TotoroRoot';
  root.position.set(...SCENE_SPEC.anchors.totoroPos);
  root.rotation.y = SCENE_SPEC.anchors.totoroRotY;

  const breathGroup = new THREE.Group();
  breathGroup.name = 'TotoroBreathGroup';
  root.add(breathGroup);

  // 1. 强立体感 3D 毛绒身体（真实曲面明暗交界 + 绒毛微法线立体感 + 暖金轮廓光与冷月背光分离）
  const bodyTex = createTotoroBodyTexture(Y_MIN, Y_MAX);
  const bodyMat = createGhibliToonMaterial(globals, {
    map: bodyTex,
    shadowMultiply: [0.34, 0.37, 0.48],
    warmRimStrength: 0.68,
    lampInfluence: 1.18,
    skyStrength: 0.98,
    wetSpecular: 0.04,
    velvetFuzz: 0.38,
    sculpt3D: 1.0,
    furBump: 0.72,
    umbrellaOcclude: 0.22,
    umbrellaOccludeRange: [1.38, 1.98],
    grainStrength: 0.014,
  });

  const furMat = createGhibliToonMaterial(globals, {
    color: SCENE_SPEC.colors.totoroFur,
    shadowMultiply: [0.32, 0.35, 0.46],
    warmRimStrength: 0.64,
    lampInfluence: 1.18,
    skyStrength: 0.98,
    wetSpecular: 0.04,
    velvetFuzz: 0.36,
    sculpt3D: 1.0,
    furBump: 0.68,
    umbrellaOcclude: 0.22,
    umbrellaOccludeRange: [1.42, 2.25],
    grainStrength: 0.014,
  });

  const bodyMesh = new THREE.Mesh(createSculptedTotoroBodyGeometry(), bodyMat);
  bodyMesh.name = 'TotoroBody';
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  breathGroup.add(bodyMesh);

  // 2. 双耳（柔和毛绒灰耳，顶缘在路灯下泛出微暖绒光）
  const earGeom = createEarGeometry();
  const leftEarPivot = new THREE.Group();
  leftEarPivot.position.set(-0.225, 1.77, -0.02);
  leftEarPivot.rotation.set(-0.04, 0.06, 0.08);
  const leftEarMesh = new THREE.Mesh(earGeom, furMat);
  leftEarMesh.name = 'TotoroEarLeft';
  leftEarMesh.castShadow = true;
  leftEarPivot.add(leftEarMesh);
  breathGroup.add(leftEarPivot);

  const rightEarPivot = new THREE.Group();
  rightEarPivot.position.set(0.225, 1.77, -0.02);
  rightEarPivot.rotation.set(-0.04, -0.06, -0.08);
  const rightEarMesh = new THREE.Mesh(earGeom, furMat);
  rightEarMesh.name = 'TotoroEarRight';
  rightEarMesh.castShadow = true;
  rightEarPivot.add(rightEarMesh);
  breathGroup.add(rightEarPivot);

  // 3. 头顶小绿叶与小叶柄
  const headLeafPivot = new THREE.Group();
  headLeafPivot.position.set(0.0, 1.912, 0.095);
  headLeafPivot.rotation.set(0.26, 0.04, -0.02);

  const leafTex = createLeafTexture();
  const leafMat = createGhibliToonMaterial(globals, {
    map: leafTex,
    shadowMultiply: [0.50, 0.58, 0.54],
    warmRimStrength: 0.35,
    lampInfluence: 1.05,
    skyStrength: 0.95,
    wetSpecular: 0.16,
  });
  const leafMesh = new THREE.Mesh(createSolidLeafGeometry(), leafMat);
  headLeafPivot.add(leafMesh);

  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.002, 0),
    new THREE.Vector3(0.004, 0.036, -0.004),
    new THREE.Vector3(0.014, 0.062, -0.012),
  ]);
  headLeafPivot.add(new THREE.Mesh(new THREE.TubeGeometry(stemCurve, 10, 0.0065, 8, false), leafMat));
  breathGroup.add(headLeafPivot);

  // 4. 立体球面润泽大眼（真实球体光影 + 湿润玻璃高光 + 深邃眼窝轮廓，彻底告别平面贴纸眼）+ 立体湿润鼻头
  const eyeWhiteMat = createGhibliToonMaterial(globals, {
    color: SCENE_SPEC.colors.totoroEyeWhite,
    shadowMultiply: [0.52, 0.56, 0.68],
    warmRimStrength: 0.18,
    lampInfluence: 0.68,
    skyStrength: 1.0,
    wetSpecular: 0.72,
    sculpt3D: 0.80,
    grainStrength: 0.0,
  });

  const darkMat = createGhibliToonMaterial(globals, {
    color: SCENE_SPEC.colors.totoroPupil,
    shadowMultiply: [0.65, 0.65, 0.72],
    warmRimStrength: 0.14,
    lampInfluence: 0.25,
    wetSpecular: 0.85,
    sculpt3D: 0.65,
    grainStrength: 0.0,
  });

  const noseMat = createGhibliToonMaterial(globals, {
    color: '#201e22',
    shadowMultiply: [0.45, 0.45, 0.54],
    warmRimStrength: 0.40,
    lampInfluence: 0.75,
    wetSpecular: 0.62,
    sculpt3D: 0.90,
    grainStrength: 0.0,
  });

  const eyeCreaseMat = createGhibliToonMaterial(globals, {
    color: '#342e2a',
    shadowMultiply: [0.45, 0.45, 0.52],
    sculpt3D: 0.7,
  });

  const catchlightMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });

  const makeEye = (side: -1 | 1) => {
    const theta = side * 0.30;
    const anchor = sampleTotoroSurface(1.545, theta);
    const eyeGroup = new THREE.Group();
    eyeGroup.position.copy(anchor);
    eyeGroup.position.z += 0.008;
    eyeGroup.rotation.y = theta * 0.76;
    eyeGroup.rotation.x = -0.15;

    // 柔和眼眶微隆立体阴影环
    const socketRim = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.006, 8, 24), eyeCreaseMat);
    socketRim.scale.set(1.0, 0.96, 0.65);
    socketRim.position.z = -0.005;
    eyeGroup.add(socketRim);

    // 真实饱满 3D 凸球面眼白
    const whiteGeom = new THREE.SphereGeometry(0.055, 28, 22);
    whiteGeom.scale(1.0, 0.96, 0.68);
    const whiteMesh = new THREE.Mesh(whiteGeom, eyeWhiteMat);
    eyeGroup.add(whiteMesh);

    const pupilGeom = new THREE.SphereGeometry(0.021, 18, 16);
    pupilGeom.scale(1.0, 1.0, 0.52);
    const pupilMesh = new THREE.Mesh(pupilGeom, darkMat);
    pupilMesh.position.set(0, 0, 0.032);
    eyeGroup.add(pupilMesh);

    // 双重点睛眼神高光（主亮星光 + 下侧柔反光点）
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.0062, 10, 10), catchlightMat);
    glint.position.set(0.0085, 0.0085, 0.041);
    eyeGroup.add(glint);

    const subGlint = new THREE.Mesh(new THREE.SphereGeometry(0.0028, 8, 8), catchlightMat);
    subGlint.position.set(-0.007, -0.007, 0.040);
    eyeGroup.add(subGlint);

    const lidGeom = new THREE.SphereGeometry(0.059, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52);
    lidGeom.scale(1.04, 1.0, 0.74);
    const lidMesh = new THREE.Mesh(lidGeom, furMat);
    lidMesh.rotation.x = -1.48;
    eyeGroup.add(lidMesh);

    breathGroup.add(eyeGroup);
    return lidMesh;
  };

  const leftEyelid = makeEye(-1);
  const rightEyelid = makeEye(1);

  const nosePos = sampleTotoroSurface(1.515, 0);
  const noseMesh = new THREE.Mesh(createSculptedNoseGeometry(), noseMat);
  noseMesh.position.copy(nosePos);
  noseMesh.position.z += 0.011;
  noseMesh.scale.set(1.08, 1.08, 1.45);
  noseMesh.rotation.x = -0.14;
  breathGroup.add(noseMesh);

  // 点击大龙猫时展现的经典呲牙咧嘴大笑（紧贴脸部曲面，默认隐藏 uGrinOpen = 0）
  const grinMaterial = createTotoroGrinMaterial(globals, createTotoroGrinTexture());
  const grinMesh = new THREE.Mesh(createCurvedGrinGeometry(), grinMaterial);
  grinMesh.name = 'TotoroBigGrin';
  grinMesh.renderOrder = 3;
  grinMesh.raycast = () => {};
  breathGroup.add(grinMesh);

  for (const side of [-1, 1] as const) {
    const whiskerConfigs = [
      { y: 1.515, dy: 0.048, dz: -0.02, len: 0.42 },
      { y: 1.472, dy: 0.004, dz: -0.015, len: 0.44 },
      { y: 1.428, dy: -0.042, dz: -0.01, len: 0.40 },
    ];
    whiskerConfigs.forEach((wc) => {
      const base = sampleTotoroSurface(wc.y, side * 0.48);
      const curve = new THREE.CatmullRomCurve3([
        base.clone().add(new THREE.Vector3(-side * 0.01, 0, 0)),
        base.clone().add(new THREE.Vector3(side * wc.len * 0.48, wc.dy * 0.45, wc.dz * 0.5)),
        base.clone().add(new THREE.Vector3(side * wc.len, wc.dy, wc.dz)),
      ]);
      const geom = createTaperedLimbGeometry(curve, (t) => THREE.MathUtils.lerp(0.0055, 0.0016, t), 16, 8);
      breathGroup.add(new THREE.Mesh(geom, darkMat));
    });
  }

  // 5. 画面左侧手臂（龙猫右臂）：温柔垂落紧贴身侧，自然圆润过渡
  const rightArmCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.38, 1.32, 0.02),
    new THREE.Vector3(-0.56, 1.08, 0.05),
    new THREE.Vector3(-0.58, 0.82, 0.06),
    new THREE.Vector3(-0.52, 0.62, 0.05),
  ]);
  const rightArmGeom = createTaperedLimbGeometry(rightArmCurve, (t) => {
    const shoulderBlend = Math.exp(-t * 5.0) * 0.032;
    return 0.112 * Math.sin(Math.PI * (0.24 + 0.62 * t)) + 0.038 + shoulderBlend;
  });
  const rightArmMesh = new THREE.Mesh(rightArmGeom, furMat);
  rightArmMesh.name = 'TotoroRightArmIdle';
  rightArmMesh.castShadow = true;
  breathGroup.add(rightArmMesh);

  for (let c = 0; c < 3; c++) {
    const claw = new THREE.Mesh(new THREE.ConeGeometry(0.007, 0.026, 8), darkMat);
    claw.position.set(-0.505 - (c - 1) * 0.014, 0.59, 0.06 - c * 0.01);
    claw.rotation.x = Math.PI;
    claw.rotation.z = -0.25;
    breathGroup.add(claw);
  }

  // 6. 画面右侧手臂（龙猫左臂）：圆润立体曲线前探撑伞，与饱满 3D 躯干自然衔接
  const leftArmCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.36, 1.24, 0.08),
    new THREE.Vector3(0.50, 1.20, 0.18),
    new THREE.Vector3(0.55, 1.19, 0.27),
    new THREE.Vector3(0.54, 1.22, 0.34),
  ]);
  const leftArmGeom = createTaperedLimbGeometry(leftArmCurve, (t) => {
    return THREE.MathUtils.lerp(0.148, 0.075, Math.pow(t, 0.85));
  });
  const leftArmMesh = new THREE.Mesh(leftArmGeom, furMat);
  leftArmMesh.name = 'TotoroLeftArmUmbrella';
  leftArmMesh.castShadow = true;
  breathGroup.add(leftArmMesh);

  const pawMesh = new THREE.Mesh(new THREE.SphereGeometry(0.078, 22, 18), furMat);
  pawMesh.position.set(0.54, 1.22, 0.34);
  pawMesh.scale.set(1.04, 0.96, 1.04);
  breathGroup.add(pawMesh);

  // 7. 饱满圆润双足贴地 + 背面蓬松 3D 绒毛大尾巴
  for (const side of [-1, 1] as const) {
    const footGroup = new THREE.Group();
    footGroup.position.set(side * 0.24, 0.056, 0.22);
    footGroup.rotation.y = side * 0.14;

    const footGeom = new THREE.SphereGeometry(0.155, 22, 16);
    footGeom.scale(1.12, 0.48, 1.38);
    const footMesh = new THREE.Mesh(footGeom, furMat);
    footMesh.castShadow = true;
    footGroup.add(footMesh);

    for (let c = -1; c <= 1; c++) {
      const toeClaw = new THREE.Mesh(new THREE.ConeGeometry(0.010, 0.036, 8), darkMat);
      toeClaw.position.set(c * 0.048, -0.022, 0.205);
      toeClaw.rotation.x = Math.PI * 0.52;
      footGroup.add(toeClaw);
    }
    root.add(footGroup);
  }

  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.32, -0.48),
    new THREE.Vector3(0, 0.39, -0.70),
    new THREE.Vector3(0, 0.52, -0.85),
    new THREE.Vector3(0, 0.62, -0.90),
  ]);
  const tailGeom = createTaperedLimbGeometry(tailCurve, (t) => {
    const profile = Math.sin(Math.min(t * 0.90 + 0.14, 1.0) * Math.PI);
    return 0.056 + profile * 0.152;
  });
  const tailMesh = new THREE.Mesh(tailGeom, furMat);
  tailMesh.castShadow = true;
  breathGroup.add(tailMesh);

  // 雨伞安装锚点（画面右侧手中）
  const umbrellaAnchor = new THREE.Group();
  umbrellaAnchor.name = 'TotoroUmbrellaAnchor';
  umbrellaAnchor.position.set(0.54, 1.22, 0.34);
  breathGroup.add(umbrellaAnchor);

  // 8. 站牌底座旁可点击 3D 立体小萌白龙猫（圆润梨形雕塑体态 + 真实 3D 光影 + 润泽黑珠眼）
  const chibiGroup = new THREE.Group();
  chibiGroup.name = 'ChibiTotoro';
  chibiGroup.position.set(...SCENE_SPEC.anchors.chibiTotoroPos);
  chibiGroup.rotation.y = 0.24;

  const chibiMat = createGhibliToonMaterial(globals, {
    color: '#ece6d6',
    shadowMultiply: [0.42, 0.48, 0.62],
    warmRimStrength: 0.60,
    lampInfluence: 1.12,
    velvetFuzz: 0.40,
    sculpt3D: 1.0,
    furBump: 0.45,
    emissiveColor: '#000000',
    emissiveIntensity: 0.0,
  });

  const chibiSpline = new THREE.SplineCurve([
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.095, 0.015),
    new THREE.Vector2(0.138, 0.075),
    new THREE.Vector2(0.142, 0.145),
    new THREE.Vector2(0.122, 0.215),
    new THREE.Vector2(0.092, 0.275),
    new THREE.Vector2(0.050, 0.312),
    new THREE.Vector2(0.0, 0.324),
  ]);
  const chibiBodyGeom = new THREE.LatheGeometry(chibiSpline.getPoints(28), 32);
  chibiBodyGeom.scale(1.0, 1.0, 0.94);
  const chibiBody = new THREE.Mesh(chibiBodyGeom, chibiMat);
  chibiBody.castShadow = true;
  chibiGroup.add(chibiBody);

  const chibiInteractiveMeshes: THREE.Object3D[] = [chibiBody];
  for (const side of [-1, 1] as const) {
    const cEar = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.098, 16), chibiMat);
    cEar.position.set(side * 0.052, 0.338, -0.005);
    cEar.rotation.z = -side * 0.16;
    chibiGroup.add(cEar);
    chibiInteractiveMeshes.push(cEar);

    const cEye = new THREE.Mesh(new THREE.SphereGeometry(0.016, 14, 14), darkMat);
    cEye.position.set(side * 0.044, 0.218, 0.106);
    chibiGroup.add(cEye);
    chibiInteractiveMeshes.push(cEye);

    const cGlint = new THREE.Mesh(new THREE.SphereGeometry(0.0042, 8, 8), catchlightMat);
    cGlint.position.set(side * 0.044 + 0.005, 0.224, 0.119);
    chibiGroup.add(cGlint);

    const cFoot = new THREE.Mesh(new THREE.SphereGeometry(0.034, 12, 10), chibiMat);
    cFoot.scale.set(1.0, 0.52, 1.35);
    cFoot.position.set(side * 0.052, 0.016, 0.065);
    chibiGroup.add(cFoot);
  }
  const chibiTail = new THREE.Mesh(new THREE.SphereGeometry(0.048, 14, 12), chibiMat);
  chibiTail.position.set(0, 0.072, -0.118);
  chibiGroup.add(chibiTail);
  chibiInteractiveMeshes.push(chibiTail);

  const chibiHit = new THREE.Mesh(
    new THREE.SphereGeometry(0.21, 12, 10),
    new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      colorWrite: false,
    })
  );
  chibiHit.position.set(0, 0.19, 0);
  chibiGroup.add(chibiHit);
  chibiInteractiveMeshes.push(chibiHit);

  return {
    root,
    breathGroup,
    leftEarPivot,
    rightEarPivot,
    headLeafPivot,
    leftEyelid,
    rightEyelid,
    grinMaterial,
    umbrellaAnchor,
    chibiGroup,
    interactiveMeshes: [bodyMesh, leftEarMesh, rightEarMesh, rightArmMesh, leftArmMesh, pawMesh],
    chibiInteractiveMeshes,
  };
}
