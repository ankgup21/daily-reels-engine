#!/usr/bin/env python3
"""
Generate public/voiceover.wav from src/data/reelData.json using either:
  - edge-tts (default free fallback, voice: hi-IN-MadhurNeural, no API key needed)
  - Gemini API TTS (google-genai SDK, model: gemini-2.5-flash-preview-tts)

Requirements:
    pip install edge-tts google-genai python-dotenv

Usage:
    python3 scripts/generate_audio.py                          # Auto (env TTS_PROVIDER, Gemini if key set, else Edge)
    python3 scripts/generate_audio.py --provider edge          # Free Edge TTS (hi-IN-MadhurNeural)
    python3 scripts/generate_audio.py --provider gemini        # Gemini API TTS
    python3 scripts/generate_audio.py --voice hi-IN-SwaraNeural
    python3 scripts/generate_audio.py --dry-run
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
from typing import Tuple

from dotenv import load_dotenv

ROOT_DIR = Path(__file__).resolve().parent.parent
ENV_PATH = ROOT_DIR / ".env"
DATA_PATH = ROOT_DIR / "src" / "data" / "reelData.json"
OUTPUT_PATH = ROOT_DIR / "public" / "voiceover.wav"

DEFAULT_GEMINI_MODEL = "gemini-2.5-flash-preview-tts"
DEFAULT_GEMINI_VOICE = "Kore"
DEFAULT_EDGE_VOICE = "hi-IN-MadhurNeural"
DEFAULT_SAMPLE_RATE = 24000


def parse_sample_rate(mime_type: str, default: int = DEFAULT_SAMPLE_RATE) -> int:
    """Extract PCM sample rate from mime type (e.g. 'audio/L16;codec=pcm;rate=24000')."""
    match = re.search(r"rate=(\d+)", mime_type or "")
    return int(match.group(1)) if match else default


def write_wav_file(output_path: Path, audio_bytes: bytes, mime_type: str) -> None:
    """Write WAV bytes directly or wrap raw 16-bit mono PCM bytes in a WAV container."""
    output_path.parent.mkdir(parents=True, exist_ok=True)
    if audio_bytes[:4] == b"RIFF" and audio_bytes[8:12] == b"WAVE":
        output_path.write_bytes(audio_bytes)
        return

    sample_rate = parse_sample_rate(mime_type)
    with wave.open(str(output_path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)  # 16-bit PCM
        wf.setframerate(sample_rate)
        wf.writeframes(audio_bytes)


def convert_mp3_to_wav(mp3_path: Path, wav_path: Path) -> None:
    """Convert MP3 to 16-bit mono 24kHz WAV using ffmpeg (or macOS afconvert)."""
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
                str(DEFAULT_SAMPLE_RATE),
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
                f"LEI16@{DEFAULT_SAMPLE_RATE}",
                "-c",
                "1",
                str(mp3_path),
                str(wav_path),
            ],
            check=True,
        )
        return

    sys.exit("ERROR: Neither ffmpeg nor afconvert found to convert Edge TTS MP3 to WAV.")


def get_wav_duration_seconds(wav_path: Path) -> float:
    with wave.open(str(wav_path), "rb") as wf:
        rate = wf.getframerate()
        return wf.getnframes() / float(rate) if rate else 0.0


def synthesize_edge_tts(text: str, voice_name: str, output_wav: Path) -> None:
    """Generate speech via free Microsoft Edge TTS and save as WAV."""
    try:
        import edge_tts
    except ImportError:
        sys.exit("ERROR: edge-tts is not installed. Run: pip install edge-tts")

    with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tmp:
        tmp_mp3 = Path(tmp.name)

    try:
        async def _run() -> None:
            communicate = edge_tts.Communicate(text=text, voice=voice_name)
            await communicate.save(str(tmp_mp3))

        asyncio.run(_run())
        convert_mp3_to_wav(tmp_mp3, output_wav)
    finally:
        if tmp_mp3.exists():
            tmp_mp3.unlink()


def synthesize_gemini_tts(
    api_key: str,
    text: str,
    model: str = DEFAULT_GEMINI_MODEL,
    voice_name: str = DEFAULT_GEMINI_VOICE,
) -> Tuple[bytes, str]:
    """Call Gemini TTS via google-genai SDK and return (audio_bytes, mime_type)."""
    from google import genai
    from google.genai import types

    client = genai.Client(api_key=api_key)

    response = client.models.generate_content(
        model=model,
        contents=text,
        config=types.GenerateContentConfig(
            response_modalities=["AUDIO"],
            speech_config=types.SpeechConfig(
                voice_config=types.VoiceConfig(
                    prebuilt_voice_config=types.PrebuiltVoiceConfig(
                        voice_name=voice_name,
                    )
                )
            ),
        ),
    )

    candidates = getattr(response, "candidates", None) or []
    for candidate in candidates:
        content = getattr(candidate, "content", None)
        parts = getattr(content, "parts", None) or []
        for part in parts:
            inline_data = getattr(part, "inline_data", None)
            data = getattr(inline_data, "data", None) if inline_data else None
            if data is not None:
                audio_bytes = base64.b64decode(data) if isinstance(data, str) else bytes(data)
                mime_type = getattr(inline_data, "mime_type", "") or ""
                return audio_bytes, mime_type

    raise RuntimeError("Gemini TTS response did not contain any audio data.")


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate voiceover.wav via Edge TTS or Gemini TTS.")
    parser.add_argument(
        "--provider",
        choices=["auto", "edge", "gemini"],
        default="auto",
        help="TTS backend to use (default: auto).",
    )
    parser.add_argument(
        "--voice",
        default="",
        help="Override voice name (e.g. hi-IN-MadhurNeural or Kore).",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Validate reelData.json and print audioText without calling any TTS API.",
    )
    args = parser.parse_args()

    load_dotenv(ENV_PATH)

    if not DATA_PATH.exists():
        sys.exit(f"ERROR: Missing data file at {DATA_PATH}")

    reel_data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    audio_text = str(reel_data.get("audioText", "")).strip()
    if not audio_text:
        sys.exit("ERROR: 'audioText' is missing or empty in src/data/reelData.json")

    if args.dry_run:
        print("=== audioText preview ===")
        print(audio_text)
        print("=========================")
        print(f"Word count: {len(audio_text.split())}")
        return

    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    has_gemini_key = bool(api_key and api_key != "your_gemini_api_key_here")

    provider = args.provider
    if provider == "auto":
        env_provider = os.getenv("TTS_PROVIDER", "").strip().lower()
        if env_provider in {"edge", "gemini"}:
            provider = env_provider
        else:
            provider = "gemini" if has_gemini_key else "edge"

    if provider == "edge":
        voice_name = (
            args.voice.strip()
            or os.getenv("EDGE_TTS_VOICE", "").strip()
            or DEFAULT_EDGE_VOICE
        )
        print(f"Generating voiceover using edge-tts voice='{voice_name}'...")
        synthesize_edge_tts(audio_text, voice_name, OUTPUT_PATH)
        duration = get_wav_duration_seconds(OUTPUT_PATH)
        size = OUTPUT_PATH.stat().st_size
        print(f"Saved {OUTPUT_PATH} ({duration:.2f}s, {size} bytes)")
        return

    if not has_gemini_key:
        sys.exit(
            "ERROR: GEMINI_API_KEY is not configured. "
            "Add your key to .env or run with --provider edge (free, no key needed)."
        )

    model = os.getenv("GEMINI_TTS_MODEL", DEFAULT_GEMINI_MODEL).strip() or DEFAULT_GEMINI_MODEL
    voice_name = (
        args.voice.strip()
        or os.getenv("GEMINI_TTS_VOICE", "").strip()
        or DEFAULT_GEMINI_VOICE
    )
    print(f"Generating voiceover using Gemini model='{model}', voice='{voice_name}'...")
    audio_bytes, mime_type = synthesize_gemini_tts(
        api_key=api_key,
        text=audio_text,
        model=model,
        voice_name=voice_name,
    )
    write_wav_file(OUTPUT_PATH, audio_bytes, mime_type)
    duration = get_wav_duration_seconds(OUTPUT_PATH)
    print(f"Saved {OUTPUT_PATH} ({duration:.2f}s, {len(audio_bytes)} bytes)")


if __name__ == "__main__":
    main()
