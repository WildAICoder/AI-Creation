// 碰撞与防卡死自动化测试
// 运行：node tests/collision.test.mjs
import assert from 'node:assert/strict';
import {
  PLAYER_RADIUS,
  getPlayableRects,
  insideAnyRect,
  overlapsAnyCollider,
  resolvePosition,
  stepMove
} from '../js/engine/Collision.js';

function makeColliders(darkroomOpen = false) {
  return [
    { name: 'mainW', x0: -3.6, x1: -3.2, z0: -2.7, z1: 2.7, enabled: true },
    { name: 'mainE', x0: 3.2, x1: 3.6, z0: -2.7, z1: 2.7, enabled: true },
    { name: 'mainS', x0: -3.6, x1: 3.6, z0: 2.6, z1: 3.0, enabled: true },
    { name: 'table', x0: -0.72, x1: 0.72, z0: -0.52, z1: 0.52, enabled: true },
    { name: 'desk', x0: 2.48, x1: 3.2, z0: -1.02, z1: 1.02, enabled: true },
    { name: 'cabA', x0: -2.9, x1: -1.9, z0: -2.53, z1: -2.05, enabled: true },
    {
      name: 'cabB',
      x0: darkroomOpen ? -1.8 : -0.55,
      x1: darkroomOpen ? -0.7 : 0.55,
      z0: -2.53,
      z1: -2.05,
      enabled: true
    },
    { name: 'cabC', x0: 1.05, x1: 2.05, z0: -2.53, z1: -2.05, enabled: true },
    { name: 'shelf', x0: -3.2, x1: -2.72, z0: -1.02, z1: 0.42, enabled: true },
    { name: 'chest', x0: -3.2, x1: -2.68, z0: 0.78, z1: 1.82, enabled: true },
    { name: 'doorBlock', x0: -0.6, x1: 0.6, z0: 2.4, z1: 2.6, enabled: true },
    { name: 'divL', x0: -3.6, x1: -0.5, z0: -2.75, z1: -2.53, enabled: true },
    { name: 'divR', x0: 0.5, x1: 3.6, z0: -2.75, z1: -2.53, enabled: true },
    { name: 'doorway', x0: -0.5, x1: 0.5, z0: -2.75, z1: -2.53, enabled: !darkroomOpen },
    { name: 'darkW', x0: -2.5, x1: -2.1, z0: -6.6, z1: -2.6, enabled: true },
    { name: 'darkE', x0: 2.1, x1: 2.5, z0: -6.6, z1: -2.6, enabled: true },
    { name: 'darkN', x0: -2.5, x1: 2.5, z0: -6.6, z1: -6.2, enabled: true },
    { name: 'listenDesk', x0: -2.1, x1: -1.38, z0: -5.62, z1: -3.78, enabled: true },
    { name: 'stool', x0: 0.8, x1: 1.2, z0: -5.7, z1: -5.3, enabled: true },
    { name: 'crate', x0: -1.25, x1: -0.75, z0: -6.05, z1: -5.65, enabled: true }
  ];
}

const tests = [];
function test(name, fn) {
  tests.push([name, fn]);
}

function assertValidPos(p, colliders, msg = '') {
  const rects = getPlayableRects(colliders, PLAYER_RADIUS);
  assert.ok(Number.isFinite(p.x) && Number.isFinite(p.z), `${msg} 坐标必须为有限数`);
  assert.ok(insideAnyRect(p.x, p.z, rects), `${msg} 必须在合法室内区域内: (${p.x}, ${p.z})`);
  assert.equal(
    overlapsAnyCollider(p.x, p.z, colliders, PLAYER_RADIUS),
    false,
    `${msg} 不应与任何碰撞盒重叠: (${p.x}, ${p.z})`
  );
}

