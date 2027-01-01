#!/usr/bin/env python3
"""
Automated End-to-End Multi-Niche Series Audio & Manifest Builder.

Parses ALL 14 approved .txt scripts across:
  - ai_explainer (hi-in-training-7)
  - family       (Kore)
  - animated     (en-us-riko)
  - horror       (Algenib)

For each script:
  1. Generates full voiceover via Gemini 3.8 Flash TTS (v1beta, ~15s spacing for 5 RPM free tier).
     Saves raw VO WAV to public/generated/series/<slug>_vo.wav for mandatory `voice-reviewer` QA.
  2. Trims excessive dead silence (especially on horror per voice-reviewer note!) while preserving drama.
  3. Maps exact beat startSec/endSec proportionally to spoken Hindi character length + pause detection.
  4. Synthesizes procedural BGM + timed SFX cues + [SILENCE DROP] dips (sfx_engine.py).
  5. Writes final mixed audio public/generated/series/<slug>_mix.wav + src/data/series/<slug>.json.
  6. Writes src/data/series/manifest.json listing every script & target MP4 output path.

Usage:
    python3 scripts/build_all_series.py                       # Generate any missing VOs + mix all 14
    python3 scripts/build_all_series.py --mix-only            # Re-mix SFX/BGM + JSON without API calls
    python3 scripts/build_all_series.py --only family_puzzle_heere_ka_haar_p01 --force-vo
    python3 scripts/build_all_series.py --regen <slug> --voice Charon --style "..."
"""

from __future__ import annotations

import argparse
import base64
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
import wave
from pathlib import Path
from typing import Any, Dict, List, Tuple

import numpy as np
from dotenv import load_dotenv

from sfx_engine import SAMPLE_RATE, apply_reverb, make_bgm, make_sfx
from voice_profiles import GEMINI_VOICE_PROFILES

ROOT_DIR = Path(__file__).resolve().parent.parent
ENV_PATH = ROOT_DIR / ".env"
SCRIPTS_DIR = ROOT_DIR / "scripts_txt"
VO_DIR = ROOT_DIR / "public" / "generated" / "series"
DATA_DIR = ROOT_DIR / "src" / "data" / "series"

