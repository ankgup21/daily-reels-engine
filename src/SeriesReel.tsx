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
import {
  AnanyaChar,
  DadajiChar,
  MaaChar,
  ShadowChildChar,
} from "./components/nicheCharacters/FamilyCharacters";
import {
  BossChar,
  KavyaChar,
  NakulChar,
  TanyaChar,
} from "./components/nicheCharacters/AnimatedCharacters";
import {
  AlmirahKeySVG,
  ChaiGlassSVG,
  DiamondNecklaceSVG,
  IncenseSmokeSVG,
  PhoneNotesSVG,
  RedEnvelopesSVG,
  RupeeNoteSVG,
  TapedGlassesSVG,
} from "./components/series/SeriesPropsSVG";
import {
  PokhranExplainerBoard,
  ZeroExplainerBoard,
} from "./components/series/WritingPenSVG";
import {
  AryabhataChar,
  BetaChar,
  BrahmaguptaChar,
  ChachaChar,
  ChhotaBhaiChar,
  ChhotiChar,
  DadiCleverChar,
  DidiChar,
  KalamArmyChar,
  MamiChar,
  PapaChar,
  ScientistOfficerChar,
} from "./components/nicheCharacters/TopicCharacters";

export type SeriesScene = {
  label: string;
  startSec: number;
  endSec: number;
  caption: string;
  hinglish: string;
  hindi: string;
  sfx: string[];
  silenceDrop?: number;
};

export type SeriesReelProps = {
  slug: string;
  niche: "ai_explainer" | "family" | "animated" | "horror";
  subCategory: string;
  seriesTitle: string;
  partLabel: string;
  visualTheme: string;
  title: string;
  accent: string;
  bgTop: string;
  bgBot: string;
  fps: number;
  width: number;
  height: number;
  durationSec: number;
  audioFile: string;
  scenes: SeriesScene[];
};

