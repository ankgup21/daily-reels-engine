import React from "react";

export type CartoonMood = "neutral" | "smirk" | "shocked" | "talking" | "sad";

const CartoonDefs: React.FC = () => (
  <defs>
    <linearGradient id="acSkin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#F4C292" />
      <stop offset="100%" stopColor="#D79662" />
    </linearGradient>
    <linearGradient id="acBlueShirt" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#60A5FA" />
      <stop offset="100%" stopColor="#1D4ED8" />
    </linearGradient>
    <linearGradient id="acTealSari" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#10B981" />
      <stop offset="100%" stopColor="#065F46" />
    </linearGradient>
    <linearGradient id="acPinkKurta" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#F43F5E" />
      <stop offset="100%" stopColor="#9F1239" />
    </linearGradient>
    <linearGradient id="acSuit" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#334155" />
      <stop offset="100%" stopColor="#0F172A" />
    </linearGradient>
  </defs>
);

const CartoonHead: React.FC<{
  mood: CartoonMood;
  hairStyle: "curly" | "braid" | "bob" | "slick";
  glasses?: boolean;
  bindi?: boolean;
  tear?: boolean;
}> = ({ mood, hairStyle, glasses = false, bindi = false, tear = false }) => {
  const INK = "#140F0A";
  const mouthEl =
    mood === "talking" ? (
      <ellipse cx={0} cy={42} rx={16} ry={12} fill="#7F1D1D" stroke={INK} strokeWidth={5.5} />
    ) : mood === "shocked" ? (
      <ellipse cx={0} cy={44} rx={13} ry={17} fill="#7F1D1D" stroke={INK} strokeWidth={5.5} />
    ) : mood === "smirk" ? (
      <path d="M -18 42 Q 6 50 22 34" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
    ) : mood === "sad" ? (
      <path d="M -18 48 Q 0 36 18 48" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
    ) : (
      <path d="M -16 42 Q 0 48 16 42" stroke={INK} strokeWidth={5.5} fill="none" strokeLinecap="round" />
    );

  return (
    <g>
      {/* Back braid for Kavya */}
      {hairStyle === "braid" ? (
        <g>
          <path d="M 52 24 C 92 64, 78 148, 86 208" stroke="#1A151B" strokeWidth={28} strokeLinecap="round" fill="none" />
          <circle cx={86} cy={210} r={10} fill="#FACC15" stroke={INK} strokeWidth={4} />
        </g>
      ) : null}
      {/* Ears */}
      <circle cx={-82} cy={4} r={18} fill="url(#acSkin)" stroke={INK} strokeWidth={8} />
      <circle cx={82} cy={4} r={18} fill="url(#acSkin)" stroke={INK} strokeWidth={8} />
      {/* Bold-outlined expressive round head */}
      <circle cx={0} cy={0} r={84} fill="url(#acSkin)" stroke={INK} strokeWidth={9} />
      {/* Hair styles */}
      {hairStyle === "curly" ? (
        <path
          d="M -86 -4 C -94 -54, -68 -88, -32 -88 C -10 -104, 24 -100, 44 -84 C 78 -80, 94 -46, 84 -2 C 62 -36, 36 -46, 8 -40 C -20 -46, -56 -34, -86 -4 Z"
          fill="#1A151B"
          stroke={INK}
          strokeWidth={6}
        />
      ) : hairStyle === "bob" ? (
        <path
          d="M -92 26 C -98 -68, -56 -96, 0 -96 C 56 -96, 98 -68, 92 26 L 74 28 C 70 -20, 44 -34, 0 -32 C -44 -34, -70 -20, -74 28 Z"
          fill="#1A151B"
          stroke={INK}
          strokeWidth={7}
        />
      ) : hairStyle === "braid" ? (
        <path
          d="M -84 2 C -86 -66, -46 -94, 0 -94 C 46 -94, 86 -66, 84 2 C 52 -32, 26 -38, 0 -32 C -26 -38, -52 -32, -84 2 Z"
          fill="#1A151B"
          stroke={INK}
          strokeWidth={6}
        />
      ) : (
        <path
          d="M -82 -14 C -82 -76, -44 -94, 0 -94 C 44 -94, 82 -76, 82 -14 C 48 -44, -48 -44, -82 -14 Z"
          fill="#1F2937"
          stroke={INK}
          strokeWidth={6}
        />
      )}

      {bindi ? <circle cx={0} cy={-26} r={7} fill="#DC2626" /> : null}
      {/* Expressive heavy-lidded eyes (signature @theylaughedatfirst look) */}
      {[-30, 30].map((ex, i) => (
        <g key={i}>
          <ellipse cx={ex} cy={0} rx={17} ry={mood === "shocked" ? 16 : 11} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
          <circle cx={ex} cy={1} r={6.5} fill={INK} />
          <circle cx={ex + 2} cy={-2} r={2.2} fill="#FFFFFF" />
          {/* Heavy top eyelid */}
          {mood !== "shocked" ? (
            <path d={`M ${ex - 18} -4 Q ${ex} -14 ${ex + 18} -4 L ${ex + 16} -2 Q ${ex} -4 ${ex - 16} -2 Z`} fill="#D79662" stroke={INK} strokeWidth={4} />
          ) : null}
        </g>
      ))}
      {/* Brows */}
      <path d={mood === "sad" ? "M -48 -18 L -14 -28" : "M -48 -26 L -14 -22"} stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d={mood === "sad" ? "M 14 -28 L 48 -18" : "M 14 -22 L 48 -26"} stroke={INK} strokeWidth={7} strokeLinecap="round" />

      {glasses ? (
        <g fill="rgba(255,255,255,0.14)" stroke={INK} strokeWidth={6}>
          <circle cx={-30} cy={0} r={25} />
          <circle cx={30} cy={0} r={25} />
          <line x1={-5} y1={-1} x2={5} y2={-1} />
        </g>
      ) : null}

      {tear ? (
        <path d="M 38 14 Q 50 38 38 48 Q 26 38 38 14 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth={2.5} />
      ) : null}

      {/* Nose */}
      <path d="M -2 6 Q -8 22 4 24" stroke="#8C583A" strokeWidth={4} fill="none" strokeLinecap="round" />
      {mouthEl}
    </g>
  );
};

