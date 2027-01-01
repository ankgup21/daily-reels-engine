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

export type VoxelRapLine = {
  startSec: number;
  endSec: number;
  scene: "village" | "carnival" | "gold_dust";
  topText: string;
  heroText: string;
};

export type VoxelRapData = {
  title: string;
  artist: string;
  fps: number;
  width: number;
  height: number;
  audioFile: string;
  bpm: number;
  lines: VoxelRapLine[];
};

const CONDENSED_FONT = '"Impact", "Arial Black", "Helvetica Neue", sans-serif';

export function getVoxelRapDurationInFrames(data: VoxelRapData): number {
  const fps = data.fps || 30;
  const lastEnd = data.lines.length > 0 ? data.lines[data.lines.length - 1].endSec : 18;
  return Math.max(1, Math.round(lastEnd * fps));
}

const CONFETTI = Array.from({ length: 28 }, (_, i) => ({
  x: (i * 173 + 60) % 1080,
  speed: 220 + (i % 5) * 90,
  sizeW: 16 + (i % 3) * 14,
  sizeH: 40 + (i % 4) * 18,
  rot: (i * 37) % 360,
  color: ["#FACC15", "#F59E0B", "#FEF08A", "#DC2626", "#FFFFFF"][i % 5],
}));

const VoxelRapHero: React.FC<{ t: number; beat: number; scale?: number }> = ({
  t,
  beat,
  scale = 1,
}) => {
  const bounce = beat * 26;
  const swagger = Math.sin(t * 4.2) * 3.5;

  return (
    <svg
      width={360}
      height={520}
      viewBox="0 0 360 520"
      style={{
        transform: `scale(${scale}) translateY(${-bounce}px) rotate(${swagger}deg)`,
        overflow: "visible",
      }}
    >
      {/* Left arm */}
      <g transform={`rotate(${Math.sin(t * 6.5) * 10} 82 220)`}>
        <rect x={44} y={208} width={54} height={138} rx={4} fill="#141414" stroke="#000" strokeWidth={5} />
        <rect x={44} y={322} width={54} height={42} rx={4} fill="#C68642" stroke="#000" strokeWidth={5} />
        {/* Watch */}
        <rect x={42} y={310} width={58} height={18} fill="#E2E8F0" stroke="#000" strokeWidth={3} />
      </g>
      {/* Right arm */}
      <g transform={`rotate(${-Math.sin(t * 6.5) * 10} 278 220)`}>
        <rect x={262} y={208} width={54} height={138} rx={4} fill="#141414" stroke="#000" strokeWidth={5} />
        <rect x={262} y={322} width={54} height={42} rx={4} fill="#C68642" stroke="#000" strokeWidth={5} />
        {/* Red thread */}
        <rect x={260} y={316} width={58} height={8} fill="#DC2626" />
      </g>
      {/* Torso (black kurta) */}
      <rect x={98} y={204} width={164} height={212} fill="#141414" stroke="#000" strokeWidth={6} />
      {/* Gold chain */}
      <path d="M 140 204 Q 180 288 220 204" stroke="#FACC15" strokeWidth={9} fill="none" />
      <rect x={166} y={260} width={28} height={28} rx={4} fill="#FACC15" stroke="#92400E" strokeWidth={3} />
      {/* Legs */}
      <rect x={110} y={416} width={62} height={92} fill="#1F2937" stroke="#000" strokeWidth={5} />
      <rect x={188} y={416} width={62} height={92} fill="#111827" stroke="#000" strokeWidth={5} />

      {/* Voxel head */}
      <g transform="translate(0, -10)">
        <rect x={92} y={46} width={176} height={164} fill="#C68642" stroke="#000" strokeWidth={6} />
        {/* Spiky dark hair */}
        <path d="M 86 46 L 274 46 L 274 96 L 248 96 L 248 76 L 112 76 L 112 96 L 86 96 Z" fill="#18181B" stroke="#000" strokeWidth={5} />
        {/* Cool sunglasses */}
        <rect x={106} y={102} width={66} height={36} rx={4} fill="#0F172A" stroke="#000" strokeWidth={4} />
        <rect x={188} y={102} width={66} height={36} rx={4} fill="#0F172A" stroke="#000" strokeWidth={4} />
        <rect x={172} y={114} width={16} height={10} fill="#0F172A" />
        <rect x={114} y={108} width={20} height={10} fill="#38BDF8" opacity={0.75} />
        <rect x={196} y={108} width={20} height={10} fill="#38BDF8" opacity={0.75} />
        {/* Styled voxel beard */}
        <path d="M 92 150 L 122 150 L 122 178 L 238 178 L 238 150 L 268 150 L 268 210 L 92 210 Z" fill="#18181B" />
        <rect x={144} y={154} width={72} height={16} fill="#18181B" />
        <rect x={156} y={172} width={48} height={10} fill="#F8FAFC" />
      </g>
    </svg>
  );
};

