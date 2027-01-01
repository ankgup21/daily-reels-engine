import React from "react";
import { interpolate } from "remotion";
import {
  AnanyaChar,
  DadajiChar,
  MaaChar,
} from "../nicheCharacters/FamilyCharacters";

/**
 * Upgraded v2 full-frame 1080x1920 illustrated room backgrounds,
 * human-silhouette Kavita / Shadow Child, grounded waist-up acting,
 * and distinct locations (bedroom, hallway clock wall, dining room, stormy window, gallery wall).
 */

export const DustMotesOverlay: React.FC<{ frame: number; color?: string; count?: number }> = ({
  frame,
  color = "#FDE68A",
  count = 28,
}) => (
  <svg
    width={1080}
    height={1920}
    viewBox="0 0 1080 1920"
    style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
  >
    {Array.from({ length: count }).map((_, i) => {
      const seed = (i * 197 + 53) % 1000;
      const x = (seed * 1.08 + Math.sin(frame * 0.018 + i) * 32) % 1080;
      const y = (1920 - ((frame * (0.45 + (i % 4) * 0.25) + i * 117) % 1920)) % 1920;
      const r = 1.8 + (i % 4) * 1.5;
      const op = 0.14 + 0.28 * (0.5 + 0.5 * Math.sin(frame * 0.06 + i * 1.7));
      return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={op} />;
    })}
  </svg>
);

/** Human eerie young-girl silhouette (replaces cute oval puppy-like ShadowChild!) */
export const EerieGirlSilhouette: React.FC<{
  scale?: number;
  armRaise?: number; // 0..1 raises right arm eerily toward viewer/window
  glowColor?: string;
}> = ({ scale = 1, armRaise = 0, glowColor = "#93C5FD" }) => {
  const armRot = interpolate(armRaise, [0, 1], [12, -56]);
  return (
    <svg width={300 * scale} height={460 * scale} viewBox="-150 -190 300 460" style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id="egAura" cx="50%" cy="35%" r="55%">
          <stop offset="0%" stopColor={glowColor} stopOpacity="0.42" />
          <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="egBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090D16" />
          <stop offset="72%" stopColor="#0D1320" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#0D1320" stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <ellipse cx={0} cy={-20} rx={120} ry={175} fill="url(#egAura)" />
      {/* Long wispy dark hair & two subtle braids */}
      <path d="M -56 -80 C -66 -152, 66 -152, 56 -80 L 68 -6 C 46 -22, 34 -42, 0 -40 C -34 -42, -46 -22, -68 -6 Z" fill="#070A10" />
      <path d="M -54 -44 Q -78 24 -64 84" stroke="#070A10" strokeWidth={18} strokeLinecap="round" fill="none" />
      <path d="M 54 -44 Q 78 24 64 84" stroke="#070A10" strokeWidth={18} strokeLinecap="round" fill="none" />
      {/* Human head */}
      <ellipse cx={0} cy={-86} rx={44} ry={52} fill="#0A0F1A" />
      {/* Faint eerie eyes */}
      <circle cx={-15} cy={-88} r={4.5} fill={glowColor} opacity={0.85} />
      <circle cx={15} cy={-88} r={4.5} fill={glowColor} opacity={0.85} />
      {/* Delicate neck & frock silhouette */}
      <rect x={-13} y={-38} width={26} height={32} fill="#0A0F1A" />
      <path d="M -36 -10 C -58 4, -84 126, -98 250 L 98 250 C 84 126, 58 4, 36 -10 Z" fill="url(#egBody)" />
      {/* Raising silhouette arm */}
      <g transform={`translate(40, 8) rotate(${armRot})`}>
        <path d="M -10 0 L 10 0 L 16 112 L -8 112 Z" fill="#090D16" />
        <circle cx={4} cy={118} r={11} fill="#090D16" />
      </g>
    </svg>
  );
};