SERIES_CATALOG: List[Dict[str, Any]] = [
    # --- AI EXPLAINER (hi-in-training-7) ---
    {
        "slug": "ai_zero_ka_aavishkar_p01",
        "niche": "ai_explainer",
        "subCategory": "History + Scientist + India",
        "seriesTitle": "Zero Ka Aavishkar",
        "partLabel": "PART 1",
        "scriptPath": "ai_explainer/zero_ka_aavishkar/part_01.txt",
        "outputMp4": "out/daily/ai_explainer/zero_ka_aavishkar/part_01.mp4",
        "visualTheme": "zero_explainer",
        "title": "Zero Se Pehle Bhi Zero Tha — India Ne Duniya Kaise Badli?",
        "accent": "#FBBF24",
        "bgTop": "#0B1120",
        "bgBot": "#1E1B4B",
    },
    {
        "slug": "ai_pokhran_1998_p01",
        "niche": "ai_explainer",
        "subCategory": "India Event + Science",
        "seriesTitle": "Pokhran 1998",
        "partLabel": "PART 1",
        "scriptPath": "ai_explainer/pokhran_1998/part_01.txt",
        "outputMp4": "out/daily/ai_explainer/pokhran_1998/part_01.mp4",
        "visualTheme": "pokhran_explainer",
        "title": "Pokhran 1998 — Satellites Ke Beech 3 Bombs Kaise Chhupaye?",
        "accent": "#F97316",
        "bgTop": "#1C1917",
        "bgBot": "#451A03",
    },
    # --- FAMILY (Kore) ---
    {
        "slug": "family_dadaji_almari_p01",
        "niche": "family",
        "subCategory": "Suspense Mystery",
        "seriesTitle": "Dadaji Ki Band Almari",
        "partLabel": "PART 1 / 3",
        "scriptPath": "family/dadaji_ki_band_almari/part_01.txt",
        "outputMp4": "out/daily/family/dadaji_ki_band_almari/part_01.mp4",
        "visualTheme": "dadaji_p1",
        "title": "Gyarah Baje Ki Chabi",
        "accent": "#F59E0B",
        "bgTop": "#0F172A",
        "bgBot": "#2B1418",
    },
    {
        "slug": "family_dadaji_almari_p02",
        "niche": "family",
        "subCategory": "Suspense Mystery",
        "seriesTitle": "Dadaji Ki Band Almari",
        "partLabel": "PART 2 / 3",
        "scriptPath": "family/dadaji_ki_band_almari/part_02.txt",
        "outputMp4": "out/daily/family/dadaji_ki_band_almari/part_02.mp4",
        "visualTheme": "dadaji_p2",
        "title": "Chaar Laal Lifaafe",
        "accent": "#EF4444",
        "bgTop": "#111827",
        "bgBot": "#3B0A14",
    },
    {
        "slug": "family_dadaji_almari_p03",
        "niche": "family",
        "subCategory": "Emotional Mystery",
        "seriesTitle": "Dadaji Ki Band Almari",
        "partLabel": "FINALE 3 / 3",
        "scriptPath": "family/dadaji_ki_band_almari/part_03.txt",
        "outputMp4": "out/daily/family/dadaji_ki_band_almari/part_03.mp4",
        "visualTheme": "dadaji_p3",
        "title": "Aakhiri Lifaafe Ka Sach",
        "accent": "#FBBF24",
        "bgTop": "#1E1B4B",
        "bgBot": "#451A03",
    },
    {
        "slug": "family_moral_papa_phone_p01",
        "niche": "family",
        "subCategory": "Moral Story",
        "seriesTitle": "Papa Ka Purana Phone",
        "partLabel": "MORAL STORY",
        "scriptPath": "family/moral_papa_ka_phone/part_01.txt",
        "outputMp4": "out/daily/family/moral_papa_ka_phone/part_01.mp4",
        "visualTheme": "papa_phone",
        "title": "Papa Ke Purane Phone Ka Password",
        "accent": "#60A5FA",
        "bgTop": "#0B192C",
        "bgBot": "#2D1E10",
    },
    {
        "slug": "family_puzzle_heere_ka_haar_p01",
        "niche": "family",
        "subCategory": "Puzzle Mystery",
        "seriesTitle": "Heere Ka Haar",
        "partLabel": "PUZZLE",
        "scriptPath": "family/puzzle_heere_ka_haar/part_01.txt",
        "outputMp4": "out/daily/family/puzzle_heere_ka_haar/part_01.mp4",
        "visualTheme": "puzzle_haar",
        "title": "Blackout Mein Heere Ka Haar Kaun Le Gaya?",
        "accent": "#38BDF8",
        "bgTop": "#090E1A",
        "bgBot": "#1E293B",
    },
    {
        "slug": "family_logic_500_test_p01",
        "niche": "family",
        "subCategory": "Logic Twist",
        "seriesTitle": "Dadi Ka ₹500 Test",
        "partLabel": "LOGIC TWIST",
        "scriptPath": "family/logic_500_ka_test/part_01.txt",
        "outputMp4": "out/daily/family/logic_500_ka_test/part_01.mp4",
        "visualTheme": "logic_500",
        "title": "Dadi Ka ₹500 Wala Test — Double Twist!",
        "accent": "#FACC15",
        "bgTop": "#1F140A",
        "bgBot": "#422006",
    },
    # --- ANIMATED DRAMA (en-us-riko) ---
    {
        "slug": "animated_chauthi_chai_p01",
        "niche": "animated",
        "subCategory": "Corporate Thriller",
        "seriesTitle": "Chauthi Chai Ka Raaz",
        "partLabel": "PART 1 / 3",
        "scriptPath": "animated/chauthi_chai_ka_raaz/part_01.txt",
        "outputMp4": "out/daily/animated/chauthi_chai_ka_raaz/part_01.mp4",
        "visualTheme": "chai_p1",
        "title": "Page 4 Ka Code",
        "accent": "#F43F5E",
        "bgTop": "#0F172A",
        "bgBot": "#312E81",
    },
    {
        "slug": "animated_chauthi_chai_p02",
        "niche": "animated",
        "subCategory": "Corporate Thriller",
        "seriesTitle": "Chauthi Chai Ka Raaz",
        "partLabel": "PART 2 / 3",
        "scriptPath": "animated/chauthi_chai_ka_raaz/part_02.txt",
        "outputMp4": "out/daily/animated/chauthi_chai_ka_raaz/part_02.mp4",
        "visualTheme": "chai_p2",
        "title": "Chauthi Chai Ka Raaz",
        "accent": "#F59E0B",
        "bgTop": "#1C1917",
        "bgBot": "#431407",
    },
    {
        "slug": "animated_chauthi_chai_p03",
        "niche": "animated",
        "subCategory": "Corporate Thriller",
        "seriesTitle": "Chauthi Chai Ka Raaz",
        "partLabel": "FINALE 3 / 3",
        "scriptPath": "animated/chauthi_chai_ka_raaz/part_03.txt",
        "outputMp4": "out/daily/animated/chauthi_chai_ka_raaz/part_03.mp4",
        "visualTheme": "chai_p3",
        "title": "Asli Double Bluff",
        "accent": "#10B981",
        "bgTop": "#0B1120",
        "bgBot": "#064E3B",
    },
    # --- HORROR (Algenib — NOT Riko!) ---
    {
        "slug": "horror_do_baje_lakeer_p01",
        "niche": "horror",
        "subCategory": "Folk Horror",
        "seriesTitle": "Do Baje Ki Lakeer",
        "partLabel": "PART 1 / 3",
        "scriptPath": "horror/do_baje_ki_lakeer/part_01.txt",
        "outputMp4": "out/daily/horror/do_baje_ki_lakeer/part_01.mp4",
        "visualTheme": "lakeer_p1",
        "title": "Khaali Khaal",
        "accent": "#DC2626",
        "bgTop": "#050306",
        "bgBot": "#24080C",
    },
    {
        "slug": "horror_do_baje_lakeer_p02",
        "niche": "horror",
        "subCategory": "Folk Horror",
        "seriesTitle": "Do Baje Ki Lakeer",
        "partLabel": "PART 2 / 3",
        "scriptPath": "horror/do_baje_ki_lakeer/part_02.txt",
        "outputMp4": "out/daily/horror/do_baje_ki_lakeer/part_02.mp4",
        "visualTheme": "lakeer_p2",
        "title": "Chheeni Hui Aawaz",
        "accent": "#EF4444",
        "bgTop": "#060409",
        "bgBot": "#1E060B",
    },
    {
        "slug": "horror_do_baje_lakeer_p03",
        "niche": "horror",
        "subCategory": "Folk Horror",
        "seriesTitle": "Do Baje Ki Lakeer",
        "partLabel": "FINALE 3 / 3",
        "scriptPath": "horror/do_baje_ki_lakeer/part_03.txt",
        "outputMp4": "out/daily/horror/do_baje_ki_lakeer/part_03.mp4",
        "visualTheme": "lakeer_p3",
        "title": "Sindoor Ki Lakeer",
        "accent": "#B91C1C",
        "bgTop": "#080205",
        "bgBot": "#30050A",
    },
]

