import * as THREE from 'three';

/**
 * Real-Time Planar Mirror Reflection Water System for BOTH `Water_Fjord` and `Water_Stream` (at y = 0.0).
 * Renders the live 3D scene (sky, stars, moon, ALL live aurora curtains, craggy mountains,
 * feathery snow spruces, arched timber bridge, glowing cabins, boats, & dock lamps) from a
 * right-handed vertically mirrored virtual camera into a half-res HDR render target, then
 * distorts it in GLSL with sleek horizontal wind-ripple bands matching the 4K original video!
 */

const PLANAR_WATER_VERTEX_SHADER = /* glsl */ `
  uniform mat4 uTextureMatrix;
  uniform float uTime;
  uniform float uIsStream;
  uniform float uWaveStrength;

  varying vec4 vReflCoord;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);

    // Subtle vertex undulation (keeps planar mirror alignment razor-accurate!)
    float w = 0.0;
    if (uIsStream < 0.5) {
      w = (sin(wp.x * 0.4 + wp.z * 0.3 + uTime * 1.1) * 0.015 + cos(wp.z * 0.5 - uTime * 0.9) * 0.012) * uWaveStrength;
    } else {
      w = sin(uv.y * 16.0 - uTime * 3.0) * 0.008 * uWaveStrength;
    }
    wp.y += w;

    vWorldPos = wp.xyz;
    vReflCoord = uTextureMatrix * wp;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const PLANAR_WATER_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D tReflection;
  uniform float uTime;
  uniform float uIsStream;
  uniform float uWaveStrength;
  uniform float uAuroraIntensity;
  uniform vec3 uMoonDir;
  uniform vec3 uFogColor;
  uniform float uFogDensity;

  varying vec4 vReflCoord;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  // Sleek horizontal wind-ripple bands matching the calm arctic fjord & brook in frame_01, 06, 12, 16!
  vec2 computeRippleNormalXZ(vec2 wp, float camDist) {
    float distAtten = 1.0 / (1.0 + camDist * 0.016);
    vec2 g = vec2(0.0);

    if (uIsStream > 0.5) {
      // Forest brook: crisp slow flowing ripples stretching reflected aurora & pines cleanly
      float t = uTime * 1.45;
      float r1 = wp.y * 2.8 + sin(wp.x * 1.4 + t * 0.6) * 0.9 - t * 1.1;
      float r2 = wp.y * 5.6 - wp.x * 1.1 - t * 1.75;
      float r3 = wp.x * 2.1 + wp.y * 3.5 + t * 0.85;
      g.x = (cos(r1) * 0.055 + cos(r2) * 0.035 + cos(r3) * 0.04) * distAtten;
      g.y = (sin(r1) * 0.070 + sin(r2) * 0.045) * distAtten;

      float n = vnoise(vec2(wp.x * 1.3, wp.y * 2.4 - uTime * 0.55));
      g += (n - 0.5) * vec2(0.055, 0.085) * distAtten;
    } else {
      // Arctic fjord bay: wide horizontal-stretched wind bands (matches frame_01 & frame_12-16!)
      float t = uTime * 1.15;
      // Anisotropic wave frequencies: gentle along X, tighter bands along Z (view depth)
      float b1 = wp.y * 1.65 + sin(wp.x * 0.28 + t * 0.45) * 1.3 + t * 0.72;
      float b2 = wp.y * 3.45 - wp.x * 0.42 - t * 0.95;
      float b3 = wp.y * 6.20 + wp.x * 0.68 + t * 1.35;
      g.x = (cos(b1) * 0.045 + cos(b2) * 0.035 + cos(b3) * 0.022) * distAtten;
      g.y = (sin(b1) * 0.090 + sin(b2) * 0.062 + sin(b3) * 0.036) * distAtten;

      float n1 = vnoise(vec2(wp.x * 0.35 + t * 0.08, wp.y * 1.45 + t * 0.14));
      float n2 = vnoise(vec2(wp.x * 0.75 - t * 0.10, wp.y * 2.80 - t * 0.12));
      g += ((n1 * 0.65 + n2 * 0.35) - 0.5) * vec2(0.06, 0.12) * distAtten;
    }

    return g * uWaveStrength;
  }

  void main() {
    float camDist = length(cameraPosition - vWorldPos);
    vec2 nXZ = computeRippleNormalXZ(vWorldPos.xz, camDist);
    vec3 N = normalize(vec3(nXZ.x, 1.0, nXZ.y));
    vec3 V = normalize(cameraPosition - vWorldPos);

    // Projective planar reflection UV from virtual mirrored camera
    vec2 baseUV = vReflCoord.xy / max(vReflCoord.w, 0.0001);

    // Anisotropic wave distortion: stronger horizontal shimmer & silky vertical column stretch!
    float distortScale = uIsStream > 0.5 ? 0.13 : 0.18;
    vec2 dUV = vec2(nXZ.x * distortScale * 0.85, nXZ.y * distortScale * 1.25);

    // 5-tap vertical stretch on horizontal ripples turns dock lamps & porches into silky golden columns!
    float vStep = (uIsStream > 0.5 ? 0.006 : 0.014) * uWaveStrength;
    vec2 uv0  = clamp(baseUV + dUV, vec2(0.002), vec2(0.998));
    vec2 uvU1 = clamp(baseUV + dUV + vec2(0.0,  vStep), vec2(0.002), vec2(0.998));
    vec2 uvD1 = clamp(baseUV + dUV + vec2(0.0, -vStep), vec2(0.002), vec2(0.998));
    vec2 uvU2 = clamp(baseUV + dUV + vec2(0.0,  vStep * 2.2), vec2(0.002), vec2(0.998));
    vec2 uvD2 = clamp(baseUV + dUV + vec2(0.0, -vStep * 2.2), vec2(0.002), vec2(0.998));

    vec3 refl0  = texture2D(tReflection, uv0).rgb;
    vec3 reflU1 = texture2D(tReflection, uvU1).rgb;
    vec3 reflD1 = texture2D(tReflection, uvD1).rgb;
    vec3 reflU2 = texture2D(tReflection, uvU2).rgb;
    vec3 reflD2 = texture2D(tReflection, uvD2).rgb;
    vec3 reflColor = refl0 * 0.38 + (reflU1 + reflD1) * 0.21 + (reflU2 + reflD2) * 0.10;

    // Balanced nocturnal reflection curve: deep midnight-blue water with crisp glowing lamps & aurora!
    float reflLuma = dot(reflColor, vec3(0.2126, 0.7152, 0.0722));
    reflColor *= mix(0.68, 1.44, smoothstep(0.10, 0.68, reflLuma));

    // Warm golden cabin/lamp columns shimmer vividly across the dark rippled fjord
    float warmMask = smoothstep(0.06, 0.45, reflColor.r - reflColor.b * 1.15);
    reflColor *= 1.0 + 0.56 * warmMask;

    // Emerald / violet aurora ribbons carry vividly across calm water & forest brook
    float auroraTint = clamp((reflColor.g + reflColor.b) * 0.5 - reflColor.r * 1.15, 0.0, 1.0);
    reflColor *= 1.0 + 0.68 * auroraTint;

    // Physically based Schlick Fresnel: rich dark-blue water near camera, glassy reflections toward horizon
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float f0 = uIsStream > 0.5 ? 0.30 : 0.13;
    float fresnel = clamp(f0 + (1.0 - f0) * pow(1.0 - ndv, 3.4), 0.0, 0.92);

    // Deep jewel midnight-blue arctic water troughs (dark & glossy, never empty black)
    vec3 deepWater = uIsStream > 0.5
      ? vec3(0.011, 0.028, 0.048)
      : vec3(0.009, 0.024, 0.046);

    // Subtle cool wave-crest catchlight giving dark ripples silky arctic texture
    float waveGlint = smoothstep(0.030, 0.105, abs(nXZ.y)) * (0.026 + 0.018 * uAuroraIntensity);
    vec3 glintCol = vec3(0.11, 0.24, 0.38) * waveGlint;

    // Tight delicate moonlight glint only on sharp wave facets
    vec3 H = normalize(normalize(uMoonDir) + V);
    float moonSpec = pow(max(dot(N, H), 0.0), 260.0) * 0.16;

    vec3 color = mix(deepWater, reflColor, fresnel) + glintCol + vec3(0.75, 0.88, 1.0) * moonSpec;

    // Seamless exponential mist matching THREE.FogExp2('#0B1829', 0.0072)
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * camDist * camDist);
    color = mix(color, uFogColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(color, 1.0);
  }
`;

