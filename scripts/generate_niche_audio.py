#!/usr/bin/env python3
"""
Generate reference-matched TTS voiceover (free edge-tts) + procedural BGM/SFX
(pure numpy/scipy synthesis — zero downloaded/copyrighted audio!) for any niche:
  - family   (hi-IN-SwaraNeural, female storyteller ~215Hz, mystery tanpura/clock/door)
  - animated (hi-IN-MadhurNeural, deep male narrator ~110Hz, warm cafe pluck/chime)
  - horror   (hi-IN-MadhurNeural, eerie slow male ~150Hz, sub-bass drone/heartbeat/wind)

Usage:
    python3 scripts/generate_niche_audio.py --niche family
    python3 scripts/generate_niche_audio.py --niche animated
    python3 scripts/generate_niche_audio.py --niche horror
    python3 scripts/generate_niche_audio.py --niche all
"""

from __future__ import annotations

import argparse
import asyncio
import json
import shutil
import subprocess
import sys
import tempfile
import wave
from pathlib import Path
from typing import Any, Dict, List

import numpy as np
from scipy.signal import butter, filtfilt

from voice_profiles import VOICE_PROFILES

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "src" / "data"
PUBLIC_GEN_DIR = ROOT_DIR / "public" / "generated"
SAMPLE_RATE = 24000

NICHE_DATA_MAP = {
    "family": DATA_DIR / "familyMysteryData.json",
    "animated": DATA_DIR / "animatedDramaData.json",
    "horror": DATA_DIR / "horrorReelData.json",
}


def load_wav_mono(path: Path) -> np.ndarray:
    with wave.open(str(path), "rb") as wf:
        raw = wf.readframes(wf.getnframes())
        data = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    return data


def save_wav_mono(path: Path, samples: np.ndarray, sample_rate: int = SAMPLE_RATE) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    peak = float(np.max(np.abs(samples))) if samples.size else 0.0
    if peak > 0.96:
        samples = samples * (0.94 / peak)
    pcm = np.clip(samples * 32767.0, -32767, 32767).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        wf.writeframes(pcm.tobytes())


def convert_mp3_to_wav(mp3_path: Path, wav_path: Path) -> None:
    if shutil.which("ffmpeg"):
        subprocess.run(
            [
                "ffmpeg", "-y", "-loglevel", "error",
                "-i", str(mp3_path),
                "-ar", str(SAMPLE_RATE),
                "-ac", "1",
                "-c:a", "pcm_s16le",
                str(wav_path),
            ],
            check=True,
        )
        return
    if shutil.which("afconvert"):
        subprocess.run(
            [
                "afconvert", "-f", "WAVE",
                "-d", f"LEI16@{SAMPLE_RATE}",
                "-c", "1",
                str(mp3_path), str(wav_path),
            ],
            check=True,
        )
        return
    sys.exit("ERROR: ffmpeg or afconvert is required.")


def apply_room_reverb(sig: np.ndarray, amount: float) -> np.ndarray:
    if amount <= 0.0 or sig.size == 0:
        return sig
    out = sig.copy()
    delays_ms = [38, 79, 134, 211]
    decays = [0.42, 0.28, 0.18, 0.11]
    for d_ms, decay in zip(delays_ms, decays):
        shift = int(SAMPLE_RATE * d_ms / 1000.0)
        if shift < sig.size:
            out[shift:] += sig[:-shift] * decay * amount
    return out


def synth_lowpass(sig: np.ndarray, cutoff_hz: float) -> np.ndarray:
    nyq = 0.5 * SAMPLE_RATE
    b, a = butter(3, min(0.95, cutoff_hz / nyq), btype="low")
    return filtfilt(b, a, sig).astype(np.float32)


