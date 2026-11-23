import * as THREE from 'three';

// Shared 4 dominant Gerstner waves for CPU boat buoyancy & GPU shader synchronization
const CPU_WAVES = [
  { dir: [0.92, 0.39], steep: 0.28, amp: 0.92, len: 28.0, speed: 1.05 },
  { dir: [0.76, -0.65], steep: 0.24, amp: 0.62, len: 18.5, speed: 1.18 },
  { dir: [0.98, -0.18], steep: 0.20, amp: 0.38, len: 11.2, speed: 1.32 },
  { dir: [0.55, 0.83], steep: 0.16, amp: 0.24, len: 7.4, speed: 1.45 },
];

export function evaluateWaveHeight(x, z, time) {
  let y = 0;
  for (let i = 0; i < CPU_WAVES.length; i++) {
    const w = CPU_WAVES[i];
    const k = (Math.PI * 2) / w.len;
    const c = Math.sqrt(9.8 / k) * w.speed;
    const phase = k * (w.dir[0] * x + w.dir[1] * z) - c * time;
    y += w.amp * Math.sin(phase);
  }
  return y;
}

export function evaluateWaveNormal(x, z, time) {
  const eps = 0.35;
  const hL = evaluateWaveHeight(x - eps, z, time);
  const hR = evaluateWaveHeight(x + eps, z, time);
  const hD = evaluateWaveHeight(x, z - eps, time);
  const hU = evaluateWaveHeight(x, z + eps, time);
  return new THREE.Vector3(hL - hR, 2 * eps, hD - hU).normalize();
}

const OCEAN_VERT = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vFoam;
  varying float vCrest;

  vec3 gerstnerWave(vec4 wave, vec3 p, inout vec3 tangent, inout vec3 binormal) {
    float steepness = wave.z;
    float wavelength = wave.w;
    float k = 6.2831853 / wavelength;
    float c = sqrt(9.8 / k) * 1.12;
    vec2 d = normalize(wave.xy);
    float f = k * (dot(d, p.xz) - c * uTime);
    float a = steepness / k;

    tangent += vec3(
      -d.x * d.x * (steepness * sin(f)),
      d.x * (steepness * cos(f)),
      -d.x * d.y * (steepness * sin(f))
    );
    binormal += vec3(
      -d.x * d.y * (steepness * sin(f)),
      d.y * (steepness * cos(f)),
      -d.y * d.y * (steepness * sin(f))
    );
    return vec3(
      d.x * (a * cos(f)),
      a * sin(f),
      d.y * (a * cos(f))
    );
  }

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vec3 p = wp.xyz;

    // Attenuate extreme waves slightly at far horizon so horizon blends cleanly into fog
    float dist = length(p.xz - vec2(8.0, 4.0));
    float farAtten = mix(1.0, 0.35, smoothstep(85.0, 260.0, dist));

    vec3 tangent = vec3(1.0, 0.0, 0.0);
    vec3 binormal = vec3(0.0, 0.0, 1.0);
    vec3 disp = vec3(0.0);

    disp += gerstnerWave(vec4(0.92,  0.39, 0.24 * farAtten, 28.0), p, tangent, binormal);
    disp += gerstnerWave(vec4(0.76, -0.65, 0.22 * farAtten, 18.5), p, tangent, binormal);
    disp += gerstnerWave(vec4(0.98, -0.18, 0.19 * farAtten, 11.2), p, tangent, binormal);
    disp += gerstnerWave(vec4(0.55,  0.83, 0.16 * farAtten,  7.4), p, tangent, binormal);
    disp += gerstnerWave(vec4(0.84,  0.54, 0.12 * farAtten,  4.6), p, tangent, binormal);
    disp += gerstnerWave(vec4(0.32, -0.94, 0.10 * farAtten,  3.1), p, tangent, binormal);

    // Extra surge right outside the western cliff face where storm swells pile up (NaN-safe)
    float dCliff = length((p.xz - vec2(-3.0, 3.0)) / vec2(12.0, 16.0));
    float cliffSurge = exp(-(dCliff * dCliff));
    disp.y += cliffSurge * 0.42 * sin(p.x * 0.42 - uTime * 2.4 + p.z * 0.18);

    p += disp;
    vWorldPos = p;
    vNormal = normalize(cross(binormal, tangent));
    vCrest = clamp((disp.y + 0.4) / 2.2, 0.0, 1.0);

    // Steep crest jacobian-like foam indicator
    float slope = 1.0 - clamp(vNormal.y, 0.0, 1.0);
    vFoam = smoothstep(0.30, 0.82, vCrest * 0.72 + slope * 1.15);

    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  }
