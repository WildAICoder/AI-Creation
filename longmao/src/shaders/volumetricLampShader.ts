import * as THREE from 'three';
import { GlobalShaderUniforms, SCENE_SPEC } from '../config/sceneSpec';

export interface VolumetricLampOptions {
  color?: string | number;
  opacity?: number;
  intensityUniform?: { value: number };
}

/**
 * 路灯 / 车灯 / 门廊柔和体积光锥着色器（Fresnel 柔边消散 + 纵向衰减 + 雨雾波动）
 */
export function createVolumetricLampMaterial(
  globals: GlobalShaderUniforms,
  opts: VolumetricLampOptions = {}
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: globals.uTime,
      uColor: { value: new THREE.Color(opts.color ?? SCENE_SPEC.colors.lampWarm) },
      uIntensity: opts.intensityUniform ?? globals.uLampIntensity,
      uBaseOpacity: { value: opts.opacity ?? 0.27 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uBaseOpacity;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);

        // Fresnel 边缘完全消散，绝对无硬几何边界
        float edgeFade = pow(abs(dot(N, V)), 2.25);
        // vUv.y = 1 在灯罩口，vUv.y = 0 在光锥底端
        float vertFade = smoothstep(0.0, 0.85, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
        // 细微流动雨雾密度变化
        float mist = 0.88 + 0.12 * sin(vWorldPos.y * 5.0 + uTime * 2.2 + vWorldPos.x * 3.0);

        float alpha = edgeFade * vertFade * mist * uBaseOpacity * uIntensity;
        vec3 warmCol = mix(uColor, vec3(1.0, 0.95, 0.78), vUv.y * 0.45);
        gl_FragColor = vec4(warmCol * alpha, alpha);
      }
    `,
  });
}
