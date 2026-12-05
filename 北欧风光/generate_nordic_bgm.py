"""
Nordic Lofoten Fjord Aurora Night - Original Cinematic Ambient Soundtrack Generator
Synthesizes an 84-second (2 x 42s cinema tour) seamless-looping stereo soundtrack in D Minor / D Dorian:
  - Intimate Nordic Felt Piano (stiff-string inharmonic partials + felt hammer transient)
  - Lush Bowed Chamber Strings & Solo Cello (multi-voice vibrato + wood body formants)
  - Crystalline Aurora Glass-Celesta Harmonics (stereo-panned ethereal bell droplets)
  - Subtle Arctic Night Breeze & Distant Shore Air (bandpass-sculpted stereo pink noise)
  - 4.6s Custom Stereo Hall Convolution Reverb with Circular Tail Wrap (100% seamless loop!)

Outputs:
  - public/nordic_aurora_bgm.mp3 (192 kbps stereo, mastered to -1.5 dBFS peak)
"""

import math
import os
import subprocess
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 48000
BAR_SEC = 4.20       # 57.14 BPM -> 4.20s per bar -> 10 bars = 42.0s (exact cinema tour duration!)
N_BARS = 20          # 20 bars = 84.0s (2 full 5-shot cycles with rich evolving emotional arc!)
DURATION = N_BARS * BAR_SEC
N_SAMPLES = int(round(DURATION * SR))
TAIL_SEC = 5.5
N_TOTAL = N_SAMPLES + int(round(TAIL_SEC * SR))

RNG = np.random.default_rng(20261205)


def midi_to_hz(m: float) -> float:
    return 440.0 * (2.0 ** ((m - 69.0) / 12.0))


def pan_gains(pan: float):
    """Equal-power stereo pan in [-1, +1]."""
    angle = (np.clip(pan, -1.0, 1.0) + 1.0) * 0.25 * math.pi
    return math.cos(angle), math.sin(angle)


def add_stereo(buf_l, buf_r, start_sec: float, mono_sig: np.ndarray, gain: float, pan: float):
    i0 = int(round(start_sec * SR))
    if i0 < 0 or i0 >= len(buf_l):
        return
    n = min(len(mono_sig), len(buf_l) - i0)
    gl, gr = pan_gains(pan)
    buf_l[i0 : i0 + n] += mono_sig[:n] * (gain * gl)
    buf_r[i0 : i0 + n] += mono_sig[:n] * (gain * gr)


# ==============================================================================
# 1. INSTRUMENT ENGINES
# ==============================================================================

def synth_felt_piano(midi_note: float, dur_sec: float, velocity: float = 0.72) -> np.ndarray:
    """
    Intimate Nordic felt piano (Olafur Arnalds / Nils Frahm style):
    - Slightly inharmonic stiff piano strings (2 subtly detuned unison strings)
    - Fast upper-partial rolloff mimicking soft felt cloth muted hammers
    - Delicate warm hammer thump transient
    """
    f0 = midi_to_hz(midi_note)
    n = int(round((dur_sec + 2.2) * SR))
    t = np.arange(n, dtype=np.float64) / SR

    # Soft felt attack (14ms smooth rise)
    attack = 1.0 - np.exp(-t / 0.011)
    # Natural pitch-dependent sustain (lower notes ring longer)
    base_tau = np.clip(3.2 * ((60.0 / max(midi_note, 32.0)) ** 1.15), 1.4, 5.4)
    # Gentle release fade after note duration
    rel_env = np.where(t < dur_sec, 1.0, np.exp(-(t - dur_sec) / 0.75))

    out = np.zeros(n, dtype=np.float64)
    B = 0.00018 * (2.0 ** ((midi_note - 60.0) / 18.0))  # Piano string inharmonicity

    # Felt piano harmonic profile: rich warm fundamental + soft 2nd/3rd + silky damped highs
    harm_amps = [1.0, 0.42, 0.17, 0.075, 0.032, 0.014, 0.006]
    vel_bright = 0.65 + 0.55 * velocity

    for k, amp in enumerate(harm_amps, start=1):
        fk = f0 * k * math.sqrt(1.0 + B * k * k)
        if fk > SR * 0.42:
            break
        # Higher partials decay significantly faster under felt damping
        tau_k = base_tau / (k ** 1.48)
        a_k = amp * (vel_bright ** (k - 1))
        env_k = np.exp(-t / max(tau_k, 0.08))
        # Subtle two-string unison beating for authentic acoustic warmth
        ph1 = RNG.uniform(0.0, math.tau)
        ph2 = RNG.uniform(0.0, math.tau)
        s1 = np.sin(math.tau * fk * t + ph1)
        s2 = np.sin(math.tau * (fk * 1.00042) * t + ph2)
        out += a_k * env_k * (0.58 * s1 + 0.42 * s2)

    # Subtle tactile felt-hammer thump (warm muffled wood/felt click at 160-380 Hz)
    thump_n = min(n, int(0.055 * SR))
    noise_burst = RNG.standard_normal(thump_n) * np.exp(-t[:thump_n] / 0.010)
    sos_thump = signal.butter(2, [120, 420], btype="bandpass", fs=SR, output="sos")
    thump = signal.sosfilt(sos_thump, noise_burst)
    out[:thump_n] += thump * (0.065 * velocity)

    sig = out * attack * rel_env * velocity

    # Warm final velvet lowpass (felt piano tone)
    cutoff = np.clip(1350.0 + velocity * 1450.0 + (midi_note - 55.0) * 18.0, 950.0, 3600.0)
    sos_lp = signal.butter(2, cutoff, btype="lowpass", fs=SR, output="sos")
    return signal.sosfilt(sos_lp, sig)