/** Warm human framed portrait of young Kavita for Part 3 emotional reveal! */
export const KavitaWarmPortrait: React.FC = () => (
  <svg width={320} height={380} viewBox="-160 -190 320 380">
    <defs>
      <linearGradient id="kpBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FDE68A" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
    </defs>
    <rect x={-148} y={-178} width={296} height={356} rx={12} fill="#78350F" stroke="#FBBF24" strokeWidth={12} />
    <rect x={-126} y={-156} width={252} height={312} fill="url(#kpBg)" />
    {/* Smiling young girl */}
    <path d="M -78 156 C -70 72, -36 48, 0 48 C 36 48, 70 72, 78 156 Z" fill="#BE123C" stroke="#1C1917" strokeWidth={5} />
    <path d="M -32 48 L 0 88 L 32 48" fill="#FDE047" opacity={0.85} />
    <rect x={-14} y={24} width={28} height={30} fill="#D79662" stroke="#1C1917" strokeWidth={4} />
    {/* Hair braids */}
    <circle cx={-56} cy={-8} r={18} fill="#1C1917" />
    <circle cx={56} cy={-8} r={18} fill="#1C1917" />
    <circle cx={-56} cy={12} r={7} fill="#FACC15" />
    <circle cx={56} cy={12} r={7} fill="#FACC15" />
    <ellipse cx={0} cy={-32} rx={52} ry={58} fill="#F1C292" stroke="#1C1917" strokeWidth={5} />
    <path d="M -54 -36 C -54 -96, 54 -96, 54 -36 C 28 -68, -28 -68, -54 -36 Z" fill="#1C1917" />
    <circle cx={0} cy={-50} r={5} fill="#DC2626" />
    <circle cx={-19} cy={-30} r={6} fill="#1C1917" />
    <circle cx={19} cy={-30} r={6} fill="#1C1917" />
    <circle cx={-17} cy={-32} r={2} fill="#FFFFFF" />
    <circle cx={21} cy={-32} r={2} fill="#FFFFFF" />
    <path d="M -16 -6 Q 0 10 16 -6" stroke="#7F1D1D" strokeWidth={4.5} fill="none" strokeLinecap="round" />
    <rect x={-126} y={118} width={252} height={38} fill="rgba(28,25,23,0.78)" />
    <text x={0} y={144} textAnchor="middle" fill="#FEF08A" fontSize={22} fontWeight={900} letterSpacing={3}>
      KAVITA · 1998
    </text>
  </svg>
);

