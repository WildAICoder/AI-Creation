from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import tempfile
import numpy as np


def _find_ffmpeg(explicit_path: str | None) -> str | None:
    if explicit_path and os.path.isfile(explicit_path):
        return explicit_path
    found = shutil.which("ffmpeg")
    if found:
        return found
    return None


def _load_audio_mono(audio_path: str, sr_target: int = 44100, ffmpeg_path: str | None = None):
    """
    Loads audio via librosa if available; otherwise falls back cleanly to ffmpeg + scipy.io.wavfile
    so analysis still works on machines without librosa installed.
    """
    try:
        import librosa  # type: ignore

        y, sr = librosa.load(audio_path, sr=sr_target, mono=True)
        return y.astype(np.float32), int(sr), "librosa"
    except ImportError:
        pass

    from scipy.io import wavfile  # type: ignore

    ext = os.path.splitext(audio_path)[1].lower()
    tmp_wav = None
    wav_source = audio_path
    if ext != ".wav":
        ff = _find_ffmpeg(ffmpeg_path)
        if not ff:
            raise RuntimeError(
                "librosa is not installed and ffmpeg was not found on PATH. "
                "Pass --ffmpeg <path-to-remotion-compositor-ffmpeg.exe> or install librosa."
            )
        fd, tmp_wav = tempfile.mkstemp(suffix=".wav")
        os.close(fd)
        subprocess.run(
            [ff, "-y", "-v", "error", "-i", audio_path, "-ac", "1", "-ar", str(sr_target), tmp_wav],
            check=True,
        )
        wav_source = tmp_wav

    try:
        sr, data = wavfile.read(wav_source)
    finally:
        if tmp_wav and os.path.exists(tmp_wav):
            os.remove(tmp_wav)

    if data.ndim > 1:
        data = data.mean(axis=1)
    if data.dtype == np.int16:
        y = data.astype(np.float32) / 32768.0
    elif data.dtype == np.int32:
        y = data.astype(np.float32) / 2147483648.0
    else:
        y = data.astype(np.float32)
    return y, int(sr), "scipy"


def _compute_stft(y: np.ndarray, sr: int, n_fft: int, hop_length: int, backend: str):
    if backend == "librosa":
        import librosa  # type: ignore

        S = np.abs(librosa.stft(y, n_fft=n_fft, hop_length=hop_length))
        freqs = librosa.fft_frequencies(sr=sr, n_fft=n_fft)
        return freqs, S
    from scipy.signal import stft  # type: ignore

    freqs, _, Zxx = stft(y, fs=sr, window="hann", nperseg=n_fft, noverlap=n_fft - hop_length, boundary="zeros")
    return freqs, np.abs(Zxx)


