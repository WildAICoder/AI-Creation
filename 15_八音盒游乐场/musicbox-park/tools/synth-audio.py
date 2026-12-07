"""Offline stereo 48kHz music-box soundtrack synthesizer matching web/src/audio/musicbox.js.
Produces a warm walnut-box 《童话镇》 (Fairytale Town) tune + winding ratchet clicks + wooden lid settle knock
+ gentle crystalline interaction chimes, perfectly aligned with tour.js (T_START = 2.1s).
"""
import json
import math
import os
import sys
import wave
import numpy as np

SR = 48000
T_START = 2.1
KEY_DUR = 2.8
LID_START = 2.2
LID_DUR = 5.2
MUSIC_START = 2.9
DURATION = 91.0

# Exact click moments matching web/src/scene/tour.js (6 rides + 1 Polaroid photo)
RIDE_CLICKS = [
    22.35,  # 01 摩天轮
    29.15,  # 02 旋转木马
    35.70,  # 03 旋转飞椅
    42.25,  # 04 海盗船
    48.80,  # 05 转转杯
    55.35,  # 06 圣诞小火车
    68.15,  # 旋转相册点击放大
]


def smoother(x):
    x = max(0.0, min(1.0, x))
    return x * x * x * (x * (x * 6.0 - 15.0) + 10.0)


def add_buf(dest, start_sec, sig):
    idx = int(round(start_sec * SR))
    if idx >= len(dest) or idx + len(sig) <= 0:
        return
    s0 = max(0, -idx)
    d0 = max(0, idx)
    n = min(len(sig) - s0, len(dest) - d0)
    dest[d0:d0 + n] += sig[s0:s0 + n]


def synth_note(midi, vel, rng):
    f = 440.0 * (2.0 ** ((midi - 69) / 12.0))
    life = (523.25 / f) ** 0.4
    dur = min(3.4, 2.7 * life + 0.12)
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float64) / SR
    attack = np.minimum(1.0, t / 0.0028)

    partials = [
        (1.0, 1.0, 2.6),
        (1.0032, 0.40, 2.3),
        (2.0, 0.14, 1.1),
        (5.43, 0.085, 0.16),
        (9.2, 0.035, 0.07),
    ]
    sig = np.zeros(n, dtype=np.float64)
    for ratio, lvl, dec in partials:
        tau = (dec * life) / 4.6
        env = attack * np.exp(-np.maximum(0.0, t - 0.0028) / tau)
        sig += lvl * env * np.sin(2.0 * math.pi * (f * ratio) * t)

    # tiny metallic tine-pluck transient
    pn = min(n, int(0.035 * SR))
    pt = np.arange(pn, dtype=np.float64) / SR
    noise = rng.standard_normal(pn)
    # simple resonant pluck coloration
    pluck = np.sin(2.0 * math.pi * min(9500.0, f * 6.5) * pt) * noise * np.exp(-pt / 0.007) * 0.22
    sig[:pn] += pluck
    return sig * (vel * 0.26)


def synth_ratchet_click(gain, rng):
    n = int(0.055 * SR)
    t = np.arange(n, dtype=np.float64) / SR
    noise = rng.standard_normal(n)
    # metallic brass ratchet tick
    f0 = 2750.0 + rng.uniform(-220, 280)
    f1 = 3450.0 + rng.uniform(-180, 180)
    env_n = np.exp(-t / 0.0045)
    env_p = np.exp(-t / 0.011)
    sig = gain * (noise * np.sin(2.0 * math.pi * f0 * t) * env_n * 0.7 + np.sin(2.0 * math.pi * f1 * t) * env_p * 0.35)
    return sig


def synth_lid_thump():
    n = int(0.26 * SR)
    t = np.arange(n, dtype=np.float64) / SR
    # falling warm wooden resonance 148 Hz -> 62 Hz
    freq = 148.0 * (62.0 / 148.0) ** np.minimum(1.0, t / 0.12)
    phase = 2.0 * math.pi * np.cumsum(freq) / SR
    env = np.minimum(1.0, t / 0.007) * np.exp(-t / 0.055)
    return 0.20 * env * np.sin(phase)


def synth_chime(idx):
    # Subtle warm crystalline glass chime in 1=F pentatonic when clicking an attraction or Polaroid
    notes = [77, 79, 81, 84, 86, 89, 93]  # F5 G5 A5 C6 D6 F6 A6 — harmonizes with 《童话镇》
    midi = notes[idx % len(notes)]
    f = 440.0 * (2.0 ** ((midi - 69) / 12.0))
    n = int(0.45 * SR)
    t = np.arange(n, dtype=np.float64) / SR
    env = np.minimum(1.0, t / 0.004) * np.exp(-t / 0.11)
    return 0.032 * env * (np.sin(2.0 * math.pi * f * t) + 0.3 * np.sin(2.0 * math.pi * f * 2.002 * t))


