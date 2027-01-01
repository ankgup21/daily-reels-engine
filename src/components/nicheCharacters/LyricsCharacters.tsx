import React from "react";

const LyricCharDefs: React.FC = () => (
  <defs>
    <linearGradient id="lcSkin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#E6B288" />
      <stop offset="100%" stopColor="#C18155" />
    </linearGradient>
    <linearGradient id="lcYellow" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#FDE047" />
      <stop offset="100%" stopColor="#D97706" />
    </linearGradient>
    <linearGradient id="lcPink" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#F472B6" />
      <stop offset="55%" stopColor="#DB2777" />
      <stop offset="100%" stopColor="#831843" />
    </linearGradient>
    <linearGradient id="lcKurta" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#EFF6FF" />
      <stop offset="100%" stopColor="#BFDBFE" />
    </linearGradient>
    <linearGradient id="lcGold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#FEF08A" />
      <stop offset="100%" stopColor="#CA8A04" />
    </linearGradient>
  </defs>
);

/** Sky Market poetic side-profile girl with glowing crescent moon jhumka */
export const SkyGirlChar: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <svg width={240 * scale} height={410 * scale} viewBox="-120 -110 240 410" style={{ overflow: "visible" }}>
    <LyricCharDefs />
    {/* Flowing shaded pink dupatta */}
    <path d="M 14 58 C 72 90, 96 180, 108 292 L 42 292 C 38 190, 22 120, -4 72 Z" fill="url(#lcPink)" />
    {/* Yellow kurta */}
    <path d="M -38 56 L 34 56 L 54 292 L -56 292 Z" fill="url(#lcYellow)" />
    <path d="M -22 56 L 32 162 L 10 176 L -40 74 Z" fill="#BE185D" />
    {/* Braided hair */}
    <path d="M 22 12 Q 48 110 42 252" stroke="#18121E" strokeWidth={20} strokeLinecap="round" fill="none" />
    {/* Sculpted side-profile head */}
    <path d="M -24 -44 C 24 -52, 46 -22, 40 20 C 32 54, -4 62, -26 48 L -38 38 L -36 22 L -48 10 L -34 -4 C -36 -24, -34 -36, -24 -44 Z" fill="url(#lcSkin)" />
    <path d="M -22 -48 C 28 -58, 50 -20, 44 24 C 24 30, 8 18, 6 -4 C -6 -14, -22 -16, -34 -14 Z" fill="#18121E" />
    {/* Bindi, lash, soft smile */}
    <circle cx={-35} cy={-4} r={3.8} fill="#DC2626" />
    <ellipse cx={-20} cy={-1} rx={7} ry={3.8} fill="#18121E" />
    <path d="M -36 26 Q -28 32 -20 26" stroke="#881337" strokeWidth={2.8} fill="none" strokeLinecap="round" />
    {/* Glowing crescent moon jhumka */}
    <circle cx={10} cy={30} r={34} fill="#FEF9C3" opacity={0.34} />
    <path d="M -4 18 A 18 18 0 1 0 24 18 A 13 13 0 1 1 -4 18 Z" fill="#FFFFFF" stroke="#FDE68A" strokeWidth={2} />
    <line x1={2} y1={42} x2={2} y2={58} stroke="#FFFFFF" strokeWidth={2.5} />
    <line x1={10} y1={44} x2={10} y2={62} stroke="#FFFFFF" strokeWidth={2.5} />
    <line x1={18} y1={42} x2={18} y2={58} stroke="#FFFFFF" strokeWidth={2.5} />
    {/* Extended arm with bangles */}
    <path d="M -30 88 Q -74 134 -96 176" stroke="url(#lcYellow)" strokeWidth={26} strokeLinecap="round" fill="none" />
    <circle cx={-100} cy={182} r={14} fill="url(#lcSkin)" />
    <line x1={-90} y1={156} x2={-78} y2={176} stroke="#EC4899" strokeWidth={5} />
    <line x1={-84} y1={152} x2={-72} y2={172} stroke="#22C55E" strokeWidth={5} />
    <line x1={-78} y1={148} x2={-66} y2={168} stroke="#FDE047" strokeWidth={5} />
  </svg>
);

