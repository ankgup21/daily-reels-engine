#!/usr/bin/env python3
"""
Build complete audio & timing data for the Saas-Bahu Story Reel:
  - Voiceover WAVs per scene (Gemini TTS or Edge TTS fallback)
  - Master mixed voiceover track aligned with natural dramatic pauses
  - Synthesized cinematic BGM (tanpura/tabla suspense -> flute/piano emotional warmth)
  - Synthesized SFX (metallic key drop, dramatic bass thud, soft paper flip)
  - Exact frame-accurate timestamps written to src/data/storyReelData.json
"""

from __future__ import annotations

import argparse
import asyncio
import base64
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import wave
from pathlib import Path
from typing import Dict, List, Optional, Tuple

import numpy as np
from dotenv import load_dotenv
from scipy import signal

ROOT_DIR = Path(__file__).resolve().parent.parent
ENV_PATH = ROOT_DIR / ".env"
PUBLIC_STORY_DIR = ROOT_DIR / "public" / "story"
DATA_OUT_PATH = ROOT_DIR / "src" / "data" / "storyReelData.json"
SCRIPT_TXT_DIR = ROOT_DIR / "scripts_txt"

SAMPLE_RATE = 44100
DEFAULT_GEMINI_MODEL = "gemini-2.5-flash-preview-tts"
DEFAULT_GEMINI_VOICE = "Kore"
DEFAULT_EDGE_VOICE = "en-IN-NeerjaExpressiveNeural"

SCENES_SPEC = [
    {
        "id": "scene1",
        "image": "story/scene1.png",
        "label": "THE HOOK",
        "caption": "Teesre hi din kitchen ki chaabi?! 🔑😳",
        "subCaption": "",
        "highlight": "chaabi?!",
        "spokenText": "शादी के तीसरे ही दिन… बहू ने किचन की चाबी सास के हाथ से लेकर टेबल पर रख दी।",
        "hinglishText": "Shaadi ke teesre hi din... bahu ne kitchen ki chaabi, saas ke haath se lekar table par rakh di.",
        "mood": "suspense",
        "camera": "hook_zoom",
        "leadInSec": 0.25,
        "tailPauseSec": 0.45,
        "ttsStyle": "Warm, dramatic Indian storyteller hook, slightly hushed suspenseful tone, natural Hindi pace.",
    },
    {
        "id": "scene2",
        "image": "story/scene2.png",
        "label": "CONFLICT",
        "caption": "\"Is ghar me kitchen mere hisaab se chalta hai!\"",
        "subCaption": "",
        "highlight": "mere hisaab se",
        "spokenText": "सास ने गुस्से से देखा और बोली— इतनी जल्दी राज चलाना है? इस घर में सुबह छह बजे सबको चाय मिलती है, और किचन मेरे हिसाब से चलता है।",
        "hinglishText": "Saas ne gusse se dekha aur boli... Itni jaldi raaj chalana hai? Is ghar me subah 6 baje sabko chai milti hai, aur kitchen mere hisaab se chalta hai.",
        "mood": "tense",
        "camera": "tense_push",
        "leadInSec": 0.40,
        "tailPauseSec": 0.55,
        "ttsStyle": "Dramatic Indian TV serial narration followed by firm, stern, slightly annoyed mother-in-law dialogue.",
    },
    {
        "id": "scene3",
        "image": "story/scene3.png",
        "label": "SUSPENSE",
        "caption": "Sabko laga aaj jhagda pakka hai...",
        "subCaption": "",
        "highlight": "jhagda pakka",
        "spokenText": "पूरा घर शांत हो गया। सबको लगा आज पहला झगड़ा पक्का है। बहू ने धीरे से एक छोटी सी डायरी निकाली और सास के आगे रख दी।",
        "hinglishText": "Poora ghar shaant ho gaya. Sabko laga aaj pehla jhagda pakka hai. Bahu ne dheere se ek chhoti si diary nikali, aur saas ke aage rakh di.",
        "mood": "suspense_soft",
        "camera": "slow_push",
        "leadInSec": 0.35,
        "tailPauseSec": 0.55,
        "ttsStyle": "Quiet, suspenseful Indian storytelling, measured calm pace building anticipation.",
    },
    {
        "id": "scene4",
        "image": "story/scene4.png",
        "label": "THE TWIST",
        "caption": "Par us diary ne sab badal diya 🥺❤️",
        "subCaption": "",
        "highlight": "sab badal diya",
        "spokenText": "बहू मुस्कुरा कर बोली— माँ जी, चाबी आपकी ही रहेगी। इस डायरी में बस उन सभी डिशेज़ के नाम लिखे हैं जो आपने अपने बेटे के लिए पच्चीस साल से बनाई हैं। कल से सुबह छह बजे मैं बनाऊँगी… आप बस बैठकर चाय पीजिएगा।",
        "hinglishText": "Bahu muskura kar boli... Maa ji, chaabi aapki hi rahegi. Is diary me bas un sabhi dishes ke naam likhe hain, jo aapne apne bete ke liye 25 saal se banayi hain. Kal se subah 6 baje main banaugi... aap bas baith kar chai peejiyega.",
        "mood": "emotional",
        "camera": "emotional_drift",
        "leadInSec": 0.35,
        "tailPauseSec": 0.55,
        "ttsStyle": "Tender, respectful, heartwarming young daughter-in-law voice with a gentle smile and emotional warmth.",
    },
    {
        "id": "scene5",
        "image": "story/scene5.png",
        "label": "OUTRO",
        "caption": "Part 2 ke liye Comment \"YES\" 👇",
        "subCaption": "Ghar me aisi bahu honi chahiye ya nahi?",
        "highlight": "\"YES\"",
        "spokenText": "सास की आँखों में आँसू आ गए, और उन्होंने बहू को गले लगा लिया। आपको क्या लगता है—घर में ऐसी बहू होनी चाहिए या नहीं? कमेंट में बताओ, और पार्ट टू के लिए YES लिखो!",
        "hinglishText": "Saas ki aankhon me aansu aa gaye, aur unhone bahu ko gale laga liya. Aapko kya lagta hai, ghar me aisi bahu honi chahiye ya nahi? Comment me batao, aur Part 2 ke liye YES likho!",
        "mood": "warm",
        "camera": "pull_back",
        "leadInSec": 0.30,
        "tailPauseSec": 1.15,
        "ttsStyle": "Soft emotional ending warming into an engaging, friendly call-to-action voice.",
    },
]


