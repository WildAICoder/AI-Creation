import * as THREE from "three";
import { getRoadFrame, roadCenterX, roadElevationY, roadToWorld } from "./roadPath.js";
import { CoastalRoadMaterials, CurvedCoastalChunk, getLeftHillOffset } from "./coastalRoad.js";

const _obbEuler = new THREE.Euler(0, 0, 0, "YXZ");
const _obbMat = new THREE.Matrix4();
const _obbCorners = [
  new THREE.Vector3(-0.92, 0.05, -2.25),
  new THREE.Vector3(0.92, 0.05, -2.25),
  new THREE.Vector3(-0.92, 0.05, 2.25),
  new THREE.Vector3(0.92, 0.05, 2.25),
  new THREE.Vector3(-0.78, 1.38, -1.35),
  new THREE.Vector3(0.78, 1.38, -1.35),
  new THREE.Vector3(-0.78, 1.38, 1.35),
  new THREE.Vector3(0.78, 1.38, 1.35),
];
const _obbTmp = new THREE.Vector3();

/** Compute lowest local-Y extent of a rotated car OBB so tumbled/upside-down cars NEVER clip underground! */
function getCarLowestLocalY(rotX, rotY, rotZ) {
  _obbEuler.set(rotX, rotY, rotZ);
  _obbMat.makeRotationFromEuler(_obbEuler);
  let minY = Infinity;
  for (let i = 0; i < _obbCorners.length; i++) {
    _obbTmp.copy(_obbCorners[i]).applyMatrix4(_obbMat);
    if (_obbTmp.y < minY) minY = _obbTmp.y;
  }
  return minY;
}

export const LANE_CENTERS = [-3.75, 0.0, 3.75];

export function spinCarWheels(carObj, deltaDist) {
  if (!carObj || deltaDist === 0) return;
  const r = 0.345;
  const dAngle = deltaDist / r;
  carObj.traverse((child) => {
    if (child.name && /_Wheel_\d$/.test(child.name)) {
      const sign = child.position.x < 0 ? 1 : -1;
      child.rotation.x += dAngle * sign;
    }
  });
}

