import * as THREE from 'three';
import { GlobalShaderUniforms } from '../config/sceneSpec';

function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * 森林温柔暖金萤火虫与路灯光锥浮尘微粒系统（单 DrawCall，营造治愈梦幻吉卜力氛围）
 */
export class FireflySystem {
  public readonly points: THREE.Points;
  private material: THREE.ShaderMaterial;

  constructor(globals: GlobalShaderUniforms, pixelRatio: number) {
    const rand = seededRandom(202607);
    const count = 64;

    const positions = new Float32Array(count * 3);
    const params = new Float32Array(count * 4); // x: size, y: phase, z: speed, w: isLampMote (0=firefly, 1=lampMote)

    for (let i = 0; i < count; i++) {
      let x = 0;
      let y = 0;
      let z = 0;
      let size = 18;
      let isLampMote = 0;

      if (i < 16) {
        // 围绕右侧青苔小花丘与右侧灌木的温暖萤火虫
        x = 1.6 + rand() * 3.0;
        y = 0.28 + rand() * 1.65;
        z = -1.2 + rand() * 2.2;
        size = 18 + rand() * 14;
      } else if (i < 30) {
        // 围绕左侧红色站牌、小白龙猫与灌木的温暖萤火虫
        x = -4.2 + rand() * 3.0;
        y = 0.30 + rand() * 1.95;
        z = -1.5 + rand() * 2.4;
        size = 17 + rand() * 13;
      } else if (i < 48) {
        // 路灯光锥内轻盈漂浮的金色暖光微尘（随路灯开关明暗联动）
        const ang = rand() * Math.PI * 2;
        const rad = Math.sqrt(rand()) * 1.55;
        x = 0.05 + Math.cos(ang) * rad;
        y = 0.55 + rand() * 2.25;
        z = 0.25 + Math.sin(ang) * rad * 0.85;
        size = 13 + rand() * 10;
        isLampMote = 1;
      } else {
        // 林间中远景悠然飞舞的琥珀色萤火虫，增强画面纵深温馨感
        x = (rand() - 0.5) * 16.0;
        y = 0.45 + rand() * 2.8;
        z = -4.5 + rand() * 8.5;
        if (Math.abs(x) < 2.2 && z > 1.2) z -= 3.2;
        size = 16 + rand() * 14;
      }

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      params[i * 4] = size;
      params[i * 4 + 1] = rand() * Math.PI * 2;
      params[i * 4 + 2] = 0.55 + rand() * 0.85;
      params[i * 4 + 3] = isLampMote;
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('aParams', new THREE.BufferAttribute(params, 4));

    this.material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: globals.uTime,
        uLampIntensity: globals.uLampIntensity,
        uPixelRatio: { value: pixelRatio },
      },
      vertexShader: /* glsl */ `
        attribute vec4 aParams;
        uniform float uTime;
        uniform float uLampIntensity;
        uniform float uPixelRatio;

        varying float vAlpha;
        varying float vWarmShift;

        void main() {
          float size = aParams.x;
          float phase = aParams.y;
          float speed = aParams.z;
          float isLampMote = aParams.w;

          vec3 pos = position;
          float t = uTime * speed + phase;

          if (isLampMote > 0.5) {
            pos.x += sin(t * 0.9 + phase) * 0.14;
            pos.y += sin(t * 0.65 + phase * 1.3) * 0.16;
            pos.z += cos(t * 0.8 + phase) * 0.12;
          } else {
            pos.x += sin(t * 0.72) * 0.34 + cos(t * 0.31 + phase) * 0.16;
            pos.y += sin(t * 0.95 + phase * 0.7) * 0.24;
            pos.z += cos(t * 0.64 + phase * 1.1) * 0.28;
          }

          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPos;

          float pulse = 0.45 + 0.55 * pow(0.5 + 0.5 * sin(uTime * (1.2 + speed * 0.9) + phase * 2.3), 1.7);
          float lampFactor = isLampMote > 0.5
            ? uLampIntensity * 0.62
            : mix(1.22, 0.88, clamp(uLampIntensity, 0.0, 1.0));

          vAlpha = pulse * lampFactor;
          vWarmShift = fract(phase * 1.73);

          float dist = max(-mvPos.z, 1.2);
          gl_PointSize = clamp((size * uPixelRatio * 4.4) / dist, 3.0, 34.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vAlpha;
        varying float vWarmShift;

        void main() {
          vec2 p = gl_PointCoord - vec2(0.5);
          float d = length(p);
          if (d > 0.5) discard;

          float core = exp(-d * d * 24.0);
          float halo = exp(-d * d * 6.8) * 0.62;
          float glow = (core + halo) * vAlpha * 0.88;

          vec3 amber = vec3(1.0, 0.72, 0.26);
          vec3 honey = vec3(1.0, 0.88, 0.52);
          vec3 col = mix(amber, honey, vWarmShift * 0.55 + core * 0.48);

          gl_FragColor = vec4(col * glow * 1.25, clamp(glow, 0.0, 1.0));
        }
      `,
    });

    this.points = new THREE.Points(geom, this.material);
    this.points.name = 'CozyForestFireflies';
    this.points.frustumCulled = false;
  }

  public setPixelRatio(pr: number) {
    this.material.uniforms.uPixelRatio.value = pr;
  }
}