/** 3D-depth voxel hip-hop hero with sunglasses, beard, gold chain & watch */
export const VoxelRapHeroChar: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <svg width={240 * scale} height={410 * scale} viewBox="-120 -110 240 410" style={{ overflow: "visible" }}>
    <LyricCharDefs />
    {/* Left shaded arm */}
    <rect x={-96} y={76} width={38} height={116} rx={4} fill="#141414" stroke="#000" strokeWidth={4} />
    <rect x={-96} y={168} width={38} height={28} fill="url(#lcSkin)" stroke="#000" strokeWidth={4} />
    <rect x={-98} y={158} width={42} height={12} fill="#E2E8F0" stroke="#000" strokeWidth={3} />
    {/* Right arm */}
    <rect x={58} y={76} width={38} height={116} rx={4} fill="#141414" stroke="#000" strokeWidth={4} />
    <rect x={58} y={168} width={38} height={28} fill="url(#lcSkin)" stroke="#000" strokeWidth={4} />
    <rect x={56} y={164} width={42} height={7} fill="#DC2626" />
    {/* Black kurta + 3D side highlight */}
    <rect x={-58} y={72} width={116} height={162} fill="#18181B" stroke="#000" strokeWidth={5} />
    <rect x={36} y={72} width={22} height={162} fill="#09090B" opacity={0.65} />
    {/* Gold chain + pendant */}
    <path d="M -30 72 Q 0 134 30 72" stroke="url(#lcGold)" strokeWidth={7} fill="none" />
    <rect x={-12} y={114} width={24} height={24} rx={4} fill="url(#lcGold)" stroke="#78350F" strokeWidth={3} />
    {/* Legs + sneakers */}
    <rect x={-48} y={234} width={42} height={52} fill="#1F2937" stroke="#000" strokeWidth={4} />
    <rect x={6} y={234} width={42} height={52} fill="#111827" stroke="#000" strokeWidth={4} />
    <rect x={-52} y={282} width={48} height={16} rx={4} fill="#F8FAFC" stroke="#000" strokeWidth={3.5} />
    <rect x={4} y={282} width={48} height={16} rx={4} fill="#F8FAFC" stroke="#000" strokeWidth={3.5} />
    {/* Shaded voxel head */}
    <rect x={-64} y={-54} width={128} height={124} fill="url(#lcSkin)" stroke="#000" strokeWidth={5} />
    <rect x={42} y={-54} width={22} height={124} fill="#784B2E" opacity={0.35} />
    {/* Hair fade */}
    <path d="M -68 -56 L 68 -56 L 68 -18 L 52 -18 L 52 -32 L -52 -32 L -52 -18 L -68 -18 Z" fill="#18181B" stroke="#000" strokeWidth={4} />
    {/* Sunglasses */}
    <rect x={-54} y={-14} width={48} height={28} rx={4} fill="#0F172A" stroke="#000" strokeWidth={4} />
    <rect x={6} y={-14} width={48} height={28} rx={4} fill="#0F172A" stroke="#000" strokeWidth={4} />
    <rect x={-6} y={-4} width={12} height={7} fill="#0F172A" />
    <rect x={-48} y={-9} width={16} height={8} fill="#38BDF8" opacity={0.85} />
    <rect x={12} y={-9} width={16} height={8} fill="#38BDF8" opacity={0.85} />
    {/* Sharp beard + smile */}
    <path d="M -64 26 L -40 26 L -40 46 L 40 46 L 40 26 L 64 26 L 64 70 L -64 70 Z" fill="#18181B" />
    <rect x={-26} y={28} width={52} height={12} fill="#18181B" />
    <rect x={-18} y={42} width={36} height={7} fill="#FFFFFF" />
  </svg>
);

