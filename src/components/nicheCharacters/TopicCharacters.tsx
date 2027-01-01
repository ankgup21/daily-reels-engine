import React from "react";

/**
 * Topic-Specific Pure-Code 2D Animated Characters
 * Strictly matches the approved `sheet_a_family_animated.png` expressive cartoon/vector aesthetic:
 * bold warm ink outlines, sculpted shading, expressive moods, topic-authentic wardrobe & props.
 * ZERO external images, ZERO stock assets.
 */

export type TopicMood = "calm" | "shocked" | "stern" | "smirk" | "sad" | "happy";

const INK = "#140F0A";

const BaseHead: React.FC<{
  skinTop: string;
  skinBot: string;
  mood: TopicMood;
  glasses?: boolean;
  tapedGlasses?: boolean;
  tilak?: boolean;
  bindi?: boolean;
  mustacheColor?: string;
  beardColor?: string;
  browColor?: string;
}> = ({
  skinTop,
  skinBot,
  mood,
  glasses = false,
  tapedGlasses = false,
  tilak = false,
  bindi = false,
  mustacheColor,
  beardColor,
  browColor = INK,
}) => {
  const shocked = mood === "shocked";
  const stern = mood === "stern";
  const sad = mood === "sad";
  const gid = `sk_${skinTop.replace("#", "")}`;
  return (
    <g>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skinTop} />
          <stop offset="100%" stopColor={skinBot} />
        </linearGradient>
      </defs>
      <circle cx={-66} cy={4} r={14} fill={`url(#${gid})`} stroke={INK} strokeWidth={6} />
      <circle cx={66} cy={4} r={14} fill={`url(#${gid})`} stroke={INK} strokeWidth={6} />
      <path
        d="M -64 -10 C -66 -70, -34 -84, 0 -84 C 34 -84, 66 -70, 64 -10 C 64 42, 36 74, 0 76 C -36 74, -64 42, -64 -10 Z"
        fill={`url(#${gid})`}
        stroke={INK}
        strokeWidth={6.5}
      />
      {/* Beard */}
      {beardColor ? (
        <path
          d="M -52 24 C -48 64, -22 86, 0 88 C 22 86, 48 64, 52 24 C 34 46, -34 46, -52 24 Z"
          fill={beardColor}
          stroke={INK}
          strokeWidth={4.5}
        />
      ) : null}
      {tilak ? (
        <path d="M -4 -42 L 4 -42 L 2 -20 L -2 -20 Z" fill="#DC2626" />
      ) : null}
      {bindi ? <circle cx={0} cy={-26} r={6} fill="#DC2626" stroke="#7F1D1D" strokeWidth={1.5} /> : null}
      {/* Eyes */}
      {[-24, 24].map((ex, i) => (
        <g key={i}>
          <ellipse cx={ex} cy={0} rx={13} ry={shocked ? 14 : stern ? 8 : 10} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
          <circle cx={ex} cy={1} r={5.5} fill={INK} />
          <circle cx={ex + 2} cy={-1.5} r={2} fill="#FFFFFF" />
        </g>
      ))}
      {/* Brows */}
      <path d={stern ? "M -40 -18 L -10 -12" : sad ? "M -40 -16 L -10 -26" : "M -40 -22 Q -24 -28 -10 -20"} stroke={browColor} strokeWidth={5.5} fill="none" strokeLinecap="round" />
      <path d={stern ? "M 10 -12 L 40 -18" : sad ? "M 10 -26 L 40 -16" : "M 10 -20 Q 24 -28 40 -22"} stroke={browColor} strokeWidth={5.5} fill="none" strokeLinecap="round" />
      {glasses ? (
        <g fill="rgba(255,255,255,0.12)" stroke={INK} strokeWidth={4.5}>
          <rect x={-44} y={-14} width={38} height={28} rx={9} />
          <rect x={6} y={-14} width={38} height={28} rx={9} />
          <line x1={-6} y1={0} x2={6} y2={0} />
          {tapedGlasses ? (
            <rect x={-10} y={-8} width={20} height={14} rx={2} fill="#E5E7EB" stroke="#6B7280" strokeWidth={1.5} />
          ) : null}
        </g>
      ) : null}
      {/* Nose */}
      <path d="M 0 2 Q 8 20 -2 24" stroke="#8C5230" strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {/* Mustache */}
      {mustacheColor ? (
        <path
          d="M -28 32 Q -12 22 0 30 Q 12 22 28 32 Q 12 38 0 34 Q -12 38 -28 32 Z"
          fill={mustacheColor}
          stroke={INK}
          strokeWidth={2.5}
        />
      ) : null}
      {/* Mouth */}
      {shocked ? (
        <ellipse cx={0} cy={46} rx={11} ry={13} fill="#7F1D1D" stroke={INK} strokeWidth={4} />
      ) : mood === "smirk" ? (
        <path d="M -16 44 Q 4 50 20 38" stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      ) : mood === "happy" ? (
        <path d="M -20 40 Q 0 58 20 40" stroke={INK} strokeWidth={4.5} fill="#FFFFFF" strokeLinecap="round" />
      ) : sad ? (
        <path d="M -16 50 Q 0 39 16 50" stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      ) : (
        <path d="M -15 44 Q 0 50 15 44" stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};

// 1. ZERO KA AAVISHKAR — Ancient Indian Mathematician (Aryabhata)
export const AryabhataChar: React.FC<{ mood?: TopicMood; scale?: number }> = ({ mood = "calm", scale = 1 }) => (
  <svg width={260 * scale} height={310 * scale} viewBox="-130 -110 260 310">
    {/* Ivory & saffron angavastram robe */}
    <path d="M -78 190 L -64 86 C -38 72, 38 72, 64 86 L 78 190 Z" fill="#FEF3C7" stroke={INK} strokeWidth={6} />
    <path d="M -60 88 L 48 190 L 76 190 L -24 80 Z" fill="#EA580C" stroke={INK} strokeWidth={4} />
    {/* Wooden quill pen in hand */}
    <g transform="translate(72, 118) rotate(24)">
      <line x1={0} y1={-40} x2={0} y2={28} stroke="#FBBF24" strokeWidth={7} strokeLinecap="round" />
      <polygon points="0,-52 -8,-30 8,-30" fill="#E2E8F0" stroke={INK} strokeWidth={2} />
    </g>
    <circle cx={68} cy={138} r={16} fill="#D79662" stroke={INK} strokeWidth={5} />
    {/* Neck & head */}
    <rect x={-18} y={62} width={36} height={30} fill="#C68652" stroke={INK} strokeWidth={4} />
    <BaseHead skinTop="#E8B48A" skinBot="#C58250" mood={mood} tilak mustacheColor="#1F1612" />
    {/* Traditional top-knot hair */}
    <path d="M -66 -12 C -68 -72, -32 -90, 0 -90 C 32 -90, 68 -72, 66 -12 C 42 -42, 18 -54, 0 -48 C -18 -54, -42 -42, -66 -12 Z" fill="#1C1917" stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={-96} r={16} fill="#1C1917" stroke={INK} strokeWidth={4} />
  </svg>
);

// 2. ZERO KA AAVISHKAR — Brahmagupta (Elder Scholar with Silver Beard)
export const BrahmaguptaChar: React.FC<{ mood?: TopicMood; scale?: number }> = ({ mood = "calm", scale = 1 }) => (
  <svg width={260 * scale} height={310 * scale} viewBox="-130 -110 260 310">
    <path d="M -82 190 L -66 86 C -38 72, 38 72, 66 86 L 82 190 Z" fill="#1E3A8A" stroke={INK} strokeWidth={6} />
    <path d="M -64 88 L 42 190 L 78 190 L -26 80 Z" fill="#FBBF24" stroke={INK} strokeWidth={4} />
    {/* Palm-leaf scroll with glowing 0 */}
    <rect x={-96} y={118} width={64} height={44} rx={8} fill="#FEF3C7" stroke="#92400E" strokeWidth={4} />
    <text x={-64} y={150} textAnchor="middle" fill="#B45309" fontSize={32} fontWeight={900}>0</text>
    <rect x={-18} y={62} width={36} height={30} fill="#B87A4E" stroke={INK} strokeWidth={4} />
    <BaseHead skinTop="#DDA87E" skinBot="#B87A4E" mood={mood} tilak beardColor="#E2E8F0" mustacheColor="#CBD5E1" browColor="#94A3B8" />
    {/* Scholarly turban / band */}
    <path d="M -68 -18 C -72 -76, -34 -94, 0 -94 C 34 -94, 72 -76, 68 -18 C 36 -54, -36 -54, -68 -18 Z" fill="#F59E0B" stroke={INK} strokeWidth={5} />
    <path d="M -62 -46 Q 0 -70 62 -46" stroke="#FEF08A" strokeWidth={6} fill="none" />
  </svg>
);

// 3. POKHRAN 1998 — Dr. Kalam Inspired Scientist (58th Engineer Regiment Uniform)
export const KalamArmyChar: React.FC<{ mood?: TopicMood; scale?: number }> = ({ mood = "calm", scale = 1 }) => (
  <svg width={260 * scale} height={310 * scale} viewBox="-130 -110 260 310">
    <path d="M -82 190 L -68 88 C -40 74, 40 74, 68 88 L 82 190 Z" fill="#4D5D38" stroke={INK} strokeWidth={6} />
    {/* Epaulettes + pocket badge */}
    <rect x={-70} y={84} width={28} height={12} rx={3} fill="#FBBF24" stroke={INK} strokeWidth={2.5} />
    <rect x={42} y={84} width={28} height={12} rx={3} fill="#FBBF24" stroke={INK} strokeWidth={2.5} />
    <rect x={10} y={118} width={58} height={18} rx={3} fill="#1C1917" stroke="#FBBF24" strokeWidth={2} />
    <text x={39} y={131} textAnchor="middle" fill="#FEF08A" fontSize={8.5} fontWeight={900}>PRITHVIRAJ</text>
    <rect x={-18} y={62} width={36} height={30} fill="#B87E52" stroke={INK} strokeWidth={4} />
    <BaseHead skinTop="#DDA67A" skinBot="#B27448" mood={mood} />
    {/* Iconic flowing silver-white parted hair */}
    <path
      d="M -70 -6 C -76 -72, -40 -90, 0 -90 C 40 -90, 76 -72, 70 -6 C 72 -42, 48 -60, 12 -52 L 0 -86 L -12 -52 C -48 -60, -72 -42, -70 -6 Z"
      fill="#E2E8F0"
      stroke={INK}
      strokeWidth={5}
    />
    <path d="M -56 -40 Q -26 -62 -6 -48 M 56 -40 Q 26 -62 6 -48" stroke="#94A3B8" strokeWidth={3.5} fill="none" />
  </svg>
);

// 4. POKHRAN 1998 — Engineer Officer with Desert Cap
export const ScientistOfficerChar: React.FC<{ mood?: TopicMood; scale?: number }> = ({ mood = "stern", scale = 1 }) => (
  <svg width={240 * scale} height={300 * scale} viewBox="-120 -110 240 300">
    <path d="M -76 190 L -64 88 C -36 74, 36 74, 64 88 L 76 190 Z" fill="#65714A" stroke={INK} strokeWidth={6} />
    <rect x={-16} y={62} width={32} height={30} fill="#C68652" stroke={INK} strokeWidth={4} />
    <BaseHead skinTop="#E8B48A" skinBot="#C48252" mood={mood} glasses mustacheColor="#1F2937" />
    {/* Army cap */}
    <path d="M -68 -36 C -64 -92, 64 -92, 68 -36 Z" fill="#3F4D2A" stroke={INK} strokeWidth={5} />
    <path d="M -74 -36 Q 0 -22 74 -36 L 66 -24 Q 0 -10 -66 -24 Z" fill="#1F2914" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-60} r={8} fill="#FBBF24" stroke={INK} strokeWidth={2} />
  </svg>
);

// 5. PAPA KA PHONE — Middle-class Papa with Taped Glasses
export const PapaChar: React.FC<{ mood?: TopicMood; scale?: number }> = ({ mood = "calm", scale = 1 }) => (
  <svg width={260 * scale} height={310 * scale} viewBox="-130 -110 260 310">
    <path d="M -80 190 L -66 86 C -38 72, 38 72, 66 86 L 80 190 Z" fill="#CBD5E1" stroke={INK} strokeWidth={6} />
    <line x1={0} y1={84} x2={0} y2={190} stroke="#64748B" strokeWidth={4} />
    <rect x={16} y={114} width={36} height={34} rx={4} fill="#94A3B8" stroke="#475569" strokeWidth={2.5} />
    <rect x={-18} y={62} width={36} height={30} fill="#C48254" stroke={INK} strokeWidth={4} />
    <BaseHead skinTop="#E2AA7E" skinBot="#B8764A" mood={mood} glasses tapedGlasses mustacheColor="#475569" />
    <path d="M -66 -12 C -68 -70, -32 -88, 0 -88 C 32 -88, 68 -70, 66 -12 C 42 -42, -42 -42, -66 -12 Z" fill="#334155" stroke={INK} strokeWidth={5} />
    <path d="M -46 -42 Q -22 -64 4 -50" stroke="#CBD5E1" strokeWidth={4} fill="none" />
  </svg>
);

// 6. PAPA KA PHONE — 20-year-old Beta in Maroon Hoodie
export const BetaChar: React.FC<{ mood?: TopicMood; scale?: number }> = ({ mood = "sad", scale = 1 }) => (
  <svg width={250 * scale} height={300 * scale} viewBox="-125 -110 250 300">
    <path d="M -78 190 L -64 88 C -36 74, 36 74, 64 88 L 78 190 Z" fill="#991B1B" stroke={INK} strokeWidth={6} />
    <path d="M -32 82 L -20 132 M 32 82 L 20 132" stroke="#FEF2F2" strokeWidth={5} strokeLinecap="round" />
    <rect x={-16} y={62} width={32} height={28} fill="#C98856" stroke={INK} strokeWidth={4} />
    <BaseHead skinTop="#F1BE91" skinBot="#CC8A58" mood={mood} />
    <path d="M -68 -6 C -76 -62, -42 -96, 8 -92 C 52 -88, 76 -54, 66 -6 C 44 -42, -26 -50, -68 -6 Z" fill="#18181B" stroke={INK} strokeWidth={5} />
  </svg>
);

// 7. HEERE KA HAAR — Mami (Gas clue, emerald saree + ladle)
export const MamiChar: React.FC<{ mood?: TopicMood; scale?: number }> = ({ mood = "calm", scale = 1 }) => (
  <svg width={230 * scale} height={290 * scale} viewBox="-115 -110 230 290">
    <path d="M -74 180 L -62 84 C -36 72, 36 72, 62 84 L 74 180 Z" fill="#047857" stroke={INK} strokeWidth={6} />
    <path d="M -62 84 L 38 180 L 66 180 L -24 76 Z" fill="#FBBF24" stroke={INK} strokeWidth={3.5} />
    <rect x={-16} y={60} width={32} height={28} fill="#D08C5C" stroke={INK} strokeWidth={4} />
    <BaseHead skinTop="#F0BC90" skinBot="#CC8858" mood={mood} bindi />
    <path d="M -64 -10 C -66 -70, -32 -88, 0 -88 C 32 -88, 66 -70, 64 -10 C 38 -42, -38 -42, -64 -10 Z" fill="#1C1917" stroke={INK} strokeWidth={5} />
    <circle cx={42} cy={-56} r={16} fill="#1C1917" stroke={INK} strokeWidth={4} />
    <circle cx={44} cy={-44} r={6} fill="#FEF3C7" />
  </svg>
);

// 8. HEERE KA HAAR — Chacha (Blackout culprit! Checked vest + electric iron!)
export const ChachaChar: React.FC<{ mood?: TopicMood; scale?: number }> = ({ mood = "smirk", scale = 1 }) => (
  <svg width={230 * scale} height={290 * scale} viewBox="-115 -110 230 290">
    <path d="M -76 180 L -62 84 C -36 72, 36 72, 62 84 L 76 180 Z" fill="#3B82F6" stroke={INK} strokeWidth={6} />
    <path d="M -42 82 L 0 132 L 42 82 L 42 180 L -42 180 Z" fill="#7C2D12" stroke={INK} strokeWidth={4} />
    {/* Electric iron prop */}
    <g transform="translate(66, 134)">
      <path d="M -20 12 L 26 12 L 10 -12 L -18 -12 Z" fill="#E2E8F0" stroke={INK} strokeWidth={3} />
      <rect x={-16} y={-20} width={20} height={8} rx={3} fill="#EF4444" />
    </g>
    <rect x={-16} y={60} width={32} height={28} fill="#C68652" stroke={INK} strokeWidth={4} />
    <BaseHead skinTop="#E4B084" skinBot="#BE7C4C" mood={mood} mustacheColor="#1C1917" />
    <path d="M -64 -10 C -66 -70, -32 -88, 0 -88 C 32 -88, 66 -70, 64 -10 C 38 -42, -38 -42, -64 -10 Z" fill="#1F2937" stroke={INK} strokeWidth={5} />
  </svg>
);

// 9. HEERE KA HAAR — Chhota Bhai (Offline game phone!)
export const ChhotaBhaiChar: React.FC<{ mood?: TopicMood; scale?: number }> = ({ mood = "calm", scale = 1 }) => (
  <svg width={220 * scale} height={280 * scale} viewBox="-110 -110 220 280">
    <path d="M -68 175 L -54 84 C -30 72, 30 72, 54 84 L 68 175 Z" fill="#FACC15" stroke={INK} strokeWidth={6} />
    <rect x={-30} y={120} width={60} height={32} rx={7} fill="#0F172A" stroke="#38BDF8" strokeWidth={3} />
    <rect x={-14} y={60} width={28} height={28} fill="#D0905E" stroke={INK} strokeWidth={4} />
    <BaseHead skinTop="#F4C494" skinBot="#CE8E5C" mood={mood} />
    <path d="M -64 -8 C -68 -66, -34 -92, 6 -90 C 48 -88, 68 -56, 64 -8 C 34 -44, -32 -44, -64 -8 Z" fill="#18181B" stroke={INK} strokeWidth={5} />
  </svg>
);

// 10. ₹500 LOGIC TEST — Sharp Clever Dadi in Purple Silk Saree
export const DadiCleverChar: React.FC<{ mood?: TopicMood; scale?: number }> = ({ mood = "happy", scale = 1 }) => (
  <svg width={240 * scale} height={300 * scale} viewBox="-120 -110 240 300">
    <path d="M -78 188 L -64 86 C -38 72, 38 72, 64 86 L 78 188 Z" fill="#7E22CE" stroke={INK} strokeWidth={6} />
    <path d="M -64 86 L 40 188 L 72 188 L -22 78 Z" fill="#FACC15" stroke={INK} strokeWidth={4} />
    <rect x={-16} y={60} width={32} height={28} fill="#C68652" stroke={INK} strokeWidth={4} />
    <BaseHead skinTop="#E4B086" skinBot="#BE8054" mood={mood} glasses bindi browColor="#CBD5E1" />
    <path d="M -66 -12 C -68 -70, -32 -88, 0 -88 C 32 -88, 68 -70, 66 -12 C 42 -42, -42 -42, -66 -12 Z" fill="#E2E8F0" stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={-94} r={18} fill="#CBD5E1" stroke={INK} strokeWidth={4} />
  </svg>
);

// 11. ₹500 LOGIC TEST — Didi (Pink Kurti + Balloon)
export const DidiChar: React.FC<{ mood?: TopicMood; scale?: number }> = ({ mood = "shocked", scale = 1 }) => (
  <svg width={220 * scale} height={285 * scale} viewBox="-110 -110 220 285">
    <circle cx={72} cy={46} r={28} fill="#EC4899" stroke={INK} strokeWidth={4} />
    <line x1={72} y1={74} x2={62} y2={132} stroke={INK} strokeWidth={3} />
    <path d="M -68 175 L -54 84 C -30 72, 30 72, 54 84 L 68 175 Z" fill="#F43F5E" stroke={INK} strokeWidth={6} />
    <rect x={-14} y={60} width={28} height={28} fill="#D0905E" stroke={INK} strokeWidth={4} />
    <BaseHead skinTop="#F5C496" skinBot="#D08E5C" mood={mood} />
    <path d="M -64 -8 C -68 -68, -32 -88, 0 -88 C 32 -88, 68 -68, 64 -8 C 38 -42, -38 -42, -64 -8 Z" fill="#1C1917" stroke={INK} strokeWidth={5} />
  </svg>
);

// 12. ₹500 LOGIC TEST — Clever Chhoti (Braids + Agarbatti stick!)
export const ChhotiChar: React.FC<{ mood?: TopicMood; scale?: number }> = ({ mood = "happy", scale = 1 }) => (
  <svg width={220 * scale} height={285 * scale} viewBox="-110 -110 220 285">
    <circle cx={-66} cy={22} r={20} fill="#1C1917" stroke={INK} strokeWidth={4} />
    <circle cx={66} cy={22} r={20} fill="#1C1917" stroke={INK} strokeWidth={4} />
    <path d="M -64 175 L -50 84 C -28 72, 28 72, 50 84 L 64 175 Z" fill="#14B8A6" stroke={INK} strokeWidth={6} />
    {/* Glowing agarbatti in hand */}
    <line x1={68} y1={146} x2={76} y2={88} stroke="#78350F" strokeWidth={5} strokeLinecap="round" />
    <circle cx={76} cy={86} r={7} fill="#F97316" />
    <circle cx={76} cy={86} r={14} fill="#FBBF24" opacity={0.35} />
    <rect x={-14} y={60} width={28} height={28} fill="#D49664" stroke={INK} strokeWidth={4} />
    <BaseHead skinTop="#F6CA9C" skinBot="#D2905E" mood={mood} />
    <path d="M -64 -8 C -68 -68, -32 -88, 0 -88 C 32 -88, 68 -68, 64 -8 C 38 -42, -38 -42, -64 -8 Z" fill="#1C1917" stroke={INK} strokeWidth={5} />
    <circle cx={-48} cy={8} r={7} fill="#FACC15" />
    <circle cx={48} cy={8} r={7} fill="#FACC15" />
  </svg>
);