SFX_KEYWORDS: List[Tuple[str, str]] = [
    ("radar ping", "radar_ping"),
    ("seismograph", "seismograph_rattle"),
    ("chalk", "chalk_strike"),
    ("stamp", "stamp_slam"),
    ("power-cut", "electrical_zap"),
    ("zap", "electrical_zap"),
    ("clock ticks", "clock_ticks"),
    ("countdown ticks", "countdown_ticks"),
    ("clock stop", "clock_ticks"),
    ("phone buzz", "phone_buzz"),
    ("phone lock buzz", "phone_buzz"),
    ("file thud", "file_thud"),
    ("folder slam", "file_thud"),
    ("paper flip", "paper_flip"),
    ("paper tearing", "paper_flip"),
    ("unfold", "paper_flip"),
    ("chai", "teacup_clink"),
    ("usb click", "usb_click"),
    ("hdmi click", "hdmi_click"),
    ("key clink", "key_clink"),
    ("mic-feedback", "mic_chirp"),
    ("car central-lock", "car_lock"),
    ("crowd gasp", "crowd_gasp"),
    ("match strike", "match_strike"),
    ("door creak", "door_creak"),
    ("almirah creak", "door_creak"),
    ("door slam", "door_slam"),
    ("wardrobe", "wardrobe_bang"),
    ("frantic muffled bang", "wardrobe_bang"),
    ("hollow wooden knock", "hollow_knock"),
    ("knock", "hollow_knock"),
    ("bangle shatter", "glass_shatter"),
    ("glass shatter", "glass_shatter"),
    ("bangle clink", "bangle_clink"),
    ("bangle crack", "bangle_clink"),
    ("neck-crack", "bone_crack"),
    ("sizzling", "sindoor_sizzle"),
    ("sindoor flare", "sindoor_sizzle"),
    ("bulb pop", "bulb_pop"),
    ("fabric tear", "fabric_tear"),
    ("heartbeat", "heartbeat"),
    ("ghungroo", "ghungroo"),
    ("bell chime", "bell_chime"),
    ("coin chime", "bell_chime"),
    ("chord", "warm_chord"),
    ("flute", "warm_chord"),
    ("whoosh", "whoosh"),
    ("bass", "sub_boom"),
    ("boom", "sub_boom"),
    ("sting", "sub_boom"),
]

