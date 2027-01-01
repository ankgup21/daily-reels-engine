import React from "react";

/**
 * Pure-code SVG props for SeriesReel & HorrorSeriesReel.
 * Zero external images, zero stock icons.
 */

export const DiamondNecklaceSVG: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <svg width={260 * scale} height={220 * scale} viewBox="-130 -110 260 220">
    <defs>
      <radialGradient id="diaGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#E0F2FE" />
        <stop offset="55%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="goldChain" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="50%" stopColor="#EAB308" />
        <stop offset="100%" stopColor="#A16207" />
      </linearGradient>
    </defs>
    <circle cx={0} cy={22} r={84} fill="url(#diaGlow)" opacity={0.35} />
    <path d="M -88 -68 C -86 38, 86 38, 88 -68" stroke="url(#goldChain)" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M -72 -42 C -62 28, 62 28, 72 -42" stroke="#FDE047" strokeWidth={3} strokeDasharray="4 8" fill="none" />
    {[-54, -28, 0, 28, 54].map((x, i) => {
      const y = i === 2 ? 42 : Math.abs(i - 2) === 1 ? 26 : 0;
      const r = i === 2 ? 22 : 12;
      return (
        <g key={i} transform={`translate(${x},${y})`}>
          <polygon points={`0,${-r} ${r * 0.8},0 0,${r} ${-r * 0.8},0`} fill="#E0F2FE" stroke="#0284C7" strokeWidth={3} />
          <polygon points={`0,${-r * 0.6} ${r * 0.45},0 0,${r * 0.45} ${-r * 0.45},0`} fill="#FFFFFF" opacity={0.85} />
        </g>
      );
    })}
  </svg>
);

export const PhoneNotesSVG: React.FC<{ progress: number }> = ({ progress }) => (
  <svg width={380} height={540} viewBox="0 0 380 540">
    <rect x={28} y={16} width={324} height={508} rx={42} fill="#0F172A" stroke="#64748B" strokeWidth={8} />
    <rect x={48} y={56} width={284} height={428} rx={22} fill="#1E293B" />
    <rect x={140} y={28} width={100} height={14} rx={7} fill="#334155" />
    {/* Screen crack */}
    <path d="M 88 92 L 138 164 L 122 212 L 190 250 M 138 164 L 182 146" stroke="#94A3B8" strokeWidth={2.5} fill="none" opacity={0.55} />
    <text x={72} y={108} fill="#FBBF24" fontSize={24} fontWeight={800} fontFamily="sans-serif">Is Saal Ka Hisaab</text>
    <line x1={68} y1={124} x2={312} y2={124} stroke="#334155" strokeWidth={2} />
    {[
      { y: 170, t: "College fees: ₹85,000", s: "PAID", c: "#22C55E", p: 0.1 },
      { y: 238, t: "Bike service", s: "CANCEL", c: "#94A3B8", p: 0.28 },
      { y: 306, t: "Mera toota chashma", s: "AGLE SAAL", c: "#F59E0B", p: 0.46 },
      { y: 382, t: "Bete ka naya iPhone", s: "DIWALI SAVE", c: "#38BDF8", p: 0.65 },
    ].map((row, idx) => (
      <g key={idx} opacity={Math.max(0, Math.min(1, (progress - row.p) * 5))}>
        <rect x={68} y={row.y - 30} width={244} height={54} rx={12} fill="#0F172A" opacity={0.78} />
        <text x={82} y={row.y - 4} fill="#F8FAFC" fontSize={18} fontWeight={700} fontFamily="sans-serif">{row.t}</text>
        <text x={82} y={row.y + 18} fill={row.c} fontSize={15} fontWeight={900} fontFamily="sans-serif">{row.s}</text>
      </g>
    ))}
  </svg>
);

export const TapedGlassesSVG: React.FC<{ taped?: boolean }> = ({ taped = true }) => (
  <svg width={320} height={120} viewBox="-160 -60 320 120">
    <rect x={-122} y={-34} width={98} height={68} rx={18} fill="rgba(226,232,240,0.18)" stroke={taped ? "#94A3B8" : "#FBBF24"} strokeWidth={9} />
    <rect x={24} y={-34} width={98} height={68} rx={18} fill="rgba(226,232,240,0.18)" stroke={taped ? "#94A3B8" : "#FBBF24"} strokeWidth={9} />
    <path d="M -24 -4 Q 0 -18 24 -4" stroke={taped ? "#94A3B8" : "#FBBF24"} strokeWidth={8} fill="none" />
    {taped ? (
      <g transform="rotate(-12)">
        <rect x={-22} y={-20} width={44} height={24} rx={3} fill="#E5E7EB" stroke="#9CA3AF" strokeWidth={2} opacity={0.95} />
      </g>
    ) : (
      <circle cx={96} cy={-26} r={10} fill="#FEF08A" />
    )}
  </svg>
);

