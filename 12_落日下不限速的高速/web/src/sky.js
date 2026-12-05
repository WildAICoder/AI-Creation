import * as THREE from "three";

export const ATMOSPHERE_PRESETS = {
  sunny: {
    name: "蓝天白云 · 大晴天",
    sunElev: 34.0,
    sunAzimuth: -26.0,
    zenithColor: new THREE.Color("#1452ab"),
    midColor: new THREE.Color("#4992db"),
    horizonColor: new THREE.Color("#bfe0f7"),
    sunColor: new THREE.Color("#fff9ee"),
    cloudLitColor: new THREE.Color("#ffffff"),
    cloudShadeColor: new THREE.Color("#8ca7c9"),
    cloudCoverage: 0.56,
    fogColor: new THREE.Color("#bddaf2"),
    fogDensity: 0.00075,
    sunLightColor: new THREE.Color("#fff7eb"),
    sunLightIntensity: 3.45,
    hemiSky: new THREE.Color("#96c5fa"),
    hemiGround: new THREE.Color("#454e40"),
    hemiIntensity: 1.15,
    exposure: 0.94,
    envIntensity: 1.15,
    streetLights: false,
    nightFactor: 0.0,
  },
  sunrise: {
    name: "06:45 日出金光",
    sunElev: 11.5,
    sunAzimuth: -21.0,
    zenithColor: new THREE.Color("#4b5f7a"),
    midColor: new THREE.Color("#bfae9a"),
    horizonColor: new THREE.Color("#dfb583"),
    sunColor: new THREE.Color("#ffe5bd"),
    cloudLitColor: new THREE.Color("#ffe7cc"),
    cloudShadeColor: new THREE.Color("#8a8f9e"),
    cloudCoverage: 0.38,
    fogColor: new THREE.Color("#cca982"),
    fogDensity: 0.0018,
    sunLightColor: new THREE.Color("#ffd099"),
    sunLightIntensity: 2.85,
    hemiSky: new THREE.Color("#b8c8dc"),
    hemiGround: new THREE.Color("#453523"),
    hemiIntensity: 0.98,
    exposure: 0.92,
    envIntensity: 1.05,
    streetLights: false,
    nightFactor: 0.0,
  },
  sunset: {
    name: "17:45 暖阳暮色",
    sunElev: 8.5,
    sunAzimuth: -26.0,
    zenithColor: new THREE.Color("#2b385c"),
    midColor: new THREE.Color("#9e6b6b"),
    horizonColor: new THREE.Color("#ea9058"),
    sunColor: new THREE.Color("#ffc27a"),
    cloudLitColor: new THREE.Color("#ffbe88"),
    cloudShadeColor: new THREE.Color("#5a4d66"),
    cloudCoverage: 0.44,
    fogColor: new THREE.Color("#be815f"),
    fogDensity: 0.0019,
    sunLightColor: new THREE.Color("#ffa25e"),
    sunLightIntensity: 2.8,
    hemiSky: new THREE.Color("#b58678"),
    hemiGround: new THREE.Color("#3b2820"),
    hemiIntensity: 0.95,
    exposure: 0.96,
    envIntensity: 1.0,
    streetLights: true,
    nightFactor: 0.38,
  },
  night: {
    name: "21:15 晴夜高速",
    sunElev: 24.0,
    sunAzimuth: -24.0,
    zenithColor: new THREE.Color("#081226"),
    midColor: new THREE.Color("#142648"),
    horizonColor: new THREE.Color("#253f6c"),
    sunColor: new THREE.Color("#dce9ff"),
    cloudLitColor: new THREE.Color("#3b547d"),
    cloudShadeColor: new THREE.Color("#172642"),
    cloudCoverage: 0.30,
    fogColor: new THREE.Color("#192a48"),
    fogDensity: 0.00125,
    sunLightColor: new THREE.Color("#a8c4f5"),
    sunLightIntensity: 1.05,
    hemiSky: new THREE.Color("#4466a3"),
    hemiGround: new THREE.Color("#222836"),
    hemiIntensity: 0.92,
    exposure: 1.08,
    envIntensity: 0.78,
    streetLights: true,
    nightFactor: 1.0,
  },
};

