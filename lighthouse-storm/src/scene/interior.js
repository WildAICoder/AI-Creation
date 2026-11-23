import * as THREE from 'three';

const RAIN_GLASS_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const RAIN_GLASS_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uLightning;
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  float hash12(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  // Fine realistic raindrop beads & slender vertical rivulets on glass UV (v=1 top -> v=0 bottom)
  vec2 rainRivulets(vec2 uv, float t, vec2 grid) {
    vec2 st = uv * grid;
    float colSeed = hash12(vec2(floor(st.x), 3.7));
    st.y += t * (0.28 + colSeed * 0.22);
    vec2 id = floor(st);
    vec2 gv = fract(st) - 0.5;

    float n = hash12(id);
    float ti = t * 1.15 + n * 6.2831;
    float x = (n - 0.5) * 0.62 + sin(ti * 1.6 + gv.y * 6.0) * 0.05;
    float y = -sin(ti + sin(ti) * 0.55) * 0.42;

    // Crisp tiny glistening drop head
    vec2 d = (gv - vec2(x, y)) * vec2(1.0, 2.2);
    float drop = smoothstep(0.16, 0.03, length(d));

    // Slender sparkling water trail left behind above the drop
    float xDist = abs(gv.x - x);
    float above = smoothstep(-0.02, 0.04, gv.y - y) * smoothstep(0.52, 0.02, gv.y - y);
    float microBeads = smoothstep(0.08, 0.02, xDist) * smoothstep(0.35, 0.85, fract(gv.y * 9.0 + n * 7.0)) * above;
    float thinTrack = smoothstep(0.055, 0.008, xDist) * above * 0.38;

    return vec2(max(drop, microBeads * 0.78), thinTrack);
  }

  float fineMistDrops(vec2 uv, float t) {
    vec2 st = uv * vec2(44.0, 62.0);
    vec2 id = floor(st);
    vec2 gv = fract(st) - 0.5;
    float n = hash12(id);
    if (n < 0.42) return 0.0;
    vec2 off = vec2(hash12(id + 7.1) - 0.5, hash12(id + 13.7) - 0.5) * 0.65;
    float shimmer = 0.65 + 0.35 * sin(t * 0.8 + n * 18.0);
    return smoothstep(0.20, 0.04, length(gv - off)) * shimmer;
  }

  void main() {
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 N = normalize(vWorldNormal);
    if (!gl_FrontFacing) N = -N;

    vec2 r1 = rainRivulets(vUv, uTime * 0.55, vec2(18.0, 6.0));
    vec2 r2 = rainRivulets(vUv * 1.15 + 0.29, uTime * 0.42, vec2(28.0, 9.5));
    float beads = fineMistDrops(vUv, uTime);

    float sparkleMask = clamp(r1.x * 0.95 + r2.x * 0.75 + beads * 0.52, 0.0, 1.0);
    float streakMask = clamp(r1.y + r2.y * 0.7, 0.0, 1.0);
    float fresnel = pow(max(1.0 - abs(dot(N, V)), 0.0001), 3.4);

    // Subtle edge mist/condensation right along wooden window frame seams
    float edgeDist = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
    float edgeCond = (1.0 - smoothstep(0.0, 0.09, edgeDist)) * 0.16;

    // Warm golden candle/lamp highlights on lower drops + cold cyan-blue storm highlights on upper drops
    vec3 warmSparkle = vec3(1.0, 0.74, 0.38);
    vec3 coldSparkle = vec3(0.58, 0.82, 1.0) * (0.75 + uLightning * 1.3);
    vec3 dropletCol = mix(warmSparkle, coldSparkle, smoothstep(0.15, 0.78, vUv.y) * 0.65 + 0.22);

    vec3 glassTint = mix(vec3(0.04, 0.09, 0.16), vec3(0.22, 0.14, 0.07), fresnel * 0.45);
    vec3 col = mix(glassTint, dropletCol, clamp(sparkleMask * 0.92 + streakMask * 0.45, 0.0, 1.0));
    col += vec3(0.75, 0.92, 1.0) * uLightning * (0.08 + sparkleMask * 0.42);

    // Crystal-clear transparency between fine droplets so live storm ocean & lightning shine vividly through!
    col = clamp(col, vec3(0.0), vec3(3.5));
    float alpha = clamp(0.04 + fresnel * 0.12 + edgeCond * 0.45 + streakMask * 0.24 + sparkleMask * 0.62, 0.04, 0.72);
    gl_FragColor = vec4(col, alpha);
  }
`;

export function createRainWindowMaterial() {
  return new THREE.ShaderMaterial({
    vertexShader: RAIN_GLASS_VERT,
    fragmentShader: RAIN_GLASS_FRAG,
    uniforms: {
      uTime: { value: 0 },
      uLightning: { value: 0 },
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

const FLAME_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPhase;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    // Gentle organic flame sway stronger toward top of flame
    float sway = pow(max(uv.y, 0.0001), 1.5);
    p.x += sin(uTime * 6.5 + uv.y * 5.0 + uPhase) * 0.045 * sway;
    p.z += cos(uTime * 5.2 + uv.y * 4.2 + uPhase * 1.7) * 0.03 * sway;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const FLAME_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uPhase;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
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

  void main() {
    vec2 uv = vUv;
    float n1 = noise(vec2(uv.x * 4.5 + uPhase, uv.y * 4.0 - uTime * 3.8));
    float n2 = noise(vec2(uv.x * 9.0 - uPhase, uv.y * 8.0 - uTime * 6.2));
    float n = n1 * 0.65 + n2 * 0.35;

    // Tapered teardrop flame silhouette
    float centerDist = abs(uv.x - 0.5) * 2.0;
    float width = (1.0 - pow(max(uv.y, 0.0001), 1.25)) * (0.78 + 0.35 * n);
    float shape = smoothstep(width, width - 0.36, centerDist) * smoothstep(0.0, 0.14, uv.y) * smoothstep(1.0, 0.72, uv.y);

    // Layered fire color: bright white-yellow core -> rich amber -> deep hearth orange
    vec3 outerCol = vec3(1.0, 0.24, 0.02);
    vec3 midCol   = vec3(1.0, 0.62, 0.10);
    vec3 coreCol  = vec3(1.0, 0.94, 0.68);
    float core = smoothstep(0.45, 0.0, centerDist) * (1.0 - uv.y * 0.75);
    vec3 col = mix(outerCol, midCol, clamp(shape + n * 0.3, 0.0, 1.0));
    col = mix(col, coreCol, core * 0.85);

    float alpha = shape * 0.85;
    if (alpha < 0.02) discard;
    gl_FragColor = vec4(col * 0.92, alpha);
  }
`;

export function createInteriorFX(scene) {
  const group = new THREE.Group();
  group.name = 'InteriorFX';

  const rainWindowMat = createRainWindowMaterial();

  // --- 1. LAYERED CAST-IRON STOVE FIREBOX FLAMES (at exact stove center 7.05, 11.02, 0.38, rotY = 58 deg) ---
  const fireGroup = new THREE.Group();
  fireGroup.position.set(7.05, 11.04, 0.38);
  fireGroup.rotation.y = THREE.MathUtils.degToRad(58);

  const flameMats = [];
  const flameSpecs = [
    { pos: [0.0, 0.18, 0.02], scale: [0.46, 0.46], phase: 0.0, rotY: 0.0 },
    { pos: [-0.12, 0.16, 0.06], scale: [0.34, 0.38], phase: 2.1, rotY: 0.25 },
    { pos: [0.13, 0.15, 0.05], scale: [0.32, 0.36], phase: 4.3, rotY: -0.22 },
  ];
  for (const s of flameSpecs) {
    const fMat = new THREE.ShaderMaterial({
      vertexShader: FLAME_VERT,
      fragmentShader: FLAME_FRAG,
      uniforms: { uTime: { value: 0 }, uPhase: { value: s.phase } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    flameMats.push(fMat);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(s.scale[0], s.scale[1], 6, 10), fMat);
    mesh.position.set(...s.pos);
    mesh.rotation.y = s.rotY;
    fireGroup.add(mesh);
  }

  // Subtle glowing ember bed + sparse rising micro-sparks strictly inside firebox
  const sparkCount = 12;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkSeeds = [];
  for (let i = 0; i < sparkCount; i++) {
    sparkSeeds.push({
      x: (Math.random() - 0.5) * 0.36,
      z: (Math.random() - 0.5) * 0.22,
      age: Math.random(),
      spd: 0.35 + Math.random() * 0.45,
    });
  }
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  const sparkMat = new THREE.PointsMaterial({
    color: 0xffaa38,
    size: 0.024,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const sparks = new THREE.Points(sparkGeo, sparkMat);
  fireGroup.add(sparks);
  group.add(fireGroup);

  // --- 2. GENTLE HOT TEA MUG STEAM (at exact mug center 7.55, 11.24, 2.86) ---
  const steamTex = makeSoftGlowTexture('rgba(255,244,230,0.45)', 'rgba(255,235,215,0.0)');
  const steamOrigin = new THREE.Vector3(7.55, 11.24, 2.86);
  const steamCount = 14;
  const steamPos = new Float32Array(steamCount * 3);
  const steamSizes = new Float32Array(steamCount);
  const steamAges = new Float32Array(steamCount);
  for (let i = 0; i < steamCount; i++) {
    steamAges[i] = i / steamCount;
  }
  const steamGeo = new THREE.BufferGeometry();
  steamGeo.setAttribute('position', new THREE.BufferAttribute(steamPos, 3));
  steamGeo.setAttribute('aSize', new THREE.BufferAttribute(steamSizes, 1));
  steamGeo.setAttribute('aAge', new THREE.BufferAttribute(steamAges, 1));

  const steamMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uMap: { value: steamTex } },
    vertexShader: /* glsl */ `
      attribute float aSize;
      attribute float aAge;
      varying float vAge;
      void main() {
        vAge = aAge;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(aSize * 210.0 / max(-mv.z, 0.4), 6.0, 72.0);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      varying float vAge;
      void main() {
        vec4 t = texture2D(uMap, gl_PointCoord);
        float fade = smoothstep(0.0, 0.22, vAge) * (1.0 - smoothstep(0.45, 1.0, vAge));
        gl_FragColor = vec4(1.0, 0.94, 0.86, t.a * fade * 0.26);
      }
    `,
  });
  const steamPoints = new THREE.Points(steamGeo, steamMat);
  steamPoints.frustumCulled = false;
  group.add(steamPoints);

  // --- 3. SOFT SUBTLE WARM PRACTICAL LAMP HALOS (Gentle film glow — never glaring white!) ---
  const warmHaloTex = makeSoftGlowTexture('rgba(255,204,116,0.72)', 'rgba(255,134,28,0.0)');
  const halos = [
    { pos: [7.32, 11.27, 2.45], scale: 0.62, opacity: 0.30 }, // Coffee table brass lantern
    { pos: [7.75, 13.10, 2.40], scale: 0.96, opacity: 0.28 }, // Ceiling caged pendant
    { pos: [9.26, 11.79, 4.58], scale: 0.38, opacity: 0.26 }, // Lower bookshelf candle
    { pos: [9.04, 12.75, 4.56], scale: 0.32, opacity: 0.22 }, // Upper bookshelf candle by ivy
    { pos: [6.15, 11.60, 0.72], scale: 0.38, opacity: 0.26 }, // Bay windowsill mini-lantern beside stove
    { pos: [7.30, 10.66, 0.56], scale: 0.58, opacity: 0.24 }, // Warm hearth ember glow spilling onto stone hearth
  ];
  const haloSprites = halos.map((h) => {
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: warmHaloTex,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        opacity: h.opacity,
      })
    );
    sp.position.set(...h.pos);
    sp.scale.set(h.scale, h.scale, 1);
    group.add(sp);
    return { sp, baseOpacity: h.opacity };
  });

  scene.add(group);

  return {
    group,
    rainWindowMat,
    setRainWindowStrength(v) {
      rainWindowMat.opacity = v;
    },
    setTableLanternHalo(on) {
      if (haloSprites[0]) haloSprites[0].sp.visible = on;
    },
    setPendantHalo(on) {
      if (haloSprites[1]) haloSprites[1].sp.visible = on;
    },
    update(time, dt, lightningIntensity, fireMultiplier = 1.0) {
      rainWindowMat.uniforms.uTime.value = time;
      rainWindowMat.uniforms.uLightning.value = lightningIntensity;

      const fScale = THREE.MathUtils.clamp(fireMultiplier, 0.25, 1.8);
      fireGroup.scale.set(0.85 + fScale * 0.15, 0.72 + fScale * 0.34, 0.85 + fScale * 0.15);
      for (const fm of flameMats) {
        fm.uniforms.uTime.value = time;
      }

      // Update confined firebox sparks
      const spAttr = sparkGeo.attributes.position;
      for (let i = 0; i < sparkCount; i++) {
        const s = sparkSeeds[i];
        s.age = (s.age + dt * s.spd) % 1.0;
        spAttr.setXYZ(
          i,
          s.x + Math.sin(time * 5.0 + i) * 0.03,
          0.06 + s.age * 0.42,
          s.z + Math.cos(time * 4.5 + i) * 0.02
        );
      }
      spAttr.needsUpdate = true;

      // Update soft curling tea mug steam
      const stP = steamGeo.attributes.position;
      const stS = steamGeo.attributes.aSize;
      const stA = steamGeo.attributes.aAge;
      for (let i = 0; i < steamCount; i++) {
        steamAges[i] = (steamAges[i] + dt * 0.34) % 1.0;
        const a = steamAges[i];
        stP.setXYZ(
          i,
          steamOrigin.x + Math.sin(time * 1.8 + i * 1.1) * 0.045 * a,
          steamOrigin.y + a * 0.36,
          steamOrigin.z + Math.cos(time * 1.5 + i * 0.9) * 0.038 * a
        );
        stS.setX(i, 0.14 + a * 0.28);
        stA.setX(i, a);
      }
      stP.needsUpdate = true;
      stS.needsUpdate = true;
      stA.needsUpdate = true;

      // Subtle warm glow breath
      haloSprites.forEach((h, idx) => {
        h.sp.material.opacity = h.baseOpacity * (0.94 + 0.06 * Math.sin(time * 4.5 + idx * 1.7));
      });
    },
  };
}

function makeSoftGlowTexture(innerRGBA, outerRGBA) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, innerRGBA);
  g.addColorStop(0.42, innerRGBA.replace(/[\d.]+\)$/, '0.28)'));
  g.addColorStop(1, outerRGBA);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}
