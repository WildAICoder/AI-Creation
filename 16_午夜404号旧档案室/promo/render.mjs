// 无外部依赖的自动化 3D 宣传片（1080p30 30s MP4）与横竖封面（3:4 & 4:3 PNG）渲染驱动
// 使用 Node v22 原生 HTTP + WebSocket CDP 控制本地 Chromium 硬件 WebGL，并直连 FFmpeg 编码
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'outputs');
const AUDIO_WAV = path.join(__dirname, 'trailer_audio.wav');
const FFMPEG = 'D:\\ffmpeg-7.1.1-essentials_build\\bin\\ffmpeg.exe';
const CHROME_CANDIDATES = [
  path.join(process.env.LOCALAPPDATA || '', 'ms-playwright', 'chromium-1194', 'chrome-win', 'chrome.exe'),
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
];
const CHROME = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!CHROME) throw new Error('未找到本地 Chromium 或 Edge 可执行文件');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf'
};

const MODE = process.argv[2] || 'all'; // 'covers' | 'video' | 'all'
fs.mkdirSync(OUT_DIR, { recursive: true });

let ffmpegProc = null;
let frameCount = 0;
let onDoneResolve = null;

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

// 1. 本地静态 + 帧接收服务
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://127.0.0.1');
    if (req.method === 'POST' && url.pathname === '/frame') {
      const buf = await readBody(req);
      if (ffmpegProc && ffmpegProc.stdin.writable) {
        if (!ffmpegProc.stdin.write(buf)) {
          await new Promise((r) => ffmpegProc.stdin.once('drain', r));
        }
      }
      frameCount++;
      if (frameCount % 90 === 0) process.stdout.write(`  [Video] rendered ${frameCount}/900 frames\n`);
      res.writeHead(200);
      res.end('ok');
      return;
    }
    if (req.method === 'POST' && url.pathname === '/done') {
      res.writeHead(200);
      res.end('ok');
      if (onDoneResolve) onDoneResolve();
      return;
    }
    if (req.method === 'POST' && url.pathname === '/save') {
      const name = path.basename(url.searchParams.get('name') || 'cover.png');
      const buf = await readBody(req);
      const dest = path.join(OUT_DIR, name);
      fs.writeFileSync(dest, buf);
      console.log(`  [Cover] saved ${dest} (${buf.length} bytes)`);
      res.writeHead(200);
      res.end('ok');
      return;
    }

    // 字体路由
    if (url.pathname === '/fonts/NotoSansSC-VF.ttf' || url.pathname === '/fonts/NotoSerifSC-VF.ttf') {
      const fontPath = path.join('C:\\Windows\\Fonts', path.basename(url.pathname));
      res.writeHead(200, { 'Content-Type': 'font/ttf' });
      fs.createReadStream(fontPath).pipe(res);
      return;
    }

    // 静态文件路由
    const rel = decodeURIComponent(url.pathname).replace(/^\/+/, '');
    const filePath = path.resolve(ROOT, rel);
    if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  } catch (err) {
    console.error('Server error:', err);
    res.writeHead(500);
    res.end(String(err));
  }
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const PORT = server.address().port;
const BASE_URL = `http://127.0.0.1:${PORT}`;
console.log(`Capture server listening at ${BASE_URL}`);

// 2. 启动 Headless Chromium (CDP)
const CDP_PORT = 20222 + Math.floor(Math.random() * 2000);
const userDataDir = path.join(os.tmpdir(), `room404-cdp-${process.pid}-${Date.now()}`);
fs.mkdirSync(userDataDir, { recursive: true });