def synth_bowed_string(midi_note: float, dur_sec: float, gain: float = 0.45, solo: bool = False) -> np.ndarray:
    """
    Lush bowed Nordic chamber string / solo cello:
    - 5 detuned ensemble voices (or 2 expressive voices for solo cello)
    - Delayed human bow vibrato (~4.8 Hz)
    - Warm wooden cello/violin body formant filtering (zero harsh synth buzz!)
    """
    f0 = midi_to_hz(midi_note)
    pad_tail = 2.0
    n = int(round((dur_sec + pad_tail) * SR))
    t = np.arange(n, dtype=np.float64) / SR

    # Smooth expressive bow attack & release swell
    atk_t = 0.72 if solo else 1.55
    rel_t = 1.15 if solo else 1.75
    env = np.ones(n, dtype=np.float64)
    atk_mask = t < atk_t
    env[atk_mask] = 0.5 - 0.5 * np.cos(math.pi * t[atk_mask] / atk_t)
    rel_mask = t > dur_sec
    env[rel_mask] = np.exp(-(t[rel_mask] - dur_sec) / (rel_t * 0.48))

    # Subtle musical bow dynamics swell mid-note
    swell = 0.90 + 0.14 * np.sin(math.pi * np.clip(t / max(dur_sec, 0.1), 0.0, 1.0))

    # Delayed natural vibrato onset (like a real string player!)
    vib_depth = (0.0052 if solo else 0.0032) * (1.0 - np.exp(-np.maximum(0.0, t - 0.45) / 0.65))
    vib_rate = 5.1 if solo else 4.7

    detunes = [-0.0022, 0.0022] if solo else [-0.0048, -0.0021, 0.0, 0.0023, 0.0049]
    out = np.zeros(n, dtype=np.float64)

    # Rich bowed string harmonic series (additive sawtooth up to 10 partials with soft 1/k^1.25 rolloff)
    max_harm = 10 if solo else 8
    for v_idx, dt in enumerate(detunes):
        vib_ph = RNG.uniform(0.0, math.tau)
        vib = np.sin(math.tau * (vib_rate + v_idx * 0.17) * t + vib_ph) * vib_depth
        # Integrate frequency modulation smoothly to phase
        inst_phase = math.tau * f0 * (1.0 + dt) * (t + np.cumsum(vib) / SR)
        voice = np.zeros(n, dtype=np.float64)
        for k in range(1, max_harm + 1):
            if f0 * k > 4600.0:
                break
            voice += (1.0 / (k ** 1.28)) * np.sin(k * inst_phase + k * 0.37)
        out += voice / len(detunes)

    # Subtle airy rosin bow breath
    rosin = RNG.standard_normal(n) * 0.012
    sos_ros = signal.butter(2, [600, 2200], btype="bandpass", fs=SR, output="sos")
    out += signal.sosfilt(sos_ros, rosin)

    # Warm acoustic wooden string body lowpass
    lp_cut = 1650.0 if (not solo and midi_note < 55) else (2250.0 if solo else 1950.0)
    sos_body = signal.butter(3, lp_cut, btype="lowpass", fs=SR, output="sos")
    filtered = signal.sosfilt(sos_body, out)
    return filtered * env * swell * gain


