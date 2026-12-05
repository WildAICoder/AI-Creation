import * as THREE from 'three';
import { GlobalShaderUniforms, SCENE_SPEC } from '../config/sceneSpec';

export interface InkOutlineOptions {
  thickness?: number;
  color?: string | number;
  opacity?: number;
}

/**
 * 按空间顶点位置平均法线，消除 Lathe 接缝或分面锐边造成的描边裂纹
 */
export function computeSmoothOutlineGeometry(source: THREE.BufferGeometry): THREE.BufferGeometry {
  const geom = source.clone();
  const posAttr = geom.getAttribute('position');
  const normAttr = geom.getAttribute('normal');
  if (!posAttr || !normAttr) {
    geom.computeVertexNormals();
  }

  const pos = geom.getAttribute('position');
  const norm = geom.getAttribute('normal');
  const accum = new Map<string, THREE.Vector3>();

  for (let i = 0; i < pos.count; i++) {
    const key = `${Math.round(pos.getX(i) * 2000)}_${Math.round(pos.getY(i) * 2000)}_${Math.round(pos.getZ(i) * 2000)}`;
    let v = accum.get(key);
    if (!v) {
      v = new THREE.Vector3();
      accum.set(key, v);
    }
    v.x += norm.getX(i);
    v.y += norm.getY(i);
    v.z += norm.getZ(i);
  }

  const smoothNormals = new Float32Array(pos.count * 3);
  const temp = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    const key = `${Math.round(pos.getX(i) * 2000)}_${Math.round(pos.getY(i) * 2000)}_${Math.round(pos.getZ(i) * 2000)}`;
    const avg = accum.get(key);
    if (avg && avg.lengthSq() > 1e-8) {
      temp.copy(avg).normalize();
    } else {
      temp.set(norm.getX(i), norm.getY(i), norm.getZ(i)).normalize();
    }
    smoothNormals[i * 3] = temp.x;
    smoothNormals[i * 3 + 1] = temp.y;
    smoothNormals[i * 3 + 2] = temp.z;
  }

  geom.setAttribute('aSmoothNormal', new THREE.BufferAttribute(smoothNormals, 3));
  return geom;
}

export function addInkOutline(
  mesh: THREE.Mesh,
  globals: GlobalShaderUniforms,
  opts: InkOutlineOptions = {}
): THREE.Mesh {
  const outlineGeom = computeSmoothOutlineGeometry(mesh.geometry);
  const outlineMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    transparent: (opts.opacity ?? 1.0) < 0.999,
    uniforms: {
      uThickness: { value: opts.thickness ?? 0.0055 },
      uColor: { value: new THREE.Color(opts.color ?? SCENE_SPEC.colors.inkOutline) },
      uOpacity: { value: opts.opacity ?? 1.0 },
      uFogColor: globals.uFogColor,
      uFogDensity: globals.uFogDensity,
    },
    vertexShader: /* glsl */ `
      attribute vec3 aSmoothNormal;
      uniform float uThickness;
      varying float vViewDist;

      void main() {
        vec4 worldBase = modelMatrix * vec4(position, 1.0);
        float dist = distance(cameraPosition, worldBase.xyz);
        vViewDist = dist;

        // 视距自适应线宽：近特写不过粗，远景维持清晰轮廓
        float distScale = clamp(dist * 0.165, 0.55, 1.35);
        vec3 extruded = position + normalize(aSmoothNormal) * (uThickness * distScale);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(extruded, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      varying float vViewDist;

      void main() {
        float fogAmount = 1.0 - exp(-pow(vViewDist * uFogDensity, 1.55));
        fogAmount = clamp(fogAmount * 0.92, 0.0, 0.94);
        vec3 col = mix(uColor, uFogColor, fogAmount);
        gl_FragColor = vec4(col, uOpacity);
      }
    `,
  });

  const outlineMesh = new THREE.Mesh(outlineGeom, outlineMat);
  outlineMesh.name = `${mesh.name || 'mesh'}_outline`;
  outlineMesh.castShadow = false;
  outlineMesh.receiveShadow = false;
  outlineMesh.raycast = () => {};
  mesh.add(outlineMesh);
  return outlineMesh;
}
