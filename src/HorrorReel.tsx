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

export type HorrorScene = {
  id: string;
  sceneType:
    | "mask_reveal"
    | "digital_clock"
    | "sindoor_floor"
    | "bangles_row"
    | "doorway_eyes"
    | "moon_silhouette";
  startSec: number;
  endSec: number;
  caption: string;
  narration?: string;
};

export type HorrorReelData = {
  title: string;
  fps: number;
  width: number;
  height: number;
  audioFile: string;
  scenes: HorrorScene[];
};

const DEVANAGARI_FONT =
  '"Kohinoor Devanagari", "Noto Sans Devanagari", "Devanagari Sangam MN", -apple-system, sans-serif';

export function getHorrorReelDurationInFrames(data: HorrorReelData): number {
  const fps = data.fps || 30;
  const lastEnd = data.scenes.length > 0 ? data.scenes[data.scenes.length - 1].endSec : 32;
  return Math.max(1, Math.round(lastEnd * fps));
}

const CrackedWallBg: React.FC<{ tint?: string }> = ({ tint = "#24110A" }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(circle at 50% 42%, ${tint} 0%, #090505 78%)`,
    }}
  >
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ opacity: 0.24 }}>
      <path d="M 180 0 L 210 280 L 140 520 L 260 760 L 190 1040" stroke="#000" strokeWidth={8} fill="none" />
      <path d="M 880 120 L 820 440 L 900 720 L 790 980 L 850 1320" stroke="#000" strokeWidth={7} fill="none" />
      <path d="M 420 260 L 540 340 L 490 520" stroke="#000" strokeWidth={5} fill="none" />
    </svg>
  </AbsoluteFill>
);

