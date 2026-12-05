import * as THREE from 'three';

/**
 * Procedural material enhancers applied to the Blender-authored GLB materials at load time.
 *
 * The GLB geometry is low-poly by design (80k-150k triangles for WebGL), so all fine detail is
 * synthesised per pixel in world space instead of being baked into textures:
 *
 * - `enhanceTerrainMaterial`  : per-pixel snow / rock blend driven by the real surface slope
 *                               (removes the faceted triangle "sawtooth" of the per-face split),
 *                               triplanar craggy rock + wind-rippled snow detail normals,
 *                               snow dusting on rock ledges, wet tidal band, aurora rim glow,
 *                               moonlit snow glitter.
 * - `enhanceSnowMaterial`     : world-space drift ripples + glitter for roof / boulder snow caps
 *                               (those meshes carry no UVs, so regular normal maps do nothing).
 * - `enhanceSpruceMaterial`   : rim light + snow scattering so the spruce boughs never fall to
 *                               pure black silhouettes against the night sky.
 * - `enhanceWindowMaterial`   : per-window warm hue, interior gradient, curtain shading and a
 *                               slow hearth-like flicker.
 *
 * All enhancers share `sharedUniforms`, which `main.js` updates once per frame.
 */

export const sharedUniforms = {
  uTime: { value: 0 },
  uMoonDir: { value: new THREE.Vector3(-0.46, 0.72, 0.51).normalize() },
  uAuroraColor: { value: new THREE.Color('#22f0b0') },
  uAuroraIntensity: { value: 1.1 },
  uSnowNormalMap: { value: null },
  uRockDetailMap: { value: null },
  uRockNormalMap: { value: null },
};

const NOISE_GLSL = /* glsl */ `
  float nxHash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float nxNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(nxHash(i), nxHash(i + vec2(1.0, 0.0)), f.x),
      mix(nxHash(i + vec2(0.0, 1.0)), nxHash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float nxFbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * nxNoise(p);
      p = p * 2.03 + vec2(17.1, 9.7);
      a *= 0.5;
    }
    return v;
  }
`;

const TRIPLANAR_GLSL = /* glsl */ `
  vec3 nxBlendWeights(vec3 n) {
    vec3 a = abs(n);
    a *= a;
    a *= a;
    return a / (a.x + a.y + a.z);
  }

  vec3 nxTriColor(sampler2D tex, vec3 p, vec3 n, float scale) {
    vec3 bw = nxBlendWeights(n);
    return texture2D(tex, p.zy * scale).rgb * bw.x
         + texture2D(tex, p.xz * scale).rgb * bw.y
         + texture2D(tex, p.xy * scale).rgb * bw.z;
  }

  // World-space triplanar detail normal (UDN-style swizzle) returned as an offset to add to n.
  vec3 nxTriNormal(sampler2D tex, vec3 p, vec3 n, float scale, float strength) {
    vec3 bw = nxBlendWeights(n);
    vec3 tx = texture2D(tex, p.zy * scale).xyz * 2.0 - 1.0;
    vec3 ty = texture2D(tex, p.xz * scale).xyz * 2.0 - 1.0;
    vec3 tz = texture2D(tex, p.xy * scale).xyz * 2.0 - 1.0;
    vec3 d = vec3(0.0, tx.y, tx.x) * bw.x
           + vec3(ty.x, 0.0, ty.y) * bw.y
           + vec3(tz.x, tz.y, 0.0) * bw.z;
    return d * strength;
  }
`;

