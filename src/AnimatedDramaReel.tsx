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

export type AnimatedDramaScene = {
  id: string;
  sceneType: "doorway" | "mediation" | "jewellery_box" | "sofa" | "cutting_chai";
  startSec: number;
  endSec: number;
  caption: string;
  narration?: string;
};

export type AnimatedDramaData = {
  partBadge: string;
  subBadge: string;
  handle: string;
  fps: number;
  width: number;
  height: number;
  audioFile: string;
  scenes: AnimatedDramaScene[];
};

const FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif';

export function getAnimatedDramaDurationInFrames(data: AnimatedDramaData): number {
  const fps = data.fps || 30;
  const lastEnd = data.scenes.length > 0 ? data.scenes[data.scenes.length - 1].endSec : 28;
  return Math.max(1, Math.round(lastEnd * fps));
}

const CartoonChar: React.FC<{
  x: number;
  y: number;
  outfit: string;
  isFemale?: boolean;
  glasses?: boolean;
  talking: boolean;
  scale?: number;
}> = ({ x, y, outfit, isFemale = false, glasses = false, talking, scale = 1 }) => {
  const mouthOpen = talking ? 14 : 5;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Shoulders/outfit */}
      <path d="M -82 180 Q -76 80 0 74 Q 76 80 82 180 L 76 340 L -76 340 Z" fill={outfit} stroke="#140F0A" strokeWidth={10} strokeLinejoin="round" />
      {isFemale ? (
        <path d="M -60 90 L 58 290 L 22 330 L -76 140 Z" fill="#FACC15" opacity={0.6} />
      ) : (
        <rect x={-14} y={96} width={28} height={190} fill="#FFFFFF" stroke="#140F0A" strokeWidth={6} />
      )}
      {/* Round bold-outlined cartoon head */}
      <circle cx={0} cy={0} r={86} fill="#F2B880" stroke="#140F0A" strokeWidth={10} />
      {/* Hair */}
      {isFemale ? (
        <path d="M -88 12 Q -84 -92 0 -92 Q 84 -92 88 12 L 86 38 L 62 -14 Q 0 -36 -62 -14 L -86 38 Z" fill="#18141A" stroke="#140F0A" strokeWidth={6} />
      ) : (
        <path d="M -86 -8 Q -84 -94 0 -94 Q 84 -94 86 -8 Q 48 -46 -48 -46 Z" fill="#18141A" stroke="#140F0A" strokeWidth={6} />
      )}
      {isFemale ? <circle cx={0} cy={-30} r={8} fill="#DC2626" /> : null}
      {/* Eyes + sleepy heavy eyelids matching reference style */}
      <ellipse cx={-30} cy={-4} rx={14} ry={10} fill="#140F0A" />
      <ellipse cx={30} cy={-4} rx={14} ry={10} fill="#140F0A" />
      <path d="M -48 -24 L -14 -20" stroke="#140F0A" strokeWidth={7} strokeLinecap="round" />
      <path d="M 14 -20 L 48 -24" stroke="#140F0A" strokeWidth={7} strokeLinecap="round" />
      {glasses ? (
        <g fill="none" stroke="#140F0A" strokeWidth={6}>
          <circle cx={-30} cy={-4} r={24} />
          <circle cx={30} cy={-4} r={24} />
          <line x1={-6} y1={-4} x2={6} y2={-4} />
        </g>
      ) : null}
      {/* Talking mouth */}
      <ellipse cx={0} cy={40} rx={16} ry={mouthOpen} fill="#7F1D1D" stroke="#140F0A" strokeWidth={6} />
    </g>
  );
};

