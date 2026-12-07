// Renders dedicated 3:4 (1080x1440) and 4:3 (1440x1080) social media covers
// directly from the real Three.js 3D music box scene, following social-cover-series design-spec.md.
import { chromium } from 'playwright-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const outDir = path.resolve('out');
const scratchDir = path.resolve('shots/covers_work');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(scratchDir, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.glb': 'model/gltf-binary',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
};

const FONT_PATH = 'C:\\Windows\\Fonts\\NotoSansSC-VF.ttf';

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  if (urlPath === '/__font/NotoSansSC-VF.ttf') {
    res.writeHead(200, { 'Content-Type': 'font/ttf' });
    fs.createReadStream(FONT_PATH).pipe(res);
    return;
  }
  if (urlPath.startsWith('/__work/')) {
    const f = path.join(scratchDir, urlPath.slice('/__work/'.length));
    if (fs.existsSync(f)) {
      res.writeHead(200, { 'Content-Type': 'image/png' });
      fs.createReadStream(f).pipe(res);
      return;
    }
  }
  let file = path.join(distDir, urlPath === '/' ? 'index.html' : urlPath);
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(distDir, 'index.html');
  const ext = path.extname(file).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const baseUrl = `http://127.0.0.1:${port}`;

const edge = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
].find((p) => fs.existsSync(p));

const browser = await chromium.launch({
  executablePath: edge,
  headless: true,
  args: ['--use-gl=angle', '--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-webgl'],
});

async function render3DBase({ name, width, height, t, at, off, mode = 0 }) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  await page.goto(`${baseUrl}/?capture`, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__mb && window.__mb.ready, null, { timeout: 60000 });
  // Hide every overlay UI element so only the pure 3D scene is rendered
  await page.addStyleTag({
    content: `.brand, #intro, #hud, #caption, #tip, #ride, #hover-tag, #lightbox, #ripples, #tour-cursor, .vignette, #loading { display: none !important; opacity: 0 !important; }`,
  });
  await page.evaluate(({ t, at, off, mode }) => {
    window.__mb.renderAt(t, 'hero', { at, off, mode });
  }, { t, at, off, mode });
  await page.waitForTimeout(80);
  const outPath = path.join(scratchDir, `${name}.png`);
  await page.screenshot({ path: outPath, type: 'png' });
  await page.close();
  console.log(`Captured 3D base: ${name}.png (${width * 2}x${height * 2} supersampled)`);
  return outPath;
}

// 1) Capture dedicated 3:4 vertical and 4:3 horizontal 3D base frames
await render3DBase({
  name: 'base-3x4',
  width: 1080,
  height: 1440,
  t: 10.6,
  at: [0.008, 0.146, 0.0],
  off: [0.07, 0.26, 0.97],
  mode: 0,
});

await render3DBase({
  name: 'base-4x3',
  width: 1440,
  height: 1080,
  t: 12.1,
  at: [0.012, 0.104, 0.0],
  off: [0.11, 0.24, 0.72],
  mode: 0,
});

