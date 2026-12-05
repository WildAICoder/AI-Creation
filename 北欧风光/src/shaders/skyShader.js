import * as THREE from 'three';

/**
 * Reference-Matched Deep Polar Night Sky Dome, 2,800 Pinpoint Twinkling Stars,
 * and Petite Jewel-Like Anti-Aliased Crescent Moon (matching frame_01 & frame_21-23).
 * Exposes `syncToCamera(cam)` so both the main camera and the planar reflection mirror
 * camera render exact sky & star alignment.
 */

const SKY_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SKY_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uAuroraIntensity;
  uniform vec3 uZenithColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uMoonDir;

  varying vec3 vWorldDir;

  void main() {
    vec3 dir = normalize(vWorldDir);
    float h = clamp(dir.y, 0.0, 1.0);

    // Rich deep arctic teal-blue horizon (#09243E) rising to deep sapphire-navy zenith (#020918)
    vec3 midNavy = vec3(0.015, 0.056, 0.128);
    vec3 sky = mix(uHorizonColor, midNavy, smoothstep(0.0, 0.23, h));
    sky = mix(sky, uZenithColor, smoothstep(0.16, 0.66, h));

    if (dir.y < 0.0) {
      sky = mix(uHorizonColor, vec3(0.008, 0.020, 0.046), clamp(-dir.y * 5.0, 0.0, 1.0));
    }

    // Subtle green-teal aurora atmospheric horizon glow in the northern mountain saddle (-Z)
    float northMask = smoothstep(-0.15, 0.92, -dir.z);
    float saddleGlow = exp(-pow((h - 0.11) * 4.8, 2.0)) * exp(-pow((dir.x + 0.14) * 2.4, 2.0));
    float shimmer = 0.90 + 0.10 * sin(uTime * 0.4 + dir.x * 3.0);
    sky += vec3(0.025, 0.24, 0.20) * northMask * saddleGlow * 0.34 * uAuroraIntensity * shimmer;

    // Crisp tight atmospheric glow right around the petite crescent moon
    float moonCos = max(dot(dir, normalize(uMoonDir)), 0.0);
    float moonHalo = pow(moonCos, 64.0) * 0.04 + pow(moonCos, 260.0) * 0.12;
    sky += vec3(0.55, 0.72, 0.95) * moonHalo;

    gl_FragColor = vec4(sky, 1.0);
  }
`;

const STAR_VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uPixelRatio;

  varying float vTwinkle;
  varying vec3 vColor;

  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float w1 = 0.5 + 0.5 * sin(uTime * aSpeed + aPhase);
    float w2 = 0.5 + 0.5 * sin(uTime * aSpeed * 1.67 + aPhase * 2.3);
    vTwinkle = mix(0.45, 1.12, w1 * 0.65 + w2 * 0.35);
    vColor = aColor;

    // Fine pinpoint arctic stars (crisp & delicate like frame_21-23!)
    gl_PointSize = aSize * uPixelRatio * (270.0 / max(-mvPos.z, 1.0));
    gl_PointSize = clamp(gl_PointSize, 1.0, 7.5);
  }
`;

const STAR_FRAGMENT_SHADER = /* glsl */ `
  varying float vTwinkle;
  varying vec3 vColor;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float core = exp(-d * d * 42.0);
    float halo = exp(-d * 7.5) * 0.32;
    float alpha = (core + halo) * vTwinkle;
    gl_FragColor = vec4(vColor * (1.05 + core * 0.85) * vTwinkle, clamp(alpha, 0.0, 1.0));
  }
`;

const MOON_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const MOON_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;

    // Crisp petite anti-aliased waxing crescent matching frame_21-23!
    float rMain = 0.24;
    float dMain = length(p) - rMain;
    vec2 cutOffset = vec2(-0.088, 0.056);
    float rCut = 0.215;
    float dCut = length(p - cutOffset) - rCut;

    float aa = max(fwidth(dMain), 0.008);
    float disc = 1.0 - smoothstep(-aa, aa, dMain);
    float cut = smoothstep(-aa * 1.3, aa * 1.3, dCut);
    float crescent = disc * cut;

    // Crisp cool-white jewel halo around the petite moon (no milky haze)
    float dist = length(p);
    float innerHalo = exp(-max(dMain, 0.0) * 10.5) * 0.36;
    float outerHalo = exp(-dist * 4.2) * 0.14 * smoothstep(1.0, 0.24, dist);
    float halo = (innerHalo + outerHalo) * (0.97 + 0.03 * sin(uTime * 0.5));

    vec3 moonCol = vec3(1.55, 1.64, 1.78) * crescent;
    vec3 haloCol = mix(vec3(0.45, 0.68, 0.95), vec3(0.88, 0.94, 1.0), innerHalo) * halo;
    vec3 col = moonCol + haloCol;
    float alpha = clamp(crescent + halo, 0.0, 1.0);

    if (alpha < 0.003) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

