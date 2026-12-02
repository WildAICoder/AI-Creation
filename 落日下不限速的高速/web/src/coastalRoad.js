import * as THREE from "three";
import { getRoadFrame, roadToWorld } from "./roadPath.js";

/**
 * Dynamic continuous curved & undulating coastal highway chunk builder.
 * Generates 100% seamless 60m highway tiles deformed along `roadPath.js`:
 *  - Left side: oncoming carriageway + concrete median + lush coastal mountain slope + pine trees
 *  - Right side: white W-beam guardrail + concrete coastal parapet + rocky seawall cliff dropping straight into the ocean!
 */

/** Exact piecewise-linear left mountain elevation above road grade Y_c(s), shared by terrain mesh & pine trees. */
const LEFT_HILL_STATIONS = [
  [-155, 22.0],
  [-115, 18.5],
  [-78, 12.8],
  [-48, 6.2],
  [-28, 1.4],
  [-19, -0.05],
];

export function getLeftHillOffset(s, latX) {
  let bH = -0.05;
  if (latX <= LEFT_HILL_STATIONS[0][0]) {
    bH = LEFT_HILL_STATIONS[0][1];
  } else if (latX >= LEFT_HILL_STATIONS[LEFT_HILL_STATIONS.length - 1][0]) {
    bH = LEFT_HILL_STATIONS[LEFT_HILL_STATIONS.length - 1][1];
  } else {
    for (let i = 0; i < LEFT_HILL_STATIONS.length - 1; i++) {
      const [x0, y0] = LEFT_HILL_STATIONS[i];
      const [x1, y1] = LEFT_HILL_STATIONS[i + 1];
      if (latX >= x0 && latX <= x1) {
        const t = (latX - x0) / (x1 - x0);
        bH = y0 * (1.0 - t) + y1 * t;
        break;
      }
    }
  }
  if (latX > -22) return bH;
  const fade = Math.min(1.0, (-latX - 22.0) / 14.0);
  return bH + fade * (1.25 * Math.sin(s * 0.018 + latX * 0.045) + 0.65 * Math.cos(s * 0.031 - latX * 0.03));
}

