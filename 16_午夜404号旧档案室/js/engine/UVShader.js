// 紫外线手电筒实时 3D 显影着色器模块
// 原理：依据手持 UV 聚光灯的世界坐标 / 朝向 / 光锥夹角，在片元着色器中逐像素计算
// 光照衰减，仅在紫光光圈范围内实时浮现「隐形荧光暗文」。
import * as THREE from 'three';

/** 全局共享 Uniform（所有显影贴花共用同一批对象引用，逐帧只更新一次） */
export const UV_UNIFORMS = {
  uUvPos: { value: new THREE.Vector3(0, 1.6, 0) },
  uUvDir: { value: new THREE.Vector3(0, 0, -1) },
  uUvActive: { value: 0 },
  uUvCosOuter: { value: Math.cos(0.42) },
  uUvCosInner: { value: Math.cos(0.2) },
  uUvRange: { value: 5.5 },
  uTime: { value: 0 }
};

const VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldPos;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uUvPos;
  uniform vec3 uUvDir;
  uniform float uUvActive;
  uniform float uUvCosOuter;
  uniform float uUvCosInner;
  uniform float uUvRange;
  uniform float uTime;
  uniform vec3 uGlowColor;
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vec3 toFrag = vWorldPos - uUvPos;
    float dist = length(toFrag);
    vec3 dir = toFrag / max(dist, 0.0001);

    // 光锥夹角衰减 + 距离衰减
    float cone = smoothstep(uUvCosOuter, uUvCosInner, dot(dir, normalize(uUvDir)));
    float atten = 1.0 - smoothstep(0.6, uUvRange, dist);
    float reveal = cone * atten * uUvActive;

    vec4 tex = texture2D(uMap, vUv);
    // 荧光粉受激后的轻微闪烁
    float flick = 0.9 + 0.1 * sin(uTime * 7.0 + vWorldPos.x * 3.1 + vWorldPos.y * 4.7);
    float alpha = tex.a * reveal * uOpacity * flick;
    if (alpha < 0.01) discard;

    gl_FragColor = vec4(uGlowColor * (0.5 + 0.62 * tex.rgb), alpha);
    #include <colorspace_fragment>
  }
`;

/**
 * 创建显影贴花材质
 * @param {THREE.Texture} texture  Canvas 绘制的隐藏文字 / 符号贴图（带 alpha）
 * @param {object} options  { color, opacity, side }
 */
export function createUVDecalMaterial(texture, options = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uUvPos: UV_UNIFORMS.uUvPos,
      uUvDir: UV_UNIFORMS.uUvDir,
      uUvActive: UV_UNIFORMS.uUvActive,
      uUvCosOuter: UV_UNIFORMS.uUvCosOuter,
      uUvCosInner: UV_UNIFORMS.uUvCosInner,
      uUvRange: UV_UNIFORMS.uUvRange,
      uTime: UV_UNIFORMS.uTime,
      uMap: { value: texture },
      uGlowColor: { value: new THREE.Color(options.color ?? 0x9dff6a) },
      uOpacity: { value: options.opacity ?? 1.0 }
    },
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
    side: options.side ?? THREE.FrontSide
  });
}

/** 创建显影贴花网格（平面） */
export function createUVDecal(texture, width, height, options = {}) {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    createUVDecalMaterial(texture, options)
  );
  mesh.renderOrder = 20;
  mesh.name = options.name || 'uvDecal';
  return mesh;
}
