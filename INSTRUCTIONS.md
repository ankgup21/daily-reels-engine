# Daily Reels Engine — Project Instructions & Rules

Follow these rules strictly for all future reels, compositions, scripts, and automations in this repository.

## Approved Character Style Matrix (Mandatory)
- **`family/` & `ai_explainer/`:** Use the clean expressive 2D pure-code animated cast from **`out/characters/sheet_a_family_animated.png`** (`src/components/nicheCharacters/FamilyCharacters.tsx` & `AnimatedCharacters.tsx`).
- **`animated/`:** Use **`AnimatedCharacters.tsx`** (`sheet_a_family_animated.png` bottom row: Nakul, Kavya, Tanya, Boss).
- **`horror/`:** Mix **`out/characters/horror_cast_v2.png`** (`HorrorCharacters.tsx` — painterly 2D clay-puppet SVG) and **`out/characters/horror_3d_procedural.png`** (`src/components/three/HorrorPuppet3D.tsx` — Three.js vertex-sculpted 3D clay puppets + PBR Canvas textures + volumetric fog/lighting) **according to scene need** (e.g., 3D close-ups for hooks/reveals/scares, 2D painterly SVG for wide atmospheric beats like digital clock, sindoor line, bangles, rooftop silhouette).
- **Approved character sheets only in `out/characters/`:** `sheet_a_family_animated.png`, `horror_cast_v2.png`, `horror_3d_procedural.png`.
- **One Niche / One Series At A Time (MANDATORY):** Never batch-render all niches together in one rushed pass. Build, polish, review, and pass **one niche/series at a time** to cinematic reference-level quality before starting the next!
- **Rich Multi-Scene Visual Storytelling (No Basic Templates):**
  - Every video MUST have **6+ distinct illustrated scenes/camera shots** matching every beat and prop in the script (full architectural rooms, windows, lighting shafts, furniture, macro prop close-ups, shadows, atmospheric particles, flashbacks, dynamic camera pans/zooms/shakes) — **NEVER flat dark gradients with floating icons!**
  - Short, punchy highlighted captions (5–7 words at a time, crisp contrast, never blocking the main character/prop artwork).
- **Scene-First Pre-Render Gate (MANDATORY — NO Full MP4 Render Until `> 8.0 / 10`!):**
  - **BEFORE** running `remotion render` for ANY full MP4, render **1 PNG still (`npx remotion still`) for EVERY SINGLE scene/shot** and inspect **every scene visually** via `read_file` + `video-reviewer`.
  - **DO NOT render the full MP4 video until every scene scores ABOVE `8.0 / 10`** (zero overlapping labels, zero flat empty voids, rich illustrated/3D environments, exact script props, continuous camera motion, approved character style).
- **Video Reviewer Agent Gate (MANDATORY — `<= 8.0 / 10` = RECREATE):**
  - Scores out of **10.0**: Virality/Hook (25%), Visual Richness & Scene Density (25%), Script Props Fidelity (20%), Animation Craft (15%), Reference Parity & Impact (15%).
  - **If score `<= 8.0 / 10` → DO NOT render final MP4**; upgrade the weak scenes/visuals, regenerate stills, and re-review until **`> 8.0 / 10`**!
- **Mandatory Topic-Specific Characters + Writing-Pen Explainer Animation:**
  - **Every single reel/topic MUST use custom topic-authentic characters** created in the approved style (`sheet_a_family_animated.png` 2D animated vector for `ai_explainer`, `family`, `animated`; hybrid `horror_cast_v2` + `horror_3d_procedural` for `horror`). **NEVER recycle the same generic characters across unrelated topics!** (e.g., `zero_ka_aavishkar` → `AryabhataChar`/`BrahmaguptaChar`; `pokhran_1998` → `KalamArmyChar`/`ScientistOfficerChar`; `moral_papa_phone` → `PapaChar`/`BetaChar`; `puzzle_heere_ka_haar` → `MamiChar`/`ChachaChar`/`ChhotaBhaiChar`; `logic_500_test` → `DadiCleverChar`/`DidiChar`/`ChhotiChar`).
  - **Explainer Visual Variety Rule (`ai_explainer/`):** Do NOT lock every explainer to writing-pen animation! Use **writing-pen / whiteboard stroke-drawing** (`src/components/series/WritingPenSVG.tsx`) **when it fits best** (math, formulas, proofs, derivations), and rotate fresh visual styles by topic (tactical blueprint/radar, animated map routes, kinetic infographic cards, newspaper/archive headlines, split-screen comparisons, timeline parallax).