// 2) Compose editorial HTML/CSS cover boards matching references/design-spec.md
function coverHtml({ isVertical, baseFile, brand, tag, titleLines, subtitle }) {
  const W = isVertical ? 1080 : 1440;
  const H = isVertical ? 1440 : 1080;
  const topGradH = isVertical ? 360 : 240;
  const botGradTop = isVertical ? 680 : 540;
  const botGradH = isVertical ? 760 : 540;
  const titleSize = isVertical ? 128 : 124;
  const titleLH = titleSize + 12;
  const stackGap = isVertical ? 24 : 18;

  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<style>
  @font-face {
    font-family: 'Noto Sans SC';
    src: url('${baseUrl}/__font/NotoSansSC-VF.ttf') format('truetype');
    font-weight: 100 900;
    font-style: normal;
    font-display: block;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: ${W}px;
    height: ${H}px;
    overflow: hidden;
    background: #0A0C10;
    font-family: 'Noto Sans SC', sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .board {
    position: relative;
    width: ${W}px;
    height: ${H}px;
    overflow: hidden;
    background: #0A0C10;
  }
  .bg-img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .grad-top {
    position: absolute;
    left: 0; top: 0; right: 0;
    height: ${topGradH}px;
    background: linear-gradient(to bottom,
      rgba(10, 12, 16, 0.80) 0%,
      rgba(10, 12, 16, 0.32) 50%,
      rgba(10, 12, 16, 0.00) 100%);
    pointer-events: none;
  }
  .grad-bot {
    position: absolute;
    left: 0; top: ${botGradTop}px; right: 0;
    height: ${botGradH}px;
    background: linear-gradient(to bottom,
      rgba(10, 12, 16, 0.00) 0%,
      rgba(10, 12, 16, 0.62) 52%,
      rgba(10, 12, 16, 0.96) 100%);
    pointer-events: none;
  }
  .safe {
    position: absolute;
    left: 72px;
    top: 72px;
    right: 72px;
    bottom: 72px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .brand {
    display: inline-flex;
    align-items: center;
    gap: 14px;
    color: #F5F3EF;
    font-size: 32px;
    font-weight: 500;
    line-height: 44px;
    letter-spacing: 2px;
    text-shadow: 0 2px 10px rgba(10, 12, 16, 0.60);
  }
  .brand-sq {
    width: 10px;
    height: 10px;
    background: #FF5A1F;
    flex: none;
  }
  .footer {
    display: flex;
    flex-direction: column;
    gap: ${stackGap}px;
  }
  .divider {
    width: 100%;
    height: 1px;
    background: rgba(245, 243, 239, 0.30);
  }
  .tag {
    display: inline-flex;
    align-items: center;
    gap: 14px;
    color: #FF5A1F;
    font-size: 32px;
    font-weight: 500;
    line-height: 46px;
    letter-spacing: 4px;
    text-shadow: 0 2px 10px rgba(10, 12, 16, 0.60);
  }
  .tag-sq {
    width: 8px;
    height: 8px;
    background: #FF5A1F;
    flex: none;
  }
  .title {
    color: #F5F3EF;
    font-size: ${titleSize}px;
    font-weight: 800;
    line-height: ${titleLH}px;
    letter-spacing: -2px;
    text-shadow: 0 2px 12px rgba(10, 12, 16, 0.60);
  }
  .title-line {
    display: block;
    white-space: nowrap;
  }
  .subtitle {
    color: #A8ABB4;
    font-size: 44px;
    font-weight: 400;
    line-height: 60px;
    letter-spacing: 0px;
    text-shadow: 0 2px 10px rgba(10, 12, 16, 0.60);
  }
</style>
</head>
<body>
  <div class="board">
    <img class="bg-img" src="${baseUrl}/__work/${baseFile}" alt="" />
    <div class="grad-top"></div>
    <div class="grad-bot"></div>
    <div class="safe">
      <div class="brand"><span class="brand-sq"></span><span>${brand}</span></div>
      <div class="footer">
        <div class="divider"></div>
        <div class="tag"><span class="tag-sq"></span><span>${tag}</span></div>
        <h1 class="title">${titleLines.map((l) => `<span class="title-line">${l}</span>`).join('')}</h1>
        <p class="subtitle">${subtitle}</p>
      </div>
    </div>
  </div>
</body>
</html>`;
}

async function renderCover({ isVertical, baseFile, outFile, brand, tag, titleLines, subtitle }) {
  const width = isVertical ? 1080 : 1440;
  const height = isVertical ? 1440 : 1080;
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  const html = coverHtml({ isVertical, baseFile, brand, tag, titleLines, subtitle });
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(80);
  await page.screenshot({ path: outFile, type: 'png' });
  await page.close();
  console.log(`Exported cover: ${outFile} (${width}x${height})`);
}

const common = {
  brand: '八音盒 · 圣诞游园',
  tag: '微缩交互',
  subtitle: '六项游乐设施 · 奏响《童话镇》',
};

await renderCover({
  isVertical: true,
  baseFile: 'base-3x4.png',
  outFile: path.join(outDir, '八音盒圣诞游园-竖版3比4.png'),
  titleLines: ['八音盒里', '藏着游乐园'],
  ...common,
});

await renderCover({
  isVertical: false,
  baseFile: 'base-4x3.png',
  outFile: path.join(outDir, '八音盒圣诞游园-横版4比3.png'),
  titleLines: ['八音盒里藏着游乐园'],
  ...common,
});

await browser.close();
server.close();