function _makeCoastalRockTexture() {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#6d6a63";
  ctx.fillRect(0, 0, size, size);

  let seed = 7331;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Layered weathered coastal rock / concrete riprap boulders
  for (let i = 0; i < 900; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const rx = 6 + rand() * 24;
    const ry = 5 + rand() * 18;
    const v = 74 + Math.floor(rand() * 68);
    const warm = Math.floor(rand() * 12);
    ctx.fillStyle = `rgb(${v + warm}, ${v + Math.floor(warm * 0.7)}, ${v - 4})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(34, 32, 28, ${0.18 + rand() * 0.25})`;
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  // Subtle darker damp coastal waterline shading near bottom edge of UV (v -> 1)
  const g = ctx.createLinearGradient(0, 0, size, 0);
  g.addColorStop(0.0, "rgba(185, 182, 174, 0.28)");
  g.addColorStop(0.35, "rgba(110, 108, 102, 0.05)");
  g.addColorStop(0.72, "rgba(42, 48, 52, 0.32)");
  g.addColorStop(1.0, "rgba(28, 42, 48, 0.55)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Helper to create a curved ribbon mesh with `nSegs` longitudinal segments and `profileCount` cross-section points.
 * `evalSection(s, outPoints)` fills array of `[latX, hY, u, v]` or world-direct `[latX, worldYDirect, useWorldY, u, v]`.
 */
function _createRibbonGeo(nSegs, profileLen, closedLoop = false) {
  const cols = closedLoop ? profileLen + 1 : profileLen;
  const vertCount = (nSegs + 1) * cols;
  const positions = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const indices = [];

  for (let i = 0; i < nSegs; i++) {
    for (let j = 0; j < cols - 1; j++) {
      const a = i * cols + j;
      const b = a + 1;
      const c = (i + 1) * cols + j;
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

function _fillRibbon(geo, sStart, chunkLen, nSegs, profilePoints, uvScaleS = 1 / 20, useWorldYMask = null) {
  const posAttr = geo.attributes.position;
  const uvAttr = geo.attributes.uv;
  const posArr = posAttr.array;
  const uvArr = uvAttr.array;
  const cols = profilePoints.length;

  let pIdx = 0;
  let uIdx = 0;
  for (let i = 0; i <= nSegs; i++) {
    const localS = (i / nSegs) * chunkLen;
    const s = sStart + localS;
    const f = getRoadFrame(s);

    for (let j = 0; j < cols; j++) {
      const pt = profilePoints[j];
      const latX = pt[0];
      const valY = typeof pt[1] === "function" ? pt[1](s, f.cy, latX) : pt[1];
      const isWorldY = useWorldYMask ? useWorldYMask[j] : false;

      posArr[pIdx++] = f.cx + f.rx * latX;
      posArr[pIdx++] = isWorldY ? valY : f.cy + valY;
      posArr[pIdx++] = f.cz + f.rz * latX;

      uvArr[uIdx++] = pt[2];
      uvArr[uIdx++] = s * uvScaleS;
    }
  }
  posAttr.needsUpdate = true;
  uvAttr.needsUpdate = true;
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
}

export class CoastalRoadMaterials {
  constructor(roadChunkTemplate, maxAnisotropy = 8) {
    let asphaltSrc = null;
    let grassSrc = null;
    if (roadChunkTemplate) {
      roadChunkTemplate.traverse((o) => {
        if (!o.isMesh || !o.material) return;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) {
          if (m.name === "HighwayAsphalt" && !asphaltSrc) asphaltSrc = m;
          if (m.name === "HillGrass" && !grassSrc) grassSrc = m;
        }
      });
    }

    // Reuse crisp Blender-generated asphalt albedo & normal textures!
    this.asphalt = new THREE.MeshStandardMaterial({
      name: "HighwayAsphalt",
      color: new THREE.Color("#b4b8bf"),
      map: asphaltSrc?.map || null,
      normalMap: asphaltSrc?.normalMap || null,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughness: 0.86,
      metalness: 0.0,
      envMapIntensity: 0.22,
    });
    for (const k of ["map", "normalMap"]) {
      if (this.asphalt[k]) {
        this.asphalt[k].wrapS = THREE.RepeatWrapping;
        this.asphalt[k].wrapT = THREE.RepeatWrapping;
        this.asphalt[k].anisotropy = maxAnisotropy;
        this.asphalt[k].needsUpdate = true;
      }
    }

    this.hillGrass = new THREE.MeshStandardMaterial({
      name: "HillGrass",
      color: new THREE.Color("#ffffff"),
      map: grassSrc?.map || null,
      roughness: 0.94,
      metalness: 0.0,
      envMapIntensity: 0.30,
    });
    if (this.hillGrass.map) {
      this.hillGrass.map.wrapS = THREE.RepeatWrapping;
      this.hillGrass.map.wrapT = THREE.RepeatWrapping;
      this.hillGrass.map.anisotropy = maxAnisotropy;
      this.hillGrass.map.needsUpdate = true;
    }

    const rockTex = _makeCoastalRockTexture();
    rockTex.anisotropy = maxAnisotropy;
    this.coastalSeawall = new THREE.MeshStandardMaterial({
      name: "CoastalSeawall",
      map: rockTex,
      roughness: 0.88,
      metalness: 0.04,
      envMapIntensity: 0.35,
    });

    this.concreteDark = new THREE.MeshStandardMaterial({
      name: "ConcreteDark",
      color: new THREE.Color("#4f5256"),
      roughness: 0.90,
      metalness: 0.0,
      envMapIntensity: 0.38,
    });

    this.guardrailWhite = new THREE.MeshStandardMaterial({
      name: "GuardrailWhite",
      color: new THREE.Color("#dcdfe3"),
      roughness: 0.36,
      metalness: 0.25,
      envMapIntensity: 0.42,
    });

    this.laneWhite = new THREE.MeshStandardMaterial({
      name: "LaneWhite",
      color: new THREE.Color("#e8ecf0"),
      emissive: new THREE.Color("#e8ecf0"),
      emissiveIntensity: 0.0,
      roughness: 0.46,
    });

    this.laneYellow = new THREE.MeshStandardMaterial({
      name: "LaneYellow",
      color: new THREE.Color("#dda428"),
      emissive: new THREE.Color("#dda428"),
      emissiveIntensity: 0.0,
      roughness: 0.48,
    });

    this.antiGlare = new THREE.MeshStandardMaterial({
      name: "AntiGlareGreen",
      color: new THREE.Color("#144c28"),
      roughness: 0.56,
    });

    this.roadStud = new THREE.MeshStandardMaterial({
      name: "RoadStud",
      color: new THREE.Color("#f2f6ff"),
      emissive: new THREE.Color("#e8f2ff"),
      emissiveIntensity: 0.65,
      roughness: 0.16,
    });

    this.delineator = new THREE.MeshStandardMaterial({
      name: "GuardrailAmber",
      color: new THREE.Color("#f58c16"),
      emissive: new THREE.Color("#ff8414"),
      emissiveIntensity: 0.85,
      roughness: 0.22,
    });
  }
}

const _tmpMat4 = new THREE.Matrix4();
const _tmpPos = new THREE.Vector3();
const _tmpQuat = new THREE.Quaternion();
const _tmpScale = new THREE.Vector3(1, 1, 1);
const _tmpEuler = new THREE.Euler(0, 0, 0, "YXZ");

/**
 * Single reusable 60m curved coastal highway chunk.
 * Calling `rebuild(chunkIdx)` smoothly updates all geometries & instanced props along `roadPath.js`!
 */
export class CurvedCoastalChunk {
  constructor(mats, chunkLen = 60, nSegs = 12) {
    this.mats = mats;
    this.chunkLen = chunkLen;
    this.nSegs = nSegs;
    this.chunkIdx = null;
    this.group = new THREE.Group();

    // 1. Main 3-lane carriageway + right shoulder
    this.mainRoadGeo = _createRibbonGeo(nSegs, 2);
    const mainRoad = new THREE.Mesh(this.mainRoadGeo, mats.asphalt);
    mainRoad.receiveShadow = true;
    this.group.add(mainRoad);

    // 2. Oncoming 3-lane carriageway (left of median)
    this.oppRoadGeo = _createRibbonGeo(nSegs, 2);
    const oppRoad = new THREE.Mesh(this.oppRoadGeo, mats.asphalt);
    oppRoad.receiveShadow = true;
    this.group.add(oppRoad);

    // 3. Solid edge lines (left yellow, opp yellow, right white)
    this.leftYellowGeo = _createRibbonGeo(nSegs, 2);
    this.oppYellowGeo = _createRibbonGeo(nSegs, 2);
    this.rightWhiteGeo = _createRibbonGeo(nSegs, 2);
    for (const [geo, mat] of [
      [this.leftYellowGeo, mats.laneYellow],
      [this.oppYellowGeo, mats.laneYellow],
      [this.rightWhiteGeo, mats.laneWhite],
    ]) {
      const m = new THREE.Mesh(geo, mat);
      m.receiveShadow = true;
      this.group.add(m);
    }

    // 4. Concrete Jersey median barrier (6-point profile wrapped)
    this.medianGeo = _createRibbonGeo(nSegs, 6);
    const median = new THREE.Mesh(this.medianGeo, mats.concreteDark);
    median.castShadow = true;
    median.receiveShadow = true;
    this.group.add(median);

    // 5. Median top steel rail + Right coastal W-beam guardrail
    this.medRailGeo = _createRibbonGeo(nSegs, 4);
    const medRail = new THREE.Mesh(this.medRailGeo, mats.guardrailWhite);
    this.group.add(medRail);

    this.guardrailGeo = _createRibbonGeo(nSegs, 6);
    const guardrail = new THREE.Mesh(this.guardrailGeo, mats.guardrailWhite);
    guardrail.castShadow = true;
    guardrail.receiveShadow = true;
    this.group.add(guardrail);

    // 6. Left Coastal Mountain Slope (rises gracefully on left of oncoming highway)
    this.leftHillGeo = _createRibbonGeo(nSegs, 6);
    const leftHill = new THREE.Mesh(this.leftHillGeo, mats.hillGrass);
    leftHill.receiveShadow = true;
    this.group.add(leftHill);

    // 7. RIGHT COASTAL SEAWALL & ROCKY EMBANKMENT dropping cleanly into the ocean!
    this.seawallGeo = _createRibbonGeo(nSegs, 7);
    const seawall = new THREE.Mesh(this.seawallGeo, mats.coastalSeawall);
    seawall.receiveShadow = true;
    this.group.add(seawall);

    // 8. Instanced Props per 60m chunk (zero draw-call overhead, follow exact curve & slope!)
    // 16 dashed white lane markings (4 dashes x 4 lane dividers)
    this.dashInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.15, 0.012, 6.0), mats.laneWhite, 16);
    this.dashInst.receiveShadow = true;
    this.group.add(this.dashInst);

    // 20 green anti-glare blades along median (every 3m)
    this.finInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.72, 0.22), mats.antiGlare, 20);
    this.finInst.castShadow = true;
    this.group.add(this.finInst);

    // 15 steel guardrail posts along right ocean edge (every 4m)
    this.postInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.10, 0.82, 0.12), mats.guardrailWhite, 15);
    this.postInst.castShadow = true;
    this.group.add(this.postInst);

    // 5 amber delineator reflectors on guardrail (every 12m)
    this.reflInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.04, 0.075, 0.11), mats.delineator, 5);
    this.group.add(this.reflInst);

    // 8 cat's-eye road studs (every 15m x 2 dividers)
    this.studInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.11, 0.020, 0.11), mats.roadStud, 8);
    this.group.add(this.studInst);

    // Prevent stale frustum culling when curved chunk vertex buffers recycle
    this.group.traverse((o) => {
      if (o.isMesh) o.frustumCulled = false;
    });
  }

  rebuild(chunkIdx) {
    if (this.chunkIdx === chunkIdx) return;
    this.chunkIdx = chunkIdx;
    const sStart = chunkIdx * this.chunkLen;

    // 1. Road slabs (UV tiled seamlessly along continuous station s)
    _fillRibbon(
      this.mainRoadGeo,
      sStart,
      this.chunkLen,
      this.nSegs,
      [
        [-6.35, 0.0, 0.0],
        [7.80, 0.0, 3.2],
      ],
      1 / 6.0
    );
    _fillRibbon(
      this.oppRoadGeo,
      sStart,
      this.chunkLen,
      this.nSegs,
      [
        [-19.2, 0.0, 0.0],
        [-7.15, 0.0, 2.75],
      ],
      1 / 6.0
    );

    // 2. Continuous edge lines
    _fillRibbon(this.leftYellowGeo, sStart, this.chunkLen, this.nSegs, [[-5.705, 0.012, 0], [-5.545, 0.012, 1]], 0.1);
    _fillRibbon(this.oppYellowGeo, sStart, this.chunkLen, this.nSegs, [[-7.73, 0.012, 0], [-7.57, 0.012, 1]], 0.1);
    _fillRibbon(this.rightWhiteGeo, sStart, this.chunkLen, this.nSegs, [[5.535, 0.012, 0], [5.715, 0.012, 1]], 0.1);

    // 3. Jersey median profile
    _fillRibbon(
      this.medianGeo,
      sStart,
      this.chunkLen,
      this.nSegs,
      [
        [-7.15, 0.0, 0.0],
        [-7.05, 0.28, 0.2],
        [-6.88, 0.96, 0.45],
        [-6.62, 0.96, 0.55],
        [-6.45, 0.28, 0.8],
        [-6.35, 0.0, 1.0],
      ],
      0.08
    );

    // 4. Median steel rail & Right W-beam coastal guardrail
    _fillRibbon(
      this.medRailGeo,
      sStart,
      this.chunkLen,
      this.nSegs,
      [
        [-7.15, 1.25, 0.0],
        [-7.15, 1.39, 0.4],
        [-7.08, 1.39, 0.6],
        [-7.08, 1.25, 1.0],
      ],
      0.1
    );

    _fillRibbon(
      this.guardrailGeo,
      sStart,
      this.chunkLen,
      this.nSegs,
      [
        [7.44, 0.46, 0.0],
        [7.32, 0.56, 0.22],
        [7.43, 0.64, 0.45],
        [7.32, 0.72, 0.68],
        [7.45, 0.80, 0.86],
        [7.53, 0.46, 1.0],
      ],
      0.1
    );

    // 5. Left Coastal Mountain Slope (exact shared height function so pine trunks never float or sink!)
    const hillUndul = (s, _cy, latX) => getLeftHillOffset(s, latX);
    _fillRibbon(
      this.leftHillGeo,
      sStart,
      this.chunkLen,
      this.nSegs,
      [
        [-155, hillUndul, 0.0],
        [-115, hillUndul, 2.0],
        [-78, hillUndul, 4.0],
        [-48, hillUndul, 6.0],
        [-28, hillUndul, 7.6],
        [-19, hillUndul, 8.2],
      ],
      1 / 14.0
    );

    // 6. RIGHT COASTAL CONCRETE PARAPET + ROCKY EMBANKMENT DROPPING TO EXACT SEA LEVEL (Y=0) & SEABED!
    // Use world-Y for the lower coastal vertices so waterline ALWAYS sits cleanly at latX = +16.2m (Y = 0.0m)!
    const seawallProfile = [
      [7.6, (s, cy) => cy - 0.03, 0.0],
      [8.15, (s, cy) => cy + 0.14, 0.10],
      [8.85, (s, cy) => cy - 0.08, 0.22],
      [12.4, (s, cy) => cy * 0.50 + 0.22 * Math.sin(s * 0.09), 0.50],
      [16.2, (s) => 0.05 * Math.sin(s * 0.14), 0.74], // Exact coastal shoreline meeting animated surf foam!
      [21.5, () => -1.5, 0.88],
      [28.0, () => -3.2, 1.0],
    ];
    _fillRibbon(
      this.seawallGeo,
      sStart,
      this.chunkLen,
      this.nSegs,
      seawallProfile,
      1 / 12.0,
      [true, true, true, true, true, true, true]
    );

    // 7. Update instanced props along exact road curve & slope
    const setInst = (inst, idx, s, latX, hY, alignPitch = true) => {
      const f = getRoadFrame(s);
      _tmpPos.set(f.cx + f.rx * latX, f.cy + hY, f.cz + f.rz * latX);
      _tmpEuler.set(alignPitch ? f.pitch : 0, f.yaw, 0);
      _tmpQuat.setFromEuler(_tmpEuler);
      _tmpMat4.compose(_tmpPos, _tmpQuat, _tmpScale);
      inst.setMatrixAt(idx, _tmpMat4);
    };

    // Dashed lane lines
    let dIdx = 0;
    const dashLanes = [-1.875, 1.875, -11.4, -15.15];
    for (let i = 0; i < 4; i++) {
      const s = sStart + i * 15.0 + 3.0;
      for (const lx of dashLanes) {
        setInst(this.dashInst, dIdx++, s, lx, 0.012, true);
      }
    }
    this.dashInst.instanceMatrix.needsUpdate = true;

    // Anti-glare blades
    for (let i = 0; i < 20; i++) {
      setInst(this.finInst, i, sStart + i * 3.0 + 1.5, -6.75, 1.32, false);
    }
    this.finInst.instanceMatrix.needsUpdate = true;

    // Guardrail posts & amber reflectors
    let rIdx = 0;
    for (let i = 0; i < 15; i++) {
      const s = sStart + i * 4.0 + 2.0;
      setInst(this.postInst, i, s, 7.55, 0.40, false);
      if (i % 3 === 0) {
        setInst(this.reflInst, rIdx++, s, 7.30, 0.62, false);
      }
    }
    this.postInst.instanceMatrix.needsUpdate = true;
    this.reflInst.instanceMatrix.needsUpdate = true;

    // Cat's-eye road studs
    let stIdx = 0;
    for (let i = 0; i < 4; i++) {
      const s = sStart + i * 15.0 + 10.5;
      setInst(this.studInst, stIdx++, s, -1.875, 0.014, true);
      setInst(this.studInst, stIdx++, s, 1.875, 0.014, true);
    }
    this.studInst.instanceMatrix.needsUpdate = true;
  }
}
