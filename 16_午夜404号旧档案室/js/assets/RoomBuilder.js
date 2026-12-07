// 双室 3D 精细建模：404 档案室 + 404-B 监听暗房
// 全部几何体、碰撞盒、可动部件与特写机位均在此生成
import * as THREE from 'three';
import { createUVDecal } from '../engine/UVShader.js';

const PI = Math.PI;

/** 密码滚轮：10 枚数字面片环绕圆柱，按构造保证数字正向朝外 */
function makeDigitGeometry(radius, width) {
  const pos = [];
  const nor = [];
  const uv = [];
  const idx = [];
  const hw = width * 0.46;
  const hh = radius * 0.32;
  const R = radius * 1.012;
  for (let d = 0; d < 10; d++) {
    const phi = (d / 10) * PI * 2;
    const n = [0, Math.sin(phi), Math.cos(phi)];
    const up = [0, Math.cos(phi), -Math.sin(phi)];
    const right = [1, 0, 0];
    const c = [0, R * Math.sin(phi), R * Math.cos(phi)];
    const base = pos.length / 3;
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => {
      pos.push(
        c[0] + right[0] * hw * sx + up[0] * hh * sy,
        c[1] + right[1] * hw * sx + up[1] * hh * sy,
        c[2] + right[2] * hw * sx + up[2] * hh * sy
      );
      nor.push(n[0], n[1], n[2]);
      uv.push((d + (sx > 0 ? 0.96 : 0.04)) / 10, sy > 0 ? 1 : 0);
    });
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  return geo;
}

export class RoomBuilder {
  constructor(sceneMgr, T) {
    this.sceneMgr = sceneMgr;
    this.scene = sceneMgr.scene;
    this.T = T;
    this.colliders = [];
    this.byName = {};
    this.H = { colliders: this.colliders, colliderByName: this.byName, occluders: [], poses: {}, uvTargets: [], wheelSets: [] };
    this._uvMeshes = [];
    this.M = this._materials();
  }

