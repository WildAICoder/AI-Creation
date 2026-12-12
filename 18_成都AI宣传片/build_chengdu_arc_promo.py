import os
import subprocess
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

# Paths
BASE_DIR = r"c:\Users\13065\Desktop\gemini\chengdu-promo"
RAW_DIR = os.path.join(BASE_DIR, "arc_raw")
WORK_DIR = os.path.join(BASE_DIR, "work")
OUT_DIR = os.path.join(BASE_DIR, "output")
REF_AUDIO = os.path.join(BASE_DIR, "ref", "ref_audio.wav")
os.makedirs(WORK_DIR, exist_ok=True)
os.makedirs(OUT_DIR, exist_ok=True)

# Master output spec (exact match to index.mp4)
W, H = 1920, 1080
FPS = 30
TOTAL_FRAMES = 576  # 19.200s @ 30fps

# Master circle geometry fitted from index.mp4
ARC_CX, ARC_CY, ARC_R = 960, 1883, 1403

# Exact 28-shot beat-synced cut table from index.mp4:
# (shot_id, start_frame, end_frame, zh_title, en_title, scale, dx, dy, trim_start_sec, force_ink)
# force_ink: None (auto by sky luminance), 'light' (white text), 'dark' (charcoal text)
SHOTS = [
    (1,   0,  69, "兴隆湖",       "XINGLONG LAKE",         1.09, 0, -38, 0.12, None),
    (2,  69,  99, "大熊猫基地",   "PANDA BASE",            1.06, 0, -25, 0.15, "light"),
    (3,  99, 117, "龙泉水蜜桃",   "LONGQUAN PEACH",        1.11, 0, -48, 0.20, "light"),
    (4, 117, 132, "安顺廊桥",     "ANSHUN BRIDGE",         1.05, 0, -18, 0.20, "dark"),
    (5, 132, 147, "成都科幻馆",   "SCIENCE FICTION MUSEUM",1.13, 0, -58, 0.15, "dark"),
    (6, 147, 172, "武侯祠",       "WUHOU SHRINE",          1.10, 0, -42, 0.20, "light"),
    (7, 172, 184, "川剧锣鼓",     "SICHUAN OPERA DRUM",    1.05, 0, -18, 0.20, "light"),
    (8, 184, 198, "金沙太阳神鸟", "SUN & IMMORTAL BIRDS",  1.02, 0,   0, 0.25, "light"),
    (9, 198, 211, "市花芙蓉",     "HIBISCUS FLOWER",       1.04, 0, -14, 0.12, "dark"),
    (10,211, 235, "军屯锅盔",     "JUNTUN GUOKUI",         1.04, 0, -14, 0.15, "light"),
    (11,235, 249, "鹤鸣盖碗茶",   "GAIWAN TEA",            1.11, 0, -48, 0.25, "light"),
    (12,249, 261, "九宫格火锅",   "SICHUAN HOTPOT",        1.04, 0, -14, 0.25, "light"),
    (13,261, 273, "钟水饺",       "ZHONG DUMPLINGS",       1.03, 0,  -6, 0.25, "light"),
    (14,273, 291, "四川泡菜坛",   "SICHUAN PICKLE JAR",    1.08, 0, -35, 0.20, "light"),
    (15,291, 303, "崇州竹编",     "CHONGZHOU BAMBOO WEAVE",1.05, 0, -18, 0.20, "light"),
    (16,303, 318, "都江堰鱼嘴",   "DUJIANGYAN",            1.09, 0, -36, 0.20, "dark"),
    (17,318, 331, "东安湖体育公园","DONG'AN LAKE ARENA",   1.12, 0, -52, 0.20, "dark"),
    (18,331, 346, "国色天乡摩天轮","CHENGDU FERRIS WHEEL", 1.13, 0, -55, 0.20, "light"),
    (19,346, 366, "凤凰山体育公园","PHOENIX HILL STADIUM", 1.08, 0, -32, 0.20, "light"),
    (20,366, 387, "交子之环",     "JIAOZI RING",           1.03, 0,  -8, 0.20, "light"),
    (21,387, 411, "青白江国际铁路港","RAILWAY PORT",       1.10, 0, -42, 0.20, "dark"),
    (22,411, 423, "天府绿道",     "TIANFU GREENWAY",       1.11, 0, -48, 0.20, "light"),
    (23,423, 441, "锦里古街",     "JINLI ANCIENT STREET",  1.07, 0, -30, 0.20, "light"),
    (24,441, 453, "锦江弯道",     "JINJIANG RIVER",        1.26, 0, -118, 0.20, "dark"),
    (25,453, 465, "西岭雪山",     "XILING SNOW MOUNTAIN",  1.09, 0, -38, 0.20, "dark"),
    (26,465, 480, "天府农博园",   "TIANFU AGRO-EXPO",      1.06, 0, -20, 0.20, "light"),
    (27,480, 517, "天府国际机场", "TIANFU AIRPORT",        1.12, 0, -55, 0.15, "dark"),
    (28,517, 576, "中国 · 成都",  "CHENGDU · CHINA",       1.11, 0, -48, 0.15, "light"),
]

