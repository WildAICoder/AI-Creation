// Deterministic 60fps silky showcase video renderer.
// Steps window.__mb.stepShowcase(1/fps) frame-by-frame on GPU WebGL and pipes crisp JPEG frames
// straight into ffmpeg with the synthesized music-box stereo audio track.
//
// Usage:
//   node tools/render-showcase.mjs [--w 1920 --h 1080 --fps 60 --out out/showcase.mp4]
//   node tools/render-showcase.mjs --storyboard   # fast visual verification of 16 key moments
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : def;
};
const STORYBOARD = args.includes('--storyboard');
const width = Number(opt('w', 1920));
const height = Number(opt('h', 1080));
const fps = Number(opt('fps', 60));
const outVideo = path.resolve(opt('out', 'out/showcase.mp4'));
const audioFile = path.resolve(opt('audio', 'out/showcase-audio.wav'));

const root = path.resolve('dist');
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
const url = `http://127.0.0.1:${port}/?showcase`;

const edge = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
].find((p) => fs.existsSync(p));

const browser = await chromium.launch({
  executablePath: edge,
  headless: true,
  args: ['--use-gl=angle', '--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-webgl'],
});
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errors.push(`[${m.type()}] ${m.text()}`); });
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));

await page.goto(url, { waitUntil: 'load' });
await page.waitForFunction(() => window.__mb && window.__mb.ready, null, { timeout: 60000 });

const duration = await page.evaluate(() => window.__mb.initShowcase());
const totalFrames = Math.round(duration * fps);
const dt = 1 / fps;
const cdp = await page.context().newCDPSession(page);

if (STORYBOARD) {
  const sbDir = path.resolve('shots/showcase_storyboard');
  fs.mkdirSync(sbDir, { recursive: true });
  // Sample 18 pivotal moments across the full 91s slow-paced choreography
  const targets = [
    [1.0, '01-intro-closed'],
    [2.02, '02-click-start'],
    [7.2, '03-lid-opening'],
    [13.4, '04-hero-open'],
    [17.5, '05-park-sweep'],
    [22.30, '06-click-ferris'],
    [25.2, '07-view-ferris'],
    [31.8, '08-view-carousel'],
    [38.3, '09-view-swing'],
    [44.9, '10-view-pirate'],
    [51.4, '11-view-teacups'],
    [58.0, '12-view-train'],
    [63.2, '13-album-spin-a'],
    [67.8, '14-album-spin-b-hover'],
    [70.2, '15-photo-lightbox'],
    [78.5, '16-night-panorama'],
    [84.5, '17-mech-left'],
    [89.0, '18-mech-right-finale'],
  ];
  const frameTargets = new Map(targets.map(([sec, name]) => [Math.round(sec * fps), name]));
  const t0 = Date.now();
  // Step exact 60fps simulation inside one evaluate batch between captures (only renders on capture frames)
  const sorted = [...frameTargets.entries()].sort((a, b) => a[0] - b[0]);
  let curFrame = 0;
  for (const [targetFrame, name] of sorted) {
    const steps = targetFrame - curFrame;
    const tRender = Date.now();
    await page.evaluate(([n, d]) => {
      for (let i = 0; i < n; i++) window.__mb.stepShowcase(d, i === n - 1);
    }, [steps, dt]);
    curFrame = targetFrame;
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 95 });
    const file = path.join(sbDir, `${name}.jpg`);
    fs.writeFileSync(file, Buffer.from(data, 'base64'));
    console.log(`Captured ${name}.jpg (t=${(curFrame * dt).toFixed(2)}s, shot=${Date.now() - tRender}ms, total=${((Date.now() - t0) / 1000).toFixed(1)}s)`);
  }
  if (errors.length) console.log('WARNINGS/ERRORS:\n' + errors.join('\n'));
  else console.log('Storyboard complete with ZERO errors!');
  await browser.close();
  server.close();
  process.exit(0);
}

// Full 60fps cinema MP4 render piped directly into ffmpeg
fs.mkdirSync(path.dirname(outVideo), { recursive: true });
const hasAudio = fs.existsSync(audioFile);
const ffArgs = [
  '-y',
  '-f', 'image2pipe',
  '-vcodec', 'mjpeg',
  '-framerate', String(fps),
  '-i', '-',
  ...(hasAudio ? ['-i', audioFile] : []),
  '-c:v', 'libx264',
  '-crf', '17',
  '-preset', 'medium',
  '-pix_fmt', 'yuv420p',
  '-movflags', '+faststart',
  ...(hasAudio ? ['-c:a', 'aac', '-b:a', '192k', '-shortest'] : []),
  outVideo,
];

console.log(`Rendering ${width}x${height} @ ${fps}fps (${totalFrames} frames, ${duration.toFixed(1)}s) -> ${outVideo}`);
const ff = spawn('ffmpeg', ffArgs, { stdio: ['pipe', 'inherit', 'inherit'] });
const ffDone = new Promise((resolve, reject) => {
  ff.on('error', reject);
  ff.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exited with code ${code}`))));
});

const t0 = Date.now();
for (let f = 0; f < totalFrames; f++) {
  if (f > 0) await page.evaluate((d) => window.__mb.stepShowcase(d), dt);
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 95 });
  const buf = Buffer.from(data, 'base64');
  if (!ff.stdin.write(buf)) {
    await new Promise((r) => ff.stdin.once('drain', r));
  }
  if (f > 0 && f % 300 === 0) {
    const sec = (Date.now() - t0) / 1000;
    const rate = f / sec;
    const eta = (totalFrames - f) / rate;
    console.log(`Progress: ${f}/${totalFrames} (${((f / totalFrames) * 100).toFixed(1)}%) | ${rate.toFixed(1)} fps | ETA ${eta.toFixed(0)}s`);
  }
}

ff.stdin.end();
await ffDone;
const totalSec = ((Date.now() - t0) / 1000).toFixed(1);
console.log(`Done! Exported ${outVideo} in ${totalSec}s (${(totalFrames / Number(totalSec)).toFixed(1)} capture fps)`);
if (errors.length) console.log('WARNINGS/ERRORS:\n' + errors.join('\n'));
else console.log('ZERO console/page errors!');

await browser.close();
server.close();
