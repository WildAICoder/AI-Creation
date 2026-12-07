// Visual QA script: serves dist/, launches Edge with hardware WebGL (fallback SwiftShader),
// captures all key views + all 6 rides + rotating album + night mode into shots/polish_qa/.
import { chromium } from 'playwright-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const out = path.resolve('shots/polish_qa');
fs.mkdirSync(out, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.glb': 'model/gltf-binary',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  let file = path.join(root, urlPath === '/' ? 'index.html' : urlPath);
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(root, 'index.html');
  const ext = path.extname(file).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const url = `http://127.0.0.1:${port}/?capture`;

const edge = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
].find((p) => fs.existsSync(p));

const useSw = process.argv.includes('--sw');
const launchArgs = useSw
  ? ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl']
  : ['--use-gl=angle', '--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-webgl'];

const browser = await chromium.launch({ executablePath: edge, headless: true, args: launchArgs });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errors.push(`[${m.type()}] ${m.text()}`); });
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));

await page.goto(url, { waitUntil: 'load' });
await page.waitForFunction(() => window.__mb && window.__mb.ready, null, { timeout: 60000 });

const glInfo = await page.evaluate(() => {
  const c = document.querySelector('canvas');
  const gl = c.getContext('webgl2') || c.getContext('webgl');
  if (!gl) return 'no-gl';
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
});
console.log('GL Renderer:', glInfo);

const shots = [
  { name: '01-closed', t: 0, view: 'intro', opts: { mode: 0 } },
  { name: '02-hero-warm', t: 10.5, view: 'hero', opts: { mode: 0 } },
  { name: '03-hero-night', t: 10.5, view: 'hero', opts: { mode: 1 } },
  { name: '04-park-overview', t: 11.2, view: 'park', opts: { mode: 0 } },
  { name: '05-mech-window', t: 12.0, view: 'mech', opts: { mode: 0 } },
  { name: '06-ride-ferris', t: 14.0, view: 'park', opts: { ride: 'ferris', showCard: true, mode: 0 } },
  { name: '07-ride-carousel', t: 16.0, view: 'park', opts: { ride: 'carousel', showCard: true, mode: 0 } },
  { name: '08-ride-swing', t: 18.0, view: 'park', opts: { ride: 'swing', showCard: true, mode: 0 } },
  { name: '09-ride-pirate', t: 20.0, view: 'park', opts: { ride: 'pirate', showCard: true, mode: 0 } },
  { name: '10-ride-teacups', t: 22.0, view: 'park', opts: { ride: 'teacups', showCard: true, mode: 0 } },
  { name: '11-ride-train', t: 24.0, view: 'park', opts: { ride: 'train', showCard: true, mode: 0 } },
  { name: '12-album-t14', t: 14.0, view: 'album', opts: { mode: 0 } },
  { name: '13-album-t22-hover', t: 22.0, view: 'album', opts: { mode: 0, photo: 2 } },
];

for (const s of shots) {
  const t0 = Date.now();
  await page.evaluate(([t, view, opts]) => window.__mb.renderAt(t, view, opts || {}), [s.t, s.view, s.opts]);
  const file = path.join(out, `${s.name}.png`);
  await page.screenshot({ path: file });
  console.log(`${s.name}.png  (${Date.now() - t0} ms)`);
}

if (errors.length) console.log('WARNINGS/ERRORS:\n' + errors.join('\n'));
else console.log('ZERO console/page errors!');

await browser.close();
server.close();
