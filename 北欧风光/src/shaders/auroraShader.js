import * as THREE from 'three';

/**
 * Reference-Matched Sweeping S-Curve & Radiating Zenith Aurora Borealis System
 * Matches frame_01, frame_06-11, and frame_20-23:
 * - Graceful S-looping emerald-mint ribbon rising from the fjord mountain saddle up across the right cliff
 * - Tall silky translucent vertical plasma rays shooting high into the dark stars
 * - Distinct luminous violet-purple inner folds (#7B46E0) nestled beside the bright emerald (#14FF9B) edge
 * - Additional sweeping overhead forest & bridge ribbons that mirror live in the planar creek reflection!
 */

const AURORA_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uSeed;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float t = uTime * uSpeed * 0.36;
    float hF = smoothstep(0.0, 1.0, uv.y);
    float w1 = sin(uv.x * 9.5 + t + uSeed * 6.2831);
    float w2 = cos(uv.x * 18.0 - t * 1.25 + uSeed * 11.0);
    float sway = (w1 * 5.2 + w2 * 2.2) * (0.25 + 0.75 * hF);

    pos += normal * sway;
    pos.y += sin(uv.x * 6.5 - t * 0.6 + uSeed * 3.7) * 2.6 * (1.0 - hF * 0.45);

    vec4 wp = modelMatrix * vec4(pos, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);

    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const AURORA_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform float uSpeed;
  uniform float uSeed;
  uniform float uLayerOpacity;
  uniform float uVioletBoost;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * (0.5 + 0.5 * snoise(p));
      p = rot * p * 2.02 + vec2(1.7, -1.3);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float t = uTime * uSpeed * 0.20;

    // 1. Graceful domain-warped curtain undulations
    vec2 baseUv = vec2(vUv.x * 3.4 + uSeed * 5.3, vUv.y * 1.25);
    float warp1 = fbm(vec2(baseUv.x * 0.85 - t * 0.55, baseUv.y * 0.7 + t * 0.18));
    float warp2 = fbm(vec2(baseUv.x * 1.75 + warp1 * 1.45 + t * 0.38, baseUv.y * 0.95 - t * 0.14));

    // 2. Silky fine vertical plasma curtains (垂直光柱条纹 matching frame_01 & frame_21!)
    float rayX = vUv.x * 28.0 + warp1 * 3.6 - t * 0.95 + uSeed * 8.1;
    float r1 = 0.5 + 0.5 * snoise(vec2(rayX, vUv.y * 0.42 - t * 0.22));
    float r2 = 0.5 + 0.5 * snoise(vec2(rayX * 2.2 + 3.7, vUv.y * 0.72 + t * 0.15));
    float rays = pow(clamp(r1 * 0.66 + r2 * 0.34, 0.0, 1.0), 1.65);

    float cluster = smoothstep(0.22, 0.82, warp2);

    // 3. Sharp luminous lower ribbon edge -> long silky translucent upward decay
    float yShift = (warp1 - 0.5) * 0.12;
    float y = clamp(vUv.y + yShift, 0.0, 1.0);

    float bottomFade = smoothstep(0.015, 0.11, y);
    float topReach = mix(0.62, 0.99, rays * 0.74 + warp2 * 0.26);
    float topFade = pow(clamp(1.0 - smoothstep(0.14, topReach, y), 0.0, 1.0), 1.25);

    // Bright concentrated luminous lower ribbon core (iconic frame_01 bright green curl!)
    float lowerBand = exp(-pow((y - 0.10) * 10.0, 2.0)) * 1.32;

    // Smooth horizontal feathering (zero visible mesh edge!)
    float horizFade = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x);

    // Subtle grazing fold boost along S-curve bends
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float ndv = abs(dot(normalize(vWorldNormal), viewDir));
    float foldBoost = mix(1.38, 0.74, pow(ndv, 0.62));

    // 4. Reference Video Color Palette:
    // Lower edge : vibrant mint-emerald (#14FF9B) & aqua-green (#1CE8B5)
    // Inner folds: luminous violet-purple (#7B46E0) tucked inside upper & concave bends!
    vec3 colEmerald = vec3(0.08, 1.0, 0.62);
    vec3 colAqua    = vec3(0.06, 0.88, 0.74);
    vec3 colBlue    = vec3(0.18, 0.42, 0.94);
    vec3 colViolet  = vec3(0.60, 0.28, 0.98);

    vec3 baseCol = mix(colEmerald, colAqua, smoothstep(0.08, 0.28, y));
    float violetBand = smoothstep(0.16, 0.50, y) * (0.50 + 0.50 * smoothstep(0.30, 0.70, warp1)) * uVioletBoost;
    baseCol = mix(baseCol, colBlue, smoothstep(0.24, 0.52, y) * 0.45);
    baseCol = mix(baseCol, colViolet, clamp(violetBand, 0.0, 0.88));

    // Warm mint-white highlight along the very sharpest active bottom curl
    baseCol += vec3(0.22, 0.45, 0.34) * lowerBand * rays * 0.38;

    float density = bottomFade * topFade * horizFade * (0.28 + 0.72 * cluster);
    float raw = density * (0.40 + 0.92 * rays + lowerBand) * foldBoost * uIntensity * uLayerOpacity;

    // Soft compression prevents white clipping while letting the aurora truly glow against dark midnight sky
    float alpha = raw / (1.0 + raw * 0.46);
    alpha = clamp(alpha, 0.0, 0.94);

    if (alpha < 0.002) discard;
    gl_FragColor = vec4(baseCol * alpha * 1.14, alpha);
  }