/** Distinct full-frame rooms: bedroom | dining | hallway | window | gallery */
export const HaveliRoomBackdrop: React.FC<{
  mood: "night" | "sepia" | "warm" | "dawn" | "crimson";
  room: "bedroom" | "dining" | "hallway" | "window" | "gallery";
  frame: number;
}> = ({ mood, room, frame }) => {
  const pal =
    mood === "sepia"
      ? { wallTop: "#3A220E", wallBot: "#1F1106", trim: "#5C3A1E", floor: "#1A0D05", light: "#FBBF24", sky: "#5C3A16" }
      : mood === "warm"
        ? { wallTop: "#2E1F2A", wallBot: "#171018", trim: "#473026", floor: "#22150E", light: "#FCD34D", sky: "#78350F" }
        : mood === "dawn"
          ? { wallTop: "#303354", wallBot: "#1C1F38", trim: "#4A3228", floor: "#291A12", light: "#FDE68A", sky: "#F59E0B" }
          : mood === "crimson"
            ? { wallTop: "#2B0910", wallBot: "#120407", trim: "#421016", floor: "#180608", light: "#EF4444", sky: "#450A0A" }
            : { wallTop: "#14253D", wallBot: "#08101E", trim: "#223447", floor: "#0B111C", light: "#93C5FD", sky: "#0F294A" };

  const sway = Math.sin(frame * 0.04) * 6;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id={`wb_${mood}_${room}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.wallTop} />
          <stop offset="72%" stopColor={pal.wallBot} />
          <stop offset="100%" stopColor={pal.floor} />
        </linearGradient>
        <linearGradient id={`sh_${mood}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor={pal.light} stopOpacity="0.24" />
          <stop offset="100%" stopColor={pal.light} stopOpacity="0" />
        </linearGradient>
        <radialGradient id="vigFull2" cx="50%" cy="46%" r="65%">
          <stop offset="52%" stopColor="transparent" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.72)" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill={`url(#wb_${mood}_${room})`} />

      {/* Architectural wainscoting & wooden floor */}
      <rect x={0} y={1080} width={1080} height={18} fill={pal.trim} />
      <rect x={0} y={1098} width={1080} height={240} fill={pal.wallBot} opacity={0.82} />
      {Array.from({ length: 5 }).map((_, i) => (
        <rect key={i} x={40 + i * 204} y={1126} width={176} height={186} rx={8} fill="none" stroke={pal.trim} strokeWidth={5} opacity={0.65} />
      ))}
      <polygon points="0,1338 1080,1338 1080,1920 0,1920" fill={pal.floor} />
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={i} x1={-120 + i * 220} y1={1338} x2={-360 + i * 310} y2={1920} stroke="#000" strokeWidth={3} opacity={0.28} />
      ))}

      {/* Room-specific architectural landmarks! */}
      {room === "bedroom" ? (
        <>
          <g transform="translate(86, 340)">
            <rect x={-16} y={-16} width={272} height={392} rx={10} fill="#22140D" stroke="#090605" strokeWidth={8} />
            <rect x={0} y={0} width={240} height={360} fill={pal.sky} />
            <circle cx={166} cy={86} r={38} fill={pal.light} opacity={0.78} />
            {[60, 120, 180].map((bx) => (
              <rect key={bx} x={bx - 4} y={0} width={8} height={360} fill="#0F0B0A" />
            ))}
            <rect x={0} y={175} width={240} height={10} fill="#0F0B0A" />
            <polygon points={`0,0 240,0 ${580 + sway},1560 ${-60 + sway},1560`} fill={`url(#sh_${mood})`} />
          </g>
          <g transform="translate(756, 460)">
            <rect x={0} y={0} width={240} height={18} rx={4} fill="#3E2723" stroke="#090605" strokeWidth={4} />
            <rect x={28} y={-50} width={34} height={50} rx={6} fill="#94A3B8" stroke="#0F172A" strokeWidth={3} />
            <ellipse cx={166} cy={-8} rx={26} ry={10} fill="#D97706" stroke="#090605" strokeWidth={3} />
            <ellipse cx={166} cy={-32} rx={10} ry={22 + Math.sin(frame * 0.35) * 4} fill="#FBBF24" />
            <circle cx={166} cy={-28} r={54} fill="#F59E0B" opacity={0.16} />
          </g>
        </>
      ) : room === "dining" ? (
        <>
          {/* Arched dining sideboard + framed still-life + vertical wallpaper stripes */}
          {Array.from({ length: 12 }).map((_, i) => (
            <rect key={i} x={i * 90} y={0} width={22} height={1080} fill={pal.trim} opacity={0.14} />
          ))}
          <rect x={390} y={320} width={300} height={210} rx={12} fill="#1F140E" stroke={pal.trim} strokeWidth={10} />
          <ellipse cx={540} cy={425} rx={72} ry={42} fill="#B45309" opacity={0.45} />
          <circle cx={520} cy={416} r={16} fill="#F59E0B" opacity={0.5} />
          <circle cx={562} cy={422} r={14} fill="#EF4444" opacity={0.5} />
        </>
      ) : room === "window" ? (
        /* Dramatic full-center stormy barred window! */
        <g transform="translate(210, 290)">
          <rect x={-26} y={-26} width={712} height={762} rx={18} fill="#1B100A" stroke="#050304" strokeWidth={14} />
          <rect x={0} y={0} width={660} height={710} fill={pal.sky} />
          <circle cx={490} cy={140} r={88} fill={pal.light} opacity={0.85} />
          <circle cx={490} cy={140} r={180} fill={pal.light} opacity={0.14} />
          {/* Iron grill */}
          {[165, 330, 495].map((bx) => (
            <rect key={bx} x={bx - 7} y={0} width={14} height={710} fill="#090605" />
          ))}
          {[236, 472].map((by) => (
            <rect key={by} x={0} y={by - 7} width={660} height={14} fill="#090605" />
          ))}
          <polygon points={`0,0 660,0 ${880 + sway},1640 ${-180 + sway},1640`} fill={`url(#sh_${mood})`} />
        </g>
      ) : room === "gallery" ? (
        /* Warm living-room gallery wall with smaller flanking family frames */
        <>
          {[140, 810].map((fx, i) => (
            <g key={i} transform={`translate(${fx}, 370)`}>
              <rect x={0} y={0} width={134} height={168} rx={8} fill="#3E2723" stroke="#D97706" strokeWidth={6} />
              <rect x={16} y={16} width={102} height={136} fill="#57534E" />
              <circle cx={67} cy={62} r={22} fill="#1C1917" />
              <path d="M 32 152 C 32 98, 102 98, 102 152 Z" fill="#1C1917" />
            </g>
          ))}
          <ellipse cx={540} cy={380} rx={420} ry={340} fill="#FDE68A" opacity={0.12} />
        </>
      ) : (
        /* Hallway paneled wall */
        Array.from({ length: 4 }).map((_, i) => (
          <rect key={i} x={60 + i * 252} y={240} width={204} height={760} rx={12} fill="none" stroke={pal.trim} strokeWidth={8} opacity={0.38} />
        ))
      )}

      <rect width={1080} height={1920} fill="url(#vigFull2)" />
    </svg>
  );
};