def synth_aurora_chime(midi_note: float, velocity: float = 0.45) -> np.ndarray:
    """Delicate crystalline aurora glass-celesta / ice harmonic droplet."""
    f0 = midi_to_hz(midi_note)
    n = int(round(4.6 * SR))
    t = np.arange(n, dtype=np.float64) / SR

    attack = 1.0 - np.exp(-t / 0.025)
    # Silky glass-harp + celesta shimmer partials
    out = (
        1.00 * np.exp(-t / 1.95) * np.sin(math.tau * f0 * t)
        + 0.32 * np.exp(-t / 1.05) * np.sin(math.tau * (f0 * 2.0) * t + 0.5)
        + 0.14 * np.exp(-t / 0.55) * np.sin(math.tau * (f0 * 3.003) * t + 1.1)
        + 0.05 * np.exp(-t / 0.30) * np.sin(math.tau * (f0 * 4.01) * t + 1.9)
    )
    # Gentle shimmering tremolo
    shimmer = 0.88 + 0.12 * np.sin(math.tau * 3.8 * t)
    return out * attack * shimmer * velocity


def synth_arctic_ambience(n_samples: int):
    """
    Subtle stereo arctic polar night wind & distant fjord water murmur.
    Strictly circularly filtered so the 84s loop is 100% seamless!
    """
    def pink_noise(n):
        white = RNG.standard_normal(n)
        freqs = np.fft.rfftfreq(n, 1.0 / SR)
        spec = np.fft.rfft(white)
        # 1/sqrt(f) pink magnitude shaping (avoid divide-by-zero warning at DC bin 0)
        safe_f = np.maximum(freqs, 18.0)
        scale = np.where(freqs > 18.0, 1.0 / np.sqrt(safe_f / 100.0), 0.0)
        pink = np.fft.irfft(spec * scale, n)
        return pink / (np.std(pink) + 1e-9)

    p_l = pink_noise(n_samples)
    p_r = pink_noise(n_samples)

    t = np.arange(n_samples, dtype=np.float64) / SR
    # Periodic LFO cycles strictly integer times over 84s -> 100% seamless wrap!
    breeze_l = 0.65 + 0.35 * np.sin(math.tau * (3.0 / DURATION) * t + 0.4)
    breeze_r = 0.65 + 0.35 * np.sin(math.tau * (3.0 / DURATION) * t + 1.9)

    # Soft muffled wind whistling gently through snowy spruces (130-420 Hz)
    sos_wind = signal.butter(2, [130, 420], btype="bandpass", fs=SR, output="sos")
    # Faint silky distant fjord shore water shimmer (480-1150 Hz)
    sos_water = signal.butter(2, [480, 1150], btype="bandpass", fs=SR, output="sos")

    amb_l = signal.sosfilt(sos_wind, p_l) * breeze_l * 0.032 + signal.sosfilt(sos_water, p_l) * 0.010
    amb_r = signal.sosfilt(sos_wind, p_r) * breeze_r * 0.032 + signal.sosfilt(sos_water, p_r) * 0.010
    return amb_l, amb_r


# ==============================================================================
# 2. CUSTOM STEREO CATHEDRAL-FJORD CONVOLUTION REVERB
# ==============================================================================

