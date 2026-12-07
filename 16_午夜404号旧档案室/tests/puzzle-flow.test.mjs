// 谜题状态机与零死锁逻辑自动化测试
// 运行：node tests/puzzle-flow.test.mjs
import assert from 'node:assert/strict';
import { GameState, CODES, STEPS } from '../js/game/GameState.js';
import { Inventory } from '../js/game/Inventory.js';

const results = [];
function test(name, fn) {
  try {
    fn();
    results.push([true, name]);
  } catch (e) {
    results.push([false, name, e.message]);
  }
}

function advance(s) {
  switch (s.currentStep().key) {
    case 'light':
      s.toggleMainLight();
      s.readCalendar();
      break;
    case 'deskBox':
      s.tryDeskBox(CODES.DESK_BOX);
      break;
    case 'uv':
      s.tryDrawer();
      s.takeUV();
      break;
    case 'poster':
      s.readPoster(true);
      break;
    case 'phone':
      s.tryPhone(CODES.PHONE);
      break;
    case 'cabinet':
      CODES.CABINET_SEQ.forEach((id) => s.pressLatch(id));
      break;
    case 'mirror':
      s.readMirror(true);
      break;
    case 'supply':
      s.trySupply(CODES.SUPPLY);
      s.takeTape();
      s.takeFuse();
      break;
    case 'tape':
      s.takeTape();
      s.playTape();
      break;
    case 'scope':
      s.setScope(CODES.SCOPE_FREQ, CODES.SCOPE_PHASE);
      s.takeDrawerItems();
      break;
    case 'breaker':
      s.insertFuse();
      CODES.BREAKERS.forEach((v, i) => {
        if (s.flags.breakers[i] !== v) s.toggleBreaker(i);
      });
      break;
    case 'doorCode':
      s.readDoorFrame(true);
      break;
    case 'exit':
      s.insertMasterKey();
      s.tryDoor(CODES.DOOR);
      break;
    default:
      throw new Error('未知阶段');
  }
}

// ---------- 1. 越级操作拦截 ----------
test('越级操作全部被拦截（零死锁前提）', () => {
  const inv = new Inventory();
  const s = new GameState(inv);
  assert.equal(s.tryDrawer().reason, 'locked', '无钥匙不可开抽屉');
  assert.equal(s.tryDeskBox('000').ok, false, '密码盒错误密码不可开');
  assert.equal(s.tryPhone('0000').ok, false, '错误号码不可拨通');
  assert.equal(s.pressLatch('A1').reason, 'locked', '未拨通电话暗扣锁死');
  assert.equal(s.trySupply('000').ok, false);
  assert.equal(s.playTape().reason, 'notape');
  assert.equal(s.takeDrawerItems().ok, false, '未调准不可取暗格物品');
  assert.equal(s.setScope(74, 3).locked, true, '示波器本身可调（不依赖前置）');
  assert.equal(s.insertFuse().reason, 'nofuse');
  assert.equal(s.toggleBreaker(0).ok, false, '未装保险丝不可合闸');
  assert.equal(s.insertMasterKey().reason, 'nokey');
  assert.equal(s.tryDoor(CODES.DOOR).reason, 'nopower', '未供电大门不可开');
  assert.equal(s.readCalendar().revealed, false, '主灯亮时挂历不显影');
  assert.equal(s.readMirror(true).revealed, true, '显影判定由 UV 光照驱动');
});