## Niche Content Blueprint (Daily Multi-Format)
1. **AI / Explainer Niche (`scripts_txt/ai_explainer/`):** Visual explainer videos covering **History, Innovation, Scientists, and Major Indian Events** (clean timeline cards, data callouts, animated diagrams, strong first-3s hook, crisp Indian English/Hindi narration + SFX).
2. **Family Niche (`scripts_txt/family/`):** Rotate across ALL 5 story types — NOT only Saas-Bahu:
   - **Suspense / Mystery** (e.g. `dadaji_ki_band_almari`)
   - **Moral Stories** (heartwarming family values & realizations)
   - **Puzzle / Riddle Stories** (interactive mystery viewer tries to solve before reveal!)
   - **Logic / Twist Stories** (clever observation & deduction beats)
   - **Interesting / Emotional Stories** (unexpected everyday family moments)
3. **Animated Drama Niche (`scripts_txt/animated/`):** Episodic bold-styled 2D/3D drama series (`PART X / Y`) with multi-location props & twist cliffhangers.
4. **Folk Horror Niche (`scripts_txt/horror/`):** High-tension stop-motion clay-puppet 3D procedural horror (`HorrorPuppet3D` + volumetric fog + chiaroscuro lighting + layered SFX).
5. **Mythology Niche (`scripts_txt/mythology/`):** Epic Indian mythology storytelling (Mahabharata, Ramayana, Puranas, lesser-known boons, curses, dharma twists) with golden temple/celestial lighting, bespoke topic-specific 2D animated character rigs, deep cinematic voiceover (`Charon` on Gemini / `hi-IN-MadhurNeural -8Hz` on Edge), shankh/temple-bell/tanpura procedural SFX.
6. **Lyrics Niche (`lyrics_inbox/`):** Only build/render **after** the user adds BOTH `song.mp3` and `lyrics.txt` into a song folder (with song name & chosen visual style: `sky_market`, `voxel_rap`, or `noir_voxel`).

## Fixed Weekly Publishing Schedule
| Day | Primary Niche | Format / Sub-Category |
| :--- | :--- | :--- |
| **Monday** | `ai_explainer/` | History / Scientist / India Innovation (rotate fresh visual style) |
| **Tuesday** | `family/` | Moral / Emotional / Interesting Family Story |
| **Wednesday** | `mythology/` | Epic Mahabharata / Ramayana / Purana Hidden Twist |
| **Thursday** | `animated/` | Corporate / Mystery Drama Series (`PART X / Y`) |
| **Friday** | `family/` | Puzzle / Riddle / Logic Twist (interactive comment bait) |
| **Saturday** | `horror/` | Folk / Psychological Horror Series (`HorrorPuppet3D` hybrid) |
| **Sunday** | `lyrics_inbox/` + Recap | Lyric Reel (when `song.mp3` + `lyrics.txt` dropped) OR Bonus `ai_explainer` / `mythology` |

## Approval & Production Workflow (Mandatory)
1. **Characters First:** Always finalize and visually approve high-craft pure-code SVG character sheets (`src/components/nicheCharacters/*.tsx`, `CharacterSheetA`, `CharacterSheetB`) before rendering full series videos.
2. **All Scripts Saved as `.txt` (Story Reviewer Gate + Approval Gate):**
   - Store every story script inside `scripts_txt/<niche>/<series_name>/part_01.txt`, `part_02.txt`, `part_03.txt` (all parts written together per day/series in separate niche folders).
   - **Story Reviewer Agent Gate (Mandatory):** Before presenting any script for final render approval, run the `story-reviewer` agent to score it out of **10** (Hook, Pacing, Twist/Payoff, SFX/Ambience, Spoken Hindi/Devanagari, Cliffhanger/CTA). **If score <= 9.0 (especially <= 8.0), rewrite and re-review until it scores ABOVE 9.0 / 10.**
   - Get **explicit user approval** on the `.txt` scripts **before** generating audio and rendering story videos.
   - Include stronger hooks (`[HOOK]`), silence drops (`[SILENCE DROP]`), layered SFX (`[SFX: ...]`), ambience (`[AMB: ...]`), cliffhangers, and both Hinglish + Devanagari Hindi voiceover text.