export const RupeeNoteSVG: React.FC<{ label?: string }> = ({ label = "₹500" }) => (
  <svg width={320} height={150} viewBox="-160 -75 320 150">
    <rect x={-148} y={-64} width={296} height={128} rx={14} fill="#57606A" stroke="#D1D5DB" strokeWidth={5} />
    <rect x={-132} y={-48} width={264} height={96} rx={8} fill="#7C857A" />
    <circle cx={-66} cy={0} r={32} fill="#CBD5E1" opacity={0.55} />
    <text x={32} y={14} textAnchor="middle" fill="#FEF08A" fontSize={54} fontWeight={900} fontFamily="sans-serif">{label}</text>
    <text x={32} y={38} textAnchor="middle" fill="#E2E8F0" fontSize={14} fontWeight={700} fontFamily="sans-serif">DADI KA TEST</text>
  </svg>
);

export const IncenseSmokeSVG: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={340} height={380} viewBox="-170 -260 340 380">
    <rect x={-6} y={-6} width={12} height={110} rx={4} fill="#78350F" />
    <circle cx={0} cy={-8} r={8} fill="#F97316" />
    <circle cx={0} cy={-8} r={18} fill="#FBBF24" opacity={0.45 + 0.25 * Math.sin(frame * 0.25)} />
    {[0, 1, 2].map((i) => {
      const sway = Math.sin(frame * 0.09 + i * 2.1) * (24 + i * 14);
      const sway2 = Math.cos(frame * 0.07 + i * 1.4) * (36 + i * 18);
      return (
        <path
          key={i}
          d={`M 0 -16 C ${sway} -85, ${sway2} -160, ${-sway * 0.7} -245`}
          stroke="#FDE68A"
          strokeWidth={10 - i * 2}
          strokeLinecap="round"
          fill="none"
          opacity={0.32 - i * 0.07}
        />
      );
    })}
  </svg>
);

export const ChaiGlassSVG: React.FC<{ frame: number; count?: number }> = ({ frame, count = 4 }) => (
  <svg width={440} height={180} viewBox="-220 -90 440 180">
    {Array.from({ length: count }).map((_, i) => {
      const x = (i - (count - 1) / 2) * 96;
      const isFourth = i === 3;
      const s = Math.sin(frame * 0.1 + i) * 6;
      return (
        <g key={i} transform={`translate(${x}, ${isFourth ? -8 : 0})`}>
          <path d={`M -10 -46 Q ${s} -64 ${-s} -82`} stroke="#F8FAFC" strokeWidth={4} fill="none" opacity={0.55} />
          <path d={`M 8 -46 Q ${-s} -66 ${s} -84`} stroke="#F8FAFC" strokeWidth={3} fill="none" opacity={0.4} />
          <polygon points="-28,-40 28,-40 20,42 -20,42" fill={isFourth ? "#FEF3C7" : "#E2E8F0"} opacity={0.82} stroke="#0F172A" strokeWidth={4} />
          <polygon points="-23,-14 23,-14 18,38 -18,38" fill="#B45309" />
          <ellipse cx={0} cy={-14} rx={23} ry={5} fill="#D97706" />
          {isFourth ? <circle cx={0} cy={58} r={7} fill="#EF4444" /> : null}
        </g>
      );
    })}
  </svg>
);

export const DigitalClock2AM: React.FC<{ time?: string; flicker?: number }> = ({ time = "2:00 AM", flicker = 1 }) => (
  <svg width={460} height={190} viewBox="0 0 460 190">
    <rect x={16} y={16} width={428} height={158} rx={26} fill="#09090B" stroke="#3F3F46" strokeWidth={8} />
    <rect x={34} y={34} width={392} height={122} rx={16} fill="#190406" />
    <text
      x={230}
      y={122}
      textAnchor="middle"
      fill="#EF4444"
      fontSize={86}
      fontWeight={900}
      fontFamily="monospace"
      opacity={flicker}
      style={{ letterSpacing: 6 }}
    >
      {time}
    </text>
  </svg>
);

export const SindoorRingBedSVG: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={500} height={500} viewBox="-250 -250 500 500">
    <defs>
      <radialGradient id="sGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#DC2626" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx={0} cy={0} r={220} fill="url(#sGlow)" opacity={0.6 + 0.3 * Math.sin(frame * 0.14)} />
    <circle
      cx={0}
      cy={0}
      r={186}
      fill="none"
      stroke="#DC2626"
      strokeWidth={14}
      strokeDasharray="16 5"
      opacity={0.95}
    />
    <rect x={-96} y={-124} width={192} height={248} rx={16} fill="#1E293B" stroke="#0F172A" strokeWidth={8} />
    <rect x={-82} y={-108} width={76} height={46} rx={10} fill="#E2E8F0" />
    <rect x={6} y={-108} width={76} height={46} rx={10} fill="#E2E8F0" />
    <rect x={-86} y={-48} width={172} height={158} rx={12} fill="#7F1D1D" opacity={0.9} />
  </svg>
);

