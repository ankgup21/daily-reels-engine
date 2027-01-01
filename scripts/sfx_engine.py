#!/usr/bin/env python3
"""
Pure-code procedural SFX, ambience, and BGM synthesizer (numpy + scipy).
Zero downloaded audio, zero copyrighted clips.
"""

from __future__ import annotations

import numpy as np
from scipy.signal import butter, filtfilt

SAMPLE_RATE = 24000


def _lowpass(sig: np.ndarray, cutoff_hz: float) -> np.ndarray:
    nyq = 0.5 * SAMPLE_RATE
    b, a = butter(3, min(0.95, max(0.01, cutoff_hz / nyq)), btype="low")
    return filtfilt(b, a, sig).astype(np.float32)


def _highpass(sig: np.ndarray, cutoff_hz: float) -> np.ndarray:
    nyq = 0.5 * SAMPLE_RATE
    b, a = butter(3, min(0.95, max(0.01, cutoff_hz / nyq)), btype="high")
    return filtfilt(b, a, sig).astype(np.float32)


def _bandpass(sig: np.ndarray, low_hz: float, high_hz: float) -> np.ndarray:
    nyq = 0.5 * SAMPLE_RATE
    lo = min(0.90, max(0.01, low_hz / nyq))
    hi = min(0.95, max(lo + 0.02, high_hz / nyq))
    b, a = butter(2, [lo, hi], btype="band")
    return filtfilt(b, a, sig).astype(np.float32)


def _t(dur: float) -> np.ndarray:
    return np.linspace(0.0, dur, max(1, int(dur * SAMPLE_RATE)), endpoint=False, dtype=np.float32)