def fft_convolve(x, h):
    n = len(x) + len(h) - 1
    nfft = 1 << (n - 1).bit_length()
    y = np.fft.irfft(np.fft.rfft(x, nfft) * np.fft.rfft(h, nfft), nfft)
    return y[:len(x)]


def make_room_ir(seconds, decay, seed):
    rng = np.random.default_rng(seed)
    n = int(seconds * SR)
    white = rng.standard_normal(n)
    # progressive one-pole lowpass for warm wooden parlor tail
    out = np.empty(n, dtype=np.float64)
    lp = 0.0
    for i in range(n):
        u = i / n
        alpha = 0.50 - 0.34 * u
        lp += (white[i] - lp) * alpha
        out[i] = lp * ((1.0 - u) ** decay)
    # normalize IR energy
    out /= np.sqrt(np.sum(out * out) + 1e-12) * 1.15
    return out


def main():
    here = os.path.dirname(os.path.abspath(__file__))
    score_path = os.path.join(here, '..', 'shared', 'score.json')
    out_path = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '..', 'out', 'showcase-audio.wav')
    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)

    with open(score_path, encoding='utf-8') as f:
        score = json.load(f)

    rng = np.random.default_rng(2026)
    total_samples = int(DURATION * SR)
    mono = np.zeros(total_samples, dtype=np.float64)

    # 1) Winding key ratchet clicks (26 clicks following smoother(u) over keyDur)
    clicks = 26
    for j in range(1, clicks):
        lo, hi = 0.0, 1.0
        for _ in range(24):
            mid = (lo + hi) * 0.5
            if smoother(mid) < j / clicks:
                lo = mid
            else:
                hi = mid
        at = T_START + KEY_DUR * (lo + hi) * 0.5
        add_buf(mono, at, synth_ratchet_click(0.065 + 0.032 * (j % 3), rng))

    # 2) Soft wooden lid settle knock
    add_buf(mono, T_START + LID_START + LID_DUR * 0.97, synth_lid_thump())

    # 3) 《童话镇》 plucked tines looping seamlessly from T_START + MUSIC_START
    notes = score['notes']
    loop_sec = score['loopSeconds']
    loop = 0
    while True:
        base_t = T_START + MUSIC_START + loop * loop_sec
        if base_t > DURATION:
            break
        for n in notes:
            when = base_t + n['t']
            if when >= DURATION - 0.4:
                break
            add_buf(mono, when, synth_note(n['midi'], n['vel'], rng))
        loop += 1

    # 4) Subtle warm chimes on each ride/photo click
    for idx, ct in enumerate(RIDE_CLICKS):
        add_buf(mono, ct, synth_chime(idx))

    # 5) Stereo wooden room reverb + subtle stereo width
    ir_l = make_room_ir(2.3, 2.6, seed=101)
    ir_r = make_room_ir(2.3, 2.6, seed=202)
    wet_l = fft_convolve(mono, ir_l)
    wet_r = fft_convolve(mono, ir_r)

    L = 0.80 * mono + 0.36 * wet_l
    R = 0.80 * mono + 0.36 * wet_r

    # 6) Silky fade-out over the final 2.8 seconds so the music resolves peacefully
    fade_len = int(2.8 * SR)
    fade = np.cos(np.linspace(0.0, math.pi * 0.5, fade_len)) ** 2
    L[-fade_len:] *= fade
    R[-fade_len:] *= fade

    # Soft tanh limiting for warm, zero-clipping headroom
    peak = max(float(np.max(np.abs(L))), float(np.max(np.abs(R))), 1e-6)
    gain = min(0.88 / peak, 1.35)
    L = np.tanh(L * gain * 1.12) / math.tanh(1.12) * 0.92
    R = np.tanh(R * gain * 1.12) / math.tanh(1.12) * 0.92

    stereo = np.stack([L, R], axis=1)
    pcm = np.clip(stereo * 32767.0, -32768, 32767).astype(np.int16)

    with wave.open(out_path, 'wb') as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())

    print(f'Audio synthesized: {out_path} ({DURATION:.1f}s stereo 48kHz, peak={peak:.3f})')


if __name__ == '__main__':
    main()