def parse_sample_rate(mime_type: str, default: int = 24000) -> int:
    match = re.search(r"rate=(\d+)", mime_type or "")
    return int(match.group(1)) if match else default


def write_pcm16_wav(path: Path, samples: np.ndarray, sample_rate: int = SAMPLE_RATE) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    clipped = np.clip(samples, -1.0, 1.0)
    int_data = (clipped * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        wf.writeframes(int_data.tobytes())


def read_wav_float(path: Path) -> Tuple[np.ndarray, int]:
    with wave.open(str(path), "rb") as wf:
        sr = wf.getframerate()
        n_channels = wf.getnchannels()
        sampwidth = wf.getsampwidth()
        raw = wf.readframes(wf.getnframes())
    if sampwidth == 2:
        data = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    elif sampwidth == 4:
        data = np.frombuffer(raw, dtype=np.int32).astype(np.float32) / 2147483648.0
    else:
        raise ValueError(f"Unsupported sample width: {sampwidth}")
    if n_channels > 1:
        data = data.reshape(-1, n_channels).mean(axis=1)
    return data, sr


def resample_audio(samples: np.ndarray, src_sr: int, dst_sr: int) -> np.ndarray:
    if src_sr == dst_sr:
        return samples
    num = int(round(len(samples) * dst_sr / src_sr))
    return signal.resample(samples, num).astype(np.float32)


def trim_silence(samples: np.ndarray, sr: int, threshold: float = 0.012, pad_sec: float = 0.06) -> np.ndarray:
    abs_s = np.abs(samples)
    window = max(1, int(sr * 0.01))
    env = np.convolve(abs_s, np.ones(window) / window, mode="same")
    idx = np.where(env > threshold)[0]
    if len(idx) == 0:
        return samples
    pad = int(sr * pad_sec)
    start = max(0, idx[0] - pad)
    end = min(len(samples), idx[-1] + pad)
    return samples[start:end]


def convert_mp3_to_wav(mp3_path: Path, wav_path: Path, sr: int = SAMPLE_RATE) -> None:
    wav_path.parent.mkdir(parents=True, exist_ok=True)
    if shutil.which("ffmpeg"):
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-loglevel",
                "error",
                "-i",
                str(mp3_path),
                "-ar",
                str(sr),
                "-ac",
                "1",
                "-c:a",
                "pcm_s16le",
                str(wav_path),
            ],
            check=True,
        )
        return
    if shutil.which("afconvert"):
        subprocess.run(
            [
                "afconvert",
                "-f",
                "WAVE",
                "-d",
                f"LEI16@{sr}",
                "-c",
                "1",
                str(mp3_path),
                str(wav_path),
            ],
            check=True,
        )
        return
    raise RuntimeError("Neither ffmpeg nor afconvert found.")


