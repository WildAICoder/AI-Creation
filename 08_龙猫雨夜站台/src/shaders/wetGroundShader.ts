import * as THREE from 'three';
import { GlobalShaderUniforms, ROAD_HALF_WIDTH, SCENE_SPEC } from '../config/sceneSpec';

/**
 * 写实雨夜乡间湿润公路 + 广域暖光地面漫射 + 物理法线扰动水波涟漪水洼着色器
 */
export function createWetGroundMaterial(globals: GlobalShaderUniforms): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: globals.uTime,
      uLampPos: globals.uLampPos,
      uLampColor: globals.uLampColor,
      uLampIntensity: globals.uLampIntensity,
      uFogColor: globals.uFogColor,
      uFogDensity: globals.uFogDensity,
      uBusCabinPos: globals.uBusCabinPos,
      uBusCabinColor: globals.uBusCabinColor,
      uBusCabinIntensity: globals.uBusCabinIntensity,
      uBusHeadPos: globals.uBusHeadPos,
      uBusHeadDir: globals.uBusHeadDir,
      uBusHeadIntensity: globals.uBusHeadIntensity,
      uBusDoorPos: globals.uBusDoorPos,
      uBusDoorGlow: globals.uBusDoorGlow,
      uClickRipples: globals.uClickRipples,

      uAsphaltDry: { value: new THREE.Color(SCENE_SPEC.colors.asphaltDry) },
      uAsphaltWet: { value: new THREE.Color(SCENE_SPEC.colors.asphaltWet) },
      uRoadLine: { value: new THREE.Color('#8e918a') },
      uMudDark: { value: new THREE.Color(SCENE_SPEC.colors.mudWetDark) },
      uMudWarm: { value: new THREE.Color('#5a4834') },
      uGrassTint: { value: new THREE.Color('#14271e') },
      uPuddleSky: { value: new THREE.Color('#2a4569') },
      uPuddleWarm: { value: new THREE.Color('#f7bc58') },
      uRoadHalfWidth: { value: ROAD_HALF_WIDTH },
      uTotoroPos: { value: new THREE.Vector2(SCENE_SPEC.anchors.totoroPos[0], SCENE_SPEC.anchors.totoroPos[2]) },
      uBusStopPos: { value: new THREE.Vector2(SCENE_SPEC.anchors.busStopPos[0], SCENE_SPEC.anchors.busStopPos[2]) },
      uChibiPos: { value: new THREE.Vector2(SCENE_SPEC.anchors.chibiTotoroPos[0], SCENE_SPEC.anchors.chibiTotoroPos[2]) },
      uLampPolePos: { value: new THREE.Vector2(SCENE_SPEC.anchors.lampPolePos[0], SCENE_SPEC.anchors.lampPolePos[2]) },
      uMossPos: { value: new THREE.Vector2(SCENE_SPEC.anchors.mossMoundPos[0], SCENE_SPEC.anchors.mossMoundPos[2]) },
      uLeftTreePos: { value: new THREE.Vector2(SCENE_SPEC.anchors.leftTreePos[0], SCENE_SPEC.anchors.leftTreePos[2]) },
      uRightTreePos: { value: new THREE.Vector2(SCENE_SPEC.anchors.rightTreePos[0], SCENE_SPEC.anchors.rightTreePos[2]) },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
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
      uniform vec4 uClickRipples[4];

      uniform vec3 uAsphaltDry;
      uniform vec3 uAsphaltWet;
      uniform vec3 uRoadLine;
      uniform vec3 uMudDark;
      uniform vec3 uMudWarm;
      uniform vec3 uGrassTint;
      uniform vec3 uPuddleSky;
      uniform vec3 uPuddleWarm;
      uniform float uRoadHalfWidth;
      uniform vec2 uTotoroPos;
      uniform vec2 uBusStopPos;
      uniform vec2 uChibiPos;
      uniform vec2 uLampPolePos;
      uniform vec2 uMossPos;
      uniform vec2 uLeftTreePos;
      uniform vec2 uRightTreePos;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float amp = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += amp * noise(p);
          p = rot * p * 2.05;
          amp *= 0.5;
        }
        return v;
      }

      float puddleEllipse(vec2 xz, vec2 center, vec2 radii, float warp) {
        vec2 d = (xz - center) / radii;
        return 1.0 - smoothstep(0.46, 1.04, length(d) + warp * 0.28);
      }

      // 物理扩散同心波包解析梯度 (dH/dx, dH/dz) 与波峰强度 z
      vec3 evalWavePacket(vec2 xz, vec2 center, float age, float maxRad, float freq, float width, float amp) {
        if (age <= 0.0 || age >= 1.0) return vec3(0.0);
        vec2 diff = xz - center;
        float r = length(diff);
        float front = age * maxRad;
        float distFromFront = r - front;
        if (abs(distFromFront) > width * 2.8) return vec3(0.0);

        float env = exp(-pow(distFromFront / width, 2.0));
        float timeFade = smoothstep(0.0, 0.06, age) * pow(1.0 - age, 1.35);
        float radDecay = 1.0 / (0.28 + r * 2.0);
        float phase = distFromFront * freq;
        // 多圈细密波列梯度（正负坡面在光照下形成真实水波亮暗边！）
        float slope = -sin(phase) * env * timeFade * radDecay * amp;
        float crest = max(cos(phase), 0.0) * env * timeFade * radDecay * amp;
        vec2 dir = diff / max(r, 0.0005);
        return vec3(dir * slope, crest);
      }

      // 计算 14 组雨滴自然交叠波包 + 4 组点击水洼交互涟漪 + 细微风吹微澜的真实法线斜率
      vec3 computeWaterSurface(vec2 xz, float t) {
        vec2 grad = vec2(0.0);
        float crestSum = 0.0;

        for (int i = 0; i < 14; i++) {
          float fi = float(i);
          float rate = 0.62 + fract(fi * 0.173) * 0.34;
          float life = fract(t * rate + fi * 0.293);
          float cycle = floor(t * rate + fi * 0.293);
          vec2 seed = vec2(fi * 19.7 + cycle * 13.1, fi * 31.3 + cycle * 9.7);

          vec2 center;
          float maxR;
          if (i < 8) {
            // 龙猫脚前与路灯下方主水洼密集细腻水波
            center = vec2(
              mix(-1.25, 1.15, hash21(seed)),
              mix(0.42, 1.82, hash21(seed + 5.3))
            );
            maxR = 0.44 + hash21(seed + 2.1) * 0.28;
          } else {
            // 路边及远端小积水自然雨点涟漪
            center = vec2(
              mix(-3.8, 3.6, hash21(seed)),
              mix(0.55, 4.1, hash21(seed + 5.3))
            );
            maxR = 0.48 + hash21(seed + 2.1) * 0.32;
          }

          vec3 wp = evalWavePacket(xz, center, life, maxR, 48.0, 0.095, 0.58);
          grad += wp.xy;
          crestSum += wp.z;
        }

        // 交互点击水洼激起的清晰大涟漪
        for (int k = 0; k < 4; k++) {
          vec4 cr = uClickRipples[k];
          if (cr.w > 0.001) {
            float age = (t - cr.z) / 1.85;
            vec3 cwp = evalWavePacket(xz, cr.xy, age, 1.45, 36.0, 0.16, 1.15 * cr.w);
            grad += cwp.xy;
            crestSum += cwp.z * 1.15;
          }
        }

        // 极细腻雨夜微风毛细水纹（打破死板镜面，赋予流动空气感）
        float capX = cos(xz.x * 24.0 + t * 2.2) * sin(xz.y * 19.0 - t * 1.6) * 0.018;
        float capZ = sin(xz.x * 21.0 - t * 1.9) * cos(xz.y * 25.0 + t * 2.0) * 0.018;
        grad += vec2(capX, capZ);

        return vec3(grad, clamp(crestSum, 0.0, 1.6));
      }

      void main() {
        vec2 xz = vWorldPos.xz;
        float n1 = fbm(xz * 1.45);
        float n2 = fbm(xz * 6.0 + 4.2);
        float grit = noise(xz * 48.0);
        float pebble = noise(xz * 96.0 + 7.3);

        // 1. 弯曲乡间湿润公路（centerZ = 3.55 + sin(x*0.08)*1.05，站台候车区留足空间）
        float roadZ = 3.55 + sin(xz.x * 0.08) * 1.05;
        float roadOffset = xz.y - roadZ;
        float absOff = abs(roadOffset);
        float edgeJitter = (n1 - 0.5) * 0.24 + (n2 - 0.5) * 0.08;
        float roadMask = 1.0 - smoothstep(uRoadHalfWidth - 0.18, uRoadHalfWidth + 0.22, absOff + edgeJitter);

        float shoulderZ = smoothstep(-1.15, -0.15, xz.y) * (1.0 - roadMask) * step(xz.y, roadZ);
        float shoulderX = smoothstep(5.5, 2.5, abs(xz.x + 0.4));
        float northShoulder = shoulderZ * shoulderX;

        // 2. 宽广温馨路灯照明池（温柔覆盖站牌底座、小白龙猫、大龙猫脚前水洼与两侧野草）
        vec3 toLamp = uLampPos - vWorldPos;
        float lampDist = length(toLamp);
        float lampSpot = 1.0 / (1.0 + 0.095 * lampDist + 0.042 * lampDist * lampDist);
        vec2 poolDelta = (xz - vec2(-0.35, 0.85)) / vec2(3.15, 2.25);
        float warmPool = exp(-dot(poolDelta, poolDelta)) * uLampIntensity;

        float dLampL = 1.0 / (1.0 + 0.35 * pow(length(xz - vec2(-14.5, 3.55 + sin(-14.5 * 0.08) * 1.05 - 1.6)), 2.0));
        float dLampR = 1.0 / (1.0 + 0.35 * pow(length(xz - vec2(15.0, 3.55 + sin(15.0 * 0.08) * 1.05 - 1.6)), 2.0));
        float distantGlow = (dLampL + dLampR) * 0.55;

        // 2b. 班车暖光车厢倒影、开门暖光地毯与车头大灯照射路面
        float busCabinPool = 0.0;
        float busDoorCarpet = 0.0;
        float busHeadBeam = 0.0;
        if (uBusCabinIntensity > 0.001) {
          vec2 dCab = (xz - uBusCabinPos.xz) / vec2(3.6, 2.35);
          busCabinPool = exp(-dot(dCab, dCab)) * uBusCabinIntensity;
          if (uBusDoorGlow > 0.001) {
            vec2 dDoor = (xz - uBusDoorPos.xz) / vec2(1.35, 1.45);
            busDoorCarpet = exp(-dot(dDoor, dDoor)) * uBusDoorGlow;
          }
        }
        if (uBusHeadIntensity > 0.001) {
          vec2 headXZ = uBusHeadPos.xz;
          vec2 hFwd = normalize(uBusHeadDir.xz);
          vec2 hRight = vec2(-hFwd.y, hFwd.x);
          vec2 rel = xz - headXZ;
          float along = dot(rel, hFwd);
          float across = dot(rel, hRight);
          if (along > -0.2 && along < 12.0) {
            float halfW = 0.85 + along * 0.24;
            float sideFade = exp(-pow(across / halfW, 2.0) * 1.4);
            float distFade = smoothstep(-0.1, 0.6, along) * exp(-along * 0.20);
            busHeadBeam = sideFade * distFade * uBusHeadIntensity;
          }
        }

        // 3. 柔和接触阴影
        float footL = exp(-dot((xz - (uTotoroPos + vec2(-0.22, 0.14))) / vec2(0.36, 0.26), (xz - (uTotoroPos + vec2(-0.22, 0.14))) / vec2(0.36, 0.26)));
        float footR = exp(-dot((xz - (uTotoroPos + vec2(0.22, 0.14))) / vec2(0.36, 0.26), (xz - (uTotoroPos + vec2(0.22, 0.14))) / vec2(0.36, 0.26)));
        float totoroContact = 1.0 - 0.72 * clamp(footL + footR, 0.0, 1.0);
        float busContact = 1.0 - 0.65 * exp(-dot((xz - uBusStopPos) / vec2(0.30, 0.24), (xz - uBusStopPos) / vec2(0.30, 0.24)));
        float chibiContact = 1.0 - 0.55 * exp(-dot((xz - uChibiPos) / vec2(0.20, 0.18), (xz - uChibiPos) / vec2(0.20, 0.18)));
        float poleContact = 1.0 - 0.65 * exp(-dot((xz - uLampPolePos) / vec2(0.26, 0.24), (xz - uLampPolePos) / vec2(0.26, 0.24)));
        float mossContact = 1.0 - 0.60 * exp(-dot((xz - uMossPos) / vec2(0.95, 0.55), (xz - uMossPos) / vec2(0.95, 0.55)));
        float treeContactL = 1.0 - 0.55 * exp(-dot((xz - uLeftTreePos) / vec2(0.95, 0.75), (xz - uLeftTreePos) / vec2(0.95, 0.75)));
        float treeContactR = 1.0 - 0.55 * exp(-dot((xz - uRightTreePos) / vec2(1.15, 0.85), (xz - uRightTreePos) / vec2(1.15, 0.85)));
        float contactShadow = totoroContact * busContact * chibiContact * poleContact * mossContact * treeContactL * treeContactR;

        // 4. 湿润乡间沥青碎石路面（柔和做旧路肩线，去掉生硬刺眼白杠，更贴合林间雨夜氛围）
        vec3 asphaltBase = mix(uAsphaltWet, uAsphaltDry, grit * 0.55 + n1 * 0.25);
        float tireRut = exp(-pow((absOff - 1.02) * 3.4, 2.0));
        asphaltBase = mix(asphaltBase, uAsphaltWet * 0.72, tireRut * 0.45);

        // 斑驳做旧乡间标线（在站台主水洼处自然淡隐，不破坏水洼与站台浑然一体感）
        float stopFade = smoothstep(1.2, 4.2, length(xz - vec2(-0.3, 0.7)));
        float edgeLineMask = smoothstep(0.052, 0.022, abs(absOff - (uRoadHalfWidth - 0.22))) * mix(0.22, 0.85, stopFade);
        float dashCycle = fract(xz.x * 0.24);
        float dashOn = smoothstep(0.02, 0.06, dashCycle) * (1.0 - smoothstep(0.46, 0.50, dashCycle));
        float centerLineMask = smoothstep(0.054, 0.024, absOff) * dashOn;
        float paintWear = smoothstep(0.32, 0.78, n2 * 0.65 + grit * 0.45);
        float roadLines = clamp(edgeLineMask * 0.55 + centerLineMask * 0.72, 0.0, 1.0) * (0.30 + 0.35 * paintWear);

        vec3 asphaltColor = mix(asphaltBase, uRoadLine, roadLines * 0.48);
        asphaltColor *= (1.0 + uLampColor * (lampSpot * 1.45 * uLampIntensity + distantGlow * 0.85) * 0.64);
        asphaltColor += uLampColor * (warmPool * 0.11);
        asphaltColor += uBusCabinColor * (busCabinPool * 0.22 + busDoorCarpet * 0.34);
        asphaltColor += vec3(1.0, 0.87, 0.60) * (busHeadBeam * 0.32);

        // 5. 候车湿润泥土与细碎雨石反光 + 林间深翠苔土
        vec3 mudColor = mix(uMudDark, uMudWarm, warmPool * 0.90 + busDoorCarpet * 0.65 + n1 * 0.16);
        mudColor *= (1.0 + uLampColor * lampSpot * 0.75 * uLampIntensity);
        mudColor += uBusCabinColor * (busDoorCarpet * 0.24 + busCabinPool * 0.12);

        vec3 forestGround = mix(uGrassTint * 0.82, uMudDark * 0.72, n1 * 0.45);
        forestGround *= (1.0 + uLampColor * lampSpot * 0.36 * uLampIntensity);
        forestGround += uBusCabinColor * (busCabinPool * 0.08 + busHeadBeam * 0.10);

        vec3 dryTerrain = mix(forestGround, mudColor, northShoulder);
        dryTerrain = mix(dryTerrain, asphaltColor, roadMask);

        // 湿润微粒砾石在路灯下呈现的细腻晶莹微闪（还原参考视频地面湿润颗粒氛围）
        float wetSparkle = smoothstep(0.76, 0.94, pebble) * smoothstep(0.45, 0.85, grit) * (warmPool * 0.85 + busCabinPool * 0.5);
        dryTerrain += uLampColor * (wetSparkle * 0.16);
        dryTerrain *= contactShadow;

        // 6. 写实水洼形状与真实物理法线水波反射
        float warp = (n1 - 0.5) * 1.55 + (n2 - 0.5) * 0.48;
        float pHero = puddleEllipse(xz, vec2(-0.10, 1.25), vec2(1.75, 0.86), warp);
        float pBus = puddleEllipse(xz, vec2(-1.80, 0.96), vec2(0.76, 0.38), warp);
        float pRoadL = puddleEllipse(xz, vec2(-2.65, 3.25), vec2(1.30, 0.52), warp);
        float pRoadR = puddleEllipse(xz, vec2(2.45, 3.05), vec2(1.25, 0.48), warp);
        float pRoadFbm = smoothstep(0.66, 0.84, n1 * 0.72 + tireRut * 0.28) * roadMask;

        float puddleRaw = clamp(max(max(pHero, pBus), max(max(pRoadL, pRoadR), pRoadFbm)), 0.0, 1.0);
        puddleRaw *= clamp(roadMask + northShoulder, 0.0, 1.0);

        // 水洼周边真实的湿泥深色浸润边缘
        float wetRim = smoothstep(0.14, 0.42, puddleRaw) * (1.0 - smoothstep(0.42, 0.62, puddleRaw));
        dryTerrain *= (1.0 - wetRim * 0.34);

        float puddleMask = smoothstep(0.32, 0.60, puddleRaw);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L_lamp = normalize(uLampPos - vWorldPos);

        vec3 color = dryTerrain;
        if (puddleMask > 0.002) {
          vec3 waterSurf = computeWaterSurface(xz, uTime);
          vec2 grad = waterSurf.xy;
          float crest = waterSurf.z;
          // 真实水波扰动法线
          vec3 Nw = normalize(vec3(grad.x * 1.45, 1.0, grad.y * 1.45));
          vec3 R = reflect(-V, Nw);

          float ndv = max(dot(Nw, V), 0.0);
          float fresnel = 0.14 + 0.86 * pow(1.0 - ndv, 3.2);

          // 倒映暮夜微亮蓝天与深林剪影
          float skyReflMask = smoothstep(-0.05, 0.55, R.y);
          vec3 waterDarkBed = dryTerrain * 0.44;
          vec3 skyReflection = mix(vec3(0.08, 0.13, 0.21), uPuddleSky * 1.05, skyReflMask);

          // 真实镜面反射正上方暖金路灯光斑（随水波法线扭曲摇曳、拉出波光粼粼光柱！）
          float reflAlign = max(dot(R, L_lamp), 0.0);
          float lampMirrorTight = pow(reflAlign, 28.0);
          float lampMirrorBroad = pow(reflAlign, 5.2);
          // 叠加真实空间位置衰减，保证高光集中于水洼中路灯的真实倒影区域
          float mirrorZone = exp(-dot((xz - vec2(0.02, 1.08)) / vec2(1.42, 0.92), (xz - vec2(0.02, 1.08)) / vec2(1.42, 0.92)));
          vec3 lampReflCol = uPuddleWarm * ((lampMirrorTight * 1.65 + lampMirrorBroad * 0.82 * mirrorZone) * uLampIntensity);

          // 真实水波波峰亮边与波谷暗边（核心：让每一圈水波都具有清晰立体质感！）
          vec3 H_lamp = normalize(L_lamp + V);
          float ringLampSpec = pow(max(dot(Nw, H_lamp), 0.0), 56.0) * (0.45 + mirrorZone * 1.35) * uLampIntensity;
          vec3 H_sky = normalize(normalize(vec3(-0.25, 0.90, 0.35)) + V);
          float ringSkySpec = pow(max(dot(Nw, H_sky), 0.0), 34.0);
          float slopeMag = clamp(length(grad) * 2.2, 0.0, 1.0);

          // 龙猫在水洼中柔和的深色剪影倒影
          float totoroReflShadow = 1.0 - 0.42 * exp(-dot((xz - vec2(0.0, 0.88)) / vec2(0.62, 0.58), (xz - vec2(0.0, 0.88)) / vec2(0.62, 0.58)));

          vec3 puddleCol = mix(waterDarkBed, skyReflection * totoroReflShadow, clamp(fresnel * 0.88 + 0.18, 0.0, 0.94));
          puddleCol += lampReflCol * mix(0.68, 1.0, totoroReflShadow);
          puddleCol += uPuddleWarm * (ringLampSpec * 1.45 + crest * mirrorZone * 0.38 * uLampIntensity);
          puddleCol += uPuddleSky * (ringSkySpec * 0.65 * (0.35 + slopeMag * 1.45) + crest * 0.24);
          puddleCol += uPuddleWarm * (distantGlow * 0.48);

          // 班车暖光在水波中的扭曲倒影
          if (uBusCabinIntensity > 0.001) {
            vec3 L_bus = normalize(uBusCabinPos - vWorldPos);
            float busRefl = pow(max(dot(R, L_bus), 0.0), 10.0) * uBusCabinIntensity;
            puddleCol += uBusCabinColor * (busRefl * 0.65 + (busCabinPool * 0.42 + busDoorCarpet * 0.58 + busHeadBeam * 0.38) * (0.78 + crest * 0.35));
          }

          color = mix(dryTerrain, puddleCol * mix(0.72, 1.0, contactShadow), puddleMask * 0.94);
        }

        // 7. 潮湿沥青掠射微高光与深靛雨雾
        vec3 H = normalize(L_lamp + V);
        float wetRoadSpec = pow(max(dot(vec3(0.0, 1.0, 0.0), H), 0.0), 22.0) * roadMask * lampSpot * (1.0 - puddleMask);
        color += uLampColor * wetRoadSpec * 0.28 * uLampIntensity;
        if (uBusCabinIntensity > 0.001) {
          vec3 Hbus = normalize(normalize(uBusCabinPos - vWorldPos) + V);
          float busSpec = pow(max(dot(vec3(0.0, 1.0, 0.0), Hbus), 0.0), 16.0) * roadMask * busCabinPool * (1.0 - puddleMask);
          color += uBusCabinColor * busSpec * 0.36;
        }

        float grain = (hash21(gl_FragCoord.xy * 0.5) - 0.5) * 0.016;
        color *= (1.0 + grain);

        float viewDist = length(cameraPosition - vWorldPos);
        float fogAmount = 1.0 - exp(-pow(viewDist * uFogDensity, 1.45));
        color = mix(color, uFogColor, clamp(fogAmount, 0.0, 0.95));

        gl_FragColor = vec4(color, 1.0);
      }
    `,
  });
}
