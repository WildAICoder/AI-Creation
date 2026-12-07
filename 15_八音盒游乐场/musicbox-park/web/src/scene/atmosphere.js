import * as THREE from 'three';

/**
 * Living warm micro-atmosphere inside the music box:
 * 1. Golden warm rising stardust motes floating up from the illuminated Christmas park.
 * 2. Delicate translucent curling steam puffs rising from:
 *    - the moving steam train's chimney (tracked dynamically via train_0)
 *    - the gingerbread house chimney
 *    - the teacups' central teapot spout
 *    - the hot cocoa cart
 * 3. Crisp miniature Chinese festive signage decals mounted cleanly onto PARK.
 */

function makeGoldenMotes(count = 150) {
  const pos = new Float32Array(count * 3);
  const seed = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    // deterministic pseudo-random (LCG) so captures are repeatable
    const s1 = Math.abs(Math.sin(i * 12.9898 + 1.1) * 43758.5453) % 1;
    const s2 = Math.abs(Math.sin(i * 78.233 + 2.3) * 43758.5453) % 1;
    const s3 = Math.abs(Math.sin(i * 39.425 + 4.7) * 43758.5453) % 1;
    const r = Math.sqrt(s1);
    const a = s2 * Math.PI * 2;
    pos[i * 3] = Math.cos(a) * r;
    pos[i * 3 + 1] = s3;
    pos[i * 3 + 2] = Math.sin(a) * r;
    seed[i * 3] = s1;
    seed[i * 3 + 1] = s2;
    seed[i * 3 + 2] = s3;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 3));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.22, 0), 0.45);

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uMix: { value: 0 },
      uScale: { value: 1000 },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aSeed;
      uniform float uTime, uScale;
      varying float vAlpha;
      varying float vWarm;
      void main() {
        vec3 p = position;
        float speed = 0.0065 + aSeed.x * 0.0085;
        p.y = fract(p.y + uTime * speed / 0.24);
        float drift = 0.009 + 0.008 * aSeed.y;
        p.x += sin(uTime * (0.45 + aSeed.y * 0.65) + aSeed.z * 6.2832) * drift;
        p.z += cos(uTime * (0.38 + aSeed.z * 0.65) + aSeed.x * 6.2832) * drift;
        vec3 world = vec3(p.x * 0.145, 0.125 + p.y * 0.24, p.z * 0.145);
        vec4 mv = viewMatrix * vec4(world, 1.0);
        gl_Position = projectionMatrix * mv;
        float sz = 0.00075 + 0.0011 * aSeed.z;
        gl_PointSize = max(1.4, sz * uScale / -mv.z);
        float pulse = 0.55 + 0.45 * sin(uTime * (1.8 + aSeed.x * 2.4) + aSeed.y * 6.2832);
        vAlpha = smoothstep(0.0, 0.16, p.y) * smoothstep(1.0, 0.62, p.y) * pulse;
        vWarm = aSeed.x;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity, uMix;
      varying float vAlpha, vWarm;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float core = exp(-d * d * 24.0);
        float halo = smoothstep(0.5, 0.02, d) * 0.45;
        vec3 c1 = vec3(1.0, 0.80, 0.42);
        vec3 c2 = vec3(1.0, 0.92, 0.72);
        vec3 col = mix(c1, c2, vWarm) * (1.15 + 0.55 * uMix);
        gl_FragColor = vec4(col, (core + halo) * vAlpha * uOpacity * 0.72);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 6;
  return { points, mat };
}

