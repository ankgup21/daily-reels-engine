#!/usr/bin/env python3
"""
Generate Gemini 3.8 Flash TTS voice samples for all 4 niches (family, ai_explainer, animated, horror)
plus native hi-IN Extended Library comparisons into out/voice_samples/gemini/.

Reads GEMINI_API_KEY from daily-reels-engine/.env (never prints or logs the key).
Uses the official v1beta REST endpoint so speechMetadata.style and inline tags work reliably.
"""

from __future__ import annotations

import base64
import json
import os
import sys
import time
import urllib.error
import urllib.request
import wave
from pathlib import Path

from dotenv import load_dotenv

ROOT_DIR = Path(__file__).resolve().parent.parent
ENV_PATH = ROOT_DIR / ".env"
OUT_DIR = ROOT_DIR / "out" / "voice_samples" / "gemini"
MODEL = "gemini-3.8-flash-tts"

SAMPLES = [
    {
        "filename": "01_family_mystery_Kore.wav",
        "niche": "family (Studio Female - Kore)",
        "voice": "Kore",
        "style": "Warm yet suspenseful Indian Hindi storyteller, crisp pacing, natural tension like a mystery reel",
        "text": (
            "रात दस बजे से पूरे घर की बिजली गई हुई थी— <short pause> "
            "आधे घंटे बाद दादी का हीरे का हार गायब मिला! "
            "दादी के अलावा सिर्फ तीन लोग घर में थे। "
            "पाँच सेकंड— <short pause> असली चोर कौन?"
        ),
    },
    {
        "filename": "04_ai_explainer_hi_in_training7.wav",
        "niche": "ai_explainer (Native Hindi Male - hi-in-training-7)",
        "voice": "hi-in-training-7",
        "style": "Crisp resonant Hindi documentary explainer, energetic yet trustworthy",
        "text": (
            "उन्नीस सौ अट्ठानवे में अमेरिकन स्पाई सैटेलाइट पोखरण पर नज़र रख रहे थे— <short pause> "
            "फिर भी तीन न्यूक्लियर बम चुपचाप लग गए। कैसे? <short pause> "
            "और डॉक्टर ए पी जे अब्दुल कलाम का कोड नेम था… मेजर जनरल पृथ्वीराज!"
        ),
    },
    {
        "filename": "05_animated_drama_Charon.wav",
        "niche": "animated (Alt Studio Deep Male - Charon)",
        "voice": "Charon",
        "style": "Deep, calm, cinematic male Hindi narrator with quiet corporate thriller tension",
        "text": (
            "तीस लाख का प्रमोशन, पर सिर्फ साठ सेकंड— <short pause> "
            "बॉस ने नकुल के आगे फाइल पटक कर कहा: पेज चार मत पढ़ना, बस साइन करो! <short pause> "
            "तभी टेबल के नीचे उसका फोन बजा— मैसेज था: चौथी कटिंग चाय पर मिलो। अकेला।"
        ),
    },
    {
        "filename": "05b_animated_drama_Riko.wav",
        "niche": "animated (Primary - en-us-riko)",
        "voice": "en-us-riko",
        "style": "Deep, calm, gripping Hindi thriller narrator. Clear, sharp pacing, subtle dramatic pauses like a mystery drama",
        "text": (
            "तीस लाख का प्रमोशन, पर सिर्फ साठ सेकंड— <short pause> "
            "बॉस ने नकुल के आगे फाइल पटक कर कहा: पेज चार मत पढ़ना, बस साइन करो! <short pause> "
            "तभी टेबल के नीचे उसका फोन बजा— मैसेज था: चौथी कटिंग चाय पर मिलो। अकेला।"
        ),
    },
    {
        "filename": "06_horror_Algenib.wav",
        "niche": "horror (Studio Gravelly Male - Algenib)",
        "voice": "Algenib",
        "style": "Slow, eerie, low gravelly whispered Hindi horror narrator, bone-chilling pauses, dread building",
        "text": (
            "मेरी बीवी रात दो बजे अपनी खाल उतार कर मेरे बगल में रख देती थी… <short pause> "
            "और मुझे सात दिन तक पता ही नहीं चला! <short pause> "
            "सातवीं रात ठीक दो बजे बल्ब बंद हुआ— और पहली बार उसकी साँस की आवाज़ कमरे से नहीं… <gasp> सीधी छत से आई!"
        ),
    },
]


def save_audio_wav(out_path: Path, audio_bytes: bytes, mime_type: str) -> float:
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
        return wf.getnframes() / float(wf.getframerate()) if wf.getframerate() else 0.0


def synthesize_v1beta(api_key: str, text: str, voice_id: str, style: str, use_metadata: bool = True) -> tuple[bytes, str]:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent?key={api_key}"

    part: dict = {"text": text}
    if use_metadata and style:
        part["speechMetadata"] = {"style": style}

    # Prebuilt studio voices work via prebuiltVoiceConfig.voiceName; extended voices also work via voice
    if voice_id.startswith("hi-in-"):
        voice_cfg = {"voice": voice_id}
    else:
        voice_cfg = {"prebuiltVoiceConfig": {"voiceName": voice_id}}

    payload = {
        "contents": [{"role": "user", "parts": [part]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": voice_cfg},
        },
    }

    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=90) as resp:
        data = json.loads(resp.read().decode("utf-8"))

    for cand in data.get("candidates", []):
        for p in cand.get("content", {}).get("parts", []):
            inline = p.get("inlineData") or p.get("inline_data")
            if inline and inline.get("data"):
                raw = base64.b64decode(inline["data"])
                mime = inline.get("mimeType") or inline.get("mime_type") or ""
                return raw, mime

    raise RuntimeError(f"No audio data returned: {json.dumps(data)[:300]}")


def main() -> None:
    load_dotenv(ENV_PATH)
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key or api_key == "your_gemini_api_key_here":
        sys.exit("ERROR: GEMINI_API_KEY not configured in daily-reels-engine/.env")

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    results = []

    for idx, item in enumerate(SAMPLES, start=1):
        out_path = OUT_DIR / item["filename"]
        print(f"[{idx}/{len(SAMPLES)}] Generating {item['niche']} -> {item['filename']} ...", flush=True)
        try:
            try:
                audio_bytes, mime = synthesize_v1beta(api_key, item["text"], item["voice"], item["style"], use_metadata=True)
            except urllib.error.HTTPError as he:
                body = he.read().decode("utf-8", errors="ignore")
                # Fallback if speechMetadata field name or voiceConfig shape differs
                if he.code == 400 and ("speechMetadata" in body or "speech_metadata" in body):
                    print(f"  Retrying without speechMetadata: {body[:160]}", flush=True)
                    audio_bytes, mime = synthesize_v1beta(api_key, item["text"], item["voice"], "", use_metadata=False)
                else:
                    raise RuntimeError(f"HTTP {he.code}: {body[:400]}") from he

            dur = save_audio_wav(out_path, audio_bytes, mime)
            size_kb = out_path.stat().st_size / 1024.0
            print(f"  OK: {dur:.2f}s | {size_kb:.1f} KB | mime={mime}", flush=True)
            results.append((item["filename"], item["niche"], f"{dur:.2f}s", f"{size_kb:.1f} KB", "OK"))
        except Exception as exc:
            print(f"  FAILED: {exc}", flush=True)
            results.append((item["filename"], item["niche"], "-", "-", f"FAIL: {exc}"))

        if idx < len(SAMPLES):
            time.sleep(2.5)

    print("\n=== SUMMARY ===")
    for r in results:
        print(" | ".join(r))


if __name__ == "__main__":
    main()