def synthesize_edge_tts(text: str, voice: str, out_wav: Path, rate: str = "+6%") -> None:
    import edge_tts

    with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tmp:
        tmp_mp3 = Path(tmp.name)
    try:
        async def _run() -> None:
            communicate = edge_tts.Communicate(text=text, voice=voice, rate=rate)
            await communicate.save(str(tmp_mp3))

        asyncio.run(_run())
        convert_mp3_to_wav(tmp_mp3, out_wav, SAMPLE_RATE)
    finally:
        if tmp_mp3.exists():
            tmp_mp3.unlink()


def synthesize_gemini_tts(api_key: str, text: str, style: str, model: str, voice: str, out_wav: Path) -> None:
    from google import genai
    from google.genai import types

    client = genai.Client(api_key=api_key)
    prompt = f"Speak the following Hindi narration naturally in this tone: {style}\n\n{text}"
    response = client.models.generate_content(
        model=model,
        contents=prompt,
        config=types.GenerateContentConfig(
            response_modalities=["AUDIO"],
            speech_config=types.SpeechConfig(
                voice_config=types.VoiceConfig(
                    prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name=voice)
                )
            ),
        ),
    )

    for candidate in getattr(response, "candidates", None) or []:
        content = getattr(candidate, "content", None)
        for part in getattr(content, "parts", None) or []:
            inline_data = getattr(part, "inline_data", None)
            data = getattr(inline_data, "data", None) if inline_data else None
            if data is not None:
                audio_bytes = base64.b64decode(data) if isinstance(data, str) else bytes(data)
                mime_type = getattr(inline_data, "mime_type", "") or ""
                if audio_bytes[:4] == b"RIFF" and audio_bytes[8:12] == b"WAVE":
                    tmp_path = out_wav.with_suffix(".raw.wav")
                    tmp_path.write_bytes(audio_bytes)
                    samples, sr = read_wav_float(tmp_path)
                    tmp_path.unlink()
                else:
                    sr = parse_sample_rate(mime_type, 24000)
                    samples = np.frombuffer(audio_bytes, dtype=np.int16).astype(np.float32) / 32768.0
                samples = resample_audio(samples, sr, SAMPLE_RATE)
                write_pcm16_wav(out_wav, samples, SAMPLE_RATE)
                return
    raise RuntimeError("Gemini TTS returned no audio data.")


# ---------------------- SFX Synthesis ----------------------

def make_key_clink(sr: int = SAMPLE_RATE) -> np.ndarray:
    """Realistic bunch of steel keys placed onto a wooden table."""
    dur = 1.4
    n = int(sr * dur)
    t = np.arange(n) / sr
    out = np.zeros(n, dtype=np.float32)

    # Soft woody table tap
    tap_env = np.exp(-t * 55.0)
    tap = (0.35 * np.sin(2 * np.pi * 165 * t) + 0.2 * np.sin(2 * np.pi * 310 * t)) * tap_env
    out += tap.astype(np.float32)

    rng = np.random.default_rng(42)
    # Cluster of metallic key hits (inharmonic high partials)
    hits = [0.0, 0.035, 0.075, 0.13, 0.19, 0.28, 0.38]
    amps = [0.85, 0.65, 0.55, 0.42, 0.28, 0.18, 0.10]
    for offset, amp in zip(hits, amps):
        idx = int(offset * sr)
        rem = n - idx
        if rem <= 0:
            continue
        tt = np.arange(rem) / sr
        env = np.exp(-tt * rng.uniform(14.0, 26.0))
        hit_sig = np.zeros(rem, dtype=np.float32)
        base_f = rng.uniform(2400.0, 3600.0)
        for mult, weight in [(1.0, 0.45), (1.47, 0.32), (2.11, 0.22), (2.89, 0.15), (3.73, 0.10)]:
            freq = base_f * mult + rng.uniform(-80, 80)
            hit_sig += weight * np.sin(2 * np.pi * freq * tt)
        # tiny metallic click transient
        noise = rng.normal(0, 0.12, rem) * np.exp(-tt * 140.0)
        out[idx:] += amp * (hit_sig * env + noise)

    # Normalize cleanly
    peak = np.max(np.abs(out))
    if peak > 0:
        out = out / peak * 0.72
    return out


