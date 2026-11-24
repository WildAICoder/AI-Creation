import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

process.env.DIORAMA_PORT ||= '4181';
const target = process.env.DIORAMA_URL || `http://127.0.0.1:${process.env.DIORAMA_PORT}/`;
const server = process.env.DIORAMA_URL ? null : (await import('../serve.mjs')).server;
if (server && !server.listening) await once(server, 'listening');

const tempRoot = resolve(tmpdir());
const profile = await mkdtemp(join(tempRoot, 'yoi-ame-edge-'));
const binary = process.env.BROWSER_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const browser = spawn(binary, [
  '--headless=new', '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0',
  `--user-data-dir=${profile}`, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
  'about:blank',
], { windowsHide: true, stdio: 'ignore' });

const output = dirname(fileURLToPath(import.meta.url));
const results = {};
const errors = [];
let socket;
const pending = new Map();
let sequence = 0;

async function until(read, label, timeout = 65000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    const value = await read();
    if (value) return value;
    await delay(260);
  }
  throw new Error(label);
}

function command(method, params = {}) {
  const id = ++sequence;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

async function evaluate(expression) {
  const { result, exceptionDetails } = await command('Runtime.evaluate', {
    expression, awaitPromise: true, returnByValue: true,
  });
  if (exceptionDetails) throw new Error(exceptionDetails.exception?.description || expression);
  return result.value;
}

const readScene = () => evaluate('window.diorama?.diagnostics()');
const click = selector => evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
const frame = () => evaluate('new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))');
function expect(value, label) {
  if (!value) throw new Error(label);
}
async function shot(name) {
  await frame();
  const { data } = await command('Page.captureScreenshot', { format: 'png' });
  await writeFile(join(output, `web-${name}.png`), Buffer.from(data, 'base64'));
  results[name] = await readScene();
  console.log(name, results[name]);
}
function pointer(type, x, y, extra = {}) {
  return command('Input.dispatchMouseEvent', { type, x, y, ...extra });
}
function viewport(width, height) {
  return command('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
}

try {
  const port = await until(async () => {
    try { return (await readFile(join(profile, 'DevToolsActivePort'), 'utf8')).trim().split('\n')[0].trim(); }
    catch (error) { if (error.code !== 'ENOENT') throw error; return null; }
  }, 'Edge DevTools endpoint did not start.');
  const tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  socket = new WebSocket(tabs.find(tab => tab.type === 'page').webSocketDebuggerUrl);
  await once(socket, 'open');
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    if (message.id !== undefined) {
      const entry = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) entry?.reject(new Error(message.error.message));
      else entry?.resolve(message.result);
    }
    if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.text);
    if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
      errors.push(message.params.args.map(arg => arg.description || arg.value).join(' '));
    }
  });
  await command('Page.enable');
  await command('Runtime.enable');
  await command('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await viewport(1000, 735);
  await command('Page.navigate', { url: target });
  await until(readScene, 'WebGL preview did not become ready.');
  await shot('hero');
  expect(results.hero.roof && results.hero.layers === 7 && results.hero.triangles > 500000, 'Main scene assembly');
  await click('#roof');
  expect(!(await readScene()).roof, 'Roof toggle should hide the group');
  await click('#roof');
  expect((await readScene()).roof, 'Roof toggle should show the group');
  await click('[data-view="interior"]');
  await shot('interior');
  expect(!results.interior.roof && results.interior.triangles < results.hero.triangles, 'Interior view');
  await click('[data-view="rear"]');
  await shot('rear');
  expect(results.rear.roof && results.rear.camera[2] < 0, 'Rear service lane view');

  await click('[data-view="hero"]');
  const before = await readScene();
  await pointer('mouseMoved', 515, 398);
  await pointer('mousePressed', 515, 398, { button: 'left', buttons: 1, clickCount: 1 });
  await pointer('mouseMoved', 624, 439, { button: 'left', buttons: 1 });
  await pointer('mouseReleased', 624, 439, { button: 'left', clickCount: 1 });
  await until(async () => JSON.stringify((await readScene()).camera) !== JSON.stringify(before.camera), 'Orbit drag');
  await pointer('mouseWheel', 510, 405, { deltaX: 0, deltaY: -375 });
  await until(async () => (await readScene()).zoom > 1, 'Wheel zoom');
  await click('#reset');
  expect((await readScene()).zoom === 1, 'Reset restores zoom');
  await click('#rain');
  expect((await readScene()).rain, 'Rain turns on');
  await click('#rain');
  expect(!(await readScene()).rain, 'Rain turns off');
  await viewport(430, 825);
  await shot('mobile');
  expect(await evaluate('document.querySelector(\'[data-view="interior"]\').getBoundingClientRect().width > 0'),
    'Mobile view buttons');
  expect(errors.length === 0, errors.join('\n'));
  await writeFile(join(output, 'web-check.json'), JSON.stringify({
    results, interactions: ['roof', 'view presets', 'orbit drag', 'wheel zoom', 'reset', 'rain', 'mobile'], errors,
  }, null, 2));
} finally {
  socket?.close();
  if (browser.exitCode === null) {
    browser.kill();
    await Promise.race([once(browser, 'close'), delay(2000)]);
  }
  server?.close();
  if (dirname(resolve(profile)) === tempRoot) {
    await rm(profile, { recursive: true, force: true, maxRetries: 2, retryDelay: 250 }).catch(() => {});
  }
}
