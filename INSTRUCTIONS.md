# Daily Reels Engine — Project Instructions & Rules

Follow these rules strictly for all future reels, compositions, scripts, and automations in this repository.

## Core Creative Constraints (Mandatory)
- **ONLY video generated with pure code** — Every single frame must be rendered programmatically using Remotion + React + TypeScript + CSS + inline SVG.
- **NO images** — Do not download, fetch, generate, or embed any image files (`.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, etc.).
- **NO external videos** — Do not download, fetch, generate, or embed any stock/AI video clips (`.mp4`, `.mov`, `.webm`, etc.).
- **NO copyrighted music downloads** — Never scrape or download commercial/trending songs as MP3s. For lyric reels:
  - Default to `"audioFile": ""` (silent render) so trending audio can be added legally inside Instagram's built-in Audio Picker.
  - Or use only your own original, licensed, or royalty-free `.mp3`/`.wav` placed locally inside `public/`.
- **100% Pure Code Visuals** — Build every visual (gradients, kinetic typography, SVG isometric voxel cubes, CSS 3D perspective grids, progress bars, waveforms, blocky avatars, clouds) directly inside Remotion React components.

## Video Specs & Mobile Safe Zones
- **Format:** `1080x1920` (9:16 vertical), `30 fps`, H.264 (`yuv420p`) MP4.
- **Instagram Reels Safe Zones:**
  - Top: `>= 180px`
  - Bottom: `>= 240px`
  - Left / Right: `>= 80px`

## Available Compositions
| Composition ID | Data File | Output Path | NPM Command |
| :--- | :--- | :--- | :--- |
| `ReelComposition` | `src/data/reelData.json` | `out/final_reel.mp4` | `npm run render` |
| `LyricVideo` | `src/data/lyricData.json` | `out/lyric_video.mp4` | `npm run render:lyric` |
| `RobloxLyricVideo` | `src/data/robloxLyricData.json` | `out/roblox_lyric_video.mp4` | `npm run render:roblox` |

> Tip: For `RobloxLyricVideo`, keep all visuals pure SVG/CSS (studded 3D perspective baseplate, gapless isometric voxel cubes, blocky clouds, bouncing avatar, chunky outlined kinetic lyrics, green XP progress bar). Never overlap cubes or clouds with the HUD or lyric card.

## Audio / Voiceover Rules
`scripts/generate_audio.py` supports two TTS backends:
1. **Edge TTS (Free, no API key needed — Hindi/Hinglish default: `hi-IN-MadhurNeural`):**
   ```bash
   python3 scripts/generate_audio.py --provider edge --voice hi-IN-MadhurNeural
   ```
2. **Gemini API TTS (`gemini-2.5-flash-preview-tts`):**
   ```bash
   python3 scripts/generate_audio.py --provider gemini
   ```
- Auto mode (`--provider auto`, default) uses `GEMINI_API_KEY` if configured, otherwise falls back to free `edge-tts` (`hi-IN-MadhurNeural`).
- Never commit `.env`, API keys, GitHub tokens, or `public/voiceover.wav`.

## Output Storage & Automation
- **Local renders** are saved inside `out/` (gitignored):
  - `out/final_reel.mp4`
  - `out/lyric_video.mp4`
  - `out/roblox_lyric_video.mp4`
- **Local one-command runner:**
  - Mac/Linux: `./run_daily_reel.sh`
  - Windows: `run_daily_reel.bat`
- **Cloud automation (GitHub Actions):**
  - Workflow: `.github/workflows/daily_reel.yml`
  - Runs daily at `09:00 AM IST` (`03:30 UTC`) and on manual `workflow_dispatch`.
  - Rendered MP4s are uploaded as **GitHub Actions Artifacts** (downloadable from the Actions tab for 14 days).

## Security Rules
- Never paste or hardcode `GEMINI_API_KEY` or GitHub Personal Access Tokens in source files, git commits, or remote URLs.
- Keep secrets only inside local `.env` (gitignored) or GitHub Repository Secrets (`Settings → Secrets and variables → Actions`).