def make_bass_thud(sr: int = SAMPLE_RATE) -> np.ndarray:
    """Dramatic Indian daily-soap sub-bass drop thud."""
    dur = 1.6
    n = int(sr * dur)
    t = np.arange(n) / sr
    freq = 92.0 * np.exp(-t * 2.4) + 34.0
    phase = 2 * np.pi * np.cumsum(freq) / sr
    sub = np.sin(phase) * np.exp(-t * 2.7) * (1.0 - np.exp(-t * 90.0))
    punch = np.sin(2 * np.pi * 180 * np.exp(-t * 12) * t) * np.exp(-t * 14.0) * 0.35
    # Low rumble harmonic
    sat = np.tanh((sub * 1.4 + punch) * 1.1)
    peak = np.max(np.abs(sat))
    if peak > 0:
        sat = sat / peak * 0.80
    return sat.astype(np.float32)


def make_paper_flip(sr: int = SAMPLE_RATE) -> np.ndarray:
    """Soft crisp diary/notebook page turn."""
    dur = 0.72
    n = int(sr * dur)
    t = np.arange(n) / sr
    rng = np.random.default_rng(7)
    noise = rng.normal(0, 1.0, n).astype(np.float32)

    # Envelope shaped like a smooth flick
    env = (
        np.exp(-((t - 0.16) ** 2) / (2 * 0.055 ** 2)) * 0.65
        + np.exp(-((t - 0.32) ** 2) / (2 * 0.085 ** 2)) * 0.95
        + np.exp(-((t - 0.50) ** 2) / (2 * 0.065 ** 2)) * 0.30
    )

    sos = signal.butter(4, [900, 4800], btype="bandpass", fs=sr, output="sos")
    filtered = signal.sosfilt(sos, noise) * env

    # Subtle gentle lower whoosh
    sos_low = signal.butter(2, [280, 950], btype="bandpass", fs=sr, output="sos")
    whoosh = signal.sosfilt(sos_low, noise) * env * 0.35

    out = filtered + whoosh
    peak = np.max(np.abs(out))
    if peak > 0:
        out = out / peak * 0.55
    return out.astype(np.float32)


# ---------------------- BGM Synthesis ----------------------

def soft_reverb(sig: np.ndarray, sr: int = SAMPLE_RATE) -> np.ndarray:
    """Light warm Schroeder-style multitap delay reverb."""
    out = sig.copy()
    taps = [(0.041, 0.30), (0.067, 0.24), (0.113, 0.18), (0.179, 0.14), (0.263, 0.09)]
    for delay_s, gain in taps:
        d = int(delay_s * sr)
        if d < len(sig):
            out[d:] += sig[:-d] * gain
    return out


