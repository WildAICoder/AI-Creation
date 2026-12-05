"""
Pixel-exact compositor for FULL-BLEED bright interior social covers (3:4 1080x1440 & 4:3 1440x1080).
Follows social-cover-series design-spec.md ('亮底图' bright-base mode):
- Full-bleed edge-to-edge 3D interior render (ZERO black borders around top, left, or right!)
- Smooth bottom-only #0A0C10 scrim strictly beneath the typography zone so chairs, desk,
  3D printer bay, pegboard, and cabinets stay 100% sunny & bright
- Palette: #0A0C10, #F5F3EF, #FF5A1F, #A8ABB4 | Font: NotoSansSC-VF.ttf (800 / 500 / 400)
"""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

PROJECT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW_DIR = os.path.join(PROJECT_DIR, "outputs", "_raw")
OUT_DIR = os.path.join(PROJECT_DIR, "outputs")
os.makedirs(OUT_DIR, exist_ok=True)

FONT_PATH = r"C:\Windows\Fonts\NotoSansSC-VF.ttf"

INK_BLACK = (10, 12, 16)          # #0A0C10
PAPER_WHITE = (245, 243, 239)     # #F5F3EF
ACCENT_ORANGE = (255, 90, 31)     # #FF5A1F
SECONDARY_GREY = (182, 185, 194)  # clean legible warm-cool light grey over #0A0C10 scrim


def load_noto(size: int, weight: int) -> ImageFont.FreeTypeFont:
    font = ImageFont.truetype(FONT_PATH, size)
    font.set_variation_by_axes([weight])
    return font


def draw_tracked_text(
    canvas: Image.Image,
    x: float,
    y_top: float,
    line_height: float,
    text: str,
    font: ImageFont.FreeTypeFont,
    color: tuple,
    tracking: float = 0.0,
    shadow: bool = True,
):
    bbox = font.getbbox(text)
    glyph_h = bbox[3] - bbox[1]
    draw_y = y_top + (line_height - glyph_h) * 0.5 - bbox[1]

    txt_layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(txt_layer)
    cx = float(x)
    for i, ch in enumerate(text):
        d.text((cx, draw_y), ch, font=font, fill=(*color, 255))
        cx += font.getlength(ch)
        if i < len(text) - 1:
            cx += tracking

    if shadow:
        alpha = txt_layer.getchannel("A")
        sh_alpha = alpha.point(lambda a: int(a * 0.60))
        sh_layer = Image.new("RGBA", canvas.size, (*INK_BLACK, 0))
        sh_layer.putalpha(sh_alpha)
        sh_offset = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
        sh_offset.paste(sh_layer, (0, 2))
        sh_offset = sh_offset.filter(ImageFilter.GaussianBlur(radius=10))
        canvas.alpha_composite(sh_offset)

    canvas.alpha_composite(txt_layer)
    return cx - x


def make_vertical_gradient(w: int, h: int, y_start: int, grad_h: int, stops: list) -> Image.Image:
    arr = np.zeros((h, w, 4), dtype=np.uint8)
    arr[:, :, 0] = INK_BLACK[0]
    arr[:, :, 1] = INK_BLACK[1]
    arr[:, :, 2] = INK_BLACK[2]

    y0 = max(0, y_start)
    y1 = min(h, y_start + grad_h)
    if y1 <= y0:
        return Image.fromarray(arr, "RGBA")

    ys = np.arange(y0, y1, dtype=np.float32)
    t = np.clip((ys - y_start) / float(max(1, grad_h)), 0.0, 1.0)
    pos_arr = np.array([s[0] for s in stops], dtype=np.float32)
    alp_arr = np.array([s[1] for s in stops], dtype=np.float32)
    alpha_1d = np.interp(t, pos_arr, alp_arr)
    arr[y0:y1, :, 3] = np.clip(alpha_1d * 255.0, 0, 255).astype(np.uint8)[:, None]
    if y1 < h and stops[-1][1] > 0:
        arr[y1:h, :, 3] = int(stops[-1][1] * 255)
    return Image.fromarray(arr, "RGBA")


