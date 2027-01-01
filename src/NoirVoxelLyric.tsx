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

export type NoirVoxelLine = {
  startSec: number;
  endSec: number;
  scene: "wall" | "street" | "question" | "heart_finale";
  text: string;
  accentWord?: string;
};

export type NoirVoxelData = {
  title: string;
  artist: string;
  fps: number;
  width: number;
  height: number;
  audioFile: string;
  lines: NoirVoxelLine[];
};

const DEVANAGARI_FONT =
  '"Kohinoor Devanagari", "Noto Sans Devanagari", "Devanagari Sangam MN", -apple-system, sans-serif';

export function getNoirVoxelDurationInFrames(data: NoirVoxelData): number {
  const fps = data.fps || 30;
  const lastEnd = data.lines.length > 0 ? data.lines[data.lines.length - 1].endSec : 18;
  return Math.max(1, Math.round(lastEnd * fps));
}

const HeartPoints = Array.from({ length: 28 }, (_, i) => {
  const a = (i / 28) * Math.PI * 2;
  const x = 16 * Math.pow(Math.sin(a), 3);
  const y = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
  return { x: 540 + x * 22, y: 780 + y * 22 };
});

const VoxelCouple: React.FC<{ t: number }> = ({ t }) => {
  const bob = Math.sin(t * 4.5) * 10;
  return (
    <svg width={760} height={620} viewBox="0 0 760 620" style={{ overflow: "visible" }}>
      {/* Soft noir wall shadows behind couple */}
      <ellipse cx={230} cy={565} rx={105} ry={22} fill="rgba(0,0,0,0.45)" />
      <ellipse cx={530} cy={565} rx={125} ry={24} fill="rgba(0,0,0,0.45)" />

      {/* Boy (white shirt + blue tie color-pop + grey pants) */}
      <g transform={`translate(230, ${170 + bob})`}>
        {/* Legs */}
        <rect x={-48} y={240} width={42} height={140} fill="#52525B" stroke="#18181B" strokeWidth={5} />
        <rect x={6} y={240} width={42} height={140} fill="#3F3F46" stroke="#18181B" strokeWidth={5} />
        {/* Shirt */}
        <rect x={-58} y={110} width={116} height={136} fill="#F4F4F5" stroke="#18181B" strokeWidth={5} />
        {/* Vibrant blue tie color pop! */}
        <polygon points="-10,112 10,112 16,214 0,236 -16,214" fill="#2563EB" stroke="#1E3A8A" strokeWidth={3} />
        {/* Extended dancing arm */}
        <rect x={58} y={128} width={104} height={36} fill="#F4F4F5" stroke="#18181B" strokeWidth={5} transform={`rotate(${-14 + Math.sin(t * 4) * 12} 58 146)`} />
        {/* Head */}
        <rect x={-58} y={0} width={116} height={108} fill="#C68B59" stroke="#18181B" strokeWidth={5} />
        <rect x={-62} y={-10} width={124} height={38} fill="#18181B" />
        <rect x={-30} y={42} width={14} height={22} fill="#18181B" />
        <rect x={16} y={42} width={14} height={22} fill="#18181B" />
        <rect x={-22} y={80} width={44} height={8} fill="#FFFFFF" />
      </g>

      {/* Girl (VIBRANT pink & gold lehenga color-pop!) */}
      <g transform={`translate(525, ${175 - bob})`}>
        {/* Flowing pink dupatta linking toward boy */}
        <path
          d={`M -48 130 Q -145 ${95 + Math.sin(t * 3.5) * 26} -245 148`}
          stroke="#EC4899"
          strokeWidth={22}
          fill="none"
          strokeLinecap="round"
        />
        <path
          d={`M -48 130 Q -145 ${95 + Math.sin(t * 3.5) * 26} -245 148`}
          stroke="#FACC15"
          strokeWidth={6}
          fill="none"
          strokeDasharray="16 14"
        />

        {/* Tiered pink & gold lehenga skirt */}
        <rect x={-106} y={322} width={212} height={60} fill="#BE185D" stroke="#831843" strokeWidth={5} />
        <rect x={-106} y={366} width={212} height={18} fill="#FACC15" />
        <rect x={-86} y={268} width={172} height={58} fill="#DB2777" stroke="#831843" strokeWidth={5} />
        <rect x={-68} y={214} width={136} height={58} fill="#EC4899" stroke="#831843" strokeWidth={5} />
        {/* Choli blouse + seamless waist */}
        <rect x={-46} y={182} width={92} height={36} fill="#D49A6A" stroke="#18181B" strokeWidth={4} />
        <rect x={-52} y={114} width={104} height={74} fill="#E11D48" stroke="#881337" strokeWidth={5} />
        <line x1={-46} y1={182} x2={46} y2={182} stroke="#FACC15" strokeWidth={8} />
        {/* Raised arms */}
        <rect x={-96} y={66} width={34} height={78} fill="#D49A6A" stroke="#18181B" strokeWidth={4} transform={`rotate(-18 -78 124)`} />
        <rect x={62} y={66} width={34} height={78} fill="#D49A6A" stroke="#18181B" strokeWidth={4} transform={`rotate(18 78 124)`} />
        {/* Head */}
        <rect x={-52} y={8} width={104} height={104} fill="#D49A6A" stroke="#18181B" strokeWidth={5} />
        <rect x={-56} y={-2} width={112} height={34} fill="#18181B" />
        <circle cx={0} cy={40} r={6} fill="#DC2626" />
        <rect x={-28} y={50} width={12} height={18} fill="#18181B" />
        <rect x={16} y={50} width={12} height={18} fill="#18181B" />
        <path d="M -18 84 Q 0 98 18 84" stroke="#9A3412" strokeWidth={4} fill="none" />
        {/* Gold jhumkas */}
        <rect x={-64} y={60} width={12} height={24} fill="#FACC15" />
        <rect x={52} y={60} width={12} height={24} fill="#FACC15" />
      </g>
    </svg>
  );
};