const SceneSet: React.FC<{ scene: AnimatedDramaScene; t: number; localProgress: number }> = ({
  scene,
  t,
  localProgress,
}) => {
  const talking = Math.sin(t * 14) > 0;
  const zoom = 1 + localProgress * 0.05;

  if (scene.sceneType === "doorway") {
    return (
      <AbsoluteFill style={{ backgroundColor: "#4A6F91", overflow: "hidden" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ transform: `scale(${zoom})` }}>
          <rect x={0} y={1180} width={1080} height={740} fill="#7F1D1D" />
          {/* Warm glowing open door */}
          <rect x={340} y={320} width={440} height={920} fill="#FBBF24" stroke="#3B1D0A" strokeWidth={28} />
          <rect x={340} y={320} width={440} height={920} fill="url(#doorGlow)" opacity={0.8} />
          {/* Character entering */}
          <CartoonChar x={720} y={920} outfit="#3B82F6" glasses talking={talking} scale={1.55} />
        </svg>
      </AbsoluteFill>
    );
  }

  if (scene.sceneType === "mediation") {
    return (
      <AbsoluteFill style={{ backgroundColor: "#C5B48E", overflow: "hidden" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ transform: `scale(${zoom})` }}>
          <rect x={540} y={400} width={540} height={120} fill="#5C1D1D" />
          <text x={810} y={478} textAnchor="middle" fill="#FEF3C7" fontSize={44} fontWeight={800}>
            MEDIATION ROOM
          </text>
          <CartoonChar x={540} y={840} outfit="#1E293B" talking={talking} scale={1.35} />
          {/* Wooden table */}
          <rect x={0} y={1080} width={1080} height={840} fill="#78350F" stroke="#291505" strokeWidth={12} />
          {/* Notice paper */}
          <rect x={440} y={1140} width={220} height={130} fill="#FFFFFF" stroke="#1E293B" strokeWidth={4} transform="rotate(-6 550 1205)" />
          <line x1={470} y1={1178} x2={610} y2={1166} stroke="#DC2626" strokeWidth={8} />
          <line x1={474} y1={1208} x2={600} y2={1198} stroke="#64748B" strokeWidth={5} />
        </svg>
      </AbsoluteFill>
    );
  }

  if (scene.sceneType === "jewellery_box") {
    return (
      <AbsoluteFill style={{ backgroundColor: "#9A3E0A", overflow: "hidden" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ transform: `scale(${zoom})` }}>
          {/* Wood slats */}
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1={0} y1={i * 170} x2={1080} y2={i * 170 + 60} stroke="#451A03" strokeWidth={8} />
          ))}
          {/* Red velvet box close-up */}
          <g transform={`translate(540, 860) rotate(-6) scale(${1 + Math.sin(t * 2) * 0.02})`}>
            <rect x={-230} y={-130} width={460} height={260} rx={36} fill="#991B1B" stroke="#450A0A" strokeWidth={12} />
            <rect x={-230} y={-130} width={460} height={180} rx={32} fill="#DC2626" />
            <text x={0} y={-20} textAnchor="middle" fill="#FDE047" fontSize={40} fontWeight={900} letterSpacing={2}>
              SONA JEWELLERS
            </text>
          </g>
        </svg>
      </AbsoluteFill>
    );
  }

  if (scene.sceneType === "sofa") {
    return (
      <AbsoluteFill style={{ backgroundColor: "#9F4C4C", overflow: "hidden" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ transform: `scale(${zoom})` }}>
          {/* Framed abstract art */}
          <rect x={280} y={320} width={520} height={310} fill="#E5C07B" stroke="#78350F" strokeWidth={18} />
          <circle cx={450} cy={470} r={80} fill="#DC2626" />
          <circle cx={590} cy={450} r={70} fill="#0F766E" />
          <circle cx={530} cy={510} r={54} fill="#1E293B" />
          {/* Purple sofa */}
          <rect x={80} y={880} width={920} height={340} rx={48} fill="#5B21B6" stroke="#2E1065" strokeWidth={12} />
          <rect x={120} y={960} width={150} height={160} rx={24} fill="#F59E0B" stroke="#140F0A" strokeWidth={6} />
          <rect x={810} y={960} width={150} height={160} rx={24} fill="#EC4899" stroke="#140F0A" strokeWidth={6} />
          <CartoonChar x={540} y={840} outfit="#EC4899" isFemale talking={talking} scale={1.28} />
          {/* Camera viewfinder corners */}
          <g stroke="#FFFFFF" strokeWidth={10} fill="none">
            <path d="M 110 620 L 110 520 L 210 520" />
            <path d="M 870 520 L 970 520 L 970 620" />
            <path d="M 110 1200 L 110 1300 L 210 1300" />
            <path d="M 870 1300 L 970 1300 L 970 1200" />
          </g>
        </svg>
      </AbsoluteFill>
    );
  }

  // cutting_chai cafe finale
  return (
    <AbsoluteFill style={{ backgroundColor: "#F97316", overflow: "hidden" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ transform: `scale(${zoom})` }}>
        {/* Ceiling */}
        <rect x={0} y={0} width={1080} height={390} fill="#451A03" />
        {/* Warm hanging bulbs cleanly above signboard */}
        {[260, 540, 820].map((bx, i) => (
          <g key={i}>
            <line x1={bx} y1={390} x2={bx} y2={535} stroke="#1C0C03" strokeWidth={5} />
            <circle cx={bx} cy={535} r={42} fill="#FEF08A" opacity={0.34} />
            <circle cx={bx} cy={535} r={15} fill="#FFFBEB" />
          </g>
        ))}
        {/* Signboard */}
        <rect x={280} y={635} width={520} height={92} rx={12} fill="#1E293B" stroke="#0F172A" strokeWidth={8} />
        <text x={540} y={696} textAnchor="middle" fill="#FFFFFF" fontSize={44} fontWeight={900} letterSpacing={2}>
          CUTTING CHAI
        </text>
        {/* Background shelf with tea jars cleanly below signboard */}
        <rect x={110} y={825} width={860} height={14} fill="#78350F" stroke="#1C0C03" strokeWidth={4} />
        {["#EF4444", "#FACC15", "#22C55E", "#3B82F6", "#A855F7", "#FDE68A"].map((c, i) => (
          <rect key={i} x={155 + i * 130} y={773} width={44} height={52} rx={8} fill={c} stroke="#140F0A" strokeWidth={4} />
        ))}
        {/* Cafe wooden floor */}
        <rect x={0} y={1330} width={1080} height={590} fill="#7C2D12" />
        {/* Wooden chairs behind characters */}
        <rect x={155} y={1080} width={30} height={270} fill="#451A03" stroke="#140F0A" strokeWidth={5} />
        <rect x={895} y={1080} width={30} height={270} fill="#451A03" stroke="#140F0A" strokeWidth={5} />
        {/* Two characters */}
        <CartoonChar x={260} y={965} outfit="#3B82F6" glasses talking={talking} scale={1.15} />
        <CartoonChar x={820} y={965} outfit="#047857" isFemale talking={!talking} scale={1.15} />
        {/* Cafe table + checkered chessboard */}
        <rect x={524} y={1240} width={32} height={250} fill="#1C0C03" />
        <ellipse cx={540} cy={1210} rx={215} ry={46} fill="#451A03" stroke="#1C0C03" strokeWidth={8} />
        <g transform="translate(450, 1178)">
          <rect x={0} y={0} width={180} height={36} fill="#78350F" stroke="#140F0A" strokeWidth={5} />
          {Array.from({ length: 6 }, (_, c) => (
            <rect key={c} x={6 + c * 28} y={6} width={28} height={24} fill={c % 2 === 0 ? "#FEF3C7" : "#451A03"} />
          ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const AnimatedDramaReel: React.FC<AnimatedDramaData> = ({
  partBadge,
  subBadge,
  handle,
  audioFile,
  scenes,
}) => {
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
    config: { damping: 16, stiffness: 180 },
  });

  return (
    <AbsoluteFill style={{ fontFamily: FONT, overflow: "hidden" }}>
      {scene ? <SceneSet scene={scene} t={t} localProgress={localProgress} /> : null}
      {audioFile?.trim() ? <Audio src={staticFile(audioFile.trim())} /> : null}

      {/* Top centered PART X / Y badge */}
      <div
        style={{
          position: "absolute",
          top: 110,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            padding: "16px 40px",
            borderRadius: 24,
            backgroundColor: "rgba(18, 16, 14, 0.92)",
            border: "4px solid #FACC15",
            textAlign: "center",
            boxShadow: "0 12px 28px rgba(0,0,0,0.45)",
          }}
        >
          <div style={{ color: "#FFFFFF", fontSize: 40, fontWeight: 900, letterSpacing: 1 }}>
            {partBadge}
          </div>
          <div style={{ color: "#FACC15", fontSize: 22, fontWeight: 800, letterSpacing: 2 }}>
            {subBadge}
          </div>
        </div>
        <div
          style={{
            color: "rgba(255,255,255,0.88)",
            fontSize: 22,
            fontWeight: 700,
            textShadow: "0 2px 6px rgba(0,0,0,0.65)",
          }}
        >
          {handle}
        </div>
      </div>

      {/* Crisp bottom caption */}
      {scene ? (
        <div
          style={{
            position: "absolute",
            bottom: 290,
            left: 72,
            right: 72,
            display: "flex",
            justifyContent: "center",
            opacity: capIn,
            transform: `translateY(${interpolate(capIn, [0, 1], [20, 0])}px)`,
          }}
        >
          <div
            style={{
              padding: "20px 32px",
              borderRadius: 20,
              backgroundColor: "rgba(12, 10, 8, 0.86)",
              border: "2px solid rgba(250, 204, 21, 0.55)",
              color: "#FFFFFF",
              fontSize: 38,
              fontWeight: 800,
              textAlign: "center",
              lineHeight: 1.32,
            }}
          >
            {scene.caption}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
