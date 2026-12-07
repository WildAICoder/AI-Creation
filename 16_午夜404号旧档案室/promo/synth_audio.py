# -*- coding: utf-8 -*-
"""
为《午夜 404 号旧档案室》30 秒宣传片合成帧同步悬疑原声与交互音效 (48kHz Stereo WAV)
全程零突发爆音，与 promo/trailer.html 中的 8 段分镜时间轴精确对齐。
"""
import os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter

SR = 48000
DUR = 30.0
N = int(SR * DUR)
t = np.arange(N, dtype=np.float64) / SR
rng = np.random.default_rng(4041998)

L = np.zeros(N, dtype=np.float64)
R = np.zeros(N, dtype=np.float64)


def add_stereo(start_s, sig_l, sig_r=None, gain=1.0):
    if sig_r is None:
        sig_r = sig_l
    i0 = int(round(start_s * SR))
    if i0 >= N:
        return
    i1 = min(N, i0 + len(sig_l))
    if i1 <= i0:
        return
    L[i0:i1] += sig_l[: i1 - i0] * gain
    R[i0:i1] += sig_r[: i1 - i0] * gain


def bp_noise(dur_s, lo, hi, seed_offset=0):
    n = int(round(dur_s * SR))
    x = rng.standard_normal(n)
    b, a = butter(3, [max(20.0, lo) / (SR / 2), min(SR / 2 - 200.0, hi) / (SR / 2)], btype='band')
    return lfilter(b, a, x)


def lp_filter(x, cutoff):
    b, a = butter(3, cutoff / (SR / 2), btype='low')
    return lfilter(b, a, x)


def env_ad(n, att_s, rel_s):
    e = np.ones(n, dtype=np.float64)
    na = max(1, int(att_s * SR))
    nr = max(1, int(rel_s * SR))
    if na < n:
        e[:na] = np.linspace(0, 1, na)
    if nr < n:
        e[-nr:] = np.linspace(1, 0, nr)
    return e


# 1. 持续氛围层：50Hz 日光灯电流嗡鸣 + 复古冷暗低音铺底 (0s - 25.2s)
hum_env = np.where(t < 4.55, 1.0, np.where(t < 11.8, 0.22, np.where(t < 17.5, 0.72, np.where(t < 25.0, 0.35, 0.0))))
hum_env = lp_filter(hum_env, 6.0)
hum = (0.65 * np.sin(2 * np.pi * 50 * t) + 0.28 * np.sin(2 * np.pi * 100 * t) + 0.12 * np.sin(2 * np.pi * 150 * t)) * hum_env
L += hum * 0.045
R += hum * 0.045

# 深沉悬疑合成弦乐铺底 (D minor: D2, A2, F3 -> 25s 转温暖 D major 晨光和弦)
pad_dark_env = np.clip(t / 1.2, 0, 1) * np.clip((25.8 - t) / 1.8, 0, 1)
lfo = 0.8 + 0.2 * np.sin(2 * np.pi * 0.22 * t)
dark_l = (
    0.55 * np.sin(2 * np.pi * 73.42 * t)
    + 0.30 * np.sin(2 * np.pi * 110.0 * t + 0.4)
    + 0.16 * np.sin(2 * np.pi * 174.61 * t + 0.8)
    + 0.08 * np.sin(2 * np.pi * 220.4 * t)
) * pad_dark_env * lfo
dark_r = (
    0.55 * np.sin(2 * np.pi * 73.60 * t + 0.2)
    + 0.30 * np.sin(2 * np.pi * 109.7 * t + 0.7)
    + 0.16 * np.sin(2 * np.pi * 174.9 * t + 1.1)
    + 0.08 * np.sin(2 * np.pi * 219.6 * t)
) * pad_dark_env * lfo
L += lp_filter(dark_l, 480) * 0.16
R += lp_filter(dark_r, 480) * 0.16

# 暗房深沉低频压迫底噪 (15.2s - 23.8s)
dr_env = np.clip((t - 15.2) / 1.5, 0, 1) * np.clip((23.9 - t) / 1.0, 0, 1)
dr_sub = (0.7 * np.sin(2 * np.pi * 43.65 * t) + 0.35 * np.sin(2 * np.pi * 65.41 * t)) * dr_env
L += dr_sub * 0.11
R += dr_sub * 0.11

