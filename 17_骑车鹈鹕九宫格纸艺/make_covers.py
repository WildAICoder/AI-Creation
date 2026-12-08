#!/usr/bin/env python3
"""Generate 3:4 (1080x1440) and 4:3 (1440x1080) social media covers directly from the live
3D papercraft scene, following the social-cover-series design spec (Noto Sans SC, 4-color
ink/paper/orange/gray palette, aspect-tailored 3D camera framing, zero stretching)."""
import argparse, base64, functools, http.server, os, shutil, threading, time
from PIL import Image

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT_DIR = os.path.join(ROOT, 'outputs')
FONT_SRC = r'C:\Windows\Fonts\NotoSansSC-VF.ttf'

TAG_TEXT = '微缩纸艺'
TITLE_3X4 = ('一纸展开', '九重微缩世界')
TITLE_4X3 = '一纸展开九重微缩世界'
SUBTITLE = '骑车鹈鹕 · 九宫格一镜到底'

VERTICAL_NAME = '骑车鹈鹕九宫格纸艺-竖版3比4.png'
HORIZONTAL_NAME = '骑车鹈鹕九宫格纸艺-横版4比3.png'


def serve(directory):
    class Handler(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass

    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Handler, directory=directory))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv.server_address[1]


def launch_browser(p):
    args = ['--enable-gpu', '--ignore-gpu-blocklist'] + (['--use-angle=d3d11'] if os.name == 'nt' else [])
    for name, kw in [
        ('msedge', dict(channel='msedge', headless=True, args=args)),
        ('chrome', dict(channel='chrome', headless=True, args=args)),
        ('default', dict(headless=True, args=args)),
    ]:
        try:
            b = p.chromium.launch(**kw)
            print(f'Browser launched: {name}')
            return b
        except Exception:
            continue
    raise SystemExit('Could not launch browser')


def capture_3d_base(browser, port, width, height, cam_cfg, out_path):
    pg = browser.new_page(viewport={'width': width, 'height': height})
    pg.set_default_timeout(0)
    pg.goto(f'http://127.0.0.1:{port}/index.html?capture&size={width}x{height}')
    pg.wait_for_function('window.__papercraft && window.__papercraft.ready', timeout=90000)

    # Step deterministically to cfg.time and frame an axis-aligned partial-world macro hero composition
    # (unobstructed cycling pelican crossing the 4-world seam between Bamboo Hot-Air Balloons,
    # Starlight Meshing Gears, Compass Plaza, and Pink Sakura Blossom Trees!).
    pg.evaluate("""(cfg) => {
        const P = window.__papercraft;
        P.restart();
        P.step(cfg.time, 60);

        const deg = Math.PI / 180;
        const az = cfg.azimDeg * deg;
        const el = cfg.pitchDeg * deg;
        const tx = cfg.tx, ty = cfg.ty, tz = cfg.tz;

        P.camera.fov = cfg.fov;
        P.camera.aspect = cfg.width / cfg.height;
        P.camera.updateProjectionMatrix();

        P.camera.position.set(
            tx + Math.sin(az) * Math.cos(el) * cfg.dist,
            ty + Math.sin(el) * cfg.dist,
            tz + Math.cos(az) * Math.cos(el) * cfg.dist
        );
        P.camera.lookAt(tx, ty, tz);
        P.camera.updateMatrixWorld(true);

        P.post.focus.set(cfg.fx, 1.85, cfg.fz);
        P.post.o.focusBand = cfg.focusBand;
        P.post.o.ramp = 0.36;
        P.post.o.maxBlur = cfg.maxBlur;
        P.post.o.hazeStart = 45;
        P.post.o.hazeEnd = 165;
        P.post.o.hazeAmount = 0.06;
        P.post.o.exposure = cfg.exposure;
        P.post.apply();
        P.post.render(cfg.time);
    }""", {**cam_cfg, 'width': width, 'height': height})

    pg.screenshot(path=out_path)
    pg.close()
    print(f'Captured raw 3D base: {out_path} ({width}x{height})')


