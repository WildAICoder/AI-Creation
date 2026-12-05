import * as THREE from 'three';
import { GlobalShaderUniforms, SCENE_SPEC } from '../config/sceneSpec';

export interface GhibliToonOptions {
  color?: string | number;
  shadowColor?: string | number;
  shadowMultiply?: [number, number, number];
  map?: THREE.Texture | null;
  alphaMap?: THREE.Texture | null;
  alphaTest?: number;
  side?: THREE.Side;
  transparent?: boolean;
  opacity?: number;
  /** 路灯暖色边缘光强度 */
  warmRimStrength?: number;
  /** 路灯暖色漫反射接收强度 */
  lampInfluence?: number;
  /** 冷天光基础漫反射强度 */
  skyStrength?: number;
  /** 湿润微高光（雨伞、金属、青苔、树皮） */
  wetSpecular?: number;
  /** 毛绒天鹅绒边缘柔光强度 */
  velvetFuzz?: number;
  /** 半透明透光效果（用于雨伞顶部透出正上方路灯暖晕） */
  translucentGlow?: number;
  /** 顶部伞影温和遮蔽 */
  umbrellaOcclude?: number;
  umbrellaOccludeRange?: [number, number];
  /** 顶点随风轻微摇曳幅度 */
  windSway?: number;
  /** 自发光 HDR 强度（仅灯泡/灯罩内壁/小白龙猫微光使用） */
  emissiveColor?: string | number;
  emissiveIntensity?: number;
  /** 细腻纸纹肌理强度 */
  grainStrength?: number;
  softFlat?: boolean;
  /** 强化立体 3D 体积光影（真实曲面明暗交界线 + 底部压暗重心 + 柔和雕塑质感，用于主角龙猫） */
  sculpt3D?: number;
  /** 细腻 3D 绒毛微法线扰动强度（让毛绒在光下呈现出真实立体纤维层次） */
  furBump?: number;
}

/**
 * 梦幻柔和 3D 渲染着色器（Half-Lambert 丝滑包裹光 + 暖金轮廓光 + 天鹅绒毛绒柔光 + 伞面透光）
 */