export const NoirVoxelLyric: React.FC<NoirVoxelData> = ({
  title,
  artist,
  audioFile,
  lines,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const matchIdx = lines.findIndex((l) => t >= l.startSec && t < l.endSec);
  const resolvedIdx =
    matchIdx !== -1 ? matchIdx : t >= (lines[lines.length - 1]?.endSec ?? 0) ? lines.length - 1 : 0;
  const line = lines[resolvedIdx];
  const localFrame = Math.max(0, frame - Math.round((line?.startSec ?? 0) * fps));
  const enter = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 180 } });
  const progress = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const words = (line?.text ?? "").split(/\s+/);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#141416",
        fontFamily: DEVANAGARI_FONT,
        overflow: "hidden",
      }}
    >
      {/* Monochrome brick city / street backdrop */}
      {line?.scene === "heart_finale" ? (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          {/* Rotating overhead checkerboard dancefloor */}
          <g transform={`translate(540, 780) rotate(${t * 14})`}>
            {Array.from({ length: 10 }, (_, r) =>
              Array.from({ length: 10 }, (_, c) => {
                const dist = Math.hypot(r - 4.5, c - 4.5);
                if (dist > 4.9) return null;
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={(c - 5) * 56}
                    y={(r - 5) * 56}
                    width={56}
                    height={56}
                    fill={(r + c) % 2 === 0 ? "#E4E4E7" : "#27272A"}
                  />
                );
              })
            )}
          </g>
          {/* Glowing RED HEART of diyas around the dancefloor */}
          {HeartPoints.map((pt, i) => {
            const pulse = 0.72 + 0.28 * Math.sin(t * 5 + i * 0.5);
            return (
              <g key={i}>
                <circle cx={pt.x} cy={pt.y} r={34} fill="#EF4444" opacity={0.28 * pulse} />
                <circle cx={pt.x} cy={pt.y} r={13} fill="#EF4444" />
                <circle cx={pt.x} cy={pt.y} r={6} fill="#FEF08A" />
              </g>
            );
          })}
          {/* Floating red ember sparkles */}
          {Array.from({ length: 18 }, (_, i) => (
            <circle
              key={`e-${i}`}
              cx={160 + ((i * 197 + t * 40) % 760)}
              cy={1320 - ((i * 113 + t * 130) % 900)}
              r={4 + (i % 3) * 2}
              fill="#FB7185"
              opacity={0.75}
            />
          ))}
        </svg>
      ) : (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          {/* Monochrome brick wall texture */}
          <rect x={0} y={0} width={1080} height={1340} fill="#27272A" />
          {Array.from({ length: 16 }, (_, r) =>
            Array.from({ length: 10 }, (_, c) => (
              <rect
                key={`${r}-${c}`}
                x={c * 124 + (r % 2 === 0 ? 0 : -62)}
                y={r * 84}
                width={118}
                height={78}
                fill={(r + c) % 3 === 0 ? "#3F3F46" : "#323238"}
                stroke="#18181B"
                strokeWidth={4}
              />
            ))
          )}
          {/* Glowing grayscale street lamp boxes */}
          {[140, 940].map((lx, i) => (
            <g key={i}>
              <rect x={lx - 8} y={690} width={16} height={650} fill="#18181B" />
              <circle cx={lx} cy={660} r={88} fill="#FFFFFF" opacity={0.14} />
              <rect x={lx - 30} y={630} width={60} height={60} fill="#F4F4F5" stroke="#18181B" strokeWidth={5} />
            </g>
          ))}
          {/* Monochrome cobblestone sidewalk & curb */}
          <rect x={0} y={1340} width={1080} height={580} fill="#18181B" />
          {Array.from({ length: 14 }, (_, i) => (
            <rect
              key={`k-${i}`}
              x={i * 80}
              y={1340}
              width={80}
              height={34}
              fill={i % 2 === 0 ? "#E4E4E7" : "#18181B"}
            />
          ))}
          {/* Falling grayscale pixel snowflakes */}
          {Array.from({ length: 24 }, (_, i) => (
            <rect
              key={`s-${i}`}
              x={(i * 149 + Math.sin(t + i) * 20) % 1080}
              y={(i * 111 + t * 90) % 1920}
              width={10}
              height={10}
              fill="#FFFFFF"
              opacity={0.45}
            />
          ))}
          {/* Giant pixel-red question mark for question scene */}
          {line?.scene === "question" ? (
            <text
              x={190}
              y={640 + Math.sin(t * 4) * 14}
              fill="#EF4444"
              fontSize={220}
              fontWeight={900}
              style={{ filter: "drop-shadow(0 0 28px rgba(239,68,68,0.85))" }}
            >
              ?
            </text>
          ) : null}
        </svg>
      )}

      {/* Color-pop voxel couple */}
      {line?.scene !== "heart_finale" ? (
        <div
          style={{
            position: "absolute",
            bottom: 340,
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          <VoxelCouple t={t} />
        </div>
      ) : null}

      {audioFile?.trim() ? <Audio src={staticFile(audioFile.trim())} /> : null}

      {/* Top thin progress bar */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 80,
          right: 80,
          height: 5,
          backgroundColor: "rgba(255,255,255,0.22)",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            backgroundColor: "#EF4444",
          }}
        />
      </div>

      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 98,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "#F4F4F5",
        }}
      >
        <span style={{ fontSize: 26, fontWeight: 800, letterSpacing: 3 }}>{title}</span>
        <span style={{ fontSize: 22, color: "#EF4444", fontWeight: 700, letterSpacing: 2 }}>
          ● {artist}
        </span>
      </div>

      {/* Giant pixel-pop Devanagari lyrics */}
      {line ? (
        <div
          style={{
            position: "absolute",
            top: line.scene === "heart_finale" ? 1320 : 300,
            left: 64,
            right: 64,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 24,
            textAlign: "center",
            opacity: enter,
            transform: `scale(${interpolate(enter, [0, 1], [1.18, 1])})`,
          }}
        >
          {words.map((w, i) => {
            const isAccent = line.accentWord && w.includes(line.accentWord);
            return (
              <span
                key={`${i}-${w}`}
                style={{
                  fontSize: 104,
                  fontWeight: 900,
                  lineHeight: 1.15,
                  color: isAccent ? "#EF4444" : "#F4F4F5",
                  WebkitTextStroke: "8px #09090B",
                  paintOrder: "stroke fill",
                  textShadow: isAccent
                    ? "0 0 36px rgba(239,68,68,0.85), 0 10px 0 #09090B"
                    : "0 10px 0 #09090B",
                }}
              >
                {w}
              </span>
            );
          })}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