# Font paths
FONT_SERIF_ZH = r"C:\Windows\Fonts\NotoSerifSC-VF.ttf"
FONT_STSONG = r"C:\Windows\Fonts\STSONG.TTF"
FONT_KAITI = r"C:\Windows\Fonts\STKAITI.TTF"
FONT_EN_BOLD = r"C:\Windows\Fonts\georgiab.ttf"
if not os.path.exists(FONT_EN_BOLD):
    FONT_EN_BOLD = r"C:\Windows\Fonts\timesbd.ttf"


def load_zh_font(size, weight=650):
    if os.path.exists(FONT_SERIF_ZH):
        f = ImageFont.truetype(FONT_SERIF_ZH, size)
        try:
            f.set_variation_by_axes([weight])
        except Exception:
            pass
        return f
    return ImageFont.truetype(FONT_STSONG, size)

# Precompute subtle cinematic vignette (very gentle: 1.0 center -> 0.89 corners)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
nx = (xx - W * 0.5) / (W * 0.5)
ny = (yy - H * 0.5) / (H * 0.5)
rad2 = nx * nx + ny * ny
VIGNETTE = np.clip(1.0 - 0.08 * rad2, 0.88, 1.0)[..., None].astype(np.float32)

# Subtle S-curve film LUT for cohesive richness
_x = np.linspace(0, 1, 256)
_y = np.clip(_x + 0.025 * np.sin(2 * np.pi * (_x - 0.5)), 0, 1)
FILM_LUT = (_y * 255.0).round().astype(np.uint8)


def draw_tracked_text(draw, text, cx, y, font, spacing, fill):
    """Draw horizontally centered text with custom letter-spacing."""
    widths = []
    for ch in text:
        bbox = draw.textbbox((0, 0), ch, font=font)
        widths.append(bbox[2] - bbox[0])
    total_w = sum(widths) + spacing * max(0, len(text) - 1)
    x = cx - total_w / 2.0
    for ch, cw in zip(text, widths):
        draw.text((x, y), ch, font=font, fill=fill)
        x += cw + spacing
    return total_w


