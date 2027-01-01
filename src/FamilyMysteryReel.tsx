import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type FamilyMysteryScene = {
  id: string;
  sceneType:
    | "dining_day"
    | "flashback_door"
    | "night_bedroom"
    | "dining_night"
    | "pendulum_clock"
    | "moon_corridor"
    | "window_shatter";
  tag?: string;
  startSec: number;
  endSec: number;
  caption: string;
  highlightWord?: string;
  narration?: string;
};

export type FamilyMysteryData = {
  yearBadge: string;
  partBadge: string;
  seriesTitle: string;
  fps: number;
  width: number;
  height: number;
  audioFile: string;
  scenes: FamilyMysteryScene[];
};

const FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif';

export function getFamilyMysteryDurationInFrames(data: FamilyMysteryData): number {
  const fps = data.fps || 30;
  const lastEnd = data.scenes.length > 0 ? data.scenes[data.scenes.length - 1].endSec : 30;
  return Math.max(1, Math.round(lastEnd * fps));
}

const FlatPerson: React.FC<{
  x: number;
  y: number;
  outfit: string;
  sariBorder?: string;
  hairColor?: string;
  scale?: number;
  isShocked?: boolean;
  pointing?: boolean;
  isElder?: boolean;
}> = ({
  x,
  y,
  outfit,
  sariBorder = "#DC2626",
  hairColor = "#1C1917",
  scale = 1,
  isShocked = false,
  pointing = false,
  isElder = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Body / Kurta / Saree */}
    <path d="M -68 120 Q -76 62 0 56 Q 76 62 68 120 L 82 390 L -82 390 Z" fill={outfit} stroke="#111827" strokeWidth={5} />
    <path d="M -68 120 L 60 280 L 42 390 L -74 390 Z" fill={sariBorder} opacity={0.85} />
    {/* Pointing arm */}
    {pointing ? (
      <path d="M 52 108 L 165 112" stroke="#D4A373" strokeWidth={24} strokeLinecap="round" />
    ) : null}
    {/* Hair bun */}
    <circle cx={-56} cy={-4} r={34} fill={hairColor} stroke="#111827" strokeWidth={4} />
    {isElder ? <path d="M -72 -18 Q -48 -28 -36 -4" stroke="#D1D5DB" strokeWidth={6} fill="none" /> : null}
    {/* Head */}
    <ellipse cx={0} cy={-2} rx={54} ry={66} fill="#D9A06B" stroke="#111827" strokeWidth={5} />
    <path d="M -54 -8 Q -48 -72 0 -72 Q 48 -72 54 -8 Q 18 -38 -54 -8 Z" fill={hairColor} />
    {isElder ? <path d="M -30 -54 Q 0 -64 32 -52" stroke="#E5E7EB" strokeWidth={6} fill="none" /> : null}
    {/* Bindi */}
    <circle cx={0} cy={-24} r={6} fill="#DC2626" />
    {/* Eyes */}
    <ellipse cx={-20} cy={-6} rx={12} ry={isShocked ? 15 : 9} fill="#FFFFFF" stroke="#111827" strokeWidth={3} />
    <ellipse cx={20} cy={-6} rx={12} ry={isShocked ? 15 : 9} fill="#FFFFFF" stroke="#111827" strokeWidth={3} />
    <circle cx={-18} cy={-6} r={5} fill="#111827" />
    <circle cx={22} cy={-6} r={5} fill="#111827" />
    {/* Brows */}
    <path d={isShocked ? "M -34 -26 Q -20 -36 -6 -24" : "M -34 -22 L -8 -18"} stroke="#111827" strokeWidth={4} fill="none" />
    <path d={isShocked ? "M 6 -24 Q 20 -36 34 -26" : "M 8 -18 L 34 -22"} stroke="#111827" strokeWidth={4} fill="none" />
    {/* Mouth */}
    {isShocked ? (
      <ellipse cx={0} cy={32} rx={12} ry={18} fill="#7F1D1D" stroke="#111827" strokeWidth={3} />
    ) : (
      <path d="M -18 32 Q 0 26 18 32" stroke="#7F1D1D" strokeWidth={4} fill="none" strokeLinecap="round" />
    )}
    {/* Gold earring */}
    <polygon points="50,12 62,38 38,38" fill="#FACC15" stroke="#111827" strokeWidth={3} />
  </g>
);