const SNOW_GLINT_GLSL = /* glsl */ `
  // High-entropy decorrelated hash (zero grid Moire bands on grazing snow slopes)
  float nxGlintHash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  // Subtle view-dependent moonlit snow crystals (only on moon-facing slopes, never in shadow)
  float nxSnowGlitter(vec3 wpos, vec3 wn, vec3 moonDir, float camDist, float snowAmount) {
    float moonLit = smoothstep(0.08, 0.42, dot(wn, moonDir));
    if (moonLit <= 0.001) return 0.0;
    vec2 cell = floor(wpos.xz * 42.0 + vec2(wpos.y * 19.3, wpos.x * 7.1));
    float rnd = nxGlintHash(cell);
    vec3 v = normalize(cameraPosition - wpos);
    float glint = pow(max(dot(reflect(-v, wn), moonDir), 0.0), 8.0);
    float nearFade = smoothstep(2.5, 5.5, camDist) * (1.0 - smoothstep(10.0, 24.0, camDist));
    return step(0.9965, rnd) * glint * moonLit * snowAmount * nearFade;
  }
`;

const WORLD_VARYINGS_VERT = /* glsl */ `
  varying vec3 vWPos;
  varying vec3 vWNormal;
  varying vec3 vLPos;
  varying vec3 vLNormal;
`;

function injectWorldVaryings(shader) {
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', `#include <common>\n${WORLD_VARYINGS_VERT}`)
    .replace(
      '#include <beginnormal_vertex>',
      '#include <beginnormal_vertex>\n  vWNormal = normalize(mat3(modelMatrix) * objectNormal + vec3(0.0, 1e-5, 0.0));\n  vLNormal = normal;'
    )
    .replace(
      '#include <begin_vertex>',
      '#include <begin_vertex>\n  vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;\n  vLPos = position;'
    );
}

/* ------------------------------------------------------------------------------------------ */
/* Terrain: mountains + snowfields                                                             */
/* ------------------------------------------------------------------------------------------ */

const TERRAIN_PARS = /* glsl */ `
  uniform float uTime;
  uniform vec3 uMoonDir;
  uniform vec3 uAuroraColor;
  uniform float uAuroraIntensity;
  uniform sampler2D uSnowNormalMap;
  uniform sampler2D uRockDetailMap;
  uniform sampler2D uRockNormalMap;
  varying vec3 vWPos;
  varying vec3 vWNormal;
  ${NOISE_GLSL}
  ${TRIPLANAR_GLSL}
  ${SNOW_GLINT_GLSL}
`;

const TERRAIN_ALBEDO = /* glsl */ `
  vec3 nxN = normalize(vWNormal + vec3(0.0, 1e-5, 0.0));
  float nxCamDist = length(cameraPosition - vWPos);
  float nxSlope = nxN.y;

  // Multi-scale breakup so the snow line wanders organically instead of following triangle edges
  float nxMacro = nxFbm(vWPos.xz * 0.018 + vec2(3.7, 1.9));
  float nxMeso = nxFbm(vWPos.xz * 0.11 + vec2(11.3, 5.1));
  float nxFine = nxFbm(vWPos.xz * 0.85 + vec2(5.3, 8.1));

  // Gentle slopes hold snow, steep faces shed it
  float nxSnow = smoothstep(0.55, 0.77, nxSlope + (nxMeso - 0.47) * 0.30 + (nxMacro - 0.47) * 0.20);

  // Craggy alpine rock with softly warped strata (rich slate-indigo granite with readable crevice detail)
  float nxRockA = nxTriColor(uRockDetailMap, vWPos, nxN, 0.085).r;
  float nxRockB = mix(nxTriColor(uRockDetailMap, vWPos, nxN, 0.33).r, 0.5, smoothstep(70.0, 240.0, nxCamDist) * 0.75);
  float nxStrata = 0.5 + 0.5 * sin(vWPos.y * 0.55 + nxMacro * 16.0 + nxMeso * 7.0);
  vec3 nxRock = mix(vec3(0.042, 0.054, 0.076), vec3(0.152, 0.172, 0.210), nxRockA * 0.62 + nxRockB * 0.38);
  nxRock *= 0.88 + 0.20 * nxStrata;

  // Snow caught on rock ledges and in crevices
  float nxDust = smoothstep(0.51, 0.80, nxRockB * 0.62 + nxSlope * 0.56 + (nxMeso - 0.5) * 0.25);

  vec3 nxSnowCol = mix(vec3(0.52, 0.62, 0.78), vec3(0.72, 0.80, 0.91), nxFine * 0.55 + nxMeso * 0.45);
  vec3 nxAlbedo = mix(nxRock, nxSnowCol, nxSnow);
  nxAlbedo = mix(nxAlbedo, nxSnowCol, nxDust * (1.0 - nxSnow) * 0.76);

  // Dark wet tidal band where rock and snow meet the water
  float nxWet = 1.0 - smoothstep(-0.15, 0.55, vWPos.y);
  nxAlbedo = mix(nxAlbedo, vec3(0.036, 0.046, 0.062), nxWet * 0.86);

  diffuseColor.rgb = nxAlbedo;
`;