function seededRand(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function _segmentsOverlap(a0, a1, b0, b1, pad = 0) {
  const minA = Math.min(a0, a1) - pad;
  const maxA = Math.max(a0, a1) + pad;
  const minB = Math.min(b0, b1) - pad;
  const maxB = Math.max(b0, b1) + pad;
  return minA <= maxB && maxA >= minB;
}

export class HighwayWorld {
  constructor(scene, templates, maxAnisotropy = 8) {
    this.scene = scene;
    this.templates = templates;
    this.root = new THREE.Group();
    this.scene.add(this.root);

    this.chunkLen = 60;
    this.numChunks = 16;
    this.slSpacing = 60;

    this.roadMats = new CoastalRoadMaterials(templates.road_chunk, maxAnisotropy);
    this.chunks = [];
    this.chunkTreeGroups = [];

    this.streetlights = [];
    this.gantries = [];
    this.trafficCars = [];
    this.oncomingCars = [];

    this._initEnvironmentPools();
    this._initTrafficPool();
  }

  _cloneTemplate(key, castShadow = true, receiveShadow = true) {
    const src = this.templates[key];
    const obj = src.clone(true);
    obj.traverse((n) => {
      if (n.isMesh) {
        n.castShadow = castShadow;
        n.receiveShadow = receiveShadow;
      }
    });
    return obj;
  }

  _initEnvironmentPools() {
    // 16 x 60m = 960m seamless curved coastal highway tiles + lush left coastal mountain pine forest!
    // Right side is WIDE-OPEN sparkling ocean (zero trees blocking the sea view!).
    for (let i = 0; i < this.numChunks; i++) {
      const chunk = new CurvedCoastalChunk(this.roadMats, this.chunkLen, 12);
      this.root.add(chunk.group);
      this.chunks.push(chunk);

      const treeGroup = new THREE.Group();
      for (let t = 0; t < 11; t++) {
        const tree = this._cloneTemplate("pine_tree", true, false);
        treeGroup.add(tree);
      }
      this.root.add(treeGroup);
      this.chunkTreeGroups.push(treeGroup);
    }

    for (let i = 0; i < 16; i++) {
      const sl = this._cloneTemplate("streetlight", true, false);
      sl.rotation.order = "YXZ";
      this.root.add(sl);
      this.streetlights.push(sl);
    }

    // Scenic expressway overhead gantries spanning cleanly over the 3 lanes (no floating ocean bridges!)
    for (let i = 0; i < 3; i++) {
      const g = this._cloneTemplate("gantry_sign", true, true);
      g.rotation.order = "YXZ";
      this.root.add(g);
      this.gantries.push(g);
    }
  }

  _layoutTreesInChunk(treeGroup, chunkIdx) {
    if (treeGroup.userData.chunkIdx === chunkIdx) return;
    treeGroup.userData.chunkIdx = chunkIdx;

    const sStart = chunkIdx * this.chunkLen;
    const children = treeGroup.children;
    const pos = new THREE.Vector3();

    for (let t = 0; t < children.length; t++) {
      const tree = children[t];
      const r1 = seededRand(chunkIdx * 101 + t * 17 + 1);
      const r2 = seededRand(chunkIdx * 101 + t * 17 + 2);
      const r3 = seededRand(chunkIdx * 101 + t * 17 + 3);
      const r4 = seededRand(chunkIdx * 101 + t * 17 + 4);

      // Dense scenic pine forest planted EXACTLY on the left mountainside surface (zero floating / sinking / road overhang!)
      const s = sStart + r2 * this.chunkLen;
      const latX = -(27.0 + r1 * 48.0);
      const hillH = getLeftHillOffset(s, latX);
      roadToWorld(s, latX, hillH - 0.18, pos);
      const sc = 0.82 + r3 * 0.68;
      tree.position.copy(pos);
      tree.scale.set(sc, sc * (0.95 + r4 * 0.22), sc);
      tree.rotation.y = r4 * Math.PI * 2;
      tree.visible = true;
    }
  }

  _makeCarRecord(id, sp, mesh) {
    mesh.rotation.order = "YXZ";
    return {
      id,
      key: sp.key,
      mesh,
      lane: sp.lane,
      latX: LANE_CENTERS[sp.lane],
      baseSpeed: sp.speedMps,
      speed: sp.speedMps,
      s: sp.sOffset,
      // World-space rigid-body crash / launch / splash state
      crashed: false,
      splashed: false,
      crashTimer: 0,
      hitCooldown: 0,
      wx: 0,
      wy: 0,
      wz: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      rotX: 0,
      rotY: 0,
      rotZ: 0,
      angX: 0,
      angY: 0,
      angZ: 0,
      bounces: 0,
    };
  }

  _placeCarOnRoad(car) {
    const f = getRoadFrame(car.s);
    car.wx = f.cx + f.rx * car.latX;
    car.wy = f.cy;
    car.wz = f.cz + f.rz * car.latX;
    car.rotX = f.pitch;
    car.rotY = f.yaw;
    car.rotZ = 0;
    car.mesh.position.set(car.wx, car.wy, car.wz);
    car.mesh.rotation.set(car.rotX, car.rotY, car.rotZ);
  }

  _initTrafficPool() {
    // Positive sOffset = ahead of start; negative = behind start (visible in live rearview mirror!)
    const specs = [
      { key: "coupe_blue", lane: 0, speedMps: 31.0, sOffset: 36 },
      { key: "suv_slate", lane: 1, speedMps: 27.0, sOffset: 72 },
      { key: "sedan_copper", lane: 2, speedMps: 25.5, sOffset: 108 },
      { key: "sedan_silver", lane: 2, speedMps: 33.5, sOffset: 50 },
      { key: "sedan_copper", lane: 0, speedMps: 32.5, sOffset: 185 },
      { key: "suv_slate", lane: 1, speedMps: 26.5, sOffset: 245 },
      { key: "sedan_silver", lane: 2, speedMps: 29.5, sOffset: 305 },
      { key: "coupe_blue", lane: 0, speedMps: 31.5, sOffset: 365 },
      // Trailing vehicles visible immediately in live rearview mirror!
      { key: "sedan_silver", lane: 1, speedMps: 26.8, sOffset: -24 },
      { key: "coupe_blue", lane: 0, speedMps: 28.5, sOffset: -42 },
    ];

    for (let i = 0; i < specs.length; i++) {
      const sp = specs[i];
      const mesh = this._cloneTemplate(sp.key, true, true);
      this.root.add(mesh);
      const car = this._makeCarRecord(i, sp, mesh);
      this._placeCarOnRoad(car);
      this.trafficCars.push(car);
    }

    const oncomingSpecs = [
      { key: "sedan_silver", latX: -10.8, s: 95, speed: 31.0 },
      { key: "suv_slate", latX: -14.55, s: 245, speed: 28.5 },
      { key: "sedan_copper", latX: -10.8, s: 395, speed: 33.0 },
    ];
    for (const sp of oncomingSpecs) {
      const mesh = this._cloneTemplate(sp.key, true, true);
      mesh.rotation.order = "YXZ";
      this.root.add(mesh);
      const oc = { mesh, latX: sp.latX, s: sp.s, speed: sp.speed };
      this._placeOncomingCar(oc);
      this.oncomingCars.push(oc);
    }
  }

  _placeOncomingCar(oc) {
    const f = getRoadFrame(oc.s);
    oc.mesh.position.set(f.cx + f.rx * oc.latX, f.cy, f.cz + f.rz * oc.latX);
    oc.mesh.rotation.set(-f.pitch, f.yaw + Math.PI, 0);
  }

  _restoreCarUpright(car, newS) {
    car.crashed = false;
    car.splashed = false;
    car.hitFromBehind = false;
    car.crashTimer = 0;
    car.hitCooldown = 0;
    car.latX = LANE_CENTERS[car.lane];
    car.s = newS;
    car.speed = car.baseSpeed;
    car.vx = 0;
    car.vy = 0;
    car.vz = 0;
    car.angX = 0;
    car.angY = 0;
    car.angZ = 0;
    car.bounces = 0;
    this._placeCarOnRoad(car);
  }

  resetTrafficAround(egoS = 0) {
    const offsets = [36, 72, 108, 50, 185, 245, 305, 365, -24, -42];
    for (let i = 0; i < this.trafficCars.length; i++) {
      this._restoreCarUpright(this.trafficCars[i], egoS + offsets[i]);
    }
    const oncOffsets = [95, 245, 395];
    for (let i = 0; i < this.oncomingCars.length; i++) {
      const oc = this.oncomingCars[i];
      oc.s = egoS + oncOffsets[i];
      this._placeOncomingCar(oc);
    }
  }

  updateStaticRoadStreaming(egoS) {
    const centerIdx = Math.floor(egoS / this.chunkLen);
    const startIdx = centerIdx - 2;
    for (let i = 0; i < this.numChunks; i++) {
      const idx = startIdx + i;
      this.chunks[i].rebuild(idx);
      this._layoutTreesInChunk(this.chunkTreeGroups[i], idx);
    }

    // Median streetlights positioned along exact curve & elevation every 60m
    const firstLight = Math.floor((egoS - 60) / this.slSpacing);
    for (let i = 0; i < this.streetlights.length; i++) {
      const lIdx = firstLight + i;
      const ls = 18 + lIdx * this.slSpacing;
      const f = getRoadFrame(ls);
      this.streetlights[i].position.set(f.cx + f.rx * -6.75, f.cy, f.cz + f.rz * -6.75);
      this.streetlights[i].rotation.set(0, f.yaw, 0);
    }

    // Overhead expressway gantries every 420m cleanly spanning the 3 curved lanes
    const macroPeriod = 420;
    const baseCycle = Math.max(0, Math.floor((egoS - 120) / macroPeriod));
    for (let i = 0; i < this.gantries.length; i++) {
      const cyc = baseCycle + i;
      const gs = 296 + cyc * macroPeriod;
      const f = getRoadFrame(gs);
      this.gantries[i].position.set(f.cx, f.cy, f.cz);
      this.gantries[i].rotation.set(0, f.yaw, 0);
    }
  }

  /** Return world positions of nearest streetlamps above the right carriageway for dynamic night light pools. */
  getNearestStreetlightPositions(egoS, count = 6) {
    const baseIdx = Math.floor((egoS - 18) / this.slSpacing);
    const pts = [];
    for (let i = 0; i < count; i++) {
      const s = 18 + (baseIdx + i) * this.slSpacing;
      pts.push(roadToWorld(s, -3.6, 9.5));
    }
    return pts;
  }

  _findClearRecycleS(car, egoS, ahead = true) {
    const baseS = ahead
      ? egoS + (250 + seededRand(car.id * 37 + egoS * 0.13) * 165)
      : egoS - (38 + seededRand(car.id * 53 + egoS * 0.17) * 34);
    let candidate = baseS;
    for (let attempt = 0; attempt < 6; attempt++) {
      let conflict = false;
      for (const other of this.trafficCars) {
        if (other === car || other.crashed) continue;
        if (Math.abs(other.latX - LANE_CENTERS[car.lane]) < 2.2 && Math.abs(other.s - candidate) < 34) {
          conflict = true;
          break;
        }
      }
      if (!conflict) return candidate;
      candidate += ahead ? 38 : -34;
    }
    return candidate;
  }

  _launchCarFromRearEnd(car, impactDirLat, rearClosingMps, newEgoSpeedMps, egoSteerVel = 0) {
    const f = getRoadFrame(car.s);
    car.crashed = true;
    car.splashed = false;
    car.hitFromBehind = true;
    car.hitCooldown = 0.45;

    const rel = Math.max(5.0, rearClosingMps);
    const sideSign = Math.abs(impactDirLat) < 0.22 ? (Math.random() < 0.5 ? -1 : 1) : Math.sign(impactDirLat);
    const offCenter = Math.min(1.0, Math.abs(impactDirLat) / 1.45);

    // Rear-ending car loses most of its forward momentum and stays strictly BEHIND the ego car!
    const forwardSpeed = Math.max(0.0, Math.min(car.speed * 0.32, newEgoSpeedMps - 8.5));
    const latSpeed = sideSign * (4.6 + rel * (0.28 + offCenter * 0.24)) + egoSteerVel * 0.35;

    car.vx = f.tx * forwardSpeed + f.rx * latSpeed;
    car.vz = f.tz * forwardSpeed + f.rz * latSpeed;
    car.vy = Math.min(13.0, 2.2 + rel * 0.20);

    // Nose crumples/pitches & car spins out violently behind ego
    car.angX = (2.2 + Math.min(7.5, rel * 0.14)) * (0.75 + Math.random() * 0.45);
    car.angY = sideSign * (3.6 + Math.min(11.0, rel * (0.15 + offCenter * 0.15)));
    car.angZ = -sideSign * (2.4 + Math.min(8.5, rel * 0.12)) * (0.7 + Math.random() * 0.5);
  }

  _launchCarFromSideSwipe(car, sideSign, impactMps, egoSteerVel = 0) {
    const f = getRoadFrame(car.s);
    car.crashed = true;
    car.splashed = false;
    car.hitFromBehind = false;
    car.hitCooldown = 0.36;

    const rel = Math.max(6.0, impactMps);
    const forwardSpeed = Math.max(4.0, car.speed * 0.82);
    const latSpeed = sideSign * (6.2 + rel * 0.36) + egoSteerVel * 0.55;

    car.vx = f.tx * forwardSpeed + f.rx * latSpeed;
    car.vz = f.tz * forwardSpeed + f.rz * latSpeed;
    car.vy = Math.min(10.0, 1.8 + rel * 0.14);

    car.angX = (Math.random() - 0.5) * 2.4;
    car.angY = -sideSign * (4.2 + Math.min(10.0, rel * 0.16));
    car.angZ = -sideSign * (3.2 + Math.min(9.5, rel * 0.15));
  }

  _launchCarFromImpact(car, impactDirLat, impactSpeedMps, egoSteerVel = 0, isDomino = false) {
    const f = getRoadFrame(car.s);
    car.crashed = true;
    car.splashed = false;
    car.hitFromBehind = false;
    car.hitCooldown = 0.32;

    const rel = Math.max(8.0, impactSpeedMps);
    const sideSign = Math.abs(impactDirLat) < 0.22 ? (Math.random() < 0.5 ? -1 : 1) : Math.sign(impactDirLat);
    const offCenter = Math.min(1.0, Math.abs(impactDirLat) / 1.45);

    const forwardSpeed = car.speed + rel * (isDomino ? 0.92 : 1.30 + Math.min(0.65, rel / 65.0));
    const latSpeed = sideSign * (4.4 + rel * (0.30 + offCenter * 0.26)) + egoSteerVel * 0.65;

    // Project launch velocity into true 3D world space along the curved road tangent & right vector!
    car.vx = f.tx * forwardSpeed + f.rx * latSpeed;
    car.vz = f.tz * forwardSpeed + f.rz * latSpeed;
    car.vy = rel < 11.0 ? 2.4 + rel * 0.18 : Math.min(34.0, 4.4 + rel * 0.36);

    car.angX = -(2.2 + Math.min(11.0, rel * 0.14)) * (0.75 + Math.random() * 0.5);
    car.angY = -sideSign * (3.2 + Math.min(14.0, rel * (0.14 + offCenter * 0.14)));
    car.angZ = -sideSign * (2.6 + Math.min(12.0, rel * 0.13)) * (0.7 + Math.random() * 0.5);
  }

  updateManualTraffic(egoLatX, prevEgoS, egoS, egoSpeedMps, egoSteerVel, dt) {
    const events = [];

    for (let i = 0; i < this.trafficCars.length; i++) {
      const car = this.trafficCars[i];
      car.mesh.visible = true;
      if (car.hitCooldown > 0) car.hitCooldown -= dt;

      const prevCarS = car.s;

      if (car.crashed) {
        // ---- Full 3D World-Space Ballistic Launch, Asphalt Bounce, Seawall Vault & Ocean Plunge! ----
        car.crashTimer += dt;
        car.vy -= 22.5 * dt;
        car.wx += car.vx * dt;
        car.wy += car.vy * dt;
        car.wz += car.vz * dt;
        car.s = -car.wz;

        car.rotX += car.angX * dt;
        car.rotY += car.angY * dt;
        car.rotZ += car.angZ * dt;

        // Hard physical barrier: a car that rear-ended us can NEVER clip through ego to appear in front!
        if (car.hitFromBehind && car.crashTimer < 2.4) {
          const sCurr = -car.wz;
          const relLatToEgo = (car.wx - roadCenterX(sCurr)) - egoLatX;
          if (sCurr > egoS - 4.65 && Math.abs(relLatToEgo) < 2.25) {
            const fClamp = getRoadFrame(egoS - 4.75);
            const pushSign = Math.abs(relLatToEgo) < 0.2 ? (car.angY >= 0 ? 1 : -1) : Math.sign(relLatToEgo);
            const safeLat = Math.max(-5.2, Math.min(6.0, egoLatX + relLatToEgo + pushSign * 0.28));
            car.wx = fClamp.cx + fClamp.rx * safeLat;
            car.wz = fClamp.cz + fClamp.rz * safeLat;
            car.s = -car.wz;
            // Dampen its forward speed strictly below ego's speed and deflect sideways
            const fwdDot = car.vx * fClamp.tx + car.vz * fClamp.tz;
            const cappedFwd = Math.min(fwdDot, Math.max(0, egoSpeedMps - 5.0));
            const latDot = car.vx * fClamp.rx + car.vz * fClamp.rz + pushSign * 2.6;
            car.vx = fClamp.tx * cappedFwd + fClamp.rx * latDot;
            car.vz = fClamp.tz * cappedFwd + fClamp.rz * latDot;
          }
        }

        // Evaluate road elevation & lateral distance relative to curved highway at current wz
        const sApprox = -car.wz;
        const rCx = roadCenterX(sApprox);
        const rCy = roadElevationY(sApprox);
        const relLat = car.wx - rCx;

        // Right side (relLat > 11.5): ocean water surface at Y = 0.0!
        if (relLat > 11.5) {
          if (car.wy <= 0.15) {
            if (!car.splashed) {
              car.splashed = true;
              events.push({
                type: "splash",
                point: new THREE.Vector3(car.wx, 0.2, car.wz),
                severity: Math.min(2.0, Math.hypot(car.vx, car.vy, car.vz) / 14.0),
              });
            }
            // Buoyant water drag & gradual sinking
            car.vx *= Math.exp(-3.2 * dt);
            car.vz *= Math.exp(-3.2 * dt);
            car.vy = Math.max(-1.8, car.vy * Math.exp(-4.5 * dt) - 0.6 * dt);
            car.angX *= Math.exp(-3.5 * dt);
            car.angY *= Math.exp(-3.5 * dt);
            car.angZ *= Math.exp(-3.5 * dt);
          }
        } else {
          // Roadway or exact left mountainside surface elevation + 8-corner OBB grounding (zero underground clipping!)
          const groundY = relLat < -19.0 ? rCy + getLeftHillOffset(sApprox, relLat) : rCy;
          let lowestY = getCarLowestLocalY(car.rotX, car.rotY, car.rotZ);
          let minAllowedWy = groundY - lowestY;
          if (car.wy < minAllowedWy) {
            car.wy = minAllowedWy;
            if (Math.abs(car.vy) > 2.8) {
              car.bounces += 1;
              events.push({
                type: "bounce",
                point: new THREE.Vector3(car.wx, groundY + 0.35, car.wz),
                vel: new THREE.Vector3(car.vx, Math.abs(car.vy) * 0.3, car.vz),
                severity: Math.min(1.6, Math.abs(car.vy) / 10.0),
              });
              car.vy = -car.vy * 0.44;
              car.angX *= 0.72;
              car.angY *= 0.78;
              car.angZ *= 0.72;
            } else {
              car.vy = 0;
              // Gravitational settling torque: prevent cars from balancing vertically on their nose/tail!
              // Pitch settles flat to wheels/roof (nearest k*PI); roll settles flat to wheels/side/roof (nearest k*PI/2).
              const pitchMod = ((car.rotX % Math.PI) + Math.PI) % Math.PI;
              const pitchBias = Math.abs(pitchMod - Math.PI * 0.5) < 0.08 ? -0.12 : 0.0;
              const targetRotX = Math.round((car.rotX + pitchBias) / Math.PI) * Math.PI;
              const targetRotZ = Math.round(car.rotZ / (Math.PI * 0.5)) * (Math.PI * 0.5);
              const settleRate = Math.min(1, dt * 6.5);
              car.rotX += (targetRotX - car.rotX) * settleRate;
              car.rotZ += (targetRotZ - car.rotZ) * settleRate;
              car.angX *= Math.exp(-5.0 * dt);
              car.angZ *= Math.exp(-5.0 * dt);
              lowestY = getCarLowestLocalY(car.rotX, car.rotY, car.rotZ);
              car.wy = groundY - lowestY;
            }
            car.vx *= Math.exp(-2.1 * dt);
            car.vz *= Math.exp(-1.5 * dt);
            car.angX *= Math.exp(-2.4 * dt);
            car.angY *= Math.exp(-2.2 * dt);
            car.angZ *= Math.exp(-2.4 * dt);
          }

          // Low guardrail / median ricochet (accounts for car half-width ~1.0m so car never clips through barrier!)
          if (car.wy < rCy + 1.25) {
            if (relLat > 6.2 && relLat < 8.6 && car.vx > 0) {
              car.wx = rCx + 6.2;
              car.vx = -car.vx * 0.52;
              car.angY += 3.0;
              events.push({
                type: "bounce",
                point: new THREE.Vector3(rCx + 7.2, car.wy + 0.5, car.wz),
                vel: new THREE.Vector3(car.vx, 2.4, car.vz),
                severity: 0.7,
              });
            } else if (relLat < -5.3 && relLat > -7.6 && car.vx < 0) {
              car.wx = rCx - 5.3;
              car.vx = -car.vx * 0.52;
              car.angY -= 3.0;
              events.push({
                type: "bounce",
                point: new THREE.Vector3(rCx - 6.2, car.wy + 0.5, car.wz),
                vel: new THREE.Vector3(car.vx, 2.4, car.vz),
                severity: 0.7,
              });
            }
          }
        }

        car.mesh.position.set(car.wx, car.wy, car.wz);
        car.mesh.rotation.set(car.rotX, car.rotY, car.rotZ);

        // Domino Chain Collisions against non-crashed cars!
        const wreckedSpeed = Math.hypot(car.vx, car.vz);
        if (wreckedSpeed > 8.0 && !car.splashed) {
          for (let j = 0; j < this.trafficCars.length; j++) {
            if (i === j) continue;
            const other = this.trafficCars[j];
            if (other.crashed) continue;
            if (
              Math.abs(other.wx - car.wx) < 2.1 &&
              Math.abs(other.wz - car.wz) < 4.5 &&
              Math.abs(other.wy - car.wy) < 2.2
            ) {
              const relSpd = Math.max(12.0, wreckedSpeed * 0.75);
              this._launchCarFromImpact(other, other.wx - car.wx, relSpd, car.vx * 0.45, true);
              car.vx *= 0.65;
              car.vz *= 0.72;
              events.push({
                type: "domino",
                point: new THREE.Vector3((car.wx + other.wx) * 0.5, Math.max(0.5, car.wy + 0.5), (car.wz + other.wz) * 0.5),
                vel: new THREE.Vector3(car.vx, 3.0, car.vz),
                severity: Math.min(2.0, relSpd / 18.0),
              });
            }
          }
        }

        // Recycle wrecked / sunk car once far away from ego
        if (
          egoS - car.s > 115 ||
          car.s - egoS > 480 ||
          car.wy < -5.5 ||
          (car.crashTimer > 10.0 && Math.abs(car.s - egoS) > 55)
        ) {
          this._restoreCarUpright(car, this._findClearRecycleS(car, egoS, true));
        }
        continue;
      }

      // ---- Normal AI Highway Cruising along Curved Coastal Alignment ----
      let targetSpeed = car.baseSpeed;
      for (let j = 0; j < this.trafficCars.length; j++) {
        if (i === j) continue;
        const other = this.trafficCars[j];
        if (other.crashed) continue;
        if (Math.abs(other.latX - car.latX) < 1.8) {
          const gap = other.s - car.s; // positive when other is ahead
          if (gap > 0 && gap < 28) {
            targetSpeed = Math.min(targetSpeed, other.speed * (gap < 13 ? 0.85 : 0.98));
          }
        }
      }

      car.speed += (targetSpeed - car.speed) * Math.min(1, dt * 3.2);
      car.speed = Math.max(0, car.speed);
      car.s += car.speed * dt;
      this._placeCarOnRoad(car);

      // ---- Swept High-Speed Collision Detection with Ego Vehicle (Road-Relative!) ----
      const latDist = Math.abs(car.latX - egoLatX);
      const sweptHit = latDist < 1.86 && _segmentsOverlap(prevEgoS, egoS, prevCarS, car.s, 2.35);

      if (sweptHit && car.hitCooldown <= 0) {
        const dLat = car.latX - egoLatX;
        const relS = prevCarS - prevEgoS; // > 0: traffic car is ahead; < 0: traffic car is behind ego
        const sideMps = Math.abs(egoSteerVel);

        if (relS < -1.1) {
          // ---- CASE 1: Rear-Ended by a Faster Car Behind Us! ----
          // Conservation of momentum: WE suddenly accelerate forward, rear car crunches & stays BEHIND us!
          const rearClosingMps = Math.max(4.5, car.speed - egoSpeedMps);
          const impactMps = Math.max(6.5, Math.hypot(rearClosingMps, sideMps));
          const speedBoostMps = Math.min(30.0, 5.2 + rearClosingMps * 0.68);
          const newEgoSpeedMps = egoSpeedMps + speedBoostMps;

          // Keep the rear-ending car strictly behind our rear bumper (NEVER teleport in front!)
          const fRear = getRoadFrame(egoS - 5.10);
          car.s = egoS - 5.10;
          car.wx = fRear.cx + fRear.rx * car.latX;
          car.wy = Math.max(fRear.cy + 0.16, car.wy);
          car.wz = fRear.cz + fRear.rz * car.latX;
          this._launchCarFromRearEnd(car, dLat, rearClosingMps, newEgoSpeedMps, egoSteerVel);
          car.mesh.position.set(car.wx, car.wy, car.wz);

          const severity = Math.min(2.2, Math.max(0.45, impactMps / 20.0));
          const lateralKick = -Math.sign(dLat || (Math.random() < 0.5 ? -1 : 1)) * Math.min(3.4, 0.8 + impactMps * 0.08);
          const hitPt = roadToWorld(egoS - 2.35, (egoLatX + car.latX) * 0.5, 0.65);

          events.push({
            type: "ego_crash",
            hitType: "rear_ended",
            point: hitPt,
            vel: new THREE.Vector3(car.vx * 0.45, 3.2, car.vz * 0.45),
            severity,
            speedDeltaMps: speedBoostMps, // POSITIVE = sudden forward acceleration!
            lateralKick,
            impactKmh: impactMps * 3.6,
          });
        } else if (Math.abs(relS) <= 1.1) {
          // ---- CASE 2: Side-by-Side Door Swipe ----
          // Push traffic car cleanly sideways out of our door instead of teleporting ahead!
          const sideSign = Math.abs(dLat) < 0.12 ? (egoSteerVel >= 0 ? 1 : -1) : Math.sign(dLat);
          const impactMps = Math.max(7.0, Math.hypot(Math.abs(egoSpeedMps - car.speed), sideMps * 1.6));
          const fSide = getRoadFrame(egoS + relS);
          const pushedLat = Math.max(-5.1, Math.min(6.0, egoLatX + sideSign * 2.35));
          car.s = egoS + relS;
          car.wx = fSide.cx + fSide.rx * pushedLat;
          car.wy = Math.max(fSide.cy + 0.16, car.wy);
          car.wz = fSide.cz + fSide.rz * pushedLat;
          this._launchCarFromSideSwipe(car, sideSign, impactMps, egoSteerVel);
          car.mesh.position.set(car.wx, car.wy, car.wz);

          const speedDropMps = Math.min(egoSpeedMps * 0.22, 1.8 + sideMps * 0.35);
          const severity = Math.min(1.8, Math.max(0.4, impactMps / 22.0));
          const lateralKick = -sideSign * Math.min(5.2, 2.2 + sideMps * 0.45);
          const hitPt = roadToWorld(egoS + relS * 0.5, egoLatX + sideSign * 1.05, 0.68);

          events.push({
            type: "ego_crash",
            hitType: "sideswipe",
            point: hitPt,
            vel: new THREE.Vector3(car.vx * 0.5, 2.8, car.vz * 0.5),
            severity,
            speedDeltaMps: -speedDropMps,
            lateralKick,
            impactKmh: impactMps * 3.6,
          });
        } else {
          // ---- CASE 3: Front Collision — We Ram a Car Ahead of Us! ----
          const closingMps = Math.max(0, egoSpeedMps - car.speed);
          const impactMps = Math.max(7.5, Math.hypot(closingMps, sideMps * 1.4));

          this._launchCarFromImpact(car, dLat, impactMps, egoSteerVel, false);

          // Push hit car cleanly ahead of ego bumper on impact frame (no car-through-car penetration!)
          const fHit = getRoadFrame(egoS + 4.85);
          car.s = egoS + 4.85;
          car.wx = fHit.cx + fHit.rx * car.latX;
          car.wy = Math.max(car.wy, fHit.cy + 0.22);
          car.wz = fHit.cz + fHit.rz * car.latX;
          car.mesh.position.set(car.wx, car.wy, car.wz);

          const speedDropMps = Math.min(egoSpeedMps * 0.46, 3.8 + closingMps * 0.38 + sideMps * 0.25);
          const severity = Math.min(2.4, Math.max(0.45, impactMps / 22.0));
          const lateralKick = -Math.sign(dLat || (Math.random() < 0.5 ? -1 : 1)) * Math.min(5.2, 1.4 + impactMps * 0.11);

          const hitPt = roadToWorld(egoS + 2.2, (egoLatX + car.latX) * 0.5, 0.72);
          events.push({
            type: "ego_crash",
            hitType: "front_hit",
            point: hitPt,
            vel: new THREE.Vector3(car.vx * 0.5, 4.0, car.vz * 0.65),
            severity,
            speedDeltaMps: -speedDropMps, // NEGATIVE = we decelerate!
            lateralKick,
            impactKmh: impactMps * 3.6,
          });
        }
        continue;
      }

      if (egoS - car.s > 95) {
        this._restoreCarUpright(car, this._findClearRecycleS(car, egoS, true));
      } else if (car.s - egoS > 420) {
        this._restoreCarUpright(car, this._findClearRecycleS(car, egoS, false));
      }

      spinCarWheels(car.mesh, car.speed * dt);
    }

    // Endless oncoming traffic stream curving along left carriageway
    for (let i = 0; i < this.oncomingCars.length; i++) {
      const oc = this.oncomingCars[i];
      oc.mesh.visible = true;
      oc.s -= oc.speed * dt;
      if (egoS - oc.s > 65) {
        oc.s = egoS + (360 + i * 75 + seededRand(i * 19 + egoS * 0.07) * 90);
      }
      this._placeOncomingCar(oc);
      spinCarWheels(oc.mesh, oc.speed * dt);
    }

    return events;
  }
}
