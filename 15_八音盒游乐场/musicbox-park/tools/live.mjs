// Drives the real (non-capture) page: start button, captions, HUD buttons, ride and photo picking.
//   node tools/live.mjs [--url ...] [--out shots] [--timeout ms]
// Software GL renders about one frame a second, so the timeline part runs in a small viewport and
// every caption change is recorded in-page; the test asserts on that log rather than on wall-clock waits.
// Clicks on the 3D view are dispatched as pointer events inside the page: with a one-second frame
// time a real mouse click can be longer than the picker's 600 ms press window.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : def;
};
const url = opt('url', 'http://127.0.0.1:5173/?debug');
const out = opt('out', 'shots');
const timeout = Number(opt('timeout', 120000));
const edge = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
].find((p) => fs.existsSync(p));

fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: edge,
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
    '--enable-webgl', '--autoplay-policy=no-user-gesture-required'],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const problems = [];
page.on('console', (m) => {
  if (['error', 'warning'].includes(m.type()) && !m.text().includes('GL Driver')) {
    problems.push(`[page ${m.type()}] ${m.text()}`);
  }
});
// synthetic pointer events have no active pointer, so OrbitControls' setPointerCapture throws
page.on('pageerror', (e) => {
  if (!e.message.includes('setPointerCapture')) problems.push(`[pageerror] ${e.message}`);
});

const snap = async (name) => {
  const file = path.join(out, `${name}.png`);
  await page.screenshot({ path: file });
  console.log(file);
};
const recordCaptions = () => page.evaluate(() => {
  const el = document.querySelector('#caption');
  const log = (window.__caps = []);
  const push = () => log.push({ at: performance.now(), text: el.textContent, shown: el.classList.contains('show') });
  new MutationObserver(push).observe(el, { childList: true, characterData: true, subtree: true, attributes: true });
});
const readCaptions = () => page.evaluate(() => window.__caps.map((c) => ({ ...c })));
const captionHidden = () => page.waitForFunction(
  () => !document.querySelector('#caption').classList.contains('show'),
  null,
  { timeout, polling: 200 },
);
const captionIs = (text) => page.waitForFunction(
  (s) => document.querySelector('#caption').textContent === s && document.querySelector('#caption').classList.contains('show'),
  text,
  { timeout, polling: 200 },
);
const hasClass = (sel, cls) => page.waitForFunction(
  ([s, c]) => document.querySelector(s).classList.contains(c),
  [sel, cls],
  { timeout, polling: 200 },
);
const lacksClass = (sel, cls) => page.waitForFunction(
  ([s, c]) => !document.querySelector(s).classList.contains(c),
  [sel, cls],
  { timeout, polling: 200 },
);
const click3d = (name) => page.evaluate((n) => {
  const [x, y] = window.__mb.screenOf(n);
  const c = document.querySelector('canvas');
  const o = { clientX: x, clientY: y, bubbles: true };
  c.dispatchEvent(new PointerEvent('pointerdown', o));
  c.dispatchEvent(new PointerEvent('pointerup', o));
  return [Math.round(x), Math.round(y)];
}, name);

await page.goto(url, { waitUntil: 'load' });
await page.waitForFunction(() => window.__mb && window.__mb.ready, null, { timeout: 180000 });
await page.waitForTimeout(1500);
await snap('live-0-idle');

await page.setViewportSize({ width: 640, height: 400 });
await page.waitForTimeout(800);
await recordCaptions();
const t0 = Date.now();
await page.click('#start');
const at = () => `${((Date.now() - t0) / 1000).toFixed(1)}s`;

let failed = null;
const check = (ok, what) => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`);
  if (!ok) failed = failed || what;
};
try {
  await captionIs('发条上弦……');
  await captionHidden();
  console.log(`caption hidden @ ${at()}`);
  const caps = await readCaptions();
  const seq = caps.map((c) => `${c.shown ? 'show' : 'hide'} ${c.text}`);
  const want = ['show 发条上弦……', 'show 盒盖缓缓开启', 'show 《童话镇》 · 八音盒', 'show 圣诞游乐园 · 六项游乐设施', 'hide 圣诞游乐园 · 六项游乐设施'];
  check(seq.length === want.length && seq.every((s, i) => s === want[i]), `caption sequence: ${seq.join(' | ')}`);
} catch (err) {
  failed = err.message.split('\n')[0];
}

await page.setViewportSize({ width: 1280, height: 800 });
await page.waitForTimeout(1200);
try {
  await page.click('[data-act="night"]');
  await page.waitForTimeout(3000);
  await snap('live-5-night');
  await page.click('[data-view="park"]');
  await page.waitForTimeout(2500);
  await snap('live-6-park');
  await page.click('[data-act="sound"]');

  // a ride: the Ferris wheel hub
  const [fx, fy] = await click3d('ANIM_ferris');
  await hasClass('#ride', 'show');
  const ride = await page.evaluate(() => ({
    name: document.querySelector('#ride-name').textContent,
    desc: document.querySelector('#ride-desc').textContent,
  }));
  check(ride.name === '摩天轮', `ride card at (${fx}, ${fy}): ${ride.name} — ${ride.desc}`);
  await page.waitForTimeout(14000);
  await snap('live-7-ride');

  await page.click('#ride-back');
  await lacksClass('#ride', 'show');
  await page.waitForTimeout(10000);
  await snap('live-8-back');

  // a photo in the lid
  await page.click('[data-view="album"]');
  await page.waitForTimeout(4000);
  const [px, py] = await click3d('photo:2');
  await hasClass('#lightbox', 'show');
  const photo = await page.evaluate(() => ({
    src: document.querySelector('#lightbox-img').getAttribute('src'),
    cap: document.querySelector('#lightbox-cap').textContent,
  }));
  check(!!photo.src && photo.cap.length > 0, `lightbox at (${px}, ${py}): ${photo.cap} ${photo.src}`);
  await page.waitForTimeout(1500);
  await snap('live-9-photo');
  await page.keyboard.press('Escape');
  await lacksClass('#lightbox', 'show');
  console.log('escape closes the lightbox');

  await page.click('[data-view="top"]');
  await page.waitForTimeout(2500);
  await snap('live-10-top');

  await page.setViewportSize({ width: 640, height: 400 });
  await page.click('[data-act="replay"]');
  await captionIs('发条上弦……');
  console.log(`replay -> caption "发条上弦……" @ ${at()}`);
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.waitForTimeout(1500);
  await snap('live-11-replay');
  console.log('night button after replay:', await page.getAttribute('[data-act="night"]', 'class'));
} catch (err) {
  failed = failed || err.message.split('\n')[0];
} finally {
  const caps = await readCaptions();
  if (caps.length) {
    console.log('caption log (seconds after the first change):');
    for (const c of caps) console.log(`  ${((c.at - caps[0].at) / 1000).toFixed(2)}s  ${c.shown ? 'show' : 'hide'}  ${c.text}`);
  }
  console.log(failed ? `FAILED: ${failed}` : 'flow ok');
  console.log(problems.length ? problems.join('\n') : 'no console errors');
  await browser.close();
}