const TERRAIN_ROUGHNESS = /* glsl */ `
  roughnessFactor = mix(mix(0.80, 0.95, nxSnow), 0.34, nxWet);
`;

const TERRAIN_NORMAL = /* glsl */ `
  vec3 nxDetail = nxTriNormal(uSnowNormalMap, vWPos, nxN, 0.11, 0.55) * nxSnow
                + nxTriNormal(uRockNormalMap, vWPos, nxN, 0.085, 1.30) * (1.0 - nxSnow);
  // Extra fine wind ripples only close to the lens (kept out of the distance to avoid shimmer)
  float nxNear = 1.0 - smoothstep(16.0, 68.0, nxCamDist);
  nxDetail += nxTriNormal(uSnowNormalMap, vWPos, nxN, 0.78, 0.34) * nxSnow * nxNear;
  vec3 nxWN = normalize(nxN + nxDetail);
  normal = normalize((viewMatrix * vec4(nxWN, 0.0)).xyz);
`;

const TERRAIN_EMISSIVE = /* glsl */ `
  {
    vec3 nxV = normalize(vViewPosition);
    float nxFres = pow(1.0 - clamp(dot(normal, nxV), 0.0, 1.0), 2.6);
    // Subtle aurora sky-glow kissing snow rims without lifting dark night shadows
    totalEmissiveRadiance += uAuroraColor * uAuroraIntensity * nxSnow * (0.009 * clamp(nxWN.y, 0.0, 1.0) + 0.032 * nxFres);
    // Moonlit snow glitter
    float nxSpark = nxSnowGlitter(vWPos, nxWN, normalize(uMoonDir), nxCamDist, nxSnow);
    totalEmissiveRadiance += vec3(0.85, 0.93, 1.0) * nxSpark * 0.42;
  }
`;

export function enhanceTerrainMaterial(mat) {
  mat.map = null;
  mat.normalMap = null;
  mat.bumpMap = null;
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, sharedUniforms);
    injectWorldVaryings(shader);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${TERRAIN_PARS}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${TERRAIN_ALBEDO}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${TERRAIN_ROUGHNESS}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${TERRAIN_NORMAL}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${TERRAIN_EMISSIVE}`);
  };
  mat.customProgramCacheKey = () => 'nx-terrain';
  mat.needsUpdate = true;
  return mat;
}

/* ------------------------------------------------------------------------------------------ */
/* Pure snow (roof caps, porch snow, boulder caps) - no UVs on these meshes                     */
/* ------------------------------------------------------------------------------------------ */

const SNOW_PARS = /* glsl */ `
  uniform float uTime;
  uniform vec3 uMoonDir;
  uniform vec3 uAuroraColor;
  uniform float uAuroraIntensity;
  uniform sampler2D uSnowNormalMap;
  varying vec3 vWPos;
  varying vec3 vWNormal;
  ${NOISE_GLSL}
  ${TRIPLANAR_GLSL}
  ${SNOW_GLINT_GLSL}
`;

const SNOW_ALBEDO = /* glsl */ `
  vec3 nxN = normalize(vWNormal + vec3(0.0, 1e-5, 0.0));
  float nxCamDist = length(cameraPosition - vWPos);
  float nxFine = nxFbm(vWPos.xz * 1.3 + vWPos.y * 0.9);
  // Sculptural icy-blue underside bounce on roof cornices & window sill snow pillows
  vec3 nxUnderside = mix(vec3(0.76, 0.85, 1.0), vec3(1.0), smoothstep(-0.18, 0.55, nxN.y));
  diffuseColor.rgb *= vec3(0.84, 0.90, 1.0) * nxUnderside * mix(0.70, 0.86, nxFine);
