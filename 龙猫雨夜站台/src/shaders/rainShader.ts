import * as THREE from 'three';
import { GlobalShaderUniforms } from '../config/sceneSpec';

/**
 * GPU 实例化雨丝着色器：支持三层视差、微倾 1.8 度、穿过路灯光锥自动染暖增亮
 */
export function createRainStreakMaterial(globals: GlobalShaderUniforms): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: globals.uTime,
      uLampPos: globals.uLampPos,
      uLampColor: globals.uLampColor,
      uLampIntensity: globals.uLampIntensity,
      uBusCabinPos: globals.uBusCabinPos,
      uBusCabinColor: globals.uBusCabinColor,
      uBusCabinIntensity: globals.uBusCabinIntensity,
      uBusHeadPos: globals.uBusHeadPos,
      uBusHeadDir: globals.uBusHeadDir,
      uBusHeadIntensity: globals.uBusHeadIntensity,
      uCoolColor: { value: new THREE.Color('#b6cdd4') },
      uRainDensity: { value: 1.0 },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aOffset;
      attribute vec4 aParams; // x: speed, y: length, z: width, w: phase

      uniform float uTime;
      uniform float uRainDensity;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vLayerFade;

      void main() {
        vUv = uv;

        float fallSpan = 5.4;
        float fallSpeed = aParams.x;
        float yCycle = mod(aOffset.y - uTime * fallSpeed + aParams.w * fallSpan, fallSpan) - 0.35;

        // 轻微雨风斜倾 (~1.8 deg)
        vec3 baseCenter = vec3(aOffset.x - yCycle * 0.032, yCycle, aOffset.z);

        // Y 轴面向相机 Billboard，保证 360° 环绕雨丝始终可见
        vec3 toCam = normalize(vec3(cameraPosition.x - baseCenter.x, 0.0, cameraPosition.z - baseCenter.z));
        vec3 rightVec = normalize(cross(vec3(0.0, 1.0, 0.0), toCam));
        vec3 upVec = normalize(vec3(-0.032, 1.0, 0.0));

        vec3 worldPos = baseCenter
          + rightVec * (position.x * aParams.z)
          + upVec * (position.y * aParams.y);

        vWorldPos = worldPos;
        // 顶部与刚触地处柔和淡入淡出
        vLayerFade = smoothstep(-0.25, 0.35, yCycle) * smoothstep(5.05, 4.15, yCycle);
        // 支持动态雨量调节，密度阈值控制隐藏部分雨丝
        if (aParams.w > uRainDensity) {
          vLayerFade = 0.0;
        }

        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uLampPos;
      uniform vec3 uLampColor;
      uniform float uLampIntensity;
      uniform vec3 uBusCabinPos;
      uniform vec3 uBusCabinColor;
      uniform float uBusCabinIntensity;
      uniform vec3 uBusHeadPos;
      uniform vec3 uBusHeadDir;
      uniform float uBusHeadIntensity;
      uniform vec3 uCoolColor;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vLayerFade;

      void main() {
        if (vLayerFade <= 0.001) discard;

        // 沿雨丝长度与宽度两端柔滑渐变
        float xProfile = 1.0 - smoothstep(0.0, 0.5, abs(vUv.x - 0.5));
        float yProfile = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.32, vUv.y);

        // 检测雨丝是否落在正上方路灯暖光锥范围内
        vec3 toDrop = vWorldPos - uLampPos;
        float dist = length(toDrop);
        vec3 coneDir = normalize(vec3(0.0, -0.99, 0.12));
        float coneAlign = smoothstep(0.38, 0.90, dot(normalize(toDrop), coneDir));
        float lampGlow = coneAlign * exp(-dist * 0.30) * uLampIntensity;

        // 雨丝同样被温暖的班车车厢与车头大灯染金增亮
        float busGlow = 0.0;
        if (uBusCabinIntensity > 0.001) {
          float bDist = length(vWorldPos - uBusCabinPos);
          busGlow += exp(-bDist * 0.32) * uBusCabinIntensity * 0.85;
        }
        if (uBusHeadIntensity > 0.001) {
          vec3 fromHead = vWorldPos - uBusHeadPos;
          float hDist = length(fromHead);
          float hCone = smoothstep(0.76, 0.96, dot(fromHead / max(hDist, 0.001), normalize(uBusHeadDir)));
          busGlow += hCone * exp(-hDist * 0.22) * uBusHeadIntensity * 0.95;
        }

        float warmMix = clamp(lampGlow * 1.45 + busGlow * 1.25, 0.0, 0.98);
        vec3 warmCol = mix(uLampColor, uBusCabinColor, clamp(busGlow / max(lampGlow + busGlow, 0.001), 0.0, 1.0));
        vec3 col = mix(uCoolColor, warmCol * 1.42, warmMix);
        float alpha = xProfile * yProfile * vLayerFade * mix(0.30, 0.72, clamp(lampGlow + busGlow, 0.0, 1.0));

        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}