def synth_bgm(style: str, total_sec: float) -> np.ndarray:
    n = max(1, int(round(total_sec * SAMPLE_RATE)))
    t = np.linspace(0.0, total_sec, n, endpoint=False, dtype=np.float32)
    rng = np.random.default_rng(42)

    if style == "folk_horror":
        # Deep dark drone + slow eerie heartbeat + subtle metallic wind
        drone = (
            0.50 * np.sin(2 * np.pi * 55.0 * t + 0.4 * np.sin(2 * np.pi * 0.22 * t))
            + 0.30 * np.sin(2 * np.pi * 82.4 * t)
            + 0.22 * np.sin(2 * np.pi * 58.3 * t)  # haunting minor 2nd rub
        )
        lfo = 0.65 + 0.35 * np.sin(2 * np.pi * 0.14 * t)
        bgm = drone * lfo * 0.42

        # Eerie low wind
        noise = rng.normal(0.0, 0.22, n).astype(np.float32)
        wind = synth_lowpass(noise, 340.0) * (0.4 + 0.6 * np.sin(2 * np.pi * 0.09 * t) ** 2)
        bgm += wind * 0.45

        # Slow ominous heartbeat every 1.6s
        beat_period = 1.6
        for bt in np.arange(0.4, total_sec, beat_period):
            for offset, amp, freq in [(0.0, 0.65, 52.0), (0.24, 0.38, 46.0)]:
                idx = int((bt + offset) * SAMPLE_RATE)
                dur = int(0.18 * SAMPLE_RATE)
                if idx + dur < n:
                    lt = np.linspace(0.0, 0.18, dur, endpoint=False)
                    env = np.exp(-lt * 22.0) * np.sin(np.pi * lt / 0.18) ** 0.25
                    bgm[idx:idx + dur] += (amp * np.sin(2 * np.pi * freq * lt) * env).astype(np.float32)

        # Occasional ghostly glass-bangle chime
        for ct in np.arange(4.5, total_sec - 1.0, 7.2):
            idx = int(ct * SAMPLE_RATE)
            dur = int(1.4 * SAMPLE_RATE)
            if idx + dur < n:
                lt = np.linspace(0.0, 1.4, dur, endpoint=False)
                chime = (
                    np.sin(2 * np.pi * 1760 * lt)
                    + 0.45 * np.sin(2 * np.pi * 2637 * lt)
                ) * np.exp(-lt * 3.8)
                bgm[idx:idx + dur] += (0.09 * chime).astype(np.float32)

        return synth_lowpass(bgm, 2800.0)

    if style == "family_mystery":
        # Indian suspense tanpura drone + soft wooden pendulum clock ticks
        drone = (
            0.45 * np.sin(2 * np.pi * 110.0 * t)
            + 0.28 * np.sin(2 * np.pi * 165.0 * t)
            + 0.20 * np.sin(2 * np.pi * 116.5 * t)  # slight tension detune
            + 0.12 * np.sin(2 * np.pi * 220.0 * t + 0.3 * np.sin(2 * np.pi * 0.3 * t))
        )
        bgm = drone * (0.55 + 0.25 * np.sin(2 * np.pi * 0.18 * t)) * 0.34

        # Subtle wall-clock tick-tock every 1.0s
        for i, tt in enumerate(np.arange(0.5, total_sec - 0.2, 1.0)):
            idx = int(tt * SAMPLE_RATE)
            dur = int(0.04 * SAMPLE_RATE)
            if idx + dur < n:
                lt = np.linspace(0.0, 0.04, dur, endpoint=False)
                freq = 1280.0 if i % 2 == 0 else 960.0
                tick = np.sin(2 * np.pi * freq * lt) * np.exp(-lt * 110.0)
                bgm[idx:idx + dur] += (0.26 * tick).astype(np.float32)

        return synth_lowpass(bgm, 2600.0)

    # animated_drama — warm cozy cafe/story lo-fi pluck pad
    chords = [
        [220.0, 261.6, 329.6],  # Am
        [174.6, 220.0, 261.6],  # F
        [196.0, 246.9, 293.7],  # G
        [164.8, 196.0, 246.9],  # Em
    ]
    bgm = np.zeros(n, dtype=np.float32)
    chord_len = 3.2
    for ci, start_t in enumerate(np.arange(0.0, total_sec, chord_len)):
        idx = int(start_t * SAMPLE_RATE)
        dur = min(int(chord_len * SAMPLE_RATE), n - idx)
        if dur <= 0:
            break
        lt = np.linspace(0.0, dur / SAMPLE_RATE, dur, endpoint=False)
        env = np.minimum(lt / 0.28, 1.0) * np.exp(-lt * 0.55)
        pad = np.zeros(dur, dtype=np.float32)
        for f in chords[ci % len(chords)]:
            pad += np.sin(2 * np.pi * f * lt).astype(np.float32)
            # soft pluck arpeggio note
        bgm[idx:idx + dur] += pad * env * 0.16

        # Warm pluck notes
        notes = chords[ci % len(chords)]
        for ni, nf in enumerate(notes):
            p_idx = idx + int(ni * 0.72 * SAMPLE_RATE)
            p_dur = int(0.8 * SAMPLE_RATE)
            if p_idx + p_dur < n:
                plt = np.linspace(0.0, 0.8, p_dur, endpoint=False)
                pluck = np.sin(2 * np.pi * nf * 2.0 * plt) * np.exp(-plt * 5.2)
                bgm[p_idx:p_idx + p_dur] += (0.14 * pluck).astype(np.float32)

    return synth_lowpass(bgm, 2200.0)


async def tts_to_wav(text: str, voice: str, rate: str, pitch: str, volume: str, out_wav: Path) -> None:
    import edge_tts

    with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tf:
        tmp_mp3 = Path(tf.name)
    try:
        comm = edge_tts.Communicate(
            text=text,
            voice=voice,
            rate=rate,
            pitch=pitch,
            volume=volume,
        )
        await comm.save(str(tmp_mp3))
        convert_mp3_to_wav(tmp_mp3, out_wav)
    finally:
        if tmp_mp3.exists():
            tmp_mp3.unlink()