`;

const SNOW_NORMAL = /* glsl */ `
  vec3 nxDetail = nxTriNormal(uSnowNormalMap, vWPos, nxN, 0.42, 0.50)
                + nxTriNormal(uSnowNormalMap, vWPos, nxN, 1.60, 0.30);
  vec3 nxWN = normalize(nxN + nxDetail);
  normal = normalize((viewMatrix * vec4(nxWN, 0.0)).xyz);
`;

const SNOW_EMISSIVE = /* glsl */ `
  {
    vec3 nxV = normalize(vViewPosition);
    float nxFres = pow(1.0 - clamp(dot(normal, nxV), 0.0, 1.0), 2.4);
    totalEmissiveRadiance += uAuroraColor * uAuroraIntensity * (0.008 * clamp(nxWN.y, 0.0, 1.0) + 0.026 * nxFres);
    float nxSpark = nxSnowGlitter(vWPos, nxWN, normalize(uMoonDir), nxCamDist, 1.0);
    totalEmissiveRadiance += vec3(0.85, 0.93, 1.0) * nxSpark * 0.38;
  }
`;

export function enhanceSnowMaterial(mat) {
  mat.normalMap = null;
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, sharedUniforms);
    injectWorldVaryings(shader);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${SNOW_PARS}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${SNOW_ALBEDO}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${SNOW_NORMAL}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${SNOW_EMISSIVE}`);
  };
  mat.customProgramCacheKey = () => 'nx-snow';
  mat.needsUpdate = true;
  return mat;
}

/* ------------------------------------------------------------------------------------------ */
/* Spruce boughs                                                                               */
/* ------------------------------------------------------------------------------------------ */

const SPRUCE_PARS = /* glsl */ `
  uniform float uTime;
  uniform vec3 uMoonDir;
  uniform vec3 uAuroraColor;
  uniform float uAuroraIntensity;
  varying vec3 vWPos;
  varying vec3 vWNormal;
  ${NOISE_GLSL}
`;

const SPRUCE_ALBEDO = /* glsl */ `
  // After the frond texture: bright texels are snow, dark texels are needles
  float nxLum = dot(diffuseColor.rgb, vec3(0.3333));
  float nxSnowAmt = smoothstep(0.16, 0.52, nxLum);
  // Per-tree tonal variety (trees are linked duplicates, so vary by world position)
  float nxTree = nxHash(floor(vWPos.xz * 0.12));
  diffuseColor.rgb *= mix(0.86, 1.12, nxTree);
`;

const SPRUCE_NEAR_FADE = /* glsl */ `
  {
    // Camera-proximity dither fade: boughs brushing the lens dissolve instead of filling the frame
    float nxCam = length(vViewPosition);
    float nxNearFade = smoothstep(1.0, 2.6, nxCam);
    float nxDither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    if (nxNearFade < nxDither) discard;
  }
`;

const SPRUCE_EMISSIVE = /* glsl */ `
  {
    vec3 nxV = normalize(vViewPosition);
    // Clamp before pow(): |N.V| can exceed 1 by an ulp, and pow(negative, 2.0) is NaN in GLSL
    float nxFres = pow(clamp(1.0 - abs(dot(normal, nxV)), 0.0, 1.0), 2.0);
    // Snow on the boughs catches soft twilight sky scatter so evergreens read richly layered, never pitch-black
    totalEmissiveRadiance += diffuseColor.rgb * vec3(0.042, 0.068, 0.104) * (0.45 + 0.55 * nxFres) * (0.35 + 0.65 * nxSnowAmt);
    // Delicate moonlit rim on the outer needle fringes
    vec3 nxToMoon = normalize((viewMatrix * vec4(normalize(uMoonDir), 0.0)).xyz);
    float nxBack = pow(max(dot(-nxV, nxToMoon), 0.0), 3.0);
    totalEmissiveRadiance += vec3(0.048, 0.095, 0.106) * (1.0 - nxSnowAmt) * (0.10 * nxFres + 0.14 * nxBack);
    // Subtle aurora rim on snow-laden bough tops
    totalEmissiveRadiance += uAuroraColor * uAuroraIntensity * nxSnowAmt * 0.022;
  }
`;