export const NakulChar: React.FC<{ mood?: CartoonMood; scale?: number }> = ({
  mood = "talking",
  scale = 1,
}) => (
  <svg width={260 * scale} height={450 * scale} viewBox="-130 -120 260 450" style={{ overflow: "visible" }}>
    <CartoonDefs />
    {/* Legs + shoes */}
    <rect x={-48} y={248} width={38} height={62} rx={12} fill="#1E293B" stroke="#140F0A" strokeWidth={7} />
    <rect x={10} y={248} width={38} height={62} rx={12} fill="#1E293B" stroke="#140F0A" strokeWidth={7} />
    <ellipse cx={-32} cy={312} rx={28} ry={12} fill="#451A03" stroke="#140F0A" strokeWidth={6} />
    <ellipse cx={32} cy={312} rx={28} ry={12} fill="#451A03" stroke="#140F0A" strokeWidth={6} />
    {/* Arms */}
    <path d="M -70 112 L -102 186" stroke="url(#acBlueShirt)" strokeWidth={34} strokeLinecap="round" />
    <path d="M -70 112 L -102 186" stroke="#140F0A" strokeWidth={44} strokeLinecap="round" opacity={0.14} />
    <circle cx={-102} cy={196} r={18} fill="url(#acSkin)" stroke="#140F0A" strokeWidth={6} />
    <path d="M 70 112 L 106 178" stroke="url(#acBlueShirt)" strokeWidth={34} strokeLinecap="round" />
    <circle cx={106} cy={188} r={18} fill="url(#acSkin)" stroke="#140F0A" strokeWidth={6} />
    {/* Torso shirt */}
    <path d="M -72 100 Q -68 78 0 74 Q 68 78 72 100 L 66 254 L -66 254 Z" fill="url(#acBlueShirt)" stroke="#140F0A" strokeWidth={9} />
    {/* Collar & buttons */}
    <polygon points="-24,74 0,104 24,74" fill="#DBEAFE" stroke="#140F0A" strokeWidth={5} />
    <circle cx={0} cy={128} r={4.5} fill="#0F172A" />
    <circle cx={0} cy={164} r={4.5} fill="#0F172A" />
    <circle cx={0} cy={200} r={4.5} fill="#0F172A" />
    {/* Auditor ID lanyard */}
    <rect x={16} y={136} width={38} height={26} rx={4} fill="#FEF9C3" stroke="#140F0A" strokeWidth={4} />
    <rect x={22} y={142} width={16} height={14} fill="#3B82F6" />
    <CartoonHead mood={mood} hairStyle="curly" glasses />
  </svg>
);

