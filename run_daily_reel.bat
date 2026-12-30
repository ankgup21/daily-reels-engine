@echo off
setlocal enabledelayedexpansion

cd /d "%~dp0"

echo [1/3] Pulling latest changes...
git pull
if errorlevel 1 (
    echo ERROR: git pull failed.
    exit /b 1
)

echo [2/3] Generating voiceover audio with Gemini TTS...
python scripts/generate_audio.py
if errorlevel 1 (
    echo ERROR: Audio generation failed.
    exit /b 1
)

echo [3/3] Rendering Reel with Remotion...
npx remotion render src/index.ts ReelComposition out/final_reel.mp4
if errorlevel 1 (
    echo ERROR: Remotion render failed.
    exit /b 1
)

echo Done! Output saved to out\final_reel.mp4
endlocal
