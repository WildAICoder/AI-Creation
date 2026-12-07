// Headless screenshots of the promo page at exact timeline positions.
//   node tools/shot.mjs --shots '[{"t":8,"view":"hero","name":"hero"}]' [--url ...] [--out shots] [--w 1280 --h 800]
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : def;
};
const url = opt('url', 'http://127.0.0.1:5173/?capture');
const out = opt('out', 'shots');
const width = Number(opt('w', 1280));
const height = Number(opt('h', 800));
const shots = JSON.parse(opt('shots', '[{"t":8,"view":"hero","name":"hero"}]'));
const edge = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
].find((p) => fs.existsSync(p));

fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: edge,
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl'],
});
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) console.log(`[page ${m.type()}]`, m.text()); });
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.goto(url, { waitUntil: 'load' });
await page.waitForFunction(() => window.__mb && window.__mb.ready, null, { timeout: 180000 });
for (const s of shots) {
  const t0 = Date.now();
  await page.evaluate(([t, view, opts]) => window.__mb.renderAt(t, view, opts || {}), [s.t, s.view || 'hero', s.opts]);
  const file = path.join(out, `${s.name || `t${s.t}-${s.view || 'hero'}`}.png`);
  await page.screenshot({ path: file });
  console.log(`${file}  (${Date.now() - t0} ms)`);
}
await browser.close();