def create_nordic_hall_ir(ir_sec: float = 4.6):
    """Generate a lush, warm, stereo diffuse cathedral/fjord hall impulse response."""
    n = int(round(ir_sec * SR))
    t = np.arange(n, dtype=np.float64) / SR

    # Smooth bloomed diffuse envelope (45ms pre-delay/bloom so dry attacks stay clear!)
    env_low = np.exp(-t / 1.75) * (1.0 - np.exp(-t / 0.035))
    env_high = np.exp(-t / 0.72) * (1.0 - np.exp(-t / 0.025))

    n_l = RNG.standard_normal(n)
    n_r = RNG.standard_normal(n)

    sos_low = signal.butter(2, 1300.0, btype="lowpass", fs=SR, output="sos")
    sos_hi = signal.butter(2, [1300.0, 5200.0], btype="bandpass", fs=SR, output="sos")

    ir_l = signal.sosfilt(sos_low, n_l) * env_low + signal.sosfilt(sos_hi, n_l) * env_high * 0.42
    ir_r = signal.sosfilt(sos_low, n_r) * env_low + signal.sosfilt(sos_hi, n_r) * env_high * 0.42

    # Normalize reverb energy cleanly
    norm = math.sqrt(np.sum(ir_l * ir_l) + np.sum(ir_r * ir_r)) * 0.5 + 1e-9
    return ir_l / norm, ir_r / norm


# ==============================================================================
# 3. COMPOSE THE 20-BAR (84s) NORDIC AURORA SCORE
# ==============================================================================