def make_bgm(total_dur: float, twist_start_sec: float, silence_drop_sec: float, sr: int = SAMPLE_RATE) -> np.ndarray:
    """
    Two-act Indian cinematic BGM:
      Act 1 (0 -> twist_start_sec): Low tense tanpura drone (Sa=D3, Pa=A3) + gentle tabla pulse
      Silence Drop (around silence_drop_sec): Brief dramatic dip right before the saas speaks
      Act 2 (twist_start_sec -> end): Warm emotional bansuri flute + soft pad chords in D major
    """
    n = int(np.ceil(total_dur * sr))
    t = np.arange(n) / sr

    # --- Act 1: Tanpura drone + soft tabla suspense pulse ---
    sa = 146.83  # D3
    pa = 220.00  # A3
    sa_high = 293.66  # D4

    drone = np.zeros(n, dtype=np.float32)
    for freq, amp, lfo_f in [(sa, 0.26, 0.13), (pa, 0.17, 0.19), (sa_high, 0.09, 0.11)]:
        lfo = 0.72 + 0.28 * np.sin(2 * np.pi * lfo_f * t)
        # Subtle rich overtone buzz characteristic of tanpura jawari
        voice = (
            0.65 * np.sin(2 * np.pi * freq * t)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * t + 0.4)
            + 0.09 * np.sin(2 * np.pi * freq * 3.0 * t + 0.9)
            + 0.04 * np.sin(2 * np.pi * freq * 4.0 * t)
        )
        drone += amp * lfo * voice

    # Soft tabla-like suspense pulse (every 0.95s low dha, 0.475s soft tin/taktak)
    tabla = np.zeros(n, dtype=np.float32)
    beat_interval = 1.15
    beat_t = 0.6
    rng = np.random.default_rng(123)
    beat_idx = 0
    while beat_t < twist_start_sec + 1.5:
        idx = int(beat_t * sr)
        hit_len = int(0.45 * sr)
        end = min(n, idx + hit_len)
        if end > idx:
            tt = np.arange(end - idx) / sr
            if beat_idx % 2 == 0:
                # Bayan (warm resonant bass stroke)
                f = 92.0 + 38.0 * np.exp(-tt * 9.0)
                ph = 2 * np.pi * np.cumsum(f) / sr
                sig = np.sin(ph) * np.exp(-tt * 6.5) * 0.34
            else:
                # Dayan (soft muted high rim tap)
                sig = (
                    0.5 * np.sin(2 * np.pi * 293.66 * tt) * np.exp(-tt * 14.0)
                    + 0.25 * np.sin(2 * np.pi * 587.33 * tt) * np.exp(-tt * 22.0)
                ) * 0.14
            tabla[idx:end] += sig.astype(np.float32)
        beat_t += beat_interval * (0.5 if beat_idx % 4 == 2 else 1.0)
        beat_idx += 1

    # Low-pass tanpura slightly so it never fights the voiceover
    sos_drone = signal.butter(3, 1200, btype="lowpass", fs=sr, output="sos")
    act1 = signal.sosfilt(sos_drone, drone) * 0.42 + tabla * 0.68

    # Act 1 envelope: fade in softly, dip around silence_drop_sec, fade out at twist
    env1 = np.ones(n, dtype=np.float32)
    fi = int(min(n, 0.8 * sr))
    env1[:fi] = np.linspace(0.0, 1.0, fi)
    fade_start = max(0.0, twist_start_sec - 1.5)
    fade_end = min(total_dur, twist_start_sec + 1.8)
    s_i, e_i = int(fade_start * sr), int(fade_end * sr)
    if e_i > s_i:
        env1[s_i:e_i] *= np.linspace(1.0, 0.0, e_i - s_i)
    if e_i < n:
        env1[e_i:] = 0.0

    # Brief dramatic silence drop right before saas speaks
    drop_width = 0.85
    drop_mask = 1.0 - 0.88 * np.exp(-((t - silence_drop_sec) ** 2) / (2 * (drop_width * 0.35) ** 2))
    act1 *= env1 * drop_mask.astype(np.float32)

    # --- Act 2: Heartwarming soft emotional pad + bansuri flute melody ---
    # D major -> Bm -> G -> A -> D progression (warm Indian emotional feel)
    chords = [
        (0.0, [293.66, 369.99, 440.00]),   # D
        (4.2, [246.94, 293.66, 369.99]),   # Bm
        (8.4, [196.00, 293.66, 392.00]),   # G
        (12.6, [220.00, 277.33, 329.63]),  # A
        (16.8, [293.66, 369.99, 440.00]),  # D
        (22.0, [293.66, 369.99, 440.00]),  # D warm hold
    ]
    act2_start = max(0.0, twist_start_sec - 0.8)
    pad = np.zeros(n, dtype=np.float32)
    for rel_t, freqs in chords:
        cs = act2_start + rel_t
        ce = cs + 5.6
        i0 = int(cs * sr)
        i1 = min(n, int(ce * sr))
        if i0 >= n or i1 <= i0:
            continue
        tt = np.arange(i1 - i0) / sr
        dur_c = (i1 - i0) / sr
        env_c = np.sin(np.pi * np.clip(tt / dur_c, 0, 1)) ** 1.3
        chord_sig = np.zeros(i1 - i0, dtype=np.float32)
        for f in freqs:
            chord_sig += 0.30 * np.sin(2 * np.pi * f * tt) + 0.08 * np.sin(2 * np.pi * f * 2 * tt)
        pad[i0:i1] += chord_sig * env_c * 0.28

    # Gentle warm bansuri flute melody (D5, E5, F#5, A5, G5, F#5, E5, D5)
    melody = [
        (0.6, 1.9, 587.33),   # D5
        (2.4, 1.5, 659.25),   # E5
        (3.8, 2.2, 739.99),   # F#5
        (6.0, 2.0, 880.00),   # A5
        (8.1, 1.8, 783.99),   # G5
        (9.8, 1.8, 739.99),   # F#5
        (11.6, 1.9, 659.25),  # E5
        (13.5, 2.6, 587.33),  # D5
        (16.2, 1.8, 659.25),  # E5
        (18.0, 2.8, 739.99),  # F#5
        (20.8, 3.0, 587.33),  # D5
    ]
    flute = np.zeros(n, dtype=np.float32)
    for rel_t, dur_n, f in melody:
        i0 = int((act2_start + rel_t) * sr)
        i1 = min(n, int((act2_start + rel_t + dur_n) * sr))
        if i0 >= n or i1 <= i0:
            continue
        tt = np.arange(i1 - i0) / sr
        dur_actual = (i1 - i0) / sr
        # Gentle vibrato after attack
        vib = 1.0 + 0.0045 * np.sin(2 * np.pi * 5.2 * tt) * np.clip(tt / 0.4, 0, 1)
        ph = 2 * np.pi * np.cumsum(f * vib) / sr
        # Breath-soft flute timbre
        breath = rng.normal(0, 0.03, i1 - i0).astype(np.float32)
        sos_b = signal.butter(2, [f * 0.8, min(sr / 2 - 100, f * 2.2)], btype="bandpass", fs=sr, output="sos")
        breath = signal.sosfilt(sos_b, breath)
        env_n = (
            np.clip(tt / 0.28, 0, 1) ** 1.4
            * np.clip((dur_actual - tt) / 0.45, 0, 1) ** 1.2
        )
        note = (0.78 * np.sin(ph) + 0.14 * np.sin(2 * ph) + breath) * env_n * 0.20
        flute[i0:i1] += note.astype(np.float32)

    flute_wet = soft_reverb(flute, sr)
    sos_act2 = signal.butter(3, 2800, btype="lowpass", fs=sr, output="sos")
    act2 = signal.sosfilt(sos_act2, pad + flute_wet)

    # Fade out gently in final 1.8s
    fo = int(min(n, 1.8 * sr))
    act2[-fo:] *= np.linspace(1.0, 0.0, fo)

    # Combine & normalize to pleasant subtle bed level
    bgm = act1 + act2
    peak = np.max(np.abs(bgm))
    if peak > 0:
        bgm = bgm / peak * 0.55
    return bgm.astype(np.float32)