# Tightened niche styles incorporating voice-reviewer feedback
STYLE_OVERRIDES = {
    "horror": (
        "Low, gravelly, steady Hindi folk-horror narrator; controlled tension, crisp articulation, "
        "minimal audible breaths, no theatrical gasps or whispering, slightly tighter Reel cadence."
    ),
    "family": (
        "Warm yet sharp suspenseful Indian Hindi storyteller, crisp intrigue on hooks and questions, natural pacing."
    ),
    "ai_explainer": (
        "Crisp resonant Hindi documentary explainer, energetic yet trustworthy, punchy transitions."
    ),
    "animated": (
        "Deep, calm, sleek modern Hindi thriller narrator. Clear, sharp pacing, subtle dramatic pauses."
    ),
}


def parse_script_beats(txt_path: Path) -> List[Dict[str, Any]]:
    """Parse BOTH v3 (`HINDI: "..."`) and markdown (`**HINDI:**\\n"..."`) script formats."""
    lines = txt_path.read_text(encoding="utf-8").splitlines()
    beats: List[Dict[str, Any]] = []
    cur: Dict[str, Any] = {}
    expect_field = ""

    def flush() -> None:
        nonlocal cur
        if cur.get("hindi"):
            beats.append(cur)
        cur = {}

    for raw in lines:
        s = raw.strip()
        if not s:
            continue

        # New section header: [HOOK — ...] or ### [HOOK — ...]
        m_sec = re.match(r"^(?:###\s*)?\[([^\]]+)\]", s)
        if m_sec and not any(m_sec.group(1).startswith(p) for p in ("SFX:", "AMB:", "AMB SHIFT:", "VISUAL:", "SILENCE DROP:")):
            label_raw = m_sec.group(1)
            if "END SCREEN" in label_raw or "PRODUCTION" in label_raw:
                continue
            flush()
            label = re.split(r"\s+[—–\-]\s+", label_raw)[0].strip()
            cur = {"label": label, "hindi": "", "hinglish": "", "caption": "", "sfx": [], "silenceDrop": 0.0}
            expect_field = ""
            continue

        if cur is None:
            cur = {}

        if s.startswith("[SFX:") or s.startswith("[AMB"):
            low = s.lower()
            for kw, sfx_id in SFX_KEYWORDS:
                if kw in low and sfx_id not in cur.setdefault("sfx", []):
                    cur["sfx"].append(sfx_id)
            continue

        if s.startswith("[SILENCE DROP"):
            m_sd = re.search(r"([\d.]+)", s)
            cur["silenceDrop"] = float(m_sd.group(1)) if m_sd else 0.65
            continue

        if s.startswith("[VISUAL:"):
            cur["visual"] = s[len("[VISUAL:"):].rstrip("]").strip()
            continue

        # Inline fields
        m_h = re.match(r'^HINDI:\s*"(.*)"\s*$', s)
        if m_h:
            cur["hindi"] = m_h.group(1).strip()
            continue
        m_hg = re.match(r'^HINGLISH:\s*"(.*)"\s*$', s)
        if m_hg:
            cur["hinglish"] = m_hg.group(1).strip()
            continue
        m_cap = re.match(r'^CAPTION:\s*"(.*)"\s*$', s)
        if m_cap:
            cur["caption"] = m_cap.group(1).strip()
            continue

        # Markdown multi-line fields (dadaji_ki_band_almari)
        if s == "**HINDI:**":
            expect_field = "hindi"
            continue
        if s == "**HINGLISH:**":
            expect_field = "hinglish"
            continue
        if s == "**CAPTION:**":
            expect_field = "caption"
            continue

        if expect_field:
            cleaned = s.strip('"').strip("'")
            cur[expect_field] = cleaned
            expect_field = ""

    flush()

    # Apply tiny optional Hindi polish fixes
    for b in beats:
        b["hindi"] = b["hindi"].replace("पाँच प्लस ज़ीरो पाँच", "पाँच प्लस ज़ीरो बराबर पाँच")
        b["hindi"] = b["hindi"].replace("मिट्टी मिटा दी जाती", "मिट्टी के ढेर बराबर कर दिए जाते")
        if not b.get("caption"):
            b["caption"] = b.get("hinglish", b["hindi"])[:54]
    return beats