def make_caption_overlay(zh_text, en_text, is_dark_ink=False):
    """Create bold, prominent transparent RGBA overlay matching index.mp4 layout."""
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    soft_glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    tight_shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))

    font_zh = load_zh_font(60, weight=650)
    font_en = ImageFont.truetype(FONT_EN_BOLD, 22)

    zh_y = 228
    en_y = 312
    zh_spacing = 18 if len(zh_text) <= 5 else 12
    en_spacing = 6

    if is_dark_ink:
        main_fill = (20, 24, 30, 252)
        sub_fill = (32, 38, 46, 238)
        glow_fill = (255, 255, 255, 165)
        tight_fill = (255, 255, 255, 195)
    else:
        main_fill = (255, 255, 255, 255)
        sub_fill = (246, 248, 252, 242)
        glow_fill = (0, 0, 0, 175)
        tight_fill = (0, 0, 0, 225)

    # Wide soft glyph-hugging shadow (no oval box!) for clean cinema contrast on any texture
    gd = ImageDraw.Draw(soft_glow)
    draw_tracked_text(gd, zh_text, W // 2, zh_y + 2, font_zh, zh_spacing, glow_fill)
    draw_tracked_text(gd, en_text, W // 2, en_y + 1, font_en, en_spacing, glow_fill)
    soft_glow = soft_glow.filter(ImageFilter.GaussianBlur(radius=14))

    # Crisp tight drop shadow right behind strokes
    td = ImageDraw.Draw(tight_shadow)
    draw_tracked_text(td, zh_text, W // 2, zh_y + 3, font_zh, zh_spacing, tight_fill)
    draw_tracked_text(td, en_text, W // 2, en_y + 2, font_en, en_spacing, tight_fill)
    tight_shadow = tight_shadow.filter(ImageFilter.GaussianBlur(radius=4))

    d = ImageDraw.Draw(layer)
    draw_tracked_text(d, zh_text, W // 2, zh_y, font_zh, zh_spacing, main_fill)
    draw_tracked_text(d, en_text, W // 2, en_y, font_en, en_spacing, sub_fill)

    combined = Image.alpha_composite(Image.alpha_composite(soft_glow, tight_shadow), layer)
    return np.array(combined, dtype=np.uint8)


def make_finale_overlay():
    """Create grand prominent finale title lockup:
    '中 国 · 成 都' + cinnabar red vertical seal '蓉城' + '公 园 城 市    幸 福 成 都'."""
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    soft_glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    tight_shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))

    font_main = load_zh_font(104, weight=650)
    font_sub = load_zh_font(36, weight=500)
    font_seal = ImageFont.truetype(FONT_KAITI if os.path.exists(FONT_KAITI) else FONT_STSONG, 34)

    main_text = "中国·成都"
    main_spacing = 26
    sub_text = "公园城市   幸福成都"
    sub_spacing = 14

    cx_title = W // 2 - 26
    main_y = 196
    sub_y = 336

    def draw_finale_main(dr, cx, y, fill):
        widths = []
        for ch in main_text:
            bb = dr.textbbox((0, 0), ch, font=font_main)
            widths.append(bb[2] - bb[0])
        gaps = []
        for i in range(len(main_text) - 1):
            if main_text[i] == "·" or main_text[i + 1] == "·":
                gaps.append(14)
            else:
                gaps.append(main_spacing)
        tw_sum = sum(widths) + sum(gaps)
        x = cx - tw_sum / 2.0
        for idx, (ch, cw) in enumerate(zip(main_text, widths)):
            dr.text((x, y), ch, font=font_main, fill=fill)
            x += cw + (gaps[idx] if idx < len(gaps) else 0)
        return tw_sum

    # Wide soft glyph-hugging shadow (zero oval halo over skyline!)
    gd = ImageDraw.Draw(soft_glow)
    total_w = draw_finale_main(gd, cx_title, main_y + 3, (0, 0, 0, 210))
    draw_tracked_text(gd, sub_text, W // 2, sub_y + 2, font_sub, sub_spacing, (0, 0, 0, 200))
    soft_glow = soft_glow.filter(ImageFilter.GaussianBlur(radius=16))

    # Tight drop shadow
    td = ImageDraw.Draw(tight_shadow)
    draw_finale_main(td, cx_title, main_y + 4, (0, 0, 0, 235))
    draw_tracked_text(td, sub_text, W // 2, sub_y + 3, font_sub, sub_spacing, (0, 0, 0, 225))

    d = ImageDraw.Draw(layer)
    draw_finale_main(d, cx_title, main_y, (255, 255, 255, 255))
    draw_tracked_text(d, sub_text, W // 2, sub_y, font_sub, sub_spacing, (248, 250, 254, 248))

    # Cinnabar red vertical seal stamp '蓉城' on the right of the main title
    seal_x = int(cx_title + total_w / 2.0 + 30)
    seal_y = main_y + 8
    seal_w, seal_h = 56, 108
    td.rounded_rectangle([seal_x + 3, seal_y + 4, seal_x + seal_w + 3, seal_y + seal_h + 4], radius=7, fill=(0, 0, 0, 185))
    tight_shadow = tight_shadow.filter(ImageFilter.GaussianBlur(radius=8))

    d.rounded_rectangle([seal_x, seal_y, seal_x + seal_w, seal_y + seal_h], radius=7, fill=(188, 36, 40, 246))
    d.rounded_rectangle([seal_x + 3, seal_y + 3, seal_x + seal_w - 3, seal_y + seal_h - 3], radius=5, outline=(255, 228, 218, 105), width=1)
    for idx, ch in enumerate(["蓉", "城"]):
        bb = d.textbbox((0, 0), ch, font=font_seal)
        cw = bb[2] - bb[0]
        ch_h = bb[3] - bb[1]
        tx = seal_x + (seal_w - cw) / 2.0 - bb[0]
        ty = seal_y + 12 + idx * 45 + (40 - ch_h) / 2.0 - bb[1]
        d.text((tx, ty), ch, font=font_seal, fill=(255, 248, 242, 252))

    combined = Image.alpha_composite(Image.alpha_composite(soft_glow, tight_shadow), layer)
    return np.array(combined, dtype=np.uint8)


def load_clip_frames(path):
    """Load all BGR frames of a 3s clip into memory (72 frames @ 720p is small & super fast)."""
    cap = cv2.VideoCapture(path)
    fps = cap.get(cv2.CAP_PROP_FPS) or 24.0
    frames = []
    while True:
        ok, f = cap.read()
        if not ok:
            break
        frames.append(f)
    cap.release()
    return frames, fps


def get_interpolated_frame(frames, src_fps, t_sec):
    """Smooth temporal blend between adjacent 24fps frames for silky 30fps playback."""
    pos = t_sec * src_fps
    max_idx = len(frames) - 1
    pos = max(0.0, min(float(max_idx), pos))
    i0 = int(np.floor(pos))
    i1 = min(max_idx, i0 + 1)
    frac = pos - i0
    if frac < 1e-3 or i0 == i1:
        return frames[i0]
    return cv2.addWeighted(frames[i0], 1.0 - frac, frames[i1], frac, 0.0)


def align_and_grade_frame(frame_bgr, scale, dx, dy):
    """Upscale 720p -> 1080p, apply exact (scale, dx, dy) arc lock, subtle sharpening + film LUT + vignette."""
    # Ensure scale is large enough so shift never exposes black border
    min_scale_y = 1.0 + (abs(dy) + 4) / (H * 0.5)
    min_scale_x = 1.0 + (abs(dx) + 4) / (W * 0.5)
    eff_scale = max(scale, min_scale_y, min_scale_x)

    # Direct single-pass affine transform from 1280x720 -> 1920x1080 for maximum crispness!
    sh, sw = frame_bgr.shape[:2]
    sx = (W / sw) * eff_scale
    sy = (H / sh) * eff_scale
    tx = (W * 0.5) - (sw * 0.5) * sx + dx
    ty = (H * 0.5) - (sh * 0.5) * sy + dy
    M = np.array([[sx, 0.0, tx], [0.0, sy, ty]], dtype=np.float32)
    warped = cv2.warpAffine(frame_bgr, M, (W, H), flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REFLECT_101)

    # Subtle unsharp mask for crisp 1080p detail
    blur = cv2.GaussianBlur(warped, (0, 0), 1.2)
    sharp = cv2.addWeighted(warped, 1.18, blur, -0.18, 0)

    # Cohesive subtle film S-curve LUT
    graded = cv2.LUT(sharp, FILM_LUT)

    # Gentle cinematic vignette
    out = np.clip(graded.astype(np.float32) * VIGNETTE, 0, 255).astype(np.uint8)
    return out


def alpha_blend_bgr(frame_bgr, overlay_rgba, opacity=1.0):
    """Fast ROI alpha blend onto BGR frame (captions live strictly within y=100..470)."""
    if opacity <= 0.001:
        return frame_bgr
    y0, y1 = 100, 470
    sub_ov = overlay_rgba[y0:y1]
    alpha = (sub_ov[:, :, 3:4].astype(np.float32) / 255.0) * opacity
    ov_bgr = sub_ov[:, :, [2, 1, 0]].astype(np.float32)
    out = frame_bgr.copy()
    out[y0:y1] = np.clip(out[y0:y1].astype(np.float32) * (1.0 - alpha) + ov_bgr * alpha, 0, 255).astype(np.uint8)
    return out


def main():
    tmp_video = os.path.join(WORK_DIR, "chengdu_arc_silent.mp4")
    final_video = os.path.join(OUT_DIR, "chengdu_arc_promo_19s.mp4")

    # Pipe raw BGR frames directly into ffmpeg for highest quality H.264 encoding
    cmd = [
        "ffmpeg", "-y",
        "-f", "rawvideo", "-vcodec", "rawvideo",
        "-s", f"{W}x{H}", "-pix_fmt", "bgr24", "-r", str(FPS),
        "-i", "-",
        "-i", REF_AUDIO,
        "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "libx264", "-preset", "medium", "-crf", "16",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "256k", "-ar", "44100",
        "-movflags", "+faststart",
        "-t", f"{TOTAL_FRAMES / FPS:.3f}",
        final_video,
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)

    # Also build TWO 28-shot QA sheets:
    # 1. arc_qa_after_align_guide.jpg (with yellow master circle overlaid to verify sub-pixel lock!)
    # 2. arc_qa_final_clean.jpg (clean final rendered mid-frames with titles!)
    cols, rows = 4, 7
    tw, th = 480, 270
    qa_guide = Image.new("RGB", (cols * tw, rows * th), (10, 10, 14))
    qa_clean = Image.new("RGB", (cols * tw, rows * th), (10, 10, 14))
    dg = ImageDraw.Draw(qa_guide)

    finale_overlay = make_finale_overlay()
    frames_written = 0

    for (shot_id, f_start, f_end, zh_title, en_title, scale, dx, dy, trim_start, force_ink) in SHOTS:
        clip_path = os.path.join(RAW_DIR, f"shot{shot_id:02d}.mp4")
        frames, src_fps = load_clip_frames(clip_path)
        n_out = f_end - f_start
        dur_out = n_out / FPS

        # Make sure trim_start + dur_out fits inside clip duration (~3.00s)
        clip_dur = (len(frames) - 1) / src_fps
        t0 = min(trim_start, max(0.0, clip_dur - dur_out - 0.02))

        # Check sky brightness at mid-frame to determine dark vs light ink if auto
        mid_raw = get_interpolated_frame(frames, src_fps, t0 + dur_out * 0.5)
        mid_aligned = align_and_grade_frame(mid_raw, scale, dx, dy)
        sky_patch = mid_aligned[255:355, 700:1220]
        sky_luma = float(np.mean(cv2.cvtColor(sky_patch, cv2.COLOR_BGR2GRAY)))
        if force_ink == "dark":
            use_dark = True
        elif force_ink == "light":
            use_dark = False
        else:
            use_dark = sky_luma > 168.0

        overlay = finale_overlay if shot_id == 28 else make_caption_overlay(zh_title, en_title, is_dark_ink=use_dark)
        print(f"Shot {shot_id:02d} [{f_start:3d}..{f_end:3d}) {dur_out:.2f}s | {zh_title:8s} | luma={sky_luma:5.1f} ink={'DARK' if use_dark else 'LIGHT'} | scale={scale:.2f} dy={dy:+d}")

        mid_local = n_out // 2
        for k in range(n_out):
            t_src = t0 + (k / FPS)
            raw_f = get_interpolated_frame(frames, src_fps, t_src)
            out_f = align_and_grade_frame(raw_f, scale, dx, dy)

            if shot_id == 28:
                # Smooth fade-in of grand finale title over first 10 frames (0.33s), hold cleanly to end
                op = min(1.0, max(0.0, (k - 2) / 10.0))
                out_f = alpha_blend_bgr(out_f, overlay, opacity=op)
            else:
                out_f = alpha_blend_bgr(out_f, overlay, opacity=1.0)

            # Subtle 6-frame fade-in from black on Shot 01 start (0.2s) and 10-frame gentle fade-out at very end of Shot 28?
            # Wait: check index.mp4 -> starts straight into Shot 01 and ends cleanly on Shot 28! Keep Shot 01 crisp (tiny 3f ease) and Shot 28 crisp!
            if shot_id == 1 and k < 4:
                out_f = (out_f.astype(np.float32) * ((k + 1) / 4.0)).astype(np.uint8)

            proc.stdin.write(out_f.tobytes())
            frames_written += 1

            # Capture QA mid-frame (for Shot 28 capture near end k=n_out-10 so title is 100% opaque)
            qa_k = (n_out - 10) if shot_id == 28 else mid_local
            if k == qa_k:
                r, c = divmod(shot_id - 1, cols)
                im_clean = Image.fromarray(cv2.cvtColor(out_f, cv2.COLOR_BGR2RGB)).resize((tw, th), Image.Resampling.LANCZOS)
                qa_clean.paste(im_clean, (c * tw, r * th))

                guided = out_f.copy()
                cv2.circle(guided, (ARC_CX, ARC_CY), ARC_R, (0, 255, 255), 5)
                im_guide = Image.fromarray(cv2.cvtColor(guided, cv2.COLOR_BGR2RGB)).resize((tw, th), Image.Resampling.LANCZOS)
                qa_guide.paste(im_guide, (c * tw, r * th))
                dg.rectangle([c * tw, r * th, c * tw + 110, r * th + 24], fill=(0, 0, 0))
                dg.text((c * tw + 6, r * th + 5), f"#{shot_id:02d} {zh_title}", fill=(255, 235, 110))

                if shot_id == 28:
                    cv2.imwrite(os.path.join(WORK_DIR, "qa_finale_full.jpg"), out_f)

    proc.stdin.close()
    ret = proc.wait()
    print(f"Render complete! frames_written={frames_written}/{TOTAL_FRAMES}, ffmpeg exit={ret}")

    qa_guide_path = os.path.join(WORK_DIR, "arc_qa_after_align_guide.jpg")
    qa_clean_path = os.path.join(WORK_DIR, "arc_qa_final_clean.jpg")
    qa_guide.save(qa_guide_path, quality=92)
    qa_clean.save(qa_clean_path, quality=92)
    print("Saved QA sheets:", qa_guide_path, qa_clean_path)
    print("Final MP4:", final_video)


if __name__ == "__main__":
    main()