export const SatelliteRadarSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const angle = (frame * 3.2) % 360;
  return (
    <svg width={440} height={360} viewBox="-220 -180 440 360">
      <ellipse cx={0} cy={70} rx={170} ry={60} fill="#78350F" opacity={0.55} />
      <circle cx={0} cy={70} r={10} fill="#F97316" />
      <circle cx={0} cy={70} r={34} fill="none" stroke="#FB923C" strokeWidth={3} strokeDasharray="8 6" opacity={0.6} />
      <circle cx={0} cy={70} r={74} fill="none" stroke="#F97316" strokeWidth={2} opacity={0.4} />
      <ellipse cx={0} cy={-40} rx={168} ry={44} fill="none" stroke="#38BDF8" strokeWidth={2} strokeDasharray="6 8" opacity={0.65} />
      <g transform={`translate(${Math.cos((angle * Math.PI) / 180) * 168}, ${-40 + Math.sin((angle * Math.PI) / 180) * 44})`}>
        <polygon points="0,12 -34,115 34,115" fill="#EF4444" opacity={0.25} />
        <rect x={-16} y={-8} width={32} height={16} rx={3} fill="#E2E8F0" stroke="#0F172A" strokeWidth={2} />
        <rect x={-44} y={-5} width={26} height={10} fill="#38BDF8" />
        <rect x={18} y={-5} width={26} height={10} fill="#38BDF8" />
      </g>
    </svg>
  );
};

export const SeismographSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const pts: string[] = [];
  for (let i = 0; i <= 48; i++) {
    const x = -200 + i * 8.4;
    const spike = i > 18 && i < 34 ? Math.sin(i * 2.1 + frame * 0.45) * 62 : Math.sin(i * 0.8 + frame * 0.15) * 6;
    pts.push(`${x.toFixed(1)},${spike.toFixed(1)}`);
  }
  return (
    <svg width={440} height={160} viewBox="-220 -80 440 160">
      <rect x={-212} y={-72} width={424} height={144} rx={16} fill="#0F172A" stroke="#F97316" strokeWidth={3} />
      <line x1={-200} y1={0} x2={200} y2={0} stroke="#334155" strokeWidth={2} strokeDasharray="6 6" />
      <polyline points={pts.join(" ")} fill="none" stroke="#FBBF24" strokeWidth={5} strokeLinejoin="round" />
    </svg>
  );
};

export const BinaryZeroSVG: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={440} height={280} viewBox="-220 -140 440 280">
    {Array.from({ length: 12 }).map((_, i) => {
      const x = -185 + i * 33;
      const y = ((frame * (2 + (i % 3)) + i * 47) % 260) - 130;
      return (
        <text key={i} x={x} y={y} fill="#38BDF8" fontSize={22} fontFamily="monospace" fontWeight={700} opacity={0.35}>
          {i % 2 === 0 ? "0" : "1"}
        </text>
      );
    })}
    <circle cx={0} cy={0} r={96} fill="#0F172A" stroke="#FBBF24" strokeWidth={12} />
    <text x={0} y={42} textAnchor="middle" fill="#FEF08A" fontSize={132} fontWeight={900} fontFamily="sans-serif">
      0
    </text>
  </svg>
);

export const AlmirahKeySVG: React.FC<{ frame: number }> = ({ frame }) => {
  const rot = Math.sin(frame * 0.14) * 14;
  return (
    <svg width={380} height={360} viewBox="-190 -180 380 360">
      <rect x={-128} y={-158} width={256} height={316} rx={12} fill="#3E2723" stroke="#1B0F0D" strokeWidth={10} />
      <line x1={0} y1={-150} x2={0} y2={150} stroke="#1B0F0D" strokeWidth={8} />
      <rect x={-106} y={-132} width={86} height={264} rx={6} fill="#4E342E" />
      <rect x={20} y={-132} width={86} height={264} rx={6} fill="#4E342E" />
      <circle cx={-18} cy={6} r={12} fill="#D97706" />
      <g transform={`translate(24, 6) rotate(${rot})`}>
        <circle cx={0} cy={0} r={22} fill="none" stroke="#FBBF24" strokeWidth={9} />
        <rect x={18} y={-5} width={54} height={10} rx={3} fill="#FBBF24" />
        <rect x={54} y={5} width={8} height={14} fill="#FBBF24" />
        <rect x={64} y={5} width={8} height={10} fill="#FBBF24" />
      </g>
    </svg>
  );
};

export const RedEnvelopesSVG: React.FC = () => (
  <svg width={440} height={190} viewBox="-220 -95 440 190">
    {[-120, -40, 40, 120].map((x, i) => (
      <g key={i} transform={`translate(${x}, ${i % 2 === 0 ? -8 : 8}) rotate(${(i - 1.5) * 6})`}>
        <rect x={-42} y={-58} width={84} height={116} rx={6} fill="#991B1B" stroke="#FEF08A" strokeWidth={3} />
        <polygon points="-42,-58 0,-8 42,-58" fill="#B91C1C" stroke="#FEF08A" strokeWidth={2} />
        <circle cx={0} cy={-8} r={9} fill="#FBBF24" />
      </g>
    ))}
  </svg>
);