const StageVisual: React.FC<{
  theme: string;
  sceneIdx: number;
  sceneCount: number;
  localProgress: number;
  frame: number;
  accent: string;
}> = ({ theme, sceneIdx, localProgress, frame, accent }) => {
  const floatY = Math.sin(frame * 0.08) * 10;
  const subtleBob = Math.sin(frame * 0.07) * 6;

  // --- AI EXPLAINER (Writing-Pen Whiteboard + Topic-Specific Characters!) ---
  if (theme === "zero_explainer") {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
        <ZeroExplainerBoard sceneIdx={sceneIdx} localProgress={localProgress} />
        <div style={{ display: "flex", alignItems: "flex-end", gap: 30, transform: `translateY(${subtleBob}px)` }}>
          {sceneIdx <= 1 ? (
            <AryabhataChar mood={sceneIdx === 1 ? "calm" : "stern"} scale={0.96} />
          ) : sceneIdx === 2 ? (
            <BrahmaguptaChar mood="happy" scale={0.96} />
          ) : (
            <>
              <AryabhataChar mood="calm" scale={0.82} />
              <BrahmaguptaChar mood="calm" scale={0.82} />
            </>
          )}
        </div>
      </div>
    );
  }

  if (theme === "pokhran_explainer") {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
        <PokhranExplainerBoard sceneIdx={sceneIdx} localProgress={localProgress} />
        <div style={{ display: "flex", alignItems: "flex-end", gap: 34, transform: `translateY(${subtleBob}px)` }}>
          <KalamArmyChar mood={sceneIdx >= 3 ? "happy" : "calm"} scale={0.92} />
          <ScientistOfficerChar mood={sceneIdx === 2 ? "smirk" : "stern"} scale={0.86} />
        </div>
      </div>
    );
  }

  // --- ANIMATED DRAMA (Chauthi Chai Ka Raaz — Approved Nakul, Kavya, Tanya, Boss!) ---
  if (theme.startsWith("chai_")) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
        {theme === "chai_p1" ? (
          <>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 24, transform: `translateY(${subtleBob}px)` }}>
              <BossChar mood={sceneIdx === 0 ? "smirk" : "neutral"} scale={0.86} />
              <NakulChar mood={sceneIdx >= 2 ? "shocked" : "neutral"} scale={0.86} />
            </div>
            <div
              style={{
                background: sceneIdx === 1 ? "#450A0A" : "rgba(15,23,42,0.86)",
                border: `4px solid ${sceneIdx === 1 ? "#EF4444" : accent}`,
                borderRadius: 24,
                padding: "24px 44px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 26, color: "#FCA5A5", fontWeight: 800, letterSpacing: 3 }}>
                {sceneIdx === 1 ? "PAGE 4 · APPROVAL ID" : sceneIdx >= 2 ? "INCOMING PHOTO" : "30 LAKH PROMOTION"}
              </div>
              <div style={{ fontSize: 44, color: "#FFFFFF", fontWeight: 900, marginTop: 8 }}>
                {sceneIdx === 1 ? "EMP-407 · TANYA" : sceneIdx >= 2 ? "“Chauthi Chai par milo.”" : "60 SEC · SIGN NOW"}
              </div>
            </div>
          </>
        ) : theme === "chai_p2" ? (
          <>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 36, transform: `translateY(${subtleBob}px)` }}>
              <KavyaChar mood={sceneIdx >= 2 ? "shocked" : "talking"} scale={0.86} />
              <NakulChar mood={sceneIdx >= 3 ? "shocked" : "neutral"} scale={0.84} />
            </div>
            <ChaiGlassSVG frame={frame} count={4} />
            {sceneIdx >= 3 ? (
              <div
                style={{
                  background: "#7F1D1D",
                  border: "4px solid #EF4444",
                  borderRadius: 20,
                  padding: "16px 38px",
                  fontSize: 36,
                  fontWeight: 900,
                  color: "#FEF2F2",
                  letterSpacing: 3,
                }}
              >
                ● RED MIC ACTIVE
              </div>
            ) : null}
          </>
        ) : (
          <>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 10, transform: `translateY(${subtleBob}px)` }}>
              <BossChar mood={sceneIdx >= 2 ? "shocked" : "smirk"} scale={0.72} />
              <NakulChar mood={sceneIdx >= 1 ? "smirk" : "neutral"} scale={0.76} />
              <KavyaChar mood="smirk" scale={0.74} />
              <TanyaChar mood={sceneIdx >= 2 ? "neutral" : "sad"} scale={0.72} />
            </div>
            <ChaiGlassSVG frame={frame} count={4} />
          </>
        )}
      </div>
    );
  }

  // --- FAMILY STORIES (Topic-Specific Unique Cast per Reel!) ---
  if (theme === "puzzle_haar") {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
        <div style={{ transform: `translateY(${floatY}px)` }}>
          <DiamondNecklaceSVG scale={1.08} />
        </div>
        <div style={{ display: "flex", gap: 18, alignItems: "flex-end", transform: `translateY(${subtleBob}px)` }}>
          <MamiChar mood={sceneIdx === 1 ? "calm" : "shocked"} scale={0.82} />
          <ChhotaBhaiChar mood="calm" scale={0.82} />
          <ChachaChar mood={sceneIdx >= 3 ? "shocked" : "smirk"} scale={0.84} />
        </div>
        {sceneIdx === 2 ? (
          <div
            style={{
              width: 160,
              height: 160,
              borderRadius: "50%",
              border: "10px solid #FBBF24",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 78,
              fontWeight: 900,
              color: "#FEF08A",
              background: "rgba(15,23,42,0.85)",
            }}
          >
            {Math.max(1, 5 - Math.floor(localProgress * 5))}
          </div>
        ) : (
          <div style={{ display: "flex", gap: 18 }}>
            {["GAS", "PHONE", sceneIdx >= 3 ? "IRON ❌" : "IRON"].map((lbl, i) => (
              <div
                key={i}
                style={{
                  padding: "16px 28px",
                  borderRadius: 18,
                  background: i === 2 && sceneIdx >= 3 ? "#991B1B" : "rgba(15,23,42,0.85)",
                  border: `3px solid ${i === 2 && sceneIdx >= 3 ? "#EF4444" : "#38BDF8"}`,
                  color: "#FFFFFF",
                  fontSize: 30,
                  fontWeight: 900,
                }}
              >
                {lbl}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (theme === "papa_phone") {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
        {sceneIdx === 1 || sceneIdx === 2 ? (
          <PhoneNotesSVG progress={sceneIdx === 1 ? localProgress * 0.65 : 0.85} />
        ) : (
          <div style={{ display: "flex", alignItems: "flex-end", gap: 28, transform: `translateY(${subtleBob}px)` }}>
            <PapaChar mood={sceneIdx >= 3 ? "happy" : "calm"} scale={0.94} />
            <BetaChar mood={sceneIdx >= 3 ? "calm" : "sad"} scale={0.9} />
          </div>
        )}
        <TapedGlassesSVG taped={sceneIdx < 3} />
      </div>
    );
  }

  if (theme === "logic_500") {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
        {sceneIdx >= 3 ? <IncenseSmokeSVG frame={frame} /> : <RupeeNoteSVG label={sceneIdx === 2 ? "₹490?" : "₹500"} />}
        <div style={{ display: "flex", alignItems: "flex-end", gap: 16, transform: `translateY(${subtleBob}px)` }}>
          <DadiCleverChar mood={sceneIdx >= 3 ? "happy" : "calm"} scale={0.82} />
          <DidiChar mood="shocked" scale={0.8} />
          <ChhotiChar mood="happy" scale={0.82} />
        </div>
        {sceneIdx >= 3 ? (
          <div style={{ padding: "14px 36px", borderRadius: 999, background: "#14532D", border: "3px solid #22C55E", fontSize: 32, fontWeight: 900, color: "#DCFCE7" }}>
            ₹10 AGARBATTI · ₹490 SAVED
          </div>
        ) : null}
      </div>
    );
  }

  // --- DADAJI KI BAND ALMARI (Parts 1-3) ---
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
      {theme === "dadaji_p1" ? (
        sceneIdx <= 1 ? <AlmirahKeySVG frame={frame} /> : <RedEnvelopesSVG />
      ) : theme === "dadaji_p2" ? (
        sceneIdx === 1 ? <RedEnvelopesSVG /> : <ShadowChildChar scale={1.1} />
      ) : sceneIdx <= 1 ? (
        <RedEnvelopesSVG />
      ) : (
        <AlmirahKeySVG frame={frame} />
      )}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 24, transform: `translateY(${subtleBob}px)` }}>
        <MaaChar mood={theme === "dadaji_p3" ? "calm" : "worried"} scale={0.78} />
        <AnanyaChar mood={sceneIdx >= 2 && theme !== "dadaji_p3" ? "shocked" : "worried"} scale={0.78} />
        {theme === "dadaji_p3" ? <DadajiChar mood="calm" scale={0.76} /> : null}
      </div>
    </div>
  );
};