def compose_score():
    dry_l = np.zeros(N_TOTAL, dtype=np.float64)
    dry_r = np.zeros(N_TOTAL, dtype=np.float64)
    wet_send_l = np.zeros(N_TOTAL, dtype=np.float64)
    wet_send_r = np.zeros(N_TOTAL, dtype=np.float64)

    def place(start_sec, mono_sig, gain, pan, wet_amount=0.55):
        add_stereo(dry_l, dry_r, start_sec, mono_sig, gain * (1.0 - wet_amount * 0.35), pan)
        add_stereo(wet_send_l, wet_send_r, start_sec, mono_sig, gain * wet_amount, pan)

    # 20-bar progression in D Minor / D Dorian (1 bar = 4.20s -> 84.00s total)
    # Each bar: (bass_midi, pad_chord_midis, piano_arpeggio_midis, string_swell_level)
    bars = [
        # --- Section A: Harbor Twilight (0–16.8s) ---
        (38, [50, 57, 60, 64], [50, 57, 62, 65, 64, 62], 0.18),  # 0: Dm9
        (34, [46, 53, 57, 62], [46, 53, 58, 62, 60, 58], 0.22),  # 1: Bbmaj7
        (41, [48, 53, 57, 64], [53, 57, 60, 64, 62, 60], 0.25),  # 2: Fmaj7
        (36, [48, 55, 60, 62], [48, 55, 60, 62, 64, 62], 0.24),  # 3: C6/9

        # --- Section B: Snowy Forest & Mirrored Creek (16.8–33.6s) ---
        (43, [50, 55, 58, 62], [55, 58, 62, 65, 62, 58], 0.34),  # 4: Gm9
        (38, [50, 57, 60, 65], [50, 57, 62, 65, 69, 65], 0.38),  # 5: Dm9
        (34, [46, 53, 57, 62], [46, 53, 58, 62, 65, 62], 0.40),  # 6: Bbmaj7
        (33, [45, 52, 57, 62], [45, 52, 57, 60, 57, 52], 0.35),  # 7: Asus4/Am7

        # --- Section C: Aurora Over The Bridge (33.6–50.4s, Emotional Climax!) ---
        (38, [50, 57, 62, 65, 69], [50, 57, 62, 65, 69, 72], 0.56),  # 8: Dm9 full
        (34, [46, 53, 58, 64, 69], [46, 53, 58, 62, 65, 69], 0.62),  # 9: Bbmaj7#11
        (41, [48, 53, 57, 64, 69], [53, 57, 60, 64, 67, 69], 0.64),  # 10: Fmaj7 soaring
        (36, [48, 55, 60, 64, 67], [48, 55, 60, 62, 64, 67], 0.58),  # 11: Cadd9

        # --- Section D: Crescent Moon & Starfield (50.4–67.2s) ---
        (43, [50, 55, 58, 65, 69], [55, 58, 62, 65, 69, 65], 0.54),  # 12: Gm9
        (45, [48, 53, 57, 64, 69], [53, 57, 60, 64, 67, 64], 0.50),  # 13: Fmaj7/A
        (34, [46, 53, 58, 62, 69], [46, 53, 58, 62, 65, 62], 0.46),  # 14: Bbmaj7
        (36, [48, 55, 60, 62, 67], [48, 55, 60, 64, 62, 60], 0.40),  # 15: C6/9

        # --- Section E: Serene Stillness Wrapping Back to Bar 0 (67.2–84.0s) ---
        (38, [50, 57, 60, 64], [50, 57, 62, 64, 62, 57], 0.32),  # 16: Dm9
        (34, [46, 53, 57, 62], [46, 53, 58, 62, 60, 58], 0.26),  # 17: Bbmaj7
        (43, [50, 55, 58, 62], [55, 58, 62, 60, 58, 55], 0.22),  # 18: Gm7
        (33, [45, 52, 57, 60], [45, 52, 57, 60, 64, 62], 0.18),  # 19: Am7sus -> resolves smoothly to Dm9!
    ]

    # Tender singing Nordic felt-piano melody phrases: (bar_float, midi, dur_beats, vel)
    piano_melody = [
        # Section A: sparse intimate raindrops
        (0.50, 69, 2.2, 0.56), (1.00, 67, 1.5, 0.48), (1.50, 65, 2.5, 0.54),
        (2.25, 64, 1.8, 0.50), (2.75, 67, 1.5, 0.52), (3.25, 64, 2.4, 0.54), (3.75, 62, 1.8, 0.46),
        # Section B: snowy path motif
        (4.25, 65, 1.6, 0.58), (4.62, 67, 1.2, 0.54), (4.88, 69, 2.2, 0.62),
        (5.50, 72, 2.0, 0.60), (5.88, 69, 1.8, 0.52),
        (6.25, 67, 1.6, 0.56), (6.62, 65, 1.4, 0.52), (6.88, 62, 2.2, 0.56),
        (7.38, 64, 2.5, 0.54), (7.88, 62, 1.6, 0.48),
        # Section C: soaring aurora melody
        (8.25, 69, 1.5, 0.64), (8.62, 72, 1.5, 0.66), (8.88, 74, 2.4, 0.72),
        (9.50, 72, 1.4, 0.62), (9.75, 69, 2.0, 0.60),
        (10.12, 67, 1.4, 0.58), (10.38, 69, 1.4, 0.62), (10.62, 72, 2.2, 0.68),
        (11.25, 76, 2.0, 0.66), (11.62, 74, 1.6, 0.60), (11.88, 72, 1.6, 0.56),
        # Section D: descending starlight pearls
        (12.25, 74, 1.8, 0.62), (12.62, 72, 1.5, 0.56), (12.88, 69, 2.2, 0.58),
        (13.50, 67, 1.6, 0.54), (13.75, 69, 1.8, 0.56),
        (14.25, 65, 2.0, 0.56), (14.75, 64, 1.6, 0.50),
        (15.25, 62, 2.5, 0.52), (15.75, 64, 1.8, 0.48),
        # Section E: quiet twilight hush
        (16.50, 69, 2.4, 0.50), (17.25, 65, 2.2, 0.46), (17.75, 62, 2.0, 0.44),
        (18.50, 67, 2.2, 0.46), (19.00, 64, 2.2, 0.44), (19.62, 62, 2.0, 0.42),
    ]

    # Expressive solo Nordic cello counter-melody during Section C & D (33.6–63.0s)
    cello_melody = [
        (8.00, 50, 3.8, 0.34), (9.00, 53, 3.8, 0.36), (10.00, 57, 2.8, 0.38), (10.70, 55, 1.4, 0.34),
        (11.00, 52, 3.8, 0.35), (12.00, 55, 3.8, 0.36), (13.00, 53, 2.8, 0.34), (13.70, 52, 1.4, 0.30),
        (14.00, 50, 3.8, 0.32), (15.00, 48, 3.6, 0.28),
    ]

    # Crystalline aurora glass-celesta sparkles (gently floating above Sections B, C, D, E)
    aurora_chimes = [
        (4.10, 81, 0.16, -0.55), (5.35, 86, 0.18,  0.50), (6.60, 84, 0.15, -0.40), (7.55, 81, 0.14,  0.60),
        (8.20, 86, 0.22, -0.60), (8.95, 88, 0.20,  0.55), (9.65, 81, 0.18, -0.45), (10.30, 88, 0.22, 0.65),
        (11.15, 84, 0.20, -0.50), (11.75, 86, 0.18, 0.45), (12.40, 81, 0.20, -0.60), (13.20, 88, 0.18, 0.55),
        (14.10, 86, 0.18, -0.45), (15.10, 84, 0.16, 0.50), (16.40, 81, 0.14, -0.55), (18.20, 86, 0.12, 0.45),
    ]

    print("Synthesizing 20 bars of Nordic chamber strings, felt piano & aurora celesta...")
    for b_idx, (bass_m, pad_notes, arp_notes, str_lvl) in enumerate(bars):
        t0 = b_idx * BAR_SEC

        # 1. Warm low cello/bass pad anchor
        bass_sig = synth_bowed_string(bass_m, BAR_SEC * 1.04, gain=0.22 + str_lvl * 0.24, solo=False)
        place(t0, bass_sig, gain=0.58, pan=-0.12, wet_amount=0.45)

        # 2. Lush chamber string chord voicing spread gently across stereo width
        for n_i, pm in enumerate(pad_notes):
            pan = np.interp(n_i, [0, max(1, len(pad_notes) - 1)], [-0.55, 0.55])
            s_sig = synth_bowed_string(pm, BAR_SEC * 1.06, gain=str_lvl * 0.34, solo=False)
            place(t0 + n_i * 0.04, s_sig, gain=0.52, pan=pan, wet_amount=0.68)

        # 3. Intimate Nordic felt-piano slow rolling arpeggio (with subtle human timing rubato!)
        step_dt = BAR_SEC / len(arp_notes)
        for a_i, am in enumerate(arp_notes):
            rubato = RNG.uniform(-0.028, 0.028)
            note_t = max(0.0, t0 + a_i * step_dt + rubato)
            vel = (0.48 if a_i == 0 else 0.36) * (0.85 + 0.30 * str_lvl) + RNG.uniform(-0.03, 0.03)
            p_sig = synth_felt_piano(am, dur_sec=step_dt * 2.6, velocity=vel)
            key_pan = np.clip((am - 60.0) / 30.0, -0.55, 0.55)
            place(note_t, p_sig, gain=0.56, pan=key_pan, wet_amount=0.62)

    # 4. Expressive felt-piano singing melody
    for bar_pos, m_note, dur_beats, vel in piano_melody:
        t_start = bar_pos * BAR_SEC + RNG.uniform(-0.02, 0.02)
        p_sig = synth_felt_piano(m_note, dur_sec=dur_beats * (BAR_SEC / 4.0), velocity=vel)
        key_pan = np.clip((m_note - 60.0) / 28.0, -0.45, 0.45)
        place(t_start, p_sig, gain=0.68, pan=key_pan, wet_amount=0.66)

    # 5. Warm solo Nordic cello counter-melody
    for bar_pos, m_note, dur_beats, g in cello_melody:
        t_start = bar_pos * BAR_SEC
        c_sig = synth_bowed_string(m_note, dur_sec=dur_beats * (BAR_SEC / 4.0), gain=g, solo=True)
        place(t_start, c_sig, gain=0.62, pan=-0.18, wet_amount=0.58)

    # 6. Crystalline aurora glass-celesta droplets
    for bar_pos, m_note, vel, pan in aurora_chimes:
        t_start = bar_pos * BAR_SEC
        ch_sig = synth_aurora_chime(m_note, velocity=vel)
        place(t_start, ch_sig, gain=0.55, pan=pan, wet_amount=0.82)

    # 7. Studio 4.6s Stereo Hall Convolution Reverb (FFT accelerated)
    print("Convolving 4.6s stereo Nordic cathedral hall reverb...")
    ir_l, ir_r = create_nordic_hall_ir(ir_sec=4.6)
    rev_l = signal.fftconvolve(wet_send_l, ir_l, mode="full")[:N_TOTAL]
    rev_r = signal.fftconvolve(wet_send_r, ir_r, mode="full")[:N_TOTAL]

    mix_l = dry_l + rev_l * 0.92
    mix_r = dry_r + rev_r * 0.92

    # 8. Circular tail wrap-around (wraps post-84s reverb tail onto 0..5.5s -> 100% seamless loop!)
    loop_l = mix_l[:N_SAMPLES].copy()
    loop_r = mix_r[:N_SAMPLES].copy()
    tail_n = N_TOTAL - N_SAMPLES
    loop_l[:tail_n] += mix_l[N_SAMPLES:N_TOTAL]
    loop_r[:tail_n] += mix_r[N_SAMPLES:N_TOTAL]

    # 9. Add subtle seamless arctic night breeze & fjord air
    amb_l, amb_r = synth_arctic_ambience(N_SAMPLES)
    loop_l += amb_l
    loop_r += amb_r

    # 10. Studio Mastering Chain (DC high-pass -> subtle warm EQ -> soft tape saturation -> -1.5 dBFS peak)
    sos_dc = signal.butter(2, 28.0, btype="highpass", fs=SR, output="sos")
    loop_l = signal.sosfilt(sos_dc, loop_l)
    loop_r = signal.sosfilt(sos_dc, loop_r)

    # Gentle warm analog limiting via soft tanh shoulder
    peak_raw = max(np.max(np.abs(loop_l)), np.max(np.abs(loop_r)), 1e-6)
    drive = 1.18 / peak_raw
    loop_l = np.tanh(loop_l * drive)
    loop_r = np.tanh(loop_r * drive)

    peak = max(np.max(np.abs(loop_l)), np.max(np.abs(loop_r)), 1e-6)
    target_peak = 10.0 ** (-1.5 / 20.0)  # -1.5 dBFS clean headroom
    loop_l *= target_peak / peak
    loop_r *= target_peak / peak

    # Micro 15ms crossfade safeguard right at the wrap boundary for guaranteed zero-click loop
    xf = int(0.015 * SR)
    w = np.linspace(0.0, 1.0, xf)
    loop_l[:xf] = loop_l[:xf] * w + loop_l[-xf:] * (1.0 - w)
    loop_r[:xf] = loop_r[:xf] * w + loop_r[-xf:] * (1.0 - w)

    # Compute loudness metrics
    rms = math.sqrt(0.5 * (np.mean(loop_l ** 2) + np.mean(loop_r ** 2)))
    rms_db = 20.0 * math.log10(max(rms, 1e-9))
    peak_db = 20.0 * math.log10(max(np.max(np.abs(loop_l)), np.max(np.abs(loop_r)), 1e-9))

    return loop_l, loop_r, rms_db, peak_db


