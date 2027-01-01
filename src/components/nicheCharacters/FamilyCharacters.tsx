import React from "react";

export type FamilyMood = "calm" | "shocked" | "stern" | "worried" | "whisper";

const SkinDefs: React.FC = () => (
  <defs>
    <linearGradient id="fmSkinWarm" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#E9B890" />
      <stop offset="65%" stopColor="#D4956B" />
      <stop offset="100%" stopColor="#B8764C" />
    </linearGradient>
    <linearGradient id="fmSkinElder" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#DFB28C" />
      <stop offset="100%" stopColor="#B88259" />
    </linearGradient>
    <linearGradient id="fmMaroonSari" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#8F1D2C" />
      <stop offset="55%" stopColor="#6B101D" />
      <stop offset="100%" stopColor="#3B0710" />
    </linearGradient>
    <linearGradient id="fmMustardSari" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#FCD34D" />
      <stop offset="65%" stopColor="#EAB308" />
      <stop offset="100%" stopColor="#B45309" />
    </linearGradient>
    <linearGradient id="fmKurtaCream" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#F8F4EC" />
      <stop offset="100%" stopColor="#D4C7B0" />
    </linearGradient>
    <linearGradient id="fmNavyVest" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#334155" />
      <stop offset="100%" stopColor="#0F172A" />
    </linearGradient>
    <linearGradient id="fmGold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#FEF08A" />
      <stop offset="55%" stopColor="#EAB308" />
      <stop offset="100%" stopColor="#A16207" />
    </linearGradient>
    <linearGradient id="fmGhost" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#CBD5E1" stopOpacity="0.92" />
      <stop offset="65%" stopColor="#64748B" stopOpacity="0.72" />
      <stop offset="100%" stopColor="#1E293B" stopOpacity="0.1" />
    </linearGradient>
  </defs>
);

