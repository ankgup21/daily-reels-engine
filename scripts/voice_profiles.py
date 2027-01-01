#!/usr/bin/env python3
"""
Reference-matched voice profiles and procedural BGM/SFX configs for each niche.

Pitch registers were measured directly from daily-reels-engine/reference/*/*.mp4:
  - family/   : median F0 = 200-246 Hz (warm/tense female Hindi storyteller)
  - animated/ : median F0 = 105-112 Hz (deep calm male Hindi narrator)
  - horror/   : median F0 = 147-154 Hz (eerie measured male Hindi horror narrator)
  - lyrics/   : silent by default for legal Instagram Audio Picker (or local royalty-free MP3)
"""

from __future__ import annotations

VOICE_PROFILES = {
    "family": {
        "voice": "hi-IN-SwaraNeural",
        "rate": "+4%",
        "pitch": "-2Hz",
        "volume": "+0%",
        "bgm_style": "family_mystery",
        "bgm_gain": 0.14,
        "reverb": 0.08,
        "description": "Warm/tense female Hindi storyteller matched to reference/family/ (200-246 Hz)",
    },
    "animated": {
        "voice": "hi-IN-MadhurNeural",
        "rate": "+4%",
        "pitch": "-12Hz",
        "volume": "+0%",
        "bgm_style": "animated_drama",
        "bgm_gain": 0.11,
        "reverb": 0.04,
        "description": "Deep calm male Hindi narrator matched to reference/animated/ (105-112 Hz)",
    },
    "horror": {
        "voice": "hi-IN-MadhurNeural",
        "rate": "-10%",
        "pitch": "-4Hz",
        "volume": "+0%",
        "bgm_style": "folk_horror",
        "bgm_gain": 0.19,
        "reverb": 0.22,
        "description": "Eerie slow male Hindi horror narrator matched to reference/horror/ (147-154 Hz)",
    },
    "default": {
        "voice": "hi-IN-MadhurNeural",
        "rate": "+2%",
        "pitch": "+0Hz",
        "volume": "+0%",
        "bgm_style": "ambient",
        "bgm_gain": 0.10,
        "reverb": 0.0,
        "description": "Neutral Hindi/Hinglish narrator",
    },
}

# Approved Gemini 3.8 Flash TTS (v1beta) voice roster (user-locked).
# Note: Free tier enforces ~5 RPM; space calls by ~15s when generating batches.
# Every generated voiceover must pass the `voice-reviewer` subagent (>= 6.0 / 10);
# if < 6.0 / 10, recreate with tuned style/voice and re-review.
GEMINI_VOICE_PROFILES = {
    "family": {
        "model": "gemini-3.8-flash-tts",
        "voice": "Kore",
        "alt_voice": "",
        "style": "Warm yet suspenseful Indian Hindi storyteller, crisp pacing, natural tension like a mystery reel",
        "description": "Approved Studio Female (Kore) for family mystery, moral, puzzle, and logic reels",
    },
    "ai_explainer": {
        "model": "gemini-3.8-flash-tts",
        "voice": "hi-in-training-7",
        "alt_voice": "",
        "style": "Crisp resonant Hindi documentary explainer, energetic yet trustworthy",
        "description": "Approved Native hi-IN Male (hi-in-training-7) for history, science, innovation & India events",
    },
    "animated": {
        "model": "gemini-3.8-flash-tts",
        "voice": "en-us-riko",
        "alt_voice": "Charon",
        "style": "Deep, calm, gripping Hindi thriller narrator. Clear, sharp pacing, subtle dramatic pauses like a mystery drama",
        "description": "Approved Primary: Riko (en-us-riko) — user-approved for animated drama ONLY (NOT horror). Backup: Charon",
    },
    "horror": {
        "model": "gemini-3.8-flash-tts",
        "voice": "Algenib",
        "alt_voice": "",
        "style": "Low, gravelly, steady Hindi folk-horror narrator; controlled tension, crisp articulation, minimal audible breaths, no theatrical gasps or whispering, slightly tighter Reel cadence.",
        "description": "Approved Studio Gravelly Male (Algenib) for folk & psychological horror (do NOT use Riko for horror)",
    },
    "mythology": {
        "model": "gemini-3.8-flash-tts",
        "voice": "Charon",
        "alt_voice": "hi-in-training-7",
        "style": "Deep, majestic, resonant Hindi epic narrator for Indian mythology; calm gravitas, awe-inspiring pauses, crisp articulation.",
        "description": "Deep epic male (Charon) for Mahabharata, Ramayana, Puranas & dharma twists",
    },
}