def build_cover_html(raw_b64, font_b64, mode):
    is_vert = (mode == '3x4')
    W, H = (1080, 1440) if is_vert else (1440, 1080)
    gap = 24 if is_vert else 18
    title_size = 124 if is_vert else 122
    title_lh = title_size + 12

    # Subtle top gradient (no top brand -> keep upper miniature worlds vivid)
    # Sleek bottom ink-black gradient tailored so pelican, bamboo balloons, meshing brass gears & sakura shine crisply!
    top_grad_h = 130 if is_vert else 100
    bot_grad_top = 730 if is_vert else 520
    bot_grad_h = H - bot_grad_top

    if is_vert:
        title_html = f'<div class="title">{TITLE_3X4[0]}<br/>{TITLE_3X4[1]}</div>'
        bot_grad_css = (
            'linear-gradient(to bottom,'
            ' rgba(10,12,16,0.00) 0%,'
            ' rgba(10,12,16,0.28) 24%,'
            ' rgba(10,12,16,0.82) 48%,'
            ' rgba(10,12,16,0.95) 74%,'
            ' rgba(10,12,16,0.98) 100%)'
        )
    else:
        title_html = f'<div class="title">{TITLE_4X3}</div>'
        bot_grad_css = (
            'linear-gradient(to bottom,'
            ' rgba(10,12,16,0.00) 0%,'
            ' rgba(10,12,16,0.30) 24%,'
            ' rgba(10,12,16,0.84) 50%,'
            ' rgba(10,12,16,0.95) 76%,'
            ' rgba(10,12,16,0.98) 100%)'
        )

    return f"""<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<style>
  @font-face {{
    font-family: 'NotoSansSC';
    src: url(data:font/ttf;base64,{font_b64}) format('truetype');
    font-weight: 100 900;
    font-style: normal;
  }}
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  html, body {{
    width: {W}px;
    height: {H}px;
    overflow: hidden;
    background: #0A0C10;
    font-family: 'NotoSansSC', 'Microsoft YaHei', sans-serif;
    -webkit-font-smoothing: antialiased;
  }}
  .artboard {{
    position: relative;
    width: {W}px;
    height: {H}px;
    overflow: hidden;
    background: #0A0C10;
  }}
  .hero {{
    position: absolute;
    inset: 0;
    width: {W}px;
    height: {H}px;
    object-fit: cover;
    display: block;
  }}
  .grad-top {{
    position: absolute;
    left: 0; right: 0; top: 0;
    height: {top_grad_h}px;
    background: linear-gradient(to bottom, rgba(10,12,16,0.22) 0%, rgba(10,12,16,0.06) 55%, rgba(10,12,16,0.00) 100%);
    pointer-events: none;
  }}
  .grad-bot {{
    position: absolute;
    left: 0; right: 0; top: {bot_grad_top}px;
    height: {bot_grad_h}px;
    background: {bot_grad_css};
    pointer-events: none;
  }}
  .content {{
    position: absolute;
    left: 72px;
    right: 72px;
    bottom: 72px;
    display: flex;
    flex-direction: column;
    gap: {gap}px;
  }}
  .divider {{
    width: 100%;
    height: 1px;
    background: rgba(245, 243, 239, 0.30);
  }}
  .tag-row {{
    display: flex;
    align-items: center;
    gap: 14px;
  }}
  .tag-sq {{
    width: 8px;
    height: 8px;
    background: #FF5A1F;
    flex-shrink: 0;
  }}
  .tag-text {{
    color: #FF5A1F;
    font-size: 32px;
    line-height: 46px;
    font-weight: 500;
    letter-spacing: 4px;
    text-shadow: 0 2px 10px rgba(10, 12, 16, 0.60);
  }}
  .title {{
    color: #F5F3EF;
    font-size: {title_size}px;
    line-height: {title_lh}px;
    font-weight: 800;
    letter-spacing: -2px;
    text-shadow: 0 2px 12px rgba(10, 12, 16, 0.60);
  }}
  .subtitle {{
    color: #A8ABB4;
    font-size: 44px;
    line-height: 60px;
    font-weight: 400;
    letter-spacing: 0px;
    text-shadow: 0 2px 10px rgba(10, 12, 16, 0.60);
  }}
</style>
</head>
<body>
  <div class="artboard">
    <img class="hero" src="data:image/png;base64,{raw_b64}"/>
    <div class="grad-top"></div>
    <div class="grad-bot"></div>
    <div class="content">
      <div class="divider"></div>
      <div class="tag-row">
        <div class="tag-sq"></div>
        <div class="tag-text">{TAG_TEXT}</div>
      </div>
      {title_html}
      <div class="subtitle">{SUBTITLE}</div>
    </div>
  </div>
</body>
</html>"""