export function createGhibliToonMaterial(
  globals: GlobalShaderUniforms,
  opts: GhibliToonOptions = {}
): THREE.ShaderMaterial {
  const baseColor = new THREE.Color(opts.color ?? '#ffffff');
  const shadowTint = new THREE.Color(opts.shadowColor ?? '#1b283f');
  const emissive = new THREE.Color(opts.emissiveColor ?? '#000000');
  const shadowMul = opts.shadowMultiply ?? [0.46, 0.50, 0.62];

  const uniforms = {
    uTime: globals.uTime,
    uSkyLightDir: globals.uSkyLightDir,
    uLampPos: globals.uLampPos,
    uLampColor: globals.uLampColor,
    uLampIntensity: globals.uLampIntensity,
    uFogColor: globals.uFogColor,
    uFogDensity: globals.uFogDensity,
    uWindStrength: globals.uWindStrength,
    uBusCabinPos: globals.uBusCabinPos,
    uBusCabinColor: globals.uBusCabinColor,
    uBusCabinIntensity: globals.uBusCabinIntensity,
    uBusHeadPos: globals.uBusHeadPos,
    uBusHeadDir: globals.uBusHeadDir,
    uBusHeadIntensity: globals.uBusHeadIntensity,
    uBusDoorPos: globals.uBusDoorPos,
    uBusDoorGlow: globals.uBusDoorGlow,

    uBaseColor: { value: baseColor },
    uShadowTint: { value: shadowTint },
    uShadowMultiply: { value: new THREE.Vector3(...shadowMul) },
    uEmissive: { value: emissive },
    uEmissiveIntensity: { value: opts.emissiveIntensity ?? 0.0 },
    uHasMap: { value: opts.map ? 1.0 : 0.0 },
    uMap: { value: opts.map ?? null },
    uHasAlphaMap: { value: opts.alphaMap ? 1.0 : 0.0 },
    uAlphaMap: { value: opts.alphaMap ?? null },
    uAlphaTest: { value: opts.alphaTest ?? 0.0 },
    uOpacity: { value: opts.opacity ?? 1.0 },
    uWarmRimStrength: { value: opts.warmRimStrength ?? 0.35 },
    uLampInfluence: { value: opts.lampInfluence ?? 1.0 },
    uSkyStrength: { value: opts.skyStrength ?? 0.85 },
    uWetSpecular: { value: opts.wetSpecular ?? 0.06 },
    uVelvetFuzz: { value: opts.velvetFuzz ?? 0.0 },
    uTranslucentGlow: { value: opts.translucentGlow ?? 0.0 },
    uUmbrellaOcclude: { value: opts.umbrellaOcclude ?? 0.0 },
    uUmbrellaRange: {
      value: new THREE.Vector2(
        opts.umbrellaOccludeRange?.[0] ?? 1.25,
        opts.umbrellaOccludeRange?.[1] ?? 2.35
      ),
    },
    uWindSway: { value: opts.windSway ?? 0.0 },
    uGrainStrength: { value: opts.grainStrength ?? 0.015 },
    uSoftFlat: { value: opts.softFlat ? 1.0 : 0.0 },
    uSculpt3D: { value: opts.sculpt3D ?? 0.0 },
    uFurBump: { value: opts.furBump ?? 0.0 },
    uSkyColor: { value: new THREE.Color(SCENE_SPEC.colors.skyLight) },
    uAmbientColor: { value: new THREE.Color(SCENE_SPEC.colors.skyAmbient) },
  };

  return new THREE.ShaderMaterial({
    uniforms,
    side: opts.side ?? THREE.FrontSide,
    transparent: opts.transparent ?? false,
    depthWrite: !(opts.transparent ?? false) || (opts.alphaTest ?? 0) > 0,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uWindSway;
      uniform float uWindStrength;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vInstanceColor;

      void main() {
        vUv = uv;
        vec3 pos = position;
        vec3 norm = normal;

        #ifdef USE_INSTANCING_COLOR
          vInstanceColor = instanceColor;
        #else
          vInstanceColor = vec3(1.0);
        #endif

        mat4 modelMat = modelMatrix;
        #ifdef USE_INSTANCING
          modelMat = modelMatrix * instanceMatrix;
        #endif

        vec4 worldPos = modelMat * vec4(pos, 1.0);

        if (uWindSway > 0.001) {
          float swayFactor = clamp(uv.y, 0.0, 1.0);
          float phase = worldPos.x * 1.9 + worldPos.z * 1.4 + worldPos.y * 0.7;
          float wave = sin(uTime * 1.45 + phase) * 0.65 + sin(uTime * 2.7 + phase * 1.7) * 0.35;
          worldPos.x += wave * uWindSway * uWindStrength * swayFactor * swayFactor;
          worldPos.z += cos(uTime * 1.2 + phase) * 0.5 * uWindSway * uWindStrength * swayFactor * swayFactor;
        }

        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMat) * norm);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uSkyLightDir;
      uniform vec3 uLampPos;
      uniform vec3 uLampColor;
      uniform float uLampIntensity;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform vec3 uBusCabinPos;
      uniform vec3 uBusCabinColor;
      uniform float uBusCabinIntensity;
      uniform vec3 uBusHeadPos;
      uniform vec3 uBusHeadDir;
      uniform float uBusHeadIntensity;
      uniform vec3 uBusDoorPos;
      uniform float uBusDoorGlow;

      uniform vec3 uBaseColor;
      uniform vec3 uShadowTint;
      uniform vec3 uShadowMultiply;
      uniform vec3 uEmissive;
      uniform float uEmissiveIntensity;
      uniform float uHasMap;
      uniform sampler2D uMap;
      uniform float uHasAlphaMap;
      uniform sampler2D uAlphaMap;
      uniform float uAlphaTest;
      uniform float uOpacity;
      uniform float uWarmRimStrength;
      uniform float uLampInfluence;
      uniform float uSkyStrength;
      uniform float uWetSpecular;
      uniform float uVelvetFuzz;
      uniform float uTranslucentGlow;
      uniform float uUmbrellaOcclude;
      uniform vec2 uUmbrellaRange;
      uniform float uGrainStrength;
      uniform float uSoftFlat;
      uniform float uSculpt3D;
      uniform float uFurBump;
      uniform vec3 uSkyColor;
      uniform vec3 uAmbientColor;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vInstanceColor;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      // 丝滑柔和 Half-Lambert 包裹光，彻底告别粗糙生硬色块台阶
      float softWrap(float ndl) {
        float halfLambert = ndl * 0.5 + 0.5;
        return smoothstep(0.06, 0.96, halfLambert);
      }

      void main() {
        vec4 texSample = vec4(1.0);
        if (uHasMap > 0.5) {
          texSample = texture2D(uMap, vUv);
        }

        float alpha = texSample.a * uOpacity;
        if (uHasAlphaMap > 0.5) {
          alpha *= texture2D(uAlphaMap, vUv).r;
        }
        if (alpha < uAlphaTest) {
          discard;
        }

        vec3 albedo = uBaseColor * texSample.rgb * vInstanceColor;

        vec3 N = normalize(vWorldNormal);
        if (!gl_FrontFacing) {
          N = -N;
        }
        vec3 V = normalize(cameraPosition - vWorldPos);

        // 0. 极细腻天鹅绒微绒毛法线扰动（高频各向同性柔绒质感，彻底杜绝低频条纹波浪）
        if (uFurBump > 0.001) {
          vec2 fSeed = vUv * vec2(420.0, 260.0);
          float hA = hash21(floor(fSeed)) - 0.5;
          float hB = hash21(floor(fSeed + vec2(17.3, 31.7))) - 0.5;
          float hC = hash21(floor(fSeed + vec2(53.1, 11.9))) - 0.5;
          vec3 bumpVec = vec3(hA, hB * 0.45, hC);
          N = normalize(N + bumpVec * (uFurBump * 0.038));
        }

        float fineGrain = hash21(gl_FragCoord.xy * 0.55) - 0.5;
        float brushMod = 1.0 + fineGrain * uGrainStrength;

        // 1. 深靛蓝暮夜柔和天光漫反射（开启 sculpt3D 时具备真实 3D 曲面明暗交界与顶部/底部立体梯度）
        float skyNdl = dot(N, normalize(uSkyLightDir));
        float softSky = mix(softWrap(skyNdl), 0.80 + 0.20 * clamp(skyNdl, -0.3, 1.0), uSoftFlat);
        float sculptSky = pow(clamp(skyNdl * 0.52 + 0.48, 0.0, 1.0), 1.65);
        // 真实 3D 球面体量：正对视线与上方受光丰满、两侧曲面与下腹自然转入柔和深影
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float domeForm = mix(0.62, 1.06, pow(ndv, 0.58));
        float verticalWeight = mix(0.54, 1.08, smoothstep(-0.68, 0.62, N.y));
        float skyFactor = mix(softSky, clamp(sculptSky * 0.72 + 0.28 * smoothstep(-0.35, 0.85, N.y), 0.0, 1.0), uSculpt3D);

        if (uUmbrellaOcclude > 0.001) {
          float hNorm = smoothstep(uUmbrellaRange.x, uUmbrellaRange.y, vWorldPos.y);
          float topFacing = smoothstep(-0.1, 0.85, N.y);
          float occ = 1.0 - uUmbrellaOcclude * hNorm * mix(0.28, 0.58, topFacing);
          skyFactor *= occ;
        }

        vec3 coolShadow = albedo * uShadowMultiply;
        vec3 coolLit = albedo * mix(vec3(0.48, 0.58, 0.75), uSkyColor * (0.94 * uSkyStrength), 0.54);
        vec3 color = mix(coolShadow, coolLit, skyFactor);
        if (uSculpt3D > 0.001) {
          color *= mix(1.0, domeForm * verticalWeight, uSculpt3D * 0.72);
        }

        // 2. 头顶正上方暖金路灯关键光（宽幅温馨光域，覆盖龙猫、红色站牌、小白龙猫与周边灌木）
        vec3 toLamp = uLampPos - vWorldPos;
        float dist = length(toLamp);
        vec3 L = toLamp / max(dist, 0.001);

        // 略微向站牌与前景柔和扩散，让红色站牌与周围草木都被暖光温柔照亮
        vec3 lampDir = normalize(vec3(-0.14, -0.95, 0.26));
        float spotCos = dot(-L, lampDir);
        float spotCone = smoothstep(-0.22, 0.56, spotCos);
        float radialAtten = 1.0 / (1.0 + 0.072 * dist + 0.018 * dist * dist);
        float lampAtten = radialAtten * mix(0.38, 1.0, spotCone) * uLampIntensity * uLampInfluence;

        float lampNdl = dot(N, L);
        float baseLampWrap = mix(
          pow(clamp(lampNdl * 0.52 + 0.48, 0.0, 1.0), 1.25),
          smoothstep(-0.28, 0.62, lampNdl),
          uSoftFlat
        );
        // 真实 3D 方向受光：头顶、颧骨、肩背与凸起肚面上沿明朗，侧面与下腹平滑过渡至柔和阴影
        float sculptLampWrap = pow(clamp(lampNdl * 0.56 + 0.44, 0.0, 1.0), 2.0) * mix(0.68, 1.18, pow(ndv, 0.45));
        float lampWrap = mix(baseLampWrap, sculptLampWrap, uSculpt3D);

        vec3 warmDiffuse = albedo * uLampColor * lampWrap * lampAtten * mix(1.36, 1.44, uSculpt3D);
        color += warmDiffuse;

        // 2a. 3D 立体天鹅绒柔和光泽高光（沿头顶/肚面/脸颊弧面产生丝绒漫反射体积感）
        if (uSculpt3D > 0.001) {
          vec3 H_key = normalize(L + V);
          float softSheen = pow(max(dot(N, H_key), 0.0), 8.5) * lampAtten * smoothstep(-0.1, 0.65, lampNdl);
          color += mix(albedo, vec3(1.0), 0.35) * uLampColor * (softSheen * 0.24 * uSculpt3D);

          // 背光侧柔冷月光轮廓边光（增强 3D 前后空间分离度）
          float coolRim = pow(1.0 - ndv, 2.75) * smoothstep(-0.4, 0.6, N.y) * smoothstep(0.45, -0.35, dot(N, L));
          color += uSkyColor * (coolRim * 0.36 * uSculpt3D);
        }

        // 2b. 水洼柔和暖光反照（照亮龙猫圆肚底部、雨伞内侧与站牌，增强温馨包裹感）
        float puddleProx = exp(-dot(vWorldPos.xz - vec2(0.0, 0.95), vWorldPos.xz - vec2(0.0, 0.95)) * 0.16);
        float upBounce = smoothstep(0.35, -0.75, N.y) * smoothstep(3.2, 0.15, vWorldPos.y);
        color += albedo * uLampColor * (puddleProx * upBounce * 0.30 * uLampIntensity * uLampInfluence);

        // 2c. 昭和班车车厢温馨暖光（浓郁琥珀蜂蜜金光，温柔包裹车厢内饰、乘车龙猫与站台周围）
        if (uBusCabinIntensity > 0.001) {
          vec3 toCabin = uBusCabinPos - vWorldPos;
          float cDist = length(toCabin);
          vec3 Lc = toCabin / max(cDist, 0.001);
          float cAtten = (1.0 / (1.0 + 0.18 * cDist + 0.095 * cDist * cDist)) * uBusCabinIntensity * uLampInfluence;
          float cWrap = pow(clamp(dot(N, Lc) * 0.5 + 0.5, 0.0, 1.0), 1.15);
          color += albedo * uBusCabinColor * (cWrap * cAtten * 0.96);

          // 车厢近距柔和暖金氛围漫射（保证乘车龙猫与座椅被暖金包围又不过曝发白）
          float innerGlow = exp(-cDist * cDist * 0.28) * uBusCabinIntensity;
          color += albedo * uBusCabinColor * (innerGlow * 0.22);

          // 车门敞开时溢出的暖光迎宾漫射
          if (uBusDoorGlow > 0.001) {
            vec3 toDoor = uBusDoorPos - vWorldPos;
            float dDist = length(toDoor);
            vec3 Ld = toDoor / max(dDist, 0.001);
            float dAtten = (1.0 / (1.0 + 0.34 * dDist + 0.26 * dDist * dDist)) * uBusDoorGlow * uLampInfluence;
            float dWrap = clamp(dot(N, Ld) * 0.5 + 0.5, 0.0, 1.0);
            color += albedo * vec3(1.0, 0.72, 0.34) * (dWrap * dAtten * 0.58);
          }
        }

        // 2d. 班车车头双大灯照射（柔和暖光轻拂前方龙猫与树影，绝不烧白龙猫肚子）
        if (uBusHeadIntensity > 0.001) {
          vec3 fromHead = vWorldPos - uBusHeadPos;
          float hDist = length(fromHead);
          vec3 hDir = fromHead / max(hDist, 0.001);
          float hCone = smoothstep(0.72, 0.95, dot(hDir, normalize(uBusHeadDir)));
          float hAtten = (1.0 / (1.0 + 0.10 * hDist + 0.032 * hDist * hDist)) * hCone * uBusHeadIntensity * uLampInfluence;
          float hWrap = clamp(dot(N, -hDir) * 0.5 + 0.5, 0.0, 1.0);
          color += albedo * vec3(1.0, 0.78, 0.42) * (hWrap * hAtten * 0.44);
        }

        // 3. 雨伞 / 大荷叶半透明柔和透光晕（路灯穿透叶片或伞面洒下的温暖透光感）
        if (uTranslucentGlow > 0.001) {
          float transmit = pow(max(dot(-N, L), 0.0) * 0.45 + 0.55, 1.35) * lampAtten;
          float viewTransmit = pow(max(dot(-L, V), 0.0), 1.15) * 0.45 + 0.55;
          vec3 glowTint = mix(uLampColor, albedo * uLampColor * 2.1, 0.58);
          color += glowTint * transmit * viewTransmit * uTranslucentGlow * 0.54;
        }

        // 4. 温暖轮廓边缘光（弧形灯杆内缘、龙猫头肩与双耳金边）
        if (uWarmRimStrength > 0.001) {
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.3);
          float facingLamp = smoothstep(-0.35, 0.65, dot(N, L));
          float rimMask = smoothstep(0.18, 0.72, fresnel * facingLamp);
          float rimAtten = 1.0 / (1.0 + 0.06 * dist * dist);
          vec3 rimColor = mix(albedo, vec3(1.0), 0.45) * uLampColor * uWarmRimStrength * rimMask * rimAtten * uLampIntensity;
          color += rimColor;
        }

        // 5. 柔和毛绒天鹅绒光泽（让龙猫宛如真实柔软毛绒玩具/动画立体雕塑）
        if (uVelvetFuzz > 0.001) {
          float fuzz = pow(1.0 - max(dot(N, V), 0.0), 2.6);
          float topMask = smoothstep(-0.25, 0.7, N.y);
          vec3 fuzzTint = mix(uSkyColor * 0.60, uLampColor * 0.85, clamp(lampAtten * 1.15, 0.0, 1.0));
          color += albedo * fuzzTint * fuzz * uVelvetFuzz * mix(0.65, 1.25, topMask);
        }

        // 6. 湿润光泽高光
        if (uWetSpecular > 0.001) {
          vec3 H_sky = normalize(normalize(uSkyLightDir) + V);
          float specSky = pow(max(dot(N, H_sky), 0.0), 24.0) * 0.55;

          vec3 H_lamp = normalize(L + V);
          float specLamp = pow(max(dot(N, H_lamp), 0.0), 28.0) * lampAtten * 1.25;

          color += (uSkyColor * specSky + uLampColor * specLamp) * uWetSpecular;
        }

        color *= brushMod;
        // 电影级高光柔和肩部压缩：多盏暖光叠加时保留醇厚金黄色彩，绝不把龙猫肚子或白窗柱烧成惨白
        vec3 excess = max(color - vec3(0.76), vec3(0.0));
        color = min(color, vec3(0.76)) + excess / (vec3(1.0) + excess * 1.65);
        color += uEmissive * uEmissiveIntensity;

        // 7. 深靛暮夜雨雾衰减
        float viewDist = length(cameraPosition - vWorldPos);
        float heightFade = exp(-max(vWorldPos.y - 1.2, 0.0) * 0.06);
        float fogAmount = 1.0 - exp(-pow(viewDist * uFogDensity, 1.48));
        fogAmount = clamp(fogAmount * mix(0.84, 1.05, heightFade), 0.0, 0.94);
        fogAmount *= 1.0 - clamp(uEmissiveIntensity * 0.45, 0.0, 0.85);
        color = mix(color, uFogColor, fogAmount);

        gl_FragColor = vec4(color, alpha);
      }
    `,
  });
}