const SunburstBackdrop: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ backgroundColor: "#260B0B", overflow: "hidden" }}>
    <svg
      width={1800}
      height={1800}
      viewBox="-900 -900 1800 1800"
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: `translate(-50%, -50%) rotate(${t * 16}deg)`,
      }}
    >
      {Array.from({ length: 24 }, (_, i) => {
        const a0 = (i * 15 * Math.PI) / 180;
        const a1 = ((i + 1) * 15 * Math.PI) / 180;
        return (
          <path
            key={i}
            d={`M 0 0 L ${Math.cos(a0) * 1100} ${Math.sin(a0) * 1100} L ${Math.cos(a1) * 1100} ${Math.sin(a1) * 1100} Z`}
            fill={i % 2 === 0 ? "#B91C1C" : "#F59E0B"}
          />
        );
      })}
    </svg>
    {/* Dark inner framing marquee */}
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 50%, rgba(15, 23, 42, 0.25) 0%, rgba(15, 10, 8, 0.72) 85%)",
      }}
    />
  </AbsoluteFill>
);

const DustyVillageBackdrop: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill
    style={{
      background:
        "linear-gradient(180deg, #6B6148 0%, #9A7D52 46%, #8C4A1D 72%, #5E2C0E 100%)",
      overflow: "hidden",
    }}
  >
    {/* Festive bunting */}
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <path d="M -20 420 Q 540 520 1100 390" stroke="#1E1B18" strokeWidth={4} fill="none" />
      {Array.from({ length: 14 }, (_, i) => (
        <rect
          key={i}
          x={40 + i * 76}
          y={440 + Math.sin((i / 13) * Math.PI) * 52}
          width={32}
          height={42}
          fill={["#DC2626", "#FACC15", "#16A34A", "#FFFFFF"][i % 4]}
          stroke="#1E1B18"
          strokeWidth={3}
        />
      ))}

      {/* Stacked hay / voxel village mounds */}
      {[120, 260, 800, 950].map((cx, i) => (
        <g key={i} transform={`translate(${cx}, ${1060 + (i % 2) * 55})`}>
          <circle cx={0} cy={0} r={118} fill="#B4934A" stroke="#5E461C" strokeWidth={6} />
          <circle cx={0} cy={0} r={78} fill="none" stroke="#7A5B22" strokeWidth={5} />
          <circle cx={0} cy={0} r={38} fill="none" stroke="#7A5B22" strokeWidth={4} />
        </g>
      ))}
    </svg>
    {/* Subtle swirling golden dust haze */}
    <div
      style={{
        position: "absolute",
        bottom: -80,
        left: -120 + Math.sin(t * 0.8) * 60,
        right: -120,
        height: 620,
        background:
          "radial-gradient(ellipse at 50% 60%, rgba(251, 191, 36, 0.35), transparent 70%)",
        filter: "blur(36px)",
      }}
    />
  </AbsoluteFill>
);