export const CarvedAlmirahScene: React.FC<{
  frame: number;
  openAmt: number;
  keyGlow?: boolean;
  keyRotate?: number;
}> = ({ frame, openAmt, keyGlow = false, keyRotate = 0 }) => {
  const doorSkew = interpolate(openAmt, [0, 1], [0, -28]);
  const doorScaleX = interpolate(openAmt, [0, 1], [1, 0.22]);

  return (
    <svg width={760} height={920} viewBox="-380 -460 760 920">
      <defs>
        <linearGradient id="wd2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#633D26" />
          <stop offset="55%" stopColor="#3E2314" />
          <stop offset="100%" stopColor="#1E1008" />
        </linearGradient>
        <radialGradient id="ag2" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#B91C1C" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#090605" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={0} cy={416} rx={300} ry={34} fill="#000" opacity={0.55} />
      <rect x={-292} y={-404} width={584} height={46} rx={10} fill="#2D180C" stroke="#090605" strokeWidth={9} />
      <rect x={-268} y={-360} width={536} height={740} rx={12} fill="#140905" stroke="#090605" strokeWidth={10} />
      <rect x={-246} y={376} width={58} height={38} rx={6} fill="#24130A" stroke="#090605" strokeWidth={7} />
      <rect x={188} y={376} width={58} height={38} rx={6} fill="#24130A" stroke="#090605" strokeWidth={7} />
      <rect x={-244} y={-334} width={488} height={688} fill="#1B0906" />
      <circle cx={0} cy={-20} r={260} fill="url(#ag2)" opacity={openAmt} />
      <line x1={-240} y1={-40} x2={240} y2={-40} stroke="#3E2314" strokeWidth={16} />
      <line x1={-240} y1={170} x2={240} y2={170} stroke="#3E2314" strokeWidth={16} />

      {openAmt > 0.15 ? (
        <g opacity={Math.min(1, openAmt * 1.4)}>
          {[-135, -45, 45, 135].map((ex, i) => (
            <g key={i} transform={`translate(${ex}, ${-100 + Math.sin(frame * 0.08 + i) * 4}) rotate(${(i - 1.5) * 7})`}>
              <rect x={-38} y={-52} width={76} height={104} rx={6} fill="#991B1B" stroke="#FDE68A" strokeWidth={3.5} />
              <polygon points="-38,-52 0,-4 38,-52" fill="#B91C1C" stroke="#FDE68A" strokeWidth={2} />
              <circle cx={0} cy={-4} r={10} fill="#FBBF24" />
            </g>
          ))}
          <g transform="translate(0, 82) rotate(-4)">
            <rect x={-64} y={-74} width={128} height={148} rx={6} fill="#FEF3C7" stroke="#78350F" strokeWidth={6} />
            <rect x={-50} y={-60} width={100} height={102} fill="#334155" />
            <circle cx={0} cy={-24} r={22} fill="#0F172A" />
            <path d="M -30 42 C -30 2, 30 2, 30 42 Z" fill="#0F172A" />
          </g>
        </g>
      ) : null}

      <g transform={`translate(-254, 0) scale(${doorScaleX}, 1) skewY(${doorSkew})`}>
        <rect x={0} y={-346} width={250} height={712} rx={6} fill="url(#wd2)" stroke="#090605" strokeWidth={9} />
        <rect x={28} y={-308} width={194} height={286} rx={8} fill="#2E1A0E" stroke="#140A05" strokeWidth={5} />
        <rect x={28} y={24} width={194} height={294} rx={8} fill="#2E1A0E" stroke="#140A05" strokeWidth={5} />
        <circle cx={212} cy={4} r={14} fill="#D97706" stroke="#090605" strokeWidth={4} />
      </g>
      <g transform={`translate(254, 0) scale(${doorScaleX}, 1) skewY(${-doorSkew})`}>
        <rect x={-250} y={-346} width={250} height={712} rx={6} fill="url(#wd2)" stroke="#090605" strokeWidth={9} />
        <rect x={-222} y={-308} width={194} height={286} rx={8} fill="#2E1A0E" stroke="#140A05" strokeWidth={5} />
        <rect x={-222} y={24} width={194} height={294} rx={8} fill="#2E1A0E" stroke="#140A05" strokeWidth={5} />
        <rect x={-228} y={-28} width={34} height={76} rx={8} fill="#B45309" stroke="#090605" strokeWidth={4} />
        <circle cx={-211} cy={8} r={7} fill="#090605" />
        <g transform={`translate(-211, 8) rotate(${keyRotate})`}>
          {keyGlow ? <circle cx={0} cy={0} r={54} fill="#FBBF24" opacity={0.28 + 0.16 * Math.sin(frame * 0.25)} /> : null}
          <rect x={0} y={-7} width={96} height={14} rx={4} fill="#FBBF24" stroke="#090605" strokeWidth={3} />
          <rect x={54} y={7} width={10} height={20} fill="#FBBF24" stroke="#090605" strokeWidth={2} />
          <rect x={70} y={7} width={10} height={14} fill="#FBBF24" stroke="#090605" strokeWidth={2} />
          <circle cx={106} cy={0} r={28} fill="none" stroke="#FBBF24" strokeWidth={12} />
        </g>
      </g>
    </svg>
  );
};

