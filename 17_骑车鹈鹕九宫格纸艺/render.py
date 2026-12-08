#!/usr/bin/env python3
"""Deterministic GPU Playwright capture & 1080p 60fps MP4 renderer for the 3x3 Papercraft Pelican film.
Supports QA stills, pelican close-up pedaling checks, automated zero-clipping checks, and full 40s 1080p 60fps MP4
rendering via Hardware WebCodecs H.264 + colour-patch calibration + pure wooden music box AAC mix."""
import argparse, base64, functools, http.server, json, math, os, re, secrets, shutil, subprocess, sys, tempfile, threading, time, wave

CAL = [(20, 20, 20), (128, 128, 128), (235, 235, 235), (200, 40, 40), (40, 180, 60), (50, 60, 200), (230, 200, 60), (60, 200, 200)]
MAX_CHUNK = 64 << 20


def serve(root, upload_state):
    lock = threading.Lock()
    token = secrets.token_hex(12)

    class Handler(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass

        def do_POST(self):
            m = re.fullmatch(rf'/__pc_chunk/{token}/(\d+)', self.path)
            if not m:
                self.send_response(404); self.end_headers(); return
            n = int(self.headers.get('Content-Length', '0'))
            if n < 0 or n > MAX_CHUNK:
                self.send_response(400); self.end_headers(); return
            data = self.rfile.read(n) if n > 0 else b''
            with lock:
                fp, seq = upload_state.get('fp'), int(m[1])
                if fp is None or seq > upload_state.get('seq', 0):
                    self.send_response(409); self.end_headers(); return
                if seq == upload_state.get('seq', 0):
                    fp.write(data)
                    upload_state['seq'] = seq + 1
            self.send_response(204); self.end_headers()

    class Server(http.server.ThreadingHTTPServer):
        request_queue_size = 128

    srv = Server(('127.0.0.1', 0), functools.partial(Handler, directory=root))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv.server_address[1], f'/__pc_chunk/{token}'


def launch_browser(p):
    args = ['--enable-gpu', '--ignore-gpu-blocklist'] + (['--use-angle=d3d11'] if os.name == 'nt' else [])
    chrome1194 = os.path.join(os.environ.get('LOCALAPPDATA', ''), r'ms-playwright\chromium-1194\chrome-win\chrome.exe')
    tries = [
        ('msedge', dict(channel='msedge', headless=True, args=args)),
        ('chrome', dict(channel='chrome', headless=True, args=args)),
    ]
    if os.path.isfile(chrome1194):
        tries.append(('chromium-1194', dict(executable_path=chrome1194, headless=True, args=args)))
    tries.append(('default', dict(headless=True, args=args)))
    for name, kw in tries:
        try:
            b = p.chromium.launch(**kw)
            print(f'Browser launched: {name}')
            return b
        except Exception:
            continue
    raise SystemExit('Could not launch any Chromium/Edge browser')


def detect_colour(h264_path):
    exe, best = shutil.which('ffmpeg'), None
    for rng in ('pc', 'tv'):
        for mat, tag in (('bt709', 'bt709'), ('bt601', 'smpte170m')):
            r = subprocess.run([
                exe, '-v', 'error', '-color_range', rng, '-colorspace', tag, '-f', 'h264', '-i', h264_path, '-vf',
                f'select=eq(n\\,0),scale=in_range={rng}:in_color_matrix={mat}:out_color_matrix=bt709:out_range=pc,format=rgb24,scale=32:16:flags=neighbor',
                '-frames:v', '1', '-f', 'rawvideo', '-',
            ], capture_output=True)
            px = r.stdout
            if r.returncode or len(px) < 32 * 16 * 3:
                continue
            err = 0.0
            for i, want in enumerate(CAL):
                o = (((i // 4) * 8 + 4) * 32 + (i % 4) * 8 + 4) * 3
                err += sum(abs(px[o + k] - want[k]) for k in range(3)) / 3
            err /= len(CAL)
            if best is None or err < best[2]:
                best = (rng, mat, err, tag)
    return best


def loudness(wav_path):
    r = subprocess.run([
        shutil.which('ffmpeg'), '-hide_banner', '-nostats', '-i', wav_path,
        '-filter_complex', '[0:a]ebur128=peak=sample[o]', '-map', '[o]', '-f', 'null', '-',
    ], capture_output=True, text=True)
    i_all = re.findall(r'\bI:\s+(-?[\d.]+) LUFS', r.stderr)
    p_all = re.findall(r'\bPeak:\s+(-?[\d.]+) dBFS', r.stderr)
    return (float(i_all[-1]) if i_all else None, float(p_all[-1]) if p_all else None)


def main():
    sys.stdout.reconfigure(line_buffering=True)
    ap = argparse.ArgumentParser()
    ap.add_argument('mode', choices=['qa', 'video', 'pelican'])
    ap.add_argument('--size', default='1920x1080')
    ap.add_argument('--fps', type=int, default=60)
    ap.add_argument('--sec', type=float, default=40.0)
    ap.add_argument('--out', default='pelican_papercraft_40s_1080p60.mp4')
    ap.add_argument('--times', default='0.05,0.85,2.2,3.4,5.4,7.6,9.8,11.6,14.2,16.2,18.8,22.8,27.0,31.2,35.2,37.2,39.4')
    a = ap.parse_args()

    W, H = [int(v) for v in a.size.split('x')]
    root = os.path.dirname(os.path.abspath(__file__))
    frames_dir = os.path.join(root, 'frames')
    os.makedirs(frames_dir, exist_ok=True)

    from playwright.sync_api import sync_playwright
    upload_state = {'fp': None}
    port, upload_url = serve(root, upload_state)

    with sync_playwright() as p:
        b = launch_browser(p)
        pg = b.new_page(viewport={'width': W, 'height': H})
        pg.set_default_timeout(0)
        errors, warnings = [], []
        def on_console(m):
            if m.type in ('error', 'warning'):
                txt = f'{m.type}: {m.text}'
                (errors if m.type == 'error' else warnings).append(txt)
                print('  [CONSOLE]', txt[:260])
        def on_pageerr(e):
            msg = getattr(e, 'stack', None) or str(e)
            errors.append(msg)
            print('  [PAGEERROR]', msg[:800])
        pg.on('console', on_console)
        pg.on('pageerror', on_pageerr)
        pg.on('response', lambda r: print(f'  [HTTP {r.status}] {r.url}') if r.status >= 400 else None)
        t_nav = time.perf_counter()
        pg.goto(f'http://127.0.0.1:{port}/index.html?capture&size={W}x{H}')
        deadline = time.monotonic() + 120.0
        ready = False
        while time.monotonic() < deadline and not errors:
            try:
                pg.wait_for_function('window.__papercraft && window.__papercraft.ready', timeout=500)
                ready = True
                break
            except Exception:
                pass
        if errors or not ready:
            print(f'Page failed after {time.perf_counter()-t_nav:.1f}s (ready={ready}, errors={len(errors)})')
            b.close()
            raise SystemExit(1)

        info = pg.evaluate("""() => {
            const P = window.__papercraft;
            return {
                buildMs: P.buildMs,
                stats: P.printStats(6),
                qa: P.qa,
                flapCount: P.flapEvents.length,
            };
        }""")
        print(f"Build: {info['buildMs']} ms | totalPieces: {info['qa']['totalPieces']} | prints: {info['stats']['prints']} ({info['stats']['printMs']} ms, {info['stats']['mpx']} Mpx)")
        print(f"QA flatBounds: ok={info['qa']['flatCheck']['ok']} issues={len(info['qa']['flatCheck']['issues'])}")
        if info['qa']['flatCheck']['issues']:
            print('  FLAT ISSUES:', info['qa']['flatCheck']['issues'][:8])
        print(f"QA pelicanClips: {len(info['qa']['pelicanClips'])}")
        if info['qa']['pelicanClips']:
            print('  PELICAN CLIPS:', info['qa']['pelicanClips'][:8])
        print(f"QA camContinuity: ok={info['qa']['camCheck']['ok']} issues={len(info['qa']['camCheck']['issues'])}")
        if info['qa']['camCheck']['issues']:
            print('  CAM ISSUES:', info['qa']['camCheck']['issues'][:8])
        if errors:
            print('PAGE ERRORS:', errors)
        if warnings:
            print('WARNINGS:', warnings[:10])

        if a.mode == 'pelican':
            # Close-up inspection of pelican pedaling at two opposite crank phases + front-3/4 + rear-3/4
            shots = [
                ('pelican_flat',    lambda: pg.evaluate('() => window.__papercraft.qa.inspectPelican(0.05, -45, 11, 34)')),
                ('pelican_midpop',  lambda: pg.evaluate('() => window.__papercraft.qa.inspectPelican(0.58, -45, 11, 28)')),
                ('pelican_pedal_A', lambda: pg.evaluate('() => window.__papercraft.qa.inspectPelican(3.10, -52, 10.5, 22)')),
                ('pelican_pedal_B', lambda: pg.evaluate('() => window.__papercraft.qa.inspectPelican(3.43, -52, 10.5, 22)')),
                ('pelican_side',    lambda: pg.evaluate('() => window.__papercraft.qa.inspectPelican(3.25, -88, 10.0, 14)')),
                ('pelican_front',   lambda: pg.evaluate('() => window.__papercraft.qa.inspectPelican(3.25, -22, 10.5, 24)')),
            ]
            for name, fn in shots:
                fn()
                out_p = os.path.join(frames_dir, f'{name}.png')
                pg.screenshot(path=out_p)
                print(f'Saved {out_p}')

        elif a.mode == 'qa':
            times = [float(x) for x in a.times.split(',') if x.strip()]
            pg.evaluate('() => { window.__papercraft.restart(); window.__papercraft.step(0); }')
            cur_t = 0.0
            for t in times:
                dt = t - cur_t
                if dt > 1e-6:
                    pg.evaluate(f'() => window.__papercraft.step({dt}, 60)')
                    cur_t = t
                out_p = os.path.join(frames_dir, f'qa_t{t:05.2f}s.png')
                pg.screenshot(path=out_p)
                print(f'Saved {out_p}')
            flap_after = pg.evaluate('() => window.__papercraft.flapEvents.length')
            print(f'Flap events logged during QA walk: {flap_after} (must be 0 for pure music box!)')

        elif a.mode == 'video':
            n = round(a.sec * a.fps)
            tmp_dir = tempfile.mkdtemp(prefix='pelican_vid_')
            h264_path = os.path.join(tmp_dir, 'raw.h264')
            music_wav = os.path.join(tmp_dir, 'musicbox.wav')

            # 1. Pre-flight WebCodecs
            pre = pg.evaluate("""async ({ W, H, fps }) => {
                const base = { width: W, height: H, framerate: fps, avc: { format: 'annexb' } };
                const rate = Math.min(240_000_000, Math.max(48_000_000, Math.round(W * H * fps * 1.2)));
                const tries = [
                    [{ bitrateMode: 'quantizer', hardwareAcceleration: 'prefer-hardware' }, 15],
                    [{ bitrateMode: 'quantizer' }, 15],
                    [{ bitrate: rate, bitrateMode: 'constant', hardwareAcceleration: 'prefer-hardware' }, null],
                    [{ bitrate: rate }, null],
                ];
                for (const [extra, qp] of tries) for (const codec of ['avc1.640033', 'avc1.64002a', 'avc1.4d0033']) {
                    try {
                        const cfg = { codec, ...base, ...extra };
                        const sup = await VideoEncoder.isConfigSupported(cfg);
                        if (sup && sup.supported) return { ok: true, cfg, qp };
                    } catch {}
                }
                return { ok: false };
            }""", {'W': W, 'H': H, 'fps': a.fps})
            if not pre['ok']:
                raise SystemExit('WebCodecs H.264 not supported!')

            # 2. Stream all 2400 deterministic frames via WebCodecs
            t0 = time.perf_counter()
            with open(h264_path, 'wb') as fp:
                upload_state['fp'], upload_state['seq'] = fp, 0
                res = pg.evaluate("""async ({ W, H, n, fps, cfg, qp, url, cal }) => {
                    const P = window.__papercraft;
                    const cv = document.querySelector('canvas');
                    const gop = Math.max(1, Math.round(fps / 2)), frameUs = Math.round(1e6 / fps);
                    let encErr = null, pending = [], pendingBytes = 0, seq = 0;
                    const flushBytes = async () => {
                        if (!pending.length) return;
                        const merged = new Uint8Array(pendingBytes);
                        let off = 0;
                        for (const c of pending) { merged.set(c, off); off += c.byteLength; }
                        pending = []; pendingBytes = 0;
                        const resp = await fetch(`${url}/${seq}`, { method: 'POST', body: merged });
                        if (!resp.ok) throw new Error('chunk upload failed: ' + resp.status);
                        seq++;
                    };
                    const enc = new VideoEncoder({
                        output: (chunk) => { const b = new Uint8Array(chunk.byteLength); chunk.copyTo(b); pending.push(b); pendingBytes += b.byteLength; },
                        error: (e) => { encErr = String(e); },
                    });
                    enc.configure(cfg);
                    const opts = (key) => (qp != null ? { keyFrame: key, avc: { quantizer: qp } } : { keyFrame: key });
                    // Calibration frame 0
                    {
                        const c = new OffscreenCanvas(W, H), g = c.getContext('2d');
                        cal.forEach(([r, gg, b], i) => { g.fillStyle = `rgb(${r},${gg},${b})`; g.fillRect((i % 4) * W / 4, Math.floor(i / 4) * H / 2, W / 4 + 1, H / 2 + 1); });
                        const vf = new VideoFrame(c, { timestamp: 0, duration: frameUs });
                        enc.encode(vf, opts(true)); vf.close();
                    }
                    P.restart();
                    P.step(0);
                    for (let i = 0; i < n; i++) {
                        if (encErr) throw new Error(encErr);
                        if (i > 0) P.step(1 / fps, fps);
                        const vf = new VideoFrame(cv, { timestamp: Math.round((i + 1) * 1e6 / fps), duration: frameUs });
                        enc.encode(vf, opts((i % gop) === 0));
                        vf.close();
                        while (enc.encodeQueueSize > 8) await new Promise((r) => setTimeout(r, 1));
                        if (pendingBytes >= 524288) await flushBytes();
                    }
                    await enc.flush();
                    enc.close();
                    if (encErr) throw new Error(encErr);
                    await flushBytes();
                    return { ok: true, frames: n, flapCount: P.flapEvents.length };
                }""", {'W': W, 'H': H, 'n': n, 'fps': a.fps, 'cfg': pre['cfg'], 'qp': pre['qp'], 'url': upload_url, 'cal': CAL})
                upload_state['fp'] = None
            dt_enc = time.perf_counter() - t0
            print(f"Encoded {res['frames']} frames in {dt_enc:.2f}s ({res['frames']/dt_enc:.1f} fps) | paperFlaps={res['flapCount']}")

            # 3. Render pure wooden music box offline audio stem (STRICTLY zero paper foley!)
            au = pg.evaluate(f'async () => await window.__papercraft.renderAudio({a.sec}, {{ from: 0 }})')
            assert au and au.get('musicWavB64'), 'Music box renderer returned empty audio!'
            assert not au.get('paperWavB64'), f'Unexpected paper foley audio logged ({au.get("flapCount")})!'
            with open(music_wav, 'wb') as wf:
                wf.write(base64.b64decode(au['musicWavB64']))

            # 4. Calibrate colour matrix & normalize pure music box to -16 LUFS
            col = detect_colour(h264_path)
            assert col and col[2] <= 10.0, f'Colour calibration failed: {col}'
            rng_c, mat_c, err_c, tag_c = col
            print(f'Colour calibrated: range={rng_c}, matrix={mat_c}, patch_err={err_c:.2f}')

            i_lufs, peak_db = loudness(music_wav)
            gain_db = 0.0
            if i_lufs is not None and i_lufs > -60.0:
                gain_db = -16.0 - i_lufs
                if peak_db is not None:
                    gain_db = min(gain_db, -1.5 - peak_db)
            print(f'Wooden music box: raw {i_lufs:.1f} LUFS (peak {peak_db:.1f} dBFS) -> gain {gain_db:+.1f} dB -> target {i_lufs + gain_db:.1f} LUFS')

            # 5. Final broadcast-quality BT.709 H.264 High + 48kHz stereo AAC 192k MP4 mux!
            out_mp4 = os.path.join(root, a.out) if not os.path.isabs(a.out) else a.out
            to709 = 'out_color_matrix=bt709:out_range=tv,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv'
            vf = f'select=gte(n\\,1),setpts=PTS-STARTPTS,scale=in_range={rng_c}:in_color_matrix={mat_c}:{to709}'
            fc = f'[0:v]{vf}[vout];[1:a]volume={gain_db:.2f}dB,apad,atrim=0:{a.sec:.4f}[aout]'
            cmd = [
                shutil.which('ffmpeg'), '-y', '-loglevel', 'error',
                '-color_range', rng_c, '-colorspace', tag_c, '-r', str(a.fps), '-f', 'h264', '-i', h264_path,
                '-i', music_wav,
                '-filter_complex', fc,
                '-map', '[vout]', '-map', '[aout]', '-frames:v', str(n),
                '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'medium', '-crf', '17',
                '-g', str(a.fps // 2), '-bf', '2',
                '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
                '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2',
                '-movflags', '+faststart', out_mp4,
            ]
            r = subprocess.run(cmd, capture_output=True, text=True)
            if r.returncode != 0:
                print('FFMPEG ERROR:', r.stderr)
                raise SystemExit(1)

            # 6. Probe & extract verification frames from the final MP4
            pr = subprocess.run([
                shutil.which('ffprobe'), '-v', 'error',
                '-show_entries', 'format=duration,size',
                '-show_entries', 'stream=codec_type,codec_name,profile,width,height,r_frame_rate,pix_fmt,sample_rate,channels,nb_frames',
                '-of', 'json', out_mp4,
            ], capture_output=True, text=True)
            print('FINAL MP4 PROBE:', pr.stdout.strip())
            shutil.rmtree(tmp_dir, ignore_errors=True)
            print(f'DONE: {out_mp4}')

        b.close()


if __name__ == '__main__':
    main()