export function enhanceSpruceMaterial(mat) {
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, sharedUniforms);
    injectWorldVaryings(shader);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${SPRUCE_PARS}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${SPRUCE_ALBEDO}`)
      .replace('#include <alphatest_fragment>', `#include <alphatest_fragment>\n${SPRUCE_NEAR_FADE}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${SPRUCE_EMISSIVE}`);
  };
  mat.customProgramCacheKey = () => 'nx-spruce';
  mat.needsUpdate = true;
  return mat;
}

/* ------------------------------------------------------------------------------------------ */
/* Bark: frosted trunks and bare winter branches                                                */
/* ------------------------------------------------------------------------------------------ */

const BARK_PARS = /* glsl */ `
  varying vec3 vWPos;
  varying vec3 vWNormal;
  ${NOISE_GLSL}
`;

const BARK_ALBEDO = /* glsl */ `
  vec3 nxN = normalize(vWNormal + vec3(0.0, 1e-5, 0.0));
  // Rime frost and wind-blown snow cling to the upward / windward side of the bark
  float nxGrain = nxFbm(vec2(vWPos.x + vWPos.z, vWPos.y * 3.0) * 2.6);
  float nxFrost = smoothstep(0.34, 0.70, nxGrain + nxN.y * 0.55 + 0.10 * nxN.x);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.60, 0.69, 0.82), nxFrost * 0.64);
`;

const BARK_EMISSIVE = /* glsl */ `
  // Soft twilight sky scatter on frosted bark & bridge timber so silhouettes keep wood depth
  totalEmissiveRadiance += diffuseColor.rgb * vec3(0.032, 0.048, 0.074);
`;

export function enhanceBarkMaterial(mat) {
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, sharedUniforms);
    injectWorldVaryings(shader);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${BARK_PARS}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${BARK_ALBEDO}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${BARK_EMISSIVE}`);
  };
  mat.customProgramCacheKey = () => 'nx-bark';
  mat.needsUpdate = true;
  return mat;
}

/* ------------------------------------------------------------------------------------------ */
/* Cabin timber siding: weathered Nordic wood variation, snow-line dampness & under-eave AO   */
/* ------------------------------------------------------------------------------------------ */

const CABIN_WOOD_PARS = /* glsl */ `
  varying vec3 vWPos;
  varying vec3 vWNormal;
  varying vec3 vLPos;
  ${NOISE_GLSL}
`;

const CABIN_WOOD_ALBEDO = /* glsl */ `
  {
    // Subtle multi-scale coastal weathering so painted timber feels aged by sea salt & winter wind
    float nxW = nxFbm(vWPos.xz * 0.35 + vec2(vWPos.y * 0.55, 2.3));
    float nxMicro = nxFbm(vec2(vWPos.x + vWPos.z, vWPos.y * 2.2) * 1.8);
    // Grounded dampness darkening right along the cabin snow/water base & soft contact shadow under eaves
    float nxBaseDamp = mix(0.74, 1.0, smoothstep(-0.1, 0.58, vLPos.y));
    float nxEaveAO = 1.0 - 0.16 * exp(-pow((vLPos.y - 2.75) * 1.8, 2.0));
    // Subtle hoarfrost dust clinging to upward-facing sills & horizontal timber beams
    float nxNup = smoothstep(0.55, 0.92, normalize(vWNormal + vec3(0.0, 1e-5, 0.0)).y);
    diffuseColor.rgb *= mix(0.84, 1.12, nxW * 0.65 + nxMicro * 0.35) * nxBaseDamp * nxEaveAO;
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.68, 0.78, 0.92), nxNup * 0.28 * nxMicro);
  }
