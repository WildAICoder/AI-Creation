// 纯 2D 圆-AABB 碰撞求解与双室边界约束（无 DOM / Three.js 依赖，可在 Node 直接测试）

export const PLAYER_RADIUS = 0.28;

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

/** 获取当前合法的可站立室内矩形（保证玩家永远不会穿墙或掉出房间外） */
export function getPlayableRects(colliders, radius = PLAYER_RADIUS) {
  const doorway = colliders.find((c) => c.name === 'doorway');
  const doorwayOpen = doorway ? doorway.enabled === false : false;
  const rects = [{ x0: -3.2 + radius, x1: 3.2 - radius, z0: -2.53, z1: 2.6 - radius }];
  if (doorwayOpen) {
    rects.push(
      { x0: -0.5 + radius, x1: 0.5 - radius, z0: -2.75, z1: -2.53 },
      { x0: -2.1 + radius, x1: 2.1 - radius, z0: -6.2 + radius, z1: -2.75 }
    );
  }
  return rects;
}

export function insideAnyRect(x, z, rects) {
  for (const r of rects) {
    if (x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1) return true;
  }
  return false;
}

export function overlapsAnyCollider(x, z, colliders, radius = PLAYER_RADIUS) {
  const r2 = (radius - 1e-4) * (radius - 1e-4);
  for (const c of colliders) {
    if (c.enabled === false) continue;
    const qx = clamp(x, c.x0, c.x1);
    const qz = clamp(z, c.z0, c.z1);
    const vx = x - qx;
    const vz = z - qz;
    if (vx * vx + vz * vz < r2) return true;
  }
  return false;
}

/** 将玩家位置投影到最近的合法室内区域 */
export function clampToRooms(p, rects) {
  if (insideAnyRect(p.x, p.z, rects)) return false;
  let bestD2 = Infinity;
  let bx = p.x;
  let bz = p.z;
  for (const r of rects) {
    const cx = clamp(p.x, r.x0, r.x1);
    const cz = clamp(p.z, r.z0, r.z1);
    const d2 = (p.x - cx) * (p.x - cx) + (p.z - cz) * (p.z - cz);
    if (d2 < bestD2) {
      bestD2 = d2;
      bx = cx;
      bz = cz;
    }
  }
  p.x = bx;
  p.z = bz;
  return true;
}

/**
 * 圆 vs AABB 碰撞求解 + 室内区域强制约束：
 * 彻底杜绝浮点边界跨轴瞬移、窄缝夹角卡死、穿墙掉出房间外等问题
 */
export function resolvePosition(p, colliders, radius = PLAYER_RADIUS) {
  const rects = getPlayableRects(colliders, radius);
  const r2 = radius * radius;
  const eps = 1e-5;

  for (let iter = 0; iter < 16; iter++) {
    let changed = false;
    for (const c of colliders) {
      if (c.enabled === false) continue;
      const qx = clamp(p.x, c.x0, c.x1);
      const qz = clamp(p.z, c.z0, c.z1);
      const vx = p.x - qx;
      const vz = p.z - qz;
      const d2 = vx * vx + vz * vz;
      if (d2 >= r2) continue;

      changed = true;
      if (d2 > 1e-10) {
        const d = Math.sqrt(d2);
        const push = radius - d + eps;
        p.x += (vx / d) * push;
        p.z += (vz / d) * push;
      } else {
        // 圆心意外落入碰撞盒内部：优先选择既在房间内又无其他碰撞的最近出口
        const candidates = [
          { x: c.x0 - radius - eps, z: p.z, dist: p.x - c.x0 },
          { x: c.x1 + radius + eps, z: p.z, dist: c.x1 - p.x },
          { x: p.x, z: c.z0 - radius - eps, dist: p.z - c.z0 },
          { x: p.x, z: c.z1 + radius + eps, dist: c.z1 - p.z }
        ].sort((a, b) => a.dist - b.dist);

        const clear =
          candidates.find(
            (pt) => insideAnyRect(pt.x, pt.z, rects) && !overlapsAnyCollider(pt.x, pt.z, colliders, radius)
          ) || candidates.find((pt) => insideAnyRect(pt.x, pt.z, rects));

        if (clear) {
          p.x = clear.x;
          p.z = clear.z;
        } else {
          p.x = 0;
          p.z = 1.5;
        }
      }
    }
    if (clampToRooms(p, rects)) changed = true;
    if (!changed) break;
  }

  // 若仍处于两个相邻碰撞盒的窄缝夹逼中，径向搜寻最近无碰撞位置脱困
  if (!insideAnyRect(p.x, p.z, rects) || overlapsAnyCollider(p.x, p.z, colliders, radius)) {
    for (let dist = 0.04; dist <= 0.85; dist += 0.04) {
      for (let k = 0; k < 16; k++) {
        const ang = (k / 16) * Math.PI * 2;
        const tx = p.x + Math.cos(ang) * dist;
        const tz = p.z + Math.sin(ang) * dist;
        if (insideAnyRect(tx, tz, rects) && !overlapsAnyCollider(tx, tz, colliders, radius)) {
          p.x = tx;
          p.z = tz;
          return;
        }
      }
    }
    p.x = 0;
    p.z = p.z < -2.6 && rects.length > 1 ? -3.5 : 1.5;
  }
}

/** 分步移动（防高帧间隔穿薄墙） */
export function stepMove(p, dx, dz, colliders, radius = PLAYER_RADIUS, maxSubstep = 0.08) {
  const dist = Math.hypot(dx, dz);
  const steps = Math.max(1, Math.ceil(dist / maxSubstep));
  const sx = dx / steps;
  const sz = dz / steps;
  for (let i = 0; i < steps; i++) {
    p.x += sx;
    p.z += sz;
    resolvePosition(p, colliders, radius);
  }
}
