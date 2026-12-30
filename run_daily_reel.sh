#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

echo "[1/3] Pulling latest changes..."
git pull

echo "[2/3] Generating voiceover audio with Gemini TTS..."
if command -v python3 >/dev/null 2>&1; then
  PYTHON_BIN="python3"
else
  PYTHON_BIN="python"
fi
"$PYTHON_BIN" scripts/generate_audio.py

echo "[3/3] Rendering Reel with Remotion..."
npx remotion render src/index.ts ReelComposition out/final_reel.mp4

echo "Done! Output saved to out/final_reel.mp4"