const chromeProc = spawn(
  CHROME,
  [
    '--headless=new',
    `--remote-debugging-port=${CDP_PORT}`,
    `--user-data-dir=${userDataDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-background-timer-throttling',
    '--disable-renderer-backgrounding',
    '--enable-webgl',
    '--ignore-gpu-blocklist',
    '--window-size=1920,1080',
    'about:blank'
  ],
  { stdio: ['ignore', 'pipe', 'pipe'] }
);
let chromeErr = '';
chromeProc.stderr.on('data', (d) => (chromeErr += d.toString()));

async function waitForCDP(timeoutMs = 25000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Chromium CDP 启动超时 (port ${CDP_PORT}):\n${chromeErr.slice(-600)}`);
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.id = 0;
    this.pending = new Map();
    this.events = [];
  }
  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((res, rej) => {
      this.ws.addEventListener('open', res, { once: true });
      this.ws.addEventListener('error', rej, { once: true });
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { res, rej } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      } else if (msg.method === 'Runtime.exceptionThrown') {
        console.error('Page exception:', JSON.stringify(msg.params.exceptionDetails));
      } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
        console.error('Console error:', msg.params.args.map((a) => a.value || a.description).join(' '));
      }
    });
    await this.send('Page.enable');
    await this.send('Runtime.enable');
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((res, rej) => {
      this.pending.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async evalAsync(expression) {
    const r = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true
    });
    if (r.exceptionDetails) {
      throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    }
    return r.result?.value;
  }
  async navigate(url, w, h) {
    await this.send('Emulation.setDeviceMetricsOverride', {
      width: w,
      height: h,
      deviceScaleFactor: 1,
      mobile: false
    });
    await this.send('Page.navigate', { url });
    for (let i = 0; i < 120; i++) {
      const ready = await this.evalAsync('Boolean(window.__ready)');
      if (ready) return;
      await new Promise((r) => setTimeout(r, 150));
    }
    throw new Error(`页面未就绪: ${url}`);
  }
  close() {
    try {
      this.ws.close();
    } catch {}
  }
}

try {
  const wsUrl = await waitForCDP();
  const cdp = new CDPClient(wsUrl);
  await cdp.connect();

  if (MODE === 'covers' || MODE === 'all') {
    console.log('Rendering 3:4 Vertical Cover (1200x1600)...');
    await cdp.navigate(`${BASE_URL}/promo/cover.html?mode=vertical`, 1200, 1600);
    const vShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    const vPath = path.join(OUT_DIR, '午夜404号旧档案室-竖版3比4.png');
    fs.writeFileSync(vPath, Buffer.from(vShot.data, 'base64'));
    console.log(`  [Cover] saved ${vPath} (${fs.statSync(vPath).size} bytes)`);

    console.log('Rendering 4:3 Horizontal Cover (1600x1200)...');
    await cdp.navigate(`${BASE_URL}/promo/cover.html?mode=horizontal`, 1600, 1200);
    const hShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    const hPath = path.join(OUT_DIR, '午夜404号旧档案室-横版4比3.png');
    fs.writeFileSync(hPath, Buffer.from(hShot.data, 'base64'));
    console.log(`  [Cover] saved ${hPath} (${fs.statSync(hPath).size} bytes)`);
  }

  if (MODE === 'video' || MODE === 'all') {
    if (!fs.existsSync(AUDIO_WAV)) {
      throw new Error(`缺少音轨文件 ${AUDIO_WAV}，请先运行 synth_audio.py`);
    }
    const outMp4 = path.join(OUT_DIR, '午夜404号旧档案室-30秒宣传片.mp4');
    console.log(`Starting FFmpeg pipe -> ${outMp4}`);
    frameCount = 0;
    ffmpegProc = spawn(
      FFMPEG,
      [
        '-y',
        '-f', 'image2pipe',
        '-vcodec', 'mjpeg',
        '-framerate', '30',
        '-i', '-',
        '-i', AUDIO_WAV,
        '-c:v', 'libx264',
        '-pix_fmt', 'yuv420p',
        '-crf', '20',
        '-preset', 'medium',
        '-c:a', 'aac',
        '-b:a', '192k',
        '-shortest',
        '-movflags', '+faststart',
        outMp4
      ],
      { stdio: ['pipe', 'ignore', 'pipe'] }
    );
    let ffErr = '';
    ffmpegProc.stderr.on('data', (d) => (ffErr += d.toString()));

    const donePromise = new Promise((r) => (onDoneResolve = r));
    await cdp.navigate(`${BASE_URL}/promo/trailer.html`, 1920, 1080);
    console.log('Rendering 900 frames (30.00s @ 30fps)...');
    const t0 = Date.now();
    await cdp.evalAsync('window.__renderAllFrames()');
    await donePromise;
    ffmpegProc.stdin.end();
    const exitCode = await new Promise((r) => ffmpegProc.on('close', r));
    if (exitCode !== 0) {
      throw new Error(`FFmpeg 编码失败 (code ${exitCode}):\n${ffErr.slice(-800)}`);
    }
    console.log(`Video done in ${((Date.now() - t0) / 1000).toFixed(1)}s -> ${outMp4} (${fs.statSync(outMp4).size} bytes)`);
  }

  cdp.close();
} finally {
  chromeProc.kill();
  server.close();
  setTimeout(() => {
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {}
  }, 500);
}
