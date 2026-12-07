// 交互系统：可交互对象注册表 + 射线拾取 + 悬停反馈
import * as THREE from 'three';

/**
 * 交互对象定义：
 * { id, label, maxDistance, enabled():boolean, onInteract(hit), inspect?:{pos,look} }
 */
export class InteractionSystem {
  constructor(camera, scene) {
    this.camera = camera;
    this.scene = scene;
    this.raycaster = new THREE.Raycaster();
    this.entries = [];
    this.occluders = [];
    this.hover = null;
    this.center = new THREE.Vector2(0, 0);
    this.pointer = new THREE.Vector2(0, 0);
    this.active = true;

    // 悬停高亮框（细线包围盒）
    this.box = new THREE.Box3();
    this.helper = new THREE.Box3Helper(this.box, new THREE.Color(0xd8f5c8));
    this.helper.material.transparent = true;
    this.helper.material.opacity = 0.55;
    this.helper.material.depthTest = false;
    this.helper.visible = false;
    this.helper.renderOrder = 30;
    scene.add(this.helper);
  }

  register(root, def) {
    root.userData.interactId = def.id;
    this.entries.push({ root, def });
    return def;
  }

  addOccluder(obj) {
    this.occluders.push(obj);
  }

  _findEntry(obj) {
    let o = obj;
    while (o) {
      if (o.userData && o.userData.interactId) {
        return this.entries.find((e) => e.def.id === o.userData.interactId) || null;
      }
      o = o.parent;
    }
    return null;
  }

  /** 从屏幕坐标（NDC）拾取 */
  pick(ndc) {
    if (!this.active) return null;
    this.raycaster.setFromCamera(ndc, this.camera);
    const roots = this.entries.map((e) => e.root);
    const hits = this.raycaster.intersectObjects(roots, true);
    let occl = null;
    for (const h of hits) {
      const entry = this._findEntry(h.object);
      if (!entry) continue;
      const def = entry.def;
      if (def.enabled && !def.enabled()) continue;
      if (h.distance > (def.maxDistance ?? 2.4)) continue;
      if (this.occluders.length) {
        if (!occl) occl = this.raycaster.intersectObjects(this.occluders, true);
        if (occl.length && occl[0].distance < h.distance - 0.08) continue;
      }
      return { entry, def, point: h.point, distance: h.distance, object: h.object };
    }
    return null;
  }

  setHover(hit) {
    const id = hit ? hit.def.id : null;
    const prev = this.hover ? this.hover.def.id : null;
    this.hover = hit;
    if (hit) {
      this.box.setFromObject(hit.entry.root);
      this.helper.visible = true;
    } else {
      this.helper.visible = false;
    }
    return id !== prev;
  }

  /** 漫游模式：每帧从屏幕中心射线检测 */
  update(mode) {
    if (mode !== 'explore') {
      if (this.mode !== mode) this.setHover(null);
      this.mode = mode;
      return null;
    }
    this.mode = mode;
    const hit = this.pick(this.center);
    this.setHover(hit);
    return hit;
  }

  /** 特写模式 / 触屏点击：按指针坐标悬停 */
  hoverAt(clientX, clientY, dom) {
    const r = dom.getBoundingClientRect();
    this.pointer.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    const hit = this.pick(this.pointer);
    this.setHover(hit);
    return hit;
  }

  /** 触发交互 */
  activate(ndc) {
    const hit = this.pick(ndc || this.center);
    if (!hit) return null;
    hit.def.onInteract(hit);
    return hit;
  }
}