def slugify(text: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "_", text.lower()).strip("_")
    return slug or "story_reel"


def write_story_script_txt(reel_data: Dict, specs: List[Dict], out_path: Optional[Path] = None) -> Path:
    """Save a clean, ready-to-use .txt script for every story reel."""
    SCRIPT_TXT_DIR.mkdir(parents=True, exist_ok=True)
    title = str(reel_data.get("title", "Story Reel")).strip()
    if out_path is None:
        out_path = SCRIPT_TXT_DIR / f"{slugify(title)}.txt"

    spec_by_id = {s["id"]: s for s in specs}
    lines: List[str] = [
        f"TITLE: {title}",
        f"DURATION: {reel_data.get('totalDurationSec', 0):.2f}s",
        f"FORMAT: {reel_data.get('width', 1080)}x{reel_data.get('height', 1920)} @ {reel_data.get('fps', 30)}fps",
        f"VOICE: {reel_data.get('ttsProvider', 'edge')}",
        "=" * 60,
        "",
        "FULL VOICEOVER SCRIPT (HINGLISH):",
        "",
    ]

    for sc in reel_data.get("scenes", []):
        spec = spec_by_id.get(sc["id"], {})
        hinglish = spec.get("hinglishText") or spec.get("spokenText", "")
        lines.append(f"[{sc['startSec']:.2f}s - {sc['endSec']:.2f}s] {sc['label']}:")
        lines.append(hinglish)
        lines.append("")

    lines.extend([
        "=" * 60,
        "",
        "FULL VOICEOVER SCRIPT (DEVANAGARI HINDI):",
        "",
    ])

    for sc in reel_data.get("scenes", []):
        spec = spec_by_id.get(sc["id"], {})
        devanagari = spec.get("spokenText", "")
        lines.append(f"[{sc['startSec']:.2f}s - {sc['endSec']:.2f}s] {sc['label']}:")
        lines.append(devanagari)
        lines.append("")

    lines.extend([
        "=" * 60,
        "",
        "ON-SCREEN CAPTIONS:",
        "",
    ])

    for sc in reel_data.get("scenes", []):
        sub = f" | {sc['subCaption']}" if sc.get("subCaption") else ""
        lines.append(f"[{sc['startSec']:.2f}s - {sc['endSec']:.2f}s] {sc['label']}: {sc['caption']}{sub}")

    sfx = reel_data.get("sfx", [])
    if sfx:
        lines.extend([
            "",
            "=" * 60,
            "",
            "SFX CUES:",
            "",
        ])
        for cue in sfx:
            lines.append(f"- {cue['timeSec']:.2f}s: {cue['id']} ({cue['src']}, vol={cue['volume']})")

    out_path.write_text("\n".join(lines).rstrip() + "\n", encoding="utf-8")
    return out_path


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate story reel audio assets and timing JSON.")
    parser.add_argument("--provider", choices=["auto", "gemini", "edge"], default="edge")
    parser.add_argument("--edge-voice", default=DEFAULT_EDGE_VOICE)
    parser.add_argument("--edge-rate", default="+8%")
    parser.add_argument("--gemini-voice", default=DEFAULT_GEMINI_VOICE)
    parser.add_argument("--skip-tts", action="store_true", help="Reuse existing vo_scene_*.wav files.")
    args = parser.parse_args()

    load_dotenv(ENV_PATH)
    PUBLIC_STORY_DIR.mkdir(parents=True, exist_ok=True)
    DATA_OUT_PATH.parent.mkdir(parents=True, exist_ok=True)

    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    has_gemini = bool(api_key and api_key != "your_gemini_api_key_here")
    gemini_model = os.getenv("GEMINI_TTS_MODEL", DEFAULT_GEMINI_MODEL).strip() or DEFAULT_GEMINI_MODEL
    gemini_voice = args.gemini_voice or os.getenv("GEMINI_TTS_VOICE", DEFAULT_GEMINI_VOICE).strip() or DEFAULT_GEMINI_VOICE

    provider = args.provider
    if provider == "auto":
        provider = "edge"

    scene_wavs: List[Path] = []
    used_provider = provider

    if not args.skip_tts:
        for spec in SCENES_SPEC:
            out_wav = PUBLIC_STORY_DIR / f"vo_{spec['id']}.wav"
            scene_wavs.append(out_wav)
            if used_provider == "gemini":
                try:
                    print(f"[TTS Gemini] {spec['id']} ({gemini_voice})...")
                    synthesize_gemini_tts(
                        api_key=api_key,
                        text=spec["spokenText"],
                        style=spec["ttsStyle"],
                        model=gemini_model,
                        voice=gemini_voice,
                        out_wav=out_wav,
                    )
                    continue
                except Exception as exc:
                    if args.provider == "gemini":
                        sys.exit(f"ERROR: Gemini TTS failed on {spec['id']}: {exc}")
                    print(f"  Gemini TTS failed ({exc}); falling back to edge-tts for remaining scenes.")
                    used_provider = "edge"

            edge_text = (
                spec["hinglishText"]
                if args.edge_voice.lower().startswith("en-") and spec.get("hinglishText")
                else spec["spokenText"]
            )
            print(f"[TTS Edge] {spec['id']} ({args.edge_voice}, rate={args.edge_rate})...")
            synthesize_edge_tts(edge_text, args.edge_voice, out_wav, rate=args.edge_rate)
    else:
        for spec in SCENES_SPEC:
            scene_wavs.append(PUBLIC_STORY_DIR / f"vo_{spec['id']}.wav")

    # Assemble master voiceover timeline & exact scene timestamps
    timeline_scenes: List[Dict] = []
    vo_chunks: List[Tuple[float, np.ndarray]] = []
    cursor = 0.0

    for spec, wav_path in zip(SCENES_SPEC, scene_wavs):
        samples, sr = read_wav_float(wav_path)
        samples = resample_audio(samples, sr, SAMPLE_RATE)
        samples = trim_silence(samples, SAMPLE_RATE, threshold=0.010, pad_sec=0.05)

        # Normalize per-scene voice loudness consistently
        rms = float(np.sqrt(np.mean(samples ** 2))) if len(samples) else 0.0
        if rms > 1e-4:
            samples = np.clip(samples * (0.145 / rms), -0.95, 0.95)

        vo_dur = len(samples) / SAMPLE_RATE
        start_sec = round(cursor, 3)
        vo_start_sec = round(cursor + spec["leadInSec"], 3)
        end_sec = round(cursor + spec["leadInSec"] + vo_dur + spec["tailPauseSec"], 3)

        vo_chunks.append((vo_start_sec, samples))
        timeline_scenes.append({
            "id": spec["id"],
            "image": "",
            "label": spec["label"],
            "caption": spec["caption"],
            "subCaption": spec["subCaption"],
            "highlight": spec["highlight"],
            "mood": spec["mood"],
            "camera": spec["camera"],
            "startSec": start_sec,
            "endSec": end_sec,
            "voStartSec": vo_start_sec,
            "voDurationSec": round(vo_dur, 3),
        })
        cursor = end_sec
        print(f"  {spec['id']}: {start_sec:.2f}s -> {end_sec:.2f}s (VO: {vo_dur:.2f}s)")

    total_dur = round(cursor, 3)
    print(f"Total reel duration: {total_dur:.2f}s")

    # Build master VO WAV
    master_vo = np.zeros(int(np.ceil(total_dur * SAMPLE_RATE)), dtype=np.float32)
    for start_s, chunk in vo_chunks:
        i0 = int(round(start_s * SAMPLE_RATE))
        i1 = min(len(master_vo), i0 + len(chunk))
        if i1 > i0:
            master_vo[i0:i1] += chunk[: i1 - i0]
    write_pcm16_wav(PUBLIC_STORY_DIR / "voiceover_master.wav", master_vo, SAMPLE_RATE)

    # SFX cues locked to actual scenes
    s1 = timeline_scenes[0]
    s2 = timeline_scenes[1]
    s3 = timeline_scenes[2]
    s4 = timeline_scenes[3]

    key_clink_sec = round(s1["endSec"] - 0.85, 3)
    bass_thud_sec = round(s2["startSec"] + 0.08, 3)
    paper_flip_sec = round(s3["endSec"] - 0.90, 3)
    twist_bgm_sec = round(s4["startSec"], 3)

    write_pcm16_wav(PUBLIC_STORY_DIR / "sfx_key_clink.wav", make_key_clink(), SAMPLE_RATE)
    write_pcm16_wav(PUBLIC_STORY_DIR / "sfx_bass_thud.wav", make_bass_thud(), SAMPLE_RATE)
    write_pcm16_wav(PUBLIC_STORY_DIR / "sfx_paper_flip.wav", make_paper_flip(), SAMPLE_RATE)

    # Build dynamically synced BGM
    bgm = make_bgm(total_dur=total_dur, twist_start_sec=twist_bgm_sec, silence_drop_sec=bass_thud_sec)
    write_pcm16_wav(PUBLIC_STORY_DIR / "bgm_story.wav", bgm, SAMPLE_RATE)

    reel_data = {
        "title": "Nayi Bahu Ka Kitchen Rule",
        "fps": 30,
        "width": 1080,
        "height": 1920,
        "totalDurationSec": total_dur,
        "voiceoverSrc": "story/voiceover_master.wav",
        "bgmSrc": "story/bgm_story.wav",
        "sfx": [
            {"id": "key_clink", "src": "story/sfx_key_clink.wav", "timeSec": key_clink_sec, "volume": 0.68},
            {"id": "bass_thud", "src": "story/sfx_bass_thud.wav", "timeSec": bass_thud_sec, "volume": 0.58},
            {"id": "paper_flip", "src": "story/sfx_paper_flip.wav", "timeSec": paper_flip_sec, "volume": 0.62},
        ],
        "scenes": timeline_scenes,
        "ttsProvider": used_provider,
    }
    DATA_OUT_PATH.write_text(json.dumps(reel_data, ensure_ascii=False, indent=2), encoding="utf-8")
    txt_path = write_story_script_txt(reel_data, SCENES_SPEC)
    print(f"Wrote {DATA_OUT_PATH}")
    print(f"Wrote {txt_path}")
    print("SFX cues:", reel_data["sfx"])


if __name__ == "__main__":
    main()