def render_cover_png(browser, html_str, width, height, out_path, thumb_path):
    pg = browser.new_page(viewport={'width': width, 'height': height}, device_scale_factor=1)
    pg.set_content(html_str, wait_until='load')
    pg.evaluate('() => document.fonts.ready')
    pg.screenshot(path=out_path)
    pg.close()
    im = Image.open(out_path)
    assert im.size == (width, height), f'Unexpected size {im.size} != {(width, height)}'
    # Save 360px-wide thumbnail for mobile feed legibility check
    th_h = round(height * (360 / width))
    im.resize((360, th_h), Image.Resampling.LANCZOS).save(thumb_path)
    print(f'Rendered cover: {out_path} ({im.size[0]}x{im.size[1]}) + thumb {thumb_path}')


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    raw_3x4 = os.path.join(OUT_DIR, '_raw_3x4.png')
    raw_4x3 = os.path.join(OUT_DIR, '_raw_4x3.png')

    # Partial-world hero macro at the 4-world junction (Bamboo Hot-Air Balloons + Starlight Meshing Gears + Pink Sakura + Compass Plaza!)
    # Aligned to the project's updated near-axis finale orientation, with generous wheel clearance above divider and unclipped brass gears!
    cam_3x4 = dict(
        time=34.25,
        fov=26.5,
        azimDeg=11.0,
        pitchDeg=33.0,
        dist=47.0,
        tx=14.4, ty=1.15, tz=20.9,
        fx=12.4, fz=23.2,
        focusBand=0.49,
        maxBlur=7.0,
        exposure=0.89,
    )
    cam_4x3 = dict(
        time=34.28,
        fov=26.5,
        azimDeg=11.0,
        pitchDeg=31.5,
        dist=43.0,
        tx=14.2, ty=1.10, tz=21.2,
        fx=12.4, fz=23.4,
        focusBand=0.49,
        maxBlur=7.0,
        exposure=0.89,
    )

    from playwright.sync_api import sync_playwright
    port = serve(ROOT)

    with open(FONT_SRC, 'rb') as f:
        font_b64 = base64.b64encode(f.read()).decode('ascii')

    with sync_playwright() as p:
        browser = launch_browser(p)
        capture_3d_base(browser, port, 1080, 1440, cam_3x4, raw_3x4)
        capture_3d_base(browser, port, 1440, 1080, cam_4x3, raw_4x3)

        with open(raw_3x4, 'rb') as f:
            b64_3x4 = base64.b64encode(f.read()).decode('ascii')
        with open(raw_4x3, 'rb') as f:
            b64_4x3 = base64.b64encode(f.read()).decode('ascii')

        render_cover_png(
            browser,
            build_cover_html(b64_3x4, font_b64, '3x4'),
            1080, 1440,
            os.path.join(OUT_DIR, VERTICAL_NAME),
            os.path.join(OUT_DIR, '_thumb_3x4.png'),
        )
        render_cover_png(
            browser,
            build_cover_html(b64_4x3, font_b64, '4x3'),
            1440, 1080,
            os.path.join(OUT_DIR, HORIZONTAL_NAME),
            os.path.join(OUT_DIR, '_thumb_4x3.png'),
        )
        browser.close()


if __name__ == '__main__':
    main()