GEMINI_MODEL_POOL = [
    "gemini-3.8-flash-tts",
    "gemini-3.8-flash-lite-tts",
    "gemini-3.1-flash-tts-preview",
]

def synthesize_gemini(api_key: str, model: str, voice_id: str, text: str, style: str) -> tuple[bytes, str]:
    """Try model pool in order, falling back automatically on per-model 429 daily quota."""
    ordered = [model] + [m for m in GEMINI_MODEL_POOL if m != model]
    last_err: Exception | None = None

    for cur_model in ordered:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{cur_model}:generateContent?key={api_key}"
        part: Dict[str, Any] = {"text": text}
        if style:
            part["speechMetadata"] = {"style": style}

        if voice_id.startswith("hi-in-") or voice_id.startswith("en-us-"):
            voice_cfg: Dict[str, Any] = {"voice": voice_id}
        else:
            voice_cfg = {"prebuiltVoiceConfig": {"voiceName": voice_id}}

        payload: Dict[str, Any] = {
            "contents": [{"role": "user", "parts": [part]}],
            "generationConfig": {
                "responseModalities": ["AUDIO"],
                "speechConfig": {"voiceConfig": voice_cfg},
            },
        }

        for attempt in range(3):
            req = urllib.request.Request(
                url,
                data=json.dumps(payload).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            try:
                with urllib.request.urlopen(req, timeout=90) as resp:
                    data = json.loads(resp.read().decode("utf-8"))
                for cand in data.get("candidates", []):
                    for p in cand.get("content", {}).get("parts", []):
                        inline = p.get("inlineData") or p.get("inline_data")
                        if inline and inline.get("data"):
                            return base64.b64decode(inline["data"]), cur_model
                raise RuntimeError(f"No audio returned: {json.dumps(data)[:250]}")
            except urllib.error.HTTPError as he:
                body = he.read().decode("utf-8", errors="ignore")
                if he.code == 429:
                    if "PerDay" in body or "per day" in body.lower():
                        print(f"    {cur_model} hit daily free quota; switching to next model...", flush=True)
                        last_err = RuntimeError(f"{cur_model} daily quota exhausted")
                        break
                    if attempt < 2:
                        wait = 35 + attempt * 20
                        print(f"    {cur_model} RPM 429; sleeping {wait}s...", flush=True)
                        time.sleep(wait)
                        continue
                    last_err = RuntimeError(f"{cur_model} HTTP 429")
                    break
                if he.code in (500, 502, 503, 504) and attempt < 2:
                    time.sleep(8 + attempt * 8)
                    continue
                if he.code == 400 and ("speechmetadata" in body.lower() or "speech metadata" in body.lower()) and "speechMetadata" in part:
                    del part["speechMetadata"]
                    payload["contents"][0]["parts"][0] = part
                    continue
                if he.code == 400:
                    print(f"    {cur_model} HTTP 400 ({body[:140]}); trying next model...", flush=True)
                    last_err = RuntimeError(f"{cur_model} HTTP 400: {body[:200]}")
                    break
                raise RuntimeError(f"HTTP {he.code}: {body[:400]}") from he
            except (TimeoutError, OSError, urllib.error.URLError) as ne:
                if attempt < 2:
                    wait = 6 + attempt * 8
                    print(f"    Network/timeout ({ne}); retrying in {wait}s...", flush=True)
                    time.sleep(wait)
                    continue
                last_err = RuntimeError(f"{cur_model} network failed: {ne}")
                break
    raise RuntimeError(f"All Gemini TTS models failed: {last_err}")


def save_wav_bytes(path: Path, raw: bytes) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    if raw[:4] == b"RIFF" and raw[8:12] == b"WAVE":
        path.write_bytes(raw)
        return
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(raw)


def load_wav_mono(path: Path) -> np.ndarray:
    with wave.open(str(path), "rb") as wf:
        ch = wf.getnchannels()
        sr = wf.getframerate()
        raw = wf.readframes(wf.getnframes())
    data = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    if ch > 1:
        data = data.reshape(-1, ch).mean(axis=1)
    if sr != SAMPLE_RATE and data.size > 1:
        new_len = int(round(data.size * SAMPLE_RATE / sr))
        data = np.interp(np.linspace(0, data.size - 1, new_len), np.arange(data.size), data).astype(np.float32)
    return data


def tighten_pauses(sig: np.ndarray, max_pause_sec: float = 0.55, thresh: float = 0.015) -> np.ndarray:
    """Shorten excessively long silent gaps inside TTS output for punchy Reel retention."""
    win = int(0.025 * SAMPLE_RATE)
    if sig.size < win * 4:
        return sig
    n_wins = sig.size // win
    rms = np.sqrt(np.mean(sig[: n_wins * win].reshape(n_wins, win) ** 2, axis=1))
    is_silent = rms < thresh
    max_wins = max(4, int(max_pause_sec / 0.025))

    chunks: List[np.ndarray] = []
    i = 0
    # Trim leading silence
    while i < n_wins and is_silent[i]:
        i += 1
    end_w = n_wins
    while end_w > i and is_silent[end_w - 1]:
        end_w -= 1

    while i < end_w:
        if not is_silent[i]:
            j = i
            while j < end_w and not is_silent[j]:
                j += 1
            chunks.append(sig[i * win : j * win])
            i = j
        else:
            j = i
            while j < end_w and is_silent[j]:
                j += 1
            keep = min(j - i, max_wins)
            chunks.append(sig[i * win : (i + keep) * win])
            i = j

    if not chunks:
        return sig
    return np.concatenate(chunks).astype(np.float32)


def save_wav_mono(path: Path, sig: np.ndarray) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    peak = float(np.max(np.abs(sig))) if sig.size else 0.0
    if peak > 0.95:
        sig = sig * (0.93 / peak)
    pcm = np.clip(sig * 32767.0, -32767, 32767).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(pcm.tobytes())


def mix_item(item: Dict[str, Any], beats: List[Dict[str, Any]], vo_path: Path) -> Dict[str, Any]:
    niche = item["niche"]
    vo = load_wav_mono(vo_path)
    max_pause = 0.44 if niche == "horror" else 0.42
    vo = tighten_pauses(vo, max_pause_sec=max_pause)

    # Light broadcast leveling + 85Hz high-pass on horror to tame whispers/breaths per voice-reviewer
    if niche == "horror":
        from sfx_engine import _highpass
        vo = _highpass(vo, 85.0)
        vo = np.tanh(vo * 1.9).astype(np.float32)

    # Normalize VO cleanly
    vo_peak = float(np.max(np.abs(vo))) if vo.size else 1.0
    if vo_peak > 1e-4:
        vo = vo * (0.86 / vo_peak)

    if niche == "horror":
        vo = apply_reverb(vo, 0.16)
    elif niche == "family":
        vo = apply_reverb(vo, 0.05)

    vo_sec = vo.size / float(SAMPLE_RATE)
    lead_in = 0.25
    tail_out = 1.05
    total_sec = round(lead_in + vo_sec + tail_out, 2)
    total_n = int(round(total_sec * SAMPLE_RATE))

    vo_track = np.zeros(total_n, dtype=np.float32)
    s0 = int(round(lead_in * SAMPLE_RATE))
    vo_track[s0 : s0 + vo.size] = vo[: total_n - s0]

    # Distribute beats proportionally to Hindi character weight
    weights = [max(10, len(b["hindi"])) for b in beats]
    wsum = float(sum(weights))
    cursor = 0.0
    out_scenes: List[Dict[str, Any]] = []
    silence_windows: List[Tuple[float, float]] = []

    bgm = make_bgm(niche, total_sec)
    bgm_norm = bgm / (float(np.max(np.abs(bgm))) + 1e-6)
    bgm_gain = {"horror": 0.20, "family": 0.13, "animated": 0.12, "ai_explainer": 0.11}[niche]
    bgm_track = bgm_norm * bgm_gain

    sfx_track = np.zeros(total_n, dtype=np.float32)

    for idx, (b, w) in enumerate(zip(beats, weights)):
        span = vo_sec * (w / wsum)
        st = 0.0 if idx == 0 else round(lead_in + cursor, 2)
        en = total_sec if idx == len(beats) - 1 else round(lead_in + cursor + span, 2)
        cursor += span

        # Place SFX cues cleanly at beat start / mid
        sfx_list = b.get("sfx", [])[:3]
        for si, sfx_name in enumerate(sfx_list):
            sfx_sig = make_sfx(sfx_name, seed=idx * 17 + si + 3)
            offset_sec = 0.0 if si == 0 else min(span * 0.45 * si, max(0.2, span - 0.5))
            pos = int(round((st + offset_sec) * SAMPLE_RATE))
            end_p = min(total_n, pos + sfx_sig.size)
            if pos < total_n and end_p > pos:
                gain = 0.26 if sfx_name in ("sub_boom", "wardrobe_bang", "bone_crack", "door_slam", "glass_shatter") else 0.20
                sfx_track[pos:end_p] += sfx_sig[: end_p - pos] * gain

        # Silence drop right before dramatic beat
        sd = float(b.get("silenceDrop", 0.0))
        if sd > 0.0 and st > 0.5:
            a = max(0, int((st - sd * 0.5) * SAMPLE_RATE))
            b_idx = min(total_n, int((st + sd * 0.35) * SAMPLE_RATE))
            bgm_track[a:b_idx] *= 0.12
            silence_windows.append((round(a / SAMPLE_RATE, 2), round(b_idx / SAMPLE_RATE, 2)))

        out_scenes.append(
            {
                "label": b.get("label", f"BEAT {idx+1}"),
                "startSec": st,
                "endSec": en,
                "caption": b.get("caption", ""),
                "hinglish": b.get("hinglish", ""),
                "hindi": b.get("hindi", ""),
                "sfx": sfx_list,
                "silenceDrop": sd,
            }
        )

    mix = vo_track + bgm_track + sfx_track
    fi = min(int(0.2 * SAMPLE_RATE), total_n // 8)
    fo = min(int(0.95 * SAMPLE_RATE), total_n // 4)
    mix[:fi] *= np.linspace(0.0, 1.0, fi)
    mix[-fo:] *= np.linspace(1.0, 0.0, fo)

    mix_path = VO_DIR / f"{item['slug']}_mix.wav"
    save_wav_mono(mix_path, mix)

    profile = GEMINI_VOICE_PROFILES[niche]
    payload = {
        **item,
        "fps": 30,
        "width": 1080,
        "height": 1920,
        "durationSec": total_sec,
        "audioFile": f"generated/series/{item['slug']}_mix.wav",
        "voRawFile": f"generated/series/{item['slug']}_vo.wav",
        "voiceProfile": {
            "provider": "gemini",
            "model": item.get("_modelOverride") or profile["model"],
            "voice": item.get("_voiceOverride") or profile["voice"],
        },
        "scenes": out_scenes,
    }
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    json_path = DATA_DIR / f"{item['slug']}.json"
    json_path.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"  MIXED {item['slug']}: {total_sec:.2f}s | {len(out_scenes)} beats | {mix_path.name}", flush=True)
    return payload


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--mix-only", action="store_true")
    parser.add_argument("--force-vo", action="store_true")
    parser.add_argument("--only", default="", help="Process only this slug")
    parser.add_argument("--voice", default="", help="Override voice (with --only)")
    parser.add_argument("--style", default="", help="Override style (with --only)")
    parser.add_argument("--delay", type=float, default=14.5, help="Seconds between Gemini API calls (5 RPM free tier)")
    args = parser.parse_args()

    load_dotenv(ENV_PATH)
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not args.mix_only and (not api_key or api_key == "your_gemini_api_key_here"):
        sys.exit("ERROR: GEMINI_API_KEY missing in daily-reels-engine/.env")

    VO_DIR.mkdir(parents=True, exist_ok=True)
    DATA_DIR.mkdir(parents=True, exist_ok=True)

    manifest = []
    did_call = False
    for idx, item in enumerate(SERIES_CATALOG, start=1):
        slug = item["slug"]
        if args.only and slug != args.only:
            # Keep existing in manifest if already built
            jp = DATA_DIR / f"{slug}.json"
            if jp.exists():
                manifest.append(json.loads(jp.read_text(encoding="utf-8")))
            continue

        txt_path = SCRIPTS_DIR / item["scriptPath"]
        beats = parse_script_beats(txt_path)
        if not beats:
            sys.exit(f"ERROR: No beats parsed from {txt_path}")

        vo_path = VO_DIR / f"{slug}_vo.wav"
        niche = item["niche"]
        profile = GEMINI_VOICE_PROFILES[niche]
        voice_id = args.voice.strip() or profile["voice"]
        style = args.style.strip() or STYLE_OVERRIDES[niche]
        if args.voice.strip():
            item["_voiceOverride"] = voice_id

        if not args.mix_only and (args.force_vo or not vo_path.exists()):
            if did_call:
                print(f"  sleeping {args.delay:.1f}s for 5 RPM free-tier limit...", flush=True)
                time.sleep(args.delay)
            narration = " <short pause> ".join(b["hindi"] for b in beats)
            print(f"[{idx}/{len(SERIES_CATALOG)}] Gemini VO {slug} | voice={voice_id} | {len(narration)} chars", flush=True)
            raw, used_model = synthesize_gemini(api_key, "gemini-3.8-flash-lite-tts", voice_id, narration, style)
            save_wav_bytes(vo_path, raw)
            item["_modelOverride"] = used_model
            did_call = True
            print(f"  VO saved ({used_model}): {vo_path.name} ({vo_path.stat().st_size/1024:.1f} KB)", flush=True)

        if vo_path.exists():
            payload = mix_item(item, beats, vo_path)
            manifest.append(payload)
        else:
            print(f"  SKIP {slug} (no VO yet)", flush=True)

    (DATA_DIR / "manifest.json").write_text(
        json.dumps(
            [
                {
                    "slug": m["slug"],
                    "niche": m["niche"],
                    "seriesTitle": m["seriesTitle"],
                    "partLabel": m["partLabel"],
                    "title": m["title"],
                    "durationSec": m["durationSec"],
                    "voice": m["voiceProfile"]["voice"],
                    "dataFile": f"src/data/series/{m['slug']}.json",
                    "outputMp4": m["outputMp4"],
                }
                for m in manifest
            ],
            indent=2,
            ensure_ascii=False,
        )
        + "\n",
        encoding="utf-8",
    )
    print(f"\nDONE! {len(manifest)} series items ready in {DATA_DIR}")


if __name__ == "__main__":
    main()