`;

const OCEAN_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uBeamOrigin;
  uniform vec3 uBeamDir;
  uniform float uLightning;
  uniform vec3 uLightningPos;
  uniform vec3 uFogColor;
  uniform float uFogDensity;

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vFoam;
  varying float vCrest;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.06 + vec2(13.1, 7.7);
      a *= 0.5;
    }
    return v;
  }

  // Approximate distance to island shoreline & offshore sea stacks for realistic crashing shore foam
  float shorelineProximity(vec2 xz) {
    float dMain = length((xz - vec2(9.5, 1.5)) / vec2(13.5, 14.5)) - 1.0;
    float dPier = length((xz - vec2(19.0, 22.5)) / vec2(6.5, 8.5)) - 1.0;
    float dStack1 = length(xz - vec2(-12.0, 14.5)) - 4.2;
    float dStack2 = length(xz - vec2(-15.5, 3.0)) - 3.6;
    float dStack3 = length(xz - vec2(-10.5, -13.5)) - 4.0;
    float dStack4 = length(xz - vec2(-3.2, 7.8)) - 4.5;
    float d = min(min(dMain * 10.0, dPier * 7.0), min(min(dStack1, dStack2), min(dStack3, dStack4)));
    return exp(-max(0.0, d) * 0.28);
  }

  void main() {
    vec3 V = normalize(cameraPosition - vWorldPos);

    // High-frequency wind ripples + raindrop micro-disturbance
    vec2 uv1 = vWorldPos.xz * 0.28 + vec2(-uTime * 0.48, uTime * 0.19);
    vec2 uv2 = vWorldPos.xz * 0.85 + vec2(-uTime * 0.92, -uTime * 0.35);
    float r1 = fbm(uv1);
    float r2 = noise(uv2);
    vec3 microN = normalize(vec3((r1 - 0.5) * 0.42 + (r2 - 0.5) * 0.22, 1.0, (r2 - 0.5) * 0.38));
    vec3 N = normalize(mix(vNormal, microN, 0.34));

    // Rich cinematic storm-ocean linear radiance: deep ink-navy troughs + vivid dark emerald-teal crests!
    vec3 deepColor = vec3(0.0055, 0.016, 0.032);
    vec3 midColor  = vec3(0.014, 0.046, 0.070);
    vec3 sssColor  = vec3(0.038, 0.135, 0.155);

    float fresnel = pow(max(1.0 - max(dot(N, V), 0.0), 0.0001), 3.6);
    vec3 baseWater = mix(deepColor, midColor, clamp(vCrest * 0.90 + 0.10, 0.0, 1.0));
    float sss = pow(max(vCrest, 0.0001), 1.9) * (0.45 + 0.65 * fresnel);
    baseWater += sssColor * sss * (0.95 + uLightning * 1.1);

    // Restrained moonlight reflection (broken across churning wave normals)
    vec3 moonDir = normalize(vec3(-0.48, 0.56, -0.68));
    vec3 Hmoon = normalize(moonDir + V + vec3(0.0, 0.0001, 0.0));
    float moonSpec = pow(max(dot(N, Hmoon), 0.0001), 76.0);
    vec3 skyRefl = mix(vec3(0.014, 0.032, 0.058), vec3(0.088, 0.155, 0.245), fresnel);
    vec3 col = mix(baseWater, skyRefl, fresnel * 0.70);
    col += vec3(0.36, 0.54, 0.76) * moonSpec * 0.65;

    // Rotating Lighthouse Golden Beam broken glints on wave faces!
    vec3 toFrag = vWorldPos - uBeamOrigin;
    float beamDist = max(length(toFrag), 0.001);
    vec3 toFragDir = toFrag / beamDist;
    float beamAlign = smoothstep(0.84, 0.992, dot(toFragDir, normalize(uBeamDir)));
    float beamAtten = exp(-beamDist * 0.011);
    vec3 Hbeam = normalize(normalize(uBeamOrigin - vWorldPos + vec3(0.0, 0.0001, 0.0)) + V);
    float beamSpec = pow(max(dot(N, Hbeam), 0.0001), 28.0);
    col += vec3(1.0, 0.62, 0.22) * beamAlign * beamAtten * (0.24 + beamSpec * 1.55);

    // Warm Cottage & Pier lantern reflections near the island cove
    float dCove = length(vWorldPos.xz - vec2(17.5, 22.0));
    float warmCove = exp(-dCove * 0.075) * (0.25 + 0.75 * pow(max(dot(N, normalize(vec3(0.2, 0.8, 0.3))), 0.0001), 12.0));
    col += vec3(1.0, 0.52, 0.16) * warmCove * 0.26;

    // Intermittent Lightning Reflection across raging waves (100% NaN-safe for UnrealBloomPass!)
    vec3 lDir = normalize(uLightningPos - vWorldPos + vec3(0.0, 0.0001, 0.0));
    vec3 Hl = normalize(lDir + V + vec3(0.0, 0.0001, 0.0));
    float lSpec = pow(max(dot(N, Hl), 0.0001), 36.0);
    col += vec3(0.32, 0.52, 0.82) * uLightning * (0.14 * fresnel + lSpec * 1.25);

    // Dynamic Whitecap & Crashing Shoreline Foam (lacy cellular fbm noise)
    float foamNoise = fbm(vWorldPos.xz * 0.52 + vec2(-uTime * 0.36, uTime * 0.14));
    float shore = shorelineProximity(vWorldPos.xz);
    float shorePulse = 0.65 + 0.35 * sin(uTime * 2.1 - vWorldPos.x * 0.22 + foamNoise * 3.5);
    float shoreFoam = smoothstep(0.28, 0.78, shore * shorePulse + foamNoise * 0.45 * shore);
    float crestFoam = smoothstep(0.36, 0.84, vFoam * 0.88 + foamNoise * 0.44 - 0.16);
    float totalFoam = clamp(max(crestFoam * 0.85, shoreFoam * 0.96), 0.0, 1.0);

    // Crisp silvery-white night surf foam (luminous against dark emerald troughs, matching Ref 1!)
    vec3 foamColor = vec3(0.36, 0.50, 0.62) * (0.82 + 0.65 * uLightning);
    // Warm tint on foam closest to lighthouse beam or pier lights
    foamColor += vec3(0.42, 0.26, 0.10) * beamAlign * beamAtten * 0.6 + vec3(0.38, 0.20, 0.06) * warmCove;
    col = mix(col, foamColor, totalFoam * 0.88);

    // Seamless atmospheric fog falloff into dark horizon
    float camDist = length(cameraPosition - vWorldPos);
    float fogFactor = 1.0 - exp(-pow(max(camDist * uFogDensity, 0.0001), 1.65));
    col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));
    col = clamp(col, vec3(0.0), vec3(4.5));

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function createOceanSystem(scene) {
  const group = new THREE.Group();
  group.name = 'OceanSystem';

  // High-detail inner ocean grid (dense near island & hero views) + outer ocean skirt
  const geo = new THREE.PlaneGeometry(480, 480, 220, 220);
  geo.rotateX(-Math.PI / 2);

  // Redistribute vertices quadratically so detail is ultra-dense around the island & foreground waves!
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const nx = pos.getX(i) / 240.0; // -1..1
    const nz = pos.getZ(i) / 240.0;
    const wx = Math.sign(nx) * Math.pow(Math.abs(nx), 1.55) * 290.0 + 4.0;
    const wz = Math.sign(nz) * Math.pow(Math.abs(nz), 1.55) * 290.0 + 6.0;
    pos.setXYZ(i, wx, 0, wz);
  }
  geo.computeBoundingSphere();

  // Add uStormScale uniform for interactive Storm Intensity control
  const uniforms = {
    uTime: { value: 0 },
    uBeamOrigin: { value: new THREE.Vector3(6.5, 32.95, -6.5) },
    uBeamDir: { value: new THREE.Vector3(-0.96, -0.22, 0.14).normalize() },
    uLightning: { value: 0 },
    uLightningPos: { value: new THREE.Vector3(-76, 38, -8) },
    uFogColor: { value: new THREE.Color(0x081322) },
    uFogDensity: { value: 0.0075 },
  };

  const mat = new THREE.ShaderMaterial({
    vertexShader: OCEAN_VERT,
    fragmentShader: OCEAN_FRAG,
    uniforms,
    depthWrite: true,
  });

  const oceanMesh = new THREE.Mesh(geo, mat);
  oceanMesh.frustumCulled = false;
  group.add(oceanMesh);

  // --- Soft Radial Texture for Crashing Wave Spray & Cliff Sea Mist ---
  const sprayTex = createSoftMistTexture();

  // Crashing Wave Spray Emitters positioned along the western cliff impact zone & sea stacks
  const impactZones = [
    new THREE.Vector3(-3.8, 1.4, 7.6),
    new THREE.Vector3(-2.5, 1.8, 3.2),
    new THREE.Vector3(-3.0, 1.5, -2.5),
    new THREE.Vector3(-4.5, 1.2, -7.2),
    new THREE.Vector3(0.8, 1.6, 11.4),
    new THREE.Vector3(7.2, 1.2, 15.8),
    new THREE.Vector3(12.2, 1.0, 21.5),
    new THREE.Vector3(-11.8, 1.4, 14.2),
    new THREE.Vector3(-15.0, 1.1, 3.0),
    new THREE.Vector3(17.5, 1.0, 29.0),
  ];

  const sprayCount = 260;
  const sprayGeo = new THREE.BufferGeometry();
  const sprayPos = new Float32Array(sprayCount * 3);
  const spraySizes = new Float32Array(sprayCount);
  const sprayMeta = [];

  for (let i = 0; i < sprayCount; i++) {
    const zone = impactZones[i % impactZones.length];
    const phase = Math.random();
    const spread = new THREE.Vector3(
      (Math.random() - 0.5) * 4.5,
      Math.random() * 1.2,
      (Math.random() - 0.5) * 4.5
    );
    const vel = new THREE.Vector3(
      1.6 + Math.random() * 2.4, // wind pushes spray slightly toward island/right
      2.8 + Math.random() * 4.8,
      (Math.random() - 0.5) * 2.2
    );
    sprayMeta.push({ zone, phase, speed: 0.24 + Math.random() * 0.28, spread, vel, baseSize: 2.2 + Math.random() * 4.2 });
    sprayPos[i * 3] = zone.x + spread.x;
    sprayPos[i * 3 + 1] = zone.y;
    sprayPos[i * 3 + 2] = zone.z + spread.z;
    spraySizes[i] = 3.0;
  }

  sprayGeo.setAttribute('position', new THREE.BufferAttribute(sprayPos, 3));
  sprayGeo.setAttribute('aSize', new THREE.BufferAttribute(spraySizes, 1));

  const sprayMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    uniforms: {
      uMap: { value: sprayTex },
      uLightning: { value: 0 },
      uScale: { value: 260.0 },
    },
    vertexShader: /* glsl */ `
      attribute float aSize;
      uniform float uScale;
      varying float vAlpha;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(aSize * uScale / max(-mvPosition.z, 1.0), 2.0, 140.0);
        // Fade gracefully near sea level and high up
        vAlpha = smoothstep(-0.2, 2.2, position.y) * (1.0 - smoothstep(4.2, 9.2, position.y));
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform float uLightning;
      varying float vAlpha;
      void main() {
        vec4 tex = texture2D(uMap, gl_PointCoord);
        vec3 col = mix(vec3(0.16, 0.28, 0.38), vec3(0.50, 0.68, 0.88), uLightning * 0.75);
        float a = tex.a * vAlpha * 0.28;
        if (a < 0.01) discard;
        gl_FragColor = vec4(col, a);
      }
    `,
  });

  const sprayPoints = new THREE.Points(sprayGeo, sprayMat);
  sprayPoints.frustumCulled = false;
  group.add(sprayPoints);

  // --- Low Coastal Sea Mist Ribbons (strictly outside cottage) ---
  const mistCount = 48;
  const mistGeo = new THREE.BufferGeometry();
  const mistPos = new Float32Array(mistCount * 3);
  const mistSizes = new Float32Array(mistCount);
  const mistSeeds = [];
  for (let i = 0; i < mistCount; i++) {
    const ang = (i / mistCount) * Math.PI * 2;
    const rad = 14 + Math.random() * 24;
    const mx = 8.0 + Math.cos(ang) * rad;
    const mz = 4.0 + Math.sin(ang) * rad;
    const my = 1.6 + Math.random() * 5.2;
    mistSeeds.push({ x: mx, y: my, z: mz, spd: 0.4 + Math.random() * 0.6, ph: Math.random() * 6.28 });
    mistPos[i * 3] = mx;
    mistPos[i * 3 + 1] = my;
    mistPos[i * 3 + 2] = mz;
    mistSizes[i] = 10.0 + Math.random() * 14.0;
  }
  mistGeo.setAttribute('position', new THREE.BufferAttribute(mistPos, 3));
  mistGeo.setAttribute('aSize', new THREE.BufferAttribute(mistSizes, 1));
  const mistMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uMap: { value: sprayTex },
      uLightning: { value: 0 },
      uScale: { value: 300.0 },
    },
    vertexShader: /* glsl */ `
      attribute float aSize;
      uniform float uScale;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(aSize * uScale / max(-mvPosition.z, 1.0), 8.0, 260.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform float uLightning;
      void main() {
        vec4 tex = texture2D(uMap, gl_PointCoord);
        vec3 col = mix(vec3(0.14, 0.24, 0.34), vec3(0.42, 0.58, 0.74), uLightning * 0.6);
        gl_FragColor = vec4(col, tex.a * 0.14);
      }
    `,
  });
  const mistPoints = new THREE.Points(mistGeo, mistMat);
  mistPoints.frustumCulled = false;
  group.add(mistPoints);

  // --- Wet Cliff Runoff Cascades (matching Ref 1 thin white water streams running down dark cliff) ---
  const cascadeMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      void main(){
        float streak = sin(vUv.x * 26.0) * 0.5 + 0.5;
        float flow = fract(vUv.y * 5.0 + uTime * 1.45);
        float mask = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x);
        float edge = smoothstep(0.0, 0.2, vUv.y) * smoothstep(1.0, 0.7, vUv.y);
        float a = mask * edge * (0.28 + 0.42 * streak * (0.5 + 0.5 * sin(flow * 6.28)));
        gl_FragColor = vec4(0.62, 0.78, 0.88, a * 0.55);
      }
    `,
  });
  const cascades = [
    { pos: [1.5, 4.3, 8.6], rot: [0.35, -0.35, 0.08], scale: [1.3, 4.4] },
    { pos: [4.2, 4.0, 10.6], rot: [0.40, -0.25, -0.05], scale: [1.1, 4.0] },
    { pos: [0.2, 4.6, 5.2], rot: [0.28, -0.85, 0.05], scale: [1.2, 4.2] },
  ];
  for (const c of cascades) {
    const cm = new THREE.Mesh(new THREE.PlaneGeometry(c.scale[0], c.scale[1]), cascadeMat);
    cm.position.set(...c.pos);
    cm.rotation.set(...c.rot);
    group.add(cm);
  }

  scene.add(group);

  return {
    group,
    uniforms,
    evaluateWaveHeight,
    evaluateWaveNormal,
    update(time, dt, beamDir, lightningIntensity, fogDensity) {
      uniforms.uTime.value = time;
      uniforms.uBeamDir.value.copy(beamDir);
      uniforms.uLightning.value = lightningIntensity;
      uniforms.uFogDensity.value = fogDensity;
      sprayMat.uniforms.uLightning.value = lightningIntensity;
      mistMat.uniforms.uLightning.value = lightningIntensity;
      cascadeMat.uniforms.uTime.value = time;

      // Update wave crash spray particles synced to periodic wave impact surge
      const pAttr = sprayGeo.attributes.position;
      const sAttr = sprayGeo.attributes.aSize;
      for (let i = 0; i < sprayCount; i++) {
        const m = sprayMeta[i];
        m.phase = (m.phase + dt * m.speed) % 1.0;
        const t = m.phase;
        const surge = 0.75 + 0.45 * Math.sin(time * 1.1 + m.zone.z * 0.35);
        const x = m.zone.x + m.spread.x + m.vel.x * t * surge;
        const y = m.zone.y + m.vel.y * t * surge - 4.4 * t * t;
        const z = m.zone.z + m.spread.z + m.vel.z * t;
        pAttr.setXYZ(i, x, Math.max(-0.5, y), z);
        sAttr.setX(i, m.baseSize * (0.55 + t * 1.45));
      }
      pAttr.needsUpdate = true;
      sAttr.needsUpdate = true;

      // Gentle drifting sea mist
      const mAttr = mistGeo.attributes.position;
      for (let i = 0; i < mistCount; i++) {
        const s = mistSeeds[i];
        mAttr.setXYZ(
          i,
          s.x + Math.sin(time * 0.22 * s.spd + s.ph) * 2.8,
          s.y + Math.cos(time * 0.18 + s.ph) * 0.55,
          s.z + Math.cos(time * 0.20 * s.spd + s.ph) * 2.4
        );
      }
      mAttr.needsUpdate = true;
    },
  };
}

function createSoftMistTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, 'rgba(255,255,255,0.9)');
  g.addColorStop(0.4, 'rgba(220,238,255,0.45)');
  g.addColorStop(0.75, 'rgba(180,210,235,0.12)');
  g.addColorStop(1, 'rgba(150,185,220,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}