export const SeriesReel: React.FC<SeriesReelProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;
  const totalSec = props.durationSec || 40;
  const progressPct = Math.min(100, Math.max(0, (timeSec / totalSec) * 100));

  const scenes = props.scenes || [];
  let activeIdx = scenes.findIndex((s) => timeSec >= s.startSec && timeSec < s.endSec);
  if (activeIdx === -1) activeIdx = Math.max(0, scenes.length - 1);
  const active = scenes[activeIdx] || {
    label: "STORY",
    startSec: 0,
    endSec: totalSec,
    caption: props.title,
    hinglish: "",
    hindi: "",
    sfx: [],
    silenceDrop: 0,
  };

  const localFrame = Math.max(0, frame - active.startSec * fps);
  const sceneDurSec = Math.max(0.5, active.endSec - active.startSec);
  const localProgress = Math.min(1, Math.max(0, (timeSec - active.startSec) / sceneDurSec));

  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 130, mass: 0.9 },
  });

  const kenBurns = interpolate(localProgress, [0, 1], [1.0, 1.05], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(170deg, ${props.bgTop} 0%, ${props.bgBot} 100%)`,
        fontFamily: "system-ui, -apple-system, sans-serif",
        overflow: "hidden",
      }}
    >
      {props.audioFile ? <Audio src={staticFile(props.audioFile)} /> : null}

      {/* Ambient radial vignette & glow */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 42%, ${props.accent}24 0%, transparent 58%), radial-gradient(circle at 50% 50%, transparent 54%, rgba(0,0,0,0.68) 100%)`,
          pointerEvents: "none",
        }}
      />

      {/* Top Retention Progress Bar */}
      <div style={{ position: "absolute", top: 64, left: 80, right: 80, height: 10, borderRadius: 99, background: "rgba(255,255,255,0.16)", overflow: "hidden" }}>
        <div style={{ width: `${progressPct}%`, height: "100%", borderRadius: 99, background: props.accent }} />
      </div>

      {/* Header inside safe zone (top >= 180px) */}
      <div
        style={{
          position: "absolute",
          top: 180,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            background: "rgba(0,0,0,0.52)",
            border: `2.5px solid ${props.accent}`,
            borderRadius: 999,
            padding: "10px 26px",
            color: props.accent,
            fontSize: 26,
            fontWeight: 900,
            letterSpacing: 2,
          }}
        >
          {props.seriesTitle.toUpperCase()}
        </div>
        <div
          style={{
            background: props.accent,
            borderRadius: 999,
            padding: "10px 24px",
            color: "#09090B",
            fontSize: 24,
            fontWeight: 900,
            letterSpacing: 1.5,
          }}
        >
          {props.partLabel}
        </div>
      </div>

      {/* Subtle scene label */}
      <div
        style={{
          position: "absolute",
          top: 266,
          left: 80,
          right: 80,
          textAlign: "center",
          fontSize: 24,
          fontWeight: 800,
          color: "rgba(255,255,255,0.68)",
          letterSpacing: 3,
        }}
      >
        {active.label}
      </div>

      {/* Center Stage Visuals (pure-code SVG + approved characters) */}
      <div
        style={{
          position: "absolute",
          top: 320,
          bottom: 540,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${kenBurns * 1.16})`,
        }}
      >
        <StageVisual
          theme={props.visualTheme}
          sceneIdx={activeIdx}
          sceneCount={scenes.length}
          localProgress={localProgress}
          frame={frame}
          accent={props.accent}
        />
      </div>

      {/* Bottom Safe-Zone Kinetic Caption Card (bottom >= 240px) */}
      <div
        style={{
          position: "absolute",
          bottom: 260,
          left: 80,
          right: 80,
          transform: `translateY(${(1 - pop) * 32}px) scale(${0.95 + 0.05 * pop})`,
          opacity: pop,
          background: "rgba(9,11,18,0.82)",
          border: `3px solid ${props.accent}88`,
          borderRadius: 30,
          padding: "30px 36px",
          textAlign: "center",
          boxShadow: "0 20px 50px rgba(0,0,0,0.55)",
        }}
      >
        <div
          style={{
            fontSize: 42,
            lineHeight: 1.28,
            fontWeight: 900,
            color: "#FFFFFF",
            textShadow: "0 3px 10px rgba(0,0,0,0.8)",
          }}
        >
          {active.caption || props.title}
        </div>
        {active.hinglish ? (
          <div
            style={{
              fontSize: 25,
              lineHeight: 1.35,
              color: "#CBD5E1",
              fontWeight: 600,
              marginTop: 14,
            }}
          >
            {active.hinglish.length > 96
              ? active.hinglish.slice(0, active.hinglish.lastIndexOf(" ", 96) > 40 ? active.hinglish.lastIndexOf(" ", 96) : 96) + "…"
              : active.hinglish}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
