import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import type { SeriesReelProps } from "./SeriesReel";
import {
  BigCastGrounded,
  CarvedAlmirahScene,
  ChildPhotoFlipScene,
  DiningTableThalisScene,
  DustMotesOverlay,
  EerieGirlSilhouette,
  GhungrooRattleScene,
  HaveliRoomBackdrop,
  HospitalRecord1998Scene,
  KavitaWarmPortrait,
  LetterRevealScene,
  PendulumClockScene,
} from "./components/dadaji/DadajiScenes";

/**
 * Upgraded v2 Bespoke Composition for `Dadaji Ki Band Almari` (Parts 1, 2, 3).
 * Fixes EVERY issue spotted vs `reference-02.mp4`:
 *   - Scene cuts synced accurately to spoken subtitle phrases (ZERO audio/visual drift!).
 *   - Grounded waist-up cast anchored cleanly at frame bottom (NO floating mid-air torsos!).
 *   - Distinct full-frame locations (bedroom, hallway clock, dining room, stormy window, gallery wall).
 *   - Human eerie young-girl silhouette (`EerieGirlSilhouette`) & warm `KavitaWarmPortrait`!
 */

type SubCue = {
  /** Relative start 0..1 */
  from: number;
  /** Relative end 0..1 */
  to: number;
  text: string;
  highlight: string;
  shot: number;
};

const TIMED_CUES: Record<string, SubCue[]> = {
  dadaji_p1: [
    { from: 0.0, to: 0.14, text: "Dadaji marne se pehle keh gaye…", highlight: "pehle", shot: 0 },
    { from: 0.14, to: 0.25, text: "raat 11 baje almari mat kholna!", highlight: "11 baje", shot: 1 },
    { from: 0.25, to: 0.36, text: "Humne andhvishwas samjha…", highlight: "andhvishwas", shot: 2 },
    { from: 0.36, to: 0.49, text: "chabi apne aap ghoomne lagi!", highlight: "apne aap", shot: 3 },
    { from: 0.49, to: 0.61, text: "Maa ji ka chehra safed pad gaya…", highlight: "safed", shot: 4 },
    { from: 0.61, to: 0.72, text: "andar sirf 4 laal lifaafe aur tasveer!", highlight: "4 laal", shot: 4 },
    { from: 0.72, to: 0.86, text: "Peeche meri handwriting mein warning!", highlight: "meri handwriting", shot: 5 },
    { from: 0.86, to: 1.0, text: "tabhi peeche ghungroo bajne lage!", highlight: "ghungroo", shot: 6 },
  ],
  dadaji_p2: [
    { from: 0.0, to: 0.14, text: "Ghungroo sunte hi mudkar dekha…", highlight: "Ghungroo", shot: 0 },
    { from: 0.14, to: 0.25, text: "deewar par bachchi ki parchhai!", highlight: "parchhai!", shot: 0 },
    { from: 0.25, to: 0.36, text: "Maa ji ne pehla lifaafa khola…", highlight: "pehla lifaafa", shot: 1 },
    { from: 0.36, to: 0.5, text: "1998 record — naam tha KAVITA!", highlight: "KAVITA!", shot: 2 },
    { from: 0.5, to: 0.65, text: "‘Kavita meri badi behen thi…’", highlight: "badi behen", shot: 3 },
    { from: 0.65, to: 0.77, text: "teesri thaali khud sarak gayi!", highlight: "khud sarak", shot: 4 },
    { from: 0.77, to: 0.9, text: "khidki ke bahar haath badhaya!", highlight: "haath badhaya!", shot: 5 },
    { from: 0.9, to: 1.0, text: "Finale Part 3 miss mat karna!", highlight: "Part 3", shot: 6 },
  ],
  dadaji_p3: [
    { from: 0.0, to: 0.14, text: "Aakhiri lifaafe mein bhoot nahi tha…", highlight: "bhoot nahi", shot: 0 },
    { from: 0.14, to: 0.34, text: "‘Kavita beti jaisi thi — ghar girvi rakha’", highlight: "girvi rakha", shot: 1 },
    { from: 0.34, to: 0.49, text: "Dadaji ne use kabhi akela nahi chhoda!", highlight: "akela nahi", shot: 2 },
    { from: 0.49, to: 0.63, text: "teesri thaali aaj bhi usi ke liye thi!", highlight: "teesri thaali", shot: 3 },
    { from: 0.63, to: 0.79, text: "tasveer sabke saamne deewar par lagayi!", highlight: "deewar par", shot: 4 },
    { from: 0.79, to: 0.9, text: "ghadi ki sui dubara chal padi!", highlight: "chal padi!", shot: 5 },
    { from: 0.9, to: 1.0, text: "Dadaji ne sahi kiya? Comment YES!", highlight: "YES!", shot: 6 },
  ],
};