const WallClock: React.FC<{ cx: number; cy: number; t: number; stopped?: boolean }> = ({
  cx,
  cy,
  t,
  stopped = false,
}) => (
  <g transform={`translate(${cx}, ${cy})`}>
    <circle cx={0} cy={0} r={86} fill="#1E293B" stroke="#0B1120" strokeWidth={8} />
    <circle cx={0} cy={0} r={74} fill="#E2E8F0" />
    <line x1={0} y1={-66} x2={0} y2={-54} stroke="#1E293B" strokeWidth={5} />
    <line x1={66} y1={0} x2={54} y2={0} stroke="#1E293B" strokeWidth={5} />
    <line x1={0} y1={66} x2={0} y2={54} stroke="#1E293B" strokeWidth={5} />
    <line x1={-66} y1={0} x2={-54} y2={0} stroke="#1E293B" strokeWidth={5} />
    {/* Hour hand near 11 */}
    <line x1={0} y1={0} x2={-22} y2={-38} stroke="#0F172A" strokeWidth={7} strokeLinecap="round" />
    {/* Minute hand */}
    <line
      x1={0}
      y1={0}
      x2={0}
      y2={-58}
      stroke="#0F172A"
      strokeWidth={5}
      strokeLinecap="round"
      transform={`rotate(${stopped ? -4 : (t * 4) % 360})`}
    />
    {/* Red second hand */}
    <line
      x1={0}
      y1={0}
      x2={0}
      y2={-64}
      stroke="#DC2626"
      strokeWidth={3}
      transform={`rotate(${stopped ? 20 : Math.floor(t) * 6})`}
    />
    <circle cx={0} cy={0} r={6} fill="#DC2626" />
  </g>
);