const HorrorSceneArt: React.FC<{ scene: HorrorScene; t: number; frame: number; localProgress: number }> = ({
  scene,
  t,
  frame,
  localProgress,
}) => {
  const flicker = Math.sin(t * 23) * Math.sin(t * 7.3) > 0.72 ? 0.68 : 1;
  const creepZoom = 1 + localProgress * 0.08;
  const microShake = Math.sin(frame * 1.9) * (scene.sceneType === "doorway_eyes" ? 4 : 1.5);

  if (scene.sceneType === "digital_clock") {
    return (
      <AbsoluteFill style={{ opacity: flicker }}>
        <CrackedWallBg tint="#0F2626" />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ transform: `scale(${creepZoom})` }}>
          <rect x={110} y={660} width={860} height={460} rx={54} fill="#08080A" stroke="#1F2937" strokeWidth={12} />
          <text
            x={540}
            y={965}
            textAnchor="middle"
            fill="#FB7185"
            fontSize={248}
            fontWeight={900}
            fontFamily="monospace"
            style={{ filter: "drop-shadow(0 0 42px rgba(244,63,94,0.9))" }}
          >
            {Math.floor(t * 2) % 2 === 0 ? "2:00" : "2 00"}
          </text>
          <text x={540} y={1060} textAnchor="middle" fill="#EF4444" fontSize={36} fontWeight={800} letterSpacing={8}>
            AM
          </text>
        </svg>
      </AbsoluteFill>
    );
  }

  if (scene.sceneType === "sindoor_floor") {
    return (
      <AbsoluteFill>
        <CrackedWallBg tint="#2B140C" />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ transform: `scale(${creepZoom})` }}>
          {/* Checkered wooden dark floor */}
          <rect x={0} y={960} width={1080} height={960} fill="#140D0B" />
          {/* Glowing crimson sindoor line */}
          <rect
            x={0}
            y={1040}
            width={1080}
            height={38}
            fill="#DC2626"
            style={{ filter: "drop-shadow(0 0 32px rgba(220,38,38,0.95))" }}
          />
          <rect x={0} y={1046} width={1080} height={10} fill="#FCA5A5" opacity={0.55} />
          {/* Rising crimson embers */}
          {Array.from({ length: 24 }, (_, i) => (
            <circle
              key={i}
              cx={((i * 157 + t * 20) % 1080)}
              cy={1040 - ((i * 89 + t * 110) % 520)}
              r={4 + (i % 3) * 2.5}
              fill="#EF4444"
              opacity={0.75}
            />
          ))}
        </svg>
      </AbsoluteFill>
    );
  }

  if (scene.sceneType === "bangles_row") {
    const colors = ["#DC2626", "#16A34A", "#F59E0B", "#DC2626", "#0284C7", "#EAB308", "#DC2626", "#16A34A"];
    return (
      <AbsoluteFill>
        <CrackedWallBg tint="#26170D" />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ transform: `scale(${creepZoom})` }}>
          <rect x={0} y={840} width={1080} height={28} fill="#111" />
          {colors.map((c, i) => (
            <ellipse
              key={i}
              cx={170 + i * 105}
              cy={890 + Math.sin(t * 6 + i) * 6}
              rx={46}
              ry={180}
              fill="none"
              stroke={c}
              strokeWidth={24}
              style={{ filter: "drop-shadow(0 0 16px rgba(0,0,0,0.85))" }}
            />
          ))}
        </svg>
      </AbsoluteFill>
    );
  }

  if (scene.sceneType === "doorway_eyes") {
    return (
      <AbsoluteFill style={{ opacity: flicker }}>
        <CrackedWallBg tint="#4A2108" />
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ transform: `scale(${creepZoom}) translateX(${microShake}px)` }}
        >
          {/* Glowing amber hallway doorway */}
          <rect x={230} y={240} width={620} height={1340} fill="#78350F" stroke="#1C0C03" strokeWidth={28} />
          {/* Dark ajar wooden door hiding half of figure */}
          <polygon points="230,240 500,295 500,1525 230,1580" fill="#1C0C03" />
          {/* Eerie draped figure leaning out from behind door */}
          <g transform={`translate(515, 760) rotate(${-18 + Math.sin(t * 1.4) * 3})`}>
            <path d="M -120 820 Q -150 280 -60 70 Q 30 20 110 110 Q 170 280 120 820 Z" fill="#090505" />
            {/* Stringy dark hair silhouette */}
            <path d="M -95 -60 Q 0 -170 100 -45 L 128 190 L 82 140 L 66 210 L -110 160 Z" fill="#050303" />
            <ellipse cx={10} cy={12} rx={96} ry={116} fill="#140909" />
            {/* Cold slitted eerie glowing eyes */}
            <ellipse cx={-26} cy={-2} rx={24} ry={10} fill="#FEF9C3" style={{ filter: "drop-shadow(0 0 22px #FEF08A)" }} />
            <ellipse cx={48} cy={-2} rx={24} ry={10} fill="#FEF9C3" style={{ filter: "drop-shadow(0 0 22px #FEF08A)" }} />
            <circle cx={-26} cy={-2} r={4} fill="#000" />
            <circle cx={48} cy={-2} r={4} fill="#000" />
            {/* Pale creepy fingers gripping door frame */}
            {[-40, -14, 12, 38].map((fy, i) => (
              <ellipse key={i} cx={-12} cy={300 + fy} rx={36} ry={11} fill="#9CA3AF" opacity={0.45} />
            ))}
          </g>
          {/* Creeping doorway floor mist */}
          <rect x={230} y={1360} width={620} height={220} fill="url(#doorMist)" />
          <defs>
            <linearGradient id="doorMist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#090505" stopOpacity="0" />
              <stop offset="100%" stopColor="#090505" stopOpacity="0.95" />
            </linearGradient>
          </defs>
        </svg>
      </AbsoluteFill>
    );
  }

  if (scene.sceneType === "moon_silhouette") {
    return (
      <AbsoluteFill>
        <CrackedWallBg tint="#0E172E" />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ transform: `scale(${creepZoom})` }}>
          {/* Giant cold full moon */}
          <circle cx={680} cy={880} r={260} fill="#E0F2FE" opacity={0.14} />
          <circle cx={680} cy={880} r={190} fill="#F8FAFC" />
          {/* Rooftop edge */}
          <rect x={0} y={1180} width={1080} height={740} fill="#0B0709" />
          {/* Tall eerie silhouette legs standing on rooftop */}
          <rect x={280} y={320} width={44} height={860} fill="#0B0709" />
          <rect x={346} y={320} width={44} height={860} fill="#0B0709" />
          <ellipse cx={410} cy={1175} rx={120} ry={22} fill="#0B0709" />
        </svg>
      </AbsoluteFill>
    );
  }

  // mask_reveal (iconic hook!)
  return (
    <AbsoluteFill style={{ opacity: flicker }}>
      <CrackedWallBg tint="#42100E" />
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ transform: `scale(${creepZoom}) translateX(${microShake}px)` }}
      >
        {/* Hooded dark drape */}
        <path d="M 120 1440 Q 120 340 540 280 Q 960 340 960 1440 Z" fill="#450A0A" stroke="#180505" strokeWidth={18} />
        {/* Cracked dark clay face beneath */}
        <ellipse cx={540} cy={760} rx={240} ry={300} fill="#1C100C" stroke="#090505" strokeWidth={10} />
        <path d="M 460 540 L 490 650 L 440 740" stroke="#050303" strokeWidth={8} fill="none" />
        <path d="M 620 560 L 580 690 L 650 780" stroke="#050303" strokeWidth={8} fill="none" />
        {/* Glowing staring eyes */}
        <circle cx={445} cy={715} r={34} fill="#FEF9C3" style={{ filter: "drop-shadow(0 0 24px #FEF08A)" }} />
        <circle cx={635} cy={715} r={34} fill="#FEF9C3" style={{ filter: "drop-shadow(0 0 24px #FEF08A)" }} />
        <circle cx={445} cy={715} r={10} fill="#090505" />
        <circle cx={635} cy={715} r={10} fill="#090505" />
        {/* Pulling porcelain mask downward */}
        <g transform={`translate(0, ${localProgress * 120})`}>
          <path d="M 320 820 Q 540 860 760 820 L 720 1090 Q 540 1160 360 1090 Z" fill="#D4A373" stroke="#3B1D0A" strokeWidth={8} />
          <circle cx={540} cy={880} r={16} fill="#DC2626" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const HorrorReel: React.FC<HorrorReelData> = ({ audioFile, scenes }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const matchIdx = scenes.findIndex((s) => t >= s.startSec && t < s.endSec);
  const resolvedIdx =
    matchIdx !== -1 ? matchIdx : t >= (scenes[scenes.length - 1]?.endSec ?? 0) ? scenes.length - 1 : 0;
  const scene = scenes[resolvedIdx];
  const dur = Math.max(0.1, (scene?.endSec ?? 1) - (scene?.startSec ?? 0));
  const localProgress = Math.min(1, Math.max(0, (t - (scene?.startSec ?? 0)) / dur));
  const capIn = spring({
    frame: Math.max(0, frame - Math.round((scene?.startSec ?? 0) * fps)),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  return (
    <AbsoluteFill style={{ fontFamily: DEVANAGARI_FONT, overflow: "hidden", backgroundColor: "#050303" }}>
      {scene ? <HorrorSceneArt scene={scene} t={t} frame={frame} localProgress={localProgress} /> : null}
      {audioFile?.trim() ? <Audio src={staticFile(audioFile.trim())} /> : null}

      {/* Heavy eerie vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 46%, rgba(0,0,0,0) 38%, rgba(0,0,0,0.82) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Dramatic golden-white Devanagari horror caption */}
      {scene ? (
        <div
          style={{
            position: "absolute",
            bottom: 310,
            left: 64,
            right: 64,
            textAlign: "center",
            opacity: capIn,
            transform: `scale(${interpolate(capIn, [0, 1], [1.14, 1])})`,
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.28,
              color: "#FEF08A",
              WebkitTextStroke: "10px #000000",
              paintOrder: "stroke fill",
              textShadow: "0 10px 28px rgba(0,0,0,0.95), 0 0 28px rgba(250,204,21,0.4)",
            }}
          >
            {scene.caption}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
