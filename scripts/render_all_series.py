#!/usr/bin/env python3
"""
Batch-render all 14 approved multi-niche series reels from src/data/series/manifest.json
into separate niche/series folders under out/daily/<niche>/<series>/part_XX.mp4.

Automatically passes --gl=angle for HorrorSeriesReel (Three.js 3D puppets).
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
MANIFEST_PATH = ROOT_DIR / "src" / "data" / "series" / "manifest.json"


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--only", default="", help="Render only this slug")
    parser.add_argument("--niche", default="", help="Render only one niche")
    parser.add_argument("--skip-existing", action="store_true")
    args = parser.parse_args()

    if not MANIFEST_PATH.exists():
        sys.exit(f"ERROR: Missing manifest at {MANIFEST_PATH}. Run build_all_series.py first.")

    items = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    for idx, m in enumerate(items, start=1):
        if args.only and m["slug"] != args.only:
            continue
        if args.niche and m["niche"] != args.niche:
            continue

        out_path = ROOT_DIR / m["outputMp4"]
        if args.skip_existing and out_path.exists() and out_path.stat().st_size > 100_000:
            print(f"[{idx}/{len(items)}] SKIP existing {m['outputMp4']}")
            continue

        out_path.parent.mkdir(parents=True, exist_ok=True)
        comp_id = "HorrorSeriesReel" if m["niche"] == "horror" else "SeriesReel"
        props_path = ROOT_DIR / m["dataFile"]
        cmd = [
            "npx",
            "remotion",
            "render",
            "src/index.ts",
            comp_id,
            m["outputMp4"],
            f"--props={props_path}",
            "--concurrency=2",
        ]
        if comp_id == "HorrorSeriesReel":
            cmd.append("--gl=angle")

        print(f"\n[{idx}/{len(items)}] Rendering {m['slug']} ({comp_id}) -> {m['outputMp4']}", flush=True)
        subprocess.run(cmd, cwd=ROOT_DIR, check=True)
        size_mb = out_path.stat().st_size / (1024 * 1024)
        print(f"  DONE: {m['outputMp4']} ({size_mb:.2f} MB)", flush=True)

    print("\nAll requested series videos rendered successfully!")


if __name__ == "__main__":
    main()