const SceneBackdrop: React.FC<{ scene: FamilyMysteryScene; t: number; localProgress: number }> = ({
  scene,
  t,
  localProgress,
}) => {
  const pushScale = 1 + localProgress * 0.06;

  if (scene.sceneType === "dining_day") {
    return (
      <AbsoluteFill style={{ backgroundColor: "#E8D9B5", overflow: "hidden" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ transform: `scale(${pushScale})` }}>
          {/* Sunbeam window */}
          <rect x={90} y={240} width={280} height={360} fill="#FFFBEB" stroke="#451A03" strokeWidth={10} />
          <line x1={230} y1={240} x2={230} y2={600} stroke="#451A03" strokeWidth={8} />
          <line x1={90} y1={420} x2={370} y2={420} stroke="#451A03" strokeWidth={8} />
          <polygon points="370,240 1080,680 1080,1260 90,600" fill="rgba(255,251,235,0.42)" />
          {/* Two characters conversing */}
          <FlatPerson x={320} y={770} outfit="#7F1D1D" sariBorder="#450A0A" isElder pointing scale={1.15} />
          <FlatPerson x={760} y={790} outfit="#FACC15" sariBorder="#B91C1C" scale={1.12} />
          {/* Wooden table */}
          <rect x={0} y={1140} width={1080} height={780} fill="#6B3A10" stroke="#291505" strokeWidth={8} />
          {/* Two steel thalis */}
          {[320, 720].map((px, i) => (
            <g key={i} transform={`translate(${px}, 1152)`}>
              <ellipse cx={0} cy={0} rx={108} ry={28} fill="#CBD5E1" stroke="#334155" strokeWidth={4} />
              <ellipse cx={0} cy={-4} rx={82} ry={18} fill="#94A3B8" />
            </g>
          ))}
        </svg>
      </AbsoluteFill>
    );
  }

  if (scene.sceneType === "flashback_door") {
    return (
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #5C310C 0%, #241205 100%)", overflow: "hidden" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ transform: `scale(${pushScale})` }}>
          {/* Vintage wooden almirah / locked door */}
          <rect x={280} y={320} width={520} height={1120} fill="#5C2D0C" stroke="#1C0C03" strokeWidth={12} />
          <rect x={330} y={380} width={190} height={460} fill="#462208" stroke="#1C0C03" strokeWidth={6} />
          <rect x={560} y={380} width={190} height={460} fill="#462208" stroke="#1C0C03" strokeWidth={6} />
          <rect x={330} y={900} width={420} height={460} fill="#462208" stroke="#1C0C03" strokeWidth={6} />
          {/* Glowing brass latch */}
          <rect x={500} y={840} width={88} height={22} rx={6} fill="#F59E0B" />
          {/* Eerie silhouette peeking */}
          <circle cx={785} cy={1040} r={54} fill="#140804" />
          <circle cx={770} cy={1035} r={8} fill="#FFFFFF" />
          <circle cx={800} cy={1035} r={8} fill="#FFFFFF" />
        </svg>
      </AbsoluteFill>
    );
  }

  if (scene.sceneType === "night_bedroom") {
    return (
      <AbsoluteFill style={{ backgroundColor: "#0B162C", overflow: "hidden" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ transform: `scale(${pushScale})` }}>
          {/* Cool moonlight window & diagonal shaft */}
          <rect x={110} y={240} width={230} height={280} fill="#1E3A5F" stroke="#0F172A" strokeWidth={8} />
          <polygon points="340,240 1020,1260 560,1260 110,520" fill="rgba(147, 197, 253, 0.14)" />
          <WallClock cx={800} cy={410} t={t} />
          {/* Wooden bed & sleeping figure */}
          <rect x={100} y={1080} width={880} height={60} fill="#451A03" />
          <rect x={120} y={1000} width={840} height={90} rx={26} fill="#1D4ED8" stroke="#0F172A" strokeWidth={6} />
          <ellipse cx={220} cy={992} rx={86} ry={34} fill="#E2E8F0" />
          <circle cx={210} cy={978} r={42} fill="#1C1917" />
        </svg>
      </AbsoluteFill>
    );
  }

  if (scene.sceneType === "dining_night") {
    return (
      <AbsoluteFill style={{ backgroundColor: "#070D1D", overflow: "hidden" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ transform: `scale(${pushScale})` }}>
          {/* Hanging warm bulb cone */}
          <line x1={540} y1={0} x2={540} y2={480} stroke="#334155" strokeWidth={5} />
          <polygon points="540,490 60,1210 1020,1210" fill="rgba(253, 224, 71, 0.16)" />
          <circle cx={540} cy={490} r={20} fill="#FEF08A" />
          {/* Long wooden dining table */}
          <rect x={80} y={1050} width={920} height={70} fill="#451A03" stroke="#1C0C03" strokeWidth={6} />
          <rect x={120} y={1120} width={40} height={320} fill="#291505" />
          <rect x={920} y={1120} width={40} height={320} fill="#291505" />
          {/* THREE steel plates */}
          {[240, 520, 810].map((px, i) => (
            <g key={i} transform={`translate(${px}, 1044)`}>
              <ellipse cx={0} cy={0} rx={86} ry={22} fill="#CBD5E1" stroke="#334155" strokeWidth={4} />
              <ellipse cx={0} cy={-4} rx={58} ry={12} fill="#F97316" opacity={0.75} />
            </g>
          ))}
          {/* Eerie silhouette sitting in the 3rd chair */}
          <g transform="translate(810, 825)">
            <circle cx={0} cy={0} r={48} fill="#020617" />
            <rect x={-46} y={40} width={92} height={190} rx={22} fill="#020617" />
            <rect x={-52} y={150} width={104} height={24} fill="#5C2D0C" />
          </g>
        </svg>
      </AbsoluteFill>
    );
  }

  if (scene.sceneType === "pendulum_clock") {
    const pendAngle = Math.sin(t * 2.5) * 18;
    return (
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #1F1B3A 0%, #070712 100%)", overflow: "hidden" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ transform: `scale(${pushScale})` }}>
          <rect x={420} y={620} width={240} height={460} rx={22} fill="#3B1D0A" stroke="#09090B" strokeWidth={10} />
          <g transform={`translate(540, 740) rotate(${pendAngle})`}>
            <line x1={0} y1={0} x2={0} y2={240} stroke="#CBD5E1" strokeWidth={8} />
            <circle cx={0} cy={240} r={34} fill="#FACC15" stroke="#92400E" strokeWidth={6} />
          </g>
          <WallClock cx={540} cy={620} t={t} stopped />
        </svg>
      </AbsoluteFill>
    );
  }

  // moon_corridor
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #071124 0%, #102446 58%, #071124 100%)", overflow: "hidden" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ transform: `scale(${pushScale})` }}>
        {/* Glowing moon mist */}
        <circle cx={540} cy={460} r={190} fill="#93C5FD" opacity={0.18} />
        <circle cx={540} cy={460} r={76} fill="#E0F2FE" />
        {/* Creeping floor fog */}
        <ellipse cx={540} cy={1260} rx={620} ry={210} fill="rgba(148, 163, 184, 0.24)" />
        {/* Pale misty shadow figure */}
        <g transform="translate(540, 910)">
          <ellipse cx={0} cy={320} rx={82} ry={20} fill="rgba(0,0,0,0.45)" />
          <polygon points="-76,300 -42,40 42,40 76,300" fill="#64748B" opacity={0.85} />
          <circle cx={0} cy={0} r={62} fill="#94A3B8" opacity={0.92} />
          <circle cx={-22} cy={-6} r={12} fill="#0F172A" />
          <circle cx={22} cy={-6} r={12} fill="#0F172A" />
          <circle cx={-22} cy={-6} r={4} fill="#FFFFFF" />
          <circle cx={22} cy={-6} r={4} fill="#FFFFFF" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const CaptionWithRedHighlight: React.FC<{ text: string; highlightWord?: string }> = ({
  text,
  highlightWord,
}) => {
  if (!highlightWord) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(highlightWord.toLowerCase());
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <span style={{ color: "#EF4444" }}>{text.slice(idx, idx + highlightWord.length)}</span>
      {text.slice(idx + highlightWord.length)}
    </>
  );
};

