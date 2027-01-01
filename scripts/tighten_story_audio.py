#!/usr/bin/env python3
"""
Tighten the existing Hindi voiceover WAVs offline using pitch-preserving ffmpeg atempo,
rebuild voiceover_master.wav + dynamically synced bgm_story.wav, and update
src/data/storyReelData.json with exact timestamps and detected scene image paths.
"""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import wave
from pathlib import Path
from typing import Dict, List, Tuple

import numpy as np
from scipy import signal

ROOT_DIR = Path(__file__).resolve().parent.parent
PUBLIC_STORY_DIR = ROOT_DIR / "public" / "story"
DATA_PATH = ROOT_DIR / "src" / "data" / "storyReelData.json"
SAMPLE_RATE = 44100

TEMPO = 1.18  # Natural expressive Hinglish Reels pacing (~50s total)

# Import BGM & SFX helpers from build_story_audio.py
sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_story_audio as bsa  # noqa: E402


def apply_atempo(src_wav: Path, dst_wav: Path, tempo: float) -> None:
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-loglevel",
            "error",
            "-i",
            str(src_wav),
            "-filter:a",
            f"atempo={tempo:.3f}",
            "-ar",
            str(SAMPLE_RATE),
            "-ac",
            "1",
            "-c:a",
            "pcm_s16le",
            str(dst_wav),
        ],
        check=True,
    )


def find_scene_image(scene_id: str) -> str:
    for ext in (".jpg", ".jpeg", ".png", ".webp"):
        cand = PUBLIC_STORY_DIR / f"{scene_id}{ext}"
        if cand.exists() and cand.stat().st_size > 10_000:
            return f"story/{scene_id}{ext}"
    return ""


def main() -> None:
    pauses = {
        "scene1": (0.18, 0.35),
        "scene2": (0.32, 0.42),
        "scene3": (0.28, 0.45),
        "scene4": (0.28, 0.45),
        "scene5": (0.22, 1.05),
    }

    timeline_scenes: List[Dict] = []
    vo_chunks: List[Tuple[float, np.ndarray]] = []
    cursor = 0.0

    with tempfile.TemporaryDirectory() as tmpdir:
        tmp = Path(tmpdir)
        for spec in bsa.SCENES_SPEC:
            src_wav = PUBLIC_STORY_DIR / f"vo_{spec['id']}.wav"
            fast_wav = tmp / f"fast_{spec['id']}.wav"
            apply_atempo(src_wav, fast_wav, TEMPO)

            samples, sr = bsa.read_wav_float(fast_wav)
            samples = bsa.trim_silence(samples, sr, threshold=0.012, pad_sec=0.04)

            rms = float(np.sqrt(np.mean(samples ** 2))) if len(samples) else 0.0
            if rms > 1e-4:
                samples = np.clip(samples * (0.155 / rms), -0.95, 0.95)

            lead_in, tail_pause = pauses[spec["id"]]
            vo_dur = len(samples) / SAMPLE_RATE
            start_sec = round(cursor, 3)
            vo_start_sec = round(cursor + lead_in, 3)
            end_sec = round(cursor + lead_in + vo_dur + tail_pause, 3)

            img_rel = ""
            vo_chunks.append((vo_start_sec, samples))
            timeline_scenes.append({
                "id": spec["id"],
                "image": img_rel,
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
            print(
                f"  {spec['id']}: {start_sec:.2f}s -> {end_sec:.2f}s "
                f"(VO: {vo_dur:.2f}s, visual: {img_rel or 'code-animated'})"
            )

    total_dur = round(cursor, 3)
    print(f"Total reel duration: {total_dur:.2f}s")

    master_vo = np.zeros(int(np.ceil(total_dur * SAMPLE_RATE)), dtype=np.float32)
    for start_s, chunk in vo_chunks:
        i0 = int(round(start_s * SAMPLE_RATE))
        i1 = min(len(master_vo), i0 + len(chunk))
        if i1 > i0:
            master_vo[i0:i1] += chunk[: i1 - i0]
    bsa.write_pcm16_wav(PUBLIC_STORY_DIR / "voiceover_master.wav", master_vo, SAMPLE_RATE)

    s1, s2, s3, s4 = timeline_scenes[:4]
    key_clink_sec = round(s1["endSec"] - 0.72, 3)
    bass_thud_sec = round(s2["startSec"] + 0.06, 3)
    paper_flip_sec = round(s3["endSec"] - 0.78, 3)
    twist_bgm_sec = round(s4["startSec"], 3)

    # Synthesize fresh synced BGM
    bgm = bsa.make_bgm(total_dur=total_dur, twist_start_sec=twist_bgm_sec, silence_drop_sec=bass_thud_sec)
    bsa.write_pcm16_wav(PUBLIC_STORY_DIR / "bgm_story.wav", bgm, SAMPLE_RATE)

    reel_data = {
        "title": "Nayi Bahu Ka Kitchen Rule",
        "fps": 30,
        "width": 1080,
        "height": 1920,
        "totalDurationSec": total_dur,
        "voiceoverSrc": "story/voiceover_master.wav",
        "bgmSrc": "story/bgm_story.wav",
        "sfx": [
            {"id": "key_clink", "src": "story/sfx_key_clink.wav", "timeSec": key_clink_sec, "volume": 0.70},
            {"id": "bass_thud", "src": "story/sfx_bass_thud.wav", "timeSec": bass_thud_sec, "volume": 0.62},
            {"id": "paper_flip", "src": "story/sfx_paper_flip.wav", "timeSec": paper_flip_sec, "volume": 0.64},
        ],
        "scenes": timeline_scenes,
        "ttsProvider": "edge (en-IN-NeerjaExpressiveNeural, atempo 1.18x)",
    }
    DATA_PATH.write_text(json.dumps(reel_data, ensure_ascii=False, indent=2), encoding="utf-8")
    txt_path = bsa.write_story_script_txt(reel_data, bsa.SCENES_SPEC)
    print(f"Updated {DATA_PATH}")
    print(f"Wrote {txt_path}")


if __name__ == "__main__":
    main()
