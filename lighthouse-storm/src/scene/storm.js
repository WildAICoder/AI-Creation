import * as THREE from 'three';

const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

// Rebuilt deep midnight storm sky: billowing multi-octave warped thunderclouds,
// dark moody cloud bellies, restrained silver-blue moonlit cloud rifts (NO giant white blob!),
// rich atmospheric horizon haze, and localized lightning cloud illumination.
const SKY_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uLightning;
  uniform vec3 uLightningDir;
  uniform float uStormIntensity;
  varying vec3 vDir;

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
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 6; i++) {
      v += a * noise(p);
      p = rot * p * 2.04 + vec2(7.3, 11.9);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 d = normalize(vDir);
    float elev = max(d.y, 0.0);

    // Goldilocks midnight storm sky: moody dark indigo yet clearly sculpted 360° thunderclouds (neither black nor too bright!)
    vec3 horizonCol = vec3(0.012, 0.025, 0.046);
    vec3 zenithCol  = vec3(0.0045, 0.010, 0.022);
    vec3 col = mix(horizonCol, zenithCol, pow(max(elev, 0.0001), 0.55));

    // Domain-warped volumetric thundercloud deck (sculpted 3D cumulonimbus visible all around 360°!)
    vec2 cloudUV = d.xz / (elev + 0.24) * 1.40;
    vec2 wind = vec2(uTime * 0.015, -uTime * 0.006) * (0.6 + 0.5 * uStormIntensity);
    float warpX = fbm(cloudUV * 0.85 + wind);
    float warpY = fbm(cloudUV * 0.85 + vec2(4.2, 8.7) - wind * 0.7);
    vec2 warpedUV = cloudUV + vec2(warpX - 0.5, warpY - 0.5) * 0.90;

    float cBase = fbm(warpedUV + wind);
    float cDetail = fbm(warpedUV * 2.5 - wind * 1.4);
    float density = smoothstep(0.22, 0.82, cBase * 0.68 + cDetail * 0.32);

    // Restrained cold moonlight rift tucked behind dark clouds
    vec3 moonDir = normalize(vec3(-0.32, 0.44, -0.84));
    float moonDot = max(dot(d, moonDir), 0.0001);
    float moonHalo = pow(moonDot, 4.4);
    float moonCore = pow(moonDot, 22.0);

    vec3 cloudBelly = vec3(0.005, 0.011, 0.022);
    vec3 cloudMid   = vec3(0.021, 0.041, 0.070);
    vec3 cloudRim   = vec3(0.088, 0.146, 0.228);

    float cloudThinEdge = smoothstep(0.24, 0.54, cBase) * (1.0 - smoothstep(0.52, 0.82, cBase));
    vec3 cloudCol = mix(cloudBelly, cloudMid, (1.0 - density) * 0.62 + moonHalo * 0.30);
    cloudCol += cloudRim * cloudThinEdge * (0.28 + moonHalo * 0.72);
    cloudCol += vec3(0.12, 0.20, 0.32) * moonCore * (1.0 - density * 0.84);

    // Subtle cool slate-blue horizon mist separating dark ocean & cliffs from storm clouds
    float horizonMist = exp(-elev * 8.2) * (0.48 + 0.52 * cDetail);
    cloudCol += vec3(0.015, 0.032, 0.055) * horizonMist;

    // Localized Lightning internal cloud illumination (100% NaN-safe!)
    float lDot = max(dot(d, normalize(uLightningDir + vec3(0.0, 0.0001, 0.0))), 0.0001);
    float lProx = pow(lDot, 3.6);
    float lScatter = (0.14 + lProx * 1.25) * (0.35 + 0.65 * cloudThinEdge + 0.35 * (1.0 - density));
    cloudCol += vec3(0.24, 0.42, 0.72) * uLightning * lScatter;

    col = mix(col, cloudCol, smoothstep(0.005, 0.13, elev));

    // Seamless blend into deep midnight storm-blue horizon fog
    float horizFog = 1.0 - smoothstep(0.0, 0.11, elev);
    vec3 fogBase = vec3(0.010, 0.022, 0.042) + vec3(0.05, 0.09, 0.16) * uLightning * 0.35;
    col = mix(col, fogBase, horizFog);
    col = clamp(col, vec3(0.0), vec3(4.0));

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function createStormSystem(scene) {
  const group = new THREE.Group();
  group.name = 'StormSystem';

  // 1. Volumetric Storm Sky Dome
  const skyUniforms = {
    uTime: { value: 0 },
    uLightning: { value: 0 },
    uLightningDir: { value: new THREE.Vector3(-0.78, 0.36, -0.50).normalize() },
    uStormIntensity: { value: 1.0 },
  };
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(340, 40, 28),
    new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      uniforms: skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
    })
  );
  group.add(skyDome);

  // 2. Jagged Branching 3D Lightning Bolts (over open storm ocean -X, visible from Ref 1 & Bay Window!)
  const boltGroup = new THREE.Group();
  const boltMatCore = new THREE.LineBasicMaterial({ color: 0xeef9ff, transparent: true, opacity: 0.0 });
  const boltMatGlow = new THREE.MeshBasicMaterial({
    color: 0x76c2ff,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const boltSlots = [
    { start: new THREE.Vector3(-42, 54, -46), end: new THREE.Vector3(-54, 4, -38) },
    { start: new THREE.Vector3(-64, 48, -6), end: new THREE.Vector3(-72, 2, 4) },
  ];
  const boltMeshes = boltSlots.map((slot) => buildForkedBolt(slot.start, slot.end, boltMatCore, boltMatGlow));
  boltMeshes.forEach((b) => boltGroup.add(b));
  group.add(boltGroup);

  // 3. Layered Dense Slanted Rain Curtains (strictly excluded from Keeper's House!)
  const rainSystem = createSlantedRain(3600);
  group.add(rainSystem.mesh);

  // 4. Chimney Smoke Wisps rising from real brick chimney at (7.05, 18.08, 0.35)
  const smokeSystem = createChimneySmoke(new THREE.Vector3(7.05, 18.08, 0.35));
  group.add(smokeSystem.points);

  // 5. Distant Storm Seabirds wheeling high in the dark sky
  const birds = createStormBirds();
  group.add(birds.group);

  scene.add(group);

  let nextStrikeTimer = 4.5;
  let strikeAge = 99.0;
  let activeBoltIdx = 0;
  let lightningIntensity = 0;
  let forcedLightning = 0;
  let stormIntensity = 1.0;
  let qualityRainScale = 1.0;
  let onThunderCallback = null;

  function triggerLightning(boltIndex = -1, intensity = 1.0) {
    activeBoltIdx = boltIndex >= 0 ? boltIndex % boltMeshes.length : (activeBoltIdx + 1) % boltMeshes.length;
    strikeAge = 0;
    forcedLightning = Math.max(forcedLightning, intensity);
    const pos = boltSlots[activeBoltIdx].start;
    skyUniforms.uLightningDir.value.copy(pos).normalize();
    if (onThunderCallback) onThunderCallback(intensity);
  }

  return {
    group,
    getLightningIntensity: () => lightningIntensity,
    getActiveLightningPos: () => boltSlots[activeBoltIdx].start,
    setOnThunder: (fn) => { onThunderCallback = fn; },
    triggerLightning,
    setStormIntensity(v) {
      stormIntensity = THREE.MathUtils.clamp(v, 0.2, 1.6);
      skyUniforms.uStormIntensity.value = stormIntensity;
      rainSystem.material.uniforms.uOpacity.value = 0.36 * qualityRainScale * stormIntensity;
    },
    setRainDensity(factor) {
      qualityRainScale = factor;
      rainSystem.material.uniforms.uOpacity.value = 0.36 * qualityRainScale * stormIntensity;
    },
    update(time, dt, cameraPos) {
      skyUniforms.uTime.value = time;

      nextStrikeTimer -= dt * (0.5 + 0.5 * stormIntensity);
      if (nextStrikeTimer <= 0) {
        triggerLightning(-1, 0.85 + Math.random() * 0.25);
        nextStrikeTimer = 7.0 + Math.random() * 7.5;
      }

      strikeAge += dt;
      if (strikeAge < 0.65) {
        const p1 = Math.exp(-strikeAge * 11.5);
        const p2 = strikeAge > 0.14 ? 0.72 * Math.exp(-(strikeAge - 0.14) * 14.0) : 0.0;
        lightningIntensity = Math.min(1.0, (p1 + p2) * Math.max(1.0, forcedLightning));
      } else {
        lightningIntensity = 0.0;
        forcedLightning = 0.0;
      }

      skyUniforms.uLightning.value = lightningIntensity;

      boltMeshes.forEach((b, idx) => {
        b.visible = idx === activeBoltIdx && lightningIntensity > 0.06;
      });
      boltMatCore.opacity = Math.min(1.0, lightningIntensity * 1.45);
      boltMatGlow.opacity = Math.min(0.88, lightningIntensity * 0.92);

      rainSystem.material.uniforms.uTime.value = time;
      rainSystem.material.uniforms.uCamPos.value.copy(cameraPos);
      rainSystem.material.uniforms.uLightning.value = lightningIntensity;

      smokeSystem.update(time, dt);
      birds.update(time);
    },
  };
}

function buildForkedBolt(start, end, coreMat, glowMat) {
  const g = new THREE.Group();
  const mainPts = [];
  const segs = 16;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const p = new THREE.Vector3().lerpVectors(start, end, t);
    if (i > 0 && i < segs) {
      p.x += (Math.sin(i * 4.7) * 2.4 + Math.cos(i * 2.3) * 1.6);
      p.z += (Math.cos(i * 5.1) * 2.2);
    }
    mainPts.push(p);
  }
  const curve = new THREE.CatmullRomCurve3(mainPts);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.30, 5, false), glowMat));
  g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(mainPts), coreMat));

  for (const branchIdx of [5, 10]) {
    const bp = [mainPts[branchIdx].clone()];
    let cur = bp[0].clone();
    const dir = new THREE.Vector3(branchIdx === 5 ? -1.4 : 1.3, -2.6, branchIdx === 5 ? 0.9 : -0.8);
    for (let j = 1; j <= 6; j++) {
      cur = cur.clone().add(dir).add(new THREE.Vector3(Math.sin(j * 6.3 + branchIdx) * 1.1, 0, Math.cos(j * 4.1) * 0.9));
      bp.push(cur);
    }
    const bCurve = new THREE.CatmullRomCurve3(bp);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(bCurve, 12, 0.14, 4, false), glowMat));
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(bp), coreMat));
  }
  g.visible = false;
  return g;
}