`;

function buildAuroraRibbonGeometry(controlPoints, height = 68, segsU = 160, segsV = 28, topTilt = -16) {
  const curve = new THREE.CatmullRomCurve3(
    controlPoints.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
    false,
    'catmullrom',
    0.5
  );

  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  const up = new THREE.Vector3(0, 1, 0);

  for (let iv = 0; iv <= segsV; iv++) {
    const v = iv / segsV;
    for (let iu = 0; iu <= segsU; iu++) {
      const u = iu / segsU;
      const basePt = curve.getPointAt(u);
      const tangent = curve.getTangentAt(u).normalize();
      const sideNormal = new THREE.Vector3().crossVectors(tangent, up).normalize();

      const flare = sideNormal.clone().multiplyScalar(v * v * topTilt * 0.55);
      const hMod = 1.0 + 0.18 * Math.sin(u * Math.PI * 2.0);
      positions.push(
        basePt.x + flare.x,
        basePt.y + v * height * hMod,
        basePt.z + flare.z + v * v * (topTilt * 0.45)
      );
      normals.push(sideNormal.x, sideNormal.y, sideNormal.z);
      uvs.push(u, v);
    }
  }

  const stride = segsU + 1;
  for (let iv = 0; iv < segsV; iv++) {
    for (let iu = 0; iu < segsU; iu++) {
      const a = iv * stride + iu;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

export function createAuroraSystem(scene) {
  const auroraGroup = new THREE.Group();
  auroraGroup.name = 'Aurora_Curtains';

  const specs = [
    // 1. HERO FJORD S-CURVE (frame_01 & frame_20-23!): rises cleanly from center-left mountain saddle
    // (leaving the upper-left crescent moon sky crisp & dark!) and sweeps gracefully up-right over the cliff!
    {
      name: 'Aurora_Hero_SCurve',
      points: [
        [-28, 26, -138],
        [-14, 34, -122],
        [ -2, 42, -134],
        [ 18, 52, -110],
        [ 52, 66,  -84],
        [ 98, 84,  -52],
      ],
      height: 76,
      tilt: -16,
      seed: 0.14,
      opacity: 0.78,
      violetBoost: 1.05,
    },
    // 2. COMPANION VIOLET-EMERALD INNER FOLD (tucked cleanly inside the S-curve away from the moon!)
    {
      name: 'Aurora_Inner_VioletFold',
      points: [
        [-34, 30, -154],
        [-18, 38, -142],
        [  2, 46, -148],
        [ 32, 56, -124],
        [ 76, 72,  -92],
      ],
      height: 82,
      tilt: 14,
      seed: 0.58,
      opacity: 0.56,
      violetBoost: 1.40,
    },
    // 3. FOREST & STREAM DIAGONAL RIBBON (frame_05, frame_06-10: sweeps over creek while leaving upper-left moon sky clear!)
    {
      name: 'Aurora_Forest_Diagonal_L',
      points: [
        [-42, 38,  -26],
        [-20, 35,  -52],
        [  0, 32,  -84],
        [ 28, 38,  -58],
        [ 82, 52,  -16],
      ],
      height: 72,
      tilt: -14,
      seed: 0.92,
      opacity: 0.64,
      violetBoost: 1.25,
    },
    // 4. OVERHEAD ZENITH RADIATING CURTAIN (frame_10 & frame_11 dramatic bridge tilt-up canopy!)
    {
      name: 'Aurora_Zenith_Canopy',
      points: [
        [-70, 62,   58],
        [-22, 66,   24],
        [ 14, 58,  -12],
        [ 54, 64,   22],
        [105, 60,   58],
      ],
      height: 70,
      tilt: 12,
      seed: 1.44,
      opacity: 0.46,
      violetBoost: 1.25,
    },
  ];

  const materials = [];
  for (const sp of specs) {
    const geo = buildAuroraRibbonGeometry(sp.points, sp.height, 160, 28, sp.tilt);
    const mat = new THREE.ShaderMaterial({
      vertexShader: AURORA_VERTEX_SHADER,
      fragmentShader: AURORA_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: 1.22 },
        uSpeed: { value: 1.0 },
        uSeed: { value: sp.seed },
        uLayerOpacity: { value: sp.opacity },
        uVioletBoost: { value: sp.violetBoost },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = sp.name;
    mesh.frustumCulled = false;
    mesh.renderOrder = -40;
    auroraGroup.add(mesh);
    materials.push(mat);
  }

  scene.add(auroraGroup);

  return {
    group: auroraGroup,
    materials,
    setIntensity(v) {
      for (const m of materials) m.uniforms.uIntensity.value = v;
    },
    setSpeed(v) {
      for (const m of materials) m.uniforms.uSpeed.value = v;
    },
    update(elapsed) {
      for (const m of materials) m.uniforms.uTime.value = elapsed;
    },
  };
}