/** Sin City color-pop Noir Voxel Bollywood lehenga dancer */
export const NoirGirlChar: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <svg width={240 * scale} height={410 * scale} viewBox="-120 -110 240 410" style={{ overflow: "visible" }}>
    <LyricCharDefs />
    {/* Tiered pink & gold lehenga */}
    <rect x={-88} y={222} width={176} height={58} fill="#BE185D" stroke="#4C0519" strokeWidth={5} />
    <rect x={-88} y={266} width={176} height={16} fill="url(#lcGold)" />
    <rect x={-72} y={172} width={144} height={54} fill="#DB2777" stroke="#4C0519" strokeWidth={5} />
    <rect x={-56} y={124} width={112} height={52} fill="url(#lcPink)" stroke="#4C0519" strokeWidth={5} />
    {/* Seamless waist + choli */}
    <rect x={-42} y={102} width={84} height={26} fill="url(#lcSkin)" stroke="#241610" strokeWidth={4} />
    <rect x={-48} y={54} width={96} height={54} fill="#E11D48" stroke="#4C0519" strokeWidth={5} />
    <line x1={-46} y1={104} x2={46} y2={104} stroke="url(#lcGold)" strokeWidth={7} />
    {/* Raised dancing arms */}
    <rect x={-88} y={14} width={30} height={68} rx={4} fill="url(#lcSkin)" stroke="#18181B" strokeWidth={4} transform="rotate(-18 -72 64)" />
    <rect x={58} y={14} width={30} height={68} rx={4} fill="url(#lcSkin)" stroke="#18181B" strokeWidth={4} transform="rotate(18 72 64)" />
    {/* Head */}
    <rect x={-50} y={-46} width={100} height={96} fill="url(#lcSkin)" stroke="#18181B" strokeWidth={5} />
    <rect x={-54} y={-54} width={108} height={32} fill="#18181B" />
    <circle cx={0} cy={-16} r={5.5} fill="#DC2626" />
    <rect x={-26} y={-6} width={12} height={16} fill="#18181B" />
    <rect x={14} y={-6} width={12} height={16} fill="#18181B" />
    <path d="M -16 24 Q 0 38 16 24" stroke="#881337" strokeWidth={4} fill="none" />
    <rect x={-62} y={2} width={12} height={22} fill="url(#lcGold)" />
    <rect x={50} y={2} width={12} height={22} fill="url(#lcGold)" />
  </svg>
);

/** Sky Market boy in crisp waistcoat */
export const SkyBoyChar: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <svg width={220 * scale} height={410 * scale} viewBox="-110 -110 220 410" style={{ overflow: "visible" }}>
    <LyricCharDefs />
    <rect x={-32} y={208} width={26} height={82} rx={10} fill="#E2E8F0" stroke="#1E293B" strokeWidth={4} />
    <rect x={6} y={208} width={26} height={82} rx={10} fill="#CBD5E1" stroke="#1E293B" strokeWidth={4} />
    <path d="M -46 66 L 46 66 L 56 218 L -56 218 Z" fill="url(#lcKurta)" stroke="#1E293B" strokeWidth={4} />
    <path d="M -42 66 L -6 66 L -6 196 L -48 196 Z" fill="#1E293B" />
    <path d="M 6 66 L 42 66 L 48 196 L 6 196 Z" fill="#1E293B" />
    <circle cx={18} cy={104} r={4} fill="url(#lcGold)" />
    <circle cx={18} cy={136} r={4} fill="url(#lcGold)" />
    <circle cx={0} cy={12} r={44} fill="url(#lcSkin)" stroke="#1E293B" strokeWidth={4} />
    <path d="M -44 6 Q -42 -36 8 -34 Q 46 -30 44 4 Q 14 -12 -14 -6 Z" fill="#18121E" />
    <circle cx={16} cy={12} r={5} fill="#18121E" />
    <path d="M -10 34 Q 4 42 18 32" stroke="#78350F" strokeWidth={3} fill="none" strokeLinecap="round" />
  </svg>
);