export const VoxelRapLyric: React.FC<VoxelRapData> = ({
  title,
  artist,
  audioFile,
  bpm,
  lines,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const beatPhase = (t * ((bpm || 128) / 60)) % 1;
  const beat = Math.exp(-beatPhase * 6.5);

  const matchIdx = lines.findIndex((l) => t >= l.startSec && t < l.endSec);
  const resolvedIdx =
    matchIdx !== -1 ? matchIdx : t >= (lines[lines.length - 1]?.endSec ?? 0) ? lines.length - 1 : 0;
  const line = lines[resolvedIdx];

  const localFrame = Math.max(0, frame - Math.round((line?.startSec ?? 0) * fps));
  const slam = spring({ frame: localFrame, fps, config: { damping: 10, stiffness: 260 } });
  const cameraZoom = 1 + beat * 0.045 + Math.sin(t * 1.1) * 0.02;
  const shakeX = beat > 0.72 ? Math.sin(frame * 1.7) * 8 : 0;
  const shakeY = beat > 0.72 ? Math.cos(frame * 2.1) * 6 : 0;
  const progress = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", fontFamily: CONDENSED_FONT }}>
      <AbsoluteFill
        style={{
          transform: `scale(${cameraZoom}) translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        {line?.scene === "carnival" ? (
          <SunburstBackdrop t={t} />
        ) : (
          <DustyVillageBackdrop t={t} />
        )}

        {/* Flying golden confetti bars */}
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          {CONFETTI.map((c, i) => {
            const cy = ((t * c.speed + i * 97) % 2100) - 90;
            return (
              <rect
                key={i}
                x={c.x}
                y={cy}
                width={c.sizeW}
                height={c.sizeH}
                rx={4}
                fill={c.color}
                opacity={line?.scene === "gold_dust" ? 0.92 : 0.55}
                transform={`rotate(${c.rot + t * 180} ${c.x + c.sizeW / 2} ${cy + c.sizeH / 2})`}
              />
            );
          })}
        </svg>

        {/* Hero bearded sunglasses voxel character */}
        <div
          style={{
            position: "absolute",
            bottom: 245,
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          <VoxelRapHero t={t} beat={beat} scale={1.32} />
        </div>
      </AbsoluteFill>

      {audioFile?.trim() ? <Audio src={staticFile(audioFile.trim())} /> : null}

      {/* Top progress strip */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 80,
          right: 80,
          height: 8,
          backgroundColor: "rgba(0,0,0,0.45)",
          borderRadius: 4,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            background: "linear-gradient(90deg, #FACC15, #EF4444)",
          }}
        />
      </div>

      {/* Header badge */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            padding: "10px 22px",
            backgroundColor: "#000000",
            border: "3px solid #FACC15",
            color: "#FACC15",
            fontSize: 28,
            letterSpacing: 2,
          }}
        >
          {title}
        </div>
        <div style={{ color: "#FEF08A", fontSize: 24, letterSpacing: 1.5, textShadow: "0 3px 0 #000" }}>
          {artist}
        </div>
      </div>

      {/* Explosive stacked slam typography */}
      {line ? (
        <div
          style={{
            position: "absolute",
            top: 320,
            left: 64,
            right: 64,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            transform: `scale(${interpolate(slam, [0, 1], [1.45, 1])})`,
          }}
        >
          <div
            style={{
              fontSize: 78,
              lineHeight: 0.95,
              color: "#FFFFFF",
              WebkitTextStroke: "10px #09090B",
              paintOrder: "stroke fill",
              textShadow: "0 10px 0 #09090B",
              letterSpacing: 2,
            }}
          >
            {line.topText}
          </div>
          <div
            style={{
              marginTop: -6,
              fontSize: 158,
              lineHeight: 0.94,
              color: "#FACC15",
              WebkitTextStroke: "16px #09090B",
              paintOrder: "stroke fill",
              textShadow: "0 16px 0 #09090B, 0 0 42px rgba(250, 204, 21, 0.55)",
              letterSpacing: 2,
            }}
          >
            {line.heroText}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