const SKY_VERT = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = position;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SKY_FRAG = /* glsl */ `
  uniform vec3 uSunDir;
  uniform vec3 uZenith;
  uniform vec3 uMid;
  uniform vec3 uHorizon;
  uniform vec3 uSunColor;
  uniform vec3 uCloudLit;
  uniform vec3 uCloudShade;
  uniform float uCloudCoverage;
  uniform float uSunIntensity;
  uniform float uNightFactor;
  uniform float uTime;
  varying vec3 vWorldDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.04 + vec2(17.1, 31.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float h = clamp(dir.y, 0.0, 1.0);

    // Crisp atmospheric vertical gradient
    vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.24, h));
    col = mix(col, uZenith, smoothstep(0.18, 0.82, h));

    vec3 sDir = normalize(uSunDir);
    float cosTheta = max(dot(dir, sDir), 0.0);

    // Subtle atmospheric sun / moon halo & crisp solar/lunar disc
    float mieHalo = pow(cosTheta, 10.0) * 0.16 + pow(cosTheta, 84.0) * 0.30;
    col += uSunColor * mieHalo * uSunIntensity;
    float disc = smoothstep(0.99938, 0.99974, cosTheta);
    col = mix(col, uSunColor * (1.65 * uSunIntensity), disc);

    // Crisp round pinpoint starfield with subtle twinkling in clear night sky
    if (uNightFactor > 0.5 && dir.y > 0.05) {
      vec2 starUV = (dir.xz / (dir.y + 0.42)) * 220.0;
      vec2 starId = floor(starUV);
      vec2 gv = fract(starUV) - 0.5;
      float rnd = hash21(starId);
      if (rnd > 0.968) {
        vec2 jitter = vec2(hash21(starId + 13.7), hash21(starId + 29.3)) - 0.5;
        float dist = length(gv - jitter * 0.62);
        float size = mix(0.045, 0.105, fract(rnd * 97.3));
        float pinpoint = smoothstep(size, size * 0.12, dist);
        float twinkle = 0.72 + 0.28 * sin(uTime * 2.2 + rnd * 140.0);
        float starMask = smoothstep(0.05, 0.28, dir.y) * uNightFactor;
        vec3 starTint = mix(vec3(0.84, 0.90, 1.0), vec3(1.0, 0.95, 0.86), fract(rnd * 31.7));
        col += starTint * pinpoint * twinkle * starMask * 1.15;
      }
    }

    // Volumetric-look layered cumulus clouds clearly visible across mid & upper sky
    if (dir.y > 0.015 && uCloudCoverage > 0.01) {
      vec2 cloudPlane = dir.xz / (dir.y + 0.14);
      vec2 wind = vec2(uTime * 0.009, uTime * 0.004);
      vec2 p = cloudPlane * 1.18 + wind;

      float warp = fbm(p * 0.65);
      float baseDensity = fbm(p + vec2(warp * 0.52, -warp * 0.34));
      float detail = fbm(p * 2.45 - wind * 1.4);
      float density = baseDensity * 0.76 + detail * 0.24;

      float threshold = 1.0 - uCloudCoverage;
      float alpha = smoothstep(threshold, threshold + 0.20, density);

      // Self-shadow offset toward the sun/moon direction for crisp puffy depth
      vec2 sunStep = normalize(sDir.xz + vec2(0.0001)) * 0.12;
      float litSample = fbm(p + sunStep + vec2(warp * 0.52, -warp * 0.34));
      float sunLit = smoothstep(-0.10, 0.12, density - litSample + 0.06);
      float silverLining = pow(cosTheta, 12.0) * 0.34;

      vec3 cloudCol = mix(uCloudShade, uCloudLit, clamp(sunLit * 0.88 + 0.12, 0.0, 1.0));
      cloudCol += uSunColor * silverLining * uSunIntensity * (1.0 - alpha * 0.45);

      float horizonFade = smoothstep(0.015, 0.095, h);
      col = mix(col, cloudCol, alpha * horizonFade * 0.94);
    }

    if (dir.y < 0.0) {
      col = mix(uHorizon * 0.88, vec3(0.14, 0.16, 0.20), clamp(-dir.y * 4.5, 0.0, 1.0));
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function createSkySystem(renderer) {
  const uniforms = {
    uSunDir: { value: new THREE.Vector3(-0.36, 0.56, -0.74).normalize() },
    uZenith: { value: ATMOSPHERE_PRESETS.sunny.zenithColor.clone() },
    uMid: { value: ATMOSPHERE_PRESETS.sunny.midColor.clone() },
    uHorizon: { value: ATMOSPHERE_PRESETS.sunny.horizonColor.clone() },
    uSunColor: { value: ATMOSPHERE_PRESETS.sunny.sunColor.clone() },
    uCloudLit: { value: ATMOSPHERE_PRESETS.sunny.cloudLitColor.clone() },
    uCloudShade: { value: ATMOSPHERE_PRESETS.sunny.cloudShadeColor.clone() },
    uCloudCoverage: { value: ATMOSPHERE_PRESETS.sunny.cloudCoverage },
    uSunIntensity: { value: 1.0 },
    uNightFactor: { value: 0.0 },
    uTime: { value: 0.0 },
  };

  const mat = new THREE.ShaderMaterial({
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });

  // Radius 1100 stays safely inside camera.far (1800) at all times; synced to camera.position every frame!
  const skyMesh = new THREE.Mesh(new THREE.SphereGeometry(1100, 48, 32), mat);
  skyMesh.frustumCulled = false;
  skyMesh.renderOrder = -1000;

  const envScene = new THREE.Scene();
  const envSphere = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 24), mat);
  envScene.add(envSphere);

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  let envRT = null;

  function applyAtmosphere(scene, sunLight, hemiLight, presetKey, elevOverride = null, fogMul = 1.0) {
    const p = ATMOSPHERE_PRESETS[presetKey] || ATMOSPHERE_PRESETS.sunny;
    const elevDeg = elevOverride !== null ? elevOverride : p.sunElev;
    const elevRad = THREE.MathUtils.degToRad(elevDeg);
    const azRad = THREE.MathUtils.degToRad(p.sunAzimuth);

    const sunDir = new THREE.Vector3(
      Math.sin(azRad) * Math.cos(elevRad),
      Math.sin(elevRad),
      -Math.cos(azRad) * Math.cos(elevRad)
    ).normalize();

    uniforms.uSunDir.value.copy(sunDir);
    uniforms.uZenith.value.copy(p.zenithColor);
    uniforms.uMid.value.copy(p.midColor);
    uniforms.uHorizon.value.copy(p.horizonColor);
    uniforms.uSunColor.value.copy(p.sunColor);
    uniforms.uCloudLit.value.copy(p.cloudLitColor);
    uniforms.uCloudShade.value.copy(p.cloudShadeColor);
    uniforms.uCloudCoverage.value = p.cloudCoverage;
    uniforms.uSunIntensity.value = presetKey === "night" ? 0.68 : 1.0;
    uniforms.uNightFactor.value = p.nightFactor;

    scene.background = p.fogColor.clone();
    scene.fog = new THREE.FogExp2(p.fogColor.getHex(), p.fogDensity * fogMul);
    sunLight.color.copy(p.sunLightColor);
    sunLight.intensity = p.sunLightIntensity;
    sunLight.userData.sunDir = sunDir.clone();

    hemiLight.color.copy(p.hemiSky);
    hemiLight.groundColor.copy(p.hemiGround);
    hemiLight.intensity = p.hemiIntensity;
    renderer.toneMappingExposure = p.exposure;

    if (envRT) envRT.dispose();
    envRT = pmrem.fromScene(envScene, 0.025);
    scene.environment = envRT.texture;
    scene.environmentIntensity = p.envIntensity;

    return p;
  }

  function syncToCamera(camera) {
    skyMesh.position.copy(camera.position);
  }

  function updateTime(elapsedSec) {
    uniforms.uTime.value = elapsedSec % 10000;
  }

  return { skyMesh, applyAtmosphere, syncToCamera, updateTime };
}
