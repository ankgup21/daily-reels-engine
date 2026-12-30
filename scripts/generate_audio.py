#!/usr/bin/env python3
"""
Generate public/voiceover.wav from src/data/reelData.json using Gemini API TTS.

Requirements:
    pip install google-genai python-dotenv

Usage:
    python scripts/generate_audio.py
    python scripts/generate_audio.py --dry-run
"""

from __future__ import annotations

import argparse
import base64
import json
import os
import re
import sys
import wave
from pathlib import Path
from typing import Tuple

from dotenv import load_dotenv
from google import genai
from google.genai import types

ROOT_DIR = Path(__file__).resolve().parent.parent
ENV_PATH = ROOT_DIR / ".env"
DATA_PATH = ROOT_DIR / "src" / "data" / "reelData.json"
OUTPUT_PATH = ROOT_DIR / "public" / "voiceover.wav"

DEFAULT_MODEL = "gemini-2.5-flash-preview-tts"
DEFAULT_VOICE = "Kore"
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


def get_wav_duration_seconds(wav_path: Path) -> float:
    with wave.open(str(wav_path), "rb") as wf:
        rate = wf.getframerate()
        return wf.getnframes() / float(rate) if rate else 0.0


def synthesize_speech(
    api_key: str,
    text: str,
    model: str = DEFAULT_MODEL,
    voice_name: str = DEFAULT_VOICE,
) -> Tuple[bytes, str]:
    """Call Gemini TTS via google-genai SDK and return (audio_bytes, mime_type)."""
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
    parser = argparse.ArgumentParser(description="Generate voiceover.wav via Gemini API TTS.")
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Validate reelData.json and print audioText without calling the API.",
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
    if not api_key or api_key == "your_gemini_api_key_here":
        sys.exit(
            "ERROR: GEMINI_API_KEY is not configured. "
            "Copy .env.example to .env and add your real Gemini API key."
        )

    model = os.getenv("GEMINI_TTS_MODEL", DEFAULT_MODEL).strip() or DEFAULT_MODEL
    voice_name = os.getenv("GEMINI_TTS_VOICE", DEFAULT_VOICE).strip() or DEFAULT_VOICE

    print(f"Generating voiceover using model='{model}', voice='{voice_name}'...")
    audio_bytes, mime_type = synthesize_speech(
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
