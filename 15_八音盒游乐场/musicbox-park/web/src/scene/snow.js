import * as THREE from 'three';

/**
 * Delicate snowfall drifting gently above and around the amusement park.
 * Motion is computed deterministically in the vertex shader from uTime.
 */
export function createSnow(count = 900) {
  const pos = new Float32Array(count * 3);
  const seed = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    // Deterministic seeded distribution so every render/capture matches cleanly
    const r1 = Math.abs(Math.sin(i * 12.9898 + 0.5) * 43758.5453) % 1;
    const r2 = Math.abs(Math.sin(i * 78.233 + 1.7) * 43758.5453) % 1;
    const r3 = Math.abs(Math.sin(i * 45.164 + 3.1) * 43758.5453) % 1;
    const r4 = Math.abs(Math.sin(i * 93.989 + 5.3) * 43758.5453) % 1;
    const r = Math.sqrt(r1);
    const a = r2 * Math.PI * 2;
    pos[i * 3] = Math.cos(a) * r;
    pos[i * 3 + 1] = r3;
    pos[i * 3 + 2] = Math.sin(a) * r;
    seed[i * 3] = r4;
    seed[i * 3 + 1] = r2;
    seed[i * 3 + 2] = r1;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 3));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.2, 0), 0.42);

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uScale: { value: 1000 },
      uRadius: { value: 0.145 },
      uY0: { value: 0.115 },
      uHeight: { value: 0.22 },
      uColor: { value: new THREE.Color(1.0, 0.96, 0.89) },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aSeed;
      uniform float uTime, uScale, uRadius, uY0, uHeight;
      varying float vAlpha;
      void main() {
        vec3 p = position;
        float fall = 0.009 + aSeed.x * 0.011;
        p.y = fract(p.y - uTime * fall / uHeight);
        float sway = 0.006 + 0.007 * aSeed.y;
        p.x += sin(uTime * (0.45 + aSeed.y * 0.85) + aSeed.z * 6.2832) * sway;
        p.z += cos(uTime * (0.38 + aSeed.z * 0.85) + aSeed.y * 6.2832) * sway;
        vec3 world = vec3(p.x * uRadius, uY0 + p.y * uHeight, p.z * uRadius);
        vec4 mv = viewMatrix * vec4(world, 1.0);
        gl_Position = projectionMatrix * mv;
        // Finer crystal flakes so close-up macro shots stay delicate, never blotchy
        float size = 0.00065 + 0.00105 * pow(aSeed.z, 1.4);
        gl_PointSize = clamp(size * uScale / max(0.14, -mv.z), 1.3, 6.2);
        // Gentle proximity fade if a flake passes millimeters in front of the macro lens
        float nearFade = smoothstep(0.06, 0.16, -mv.z);
        vAlpha = smoothstep(0.0, 0.12, p.y) * smoothstep(1.0, 0.72, p.y) * (0.38 + 0.56 * aSeed.x) * nearFade;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.05, d);
        a = a * a;
        gl_FragColor = vec4(uColor * 0.88, a * vAlpha * uOpacity);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 5;
  return {
    points,
    update(t, opacity, scale) {
      mat.uniforms.uTime.value = t;
      mat.uniforms.uOpacity.value = opacity;
      mat.uniforms.uScale.value = scale;
    },
  };
}
