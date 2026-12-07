import * as THREE from 'three';

/**
 * Dreamy out-of-focus Christmas bokeh lights across the cozy room behind the table.
 * Rendered as soft photographic aperture bokeh billboards with warm amber/champagne
 * glow halos, organic catenary garlands, and a distant twinkling Christmas tree cluster.
 */
export function createFairyLights() {
  // Warm candlelight/champagne-dominant palette with subtle crimson & soft pine-gold accents
  const palette = [
    0xffca74, 0xffe2ad, 0xffb34e, 0xfff0d0,
    0xffc76e, 0xff8b62, 0xffe5b8, 0xf2b55c,
    0xffb85e, 0xfff4dd, 0x9ad8a4, 0xffa64d,
  ];

  const bulbs = [];
  const rand = (seed) => {
    const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  let s = 1;

  // 1) Organic draped window fairy-light garlands across the back of the living room
  const strands = [
    { y: 0.14, z: -2.45, sag: 0.16, n: 22, x: 3.1, c: 0 },
    { y: 0.34, z: -2.75, sag: 0.22, n: 24, x: 3.4, c: 3 },
    { y: 0.58, z: -3.05, sag: 0.24, n: 26, x: 3.8, c: 6 },
    { y: 0.84, z: -3.35, sag: 0.26, n: 26, x: 4.1, c: 1 },
    { y: 1.15, z: -3.65, sag: 0.28, n: 24, x: 4.4, c: 4 },
  ];
  strands.forEach((st, si) => {
    for (let i = 0; i < st.n; i++) {
      const u = (i + 0.25 + rand(s++) * 0.5) / st.n;
      const jitterX = (rand(s++) - 0.5) * 0.14;
      const jitterY = (rand(s++) - 0.5) * 0.08;
      const jitterZ = (rand(s++) - 0.5) * 0.35;
      bulbs.push({
        x: -st.x + u * st.x * 2 + jitterX,
        y: st.y - st.sag * 4 * u * (1 - u) + jitterY,
        z: st.z + jitterZ,
        size: 0.052 + rand(s++) * 0.085, // larger soft optical bokeh circles
        color: palette[(Math.floor(rand(s++) * palette.length) + st.c) % palette.length],
        phase: rand(s++) * Math.PI * 2,
        speed: 0.45 + rand(s++) * 0.95,
        weight: 0.48 + rand(s++) * 0.42,
      });
    }
  });

  // 2) Two cozy distant blurred Christmas tree bokeh clusters (back-left & back-right of the room)
  const trees = [
    { cx: -1.35, baseY: 0.02, h: 1.25, z: -2.85, r: 0.52, count: 44 },
    { cx: 1.48, baseY: 0.04, h: 1.15, z: -3.05, r: 0.48, count: 38 },
  ];
  for (const tr of trees) {
    for (let i = 0; i < tr.count; i++) {
      const u = Math.pow(rand(s++), 0.72); // denser near base
      const y = tr.baseY + (1 - u) * tr.h;
      const rad = (0.06 + u * tr.r) * (0.35 + 0.65 * rand(s++));
      const a = rand(s++) * Math.PI * 2;
      bulbs.push({
        x: tr.cx + Math.cos(a) * rad,
        y,
        z: tr.z + Math.sin(a) * rad * 0.45,
        size: 0.045 + rand(s++) * 0.095,
        color: palette[Math.floor(rand(s++) * palette.length)],
        phase: rand(s++) * Math.PI * 2,
        speed: 0.6 + rand(s++) * 1.1,
        weight: 0.55 + rand(s++) * 0.40,
      });
    }
  }

  // 3) Soft low warm hearth / table-edge ambient bokeh orbs wrapping the horizon
  for (let i = 0; i < 36; i++) {
    const a = -Math.PI * 0.85 + (i / 35) * Math.PI * 1.7;
    const dist = 2.6 + rand(s++) * 1.6;
    bulbs.push({
      x: Math.sin(a) * dist,
      y: -0.05 + rand(s++) * 0.95,
      z: -Math.cos(a) * dist - 0.6,
      size: 0.075 + rand(s++) * 0.11,
      color: i % 5 === 0 ? 0xff9a62 : 0xffcb78,
      phase: rand(s++) * Math.PI * 2,
      speed: 0.35 + rand(s++) * 0.7,
      weight: 0.32 + rand(s++) * 0.34,
    });
  }

  const count = bulbs.length;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const params = new Float32Array(count * 4); // size, phase, speed, weight
  const col = new THREE.Color();

  bulbs.forEach((b, i) => {
    positions[i * 3] = b.x;
    positions[i * 3 + 1] = b.y;
    positions[i * 3 + 2] = b.z;
    col.setHex(b.color);
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
    params[i * 4] = b.size;
    params[i * 4 + 1] = b.phase;
    params[i * 4 + 2] = b.speed;
    params[i * 4 + 3] = b.weight;
  });

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('aParam', new THREE.BufferAttribute(params, 4));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.5, -2.8), 6.0);

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uMix: { value: 0 },
      uScale: { value: 1000 },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aColor;
      attribute vec4 aParam;
      uniform float uTime, uMix, uScale;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec4 mv = viewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float dist = max(0.8, -mv.z);
        float breathe = 0.92 + 0.08 * sin(uTime * aParam.z * 0.7 + aParam.y);
        gl_PointSize = clamp((aParam.x * breathe * uScale) / dist, 6.0, 110.0);
        float twinkle = 0.74 + 0.26 * sin(uTime * aParam.z + aParam.y);
        vColor = aColor * (0.85 + 0.42 * uMix);
        vAlpha = aParam.w * twinkle * (0.58 + 0.32 * uMix);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        // Creamy optical lens bokeh: soft disc + slight photographic edge glow + wide aura
        float disc = smoothstep(0.46, 0.14, d);
        float ring = exp(-pow((d - 0.27) * 10.5, 2.0)) * 0.28;
        float aura = exp(-d * d * 7.5) * 0.52;
        float intensity = disc * 0.52 + ring + aura;
        gl_FragColor = vec4(vColor, intensity * vAlpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
  });

  const mesh = new THREE.Points(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -4;

  return {
    mesh,
    update(t, mix, scale = 1000) {
      mat.uniforms.uTime.value = t;
      mat.uniforms.uMix.value = mix;
      mat.uniforms.uScale.value = scale;
    },
  };
}