/**
 * Create a unified real-time Planar Reflection Water System shared by `Water_Fjord` & `Water_Stream`.
 */
export function createPlanarWaterSystem({
  renderer,
  scene,
  moonDir = new THREE.Vector3(0.14, 0.32, -0.94).normalize(),
  fogColor = new THREE.Color('#0B1829'),
  fogDensity = 0.0072,
} = {}) {
  const getRTSize = () => ({
    w: Math.max(512, Math.floor(window.innerWidth * 0.65)),
    h: Math.max(320, Math.floor(window.innerHeight * 0.65)),
  });

  const initSize = getRTSize();
  const renderTarget = new THREE.WebGLRenderTarget(initSize.w, initSize.h, {
    type: THREE.HalfFloatType,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: true,
    stencilBuffer: false,
  });

  const virtualCamera = new THREE.PerspectiveCamera();
  const textureMatrix = new THREE.Matrix4();
  const biasMatrix = new THREE.Matrix4().set(
    0.5, 0.0, 0.0, 0.5,
    0.0, 0.5, 0.0, 0.5,
    0.0, 0.0, 0.5, 0.5,
    0.0, 0.0, 0.0, 1.0
  );

  // Hardware clip plane cleanly removes all underwater geometry (y < -0.02) during reflection pass!
  const clipPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.02);

  const waterMeshes = [];
  const waterMaterials = [];
  const lookTarget = new THREE.Vector3();
  const camDir = new THREE.Vector3();

  function createMaterial(isStream = false) {
    const mat = new THREE.ShaderMaterial({
      vertexShader: PLANAR_WATER_VERTEX_SHADER,
      fragmentShader: PLANAR_WATER_FRAGMENT_SHADER,
      uniforms: {
        tReflection: { value: renderTarget.texture },
        uTextureMatrix: { value: textureMatrix },
        uTime: { value: 0 },
        uIsStream: { value: isStream ? 1.0 : 0.0 },
        uWaveStrength: { value: 1.0 },
        uAuroraIntensity: { value: 1.05 },
        uMoonDir: { value: moonDir.clone().normalize() },
        uFogColor: { value: fogColor.clone() },
        uFogDensity: { value: fogDensity },
      },
      side: THREE.DoubleSide,
      fog: false,
    });
    waterMaterials.push(mat);
    return mat;
  }

  function registerWaterMesh(mesh, isStream = false) {
    const mat = createMaterial(isStream);
    mesh.material = mat;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    waterMeshes.push(mesh);
    return mat;
  }

  function onResize() {
    const { w, h } = getRTSize();
    renderTarget.setSize(w, h);
  }

  /**
   * Render one real-time half-resolution mirrored pass across y = 0.0 before main EffectComposer pass.
   */
  function updateReflection(mainCamera, skySystem, elapsed, auroraIntensity, waveStrength) {
    for (const mat of waterMaterials) {
      mat.uniforms.uTime.value = elapsed;
      mat.uniforms.uAuroraIntensity.value = auroraIntensity;
      mat.uniforms.uWaveStrength.value = waveStrength;
    }

    if (waterMeshes.length === 0) return;

    // 1. Construct right-handed vertically mirrored virtual camera across y = 0.0
    virtualCamera.fov = mainCamera.fov;
    virtualCamera.aspect = mainCamera.aspect;
    virtualCamera.near = mainCamera.near;
    virtualCamera.far = mainCamera.far;
    virtualCamera.updateProjectionMatrix();

    mainCamera.getWorldDirection(camDir);
    virtualCamera.position.set(mainCamera.position.x, -mainCamera.position.y, mainCamera.position.z);
    lookTarget.set(
      mainCamera.position.x + camDir.x * 100.0,
      -(mainCamera.position.y + camDir.y * 100.0),
      mainCamera.position.z + camDir.z * 100.0
    );
    virtualCamera.up.set(0, 1, 0);
    virtualCamera.lookAt(lookTarget);
    virtualCamera.updateMatrixWorld(true);

    // 2. Compute projective texture matrix mapping water world positions -> reflection RT UVs
    textureMatrix.copy(biasMatrix);
    textureMatrix.multiply(virtualCamera.projectionMatrix);
    textureMatrix.multiply(virtualCamera.matrixWorldInverse);

    // 3. Hide water meshes, align sky/moon to virtual camera, clip y < 0, and render reflection RT
    for (const m of waterMeshes) m.visible = false;
    if (skySystem) skySystem.syncToCamera(virtualCamera);

    const prevRT = renderer.getRenderTarget();
    const prevShadowAuto = renderer.shadowMap.autoUpdate;
    const prevClipPlanes = renderer.clippingPlanes;
    const prevToneMapping = renderer.toneMapping;

    renderer.shadowMap.autoUpdate = false;
    renderer.clippingPlanes = [clipPlane];
    renderer.toneMapping = THREE.NoToneMapping; // Keep reflection linear HDR for main OutputPass ACES!

    renderer.setRenderTarget(renderTarget);
    renderer.clear();
    renderer.render(scene, virtualCamera);

    renderer.setRenderTarget(prevRT);
    renderer.clippingPlanes = prevClipPlanes;
    renderer.shadowMap.autoUpdate = prevShadowAuto;
    renderer.toneMapping = prevToneMapping;

    // Restore sky dome to main camera & show water meshes
    if (skySystem) skySystem.syncToCamera(mainCamera);
    for (const m of waterMeshes) m.visible = true;
  }

  return {
    registerWaterMesh,
    updateReflection,
    onResize,
    renderTarget,
  };
}