export const PendulumClockScene: React.FC<{ frame: number; stopped: boolean }> = ({ frame, stopped }) => {
  const swing = stopped ? 0 : Math.sin(frame * 0.12) * 20;
  const minAngle = stopped ? 0 : (frame * 1.4) % 360;
  return (
    <svg width={560} height={780} viewBox="-280 -340 560 780">
      <rect x={-168} y={-286} width={336} height={640} rx={28} fill="#3E2314" stroke="#090605" strokeWidth={12} />
      <rect x={-136} y={-250} width={272} height={272} rx={136} fill="#FEF3C7" stroke="#B45309" strokeWidth={14} />
      {Array.from({ length: 12 }).map((_, i) => {
        const ang = (i * 30 * Math.PI) / 180;
        return (
          <line key={i} x1={Math.sin(ang) * 102} y1={-114 - Math.cos(ang) * 102} x2={Math.sin(ang) * 120} y2={-114 - Math.cos(ang) * 120} stroke="#1C1917" strokeWidth={i % 3 === 0 ? 7 : 4} />
        );
      })}
      <text x={0} y={-40} textAnchor="middle" fill="#B91C1C" fontSize={36} fontWeight={900} fontFamily="monospace">
        11:00 PM
      </text>
      <g transform="translate(0, -114)">
        <line x1={0} y1={0} x2={Math.sin((330 * Math.PI) / 180) * 68} y2={-Math.cos((330 * Math.PI) / 180) * 68} stroke="#0F172A" strokeWidth={12} strokeLinecap="round" />
        <line x1={0} y1={0} x2={Math.sin((minAngle * Math.PI) / 180) * 98} y2={-Math.cos((minAngle * Math.PI) / 180) * 98} stroke="#B91C1C" strokeWidth={7} strokeLinecap="round" />
        <circle cx={0} cy={0} r={11} fill="#B45309" stroke="#090605" strokeWidth={3} />
      </g>
      <rect x={-96} y={56} width={192} height={248} rx={12} fill="#140A05" stroke="#B45309" strokeWidth={6} />
      <g transform={`translate(0, 62) rotate(${swing})`}>
        <line x1={0} y1={0} x2={0} y2={192} stroke="#FBBF24" strokeWidth={7} />
        <circle cx={0} cy={196} r={34} fill="#F59E0B" stroke="#090605" strokeWidth={5} />
      </g>
    </svg>
  );
};