export const KavyaChar: React.FC<{ mood?: CartoonMood; scale?: number }> = ({
  mood = "smirk",
  scale = 1,
}) => (
  <svg width={260 * scale} height={450 * scale} viewBox="-130 -120 260 450" style={{ overflow: "visible" }}>
    <CartoonDefs />
    {/* Green-gold silk saree drape */}
    <path d="M -72 102 Q -68 78 0 74 Q 68 78 72 102 L 88 296 L -88 296 Z" fill="url(#acTealSari)" stroke="#140F0A" strokeWidth={9} />
    <path d="M -62 84 L 74 268 L 36 294 L -78 120 Z" fill="#047857" stroke="#FACC15" strokeWidth={6} />
    {/* Arms + gold bangles + chess pawn */}
    <path d="M -68 110 L -96 184" stroke="url(#acSkin)" strokeWidth={24} strokeLinecap="round" />
    <path d="M 68 110 L 96 164" stroke="url(#acSkin)" strokeWidth={24} strokeLinecap="round" />
    <rect x={82} y={148} width={28} height={9} rx={3} fill="#FACC15" stroke="#140F0A" strokeWidth={3} />
    {/* Tiny golden chess pawn */}
    <g transform="translate(106, 134)">
      <circle cx={0} cy={-16} r={9} fill="#FDE047" stroke="#140F0A" strokeWidth={3.5} />
      <polygon points="-11,8 11,8 5,-8 -5,-8" fill="#EAB308" stroke="#140F0A" strokeWidth={3.5} />
    </g>
    <CartoonHead mood={mood} hairStyle="braid" bindi />
  </svg>
);

export const TanyaChar: React.FC<{ mood?: CartoonMood; scale?: number }> = ({
  mood = "sad",
  scale = 1,
}) => (
  <svg width={260 * scale} height={450 * scale} viewBox="-130 -120 260 450" style={{ overflow: "visible" }}>
    <CartoonDefs />
    {/* Pink kurta */}
    <path d="M -70 100 Q -66 78 0 74 Q 66 78 70 100 L 76 296 L -76 296 Z" fill="url(#acPinkKurta)" stroke="#140F0A" strokeWidth={9} />
    <line x1={0} y1={80} x2={0} y2={200} stroke="#140F0A" strokeWidth={5} />
    {[110, 140, 170].map((cy, i) => (
      <circle key={i} cx={0} cy={cy} r={4.5} fill="#FDE047" stroke="#140F0A" strokeWidth={2} />
    ))}
    {/* Arms with gold bangles */}
    <path d="M -68 110 L -94 186" stroke="url(#acPinkKurta)" strokeWidth={28} strokeLinecap="round" />
    <rect x={-108} y={170} width={28} height={10} rx={3} fill="#FACC15" stroke="#140F0A" strokeWidth={3} />
    <circle cx={-94} cy={196} r={16} fill="url(#acSkin)" stroke="#140F0A" strokeWidth={5} />
    <path d="M 68 110 L 94 186" stroke="url(#acPinkKurta)" strokeWidth={28} strokeLinecap="round" />
    <rect x={80} y={170} width={28} height={10} rx={3} fill="#FACC15" stroke="#140F0A" strokeWidth={3} />
    <circle cx={94} cy={196} r={16} fill="url(#acSkin)" stroke="#140F0A" strokeWidth={5} />
    <CartoonHead mood={mood} hairStyle="bob" tear={mood === "sad"} />
  </svg>
);

export const BossChar: React.FC<{ mood?: CartoonMood; scale?: number }> = ({
  mood = "neutral",
  scale = 1,
}) => (
  <svg width={260 * scale} height={450 * scale} viewBox="-130 -120 260 450" style={{ overflow: "visible" }}>
    <CartoonDefs />
    {/* Dark charcoal suit */}
    <path d="M -82 102 Q -78 76 0 74 Q 78 76 82 102 L 76 296 L -76 296 Z" fill="url(#acSuit)" stroke="#140F0A" strokeWidth={9} />
    {/* White shirt + crisp tie */}
    <polygon points="-28,74 0,168 28,74" fill="#FFFFFF" stroke="#140F0A" strokeWidth={5} />
    <polygon points="-8,80 8,80 12,158 0,178 -12,158" fill="#DC2626" stroke="#140F0A" strokeWidth={4} />
    <CartoonHead mood={mood} hairStyle="slick" />
  </svg>
);