export const FamilyMysteryReel: React.FC<FamilyMysteryData> = ({
  yearBadge,
  partBadge,
  audioFile,
  scenes,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const idx = Math.max(
    0,
    scenes.findIndex((s) => t >= s.startSec && t < s.endSec)
  );
  const resolvedIdx =
    scenes.findIndex((s) => t >= s.startSec && t < s.endSec) !== -1
      ? idx
      : t >= (scenes[scenes.length - 1]?.endSec ?? 0)
        ? scenes.length - 1
        : 0;
  const scene = scenes[resolvedIdx];
  const dur = Math.max(0.1, (scene?.endSec ?? 1) - (scene?.startSec ?? 0));
  const localProgress = Math.min(1, Math.max(0, (t - (scene?.startSec ?? 0)) / dur));
  const capIn = spring({
    frame: Math.max(0, frame - Math.round((scene?.startSec ?? 0) * fps)),
    fps,
    config: { damping: 18, stiffness: 180 },
  });

  return (
    <AbsoluteFill style={{ fontFamily: FONT, overflow: "hidden" }}>
      {scene ? <SceneBackdrop scene={scene} t={t} localProgress={localProgress} /> : null}
      {audioFile?.trim() ? <Audio src={staticFile(audioFile.trim())} /> : null}

      {/* Top reference badges: • 2026 | 11:00 PM · PART 1 / 5 */}
      <div
        style={{
          position: "absolute",
          top: 90,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            padding: "10px 24px",
            borderRadius: 999,
            backgroundColor: "rgba(9, 13, 24, 0.85)",
            color: "#FFFFFF",
            fontSize: 26,
            fontWeight: 700,
          }}
        >
          • {yearBadge}
        </div>
        <div
          style={{
            padding: "10px 26px",
            borderRadius: 999,
            backgroundColor: "#DC2626",
            color: "#FFFFFF",
            fontSize: 25,
            fontWeight: 800,
            letterSpacing: 1,
          }}
        >
          {partBadge}
        </div>
      </div>

      {/* Optional flashback pill */}
      {scene?.tag ? (
        <div
          style={{
            position: "absolute",
            top: 175,
            left: "50%",
            transform: "translateX(-50%)",
            padding: "8px 26px",
            borderRadius: 999,
            backgroundColor: "rgba(69, 26, 3, 0.85)",
            border: "1.5px solid #F59E0B",
            color: "#FDE68A",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 1.5,
          }}
        >
          {scene.tag}
        </div>
      ) : null}

      {/* Reference-style dark caption pill with red highlight */}
      {scene ? (
        <div
          style={{
            position: "absolute",
            bottom: 300,
            left: 72,
            right: 72,
            display: "flex",
            justifyContent: "center",
            opacity: capIn,
            transform: `translateY(${interpolate(capIn, [0, 1], [18, 0])}px)`,
          }}
        >
          <div
            style={{
              padding: "20px 34px",
              borderRadius: 18,
              backgroundColor: "rgba(6, 8, 16, 0.88)",
              border: "1px solid rgba(255,255,255,0.14)",
              textAlign: "center",
              fontSize: 40,
              fontWeight: 700,
              lineHeight: 1.35,
              color: "#FFFFFF",
            }}
          >
            <CaptionWithRedHighlight text={scene.caption} highlightWord={scene.highlightWord} />
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