export const ChildPhotoFlipScene: React.FC<{ progress: number }> = ({ progress }) => {
  const flipped = progress > 0.36;
  const rotY = interpolate(progress, [0.22, 0.5], [0, 180], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ perspective: 1400 }}>
      <div
        style={{
          width: 500,
          height: 590,
          background: flipped ? "#FDECC8" : "#1E293B",
          border: "18px solid #FEF3C7",
          borderRadius: 16,
          boxShadow: "0 30px 90px rgba(0,0,0,0.8)",
          transform: `rotate(-2.5deg) rotateY(${rotY}deg)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 36,
        }}
      >
        {!flipped ? (
          <EerieGirlSilhouette scale={0.98} glowColor="#CBD5E1" />
        ) : (
          <div style={{ transform: "scaleX(-1)", textAlign: "center" }}>
            <div style={{ fontSize: 30, color: "#78350F", fontWeight: 800, letterSpacing: 3, marginBottom: 24 }}>
              ANANYA KI HANDWRITING
            </div>
            <div style={{ fontSize: 56, color: "#991B1B", fontWeight: 900, lineHeight: 1.35, fontStyle: "italic" }}>
              “Ise kabhi bahar mat nikalna!”
            </div>
            <div style={{ height: 6, background: "#B91C1C", marginTop: 28, borderRadius: 99 }} />
          </div>
        )}
      </div>
    </div>
  );
};

export const GhungrooRattleScene: React.FC<{ frame: number }> = ({ frame }) => {
  const shake = Math.sin(frame * 1.1) * 14;
  return (
    <svg width={640} height={260} viewBox="-320 -130 640 260">
      {[0, 1, 2].map((i) => {
        const r = 60 + ((frame * 5 + i * 70) % 190);
        const op = Math.max(0, 1 - r / 250);
        return <circle key={i} cx={0} cy={0} r={r} fill="none" stroke="#FBBF24" strokeWidth={5} opacity={op * 0.65} />;
      })}
      <path d={`M -160 -20 Q 0 ${50 + shake * 0.4} 160 -20`} stroke="#B91C1C" strokeWidth={18} fill="none" strokeLinecap="round" />
      {[-110, -55, 0, 55, 110].map((x, i) => (
        <g key={i} transform={`translate(${x}, ${18 + (i % 2) * 14 + Math.sin(frame * 0.9 + i) * 6})`}>
          <circle cx={0} cy={0} r={24} fill="#F59E0B" stroke="#090605" strokeWidth={5} />
          <circle cx={-6} cy={-7} r={6} fill="#FEF08A" />
          <line x1={-10} y1={10} x2={10} y2={10} stroke="#090605" strokeWidth={4} />
        </g>
      ))}
    </svg>
  );
};

export const HospitalRecord1998Scene: React.FC<{ progress: number }> = ({ progress }) => {
  const barW = interpolate(progress, [0.15, 0.7], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ width: 690, background: "#F5ECD7", borderRadius: 18, padding: "46px 52px", border: "10px solid #78350F", boxShadow: "0 28px 80px rgba(0,0,0,0.8)", transform: `rotate(-2deg) scale(${0.95 + progress * 0.08})`, color: "#1C1917" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "4px solid #78350F", paddingBottom: 18 }}>
        <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: 2 }}>HOSPITAL RECORD</div>
        <div style={{ fontSize: 28, fontWeight: 900, color: "#B91C1C", border: "4px solid #B91C1C", padding: "6px 16px", borderRadius: 8 }}>1998</div>
      </div>
      <div style={{ marginTop: 34, fontSize: 28, fontWeight: 700, color: "#57534E" }}>PATIENT NAME:</div>
      <div style={{ position: "relative", marginTop: 12, padding: "14px 20px", borderRadius: 10, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, width: `${barW}%`, background: "rgba(220,38,38,0.24)" }} />
        <div style={{ position: "relative", fontSize: 78, fontWeight: 900, color: "#991B1B", letterSpacing: 6 }}>KAVITA</div>
      </div>
      <div style={{ marginTop: 28, fontSize: 26, fontWeight: 800, color: "#44403C", lineHeight: 1.45 }}>
        STATUS: SECRET ADMISSION<br />
        RELATION: ELDER DAUGHTER
      </div>
    </div>
  );
};

export const DiningTableThalisScene: React.FC<{ progress: number; warmMode?: boolean }> = ({ progress, warmMode = false }) => {
  const slideX = warmMode ? 0 : interpolate(progress, [0.18, 0.78], [0, -82], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <svg width={940} height={560} viewBox="-470 -240 940 560">
      <line x1={0} y1={-240} x2={0} y2={-130} stroke="#090605" strokeWidth={8} />
      <polygon points="-64,-86 64,-86 24,-136 -24,-136" fill={warmMode ? "#F59E0B" : "#334155"} stroke="#090605" strokeWidth={6} />
      <polygon points="-64,-86 64,-86 410,280 -410,280" fill={warmMode ? "#FDE68A" : "#93C5FD"} opacity={warmMode ? 0.18 : 0.11} />
      <polygon points="-350,24 350,24 445,232 -445,232" fill="#4A2A18" stroke="#090605" strokeWidth={10} />
      <rect x={-425} y={232} width={850} height={42} fill="#2A160B" stroke="#090605" strokeWidth={7} />
      {[-230, 0, 230].map((tx, i) => {
        const isThird = i === 2;
        return (
          <g key={i} transform={`translate(${tx + (isThird ? slideX : 0)}, 122)`}>
            {isThird && !warmMode ? (
              <ellipse cx={-slideX * 0.45} cy={12} rx={76} ry={24} fill="#EF4444" opacity={0.32} />
            ) : null}
            <ellipse cx={0} cy={0} rx={78} ry={30} fill={warmMode ? "#FBBF24" : "#CBD5E1"} stroke="#090605" strokeWidth={5} />
            <ellipse cx={0} cy={-3} rx={62} ry={22} fill={warmMode ? "#FEF08A" : "#94A3B8"} />
            {isThird && warmMode ? (
              <g transform="translate(0, -18)">
                <ellipse cx={0} cy={8} rx={18} ry={8} fill="#D97706" />
                <ellipse cx={0} cy={-10} rx={7} ry={18} fill="#FBBF24" />
              </g>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
};

export const LetterRevealScene: React.FC<{ progress: number }> = ({ progress }) => (
  <div style={{ width: 700, background: "#FEF6E4", borderRadius: 20, padding: "46px 50px", border: "10px solid #B45309", boxShadow: "0 28px 90px rgba(245,158,11,0.3)", transform: `scale(${0.92 + progress * 0.08})` }}>
    <div style={{ fontSize: 28, color: "#92400E", fontWeight: 900, letterSpacing: 3, marginBottom: 16 }}>DADAJI KA AAKHIRI KHAT</div>
    <div style={{ fontSize: 42, color: "#1C1917", fontWeight: 800, lineHeight: 1.4, fontStyle: "italic" }}>
      “Kavita meri bhi beti jaisi thi. Uske ilaaj ke liye poora ghar girvi rakh diya… par use kabhi akela nahi chhoda.”
    </div>
    <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 26 }}>
      <div style={{ border: "4px solid #DC2626", color: "#DC2626", padding: "8px 20px", borderRadius: 10, fontWeight: 900, fontSize: 24, transform: "rotate(-6deg)" }}>
        HOME MORTGAGED · 1998
      </div>
    </div>
  </div>
);

/** Grounded Waist-Up Cast — NEVER floats in mid-air! Anchored solidly to the bottom foreground! */
export const BigCastGrounded: React.FC<{
  left?: "maa" | "dadaji" | "ananya" | "none";
  right?: "maa" | "dadaji" | "ananya" | "girl" | "none";
  leftMood?: "calm" | "shocked" | "stern" | "worried" | "whisper";
  rightMood?: "calm" | "shocked" | "stern" | "worried" | "whisper";
  frame: number;
  armRaise?: number;
}> = ({ left = "none", right = "none", leftMood = "worried", rightMood = "shocked", frame, armRaise = 0 }) => {
  const breath = Math.sin(frame * 0.07) * 6;
  const renderOne = (who: string, mood: "calm" | "shocked" | "stern" | "worried" | "whisper") => {
    if (who === "maa") return <MaaChar mood={mood} scale={1.72} />;
    if (who === "dadaji") return <DadajiChar mood={mood} scale={1.78} />;
    if (who === "ananya") return <AnanyaChar mood={mood} scale={1.72} />;
    if (who === "girl") return <EerieGirlSilhouette scale={1.2} armRaise={armRaise} />;
    return null;
  };
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        gap: 10,
        transform: `translateY(${breath + 36}px)`,
        pointerEvents: "none",
      }}
    >
      {renderOne(left, leftMood)}
      {renderOne(right, rightMood)}
    </div>
  );
};
