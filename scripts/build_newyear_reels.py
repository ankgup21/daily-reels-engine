#!/usr/bin/env python3
"""Generate Gemini VO (with model-pool rotation + edge-tts fallback) + layered SFX mixes
for the 2 New Year 2027 specials:
  1. mythology/asli_naya_saal/part_01.txt  (Charon — epic Indian mythology narrator)
  2. animated/aakhiri_message_2026/part_01.txt (en-us-riko — sleek thriller narrator)
"""

from __future__ import annotations

import json
import os
import sys
import time
from pathlib import Path

import numpy as np
from dotenv import load_dotenv

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_all_series as bas
from sfx_engine import SAMPLE_RATE, apply_reverb, make_bgm, make_sfx

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "src" / "data" / "series"
OUT_DIR = ROOT_DIR / "public" / "generated" / "series"

JOBS = [
    {
        "slug": "mythology_asli_naya_saal_p01",
        "niche": "mythology",
        "scriptPath": "mythology/asli_naya_saal/part_01.txt",
        "voice": "Charon",
        "style": "Deep, majestic, resonant Hindi epic narrator for Indian mythology; awe-inspiring pauses, crisp Hindi articulation, sharp surprise punch on the Roman calendar twist.",
        "bgmStyle": "ai_explainer",
        "bgmGain": 0.13,
        "reverb": 0.10,
        "sfxMap": [
            (0.0, "fireworks", 0.24),
            (0.3, "sub_boom", 0.28),
            (0.14, "shankh", 0.22),
            (0.34, "war_drum", 0.26),
            (0.39, "temple_bell", 0.22),
            (0.64, "chalk_strike", 0.24),
            (0.69, "bell_chime", 0.22),
            (0.88, "shankh", 0.22),
            (0.93, "temple_bell", 0.24),
        ],
    },
    {
        "slug": "animated_aakhiri_message_2026_p01",
        "niche": "animated",
        "scriptPath": "animated/aakhiri_message_2026/part_01.txt",
        "voice": "en-us-riko",
        "style": "Intimate, restrained, cinematic Hindi modern thriller narrator; tense countdown momentum, hushed drop on single grey tick, warm surprise smile on rooftop reveal.",
        "bgmStyle": "animated",
        "bgmGain": 0.12,
        "reverb": 0.04,
        "sfxMap": [
            (0.0, "countdown_ticks", 0.22),
            (0.14, "paper_flip", 0.20),
            (0.34, "heartbeat", 0.25),
            (0.56, "door_creak", 0.24),
            (0.64, "phone_buzz", 0.26),
            (0.70, "fireworks", 0.28),
            (0.76, "warm_chord", 0.24),
            (0.89, "warm_chord", 0.20),
        ],
    },
]


def main() -> None:
    load_dotenv(ROOT_DIR / ".env")
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        sys.exit("ERROR: GEMINI_API_KEY missing in .env")

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    DATA_DIR.mkdir(parents=True, exist_ok=True)

    for idx, job in enumerate(JOBS, start=1):
        beats = bas.parse_script_beats(ROOT_DIR / "scripts_txt" / job["scriptPath"])
        if not beats:
            sys.exit(f"ERROR: No beats parsed from {job['scriptPath']}")
        narration = " <short pause> ".join(b["hindi"] for b in beats)
        vo_path = OUT_DIR / f"{job['slug']}_vo.wav"

        if idx > 1:
            time.sleep(14.0)

        print(f"[{idx}/2] Generating VO {job['slug']} | voice={job['voice']} | {len(narration)} chars", flush=True)
        try:
            raw, used_model = bas.synthesize_gemini(api_key, "gemini-3.1-flash-tts-preview", job["voice"], narration, job["style"])
            bas.save_wav_bytes(vo_path, raw)
            print(f"  VO saved ({used_model}): {vo_path.name} ({vo_path.stat().st_size/1024:.1f} KB)", flush=True)
        except Exception as exc:
            print(f"  Gemini unavailable ({exc}); using free edge-tts fallback...", flush=True)
            import asyncio, tempfile, edge_tts, subprocess
            edge_voice = "hi-IN-MadhurNeural"
            rate = "+5%" if job["niche"] == "animated" else "+4%"
            pitch = "-10Hz" if job["niche"] == "animated" else "-6Hz"
            with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tf:
                mp3 = Path(tf.name)
            try:
                clean_txt = narration.replace("<short pause>", "…")
                asyncio.run(edge_tts.Communicate(text=clean_txt, voice=edge_voice, rate=rate, pitch=pitch).save(str(mp3)))
                subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(mp3), "-ar", str(SAMPLE_RATE), "-ac", "1", "-c:a", "pcm_s16le", str(vo_path)], check=True)
            finally:
                if mp3.exists():
                    mp3.unlink()
            used_model = f"edge-tts ({edge_voice})"
            print(f"  VO saved ({used_model}): {vo_path.name} ({vo_path.stat().st_size/1024:.1f} KB)", flush=True)

        vo = bas.tighten_pauses(bas.load_wav_mono(vo_path), max_pause_sec=0.45)
        peak = float(np.max(np.abs(vo))) if vo.size else 1.0
        if peak > 1e-4:
            vo = vo * (0.86 / peak)
        vo = apply_reverb(vo, job["reverb"])

        vo_sec = vo.size / float(SAMPLE_RATE)
        lead_in, tail_out = 0.25, 1.0
        total_sec = round(lead_in + vo_sec + tail_out, 2)
        total_n = int(round(total_sec * SAMPLE_RATE))

        vo_track = np.zeros(total_n, dtype=np.float32)
        s0 = int(round(lead_in * SAMPLE_RATE))
        vo_track[s0 : s0 + vo.size] = vo[: total_n - s0]

        bgm = make_bgm(job["bgmStyle"], total_sec)
        bgm_track = (bgm / (float(np.max(np.abs(bgm))) + 1e-6)) * job["bgmGain"]

        sfx_track = np.zeros(total_n, dtype=np.float32)
        for si, (pct, sfx_name, gain) in enumerate(job["sfxMap"]):
            sig = make_sfx(sfx_name, seed=idx * 31 + si)
            pos = int(round(pct * total_sec * SAMPLE_RATE))
            end_p = min(total_n, pos + sig.size)
            if pos < total_n and end_p > pos:
                sfx_track[pos:end_p] += sig[: end_p - pos] * gain

        mix = vo_track + bgm_track + sfx_track
        fi = min(int(0.2 * SAMPLE_RATE), total_n // 8)
        fo = min(int(0.9 * SAMPLE_RATE), total_n // 4)
        mix[:fi] *= np.linspace(0.0, 1.0, fi)
        mix[-fo:] *= np.linspace(1.0, 0.0, fo)

        mix_path = OUT_DIR / f"{job['slug']}_mix.wav"
        bas.save_wav_mono(mix_path, mix)

        props = {
            "slug": job["slug"],
            "durationSec": total_sec,
            "fps": 30,
            "width": 1080,
            "height": 1920,
            "audioFile": f"generated/series/{job['slug']}_mix.wav",
            "voiceModel": used_model,
            "voice": job["voice"],
        }
        (DATA_DIR / f"{job['slug']}.json").write_text(json.dumps(props, indent=2) + "\n", encoding="utf-8")
        print(f"  MIXED {job['slug']}: {total_sec:.2f}s -> {mix_path.name}", flush=True)


if __name__ == "__main__":
    main()