export function createSkySystem(scene, renderer) {
  const skyGroup = new THREE.Group();
  skyGroup.name = 'Sky_System';

  // Cleanly positioned in the dark starry upper-left midnight sky well left of the S-curve aurora!
  const moonPosition = new THREE.Vector3(-184, 132, -176);
  const moonDir = moonPosition.clone().normalize();

  // 1. Sky Dome
  const domeGeo = new THREE.SphereGeometry(720, 48, 32);
  const domeMat = new THREE.ShaderMaterial({
    vertexShader: SKY_VERTEX_SHADER,
    fragmentShader: SKY_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uAuroraIntensity: { value: 1.22 },
      uZenithColor: { value: new THREE.Color('#020918') },
      uHorizonColor: { value: new THREE.Color('#09243E') },
      uMoonDir: { value: moonDir },
    },
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  const skyDome = new THREE.Mesh(domeGeo, domeMat);
  skyDome.name = 'Sky_Dome';
  skyDome.renderOrder = -100;
  skyGroup.add(skyDome);

  // 2. 2,800 Crisp Pinpoint Stars
  const starCount = 2800;
  const positions = new Float32Array(starCount * 3);
  const sizes = new Float32Array(starCount);
  const phases = new Float32Array(starCount);
  const speeds = new Float32Array(starCount);
  const colors = new Float32Array(starCount * 3);

  let seed = 13379;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const palette = [
    new THREE.Color('#d8eaff'),
    new THREE.Color('#ffffff'),
    new THREE.Color('#b6d6ff'),
    new THREE.Color('#fff1d4'),
    new THREE.Color('#d2fff3'),
  ];

  for (let i = 0; i < starCount; i++) {
    const theta = rand() * Math.PI * 2.0;
    const y = Math.max(0.03, Math.pow(rand(), 0.70));
    const rHoriz = Math.sqrt(Math.max(0.0, 1.0 - y * y));
    const radius = 560 + rand() * 75;

    positions[i * 3] = Math.cos(theta) * rHoriz * radius;
    positions[i * 3 + 1] = y * radius;
    positions[i * 3 + 2] = Math.sin(theta) * rHoriz * radius;

    const mag = rand();
    sizes[i] = mag > 0.96 ? 2.8 + rand() * 1.6 : mag > 0.75 ? 1.7 + rand() * 1.0 : 0.9 + rand() * 0.8;
    phases[i] = rand() * Math.PI * 2.0;
    speeds[i] = 0.6 + rand() * 2.0;

    const c = palette[Math.floor(rand() * palette.length)];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  starGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  starGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  starGeo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
  starGeo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

  const starMat = new THREE.ShaderMaterial({
    vertexShader: STAR_VERTEX_SHADER,
    fragmentShader: STAR_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(renderer.getPixelRatio(), 2) },
    },
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  });

  const stars = new THREE.Points(starGeo, starMat);
  stars.name = 'Sky_Stars';
  stars.renderOrder = -95;
  skyGroup.add(stars);

  // 3. Petite Crisp Glowing Crescent Moon (exact delicate scale of frame_21-23!)
  const moonGeo = new THREE.PlaneGeometry(19, 19);
  const moonMat = new THREE.ShaderMaterial({
    vertexShader: MOON_VERTEX_SHADER,
    fragmentShader: MOON_FRAGMENT_SHADER,
    uniforms: { uTime: { value: 0 } },
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  });
  const moonMesh = new THREE.Mesh(moonGeo, moonMat);
  moonMesh.name = 'Sky_Crescent_Moon';
  moonMesh.renderOrder = -90;
  skyGroup.add(moonMesh);

  scene.add(skyGroup);

  function syncToCamera(cam) {
    skyDome.position.copy(cam.position);
    stars.position.copy(cam.position);
    moonMesh.position.copy(cam.position).add(moonPosition);
    moonMesh.quaternion.copy(cam.quaternion);
  }

  return {
    group: skyGroup,
    moonDir,
    moonPosition,
    syncToCamera,
    setAuroraIntensity(val) {
      domeMat.uniforms.uAuroraIntensity.value = val;
    },
    onResize(pixelRatio) {
      starMat.uniforms.uPixelRatio.value = Math.min(pixelRatio, 2);
    },
    update(elapsed, camera) {
      domeMat.uniforms.uTime.value = elapsed;
      starMat.uniforms.uTime.value = elapsed;
      moonMat.uniforms.uTime.value = elapsed;
      syncToCamera(camera);
    },
  };
}