def _detect_bpm_and_beats(y: np.ndarray, sr: int, duration: float, backend: str):
    if backend == "librosa":
        import librosa  # type: ignore

        tempo, beat_frames_lr = librosa.beat.beat_track(y=y, sr=sr, hop_length=512)
        bpm = float(np.atleast_1d(tempo)[0])
        beat_times = librosa.frames_to_time(beat_frames_lr, sr=sr, hop_length=512).tolist()
        return round(bpm, 2), [round(float(t), 3) for t in beat_times]

    from scipy.signal import stft  # type: ignore

    hop_onset = 512
    _, _, Z_o = stft(y, fs=sr, window="hann", nperseg=2048, noverlap=2048 - hop_onset)
    S_o = np.log1p(np.abs(Z_o) * 10.0)
    flux = np.maximum(0.0, np.diff(S_o, axis=1)).mean(axis=0)
    flux_sr = sr / hop_onset

    min_lag = int(round(flux_sr * 60.0 / 145.0))
    max_lag = int(round(flux_sr * 60.0 / 95.0))
    ac = np.correlate(flux - flux.mean(), flux - flux.mean(), mode="full")
    ac = ac[len(ac) // 2 :]
    best_lag = min_lag + int(np.argmax(ac[min_lag : max_lag + 1]))
    bpm = round(60.0 * flux_sr / best_lag, 2)

    beat_period = 60.0 / bpm
    best_phase = 0.0
    best_score = -1.0
    for phase in np.linspace(0.0, beat_period, 100, endpoint=False):
        bt = np.arange(phase, duration, beat_period)
        idx = np.clip((bt * flux_sr).astype(int), 0, len(flux) - 1)
        score = float(flux[idx].sum())
        if score > best_score:
            best_score = score
            best_phase = float(phase)
    beats = [round(float(t), 3) for t in np.arange(best_phase, duration, beat_period)]
    return bpm, beats


def main():
    parser = argparse.ArgumentParser(
        description="Extract 30fps FFT spectrum, beat grid, 0.1s bass/vocal timeline, and optional Whisper word timestamps."
    )
    parser.add_argument("--audio", required=True, help="Path to input MP3/WAV file")
    parser.add_argument("--out-spectrum", required=True, help="Output JSON path for Remotion audio spectrum")
    parser.add_argument("--out-transcript", required=True, help="Output JSON path for Whisper word timestamps")
    parser.add_argument("--out-timeline", default="", help="Optional path to save 0.1s bass/vocal onset timeline text")
    parser.add_argument("--ffmpeg", default="", help="Optional explicit ffmpeg binary path (e.g. Remotion bundled ffmpeg.exe)")
    parser.add_argument("--prompt", default="", help="Optional lyrics hint prompt for Whisper alignment")
    parser.add_argument("--language", default="zh", help="Language code for Whisper (default: zh)")
    parser.add_argument("--model", default="small", help="faster-whisper model size (default: small)")
    parser.add_argument("--fps", type=int, default=30, help="Target video FPS (default: 30)")
    parser.add_argument("--bands", type=int, default=28, help="Number of spectrum bands (default: 28)")
    parser.add_argument("--skip-whisper", action="store_true", help="Only extract beats/spectrum/0.1s envelope")
    args = parser.parse_args()

    os.makedirs(os.path.dirname(os.path.abspath(args.out_spectrum)), exist_ok=True)
    os.makedirs(os.path.dirname(os.path.abspath(args.out_transcript)), exist_ok=True)

    print(f"Loading audio: {args.audio}")
    y, sr, backend = _load_audio_mono(args.audio, sr_target=44100, ffmpeg_path=args.ffmpeg or None)
    duration = float(len(y) / sr)
    total_frames = int(np.ceil(duration * args.fps))
    print(f"Backend: {backend} | SR={sr} | Duration: {duration:.3f}s | Frames @{args.fps}fps: {total_frames}")

    bpm, beat_times = _detect_bpm_and_beats(y, sr, duration, backend)
    print(f"Detected BPM: {bpm:.2f} | Beats: {len(beat_times)} | First 6 beats: {beat_times[:6]}")

    # Frame-aligned STFT
    hop_length = int(round(sr / args.fps))
    n_fft = 2048
    freqs, S = _compute_stft(y, sr, n_fft, hop_length, backend)

    edges = np.geomspace(40, 12000, args.bands + 1)
    band_indices = []
    for i in range(args.bands):
        idx = np.where((freqs >= edges[i]) & (freqs < edges[i + 1]))[0]
        if len(idx) == 0:
            idx = np.array([int(np.argmin(np.abs(freqs - (edges[i] + edges[i + 1]) / 2)))])
        band_indices.append(idx)

    bass_idx = np.where((freqs >= 40) & (freqs <= 180))[0]
    vocal_idx = np.where((freqs >= 350) & (freqs <= 3200))[0]

    raw_bands = np.zeros((S.shape[1], args.bands), dtype=np.float32)
    for i, idx in enumerate(band_indices):
        raw_bands[:, i] = np.mean(S[idx, :], axis=0)

    scale = 1.8 if backend == "librosa" else 8.0
    log_bands = np.log1p(raw_bands * scale)
    p98 = np.percentile(log_bands, 98.5, axis=0) + 1e-6
    norm_bands = np.clip(log_bands / p98, 0.0, 1.0)

    # Fast attack, smooth decay temporal smoothing
    smoothed = np.zeros_like(norm_bands)
    for f in range(norm_bands.shape[0]):
        if f == 0:
            smoothed[f] = norm_bands[f]
        else:
            diff = norm_bands[f] - smoothed[f - 1]
            alpha = np.where(diff > 0, 0.65, 0.35)
            smoothed[f] = smoothed[f - 1] + alpha * diff

    bass_raw = np.log1p(np.mean(S[bass_idx, :], axis=0) * scale)
    bass_norm = np.clip(bass_raw / (np.percentile(bass_raw, 98) + 1e-6), 0.0, 1.0)

    rms_list = []
    for f in range(total_frames):
        s_i = int(f * sr / args.fps)
        e_i = min(len(y), s_i + 2048)
        seg = y[s_i:e_i]
        rms_list.append(float(np.sqrt(np.mean(seg ** 2))) if len(seg) else 0.0)
    rms = np.array(rms_list, dtype=np.float32)
    rms_norm = np.clip(rms / (np.percentile(rms, 98) + 1e-6), 0.0, 1.0)

    def fit_len(arr, n):
        if len(arr) >= n:
            return arr[:n]
        pad = np.repeat(arr[-1:], n - len(arr), axis=0)
        return np.concatenate([arr, pad], axis=0)

    smoothed = fit_len(smoothed, total_frames)
    bass_norm = fit_len(bass_norm, total_frames)
    rms_norm = fit_len(rms_norm, total_frames)

    spectrum_data = {
        "fps": args.fps,
        "duration": round(duration, 3),
        "totalFrames": total_frames,
        "bpm": bpm,
        "beats": beat_times,
        "bass": [int(round(v * 100)) for v in bass_norm],
        "rms": [int(round(v * 100)) for v in rms_norm],
        "bands": [[int(round(v * 100)) for v in row] for row in smoothed],
    }

    with open(args.out_spectrum, "w", encoding="utf-8") as f:
        json.dump(spectrum_data, f, separators=(",", ":"))
    print(f"Saved spectrum JSON -> {args.out_spectrum}")

    # Print / save 0.1s resolution Bass (40-180Hz) vs Vocal (350-3200Hz) timeline for frame-exact scene sync!
    hop_01 = int(round(sr * 0.1))
    f01, S01 = _compute_stft(y, sr, 2048, hop_01, backend)
    b01 = np.mean(S01[(f01 >= 40) & (f01 <= 180)], axis=0)
    v01 = np.mean(S01[(f01 >= 350) & (f01 <= 3200)], axis=0)
    b01 /= np.percentile(b01, 98) + 1e-6
    v01 /= np.percentile(v01, 98) + 1e-6

    timeline_lines = ["=== 0.1s BASS vs VOCAL ENVELOPE (time | frame | bass | vocal) ==="]
    for i in range(len(b01)):
        t_sec = i * 0.1
        if t_sec > duration + 0.05:
            break
        bv = int(min(100, round(b01[i] * 100)))
        vv = int(min(100, round(v01[i] * 100)))
        bar = "#" * (vv // 5)
        mark = " *KICK*" if bv >= 65 else (" [DRY]" if bv <= 5 and vv >= 15 else "")
        timeline_lines.append(f"{t_sec:5.1f}s (f={int(round(t_sec * args.fps)):4d}) b={bv:3d} v={vv:3d} {bar:<20}{mark}")

    if args.out_timeline:
        os.makedirs(os.path.dirname(os.path.abspath(args.out_timeline)), exist_ok=True)
        with open(args.out_timeline, "w", encoding="utf-8") as tf:
            tf.write("\n".join(timeline_lines))
        print(f"Saved 0.1s bass/vocal envelope -> {args.out_timeline}")
    else:
        print("\nDry-spoken [DRY] windows detected:")
        in_dry = False
        dry_start = 0.0
        for i in range(len(b01)):
            is_dry = (b01[i] * 100 <= 8) and (v01[i] * 100 >= 12)
            if is_dry and not in_dry:
                dry_start = i * 0.1
                in_dry = True
            elif not is_dry and in_dry:
                if i * 0.1 - dry_start >= 0.4:
                    print(f"  {dry_start:5.1f}s (f={int(round(dry_start*args.fps)):4d}) -> {i*0.1:5.1f}s (f={int(round(i*0.1*args.fps)):4d})")
                in_dry = False

    if args.skip_whisper:
        return

    try:
        from faster_whisper import WhisperModel  # type: ignore
    except ImportError:
        print("\nfaster-whisper is not installed; skipping Whisper transcription (use --out-timeline for 0.1s vocal alignment).")
        return

    print(f"\nRunning faster-whisper ({args.model}) on 16kHz numpy array...")
    if backend == "librosa":
        import librosa  # type: ignore

        y_16k = librosa.resample(y, orig_sr=sr, target_sr=16000).astype(np.float32)
    else:
        from scipy.signal import resample_poly  # type: ignore

        y_16k = resample_poly(y, 160, 441).astype(np.float32)

    try:
        model = WhisperModel(args.model, device="cpu", compute_type="int8", local_files_only=True)
    except Exception:
        model = WhisperModel(args.model, device="cpu", compute_type="int8")

    segs, _ = model.transcribe(
        y_16k,
        language=args.language,
        word_timestamps=True,
        initial_prompt=args.prompt or None,
        vad_filter=False,
    )

    transcript = []
    for s in segs:
        words = [{"w": w.word, "s": round(w.start, 2), "e": round(w.end, 2)} for w in (s.words or [])]
        item = {"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip(), "words": words}
        transcript.append(item)
        print(f"[{item['start']:6.2f} -> {item['end']:6.2f}] {item['text']}")

    with open(args.out_transcript, "w", encoding="utf-8") as f:
        json.dump(transcript, f, ensure_ascii=False, indent=2)
    print(f"Saved transcript JSON -> {args.out_transcript}")


if __name__ == "__main__":
    main()