def compose_vertical():
    W, H = 1080, 1440
    MARGIN = 72
    CONTENT_W = W - MARGIN * 2  # 936

    base = Image.open(os.path.join(RAW_DIR, "hero_3x4.png")).convert("RGBA")
    if base.size != (W, H):
        base = base.resize((W, H), Image.Resampling.LANCZOS)

    # Bottom-only scrim: smooth dark floor starting at y=745 so '3D 实景空间' pops over any bright chair edge
    bot_grad = make_vertical_gradient(
        W, H, 745, 695,
        [(0.0, 0.0), (0.32, 0.56), (0.62, 0.86), (0.86, 0.94), (1.0, 0.97)],
    )
    base.alpha_composite(bot_grad)

    GAP = 18
    TAG_H = 44
    TITLE_SIZE = 108
    TITLE_LH = TITLE_SIZE + 12  # 120
    SUB_H = 56

    y_sub = H - MARGIN - SUB_H             # 1312
    y_title2 = y_sub - GAP - TITLE_LH      # 1174
    y_title1 = y_title2 - TITLE_LH         # 1054
    y_tag = y_title1 - GAP - TAG_H         # 992
    y_div = y_tag - GAP - 1                # 973

    div_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dd = ImageDraw.Draw(div_layer)
    dd.rectangle([MARGIN, y_div, MARGIN + CONTENT_W, y_div + 1], fill=(*PAPER_WHITE, 85))
    sq_y = int(round(y_tag + (TAG_H - 8) * 0.5))
    dd.rectangle([MARGIN, sq_y, MARGIN + 8, sq_y + 8], fill=(*ACCENT_ORANGE, 255))
    base.alpha_composite(div_layer)

    f_tag = load_noto(32, 500)
    f_title = load_noto(TITLE_SIZE, 800)
    f_sub = load_noto(42, 400)

    draw_tracked_text(base, MARGIN + 8 + 14, y_tag, TAG_H, "三维建模", f_tag, ACCENT_ORANGE, tracking=4.0)
    w1 = draw_tracked_text(base, MARGIN, y_title1, TITLE_LH, "当我把网友的家", f_title, PAPER_WHITE, tracking=-2.0)
    w2 = draw_tracked_text(base, MARGIN, y_title2, TITLE_LH, "做成了建模", f_title, PAPER_WHITE, tracking=-2.0)
    ws = draw_tracked_text(base, MARGIN, y_sub, SUB_H, "原木奶油双人电竞房 · 打印飘窗", f_sub, SECONDARY_GREY, tracking=0.0)
    print(f"3:4 widths: title1={w1:.0f}px, title2={w2:.0f}px, sub={ws:.0f}px (limit {CONTENT_W}px)")

    out_path = os.path.join(OUT_DIR, "双人电竞书房-竖版3比4.png")
    base.convert("RGB").save(out_path, "PNG", optimize=True)
    print(f"Saved full-bleed vertical 3:4 cover: {out_path}")


def compose_horizontal():
    W, H = 1440, 1080
    MARGIN = 72
    CONTENT_W = W - MARGIN * 2  # 1296

    base = Image.open(os.path.join(RAW_DIR, "hero_4x3.png")).convert("RGBA")
    if base.size != (W, H):
        base = base.resize((W, H), Image.Resampling.LANCZOS)

    # Bottom-only scrim for 4:3 bright interior
    bot_grad = make_vertical_gradient(
        W, H, 520, 560,
        [(0.0, 0.0), (0.32, 0.44), (0.62, 0.82), (0.86, 0.93), (1.0, 0.96)],
    )
    base.alpha_composite(bot_grad)

    GAP = 18
    TAG_H = 46
    TITLE_SIZE = 104
    TITLE_LH = TITLE_SIZE + 12  # 116
    SUB_H = 60

    y_sub = H - MARGIN - SUB_H             # 948
    y_title = y_sub - GAP - TITLE_LH       # 814
    y_tag = y_title - GAP - TAG_H          # 750
    y_div = y_tag - GAP - 1                # 731

    div_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dd = ImageDraw.Draw(div_layer)
    dd.rectangle([MARGIN, y_div, MARGIN + CONTENT_W, y_div + 1], fill=(*PAPER_WHITE, 85))
    sq_y = int(round(y_tag + (TAG_H - 8) * 0.5))
    dd.rectangle([MARGIN, sq_y, MARGIN + 8, sq_y + 8], fill=(*ACCENT_ORANGE, 255))
    base.alpha_composite(div_layer)

    f_tag = load_noto(32, 500)
    f_title = load_noto(TITLE_SIZE, 800)
    f_sub = load_noto(42, 400)

    draw_tracked_text(base, MARGIN + 8 + 14, y_tag, TAG_H, "三维建模", f_tag, ACCENT_ORANGE, tracking=4.0)
    wt = draw_tracked_text(base, MARGIN, y_title, TITLE_LH, "当我把网友的家做成了建模", f_title, PAPER_WHITE, tracking=-2.0)
    ws = draw_tracked_text(base, MARGIN, y_sub, SUB_H, "原木奶油双人电竞房 · 打印飘窗", f_sub, SECONDARY_GREY, tracking=0.0)
    print(f"4:3 widths: title={wt:.0f}px, sub={ws:.0f}px (limit {CONTENT_W}px)")

    out_path = os.path.join(OUT_DIR, "双人电竞书房-横版4比3.png")
    base.convert("RGB").save(out_path, "PNG", optimize=True)
    print(f"Saved full-bleed horizontal 4:3 cover: {out_path}")


if __name__ == "__main__":
    compose_vertical()
    compose_horizontal()
    print("=== FULL-BLEED COVERS COMPOSITED SUCCESSFULLY ===")