# 晨光温暖和弦 (24.9s - 29.8s): D3, F#3, A3, E4
dawn_env = np.clip((t - 24.9) / 1.4, 0, 1) * np.clip((29.9 - t) / 1.4, 0, 1)
dawn_l = (
    0.45 * np.sin(2 * np.pi * 146.83 * t)
    + 0.35 * np.sin(2 * np.pi * 185.00 * t)
    + 0.30 * np.sin(2 * np.pi * 220.00 * t)
    + 0.22 * np.sin(2 * np.pi * 329.63 * t)
) * dawn_env
dawn_r = (
    0.45 * np.sin(2 * np.pi * 147.1 * t + 0.2)
    + 0.35 * np.sin(2 * np.pi * 185.3 * t + 0.5)
    + 0.30 * np.sin(2 * np.pi * 219.7 * t + 0.8)
    + 0.22 * np.sin(2 * np.pi * 330.1 * t + 1.1)
) * dawn_env
L += lp_filter(dawn_l, 1200) * 0.18
R += lp_filter(dawn_r, 1200) * 0.18

# 2. 开场低音冲击 + 日光灯频闪滋啦声 (0.2s, 1.12s, 2.57s)
def boom(dur=1.1, f0=95, f1=34):
    tt = np.arange(int(dur * SR)) / SR
    f = f0 * np.exp(-tt * 3.8) + f1
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-tt * 2.8)


add_stereo(0.12, boom(1.3, 105, 36), gain=0.32)

for tf in [1.12, 2.57, 13.06]:
    buzz = bp_noise(0.26, 900, 4200) * env_ad(int(0.26 * SR), 0.01, 0.08)
    buzz *= (0.5 + 0.5 * np.sin(2 * np.pi * 62 * np.arange(len(buzz)) / SR))
    add_stereo(tf, buzz, gain=0.14)

# 3. 4.55s 断电总闸重击 + 红光低鸣
sw_clack = bp_noise(0.09, 250, 2600) * np.exp(-np.arange(int(0.09 * SR)) / (SR * 0.02))
add_stereo(4.55, sw_clack, gain=0.35)
add_stereo(4.55, boom(0.28, 180, 48), gain=0.25)
# 红光显影神秘低钟
tt = np.arange(int(2.2 * SR)) / SR
chime = (np.sin(2 * np.pi * 293.66 * tt) + 0.45 * np.sin(2 * np.pi * 440.0 * tt)) * np.exp(-tt * 1.4) * env_ad(len(tt), 0.08, 0.4)
add_stereo(5.05, chime * 0.9, chime * 1.0, gain=0.12)

# 4. 7.95s 紫外线手电开关咔嗒 + 荧光显影微光扫频 (8.1s - 11.2s)
def click(freq=2200, dur=0.045):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    return (np.sin(2 * np.pi * freq * tt) * 0.5 + bp_noise(dur, 1200, 5200) * 0.5) * np.exp(-tt * 75)


add_stereo(7.95, click(2400, 0.05), gain=0.30)
uv_n = int(3.2 * SR)
uv_t = np.arange(uv_n) / SR
uv_shimmer = (
    0.5 * np.sin(2 * np.pi * (520 + 180 * np.sin(uv_t * 1.1)) * uv_t)
    + 0.35 * np.sin(2 * np.pi * 784 * uv_t)
    + 0.15 * bp_noise(3.2, 2000, 5500)
) * env_ad(uv_n, 0.55, 0.75)
add_stereo(8.10, uv_shimmer * 0.85, uv_shimmer, gain=0.075)

# 5. 11.95s & 12.75s 老式拨盘电话机械棘轮回弹咔哒 + 电流杂音
for base_t, pulses in [(12.02, 5), (12.80, 7)]:
    for k in range(pulses):
        add_stereo(base_t + k * 0.068, click(1850 + k * 45, 0.03), gain=0.22)
static = bp_noise(0.55, 600, 3200) * env_ad(int(0.55 * SR), 0.05, 0.15)
add_stereo(13.05, static, gain=0.10)

# 6. 13.55s - 14.45s 四枚铁皮柜暗扣清脆缩进 (A上 C下 A下 B中)
for idx, tc in enumerate([13.55, 13.85, 14.15, 14.45]):
    add_stereo(tc, click(1400 + idx * 140, 0.06), gain=0.28)
    add_stereo(tc, boom(0.16, 220, 70), gain=0.13)