test('沿南墙、备品箱、货架、值班桌对角线行走不发生跨轴瞬移', () => {
  const colliders = makeColliders(true);
  const paths = [
    { start: { x: -2.0, z: 2.25 }, dx: 0.05, dz: 0.05, label: '南墙' },
    { start: { x: -2.35, z: 1.3 }, dx: -0.05, dz: -0.05, label: '备品箱->货架' },
    { start: { x: 2.15, z: 0.0 }, dx: 0.05, dz: -0.05, label: '值班桌' },
    { start: { x: -1.5, z: -5.85 }, dx: -0.05, dz: -0.05, label: '暗房角落' }
  ];
  for (const cfg of paths) {
    const p = { ...cfg.start };
    for (let i = 0; i < 60; i++) {
      const ox = p.x;
      const oz = p.z;
      stepMove(p, cfg.dx, cfg.dz, colliders);
      const jump = Math.hypot(p.x - ox, p.z - oz);
      assert.ok(jump <= 0.25, `${cfg.label} 单步不应发生瞬移: ${jump}`);
      assertValidPos(p, colliders, cfg.label);
    }
  }
});

test('500 次随机漫游 100 万步全程零穿墙、零瞬移、零卡出房间', () => {
  for (const open of [false, true]) {
    const colliders = makeColliders(open);
    for (let trial = 0; trial < 250; trial++) {
      const p = open && trial % 2 === 1 ? { x: 0, z: -4.0 } : { x: 0, z: 1.5 };
      let ang = ((trial * 1.618) % 1) * Math.PI * 2;
      for (let step = 0; step < 2000; step++) {
        if (step % 23 === 0) ang = ((trial * 31 + step * 17) % 360) * (Math.PI / 180);
        const dx = Math.cos(ang) * 0.16;
        const dz = Math.sin(ang) * 0.16;
        const ox = p.x;
        const oz = p.z;
        stepMove(p, dx, dz, colliders);
        const moved = Math.hypot(p.x - ox, p.z - oz);
        assert.ok(moved <= 0.35, `trial=${trial} step=${step} 发生异常跳跃 ${moved}`);
        assertValidPos(p, colliders, `open=${open} trial=${trial} step=${step}`);
      }
    }
  }
});

test('能丝滑穿过 404-B 门洞往返双室', () => {
  const colliders = makeColliders(true);
  const p = { x: 0.15, z: -1.8 };
  for (let i = 0; i < 40; i++) {
    stepMove(p, -0.02, -0.08, colliders);
    assertValidPos(p, colliders, '进入暗房');
  }
  assert.ok(p.z < -3.5, `应顺利走进暗房: z=${p.z}`);
  for (let i = 0; i < 50; i++) {
    stepMove(p, 0.02, 0.08, colliders);
    assertValidPos(p, colliders, '返回主室');
  }
  assert.ok(p.z > -1.8, `应顺利返回主室: z=${p.z}`);
});

test('意外陷入柜体/墙体/房间外时自动恢复到合法可站立空间', () => {
  const colliders = makeColliders(true);
  const trappedPoints = [
    { x: -1.2, z: -2.2 }, // 原 B 柜滑动覆盖区
    { x: -3.88, z: -3.03 }, // 原瞬移点（外墙黑区）
    { x: 3.9, z: 2.9 }, // 东南墙外
    { x: 0, z: 0 }, // 中央阅览桌内部
    { x: 2.85, z: 0 }, // 值班桌内部
    { x: -2.9, z: 1.3 }, // 备品箱内部
    { x: -1.75, z: -4.7 }, // 监听台内部
    { x: 0.8, z: -2.05 }, // B 柜与 C 柜窄缝夹逼点
    { x: -3.05, z: -2.25 }, // 西墙与 A 柜窄缝夹逼点
    { x: -2.9, z: 0.6 } // 货架与备品箱窄缝夹逼点
  ];
  for (const pt of trappedPoints) {
    const p = { ...pt };
    resolvePosition(p, colliders);
    assertValidPos(p, colliders, `恢复点(${pt.x},${pt.z})`);
  }
});

let failed = 0;
for (const [name, fn] of tests) {
  try {
    fn();
    console.log(`  ✓ ${name}`);
  } catch (e) {
    failed++;
    console.log(`  ✗ ${name}\n      ${e.message}`);
  }
}
console.log(`\n${tests.length - failed}/${tests.length} 通过`);
process.exit(failed ? 1 : 0);
