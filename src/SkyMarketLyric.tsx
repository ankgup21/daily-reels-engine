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

export type SkyMarketLine = {
  startSec: number;
  endSec: number;
  scene: "bazaar" | "moon_pour" | "rooftop_girl" | "rooftop_boy" | "duet";
  text: string;
  subText?: string;
};

export type SkyMarketData = {
  title: string;
  artist: string;
  fps: number;
  width: number;
  height: number;
  audioFile: string;
  lines: SkyMarketLine[];
};

const SERIF_FONT = 'Georgia, "Noto Serif Devanagari", "Kohinoor Devanagari", serif';
const SANS_FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", "Kohinoor Devanagari", sans-serif';

export function getSkyMarketDurationInFrames(data: SkyMarketData): number {
  const fps = data.fps || 30;
  const lastEnd = data.lines.length > 0 ? data.lines[data.lines.length - 1].endSec : 19;
  return Math.max(1, Math.round(lastEnd * fps));
}

const STARS = Array.from({ length: 42 }, (_, i) => ({
  x: ((i * 197 + 83) % 1000) + 40,
  y: ((i * 269 + 41) % 1180) + 30,
  r: 2 + (i % 3) * 1.5,
  twinkleOffset: i * 0.7,
  isCross: i % 5 === 0,
}));

const StarfieldSky: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0D1230 0%, #1C2356 46%, #2F336E 78%, #1A1A3D 100%)",
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {/* Layered translucent midnight clouds */}
        <path
          d={`M ${-80 + Math.sin(t * 0.25) * 24} 380 Q 120 310 290 365 Q 430 330 560 390 Q 720 345 920 395 L 1180 420 L 1180 510 L -80 510 Z`}
          fill="rgba(118, 128, 196, 0.16)"
        />
        <path
          d={`M ${-60 - Math.sin(t * 0.2) * 20} 1020 Q 180 960 390 1015 Q 600 940 840 1005 Q 980 970 1160 1020 L 1160 1130 L -60 1130 Z`}
          fill="rgba(148, 152, 214, 0.13)"
        />

        {/* Twinkling stars */}
        {STARS.map((s, i) => {
          const pulse = 0.45 + 0.55 * Math.sin(t * 2.2 + s.twinkleOffset);
          if (s.isCross) {
            const len = (s.r * 3.2) * (0.75 + 0.35 * pulse);
            return (
              <g key={i} opacity={pulse} transform={`translate(${s.x}, ${s.y})`}>
                <path
                  d={`M 0 ${-len} Q 0 0 ${len} 0 Q 0 0 0 ${len} Q 0 0 ${-len} 0 Q 0 0 0 ${-len}`}
                  fill="#FFFBEB"
                />
              </g>
            );
          }
          return (
            <circle
              key={i}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill={i % 4 === 0 ? "#FDE68A" : "#E0E7FF"}
              opacity={pulse}
            />
          );
        })}

        {/* Warm distant firefly bokeh */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const fx = 140 + i * 165 + Math.sin(t * 0.7 + i * 1.4) * 32;
          const fy = 420 + (i % 3) * 220 + Math.cos(t * 0.6 + i) * 28;
          return (
            <circle
              key={`b-${i}`}
              cx={fx}
              cy={fy}
              r={10 + (i % 2) * 8}
              fill="#FCD34D"
              opacity={0.14 + 0.1 * Math.sin(t * 1.8 + i)}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

const CloudStall: React.FC<{
  x: number;
  y: number;
  sign: string;
  awningColor: string;
  jarColors: string[];
}> = ({ x, y, sign, awningColor, jarColors }) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Wooden stall frame */}
    <rect x={0} y={0} width={220} height={240} rx={8} fill="#3E2A23" stroke="#1E1418" strokeWidth={5} />
    <rect x={14} y={56} width={192} height={116} fill="#2A1D24" />
    {/* Counter */}
    <rect x={-6} y={170} width={232} height={70} rx={6} fill="#6B4226" stroke="#1E1418" strokeWidth={5} />
    <rect x={10} y={184} width={200} height={42} rx={4} fill="#52311C" />
    {/* Signboard */}
    <rect x={28} y={-24} width={164} height={40} rx={6} fill="#991B1B" stroke="#FDE68A" strokeWidth={3} />
    <text
      x={110}
      y={4}
      textAnchor="middle"
      fill="#FEF3C7"
      fontSize={24}
      fontWeight={700}
      fontFamily={SANS_FONT}
    >
      {sign}
    </text>
    {/* Striped awning */}
    {Array.from({ length: 8 }, (_, i) => (
      <path
        key={i}
        d={`M ${i * 27.5} 18 L ${(i + 1) * 27.5} 18 L ${(i + 1) * 27.5} 56 Q ${i * 27.5 + 13.75} 70 ${i * 27.5} 56 Z`}
        fill={i % 2 === 0 ? awningColor : "#FEF3C7"}
      />
    ))}
    {/* Glowing bottles / jars inside */}
    {jarColors.map((col, i) => (
      <g key={i} transform={`translate(${32 + i * 52}, 96)`}>
        <circle cx={22} cy={38} r={24} fill={col} opacity={0.22} />
        <rect x={8} y={18} width={28} height={38} rx={10} fill={col} stroke="#FEF3C7" strokeWidth={2} />
        <rect x={14} y={10} width={16} height={10} rx={3} fill="#D97706" />
        <circle cx={18} cy={30} r={4} fill="#FFFFFF" opacity={0.65} />
      </g>
    ))}
  </g>
);

