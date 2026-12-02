import * as THREE from "three";

const OCEAN_VERT = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorldPos;
  varying float vWaveH;

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    // Gentle long-wavelength ocean swell displacement (subtle near shore, broader offshore)
    float swell =
      sin(wp.x * 0.048 + wp.z * 0.022 + uTime * 1.15) * 0.14 +
      cos(wp.x * 0.029 - wp.z * 0.041 + uTime * 0.88) * 0.10;
    wp.y += swell;
    vWorldPos = wp.xyz;
    vWaveH = swell;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const OCEAN_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSkyZenith;
  uniform vec3 uSkyHorizon;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uNightFactor;
  uniform float uSunsetFactor;
  varying vec3 vWorldPos;
  varying float vWaveH;

  // Exact match to roadPath.js roadCenterX(s) where s = -worldPos.z!
  float roadCenterX(float s) {
    float env1 = smoothstep(0.16, 0.88, 0.5 + 0.5 * cos(s * 0.0024 - 1.75));
    float bend1 = 36.0 * sin(s * 0.0048 - 0.85) * env1;
    float env2 = smoothstep(0.32, 0.92, 0.5 + 0.5 * sin(s * 0.0017 + 0.35));
    float bend2 = 24.0 * cos(s * 0.0036 + 0.4) * env2;
    return bend1 + bend2;
  }

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float waveHeight(vec2 p) {
    float w = 0.0;
    // Layered wind ripples + coastal swells rolling toward shore (-X)
    w += sin(p.x * 0.24 + p.y * 0.09 + uTime * 1.65) * 0.36;
    w += sin(p.x * 0.14 - p.y * 0.19 + uTime * 1.20) * 0.30;
    w += noise(p * 0.26 + vec2(uTime * 0.42, uTime * 0.18)) * 0.45;
    w += noise(p * 0.72 - vec2(uTime * 0.65, -uTime * 0.30)) * 0.22;
    w += noise(p * 1.85 + vec2(uTime * 1.05, uTime * 0.55)) * 0.09;
    return w;
  }

  void main() {
    float s = -vWorldPos.z;
    float roadX = roadCenterX(s);
    // Waterline sits at road-local latX ~ +16.5m; discard safely behind the seawall under the road/mountains
    float distFromRoad = vWorldPos.x - roadX;
    if (distFromRoad < 9.5) discard;

    float coastDist = max(0.0, distFromRoad - 16.2);

    vec2 p = vWorldPos.xz;
    float eps = 0.38;
    float h0 = waveHeight(p);
    float hx = waveHeight(p + vec2(eps, 0.0));
    float hz = waveHeight(p + vec2(0.0, eps));
    vec3 N = normalize(vec3((h0 - hx) * 0.58, 1.0, (h0 - hz) * 0.58));

    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDir);

    // Physical Schlick Fresnel sky reflection
    float NdotV = max(dot(N, V), 0.001);
    float fresnel = clamp(0.03 + 0.97 * pow(1.0 - NdotV, 4.4), 0.0, 0.92);

    // Day / Sunset / Night ocean water palette (crystal turquoise shallow -> vivid sapphire offshore)
    vec3 shallowDay = vec3(0.03, 0.44, 0.56);
    vec3 deepDay    = vec3(0.012, 0.16, 0.38);

    vec3 shallowNight = vec3(0.025, 0.14, 0.24);
    vec3 deepNight    = vec3(0.010, 0.048, 0.13);

    vec3 shallowCol = mix(shallowDay, shallowNight, uNightFactor);
    vec3 deepCol    = mix(deepDay, deepNight, uNightFactor);

    // Warm golden tint in shallow surf during sunrise/sunset
    shallowCol = mix(shallowCol, vec3(0.14, 0.36, 0.42), uSunsetFactor * 0.55);

    float depthMix = smoothstep(0.0, 48.0, coastDist);
    vec3 waterBody = mix(shallowCol, deepCol, depthMix);

    // Subtle sunlit subsurface scattering glint inside wave crests near shore
    float sss = pow(max(0.0, dot(V, -L + N * 0.45)), 3.0) * (1.0 - depthMix * 0.65) * (1.0 - uNightFactor * 0.75);
    waterBody += vec3(0.04, 0.34, 0.40) * sss * 0.58;

    // Sky reflection color along reflected ray
    vec3 R = reflect(-V, N);
    float reflH = clamp(R.y, 0.0, 1.0);
    vec3 skyRefl = mix(uSkyHorizon, uSkyZenith, smoothstep(0.0, 0.55, reflH));
    vec3 col = mix(waterBody, skyRefl * mix(0.92, 0.85, uNightFactor), fresnel * 0.68);

    // Sparkling sun / moon reflection path dancing across waves
    vec3 H = normalize(L + V);
    float specBroad = pow(max(dot(N, H), 0.0), 42.0) * 0.36;
    float specSharp = pow(max(dot(N, H), 0.0), 320.0) * 1.85;
    float sunSpecScale = mix(1.0, 0.75, uNightFactor);
    col += uSunColor * (specBroad + specSharp) * sunSpecScale;

    // Animated coastal shoreline surf & breaking white foam bands hugging the exact curved embankment!
    float foamNoise = noise(p * 0.42 + vec2(uTime * 0.48, uTime * 0.15));
    float wavePhase = sin(coastDist * 0.72 + uTime * 2.1 + foamNoise * 3.8);
    // Primary shoreline lap right at coastDist = 0..5.5m
    float shoreFoam = smoothstep(5.8, 0.4, coastDist + foamNoise * 2.4);
    // Secondary rolling surf crest lines at coastDist = 4..18m
    float breakerBand = smoothstep(0.58, 0.92, wavePhase) * smoothstep(20.0, 2.5, coastDist) * (0.45 + 0.55 * foamNoise);
    // Subtle open-ocean whitecap tips
    float whiteCap = smoothstep(0.82, 1.02, h0) * smoothstep(10.0, 60.0, coastDist) * 0.16;

    float foam = clamp(shoreFoam * 0.88 + breakerBand * 0.55 + whiteCap, 0.0, 0.94);
    vec3 foamColor = mix(vec3(0.92, 0.96, 0.99), vec3(0.42, 0.54, 0.70), uNightFactor);
    foamColor = mix(foamColor, vec3(0.98, 0.84, 0.72), uSunsetFactor * 0.45);
    col = mix(col, foamColor, foam);

    // Match scene FogExp2 seamlessly into horizon sky
    float viewDist = length(cameraPosition - vWorldPos);
    float fogFactor = 1.0 - exp(-pow(viewDist * uFogDensity, 2.0));
    col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function createOceanSystem() {
  const uniforms = {
    uTime: { value: 0.0 },
    uSunDir: { value: new THREE.Vector3(-0.36, 0.56, -0.74).normalize() },
    uSunColor: { value: new THREE.Color("#fff9ee") },
    uSkyZenith: { value: new THREE.Color("#1452ab") },
    uSkyHorizon: { value: new THREE.Color("#bfe0f7") },
    uFogColor: { value: new THREE.Color("#bddaf2") },
    uFogDensity: { value: 0.00075 },
    uNightFactor: { value: 0.0 },
    uSunsetFactor: { value: 0.0 },
  };

  const mat = new THREE.ShaderMaterial({
    vertexShader: OCEAN_VERT,
    fragmentShader: OCEAN_FRAG,
    uniforms,
    side: THREE.FrontSide,
  });

  // Expansive coastal sea stretching 2200m to the right and 3200m along highway Z!
  const geo = new THREE.PlaneGeometry(2400, 3200, 140, 180);
  geo.rotateX(-Math.PI / 2);
  // Shift plane so X spans [-120 .. +2280] relative to ego center X (always covers curved coast cleanly)
  geo.translate(1080, 0, 0);

  const oceanMesh = new THREE.Mesh(geo, mat);
  oceanMesh.frustumCulled = false;
  oceanMesh.receiveShadow = false;

  function applyAtmosphere(preset, sunDir, presetKey, fogMul = 1.0) {
    uniforms.uSunDir.value.copy(sunDir);
    uniforms.uSunColor.value.copy(preset.sunColor);
    uniforms.uSkyZenith.value.copy(preset.zenithColor);
    uniforms.uSkyHorizon.value.copy(preset.horizonColor);
    uniforms.uFogColor.value.copy(preset.fogColor);
    uniforms.uFogDensity.value = preset.fogDensity * fogMul;
    uniforms.uNightFactor.value = preset.nightFactor;
    uniforms.uSunsetFactor.value = presetKey === "sunset" || presetKey === "sunrise" ? 1.0 : 0.0;
  }

  function update(elapsedSec, egoWorldX, egoWorldZ) {
    uniforms.uTime.value = elapsedSec % 10000;
    // Snap ocean plane in 20m grid steps around ego so waves don't swim with vertex snapping
    oceanMesh.position.set(Math.floor(egoWorldX / 20) * 20, 0.0, Math.floor(egoWorldZ / 20) * 20);
  }

  return { oceanMesh, applyAtmosphere, update };
}