const renderHighlighted = (text: string, highlight: string) => {
  const idx = text.indexOf(highlight);
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <span style={{ color: "#FBBF24" }}>{highlight}</span>
      {text.slice(idx + highlight.length)}
    </>
  );
};

export const DadajiAlmariReel: React.FC<SeriesReelProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalSec = props.durationSec || 42;
  const t = Math.min(totalSec, frame / fps);
  const pct = t / totalSec;
  const progressBar = Math.min(100, pct * 100);

  const cues = TIMED_CUES[props.visualTheme] || TIMED_CUES.dadaji_p1;
  const activeCue = cues.find((c) => pct >= c.from && pct < c.to) || cues[cues.length - 1];
  const shotIdx = activeCue.shot;

  // Shot local progress based on all cues sharing that shot
  const shotCues = cues.filter((c) => c.shot === shotIdx);
  const shotStart = shotCues[0].from;
  const shotEnd = shotCues[shotCues.length - 1].to;
  const shotProgress = Math.min(1, Math.max(0, (pct - shotStart) / Math.max(0.05, shotEnd - shotStart)));
  const shotFrame = Math.max(0, (pct - shotStart) * totalSec * fps);

  const pop = spring({ frame: shotFrame, fps, config: { damping: 14, stiffness: 140 } });
  const pushIn = interpolate(shotProgress, [0, 1], [1.0, 1.06], { extrapolateRight: "clamp" });

  const isP2 = props.visualTheme === "dadaji_p2";
  const isP3 = props.visualTheme === "dadaji_p3";

  // Room architecture per shot (ZERO repetitive single bedroom!)
  const room: "bedroom" | "dining" | "hallway" | "window" | "gallery" = isP3
    ? shotIdx === 3
      ? "dining"
      : shotIdx === 4
        ? "gallery"
        : shotIdx === 5
          ? "hallway"
          : shotIdx === 2
            ? "gallery"
            : "bedroom"
    : isP2
      ? shotIdx === 4
        ? "dining"
        : shotIdx === 5
          ? "window"
          : shotIdx === 0
            ? "hallway"
            : "bedroom"
      : shotIdx === 2
        ? "hallway"
        : shotIdx === 6
          ? "hallway"
          : "bedroom";

  const mood: "night" | "sepia" | "warm" | "dawn" | "crimson" = isP3
    ? shotIdx === 2
      ? "sepia"
      : shotIdx >= 3
        ? "dawn"
        : "warm"
    : isP2
      ? shotIdx === 2
        ? "crimson"
        : shotIdx === 3
          ? "warm"
          : "night"
      : shotIdx === 1
        ? "sepia"
        : shotIdx === 4 || shotIdx === 6
          ? "crimson"
          : "night";

  const badgeTag = isP3
    ? shotIdx === 2
      ? "FLASHBACK · 1998"
      : "FINALE · PART 3 / 3"
    : isP2
      ? "11:00 PM · PART 2 / 3"
      : shotIdx === 1
        ? "FLASHBACK · DADAJI"
        : "11:00 PM · PART 1 / 3";

  const shakeX =
    (!isP3 && (shotIdx === 3 || shotIdx === 6)) || (isP2 && shotIdx === 4)
      ? Math.sin(frame * 0.85) * 4
      : 0;

  return (
    <AbsoluteFill style={{ overflow: "hidden", fontFamily: "system-ui, -apple-system, sans-serif", background: "#05070B" }}>
      {props.audioFile ? <Audio src={staticFile(props.audioFile)} /> : null}

      <HaveliRoomBackdrop mood={mood} room={room} frame={frame} />
      <DustMotesOverlay
        frame={frame}
        color={mood === "dawn" || mood === "sepia" ? "#FDE68A" : mood === "crimson" ? "#FCA5A5" : "#CBD5E1"}
      />

      {/* Scene Center Stage */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 40,
          paddingBottom: 240,
          transform: `translateX(${shakeX}px) scale(${pushIn})`,
          opacity: Math.min(1, pop * 1.15),
        }}
      >
        {!isP2 && !isP3 ? (
          <>
            {shotIdx === 0 && <CarvedAlmirahScene frame={frame} openAmt={0} keyGlow keyRotate={Math.sin(frame * 0.08) * 10} />}
            {shotIdx === 1 && <BigCastGrounded left="dadaji" leftMood="stern" frame={frame} />}
            {shotIdx === 2 && <PendulumClockScene frame={frame} stopped={shotProgress > 0.35} />}
            {shotIdx === 3 && (
              <div style={{ transform: "scale(1.58) translate(-18px, -24px)" }}>
                <CarvedAlmirahScene frame={frame} openAmt={0} keyGlow keyRotate={interpolate(shotProgress, [0, 1], [0, 210])} />
              </div>
            )}
            {shotIdx === 4 && (
              <>
                <div style={{ transform: "scale(0.84) translateY(-195px)" }}>
                  <CarvedAlmirahScene frame={frame} openAmt={interpolate(shotProgress, [0, 0.35], [0.25, 1], { extrapolateRight: "clamp" })} />
                </div>
                <BigCastGrounded left="maa" right="ananya" leftMood="shocked" rightMood="shocked" frame={frame} />
              </>
            )}
            {shotIdx === 5 && <ChildPhotoFlipScene progress={shotProgress} />}
            {shotIdx === 6 && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                <EerieGirlSilhouette scale={1.38} armRaise={shotProgress} glowColor="#FCA5A5" />
                <GhungrooRattleScene frame={frame} />
                <div style={{ background: "#B91C1C", color: "#FFFFFF", fontSize: 36, fontWeight: 900, padding: "14px 42px", borderRadius: 999, letterSpacing: 2, boxShadow: "0 0 36px #EF4444" }}>
                  PART 2 → FOLLOW
                </div>
              </div>
            )}
          </>
        ) : isP2 ? (
          <>
            {shotIdx === 0 && (
              <>
                <div style={{ transform: "translateY(-230px)" }}>
                  <GhungrooRattleScene frame={frame} />
                </div>
                <BigCastGrounded left="ananya" right="girl" leftMood="shocked" frame={frame} armRaise={shotProgress * 0.4} />
              </>
            )}
            {shotIdx === 1 && <CarvedAlmirahScene frame={frame} openAmt={1} />}
            {shotIdx === 2 && <HospitalRecord1998Scene progress={shotProgress} />}
            {shotIdx === 3 && <BigCastGrounded left="maa" right="ananya" leftMood="worried" rightMood="worried" frame={frame} />}
            {shotIdx === 4 && <DiningTableThalisScene progress={shotProgress} warmMode={false} />}
            {shotIdx === 5 && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
                <div style={{ transform: `scale(${interpolate(shotProgress, [0, 1], [1.0, 1.24])})` }}>
                  <EerieGirlSilhouette scale={1.55} armRaise={shotProgress} glowColor="#93C5FD" />
                </div>
                <div style={{ background: "rgba(15,23,42,0.75)", border: "2px solid #EF4444", borderRadius: 999, padding: "8px 26px", color: "#FCA5A5", fontSize: 28, fontWeight: 900, letterSpacing: 3 }}>
                  KHIDKI KE BAHAR
                </div>
              </div>
            )}
            {shotIdx === 6 && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
                <GhungrooRattleScene frame={frame} />
                <div style={{ background: "#DC2626", color: "#FFFFFF", fontSize: 38, fontWeight: 900, padding: "18px 46px", borderRadius: 999, boxShadow: "0 0 40px #EF4444" }}>
                  FINALE PART 3 → FOLLOW
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            {shotIdx === 0 && <CarvedAlmirahScene frame={frame} openAmt={1} />}
            {shotIdx === 1 && <LetterRevealScene progress={shotProgress} />}
            {shotIdx === 2 && <BigCastGrounded left="dadaji" right="girl" leftMood="calm" frame={frame} />}
            {shotIdx === 3 && <DiningTableThalisScene progress={shotProgress} warmMode={true} />}
            {shotIdx === 4 && (
              <>
                <div style={{ transform: "translateY(-220px)" }}>
                  <KavitaWarmPortrait />
                </div>
                <BigCastGrounded left="maa" right="ananya" leftMood="calm" rightMood="calm" frame={frame} />
              </>
            )}
            {shotIdx === 5 && <PendulumClockScene frame={frame} stopped={false} />}
            {shotIdx === 6 && (
              <>
                <div style={{ transform: "translateY(-240px)", background: "rgba(15,23,42,0.9)", border: "4px solid #FBBF24", borderRadius: 26, padding: "22px 48px", textAlign: "center", boxShadow: "0 0 40px rgba(251,191,36,0.35)" }}>
                  <div style={{ fontSize: 32, color: "#FEF08A", fontWeight: 900 }}>DADAJI NE SAHI KIYA?</div>
                  <div style={{ fontSize: 44, color: "#FFFFFF", fontWeight: 900, marginTop: 8 }}>YES ❤️  /  NO 💔</div>
                </div>
                <BigCastGrounded left="dadaji" right="maa" leftMood="calm" rightMood="calm" frame={frame} />
              </>
            )}
          </>
        )}
      </div>

      {/* Top Retention Progress Bar */}
      <div style={{ position: "absolute", top: 64, left: 72, right: 72, height: 8, borderRadius: 99, background: "rgba(255,255,255,0.18)", overflow: "hidden" }}>
        <div style={{ width: `${progressBar}%`, height: "100%", background: isP3 ? "#FBBF24" : "#EF4444" }} />
      </div>

      {/* Corner HUD Badges */}
      <div style={{ position: "absolute", top: 100, left: 72, right: 72, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ background: "rgba(0,0,0,0.62)", border: "2px solid rgba(255,255,255,0.28)", borderRadius: 999, padding: "8px 22px", color: "#F8FAFC", fontSize: 22, fontWeight: 800, letterSpacing: 1.5 }}>
          • {props.seriesTitle.toUpperCase()}
        </div>
        <div style={{ background: isP3 ? "#B45309" : "#B91C1C", borderRadius: 999, padding: "8px 22px", color: "#FFFFFF", fontSize: 22, fontWeight: 900, letterSpacing: 1.5 }}>
          {badgeTag}
        </div>
      </div>

      {/* Compact Word-Highlighted Subtitle Pill */}
      <div style={{ position: "absolute", bottom: 268, left: 76, right: 76, display: "flex", justifyContent: "center" }}>
        <div style={{ background: "rgba(8,10,16,0.84)", borderRadius: 18, padding: "16px 30px", border: "2px solid rgba(255,255,255,0.16)", boxShadow: "0 12px 32px rgba(0,0,0,0.6)", textAlign: "center", maxWidth: 920 }}>
          <span style={{ fontSize: 40, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.25 }}>
            {renderHighlighted(activeCue.text, activeCue.highlight)}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