  // ---------- 基础工具 ----------
  _materials() {
    const T = this.T;
    const M = {};
    M.wall = new THREE.MeshStandardMaterial({ map: T.wall, roughness: 0.93 });
    M.floor = new THREE.MeshStandardMaterial({ map: T.floor, roughness: 0.55, metalness: 0.05 });
    M.ceiling = new THREE.MeshStandardMaterial({ map: T.ceiling, roughness: 0.95 });
    M.darkFloor = new THREE.MeshStandardMaterial({ map: T.darkFloor, roughness: 0.9 });
    M.cabinet = new THREE.MeshStandardMaterial({ map: T.cabinet, roughness: 0.62, metalness: 0.25 });
    M.wood = new THREE.MeshStandardMaterial({ map: T.wood, roughness: 0.7 });
    M.woodDark = new THREE.MeshStandardMaterial({ map: T.wood, color: 0x8a7a6a, roughness: 0.75 });
    M.steel = new THREE.MeshStandardMaterial({ color: 0x6b706c, roughness: 0.45, metalness: 0.55 });
    M.iron = new THREE.MeshStandardMaterial({ color: 0x2f3331, roughness: 0.6, metalness: 0.5 });
    M.black = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.45 });
    M.brass = new THREE.MeshStandardMaterial({ color: 0x9a7b3a, roughness: 0.4, metalness: 0.6 });
    M.paper = new THREE.MeshStandardMaterial({ color: 0xd9d2bb, roughness: 0.95 });
    M.red = new THREE.MeshStandardMaterial({ color: 0x8e2b20, roughness: 0.6 });
    M.ceramic = new THREE.MeshStandardMaterial({ color: 0xe6e0d2, roughness: 0.35 });
    M.tube = new THREE.MeshBasicMaterial({ color: 0xeef7ff, toneMapped: false });
    M.emRed = new THREE.MeshBasicMaterial({ color: 0x2a0000, toneMapped: false });
    M.lampGreen = new THREE.MeshStandardMaterial({
      color: 0x1f5a3a,
      roughness: 0.35,
      emissive: 0x0c3a1e,
      emissiveIntensity: 0.7
    });
    M.bulb = new THREE.MeshBasicMaterial({ color: 0xffe2a8, toneMapped: false });
    return M;
  }

  _box(w, h, d, mat, x, y, z, { cast = true, parent = null, receive = true } = {}) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = receive;
    (parent || this.scene).add(m);
    return m;
  }

  _plane(w, h, mat, x, y, z, ry = 0, { parent = null, cast = false } = {}) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    m.rotation.y = ry;
    m.castShadow = cast;
    (parent || this.scene).add(m);
    return m;
  }

  _collider(name, x0, x1, z0, z1) {
    const c = { name, x0, x1, z0, z1, enabled: true };
    this.colliders.push(c);
    this.byName[name] = c;
    return c;
  }

  _worldUV(mesh, uUnit, vUnit) {
    const geo = mesh.geometry;
    const pos = geo.attributes.position;
    const nor = geo.attributes.normal;
    const uv = geo.attributes.uv;
    const v = new THREE.Vector3();
    const n = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld);
      n.fromBufferAttribute(nor, i).transformDirection(mesh.matrixWorld);
      const ax = Math.abs(n.x);
      const ay = Math.abs(n.y);
      const az = Math.abs(n.z);
      if (ay >= ax && ay >= az) uv.setXY(i, v.x / uUnit, v.z / vUnit);
      else if (ax >= az) uv.setXY(i, v.z / uUnit, v.y / vUnit);
      else uv.setXY(i, v.x / uUnit, v.y / vUnit);
    }
    uv.needsUpdate = true;
  }

  _wall(w, h, d, mat, x, y, z, uUnit = 2, vUnit = 3.2) {
    const m = this._box(w, h, d, mat, x, y, z, { cast: false });
    this._uvMeshes.push([m, uUnit, vUnit]);
    this.H.occluders.push(m);
    return m;
  }

  /** 机械滚轮密码组：轴向为本地 X，正面朝本地 +Z */
  _makeWheelSet(n, radius = 0.032, width = 0.03) {
    const group = new THREE.Group();
    const gap = width * 1.55;
    const total = gap * (n - 1);
    const digitMat = new THREE.MeshStandardMaterial({
      map: this.T.wheelAtlas,
      roughness: 0.55,
      emissive: 0xffffff,
      emissiveMap: this.T.wheelAtlas,
      emissiveIntensity: 0.3
    });
    const wheels = [];
    for (let i = 0; i < n; i++) {
      const w = new THREE.Group();
      w.position.x = -total / 2 + i * gap;
      const body = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 20), this.M.black);
      body.rotation.z = -PI / 2;
      w.add(body);
      w.add(new THREE.Mesh(makeDigitGeometry(radius, width), digitMat));
      group.add(w);
      wheels.push({ group: w, value: 0, counter: 0, target: 0 });
    }
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.3, radius * 0.3, total + width * 2.2, 10), this.M.steel);
    rod.rotation.z = -PI / 2;
    group.add(rod);
    const set = { group, wheels, radius, width };
    this.H.wheelSets.push(set);
    return set;
  }

  // ---------- 主室 ----------
  _buildMainRoom() {
    const M = this.M;
    const T = this.T;
    const H = this.H;
    const s = this.scene;

    this._wall(6.4, 0.1, 5.2, M.floor, 0, -0.05, 0, 2, 2);
    this._wall(6.4, 0.1, 5.2, M.ceiling, 0, 3.25, 0, 2, 2);
    this._wall(0.2, 3.2, 5.2, M.wall, -3.3, 1.6, 0);
    this._wall(0.2, 3.2, 5.2, M.wall, 3.3, 1.6, 0);
    // 南墙（预留防盗门洞）
    this._wall(2.7, 3.2, 0.2, M.wall, -1.85, 1.6, 2.7);
    this._wall(2.7, 3.2, 0.2, M.wall, 1.85, 1.6, 2.7);
    this._wall(1.0, 1.15, 0.2, M.wall, 0, 2.625, 2.7);

    this._collider('mainW', -3.6, -3.2, -2.7, 2.7);
    this._collider('mainE', 3.2, 3.6, -2.7, 2.7);
    this._collider('mainS', -3.6, 3.6, 2.6, 3.0);

    // --- 双管日光灯 ---
    this._box(1.34, 0.06, 0.34, M.steel, 0, 3.17, 0, { cast: false });
    const tubeGeo = new THREE.CylinderGeometry(0.018, 0.018, 1.2, 10);
    for (const z of [-0.075, 0.075]) {
      const t = new THREE.Mesh(tubeGeo, M.tube);
      t.rotation.z = PI / 2;
      t.position.set(0, 3.12, z);
      s.add(t);
    }
    H.tubeMat = M.tube;

    // --- 应急红灯 ---
    this._box(0.24, 0.12, 0.1, M.iron, 0, 2.98, 2.53, { cast: false });
    const emLens = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 10), M.emRed);
    emLens.position.set(0, 2.92, 2.48);
    s.add(emLens);
    H.emMat = M.emRed;

    // --- 东墙高窗 + 月光柱 ---
    const fr = (w, h, d, x, y, z) => this._box(w, h, d, M.woodDark, x, y, z, { cast: false });
    fr(0.06, 0.08, 1.5, 3.17, 2.87, 0);
    fr(0.06, 0.08, 1.5, 3.17, 2.03, 0);
    fr(0.06, 0.86, 0.08, 3.17, 2.45, 0.72);
    fr(0.06, 0.86, 0.08, 3.17, 2.45, -0.72);
    fr(0.05, 0.8, 0.04, 3.17, 2.45, 0);
    const sky = new THREE.Mesh(
      new THREE.PlaneGeometry(1.36, 0.78),
      new THREE.MeshBasicMaterial({ map: T.sky, toneMapped: false })
    );
    sky.rotation.y = -PI / 2;
    sky.position.set(3.185, 2.45, 0);
    s.add(sky);

    const a = new THREE.Vector3(3.12, 2.45, 0);
    const b = new THREE.Vector3(1.25, 0.05, 0.12);
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 1.02, a.distanceTo(b), 4, 1, true),
      new THREE.MeshBasicMaterial({
        map: T.shaft,
        color: 0x9fc0ff,
        transparent: true,
        opacity: 0.13,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false
      })
    );
    shaft.position.copy(a).add(b).multiplyScalar(0.5);
    shaft.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), a.clone().sub(b).normalize());
    s.add(shaft);

    // --- 中央阅览桌 ---
    const table = new THREE.Group();
    table.position.set(0, 0, 0);
    s.add(table);
    this._box(1.4, 0.05, 1.0, M.wood, 0, 0.76, 0, { parent: table });
    for (const [lx, lz] of [[-0.62, -0.42], [0.62, -0.42], [-0.62, 0.42], [0.62, 0.42]]) {
      this._box(0.07, 0.74, 0.07, M.woodDark, lx, 0.37, lz, { parent: table });
    }
    this._box(0.34, 0.06, 0.24, M.paper, -0.3, 0.81, 0.1, { parent: table });
    this._box(0.3, 0.05, 0.22, M.red, 0.28, 0.81, -0.15, { parent: table });
    this._box(0.22, 0.02, 0.3, M.paper, 0.1, 0.795, 0.25, { parent: table });
    this._collider('table', -0.72, 0.72, -0.52, 0.52);
    H.occluders.push(table);

    // --- 值班桌（东墙）---
    const desk = new THREE.Group();
    desk.position.set(2.85, 0, 0);
    s.add(desk);
    this._box(0.7, 0.04, 2.0, M.wood, 0, 0.78, 0, { parent: desk });
    this._box(0.66, 0.76, 0.04, M.wood, 0, 0.38, -0.96, { parent: desk });
    this._box(0.66, 0.76, 0.04, M.wood, 0, 0.38, 0.96, { parent: desk });
    this._box(0.04, 0.5, 1.9, M.woodDark, 0.33, 0.5, 0, { parent: desk });
    this._box(0.62, 0.52, 0.62, M.woodDark, -0.02, 0.42, -0.25, { parent: desk });
    this._collider('desk', 2.48, 3.2, -1.02, 1.02);
    H.occluders.push(desk);

    // 桌屉（需铜钥匙）
    const drawer = new THREE.Group();
    drawer.position.set(-0.335, 0.56, -0.25);
    desk.add(drawer);
    this._box(0.03, 0.2, 0.56, M.wood, 0, 0, 0, { parent: drawer });
    this._box(0.02, 0.03, 0.16, M.brass, -0.025, 0.03, 0, { parent: drawer });
    const keyhole = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.012, 12), M.brass);
    keyhole.rotation.z = PI / 2;
    keyhole.position.set(-0.018, -0.04, 0);
    drawer.add(keyhole);
    this._box(0.5, 0.02, 0.52, M.black, 0.26, -0.07, 0, { parent: drawer, cast: false });
    // 抽屉里的紫外线手电筒
    const uvItem = new THREE.Group();
    uvItem.position.set(0.2, -0.04, 0);
    drawer.add(uvItem);
    const uvBody = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.13, 14), M.black);
    uvBody.rotation.x = PI / 2;
    uvItem.add(uvBody);
    const uvLens = new THREE.Mesh(
      new THREE.CylinderGeometry(0.026, 0.02, 0.03, 14),
      new THREE.MeshBasicMaterial({ color: 0x7a3cff, toneMapped: false })
    );
    uvLens.rotation.x = PI / 2;
    uvLens.position.z = 0.08;
    uvItem.add(uvLens);
    uvItem.visible = false;
    H.deskDrawer = { group: drawer, item: uvItem, baseX: -0.335 };

    // 绿罩台灯
    const lamp = new THREE.Group();
    lamp.position.set(3.02, 0.8, -0.78);
    s.add(lamp);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.025, 18), M.iron);
    base.position.y = 0.012;
    lamp.add(base);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 10), M.brass);
    stem.position.y = 0.17;
    lamp.add(stem);
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.12, 0.11, 20, 1, true), M.lampGreen);
    shade.material.side = THREE.DoubleSide;
    shade.position.y = 0.34;
    lamp.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 8), M.bulb);
    bulb.position.y = 0.31;
    lamp.add(bulb);
    const lampLight = new THREE.PointLight(0xffcf8a, 1.1, 1.8, 1.6);
    lampLight.position.set(0, 0.28, 0);
    lamp.add(lampLight);

    // 三联密码盒
    const box = new THREE.Group();
    box.position.set(2.76, 0.8, -0.35);
    s.add(box);
    this._box(0.2, 0.11, 0.26, M.woodDark, 0, 0.055, 0, { parent: box });
    const boxLid = new THREE.Group();
    boxLid.position.set(0.1, 0.11, 0);
    box.add(boxLid);
    this._box(0.2, 0.025, 0.26, M.wood, -0.1, 0.0125, 0, { parent: boxLid });
    const boxWheels = this._makeWheelSet(3, 0.03, 0.028);
    boxWheels.group.position.set(-0.1, 0.06, 0);
    boxWheels.group.rotation.y = -PI / 2;
    box.add(boxWheels.group);
    H.deskBox = { group: box, lid: boxLid, wheels: boxWheels };

    // 老式转盘电话
    const phone = new THREE.Group();
    phone.position.set(2.9, 0.8, 0.2);
    s.add(phone);
    this._box(0.24, 0.07, 0.26, M.black, 0, 0.035, 0, { parent: phone });
    const wedge = this._box(0.22, 0.06, 0.24, M.black, 0.01, 0.09, 0, { parent: phone });
    wedge.rotation.z = -0.22;
    const dial = new THREE.Group();
    dial.position.set(-0.045, 0.125, 0);
    dial.lookAt(new THREE.Vector3(-0.045 - 0.45, 0.125 + 0.9, 0));
    phone.add(dial);
    const dialDisc = new THREE.Mesh(
      new THREE.CircleGeometry(0.085, 28),
      new THREE.MeshStandardMaterial({ map: T.dial, roughness: 0.5, transparent: true })
    );
    dial.add(dialDisc);
    const handset = new THREE.Group();
    handset.position.set(0.07, 0.16, 0);
    phone.add(handset);
    this._box(0.05, 0.035, 0.24, M.black, 0, 0, 0, { parent: handset });
    for (const z of [-0.1, 0.1]) {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.05, 14), M.black);
      cap.position.set(0, -0.02, z);
      handset.add(cap);
    }
    H.phone = { group: phone, dial: dialDisc, handset };

    // 值班登记簿
    const book = new THREE.Group();
    book.position.set(2.76, 0.8, 0.72);
    s.add(book);
    this._box(0.21, 0.03, 0.29, M.paper, 0, 0.015, 0, { parent: book });
    const cover = new THREE.Mesh(
      new THREE.PlaneGeometry(0.21, 0.29),
      new THREE.MeshStandardMaterial({ map: T.bookCover, roughness: 0.9 })
    );
    cover.rotation.x = -PI / 2;
    cover.rotation.z = PI / 2;
    cover.position.y = 0.031;
    book.add(cover);
    H.register = book;

    // --- 北墙三组铁皮档案柜 ---
    const mkCabinet = (letter, x, width) => {
      const g = new THREE.Group();
      g.position.set(x, 0, -2.29);
      s.add(g);
      this._box(width, 2.1, 0.48, M.cabinet, 0, 1.05, 0, { parent: g });
      const plate = new THREE.Mesh(
        new THREE.PlaneGeometry(0.2, 0.2),
        new THREE.MeshStandardMaterial({ map: T['plate' + letter], roughness: 0.85 })
      );
      plate.position.set(0, 1.99, 0.242);
      g.add(plate);
      const drawers = {};
      for (let i = 0; i < 3; i++) {
        const label = letter + '-' + ['下', '中', '上'][i];
        const dg = new THREE.Group();
        dg.position.set(0, 0.36 + i * 0.62, 0.24);
        g.add(dg);
        this._box(width - 0.08, 0.58, 0.03, new THREE.MeshStandardMaterial({ map: T.drawer(label), roughness: 0.62, metalness: 0.2 }), 0, 0, 0.015, {
          parent: dg
        });
        this._box(0.3, 0.035, 0.035, M.steel, 0, -0.19, 0.045, { parent: dg });
        drawers[3 - i] = { group: dg, id: letter + (3 - i), label };
      }
      return { group: g, drawers, letter, x, width };
    };
    H.cabA = mkCabinet('A', -2.4, 1.0);
    H.cabB = mkCabinet('B', 0, 1.1);
    H.cabC = mkCabinet('C', 1.55, 1.0);
    this._collider('cabA', -2.9, -1.9, -2.53, -2.05);
    this._collider('cabB', -0.55, 0.55, -2.53, -2.05);
    this._collider('cabC', 1.05, 2.05, -2.53, -2.05);
    H.occluders.push(H.cabA.group, H.cabB.group, H.cabC.group);
    // 地面金属滑轨
    this._box(2.6, 0.016, 0.04, M.steel, -0.65, 0.008, -2.16, { cast: false });
    this._box(2.6, 0.016, 0.04, M.steel, -0.65, 0.008, -2.44, { cast: false });

    // --- 西墙：保密守则海报 ---
    const poster = this._plane(0.9, 1.2, new THREE.MeshStandardMaterial({ map: T.poster, roughness: 0.9 }), -3.19, 1.6, -1.8, PI / 2);
    const posterUV = createUVDecal(T.posterUV, 0.9, 1.2, { color: 0x9dff6a, name: 'posterUV' });
    posterUV.position.set(-3.184, 1.6, -1.8);
    posterUV.rotation.y = PI / 2;
    s.add(posterUV);
    H.poster = poster;
    H.uvTargets.push({ id: 'poster', center: new THREE.Vector3(-3.18, 1.55, -1.8), mesh: posterUV });

    // --- 西墙：工具架 + 双卡录音机 ---
    const shelf = new THREE.Group();
    shelf.position.set(-2.975, 0, -0.3);
    s.add(shelf);
    for (const [px, pz] of [[-0.2, -0.68], [0.2, -0.68], [-0.2, 0.68], [0.2, 0.68]]) {
      this._box(0.04, 1.7, 0.04, M.iron, px, 0.85, pz, { parent: shelf });
    }
    for (const y of [0.35, 0.95, 1.6]) this._box(0.45, 0.03, 1.4, M.iron, 0, y, 0, { parent: shelf });
    this._box(0.3, 0.22, 0.36, M.paper, 0, 0.48, 0.3, { parent: shelf });
    this._box(0.28, 0.2, 0.3, M.red, 0, 0.47, -0.35, { parent: shelf });
    this._box(0.26, 0.24, 0.34, M.woodDark, 0, 1.74, 0.2, { parent: shelf });
    this._collider('shelf', -3.2, -2.72, -1.02, 0.42);
    H.occluders.push(shelf);

    const rec = new THREE.Group();
    rec.position.set(-2.93, 0.965, -0.3);
    s.add(rec);
    this._box(0.28, 0.22, 0.44, M.iron, 0, 0.11, 0, { parent: rec });
    const recFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.44, 0.22),
      new THREE.MeshStandardMaterial({ map: T.recorder, roughness: 0.6 })
    );
    recFace.rotation.y = PI / 2;
    recFace.position.set(0.141, 0.11, 0);
    rec.add(recFace);
    const tape = new THREE.Mesh(
      new THREE.BoxGeometry(0.006, 0.075, 0.115),
      new THREE.MeshStandardMaterial({ map: T.tape, roughness: 0.7 })
    );
    tape.position.set(0.145, 0.1, -0.105);
    tape.visible = false;
    rec.add(tape);
    const reelMat = new THREE.MeshBasicMaterial({ map: T.reel, transparent: true, toneMapped: false });
    const reels = [];
    for (const z of [-0.148, -0.062]) {
      const r = new THREE.Mesh(new THREE.CircleGeometry(0.028, 20), reelMat);
      r.rotation.y = PI / 2;
      r.position.set(0.15, 0.11, z);
      rec.add(r);
      reels.push(r);
    }
    H.recorder = { group: rec, tape, reels };

    // --- 西墙：铁皮备品箱 ---
    const chest = new THREE.Group();
    chest.position.set(-2.95, 0, 1.3);
    s.add(chest);
    this._box(0.5, 0.5, 1.0, M.cabinet, 0, 0.25, 0, { parent: chest });
    this._box(0.44, 0.01, 0.94, M.black, 0, 0.505, 0, { parent: chest, cast: false });
    const lid = new THREE.Group();
    lid.position.set(-0.25, 0.5, 0);
    chest.add(lid);
    this._box(0.5, 0.05, 1.0, M.cabinet, 0.25, 0.025, 0, { parent: lid });
    this._box(0.03, 0.04, 0.1, M.steel, 0.5, 0.02, 0, { parent: lid });
    const chestWheels = this._makeWheelSet(3, 0.034, 0.032);
    chestWheels.group.position.set(0.26, 0.32, 0);
    chestWheels.group.rotation.y = PI / 2;
    chest.add(chestWheels.group);
    const tapeItem = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.018, 0.075),
      new THREE.MeshStandardMaterial({ map: T.tape, roughness: 0.7 })
    );
    tapeItem.position.set(0, 0.52, -0.15);
    tapeItem.visible = false;
    chest.add(tapeItem);
    const fuseItem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.09, 14), M.ceramic);
    fuseItem.rotation.z = PI / 2;
    fuseItem.position.set(0, 0.525, 0.15);
    fuseItem.visible = false;
    chest.add(fuseItem);
    this._collider('chest', -3.2, -2.68, 0.78, 1.82);
    H.occluders.push(chest);
    H.supply = { group: chest, lid, wheels: chestWheels, tape: tapeItem, fuse: fuseItem };

    // --- 南墙：1998 挂历 ---
    const cal = this._plane(0.8, 1.0, new THREE.MeshStandardMaterial({ map: T.calendar, roughness: 0.92 }), 1.6, 1.55, 2.59, PI);
    const calRed = this._plane(
      0.8,
      1.0,
      new THREE.MeshBasicMaterial({
        map: T.calendarRed,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      }),
      1.6,
      1.55,
      2.585,
      PI
    );
    calRed.renderOrder = 15;
    H.calendar = { mesh: cal, red: calRed };

    // --- 南墙：照明总闸 ---
    const sw = new THREE.Group();
    sw.position.set(-1.2, 1.4, 2.57);
    s.add(sw);
    this._box(0.18, 0.24, 0.06, M.iron, 0, 0, 0, { parent: sw });
    const lever = new THREE.Group();
    lever.position.set(0, 0, -0.03);
    sw.add(lever);
    this._box(0.03, 0.1, 0.03, M.red, 0, 0.04, -0.02, { parent: lever });
    const swPlate = new THREE.Mesh(
      new THREE.PlaneGeometry(0.2, 0.075),
      new THREE.MeshStandardMaterial({ map: T.plateSwitch, roughness: 0.8 })
    );
    swPlate.rotation.y = PI;
    swPlate.position.set(0, 0.19, -0.031);
    sw.add(swPlate);
    H.lightSwitch = { group: sw, lever };

    // --- 南墙：防盗铁门 ---
    const doorMat = new THREE.MeshStandardMaterial({ map: T.door, roughness: 0.6, metalness: 0.3 });
    this._box(0.1, 2.15, 0.03, M.iron, -0.55, 1.075, 2.585, { cast: false });
    this._box(0.1, 2.15, 0.03, M.iron, 0.55, 1.075, 2.585, { cast: false });
    this._box(1.2, 0.1, 0.03, M.iron, 0, 2.1, 2.585, { cast: false });
    const hinge = new THREE.Group();
    hinge.position.set(0.5, 0, 2.62);
    s.add(hinge);
    this._box(1.0, 2.05, 0.05, doorMat, -0.5, 1.025, 0, { parent: hinge });
    const doorWheels = this._makeWheelSet(4, 0.034, 0.032);
    doorWheels.group.position.set(-0.5, 1.15, -0.035);
    doorWheels.group.rotation.y = PI;
    hinge.add(doorWheels.group);
    this._box(0.3, 0.05, 0.03, M.steel, -0.5, 0.92, -0.045, { parent: hinge });
    const doorKeyhole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.02, 14), M.brass);
    doorKeyhole.rotation.x = PI / 2;
    doorKeyhole.position.set(-0.5, 0.78, -0.035);
    hinge.add(doorKeyhole);
    const keyMesh = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.05, 0.03), M.brass);
    keyMesh.position.set(-0.5, 0.78, -0.06);
    keyMesh.visible = false;
    hinge.add(keyMesh);
    const lampMat = new THREE.MeshBasicMaterial({ color: 0xff2a1a, toneMapped: false });
    const doorLamp = new THREE.Mesh(new THREE.SphereGeometry(0.028, 14, 10), lampMat);
    doorLamp.position.set(-0.5, 1.5, -0.04);
    hinge.add(doorLamp);
    const plate = new THREE.Mesh(
      new THREE.PlaneGeometry(0.3, 0.088),
      new THREE.MeshStandardMaterial({ map: T.plate404, roughness: 0.7 })
    );
    plate.rotation.y = PI;
    plate.position.set(-0.5, 1.75, -0.027);
    hinge.add(plate);
    const doorLight = new THREE.PointLight(0xff2a1a, 0.5, 2.2, 1.5);
    doorLight.position.set(-0.5, 1.5, -0.25);
    hinge.add(doorLight);
    H.door = { hinge, leaf: hinge.children[0], wheels: doorWheels, lampMat, doorLight, keyMesh, keyhole: doorKeyhole };
    this._collider('doorBlock', -0.6, 0.6, 2.4, 2.6);

    const doorUV = createUVDecal(T.doorUV, 1.6, 2.5, { color: 0x9dff6a, name: 'doorUV' });
    doorUV.position.set(0, 1.25, 2.575);
    doorUV.rotation.y = PI;
    s.add(doorUV);
    H.uvTargets.push({ id: 'door', center: new THREE.Vector3(0, 2.25, 2.57), mesh: doorUV });

    // --- 门外走廊（晨光）---
    const corrMat = new THREE.MeshStandardMaterial({ color: 0xd8d0b8, roughness: 0.9 });
    this._box(3.0, 0.1, 2.6, corrMat, 0, -0.05, 3.95, { cast: false });
    this._box(3.0, 0.1, 2.6, corrMat, 0, 3.25, 3.95, { cast: false });
    this._box(0.1, 3.2, 2.6, corrMat, -1.5, 1.6, 3.95, { cast: false });
    this._box(0.1, 3.2, 2.6, corrMat, 1.5, 1.6, 3.95, { cast: false });
    const dawn = new THREE.Mesh(
      new THREE.PlaneGeometry(3.0, 3.2),
      new THREE.MeshBasicMaterial({ color: 0xffe6b8, toneMapped: false })
    );
    dawn.rotation.y = PI;
    dawn.position.set(0, 1.6, 5.2);
    s.add(dawn);
    const sun = new THREE.PointLight(0xffd9a0, 0, 12, 1.2);
    sun.position.set(0, 1.9, 4.4);
    s.add(sun);
    H.dawn = { sun, plane: dawn };

    // --- 特写机位 ---
    H.poses = {
      register: { pos: new THREE.Vector3(2.02, 1.45, 0.72), look: new THREE.Vector3(2.76, 0.82, 0.72) },
      deskBox: { pos: new THREE.Vector3(1.98, 0.93, -0.35), look: new THREE.Vector3(2.68, 0.86, -0.35) },
      phone: { pos: new THREE.Vector3(1.98, 1.3, 0.2), look: new THREE.Vector3(2.86, 0.9, 0.2) },
      poster: { pos: new THREE.Vector3(-1.5, 1.6, -1.8), look: new THREE.Vector3(-3.19, 1.6, -1.8) },
      cabA: { pos: new THREE.Vector3(-2.4, 1.35, -0.7), look: new THREE.Vector3(-2.4, 1.12, -2.05) },
      cabB: { pos: new THREE.Vector3(0, 1.35, -0.7), look: new THREE.Vector3(0, 1.12, -2.05) },
      cabC: { pos: new THREE.Vector3(1.55, 1.35, -0.7), look: new THREE.Vector3(1.55, 1.12, -2.05) },
      recorder: { pos: new THREE.Vector3(-1.65, 1.3, -0.3), look: new THREE.Vector3(-2.8, 1.08, -0.3) },
      supply: { pos: new THREE.Vector3(-1.5, 0.46, 1.3), look: new THREE.Vector3(-2.72, 0.32, 1.3) },
      supplyOpen: { pos: new THREE.Vector3(-1.75, 1.22, 1.3), look: new THREE.Vector3(-2.92, 0.5, 1.3) },
      door: { pos: new THREE.Vector3(0, 1.2, 1.05), look: new THREE.Vector3(0, 1.15, 2.6) },
      mirror: { pos: new THREE.Vector3(0, 1.5, -4.25), look: new THREE.Vector3(0, 1.5, -6.19) },
      scope: { pos: new THREE.Vector3(-0.62, 1.32, -4.75), look: new THREE.Vector3(-1.62, 0.98, -4.75) },
      breaker: { pos: new THREE.Vector3(0.92, 1.45, -4.4), look: new THREE.Vector3(2.0, 1.45, -4.4) }
    };
  }

  // ---------- 双室隔墙 ----------
  _buildDividingWall() {
    const M = this.M;
    this._wall(2.7, 3.2, 0.14, M.wall, -1.85, 1.6, -2.6);
    this._wall(2.7, 3.2, 0.14, M.wall, 1.85, 1.6, -2.6);
    this._wall(1.0, 1.2, 0.14, M.wall, 0, 2.6, -2.6);
    this._collider('divL', -3.6, -0.5, -2.75, -2.53);
    this._collider('divR', 0.5, 3.6, -2.75, -2.53);
    this._collider('doorway', -0.5, 0.5, -2.75, -2.53);
  }

  // ---------- 暗房 404-B ----------
  _buildDarkRoom() {
    const M = this.M;
    const T = this.T;
    const H = this.H;
    const s = this.scene;

    this._wall(4.2, 0.1, 3.6, M.darkFloor, 0, -0.05, -4.4, 2, 2);
    this._wall(4.2, 0.1, 3.6, M.ceiling, 0, 3.25, -4.4, 2, 2);
    this._wall(0.2, 3.2, 3.6, M.wall, -2.2, 1.6, -4.4);
    this._wall(0.2, 3.2, 3.6, M.wall, 2.2, 1.6, -4.4);
    this._wall(4.6, 3.2, 0.2, M.wall, 0, 1.6, -6.3);
    this._collider('darkW', -2.5, -2.1, -6.6, -2.6);
    this._collider('darkE', 2.1, 2.5, -6.6, -2.6);
    this._collider('darkN', -2.5, 2.5, -6.6, -6.2);

    // 暗红洗片安全灯
    const safety = new THREE.Mesh(new THREE.SphereGeometry(0.07, 14, 10), M.emRed);
    safety.position.set(0, 3.06, -4.4);
    s.add(safety);
    this._box(0.02, 0.14, 0.02, M.iron, 0, 3.16, -4.4, { cast: false });

    // --- 无线电监听台（西墙）---
    const ld = new THREE.Group();
    ld.position.set(-1.75, 0, -4.7);
    s.add(ld);
    this._box(0.7, 0.05, 1.8, M.wood, 0, 0.78, 0, { parent: ld });
    this._box(0.66, 0.76, 0.05, M.wood, 0, 0.38, -0.86, { parent: ld });
    this._box(0.66, 0.76, 0.05, M.wood, 0, 0.38, 0.86, { parent: ld });
    this._box(0.04, 0.5, 1.7, M.woodDark, -0.33, 0.5, 0, { parent: ld });
    this._collider('listenDesk', -2.1, -1.38, -5.62, -3.78);
    H.occluders.push(ld);

    // 隐藏抽屉
    const sDrawer = new THREE.Group();
    sDrawer.position.set(0.35, 0.62, 0.45);
    ld.add(sDrawer);
    this._box(0.03, 0.15, 0.52, M.woodDark, 0, 0, 0, { parent: sDrawer });
    this._box(0.02, 0.02, 0.2, M.brass, 0.025, 0, 0, { parent: sDrawer });
    this._box(0.3, 0.01, 0.46, M.black, -0.16, -0.06, 0, { parent: sDrawer, cast: false });
    const paperIn = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.14), M.paper);
    paperIn.rotation.x = -PI / 2;
    paperIn.position.set(-0.14, -0.05, 0.05);
    sDrawer.add(paperIn);
    H.scopeDrawer = { group: sDrawer, baseX: 0.35 };

    // CRT 示波器
    const scope = new THREE.Group();
    scope.position.set(-1.8, 0.805, -4.75);
    s.add(scope);
    this._box(0.36, 0.3, 0.36, M.iron, 0, 0.15, 0, { parent: scope });
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.2, 0.15),
      new THREE.MeshBasicMaterial({ map: T.scope.texture, toneMapped: false })
    );
    screen.rotation.y = PI / 2;
    screen.position.set(0.181, 0.17, -0.06);
    scope.add(screen);
    const knobMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.4 });
    const knobs = [];
    for (const y of [0.21, 0.11]) {
      const k = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.034, 0.03, 20), knobMat);
      k.rotation.z = -PI / 2;
      k.position.set(0.195, y, 0.11);
      scope.add(k);
      const ptr = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.004, 0.006), M.paper);
      ptr.position.set(-0.014, 0.017, 0);
      k.add(ptr);
      knobs.push(k);
    }
    H.scope = { group: scope, screen, knobs };

    // 监听台装饰：接收机、话筒
    this._box(0.3, 0.2, 0.34, M.iron, -1.85, 0.905, -5.25);
    this._box(0.2, 0.02, 0.26, M.black, -1.75, 0.815, -4.15);
    const mic = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.14, 12), M.black);
    mic.position.set(-1.62, 0.87, -4.2);
    s.add(mic);

    // --- 北墙：老挂镜 + 照片墙 ---
    const mirror = new THREE.Group();
    mirror.position.set(0, 1.5, -6.19);
    s.add(mirror);
    this._box(1.0, 0.8, 0.04, M.woodDark, 0, 0, -0.012, { parent: mirror });
    const mp = new THREE.Mesh(
      new THREE.PlaneGeometry(0.9, 0.7),
      new THREE.MeshStandardMaterial({ map: T.mirror, roughness: 0.25, metalness: 0.35 })
    );
    mp.position.z = 0.012;
    mirror.add(mp);
    const mirrorUV = createUVDecal(T.mirrorUV, 0.9, 0.7, { color: 0x9dff6a, name: 'mirrorUV' });
    mirrorUV.position.z = 0.02;
    mirror.add(mirrorUV);
    H.mirror = mirror;
    H.uvTargets.push({ id: 'mirror', center: new THREE.Vector3(0, 1.5, -6.17), mesh: mirrorUV });

    this._box(3.6, 0.008, 0.008, M.black, 0, 1.86, -6.19, { cast: false });
    const photoX = [-1.55, -1.05, 1.05, 1.55];
    photoX.forEach((x, i) => {
      const p = this._plane(0.3, 0.375, new THREE.MeshStandardMaterial({ map: T.photos[i], roughness: 0.85 }), x, 1.64, -6.185, 0);
      p.rotation.z = (i % 2 ? 1 : -1) * 0.04;
      this._box(0.02, 0.05, 0.02, M.woodDark, x, 1.83, -6.18, { cast: false });
    });
    const photoUV = createUVDecal(T.photoUV, 1.3, 0.65, { color: 0xff6a5a, name: 'photoUV' });
    photoUV.position.set(1.3, 1.0, -6.184);
    s.add(photoUV);
    H.uvTargets.push({ id: 'photo', center: new THREE.Vector3(1.3, 1.0, -6.18), mesh: photoUV });

    // --- 东墙：配电箱 ---
    const bb = new THREE.Group();
    bb.position.set(2.1, 1.45, -4.4);
    s.add(bb);
    this._box(0.06, 0.9, 0.7, M.iron, -0.03, 0, 0, { parent: bb });
    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(0.62, 0.82),
      new THREE.MeshStandardMaterial({ map: T.breakerPanel, roughness: 0.7 })
    );
    panel.rotation.y = -PI / 2;
    panel.position.set(-0.062, 0, 0);
    bb.add(panel);
    const switches = [];
    for (let i = 0; i < 4; i++) {
      const sw = new THREE.Group();
      sw.position.set(-0.065, 0.41 - ((159 + i * 92) / 640) * 0.82, 0.15);
      bb.add(sw);
      const lever = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.07, 0.034), M.black);
      lever.position.x = -0.02;
      sw.add(lever);
      const tip = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.02, 0.036), M.red);
      tip.position.set(-0.04, 0.03, 0);
      sw.add(tip);
      sw.rotation.z = -0.45;
      switches.push(sw);
    }
    const fuse = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.085, 14), M.ceramic);
    fuse.rotation.x = PI / 2;
    fuse.position.set(-0.085, 0.41 - (548 / 640) * 0.82, 0.15);
    fuse.visible = false;
    bb.add(fuse);
    const bbDoor = new THREE.Group();
    bbDoor.position.set(-0.06, 0, 0.35);
    bb.add(bbDoor);
    this._box(0.02, 0.9, 0.7, M.iron, 0, 0, -0.35, { parent: bbDoor });
    this._box(0.03, 0.06, 0.04, M.steel, -0.02, 0, -0.62, { parent: bbDoor });
    H.breaker = { group: bb, door: bbDoor, switches, fuse };

    // 暗房杂物
    const stool = new THREE.Group();
    stool.position.set(1.0, 0, -5.5);
    s.add(stool);
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.04, 18), M.woodDark);
    seat.position.y = 0.46;
    seat.castShadow = true;
    stool.add(seat);
    for (const [lx, lz] of [[-0.11, -0.11], [0.11, -0.11], [-0.11, 0.11], [0.11, 0.11]]) {
      this._box(0.03, 0.44, 0.03, M.iron, lx, 0.22, lz, { parent: stool });
    }
    this._collider('stool', 0.8, 1.2, -5.7, -5.3);
    this._box(0.5, 0.4, 0.4, M.woodDark, -1.0, 0.2, -5.85);
    this._collider('crate', -1.25, -0.75, -6.05, -5.65);
  }

  build() {
    this._buildMainRoom();
    this._buildDividingWall();
    this._buildDarkRoom();
    this.scene.updateMatrixWorld(true);
    for (const [mesh, u, v] of this._uvMeshes) this._worldUV(mesh, u, v);
    this.sceneMgr.addDust(this.T.dust, [
      { x0: -3.1, x1: 3.1, y0: 0.1, y1: 3.1, z0: -2.5, z1: 2.5, count: 240 },
      { x0: -2.0, x1: 2.0, y0: 0.1, y1: 3.1, z0: -6.1, z1: -2.7, count: 110 }
    ]);
    return this.H;
  }

  /** 滚轮平滑旋转（由主循环每帧调用） */
  animateWheels(dt) {
    for (const set of this.H.wheelSets) {
      for (const w of set.wheels) {
        const d = w.target - w.group.rotation.x;
        if (Math.abs(d) > 0.0005) w.group.rotation.x += d * Math.min(1, dt * 14);
      }
    }
  }

  setWheel(set, index, value) {
    const w = set.wheels[index];
    if (w.value === value) return false;
    w.counter += value - w.value;
    w.value = value;
    w.target = w.counter * ((PI * 2) / 10);
    return true;
  }
}
