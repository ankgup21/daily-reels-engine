#!/usr/bin/env python3
"""
Generate a FULL 3-part voice sample using Gemini 3.8 Flash TTS voice 'en-us-riko' (Riko).
Reads all HINDI: narration lines from scripts_txt/<series_rel>/part_01..03.txt,
synthesizes part_01..03 WAVs, and stitches them into a single FULL_3_PARTS WAV.

Usage:
    python3 scripts/generate_riko_3part_sample.py
    python3 scripts/generate_riko_3part_sample.py --series animated/chauthi_chai_ka_raaz
"""

from __future__ import annotations

import argparse
import base64
import io
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
import wave
from pathlib import Path

from dotenv import load_dotenv

ROOT_DIR = Path(__file__).resolve().parent.parent
ENV_PATH = ROOT_DIR / ".env"
MODEL = "gemini-3.8-flash-tts"
VOICE_ID = "en-us-riko"

STYLE_BY_NICHE = {
    "horror": (
        "Slow, deeply atmospheric, cinematic Indian Hindi horror narrator. "
        "Low gravelly confident tone, building eerie dread with deliberate pauses before reveals."
    ),
    "animated": (
        "Deep, calm, gripping Hindi thriller narrator. "
        "Clear, sharp pacing, subtle dramatic pauses like a mystery crime documentary."
    ),
    "family": (
        "Warm, calm, suspenseful Hindi storyteller with clear articulation and emotional depth."
    ),
}


def extract_hindi_narration(txt_path: Path) -> str:
    """Extract all HINDI: spoken lines from a script txt file, adding subtle pauses between beats."""
    lines = []
    for raw in txt_path.read_text(encoding="utf-8").splitlines():
        m = re.match(r'^HINDI:\s*"(.*)"\s*$', raw.strip())
        if m:
            lines.append(m.group(1).strip())
    if not lines:
        raise RuntimeError(f"No HINDI: lines found in {txt_path}")
    # Join narrative beats with a brief natural pause tag
    return " <short pause> ".join(lines)


def synthesize_riko(api_key: str, text: str, style: str, use_metadata: bool = True) -> tuple[bytes, str]:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent?key={api_key}"
    part: dict = {"text": text}
    if use_metadata and style:
        part["speechMetadata"] = {"style": style}

    payload = {
        "contents": [{"role": "user", "parts": [part]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": {"voice": VOICE_ID}},
        },
    }

    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=180) as resp:
        data = json.loads(resp.read().decode("utf-8"))

    for cand in data.get("candidates", []):
        for p in cand.get("content", {}).get("parts", []):
            inline = p.get("inlineData") or p.get("inline_data")
            if inline and inline.get("data"):
                return base64.b64decode(inline["data"]), inline.get("mimeType") or inline.get("mime_type") or ""

    raise RuntimeError(f"No audio returned: {json.dumps(data)[:300]}")


def save_wav(out_path: Path, audio_bytes: bytes, mime_type: str) -> tuple[int, int, int, float]:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    if audio_bytes[:4] == b"RIFF" and audio_bytes[8:12] == b"WAVE":
        out_path.write_bytes(audio_bytes)
    else:
        rate = 24000
        if "rate=" in mime_type:
            try:
                rate = int(mime_type.split("rate=")[1].split(";")[0].strip())
            except ValueError:
                pass
        with wave.open(str(out_path), "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(rate)
            wf.writeframes(audio_bytes)

    with wave.open(str(out_path), "rb") as wf:
        ch = wf.getnchannels()
        sw = wf.getsampwidth()
        fr = wf.getframerate()
        dur = wf.getnframes() / float(fr) if fr else 0.0
    return ch, sw, fr, dur


def stitch_wavs(part_paths: list[Path], out_path: Path, gap_sec: float = 1.6) -> float:
    params = None
    frames_out = []
    for i, p in enumerate(part_paths):
        with wave.open(str(p), "rb") as wf:
            cur = (wf.getnchannels(), wf.getsampwidth(), wf.getframerate())
            if params is None:
                params = cur
            elif cur != params:
                raise RuntimeError(f"WAV format mismatch in {p}: {cur} != {params}")
            frames_out.append(wf.readframes(wf.getnframes()))
        if i < len(part_paths) - 1:
            n_silence = int(params[2] * gap_sec) * params[0] * params[1]
            frames_out.append(b"\x00" * n_silence)

    with wave.open(str(out_path), "wb") as out:
        out.setnchannels(params[0])
        out.setsampwidth(params[1])
        out.setframerate(params[2])
        for chunk in frames_out:
            out.writeframes(chunk)

    with wave.open(str(out_path), "rb") as wf:
        return wf.getnframes() / float(wf.getframerate()) if wf.getframerate() else 0.0


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--series", default="horror/do_baje_ki_lakeer", help="Relative path under scripts_txt/")
    args = parser.parse_args()

    load_dotenv(ENV_PATH)
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key or api_key == "your_gemini_api_key_here":
        sys.exit("ERROR: GEMINI_API_KEY not configured in daily-reels-engine/.env")

    series_dir = ROOT_DIR / "scripts_txt" / args.series
    niche = args.series.split("/")[0]
    series_slug = args.series.split("/")[-1]
    style = STYLE_BY_NICHE.get(niche, STYLE_BY_NICHE["horror"])

    out_dir = ROOT_DIR / "out" / "voice_samples" / "riko" / series_slug
    out_dir.mkdir(parents=True, exist_ok=True)

    part_wavs: list[Path] = []
    for part_num in (1, 2, 3):
        txt_path = series_dir / f"part_0{part_num}.txt"
        if not txt_path.exists():
            sys.exit(f"ERROR: Missing script file {txt_path}")

        narration = extract_hindi_narration(txt_path)
        out_wav = out_dir / f"part_0{part_num}_riko.wav"
        print(f"[{part_num}/3] Generating {txt_path.name} with {VOICE_ID} ({len(narration)} chars)...", flush=True)

        try:
            try:
                audio_bytes, mime = synthesize_riko(api_key, narration, style, use_metadata=True)
            except urllib.error.HTTPError as he:
                body = he.read().decode("utf-8", errors="ignore")
                if he.code == 400 and ("speechMetadata" in body or "speech_metadata" in body):
                    print("  Retrying without speechMetadata...", flush=True)
                    audio_bytes, mime = synthesize_riko(api_key, narration, "", use_metadata=False)
                else:
                    raise RuntimeError(f"HTTP {he.code}: {body[:500]}") from he
        except Exception as exc:
            sys.exit(f"FAILED on part_0{part_num}: {exc}")

        ch, sw, fr, dur = save_wav(out_wav, audio_bytes, mime)
        print(f"  OK: {out_wav.name} | {dur:.2f}s | {out_wav.stat().st_size/1024:.1f} KB | {fr}Hz {ch}ch", flush=True)
        part_wavs.append(out_wav)

        if part_num < 3:
            time.sleep(3.0)

    full_wav = out_dir / f"{series_slug}_FULL_3_PARTS_riko.wav"
    total_dur = stitch_wavs(part_wavs, full_wav, gap_sec=1.6)
    print(f"\nDONE! Stitched full 3-part sample:")
    print(f"  {full_wav} | {total_dur:.2f}s | {full_wav.stat().st_size/1024:.1f} KB")


if __name__ == "__main__":
    main()