3. **Lyrics Folder Gate:** Only render a lyric video **after** the user places BOTH the song `.mp3` and `lyrics.txt` into its folder (`scripts_txt/lyrics/<song_folder>/` or `public/lyrics_inbox/<song_folder>/`), and always include the exact **song name + lyrics `.txt`**.
4. **Richer Sound Design:** Layer procedural SFX (key clink, door creak/slam, clock stop, glass shatter, teacup clink, chess thud, bass drop, heartbeat spike, riser, crowd gasp) + ambience + mood-matched BGM under `edge-tts` voiceover.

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
| `StoryReel` | `src/data/storyReelData.json` | `out/saas_bahu_reel.mp4` | `npm run render:story` |

> Tip: For `RobloxLyricVideo`, keep all visuals pure SVG/CSS (studded 3D perspective baseplate, gapless isometric voxel cubes, blocky clouds, bouncing avatar, chunky outlined kinetic lyrics, green XP progress bar). Never overlap cubes or clouds with the HUD or lyric card.

## Audio / Voiceover Rules
**Always use free `edge-tts` by default** (no API key required). Both `scripts/generate_audio.py` and `scripts/build_story_audio.py` default to `--provider edge`.
1. **Edge TTS (Free default, no API key needed — default voice: `en-IN-NeerjaExpressiveNeural`):**
   ```bash
   python3 scripts/generate_audio.py --provider edge --voice en-IN-NeerjaExpressiveNeural
   python3 scripts/build_story_audio.py --provider edge --edge-voice en-IN-NeerjaExpressiveNeural
   ```
   Sample comparisons are saved in `voice_samples/` (`04_edge_neerja_expressive.wav` selected as default).
2. **Gemini API TTS (`gemini-3.8-flash-tts`, `v1beta` — approved per-niche voices):**
   ```bash
   python3 scripts/generate_audio.py --provider gemini
   ```
   *(Note: Free tier enforces ~5 RPM; space batch calls by ~15s. Legacy `gemini-2.5-flash-preview-tts` is deprecated.)*
   - **`family/`** → **`Kore`** (Studio Female — approved; `hi-in-podcaster-6` removed)
   - **`ai_explainer/`** → **`hi-in-training-7`** (Native `hi-IN` Male — approved; `Algieba` removed)
   - **`animated/`** → **`en-us-riko`** (Riko — primary, approved for animated drama; `Charon` kept as approved backup)
   - **`horror/`** → **`Algenib`** (Gravelly Low Male — approved; **do NOT use Riko for horror**)
   - **`mythology/`** → **`Charon`** (Deep cinematic trailer-style male — recommended by `voice-reviewer` for epic/mythology; `hi-in-training-7` alt for crisp Hindi)
3. **Voice Reviewer Agent Gate (Mandatory):**
   - After EVERY voiceover WAV is generated, run the **`voice-reviewer`** subagent to listen directly to the audio and score it out of **10.0** (Hindi Pronunciation 30%, Niche Mood Fit 30%, Pacing/Pauses 20%, Audio Cleanliness 20%).
   - **If score `< 6.0 / 10` → RECREATE** the audio with tuned `speechMetadata.style` / tags / voice and re-review until it scores `>= 6.0 / 10`.
- **Always save a `.txt` script for every story** inside `scripts_txt/<story_slug>.txt` (title, duration, Hinglish + Devanagari voiceover with exact timestamps, on-screen captions, and SFX cues).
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