const ExpressiveFace: React.FC<{
  mood: FamilyMood;
  skinId: string;
  hairColor?: string;
  silverStreaks?: boolean;
  bindi?: boolean;
  glasses?: boolean;
  mustache?: boolean;
  ageLines?: boolean;
  lipColor?: string;
}> = ({
  mood,
  skinId,
  hairColor = "#1C1614",
  silverStreaks = false,
  bindi = false,
  glasses = false,
  mustache = false,
  ageLines = false,
  lipColor = "#8B3A3A",
}) => {
  const shocked = mood === "shocked";
  const stern = mood === "stern";
  const worried = mood === "worried";
  const eyeRy = shocked ? 14 : stern ? 7.5 : 10;

  return (
    <g>
      {/* Ears */}
      <ellipse cx={-58} cy={6} rx={11} ry={18} fill={`url(#${skinId})`} stroke="#241610" strokeWidth={3.5} />
      <ellipse cx={58} cy={6} rx={11} ry={18} fill={`url(#${skinId})`} stroke="#241610" strokeWidth={3.5} />
      {/* Sculpted jaw/head */}
      <path
        d="M -56 -16 C -58 -68, -28 -82, 0 -82 C 28 -82, 58 -68, 56 -16 C 56 32, 34 72, 0 76 C -34 72, -56 32, -56 -16 Z"
        fill={`url(#${skinId})`}
        stroke="#241610"
        strokeWidth={4}
      />
      {/* Cheek shading */}
      <ellipse cx={-34} cy={22} rx={16} ry={10} fill="#9A4E36" opacity={0.14} />
      <ellipse cx={34} cy={22} rx={16} ry={10} fill="#9A4E36" opacity={0.14} />

      {/* Layered hair */}
      <path
        d="M -58 -10 C -62 -66, -34 -88, 0 -88 C 34 -88, 62 -66, 58 -10 C 44 -40, 22 -52, 0 -46 C -22 -52, -44 -40, -58 -10 Z"
        fill={hairColor}
        stroke="#120C0A"
        strokeWidth={3.5}
      />
      <path d="M 0 -86 L 0 -46" stroke="#DC2626" strokeWidth={bindi ? 4 : 0} opacity={0.75} />
      {silverStreaks ? (
        <>
          <path d="M -42 -48 Q -22 -68 -6 -58" stroke="#CBD5E1" strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={0.78} />
          <path d="M 10 -62 Q 30 -66 44 -44" stroke="#E2E8F0" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.72} />
        </>
      ) : null}

      {/* Forehead age lines */}
      {ageLines ? (
        <>
          <path d="M -22 -36 Q 0 -42 22 -36" stroke="#784B2E" strokeWidth={2} fill="none" opacity={0.5} />
          <path d="M -16 -29 Q 0 -33 16 -29" stroke="#784B2E" strokeWidth={1.6} fill="none" opacity={0.42} />
        </>
      ) : null}

      {bindi ? <circle cx={0} cy={-26} r={5.5} fill="#DC2626" stroke="#7F1D1D" strokeWidth={1.2} /> : null}

      {/* Dynamic eyebrows */}
      <path
        d={
          shocked
            ? "M -38 -20 Q -22 -34 -8 -22"
            : stern
              ? "M -38 -20 Q -22 -14 -8 -10"
              : worried
                ? "M -38 -12 Q -22 -24 -8 -20"
                : "M -38 -18 Q -22 -26 -8 -18"
        }
        stroke={silverStreaks ? "#475569" : "#1C1614"}
        strokeWidth={4.5}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={
          shocked
            ? "M 8 -22 Q 22 -34 38 -20"
            : stern
              ? "M 8 -10 Q 22 -14 38 -20"
              : worried
                ? "M 8 -20 Q 22 -24 38 -12"
                : "M 8 -18 Q 22 -26 38 -18"
        }
        stroke={silverStreaks ? "#475569" : "#1C1614"}
        strokeWidth={4.5}
        fill="none"
        strokeLinecap="round"
      />

      {/* Almond eyes with catchlights */}
      {[-22, 22].map((ex, i) => (
        <g key={i}>
          <ellipse cx={ex} cy={-2} rx={14} ry={eyeRy} fill="#FFFFFF" stroke="#1E1410" strokeWidth={3} />
          <circle cx={ex} cy={-2} r={shocked ? 5.2 : 6.4} fill="#2A1A14" />
          <circle cx={ex + 2} cy={-4} r={2.2} fill="#FFFFFF" />
          {/* Upper lash line */}
          <path d={`M ${ex - 15} -4 Q ${ex} ${-eyeRy - 5} ${ex + 15} -4`} stroke="#140D0A" strokeWidth={3.6} fill="none" strokeLinecap="round" />
        </g>
      ))}

      {/* Glasses */}
      {glasses ? (
        <g fill="rgba(255,255,255,0.12)" stroke="#334155" strokeWidth={3.6}>
          <rect x={-41} y={-16} width={36} height={28} rx={9} />
          <rect x={5} y={-16} width={36} height={28} rx={9} />
          <line x1={-5} y1={-4} x2={5} y2={-4} />
        </g>
      ) : null}

      {/* Sculpted nose bridge + nostrils */}
      <path d="M 0 0 Q -4 18 -6 24 Q 0 28 7 24" stroke="#8C583A" strokeWidth={2.8} fill="none" strokeLinecap="round" />
      <circle cx={-3} cy={24} r={1.8} fill="#784426" opacity={0.65} />
      <circle cx={4} cy={24} r={1.8} fill="#784426" opacity={0.65} />

      {/* Mustache */}
      {mustache ? (
        <path
          d="M -28 38 Q -12 24 0 34 Q 12 24 28 38 Q 14 44 0 38 Q -14 44 -28 38 Z"
          fill="#CBD5E1"
          stroke="#475569"
          strokeWidth={2}
        />
      ) : null}

      {/* Expressive mouth */}
      {shocked ? (
        <ellipse cx={0} cy={46} rx={12} ry={14} fill="#5C1D24" stroke="#241212" strokeWidth={3} />
      ) : worried ? (
        <path d="M -18 48 Q 0 40 18 48" stroke={lipColor} strokeWidth={4} fill="none" strokeLinecap="round" />
      ) : stern ? (
        <line x1={-18} y1={45} x2={18} y2={45} stroke="#5C1D24" strokeWidth={4.2} strokeLinecap="round" />
      ) : (
        <path d="M -18 44 Q 0 54 18 44" stroke={lipColor} strokeWidth={4} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};

export const DadajiChar: React.FC<{ mood?: FamilyMood; scale?: number }> = ({
  mood = "stern",
  scale = 1,
}) => (
  <svg width={260 * scale} height={420 * scale} viewBox="-130 -110 260 420" style={{ overflow: "visible" }}>
    <SkinDefs />
    {/* Cream kurta + shawl */}
    <path d="M -86 112 Q -88 76 -26 68 L 26 68 Q 88 76 86 112 L 96 300 L -96 300 Z" fill="url(#fmKurtaCream)" stroke="#241610" strokeWidth={4.5} />
    {/* Nehru jacket */}
    <path d="M -62 72 L -8 72 L -8 240 L -74 240 Z" fill="url(#fmNavyVest)" stroke="#0F172A" strokeWidth={3.5} />
    <path d="M 8 72 L 62 72 L 74 240 L 8 240 Z" fill="url(#fmNavyVest)" stroke="#0F172A" strokeWidth={3.5} />
    <circle cx={20} cy={104} r={3.5} fill="url(#fmGold)" />
    <circle cx={20} cy={132} r={3.5} fill="url(#fmGold)" />
    {/* Pocket watch chain */}
    <path d="M 14 166 Q 40 198 62 178" stroke="url(#fmGold)" strokeWidth={3.2} fill="none" />
    {/* Neck */}
    <rect x={-20} y={48} width={40} height={34} fill="url(#fmSkinElder)" stroke="#241610" strokeWidth={3} />
    {/* Holding antique brass key */}
    <g transform="translate(88, 195)">
      <ellipse cx={0} cy={0} rx={22} ry={28} fill="url(#fmSkinElder)" stroke="#241610" strokeWidth={3.5} />
      <circle cx={14} cy={-24} r={14} fill="none" stroke="url(#fmGold)" strokeWidth={5} />
      <line x1={14} y1={-10} x2={14} y2={42} stroke="url(#fmGold)" strokeWidth={5} />
      <line x1={14} y1={28} x2={26} y2={28} stroke="url(#fmGold)" strokeWidth={4} />
    </g>
    <ExpressiveFace mood={mood} skinId="fmSkinElder" hairColor="#64748B" silverStreaks glasses mustache ageLines />
  </svg>
);

export const MaaChar: React.FC<{ mood?: FamilyMood; scale?: number }> = ({
  mood = "worried",
  scale = 1,
}) => (
  <svg width={260 * scale} height={420 * scale} viewBox="-130 -110 260 420" style={{ overflow: "visible" }}>
    <SkinDefs />
    {/* Back hair bun */}
    <circle cx={-56} cy={-16} r={34} fill="#1E1816" stroke="#120C0A" strokeWidth={4} />
    <path d="M -78 -26 Q -58 -42 -36 -22" stroke="#CBD5E1" strokeWidth={5} fill="none" strokeLinecap="round" />
    {/* Maroon silk saree + zari pleats */}
    <path d="M -86 112 Q -88 76 -26 68 L 26 68 Q 88 76 86 112 L 102 300 L -102 300 Z" fill="url(#fmMaroonSari)" stroke="#1E080C" strokeWidth={4.5} />
    <path d="M -76 82 L 78 260 L 42 300 L -94 128 Z" fill="#580D18" stroke="url(#fmGold)" strokeWidth={5} />
    <path d="M -78 286 L 94 286" stroke="url(#fmGold)" strokeWidth={8} />
    {/* Mangalsutra & neck */}
    <rect x={-18} y={48} width={36} height={34} fill="url(#fmSkinElder)" stroke="#241610" strokeWidth={3} />
    <path d="M -26 70 Q 0 112 26 70" stroke="#1C1917" strokeWidth={3.5} strokeDasharray="4 4" fill="none" />
    <circle cx={0} cy={92} r={7} fill="url(#fmGold)" />
    {/* Gold jhumkas */}
    <circle cx={-58} cy={22} r={6} fill="url(#fmGold)" />
    <polygon points="-64,28 -52,28 -48,46 -68,46" fill="url(#fmGold)" stroke="#78350F" strokeWidth={1.5} />
    <circle cx={58} cy={22} r={6} fill="url(#fmGold)" />
    <polygon points="52,28 64,28 68,46 48,46" fill="url(#fmGold)" stroke="#78350F" strokeWidth={1.5} />
    <ExpressiveFace mood={mood} skinId="fmSkinElder" hairColor="#1E1816" silverStreaks bindi ageLines />
  </svg>
);

export const AnanyaChar: React.FC<{ mood?: FamilyMood; scale?: number }> = ({
  mood = "shocked",
  scale = 1,
}) => (
  <svg width={260 * scale} height={420 * scale} viewBox="-130 -110 260 420" style={{ overflow: "visible" }}>
    <SkinDefs />
    {/* Sleek hair bun with gajra */}
    <circle cx={-54} cy={-10} r={32} fill="#140E0C" stroke="#090707" strokeWidth={4} />
    <path d="M -78 2 Q -52 18 -30 -4" stroke="#FEF9C3" strokeWidth={8} strokeDasharray="6 6" fill="none" strokeLinecap="round" />
    {/* Mustard silk saree with red zari border */}
    <path d="M -82 112 Q -84 74 -24 68 L 24 68 Q 84 74 82 112 L 98 300 L -98 300 Z" fill="url(#fmMustardSari)" stroke="#3B1D0A" strokeWidth={4.5} />
    <path d="M -70 78 L 76 265 L 40 300 L -88 122 Z" fill="#B91C1C" stroke="url(#fmGold)" strokeWidth={4.5} />
    {/* Neck & necklace */}
    <rect x={-18} y={48} width={36} height={34} fill="url(#fmSkinWarm)" stroke="#241610" strokeWidth={3} />
    <path d="M -28 72 Q 0 104 28 72" stroke="url(#fmGold)" strokeWidth={4.5} fill="none" />
    {/* Chandbali earrings */}
    <circle cx={-58} cy={22} r={8} fill="url(#fmGold)" stroke="#78350F" strokeWidth={1.5} />
    <circle cx={58} cy={22} r={8} fill="url(#fmGold)" stroke="#78350F" strokeWidth={1.5} />
    {/* Hand near heart */}
    <g transform="translate(26, 152) rotate(-18)">
      <ellipse cx={0} cy={0} rx={26} ry={16} fill="url(#fmSkinWarm)" stroke="#241610" strokeWidth={3} />
      <rect x={-32} y={-14} width={10} height={28} rx={4} fill="#DC2626" />
      <rect x={-22} y={-14} width={8} height={28} rx={3} fill="url(#fmGold)" />
    </g>
    <ExpressiveFace mood={mood} skinId="fmSkinWarm" bindi lipColor="#B91C1C" />
  </svg>
);

export const ShadowChildChar: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <svg width={220 * scale} height={380 * scale} viewBox="-110 -100 220 380" style={{ overflow: "visible" }}>
    <SkinDefs />
    {/* Pale misty frock */}
    <path d="M -38 72 L 38 72 L 78 250 L -78 250 Z" fill="url(#fmGhost)" />
    {/* Two pigtails */}
    <ellipse cx={-66} cy={26} rx={16} ry={34} fill="#334155" transform="rotate(14 -66 26)" />
    <ellipse cx={66} cy={26} rx={16} ry={34} fill="#334155" transform="rotate(-14 66 26)" />
    {/* Ghost head */}
    <circle cx={0} cy={0} r={54} fill="#94A3B8" opacity={0.94} />
    <path d="M -52 -6 Q -44 -58 0 -58 Q 44 -58 52 -6 Q 18 -30 -52 -6 Z" fill="#1E293B" />
    {/* Unblinking eerie white-pinpoint eyes */}
    <circle cx={-20} cy={2} r={13} fill="#0F172A" />
    <circle cx={20} cy={2} r={13} fill="#0F172A" />
    <circle cx={-20} cy={2} r={4.5} fill="#E0F2FE" />
    <circle cx={20} cy={2} r={4.5} fill="#E0F2FE" />
  </svg>
);