def main():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    pub_dir = os.path.join(script_dir, "public")
    os.makedirs(pub_dir, exist_ok=True)

    wav_tmp = os.path.join(pub_dir, "_tmp_nordic_bgm.wav")
    mp3_out = os.path.join(pub_dir, "nordic_aurora_bgm.mp3")

    loop_l, loop_r, rms_db, peak_db = compose_score()

    stereo_i16 = np.stack([
        np.clip(loop_l * 32767.0, -32768, 32767).astype(np.int16),
        np.clip(loop_r * 32767.0, -32768, 32767).astype(np.int16),
    ], axis=1)
    wavfile.write(wav_tmp, SR, stereo_i16)

    # Encode to clean 192 kbps stereo MP3 via ffmpeg
    subprocess.run(
        ["ffmpeg", "-y", "-i", wav_tmp, "-codec:a", "libmp3lame", "-b:a", "192k", "-ar", "48000", mp3_out],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    os.remove(wav_tmp)

    size_mb = os.path.getsize(mp3_out) / (1024.0 * 1024.0)
    print("=" * 68)
    print("NORDIC AURORA NIGHT BGM GENERATED SUCCESSFULLY")
    print("=" * 68)
    print(f"Output MP3  : {mp3_out} ({size_mb:.2f} MB)")
    print(f"Duration    : {DURATION:.2f} s ({N_BARS} bars @ {60.0/(BAR_SEC/4.0):.2f} BPM, seamless loop)")
    print(f"Mastering   : Peak {peak_db:.2f} dBFS | RMS {rms_db:.2f} dBFS | 48 kHz Stereo 192 kbps")
    print("=" * 68)


if __name__ == "__main__":
    main()