`;

export function enhanceCabinWoodMaterial(mat) {
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, sharedUniforms);
    injectWorldVaryings(shader);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${CABIN_WOOD_PARS}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${CABIN_WOOD_ALBEDO}`);
  };
  mat.customProgramCacheKey = () => 'nx-cabin-wood';
  mat.needsUpdate = true;
  return mat;
}

/* ------------------------------------------------------------------------------------------ */
/* Cabin windows: realistic interior room depth, parted curtains, hearth glow & glass Fresnel */
/* ------------------------------------------------------------------------------------------ */

const WINDOW_PARS = /* glsl */ `
  uniform float uTime;
  varying vec3 vWPos;
  varying vec3 vLPos;
  varying vec3 vLNormal;
  ${NOISE_GLSL}
`;

const WINDOW_EMISSIVE = /* glsl */ `
  {
    // Derive wall-aligned local pane coordinates (windows have no UVs)
    vec3 nxLN = normalize(vLNormal + vec3(0.0, 1e-5, 0.0));
    vec3 nxCross = cross(vec3(0.0, 1.0, 0.0), nxLN);
    vec3 nxT = nxCross / max(length(nxCross), 1e-4);
    float nxU = dot(vLPos, nxT);
    float nxV = vLPos.y;

    float nxWin = nxHash(floor(vec2(nxU * 0.72, nxV * 0.55)) + floor(vWPos.xz * 0.25));
    float nxLocalU = fract(nxU * 0.72);
    float nxFloor = fract(nxV * 0.55);

    // Subtle parted interior linen curtains framing left/right sides + dark upper ceiling falloff
    float nxEdge = abs(nxLocalU - 0.5) * 2.0;
    float nxCurtainShade = 1.0 - 0.32 * smoothstep(0.58, 0.98, nxEdge) * (0.65 + 0.35 * sin(nxLocalU * 26.0 + nxWin * 6.2831));
    float nxCeilingShade = mix(1.18, 0.62, smoothstep(0.18, 0.92, nxFloor));

    // Interior tabletop lamp / hearth warm pool inside each room
    vec2 nxLampPos = vec2(0.32 + 0.36 * fract(nxWin * 7.13), 0.28 + 0.16 * fract(nxWin * 3.71));
    float nxLampDist = length(vec2(nxLocalU, nxFloor) - nxLampPos);
    float nxLampPool = exp(-nxLampDist * nxLampDist * 5.2) * 0.52;

    // Natural per-window occupancy variety (warm amber hearth -> soft honey lamp -> occasional dimmer attic room)
    float nxRoomBright = mix(0.68, 1.12, smoothstep(0.08, 0.92, fract(nxWin * 13.37)));
    vec3 nxTint = mix(vec3(1.0, 0.58, 0.22), vec3(1.0, 0.85, 0.52), fract(nxWin * 5.19));
    float nxFlicker = 0.96 + 0.04 * sin(uTime * (1.6 + nxWin * 2.4) + nxWin * 41.0);

    totalEmissiveRadiance *= nxTint * nxRoomBright * (nxCeilingShade + nxLampPool) * nxCurtainShade * nxFlicker;

    // Crisp cold night-sky Fresnel reflection grazing across the exterior winter window glass
    vec3 nxView = normalize(vViewPosition);
    float nxGlassFres = pow(clamp(1.0 - abs(dot(normal, nxView)), 0.0, 1.0), 3.2);
    totalEmissiveRadiance += vec3(0.09, 0.18, 0.32) * nxGlassFres;
  }
`;

export function enhanceWindowMaterial(mat) {
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, sharedUniforms);
    injectWorldVaryings(shader);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${WINDOW_PARS}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${WINDOW_EMISSIVE}`);
  };
  mat.customProgramCacheKey = () => 'nx-window';
  mat.needsUpdate = true;
  return mat;
}