def make_sfx(name: str, seed: int = 1) -> np.ndarray:
    """Synthesize a single named SFX cue as mono float32 (-1..1)."""
    rng = np.random.default_rng(seed)

    if name == "sub_boom":
        t = _t(1.1)
        freq = 110.0 * np.exp(-t * 2.8) + 34.0
        sig = np.sin(2 * np.pi * np.cumsum(freq) / SAMPLE_RATE) * np.exp(-t * 2.6)
        return (sig * 0.85).astype(np.float32)

    if name == "radar_ping":
        t = _t(0.9)
        sig = (np.sin(2 * np.pi * 1320 * t) + 0.35 * np.sin(2 * np.pi * 2640 * t)) * np.exp(-t * 5.2)
        return (sig * 0.55).astype(np.float32)

    if name == "seismograph_rattle":
        t = _t(1.6)
        noise = rng.normal(0.0, 0.5, t.size).astype(np.float32)
        rumble = _lowpass(noise, 180.0) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 9 * t)))
        tick = _bandpass(noise, 1200, 3200) * (np.sin(2 * np.pi * 16 * t) > 0.75) * 0.35
        env = np.minimum(t / 0.12, 1.0) * np.exp(-t * 1.1)
        return ((rumble * 1.1 + tick) * env).astype(np.float32)

    if name == "chalk_strike":
        t = _t(0.38)
        noise = rng.normal(0.0, 0.5, t.size).astype(np.float32)
        scrape = _bandpass(noise, 1600, 5200) * np.exp(-t * 8.0)
        tap = np.sin(2 * np.pi * 420 * t) * np.exp(-t * 35.0)
        return (scrape * 0.65 + tap * 0.45).astype(np.float32)

    if name == "stamp_slam":
        t = _t(0.35)
        thud = np.sin(2 * np.pi * (140 * np.exp(-t * 18) + 45) * t) * np.exp(-t * 14)
        slap = _bandpass(rng.normal(0, 0.6, t.size).astype(np.float32), 400, 2200) * np.exp(-t * 28)
        return (thud * 0.8 + slap * 0.5).astype(np.float32)

    if name == "electrical_zap":
        t = _t(0.55)
        noise = rng.normal(0, 0.7, t.size).astype(np.float32)
        buzz = np.sign(np.sin(2 * np.pi * (180 + 80 * np.sin(2 * np.pi * 24 * t)) * t)) * 0.3
        crack = _highpass(noise, 1800) * np.exp(-t * 12.0)
        return ((buzz * np.exp(-t * 7.0) + crack) * 0.65).astype(np.float32)

    if name in ("clock_ticks", "countdown_ticks"):
        t = _t(3.2)
        sig = np.zeros_like(t)
        step = 0.6 if name == "clock_ticks" else 0.75
        for i, tt in enumerate(np.arange(0.0, 3.0, step)):
            idx = int(tt * SAMPLE_RATE)
            d = int(0.045 * SAMPLE_RATE)
            if idx + d < sig.size:
                lt = _t(0.045)
                f = 1380.0 if i % 2 == 0 else 1020.0
                if name == "countdown_ticks":
                    f = 900.0 + i * 160.0
                sig[idx:idx + d] += np.sin(2 * np.pi * f * lt) * np.exp(-lt * 95.0) * 0.7
        return sig

    if name == "phone_buzz":
        t = _t(0.85)
        mod = ((t % 0.35) < 0.22).astype(np.float32)
        vib = np.sin(2 * np.pi * 145 * t) + 0.4 * np.sin(2 * np.pi * 290 * t)
        return (vib * mod * 0.32).astype(np.float32)

    if name == "file_thud":
        t = _t(0.4)
        thud = np.sin(2 * np.pi * (110 * np.exp(-t * 16) + 38) * t) * np.exp(-t * 16)
        paper = _bandpass(rng.normal(0, 0.4, t.size).astype(np.float32), 700, 3600) * np.exp(-t * 22)
        return (thud * 0.78 + paper * 0.38).astype(np.float32)

    if name == "paper_flip":
        t = _t(0.32)
        noise = rng.normal(0, 0.5, t.size).astype(np.float32)
        env = np.sin(np.pi * t / 0.32) ** 1.4
        return (_bandpass(noise, 900, 4800) * env * 0.55).astype(np.float32)

    if name == "teacup_clink":
        t = _t(0.65)
        sig = (
            np.sin(2 * np.pi * 2420 * t)
            + 0.6 * np.sin(2 * np.pi * 3810 * t)
            + 0.25 * np.sin(2 * np.pi * 5120 * t)
        ) * np.exp(-t * 9.5)
        return (sig * 0.35).astype(np.float32)

    if name in ("usb_click", "hdmi_click", "key_clink"):
        t = _t(0.28)
        f1 = 2900.0 if name == "key_clink" else 1850.0
        f2 = 4600.0 if name == "key_clink" else 3100.0
        s1 = (np.sin(2 * np.pi * f1 * t) + 0.5 * np.sin(2 * np.pi * f2 * t)) * np.exp(-t * 28.0)
        d = int(0.06 * SAMPLE_RATE)
        s2 = np.zeros_like(t)
        s2[d:] = s1[:-d] * 0.55
        return ((s1 + s2) * 0.45).astype(np.float32)

    if name == "mic_chirp":
        t = _t(0.45)
        f = np.linspace(1400.0, 2900.0, t.size)
        return (np.sin(2 * np.pi * np.cumsum(f) / SAMPLE_RATE) * np.exp(-t * 7.5) * 0.38).astype(np.float32)

    if name == "car_lock":
        t = _t(0.25)
        sig = np.sin(2 * np.pi * 92 * t) * np.exp(-t * 28) + _bandpass(
            rng.normal(0, 0.5, t.size).astype(np.float32), 600, 2400
        ) * np.exp(-t * 40)
        return (sig * 0.55).astype(np.float32)

    if name == "crowd_gasp":
        t = _t(0.75)
        noise = rng.normal(0, 0.6, t.size).astype(np.float32)
        env = np.minimum(t / 0.08, 1.0) * np.exp(-t * 3.8)
        return (_bandpass(noise, 450, 2200) * env * 0.55).astype(np.float32)

    if name == "match_strike":
        t = _t(0.7)
        noise = rng.normal(0, 0.6, t.size).astype(np.float32)
        strike = _highpass(noise, 1400) * np.exp(-t * 14)
        flare = _bandpass(noise, 300, 1800) * np.exp(-((t - 0.28) ** 2) / 0.018) * 0.9
        return ((strike * 0.7 + flare) * 0.65).astype(np.float32)

    if name == "door_creak":
        t = _t(1.25)
        carrier = 140.0 + 45.0 * np.sin(2 * np.pi * 3.1 * t) - 25.0 * t
        saw = np.mod(np.cumsum(carrier) / SAMPLE_RATE, 1.0) * 2.0 - 1.0
        creak = _bandpass(saw.astype(np.float32), 260, 1400)
        env = np.sin(np.pi * t / 1.25) ** 0.8 * (0.65 + 0.35 * np.sin(2 * np.pi * 17 * t))
        return (creak * env * 0.42).astype(np.float32)

    if name in ("door_slam", "wardrobe_bang"):
        t = _t(0.6)
        thud = np.sin(2 * np.pi * (120 * np.exp(-t * 14) + 34) * t) * np.exp(-t * 9.5)
        wood = _bandpass(rng.normal(0, 0.65, t.size).astype(np.float32), 180, 1100) * np.exp(-t * 16)
        return ((thud * 0.9 + wood * 0.55) * 0.85).astype(np.float32)

    if name == "hollow_knock":
        t = _t(1.1)
        sig = np.zeros_like(t)
        for kt in (0.0, 0.36, 0.72):
            idx = int(kt * SAMPLE_RATE)
            d = int(0.14 * SAMPLE_RATE)
            if idx + d < sig.size:
                lt = _t(0.14)
                k = np.sin(2 * np.pi * 185 * lt) * np.exp(-lt * 34) + 0.35 * np.sin(2 * np.pi * 410 * lt) * np.exp(-lt * 52)
                sig[idx:idx + d] += k * 0.75
        return sig

    if name in ("glass_shatter", "bangle_clink"):
        t = _t(0.95 if name == "glass_shatter" else 0.7)
        sig = np.zeros_like(t)
        n_shards = 10 if name == "glass_shatter" else 3
        for _ in range(n_shards):
            offset = int(rng.uniform(0.0, 0.22 if name == "glass_shatter" else 0.08) * SAMPLE_RATE)
            f = rng.uniform(1900, 5600)
            lt = _t(max(0.05, (t.size - offset) / SAMPLE_RATE))
            shard = np.sin(2 * np.pi * f * lt) * np.exp(-lt * rng.uniform(7.0, 16.0)) * rng.uniform(0.12, 0.30)
            sig[offset:offset + lt.size] += shard[: t.size - offset]
        if name == "glass_shatter":
            sig += _highpass(rng.normal(0, 0.3, t.size).astype(np.float32), 2800) * np.exp(-t * 10) * 0.45
        return np.clip(sig, -0.95, 0.95).astype(np.float32)

    if name == "bone_crack":
        t = _t(0.35)
        n = rng.normal(0, 0.85, t.size).astype(np.float32)
        snap = _bandpass(n, 700, 4200) * (np.exp(-t * 50) + 0.7 * np.exp(-((t - 0.045) ** 2) / 0.00025))
        return (snap * 0.85).astype(np.float32)

    if name == "sindoor_sizzle":
        t = _t(1.3)
        n = rng.normal(0, 0.6, t.size).astype(np.float32)
        sizzle = _highpass(n, 2400) * np.sin(np.pi * t / 1.3) ** 0.7 * 0.52
        whoosh = _bandpass(n, 220, 900) * np.exp(-((t - 0.35) ** 2) / 0.09) * 0.65
        return (sizzle + whoosh).astype(np.float32)

    if name == "bulb_pop":
        t = _t(0.32)
        pop = np.sin(2 * np.pi * 620 * np.exp(-t * 32) * t) * np.exp(-t * 38)
        zap = _highpass(rng.normal(0, 0.5, t.size).astype(np.float32), 2000) * np.exp(-t * 25)
        return (pop * 0.65 + zap * 0.45).astype(np.float32)

    if name == "fabric_tear":
        t = _t(0.55)
        n = rng.normal(0, 0.65, t.size).astype(np.float32)
        rip = _bandpass(n, 1100, 5200) * (0.45 + 0.55 * np.abs(np.sin(2 * np.pi * 28 * t)))
        return (rip * np.exp(-t * 4.5) * 0.6).astype(np.float32)

    if name == "heartbeat":
        t = _t(1.8)
        sig = np.zeros_like(t)
        for bt in (0.0, 0.52, 0.96, 1.32):
            for off, amp, freq in ((0.0, 0.8, 56.0), (0.14, 0.45, 48.0)):
                idx = int((bt + off) * SAMPLE_RATE)
                d = int(0.14 * SAMPLE_RATE)
                if idx + d < sig.size:
                    lt = _t(0.14)
                    sig[idx:idx + d] += amp * np.sin(2 * np.pi * freq * lt) * np.exp(-lt * 24)
        return sig

    if name == "ghungroo":
        t = _t(1.0)
        sig = np.zeros_like(t)
        for bt in (0.0, 0.14, 0.30, 0.52):
            idx = int(bt * SAMPLE_RATE)
            d = int(0.32 * SAMPLE_RATE)
            if idx + d < sig.size:
                lt = _t(0.32)
                bell = (
                    np.sin(2 * np.pi * 3120 * lt)
                    + 0.55 * np.sin(2 * np.pi * 4680 * lt)
                    + 0.3 * np.sin(2 * np.pi * 6240 * lt)
                ) * np.exp(-lt * 11.0)
                sig[idx:idx + d] += bell * 0.25
        return sig

    if name == "bell_chime":
        t = _t(1.4)
        sig = (
            np.sin(2 * np.pi * 1046.5 * t)
            + 0.5 * np.sin(2 * np.pi * 1568.0 * t)
            + 0.28 * np.sin(2 * np.pi * 2093.0 * t)
        ) * np.exp(-t * 3.0)
        return (sig * 0.35).astype(np.float32)

    if name == "warm_chord":
        t = _t(2.0)
        env = np.minimum(t / 0.12, 1.0) * np.exp(-t * 1.4)
        sig = sum(np.sin(2 * np.pi * f * t) for f in (261.6, 329.6, 392.0, 523.2)) / 4.0
        return (sig * env * 0.42).astype(np.float32)

    if name == "whoosh":
        t = _t(0.6)
        n = rng.normal(0, 0.55, t.size).astype(np.float32)
        env = np.sin(np.pi * t / 0.6) ** 1.6
        return (_bandpass(n, 280, 1900) * env * 0.5).astype(np.float32)

    if name == "shankh":
        t = _t(2.6)
        f = 220.0 * (1.0 + 0.04 * np.minimum(t / 0.35, 1.0) + 0.008 * np.sin(2 * np.pi * 5.2 * t))
        phase = 2 * np.pi * np.cumsum(f) / SAMPLE_RATE
        sig = (
            0.55 * np.sin(phase)
            + 0.32 * np.sin(2 * phase)
            + 0.16 * np.sin(3 * phase)
            + 0.08 * np.sin(4 * phase)
        )
        env = np.minimum(t / 0.25, 1.0) * np.exp(-np.maximum(0, t - 1.6) * 2.2)
        breath = _bandpass(rng.normal(0, 0.12, t.size).astype(np.float32), 600, 1800) * env
        return ((sig * env * 0.55) + breath * 0.35).astype(np.float32)

    if name == "temple_bell":
        t = _t(2.8)
        sig = (
            0.60 * np.sin(2 * np.pi * 528.0 * t)
            + 0.38 * np.sin(2 * np.pi * 1056.0 * t)
            + 0.24 * np.sin(2 * np.pi * 1584.0 * t)
            + 0.14 * np.sin(2 * np.pi * 2112.0 * t)
        ) * np.exp(-t * 1.45)
        return (sig * 0.45).astype(np.float32)

    if name == "war_drum":
        t = _t(0.95)
        freq = 128.0 * np.exp(-t * 8.5) + 46.0
        body = np.sin(2 * np.pi * np.cumsum(freq) / SAMPLE_RATE) * np.exp(-t * 4.5)
        hit = _bandpass(rng.normal(0, 0.5, t.size).astype(np.float32), 200, 900) * np.exp(-t * 28.0)
        return ((body * 0.85 + hit * 0.42)).astype(np.float32)

    if name == "fireworks":
        t = _t(1.4)
        sig = np.zeros_like(t)
        pop = np.sin(2 * np.pi * (160 * np.exp(-t * 12) + 48) * t) * np.exp(-t * 9.0) * 0.6
        crackle = _highpass(rng.normal(0, 0.55, t.size).astype(np.float32), 2200) * np.exp(-t * 3.6) * 0.5
        return (pop + crackle).astype(np.float32)

    # Default subtle ping
    t = _t(0.45)
    return (np.sin(2 * np.pi * 880 * t) * np.exp(-t * 10) * 0.3).astype(np.float32)