function createSlantedRain(count) {
  const positions = new Float32Array(count * 2 * 3);
  const seeds = new Float32Array(count * 2 * 3);
  const ends = new Float32Array(count * 2);

  for (let i = 0; i < count; i++) {
    const sx = (Math.random() - 0.5) * 66;
    const sy = Math.random() * 44;
    const sz = (Math.random() - 0.5) * 66;
    const spd = 26.0 + Math.random() * 14.0;
    const len = 0.55 + Math.random() * 0.90;

    for (let e = 0; e < 2; e++) {
      const idx = (i * 2 + e) * 3;
      positions[idx] = sx;
      positions[idx + 1] = sy;
      positions[idx + 2] = sz;
      seeds[idx] = spd;
      seeds[idx + 1] = len;
      seeds[idx + 2] = Math.random();
      ends[i * 2 + e] = e;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
  geo.setAttribute('aEnd', new THREE.BufferAttribute(ends, 1));

  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uCamPos: { value: new THREE.Vector3() },
      uLightning: { value: 0 },
      uOpacity: { value: 0.36 },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aSeed;
      attribute float aEnd;
      uniform float uTime;
      uniform vec3 uCamPos;
      varying float vAlpha;

      void main() {
        float speed = aSeed.x;
        float len = aSeed.y;
        float gust = sin(uTime * 0.55) * 0.08;
        vec3 windDir = normalize(vec3(-0.34 + gust, -1.0, 0.14));

        vec3 boxSize = vec3(66.0, 44.0, 66.0);
        vec3 p = position + windDir * (uTime * speed);
        p = mod(p - uCamPos + boxSize * 0.5, boxSize) - boxSize * 0.5 + uCamPos;
        p += windDir * (len * aEnd);

        // STRICT ARCHITECTURAL EXCLUSION: zero rain inside Keeper's House + Bay + Porch roof!
        bool insideMain  = (p.x > 6.8 && p.x < 15.6 && p.z > -0.9 && p.z < 5.7 && p.y > 10.2 && p.y < 16.0);
        bool insideBay   = (length(p.xz - vec2(7.2, 2.4)) < 2.85 && p.x < 7.4 && p.y > 10.2 && p.y < 15.0);
        bool insidePorch = (p.x > 8.3 && p.x < 14.3 && p.z >= 5.3 && p.z < 7.4 && p.y > 10.2 && p.y < 13.4);

        float dist = length(p - uCamPos);
        vAlpha = (1.0 - smoothstep(12.0, 32.0, dist)) * smoothstep(0.8, 2.4, dist);
        if (insideMain || insideBay || insidePorch || p.y < 0.0) {
          vAlpha = 0.0;
        }
        vAlpha *= mix(0.18, 1.0, aEnd);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uLightning;
      uniform float uOpacity;
      varying float vAlpha;
      void main() {
        if (vAlpha < 0.01) discard;
        vec3 col = mix(vec3(0.46, 0.62, 0.78), vec3(0.86, 0.95, 1.0), uLightning * 0.8);
        gl_FragColor = vec4(col, vAlpha * uOpacity);
      }
    `,
  });

  const mesh = new THREE.LineSegments(geo, material);
  mesh.frustumCulled = false;
  return { mesh, material };
}

function createChimneySmoke(origin) {
  const count = 28;
  const pos = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const ages = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    ages[i] = i / count;
    sizes[i] = 1.2;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geo.setAttribute('aAge', new THREE.BufferAttribute(ages, 1));

  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, 'rgba(190,205,220,0.58)');
  g.addColorStop(0.55, 'rgba(140,158,178,0.22)');
  g.addColorStop(1, 'rgba(100,115,132,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uMap: { value: tex } },
    vertexShader: /* glsl */ `
      attribute float aSize;
      attribute float aAge;
      varying float vAge;
      void main() {
        vAge = aAge;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(aSize * 220.0 / max(-mv.z, 1.0), 4.0, 95.0);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      varying float vAge;
      void main() {
        vec4 t = texture2D(uMap, gl_PointCoord);
        float fade = smoothstep(0.0, 0.15, vAge) * (1.0 - smoothstep(0.45, 1.0, vAge));
        gl_FragColor = vec4(0.46, 0.56, 0.68, t.a * fade * 0.44);
      }
    `,
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;

  return {
    points,
    update(time, dt) {
      const pAttr = geo.attributes.position;
      const sAttr = geo.attributes.aSize;
      const aAttr = geo.attributes.aAge;
      for (let i = 0; i < count; i++) {
        ages[i] = (ages[i] + dt * 0.22) % 1.0;
        const t = ages[i];
        const x = origin.x + t * 4.8 + Math.sin(time * 1.4 + i) * 0.32 * t;
        const y = origin.y + t * 3.9 + Math.cos(time * 1.1 + i) * 0.15 * t;
        const z = origin.z - t * 1.4 + Math.cos(time * 1.3 + i) * 0.26 * t;
        pAttr.setXYZ(i, x, y, z);
        sAttr.setX(i, 0.7 + t * 2.9);
        aAttr.setX(i, t);
      }
      pAttr.needsUpdate = true;
      sAttr.needsUpdate = true;
      aAttr.needsUpdate = true;
    },
  };
}

function createStormBirds() {
  const group = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: 0x5c7288, side: THREE.DoubleSide });
  const specs = [
    { center: new THREE.Vector3(-22, 24, 6), rx: 9, rz: 6, speed: 0.34, phase: 0.2 },
    { center: new THREE.Vector3(-18, 28, -2), rx: 7, rz: 5, speed: 0.40, phase: 2.1 },
    { center: new THREE.Vector3(22, 29, 2), rx: 8, rz: 6, speed: 0.32, phase: 4.0 },
    { center: new THREE.Vector3(-26, 19, 12), rx: 6, rz: 4, speed: 0.45, phase: 1.4 },
  ];

  const birdObjs = specs.map((s) => {
    const b = new THREE.Group();
    const wingGeo = new THREE.BufferGeometry();
    wingGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([
      0, 0, 0.16,
      0, 0, -0.16,
      0.75, 0.08, -0.04,
    ]), 3));
    const wingL = new THREE.Mesh(wingGeo, mat);
    const wingR = new THREE.Mesh(wingGeo, mat);
    wingR.scale.x = -1;
    b.add(wingL, wingR);
    group.add(b);
    return { b, wingL, wingR, s };
  });

  return {
    group,
    update(time) {
      for (const item of birdObjs) {
        const a = time * item.s.speed + item.s.phase;
        const x = item.s.center.x + Math.cos(a) * item.s.rx;
        const z = item.s.center.z + Math.sin(a) * item.s.rz;
        const y = item.s.center.y + Math.sin(a * 2.0) * 1.2;
        item.b.position.set(x, y, z);
        item.b.rotation.y = -a;
        const flap = Math.sin(time * 5.2 + item.s.phase * 3.0) * 0.45;
        item.wingL.rotation.z = flap;
        item.wingR.rotation.z = -flap;
      }
    },
  };
}
