#!/usr/bin/env python3
"""
Daily Multi-Niche Pure-Code Reels Automation Runner.

Generates reference-matched voiceovers (free edge-tts) + procedural BGM/SFX
for all voiced niches and renders every niche folder into out/daily/<niche>/:
  - lyrics/   : SkyMarketLyric, VoxelRapLyric, NoirVoxelLyric (silent for IG Audio Picker)
  - family/   : FamilyMysteryReel (female Hindi storyteller, hi-IN-SwaraNeural)
  - animated/ : AnimatedDramaReel (deep calm male narrator, hi-IN-MadhurNeural -12Hz)
  - horror/   : HorrorReel (eerie slow male narrator, hi-IN-MadhurNeural -10% -4Hz)

Usage:
    python3 scripts/run_daily_all.py --niche all
    python3 scripts/run_daily_all.py --niche lyrics
    python3 scripts/run_daily_all.py --niche family --audio-only
"""

from __future__ import annotations

import argparse
import subprocess
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent

PIPELINE = {
    "lyrics": {
        "audio_niche": None,
        "renders": [
            ("SkyMarketLyric", "out/daily/lyrics/sky_market_lyric.mp4"),
            ("VoxelRapLyric", "out/daily/lyrics/voxel_rap_lyric.mp4"),
            ("NoirVoxelLyric", "out/daily/lyrics/noir_voxel_lyric.mp4"),
        ],
    },
    "family": {
        "audio_niche": "family",
        "renders": [
            ("FamilyMysteryReel", "out/daily/family/family_mystery.mp4"),
        ],
    },
    "animated": {
        "audio_niche": "animated",
        "renders": [
            ("AnimatedDramaReel", "out/daily/animated/animated_drama.mp4"),
        ],
    },
    "horror": {
        "audio_niche": "horror",
        "renders": [
            ("HorrorReel", "out/daily/horror/horror_reel.mp4"),
        ],
    },
}


def run_step(cmd: list[str]) -> None:
    print(f"> {' '.join(cmd)}")
    subprocess.run(cmd, cwd=ROOT_DIR, check=True)


def main() -> None:
    parser = argparse.ArgumentParser(description="Run daily multi-niche pure-code reels pipeline.")
    parser.add_argument(
        "--niche",
        choices=["all", "lyrics", "family", "animated", "horror"],
        default="all",
    )
    parser.add_argument("--audio-only", action="store_true", help="Only synthesize audio + BGM.")
    parser.add_argument("--skip-audio", action="store_true", help="Skip audio generation step.")
    args = parser.parse_args()

    niches = list(PIPELINE.keys()) if args.niche == "all" else [args.niche]

    for niche in niches:
        cfg = PIPELINE[niche]
        print(f"\n=== Processing niche: {niche} ===")

        if cfg["audio_niche"] and not args.skip_audio:
            run_step([sys.executable, "scripts/generate_niche_audio.py", "--niche", cfg["audio_niche"]])

        if not args.audio_only:
            for comp_id, out_rel in cfg["renders"]:
                out_path = ROOT_DIR / out_rel
                out_path.parent.mkdir(parents=True, exist_ok=True)
                run_step(["npx", "remotion", "render", "src/index.ts", comp_id, out_rel])

    print("\nAll requested niche reels completed!")


if __name__ == "__main__":
    main()