def make_bgm(style: str, total_sec: float) -> np.ndarray:
    """Synthesize continuous mood-matched procedural BGM bed."""
    n = max(1, int(round(total_sec * SAMPLE_RATE)))
    t = np.linspace(0.0, total_sec, n, endpoint=False, dtype=np.float32)
    rng = np.random.default_rng(7)

    if style == "horror":
        drone = (
            0.52 * np.sin(2 * np.pi * 52.0 * t + 0.35 * np.sin(2 * np.pi * 0.19 * t))
            + 0.28 * np.sin(2 * np.pi * 78.0 * t)
            + 0.22 * np.sin(2 * np.pi * 55.2 * t)
        )
        wind = _lowpass(rng.normal(0.0, 0.22, n).astype(np.float32), 340.0) * (
            0.4 + 0.6 * np.sin(2 * np.pi * 0.08 * t) ** 2
        )
        bgm = drone * (0.65 + 0.35 * np.sin(2 * np.pi * 0.13 * t)) * 0.45 + wind * 0.38
        for bt in np.arange(0.5, total_sec - 0.5, 1.75):
            idx = int(bt * SAMPLE_RATE)
            d = int(0.18 * SAMPLE_RATE)
            if idx + d < n:
                lt = _t(0.18)
                bgm[idx:idx + d] += 0.48 * np.sin(2 * np.pi * 50.0 * lt) * np.exp(-lt * 20)
        return _lowpass(bgm, 2400.0)

    if style == "ai_explainer":
        # Cosmic documentary tanpura + crisp subtle pulse
        drone = (
            0.40 * np.sin(2 * np.pi * 110.0 * t)
            + 0.26 * np.sin(2 * np.pi * 165.0 * t)
            + 0.18 * np.sin(2 * np.pi * 220.0 * t + 0.25 * np.sin(2 * np.pi * 0.25 * t))
        )
        bgm = drone * (0.6 + 0.2 * np.sin(2 * np.pi * 0.16 * t)) * 0.35
        for i, pt in enumerate(np.arange(0.0, total_sec - 0.1, 0.5)):
            idx = int(pt * SAMPLE_RATE)
            d = int(0.07 * SAMPLE_RATE)
            if idx + d < n:
                lt = _t(0.07)
                f = 440.0 if i % 4 == 0 else 330.0
                bgm[idx:idx + d] += 0.11 * np.sin(2 * np.pi * f * lt) * np.exp(-lt * 32)
        return _lowpass(bgm, 2800.0)

    if style == "animated":
        chords = [
            [220.0, 261.6, 329.6],
            [174.6, 220.0, 261.6],
            [196.0, 246.9, 293.7],
            [164.8, 196.0, 246.9],
        ]
        bgm = np.zeros(n, dtype=np.float32)
        cl = 3.0
        for ci, st in enumerate(np.arange(0.0, total_sec, cl)):
            idx = int(st * SAMPLE_RATE)
            dur = min(int(cl * SAMPLE_RATE), n - idx)
            if dur <= 0:
                break
            lt = np.linspace(0.0, dur / SAMPLE_RATE, dur, endpoint=False)
            env = np.minimum(lt / 0.24, 1.0) * np.exp(-lt * 0.55)
            pad = sum(np.sin(2 * np.pi * f * lt) for f in chords[ci % len(chords)]) / 3.0
            bgm[idx:idx + dur] += (pad * env * 0.28).astype(np.float32)
        return _lowpass(bgm, 2100.0)

    # family (suspense / warm tanpura + clock ticks)
    drone = (
        0.44 * np.sin(2 * np.pi * 110.0 * t)
        + 0.26 * np.sin(2 * np.pi * 165.0 * t)
        + 0.18 * np.sin(2 * np.pi * 116.5 * t)
    )
    bgm = drone * (0.55 + 0.25 * np.sin(2 * np.pi * 0.18 * t)) * 0.34
    for i, tt in enumerate(np.arange(0.5, total_sec - 0.2, 1.0)):
        idx = int(tt * SAMPLE_RATE)
        d = int(0.038 * SAMPLE_RATE)
        if idx + d < n:
            lt = _t(0.038)
            f = 1280.0 if i % 2 == 0 else 960.0
            bgm[idx:idx + d] += 0.20 * np.sin(2 * np.pi * f * lt) * np.exp(-lt * 110)
    return _lowpass(bgm, 2600.0)


def apply_reverb(sig: np.ndarray, amount: float) -> np.ndarray:
    if amount <= 0.0 or sig.size == 0:
        return sig
    out = sig.copy()
    for d_ms, decay in ((38, 0.42), (79, 0.28), (134, 0.18), (211, 0.11)):
        shift = int(SAMPLE_RATE * d_ms / 1000.0)
        if shift < sig.size:
            out[shift:] += sig[:-shift] * decay * amount
    return out