const SkyBoy: React.FC<{ x: number; y: number; armUp?: boolean; scale?: number; facing?: number }> = ({
  x,
  y,
  armUp = false,
  scale = 1,
  facing = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale * facing}, ${scale})`}>
    {/* Legs */}
    <rect x={-18} y={138} width={16} height={68} rx={7} fill="#E2E8F0" />
    <rect x={4} y={138} width={16} height={68} rx={7} fill="#CBD5E1" />
    {/* Kurta */}
    <path d="M -28 48 L 28 48 L 36 146 L -36 146 Z" fill="#DBEAFE" />
    {/* Navy waistcoat */}
    <path d="M -26 48 L -4 48 L -4 128 L -30 128 Z" fill="#1E293B" />
    <path d="M 4 48 L 26 48 L 30 128 L 4 128 Z" fill="#1E293B" />
    <circle cx={12} cy={70} r={3} fill="#FDE68A" />
    <circle cx={12} cy={92} r={3} fill="#FDE68A" />
    {/* Head */}
    <circle cx={0} cy={14} r={28} fill="#C68B59" />
    <path d="M -28 12 Q -26 -22 6 -20 Q 30 -18 28 6 Q 10 -4 -10 0 Q -20 4 -28 12 Z" fill="#1E1B24" />
    <circle cx={14} cy={12} r={3.2} fill="#1E1B24" />
    {/* Arm */}
    {armUp ? (
      <path d="M -18 62 Q -52 24 -12 -6" stroke="#DBEAFE" strokeWidth={18} strokeLinecap="round" fill="none" />
    ) : (
      <path d="M 22 60 Q 38 96 24 124" stroke="#DBEAFE" strokeWidth={18} strokeLinecap="round" fill="none" />
    )}
  </g>
);

const RooftopGirl: React.FC<{ x: number; y: number; t: number; scale?: number }> = ({
  x,
  y,
  t,
  scale = 1,
}) => {
  const glow = 0.72 + 0.28 * Math.sin(t * 3.0);
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Flowing pink dupatta */}
      <path
        d={`M 18 52 Q ${98 + Math.sin(t * 2) * 14} 118 ${128 + Math.sin(t * 1.8) * 18} 320 L 66 320 Q 52 175 4 70 Z`}
        fill="#DB2777"
      />
      {/* Yellow kurta */}
      <path d="M -42 54 L 38 54 L 58 310 L -64 310 Z" fill="#FACC15" />
      <path d="M -42 54 L 18 54 L 40 205 L -10 205 Z" fill="#F59E0B" opacity={0.35} />
      {/* Pink dupatta sash */}
      <path d="M -28 54 L 36 168 L 12 184 L -48 72 Z" fill="#BE185D" />
      {/* Braid */}
      <path
        d={`M 24 18 Q 52 110 ${46 + Math.sin(t * 2) * 6} 260`}
        stroke="#1E1622"
        strokeWidth={22}
        strokeLinecap="round"
        fill="none"
      />
      {/* Head profile */}
      <circle cx={-8} cy={8} r={46} fill="#D49A6A" />
      <path d="M -28 -36 Q 42 -48 44 20 Q 20 34 8 28 Q 10 -14 -36 -18 Z" fill="#1E1622" />
      {/* Bindi */}
      <circle cx={-48} cy={0} r={4.5} fill="#DC2626" />
      {/* Eye */}
      <ellipse cx={-30} cy={2} rx={7} ry={4} fill="#1E1622" />
      {/* Soft smile */}
      <path d="M -48 26 Q -38 34 -30 28" stroke="#9A3412" strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* Glowing crescent moon jhumka earring */}
      <g transform={`translate(${8}, ${34})`} opacity={glow}>
        <circle cx={0} cy={12} r={34} fill="#FEF9C3" opacity={0.32} />
        <path
          d="M -14 0 A 18 18 0 1 0 16 0 A 13 13 0 1 1 -14 0 Z"
          fill="#FFFFFF"
          stroke="#FDE68A"
          strokeWidth={2}
        />
        <line x1={-8} y1={22} x2={-8} y2={38} stroke="#FFFFFF" strokeWidth={2.5} />
        <line x1={0} y1={25} x2={0} y2={42} stroke="#FFFFFF" strokeWidth={2.5} />
        <line x1={8} y1={22} x2={8} y2={38} stroke="#FFFFFF" strokeWidth={2.5} />
      </g>
      {/* Extended arm with colorful bangles */}
      <path
        d={`M -34 90 Q -92 145 ${-132} ${190 + Math.sin(t * 2) * 8}`}
        stroke="#FACC15"
        strokeWidth={30}
        strokeLinecap="round"
        fill="none"
      />
      <circle cx={-136} cy={196 + Math.sin(t * 2) * 8} r={16} fill="#D49A6A" />
      {[-124, -118, -112].map((bx, i) => (
        <line
          key={i}
          x1={bx}
          y1={170 + Math.sin(t * 2) * 8}
          x2={bx + 14}
          y2={198 + Math.sin(t * 2) * 8}
          stroke={["#EC4899", "#22C55E", "#FDE047"][i]}
          strokeWidth={6}
        />
      ))}
    </g>
  );
};

const SceneVisual: React.FC<{ scene: SkyMarketLine["scene"]; t: number }> = ({ scene, t }) => {
  if (scene === "bazaar") {
    return (
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {/* Rope ladder descending from cloud island */}
        {Array.from({ length: 12 }, (_, i) => (
          <line
            key={i}
            x1={230}
            y1={980 + i * 38}
            x2={278}
            y2={980 + i * 38}
            stroke="#FBBF24"
            strokeWidth={5}
            opacity={0.7}
          />
        ))}
        <line x1={230} y1={960} x2={230} y2={1430} stroke="#D97706" strokeWidth={5} opacity={0.8} />
        <line x1={278} y1={960} x2={278} y2={1430} stroke="#D97706" strokeWidth={5} opacity={0.8} />

        {/* Bunting string */}
        <path d="M 160 660 Q 540 725 940 650" stroke="#FDE68A" strokeWidth={3} fill="none" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => {
          const fx = 185 + i * 70;
          const fy = 668 + Math.sin((i / 10) * Math.PI) * 32;
          return (
            <polygon
              key={i}
              points={`${fx},${fy} ${fx + 28},${fy + 4} ${fx + 14},${fy + 38}`}
              fill={["#EF4444", "#FACC15", "#22C55E", "#38BDF8"][i % 4]}
            />
          );
        })}

        {/* Floating stalls */}
        <CloudStall x={250} y={705} sign="तारे" awningColor="#E11D48" jarColors={["#FACC15", "#38BDF8", "#F472B6"]} />
        <CloudStall x={495} y={705} sign="चूड़ियाँ" awningColor="#16A34A" jarColors={["#F97316", "#A855F7", "#FDE047"]} />
        <CloudStall x={740} y={705} sign="इत्र" awningColor="#2563EB" jarColors={["#2DD4BF", "#F43F5E", "#60A5FA"]} />

        <SkyBoy x={188} y={740 + Math.sin(t * 1.6) * 4} scale={0.98} />

        {/* Fluffy cloud island base */}
        <g transform={`translate(0, ${Math.sin(t * 0.9) * 8})`}>
          <path
            d="M 120 960 Q 190 915 280 945 Q 370 905 470 945 Q 570 905 680 945 Q 780 910 880 945 Q 960 920 1005 975 Q 990 1085 880 1105 Q 730 1150 560 1125 Q 380 1160 220 1110 Q 120 1085 120 960 Z"
            fill="#CBD5E1"
          />
          <path
            d="M 140 960 Q 210 925 300 950 Q 400 915 500 950 Q 600 918 700 952 Q 800 922 900 954 Q 950 936 985 980 Q 940 1015 820 1018 Q 540 1035 160 1010 Z"
            fill="#F8FAFC"
          />
        </g>
      </svg>
    );
  }

  if (scene === "moon_pour") {
    const moonY = 580 + Math.sin(t * 1.2) * 14;
    const streamOffset = (t * 240) % 60;
    return (
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {/* Star string holding the moon */}
        <line x1={540} y1={240} x2={540} y2={moonY - 120} stroke="#FEF9C3" strokeWidth={4} />
        <polygon points="540,210 552,240 582,246 556,264 562,292 540,276 518,292 524,264 498,246 528,240" fill="#FEF9C3" />

        {/* Glowing giant moon */}
        <circle cx={540} cy={moonY} r={215} fill="#FEF9C3" opacity={0.18} />
        <circle cx={540} cy={moonY} r={148} fill="#FEFCE8" stroke="#FDE68A" strokeWidth={4} />
        <circle cx={492} cy={moonY - 36} r={26} fill="#E5E7EB" opacity={0.55} />
        <circle cx={596} cy={moonY + 24} r={20} fill="#E5E7EB" opacity={0.55} />
        <circle cx={520} cy={moonY + 58} r={14} fill="#E5E7EB" opacity={0.55} />

        {/* Liquid silver moonlight pouring down */}
        <path
          d={`M 684 ${moonY + 42} Q 748 ${moonY + 260} 700 1320`}
          stroke="#FFFFFF"
          strokeWidth={14}
          strokeLinecap="round"
          fill="none"
          opacity={0.9}
        />
        <path
          d={`M 684 ${moonY + 42} Q 748 ${moonY + 260} 700 1320`}
          stroke="#FEF9C3"
          strokeWidth={34}
          strokeLinecap="round"
          fill="none"
          opacity={0.25}
        />
        <circle cx={700} cy={1320} r={20 + Math.sin(t * 6) * 8} fill="#FFFFFF" opacity={0.85} />
        {[0, 1, 2, 3].map((i) => (
          <circle
            key={i}
            cx={690 + (i % 2) * 28}
            cy={740 + ((i * 150 + streamOffset * 3) % 560)}
            r={6}
            fill="#FEF9C3"
          />
        ))}

        {/* Golden stall & boy */}
        <CloudStall x={180} y={840} sign="सुनार" awningColor="#D97706" jarColors={["#FDE047", "#F59E0B", "#FEF3C7"]} />
        <SkyBoy x={455} y={830} armUp scale={1.08} />
        {/* Cloud ledge */}
        <path
          d="M 80 1075 Q 250 1040 440 1075 Q 600 1048 720 1090 Q 670 1190 420 1200 Q 170 1205 80 1075 Z"
          fill="#E2E8F0"
        />
      </svg>
    );
  }

  if (scene === "rooftop_girl") {
    return (
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {/* Overhead power lines */}
        <path d="M -40 460 Q 520 560 1140 390" stroke="#0F172A" strokeWidth={6} fill="none" />
        <path d="M -40 530 Q 540 620 1140 470" stroke="#0F172A" strokeWidth={4} fill="none" />
        {/* Distant city skyline */}
        <path d="M 0 1180 L 0 920 L 160 920 L 160 1000 L 290 1000 L 290 880 L 420 880 L 420 1020 L 660 1020 L 660 910 L 840 910 L 840 990 L 1080 990 L 1080 1180 Z" fill="#1E1B4B" opacity={0.85} />
        {/* Girl on rooftop */}
        <RooftopGirl x={580} y={860} t={t} scale={1.65} />
        {/* Rooftop parapet */}
        <rect x={0} y={1320} width={1080} height={600} fill="#312E59" />
        <rect x={0} y={1300} width={1080} height={32} fill="#64748B" />
      </svg>
    );
  }

  if (scene === "rooftop_boy") {
    return (
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <path d="M -40 480 Q 540 590 1140 410" stroke="#0F172A" strokeWidth={6} fill="none" />
        <path d="M 0 1180 L 0 950 L 180 950 L 180 880 L 360 880 L 360 1020 L 680 1020 L 680 910 L 900 910 L 900 1010 L 1080 1010 L 1080 1180 Z" fill="#1E1B4B" opacity={0.85} />
        {/* Balcony rooftop ledge */}
        <SkyBoy x={520} y={910} armUp scale={2.05} />
        <rect x={280} y={1180} width={480} height={420} fill="#473A5C" stroke="#1E1B3A" strokeWidth={6} />
        <rect x={256} y={1160} width={528} height={32} fill="#706187" />
        {/* Marigold plant pot */}
        <polygon points="330,1160 390,1160 378,1105 342,1105" fill="#9A3412" />
        <circle cx={360} cy={1080} r={22} fill="#FACC15" />
        <circle cx={360} cy={1080} r={9} fill="#EA580C" />
      </svg>
    );
  }

  // duet finale
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <circle cx={540} cy={620} r={240} fill="#FEF9C3" opacity={0.12} />
      <circle cx={540} cy={620} r={140} fill="#FEFCE8" opacity={0.92} />
      <path d="M 0 1280 L 0 1020 L 240 1020 L 240 1120 L 430 1120 L 430 960 L 660 960 L 660 1100 L 860 1100 L 860 1000 L 1080 1000 L 1080 1280 Z" fill="#1E1B4B" />
      {/* Glowing silver thread linking both rooftops */}
      <path
        d={`M 300 940 Q 540 ${840 + Math.sin(t * 2) * 18} 760 940`}
        stroke="#FEF9C3"
        strokeWidth={4}
        strokeDasharray="10 10"
        fill="none"
        opacity={0.85}
      />
      <SkyBoy x={270} y={960} scale={1.55} />
      <RooftopGirl x={770} y={920} t={t} scale={1.32} />
      <rect x={0} y={1280} width={1080} height={640} fill="#2B244D" />
      <rect x={0} y={1260} width={1080} height={28} fill="#64748B" />
    </svg>
  );
};

export const SkyMarketLyric: React.FC<SkyMarketData> = ({ title, artist, audioFile, lines }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const activeIdx = Math.max(
    0,
    lines.findIndex((l) => t >= l.startSec && t < l.endSec)
  );
  const resolvedIdx =
    lines.findIndex((l) => t >= l.startSec && t < l.endSec) !== -1
      ? activeIdx
      : t >= (lines[lines.length - 1]?.endSec ?? 0)
        ? lines.length - 1
        : 0;
  const line = lines[resolvedIdx];
  const localFrame = Math.max(0, frame - Math.round((line?.startSec ?? 0) * fps));
  const textIn = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 110 } });
  const progress = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", fontFamily: SANS_FONT }}>
      <StarfieldSky />
      {line ? <SceneVisual scene={line.scene} t={t} /> : null}
      {audioFile?.trim() ? <Audio src={staticFile(audioFile.trim())} /> : null}

      {/* Subtle top progress bar */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 80,
          right: 80,
          height: 4,
          borderRadius: 99,
          backgroundColor: "rgba(255,255,255,0.18)",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            borderRadius: 99,
            background: "linear-gradient(90deg, #FDE68A, #F472B6)",
          }}
        />
      </div>

      {/* Top poetic header inside safe zone */}
      <div
        style={{
          position: "absolute",
          top: 110,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 6,
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: 4,
            color: "#FDE68A",
            fontWeight: 700,
            textTransform: "uppercase",
            opacity: 0.9,
          }}
        >
          ✦ {title} ✦
        </div>
        <div style={{ fontSize: 20, color: "rgba(226,232,240,0.7)", letterSpacing: 1 }}>
          {artist}
        </div>
      </div>

      {/* Poetic lyric caption inside bottom safe zone */}
      {line ? (
        <div
          style={{
            position: "absolute",
            bottom: 260,
            left: 76,
            right: 76,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 16,
            opacity: textIn,
            transform: `translateY(${interpolate(textIn, [0, 1], [32, 0])}px)`,
          }}
        >
          <div
            style={{
              padding: "24px 36px",
              borderRadius: 28,
              backgroundColor: "rgba(13, 18, 48, 0.72)",
              border: "1.5px solid rgba(253, 230, 138, 0.42)",
              boxShadow: "0 18px 60px rgba(0,0,0,0.5)",
            }}
          >
            <div
              style={{
                fontFamily: SERIF_FONT,
                fontSize: 52,
                fontWeight: 700,
                lineHeight: 1.32,
                color: "#FEFCE8",
                textShadow: "0 0 28px rgba(253, 230, 138, 0.45)",
              }}
            >
              {line.text}
            </div>
            {line.subText ? (
              <div
                style={{
                  marginTop: 12,
                  fontSize: 28,
                  fontStyle: "italic",
                  color: "#FDE68A",
                  opacity: 0.92,
                }}
              >
                {line.subText}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