# 7. 15.05s - 17.25s B 号铁皮柜沿铁轨沉重滑开 + 落位闷响
slide_dur = 2.25
sn = int(slide_dur * SR)
st = np.arange(sn) / SR
scrape = (
    bp_noise(slide_dur, 110, 620) * 0.8
    + bp_noise(slide_dur, 850, 2100) * 0.25
    + np.sin(2 * np.pi * (62 + 12 * np.sin(st * 5.0)) * st) * 0.35
) * env_ad(sn, 0.18, 0.22)
add_stereo(15.05, scrape * 0.9, scrape * 1.05, gain=0.30)
add_stereo(17.22, boom(0.85, 115, 32), gain=0.38)

# 8. 19.72s 暗房老挂镜 UV 显影 + 21.65s CRT 示波器双波调频收敛锁定 + 暗格弹开
add_stereo(19.72, click(2300, 0.05), gain=0.28)
m_n = int(1.65 * SR)
m_t = np.arange(m_n) / SR
mirror_pad = (np.sin(2 * np.pi * 659.25 * m_t) * 0.5 + np.sin(2 * np.pi * 698.46 * m_t) * 0.35) * env_ad(m_n, 0.3, 0.5)
add_stereo(19.82, mirror_pad, mirror_pad * 0.9, gain=0.065)

# 示波器双音收敛：ref 740Hz 与 tuning 620Hz -> 740Hz 逐渐合拍共振
sc_dur = 1.65
sc_n = int(sc_dur * SR)
sc_t = np.arange(sc_n) / SR
prog = np.clip(sc_t / 1.15, 0, 1)
prog = prog * prog * (3 - 2 * prog)
f_cur = 620.0 + 120.0 * prog
ph_cur = 2 * np.pi * np.cumsum(f_cur) / SR
sc_sig = (0.5 * np.sin(2 * np.pi * 740.0 * sc_t) + 0.5 * np.sin(ph_cur)) * env_ad(sc_n, 0.12, 0.35)
add_stereo(21.65, sc_sig * 0.95, sc_sig * 0.85, gain=0.095)
# 22.82s 波形锁定和弦 + 暗格弹出
tt = np.arange(int(0.9 * SR)) / SR
lock_chime = (np.sin(2 * np.pi * 740.0 * tt) + 0.6 * np.sin(2 * np.pi * 1110.0 * tt)) * np.exp(-tt * 3.2)
add_stereo(22.82, lock_chime, gain=0.18)
add_stereo(22.85, bp_noise(0.32, 320, 1500) * env_ad(int(0.32 * SR), 0.04, 0.12), gain=0.20)

# 9. 24.6s 电磁锁通电转绿 + 25.0s 防盗铁门推开
add_stereo(24.58, click(2000, 0.05), gain=0.30)
add_stereo(24.58, boom(0.3, 150, 55), gain=0.15)
for k in range(4):
    add_stereo(24.64 + k * 0.075, click(2500 + k * 150, 0.03), gain=0.18)
door_dur = 1.9
dn = int(door_dur * SR)
dt_arr = np.arange(dn) / SR
creak = (
    bp_noise(door_dur, 180, 950) * 0.65
    + np.sin(2 * np.pi * (195 - 40 * dt_arr / door_dur + 8 * np.sin(dt_arr * 14)) * dt_arr) * 0.3
) * env_ad(dn, 0.15, 0.4)
add_stereo(25.00, creak, gain=0.24)

# 10. 27.38s 片尾定版「启封」盖章沉稳重音
add_stereo(27.38, boom(1.1, 130, 38), gain=0.34)
add_stereo(27.38, click(900, 0.06), gain=0.19)

# 总线柔和限幅 + 头尾淡入淡出
fade_in = np.clip(t / 0.25, 0, 1)
fade_out = np.clip((DUR - t) / 0.8, 0, 1)
L = np.tanh(L * 1.15) * 0.88 * fade_in * fade_out
R = np.tanh(R * 1.15) * 0.88 * fade_in * fade_out

stereo = np.stack([L, R], axis=1)
pcm16 = np.int16(np.clip(stereo, -1.0, 1.0) * 32767)

out_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'trailer_audio.wav')
wavfile.write(out_path, SR, pcm16)
print(f'Synthesized {DUR:.2f}s stereo WAV -> {out_path} ({os.path.getsize(out_path)} bytes)')