/** Deterministic steam puff emitter: 14 soft curling wisps per source. */
function makeSteamSystem(model) {
  // 4 emitters: train chimney (dynamic), gingerbread chimney, teapot spout, cocoa cart
  // Blender (x, y, z) -> Three.js PARK local (x, z, -y)
  const EMITTERS = [
    { kind: 'train', count: 16, life: 1.9, rise: 0.024, spread: 0.0038, size: 0.0052, alpha: 0.40 },
    { kind: 'park', loc: new THREE.Vector3(-0.056, 0.020, 0.088), count: 10, life: 2.6, rise: 0.022, spread: 0.0030, size: 0.0044, alpha: 0.28 },
    { kind: 'park', loc: new THREE.Vector3(0.0085, 0.011, 0.078), count: 10, life: 2.2, rise: 0.016, spread: 0.0022, size: 0.0034, alpha: 0.26 },
    { kind: 'park', loc: new THREE.Vector3(0.049, 0.013, 0.063), count: 8, life: 2.0, rise: 0.014, spread: 0.0018, size: 0.0030, alpha: 0.22 },
  ];
  const total = EMITTERS.reduce((s, e) => s + e.count, 0);
  const positions = new Float32Array(total * 3);
  const sizes = new Float32Array(total);
  const alphas = new Float32Array(total);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geo.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.16, 0), 0.35);

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uOpacity: { value: 0 },
      uScale: { value: 1000 },
    },
    vertexShader: /* glsl */ `
      attribute float aSize;
      attribute float aAlpha;
      uniform float uScale;
      varying float vAlpha;
      void main() {
        vec4 mv = viewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = max(1.0, aSize * uScale / -mv.z);
        vAlpha = aAlpha;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float soft = smoothstep(0.5, 0.06, d);
        soft *= soft;
        vec3 col = vec3(1.0, 0.95, 0.88);
        gl_FragColor = vec4(col, soft * vAlpha * uOpacity);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 4;

  const park = model.getObjectByName('PARK');
  const trainNode = model.getObjectByName('ANIM_train_0');
  const _w = new THREE.Vector3();
  const _back = new THREE.Vector3();
  // Chimney local offset in Three.js space of ANIM_train_0: Blender (0.0082, 0, 0.0132) -> (0.0082, 0.0132, 0)
  const CHIMNEY_LOCAL = new THREE.Vector3(0.0082, 0.0134, 0.0);

  return {
    points,
    update(t, opacity, scale) {
      mat.uniforms.uOpacity.value = opacity;
      mat.uniforms.uScale.value = scale;
      if (opacity <= 0.002) return;

      let idx = 0;
      for (let ei = 0; ei < EMITTERS.length; ei++) {
        const em = EMITTERS[ei];
        if (em.kind === 'train' && trainNode) {
          trainNode.updateWorldMatrix(true, false);
          _w.copy(CHIMNEY_LOCAL).applyMatrix4(trainNode.matrixWorld);
          // trail backwards along the train's local -X direction
          _back.set(-1, 0, 0).transformDirection(trainNode.matrixWorld);
        } else if (park) {
          park.updateWorldMatrix(true, false);
          _w.copy(em.loc).applyMatrix4(park.matrixWorld);
          _back.set(0, 0, 0);
        }
        for (let i = 0; i < em.count; i++) {
          const u = ((t / em.life) + i / em.count) % 1;
          const swirlA = t * 1.4 + i * 2.399 + ei * 5.0;
          const spread = em.spread * (0.25 + u * 1.25);
          const trail = em.kind === 'train' ? u * 0.015 : 0;
          positions[idx * 3] = _w.x + _back.x * trail + Math.cos(swirlA) * spread;
          positions[idx * 3 + 1] = _w.y + u * em.rise;
          positions[idx * 3 + 2] = _w.z + _back.z * trail + Math.sin(swirlA) * spread;
          sizes[idx] = em.size * (0.45 + 1.45 * u);
          alphas[idx] = em.alpha * Math.sin(u * Math.PI) * (1 - 0.35 * u);
          idx++;
        }
      }
      geo.attributes.position.needsUpdate = true;
      geo.attributes.aSize.needsUpdate = true;
      geo.attributes.aAlpha.needsUpdate = true;
    },
  };
}

/** Crisp miniature painted signs mounted on the park's glowing signboards. */
function makeSignDecal(text, w, h, bg = '#fff1cf', fg = '#7a1f1b', border = '#c9933b') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = Math.round(512 * (h / w));
  const g = c.getContext('2d');
  g.fillStyle = bg;
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = border;
  g.lineWidth = 14;
  g.strokeRect(10, 10, c.width - 20, c.height - 20);
  g.fillStyle = fg;
  g.font = `700 ${Math.round(c.height * 0.54)}px "Noto Serif SC", "Source Han Serif SC", "Songti SC", "Microsoft YaHei", serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, c.width / 2, c.height / 2 + 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({
      map: tex,
      emissiveMap: tex,
      emissive: new THREE.Color(0xffe0a4),
      emissiveIntensity: 0.42,
      roughness: 0.55,
      metalness: 0.05,
    }),
  );
}

function attachParkSigns(model) {
  const park = model.getObjectByName('PARK');
  if (!park) return;
  const group = new THREE.Group();
  group.name = 'park_sign_decals';

  // Blender (x, y, z) -> Three.js PARK local (x, z, -y)
  // Entrance arch sign on BOTH faces so it reads crisply from outside and inside the park
  const archSignF = makeSignDecal('圣诞游园', 0.0192, 0.0047);
  archSignF.position.set(0, 0.0288, 0.11085);
  group.add(archSignF);
  const archSignB = makeSignDecal('圣诞游园', 0.0192, 0.0047);
  archSignB.position.set(0, 0.0288, 0.10885);
  archSignB.rotation.y = Math.PI;
  group.add(archSignB);

  // Ticket booth sign: Blender (0.052, -0.094 - 0.0064, 0.0108) -> Three.js (0.052, 0.0108, 0.1009)
  const boothSign = makeSignDecal('售票处', 0.0076, 0.0020);
  boothSign.position.set(0.052, 0.0108, 0.1009);
  group.add(boothSign);

  // Station sign: Blender (0, 0.114 - 0.0072, 0.0150) -> Three.js (0, 0.0150, -0.1063) facing +Z (toward plaza)
  const stationSign = makeSignDecal('圣诞车站', 0.0144, 0.0027, '#fff2d2', '#1d3257', '#d19d42');
  stationSign.position.set(0, 0.0150, -0.1063);
  group.add(stationSign);

  // Cocoa cart sign: Blender Frame(0.048, -0.066, 0, -PI/2) local (0, -0.0048, 0.0054) -> facing -X (toward avenue)
  const cocoaSign = makeSignDecal('热可可', 0.0086, 0.0020, '#fff2d8', '#6b3416', '#c98e3c');
  cocoaSign.position.set(0.048 - 0.0052, 0.0054, 0.066);
  cocoaSign.rotation.y = -Math.PI / 2;
  group.add(cocoaSign);

  park.add(group);
}

export function createAtmosphere(scene, model) {
  const motes = makeGoldenMotes(160);
  scene.add(motes.points);

  const steam = makeSteamSystem(model);
  scene.add(steam.points);

  attachParkSigns(model);

  return {
    update(t, openFactor, mix, scale) {
      motes.mat.uniforms.uTime.value = t;
      motes.mat.uniforms.uOpacity.value = openFactor;
      motes.mat.uniforms.uMix.value = mix;
      motes.mat.uniforms.uScale.value = scale;
      steam.update(t, openFactor, scale);
    },
  };
}