// ---------- 2. 八步正序完整通关 ----------
test('8 步正序完整通关（含道具消耗与暗房解锁）', () => {
  const inv = new Inventory();
  const s = new GameState(inv);
  const events = [];
  s.on('solved', (e) => events.push(e.step));

  // Step 1：关主灯 → 应急红光 → 挂历 174
  s.toggleMainLight();
  assert.equal(s.flags.mainLightOn, false);
  assert.equal(s.readCalendar().revealed, true);
  assert.ok(s.clues.some((c) => c.id === 'calendar'));

  // Step 1b：密码盒 174
  assert.equal(s.tryDeskBox('174').ok, true);
  assert.ok(inv.has('desk_key'));
  assert.ok(inv.hasDoc('note'));
  assert.equal(s.tryDeskBox('174').reason, 'already');

  // Step 2：抽屉 → UV 手电
  assert.equal(s.tryDrawer().ok, true);
  assert.equal(inv.has('desk_key'), false, '钥匙应被消耗');
  assert.equal(s.takeUV().ok, true);
  assert.ok(inv.has('uv_light'));

  // Step 2b：海报荧光 4048
  assert.equal(s.readPoster(true).revealed, true);

  // Step 3：拨号 4048
  assert.equal(s.tryPhone('4048').ok, true);
  assert.equal(s.tryPhone('4048').reason, 'already');

  // Step 4：铁皮柜暗扣序列（含错序复位）
  assert.equal(s.pressLatch('A1').ok, true);
  assert.equal(s.pressLatch('A2').reason, 'wrong', '错序应复位');
  assert.equal(s.flags.cabinetProgress, 0);
  assert.equal(s.pressLatch('A1').ok, true);
  assert.equal(s.pressLatch('C3').ok, true);
  assert.equal(s.pressLatch('A3').ok, true);
  const done = s.pressLatch('B2');
  assert.equal(done.complete, true);
  assert.equal(s.flags.darkroomOpen, true, '暗房应解锁');
  assert.equal(s.pressLatch('A1').reason, 'done');

  // Step 5：挂镜镜像 925 → 529
  assert.equal(s.readMirror(true).revealed, true);
  assert.equal(s.trySupply('529').ok, true);
  assert.equal(s.takeTape().ok, true);
  assert.equal(s.takeFuse().ok, true);

  // Step 6：磁带
  assert.equal(s.playTape().ok, true);
  assert.equal(inv.has('tape_1998'), false, '磁带应被消耗');

  // Step 7A：示波器 74 / 3
  assert.equal(s.setScope(74, 2).locked, false);
  assert.equal(s.setScope(73, 3).locked, false);
  assert.equal(s.setScope(74, 3).locked, true);
  assert.equal(s.flags.scopeTuned, true);
  assert.equal(s.takeDrawerItems().ok, true);
  assert.ok(inv.has('master_key'));
  assert.ok(inv.hasDoc('wiring'));
  assert.ok(inv.hasDoc('truth'));

  // Step 7B：配电箱
  assert.equal(s.insertFuse().ok, true);
  assert.equal(inv.has('ceramic_fuse'), false, '保险丝应被消耗');
  assert.equal(s.toggleBreaker(0).value, 1);
  assert.equal(s.toggleBreaker(1).value, 1);
  assert.equal(s.toggleBreaker(1).value, 0);
  assert.equal(s.toggleBreaker(2).value, 1);
  assert.equal(s.flags.doorPowered, false, '未全部正确不应通电');
  assert.equal(s.toggleBreaker(3).value, 1);
  assert.equal(s.flags.doorPowered, true, '开-关-开-开 应通电');

  // Step 8：门楣 2340 + 钥匙
  assert.equal(s.readDoorFrame(true).revealed, true);
  assert.equal(s.tryDoor('2340').reason, 'nokey');
  assert.equal(s.insertMasterKey().ok, true);
  assert.equal(inv.has('master_key'), false);
  assert.equal(s.tryDoor('0000').reason, 'code');
  assert.equal(s.tryDoor('2340').ok, true);
  assert.equal(s.flags.escaped, true);
  assert.ok(s.endTime > 0, '通关应记录结束时间');
  assert.deepEqual(events, ['deskBox', 'uv', 'phone', 'cabinet', 'supply', 'tape', 'scope', 'drawer', 'breaker', 'exit']);
});

// ---------- 3. 供电可被切断 ----------
test('拨错开关会切断电磁锁供电', () => {
  const inv = new Inventory();
  const s = new GameState(inv);
  s.inv.add('ceramic_fuse');
  s.insertFuse();
  CODES.BREAKERS.forEach((v, i) => {
    if (s.flags.breakers[i] !== v) s.toggleBreaker(i);
  });
  assert.equal(s.flags.doorPowered, true);
  s.toggleBreaker(1);
  assert.equal(s.flags.doorPowered, false, '关掉第 2 路应断电');
  s.toggleBreaker(1);
  assert.equal(s.flags.doorPowered, true);
});

// ---------- 4. 三段式提示覆盖全阶段 ----------
test('三段式提示在全部 13 个阶段均给出精准提示', () => {
  const inv = new Inventory();
  const s = new GameState(inv);
  const seen = [];
  for (let i = 0; i < STEPS.length; i++) {
    const key = s.currentStep().key;
    seen.push(key);
    const h1 = s.getHint(1);
    const h2 = s.getHint(2);
    const h3 = s.getHint(3);
    assert.equal(h1.step, key);
    assert.equal(h1.level, 1);
    assert.equal(h3.level, 3);
    assert.ok(h1.text.length > 4 && h2.text.length > 4 && h3.text.length > 4, `${key} 提示不应为空`);
    assert.notEqual(h1.text, h2.text, `${key} 三级提示应递进`);
    assert.notEqual(h2.text, h3.text, `${key} 三级提示应递进`);
    assert.ok(s.objective().length > 4);
    advance(s);
  }
  assert.equal(s.flags.escaped, true, '按提示推进应能通关');
  const uniq = new Set(seen);
  assert.equal(uniq.size, STEPS.length, '每个阶段都应被提示引擎覆盖');
});

// ---------- 5. 评级 ----------
test('评级逻辑 S / A / B', () => {
  const inv = new Inventory();
  const s = new GameState(inv);
  s.startTime = Date.now() - 10 * 60 * 1000;
  s.hintsUsed = 0;
  assert.equal(s.rating(), 'S');
  s.hintsUsed = 5;
  assert.equal(s.rating(), 'A');
  s.hintsUsed = 9;
  assert.equal(s.rating(), 'B');
  s.hintsUsed = 0;
  s.startTime = Date.now() - 40 * 60 * 1000;
  assert.equal(s.rating(), 'B');
  s.startTime = Date.now() - 30 * 60 * 1000;
  assert.equal(s.rating(), 'A');
});

// ---------- 6. 线索手记去重 ----------
test('线索手记自动记录且不重复', () => {
  const inv = new Inventory();
  const s = new GameState(inv);
  let n = 0;
  s.on('clue', () => n++);
  s.addClue('a', 'A', 'x');
  s.addClue('a', 'A', 'x');
  assert.equal(n, 1);
  assert.equal(s.clues.length, 1);
});

// ---------- 输出 ----------
let failed = 0;
for (const [ok, name, msg] of results) {
  if (ok) {
    console.log(`  ✓ ${name}`);
  } else {
    failed++;
    console.log(`  ✗ ${name}\n      ${msg}`);
  }
}
console.log(`\n${results.length - failed}/${results.length} 通过`);
process.exit(failed ? 1 : 0);