def build_niche_audio(niche: str) -> None:
    data_path = NICHE_DATA_MAP[niche]
    if not data_path.exists():
        sys.exit(f"ERROR: Missing data file {data_path}")

    profile = VOICE_PROFILES[niche]
    data: Dict[str, Any] = json.loads(data_path.read_text(encoding="utf-8"))
    scenes: List[Dict[str, Any]] = data.get("scenes", [])
    if not scenes:
        sys.exit(f"ERROR: No scenes in {data_path}")

    print(f"[{niche}] Voice: {profile['voice']} | rate={profile['rate']} | pitch={profile['pitch']}")

    clips: List[np.ndarray] = []
    timings: List[Dict[str, float]] = []
    gap_sec = 0.24 if niche != "horror" else 0.42
    cursor_sec = 0.28

    for idx, scene in enumerate(scenes):
        tts_text = (scene.get("narration") or scene.get("caption") or "").strip()
        if not tts_text:
            continue
        with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tf:
            seg_wav = Path(tf.name)
        try:
            asyncio.run(
                tts_to_wav(
                    tts_text,
                    profile["voice"],
                    profile["rate"],
                    profile["pitch"],
                    profile["volume"],
                    seg_wav,
                )
            )
            seg = load_wav_mono(seg_wav)
        finally:
            if seg_wav.exists():
                seg_wav.unlink()

        # Trim tiny leading/trailing silence for tight cinematic pacing
        abs_seg = np.abs(seg)
        active = np.where(abs_seg > 0.012)[0]
        if active.size > 0:
            s_i = max(0, int(active[0]) - int(0.03 * SAMPLE_RATE))
            e_i = min(seg.size, int(active[-1]) + int(0.08 * SAMPLE_RATE))
            seg = seg[s_i:e_i]

        dur_sec = seg.size / float(SAMPLE_RATE)
        start_sec = round(cursor_sec, 2)
        end_sec = round(cursor_sec + dur_sec + gap_sec, 2)
        scene["startSec"] = start_sec if idx > 0 else 0.0
        scene["endSec"] = end_sec
        timings.append({"start": start_sec, "end": end_sec})
        clips.append(seg)
        cursor_sec += dur_sec + gap_sec
        print(f"  scene {idx + 1}/{len(scenes)}: {scene['startSec']:.2f}s -> {scene['endSec']:.2f}s ({dur_sec:.2f}s vo)")

    # Tail breathing room
    total_sec = round(cursor_sec + 0.9, 2)
    scenes[-1]["endSec"] = total_sec
    total_samples = int(round(total_sec * SAMPLE_RATE))

    vo_track = np.zeros(total_samples, dtype=np.float32)
    for clip, tm in zip(clips, timings):
        start_i = int(round(tm["start"] * SAMPLE_RATE))
        end_i = min(total_samples, start_i + clip.size)
        vo_track[start_i:end_i] += clip[: end_i - start_i]

    vo_track = apply_room_reverb(vo_track, profile["reverb"])

    # Normalize VO comfortably loud
    vo_peak = float(np.max(np.abs(vo_track))) if vo_track.size else 1.0
    if vo_peak > 0:
        vo_track = vo_track * (0.86 / vo_peak)

    # Procedural BGM with gentle ducking under speech
    bgm = synth_bgm(profile["bgm_style"], total_sec)
    bgm_norm = bgm / (float(np.max(np.abs(bgm))) + 1e-6)
    mix = vo_track + bgm_norm * profile["bgm_gain"]

    # Subtle fade-in / fade-out
    fi = min(int(0.25 * SAMPLE_RATE), total_samples // 8)
    fo = min(int(0.9 * SAMPLE_RATE), total_samples // 4)
    mix[:fi] *= np.linspace(0.0, 1.0, fi)
    mix[-fo:] *= np.linspace(1.0, 0.0, fo)

    out_wav = PUBLIC_GEN_DIR / f"{niche}_mix.wav"
    save_wav_mono(out_wav, mix)

    data["audioFile"] = f"generated/{niche}_mix.wav"
    data["durationSec"] = total_sec
    data["voiceProfile"] = {
        "voice": profile["voice"],
        "rate": profile["rate"],
        "pitch": profile["pitch"],
        "bgmStyle": profile["bgm_style"],
    }
    data_path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"[{niche}] Saved {out_wav} ({total_sec:.2f}s) and synced timings in {data_path}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate matched edge-tts voice + procedural BGM per niche.")
    parser.add_argument(
        "--niche",
        choices=["all", "family", "animated", "horror"],
        default="all",
    )
    args = parser.parse_args()
    targets = list(NICHE_DATA_MAP.keys()) if args.niche == "all" else [args.niche]
    for niche in targets:
        build_niche_audio(niche)


if __name__ == "__main__":
    main()
