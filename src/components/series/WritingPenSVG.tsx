import React from "react";

/**
 * Pure-code animated Writing-Pen / Chalkboard stroke-drawing engine for explainer videos.
 * Draws SVG paths progressively via strokeDashoffset and moves an angled stylus/pen nib
 * smoothly along the exact active tip with glowing ink particles.
 */

type StrokeItem = {
  d: string;
  color: string;
  width?: number;
  len: number;
  /** Approximate end/anchor x,y segments for smooth pen tracking */
  tip: (t: number) => [number, number];
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const PenNib: React.FC<{ x: number; y: number; color: string; writing: boolean }> = ({
  x,
  y,
  color,
  writing,
}) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(38)`}>
    {/* Ink glow at tip */}
    {writing ? (
      <>
        <circle cx={0} cy={0} r={14} fill={color} opacity={0.35} />
        <circle cx={0} cy={0} r={5} fill="#FFFFFF" opacity={0.9} />
      </>
    ) : null}
    {/* Metallic nib */}
    <polygon points="0,0 -10,-26 10,-26" fill="#E2E8F0" stroke="#0F172A" strokeWidth={2.5} />
    <line x1={0} y1={-2} x2={0} y2={-18} stroke="#0F172A" strokeWidth={2} />
    {/* Gold ferrule */}
    <rect x={-11} y={-38} width={22} height={13} rx={3} fill="#FBBF24" stroke="#0F172A" strokeWidth={2.5} />
    {/* Matte pen barrel */}
    <rect x={-12} y={-136} width={24} height={99} rx={8} fill="#1E293B" stroke="#F8FAFC" strokeWidth={2.5} />
    <rect x={-6} y={-126} width={6} height={74} rx={3} fill={color} opacity={0.75} />
    {/* Stylus cap */}
    <rect x={-11} y={-148} width={22} height={14} rx={5} fill="#F59E0B" stroke="#0F172A" strokeWidth={2} />
  </g>
);

const WhiteboardFrame: React.FC<{
  title: string;
  accent: string;
  children: React.ReactNode;
}> = ({ title, accent, children }) => (
  <div
    style={{
      background: "linear-gradient(160deg, #0D1526 0%, #111E35 100%)",
      border: `5px solid ${accent}`,
      borderRadius: 34,
      padding: "24px 26px",
      boxShadow: `0 22px 64px ${accent}2E, inset 0 0 40px rgba(255,255,255,0.03)`,
      position: "relative",
      width: 680,
    }}
  >
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10,
        padding: "0 12px",
      }}
    >
      <span style={{ fontSize: 22, fontWeight: 900, letterSpacing: 3, color: accent }}>
        {title}
      </span>
      <span style={{ display: "flex", gap: 8 }}>
        {["#EF4444", "#FBBF24", "#22C55E"].map((c, i) => (
          <span
            key={i}
            style={{ width: 12, height: 12, borderRadius: "50%", background: c, opacity: 0.85 }}
          />
        ))}
      </span>
    </div>
    {children}
  </div>
);

/** Live stroke-by-stroke drawing sequence with trailing pen nib */
const AnimatedStrokesBoard: React.FC<{
  title: string;
  accent: string;
  progress: number;
  strokes: StrokeItem[];
  labels?: { x: number; y: number; text: string; color: string; size?: number; showAt: number }[];
  viewBox?: string;
}> = ({ title, accent, progress, strokes, labels = [], viewBox = "0 0 620 330" }) => {
  const n = strokes.length;
  const clamped = Math.max(0, Math.min(1, progress));
  const scaled = clamped * n;
  const activeIdx = Math.min(n - 1, Math.floor(scaled));
  const activeLocal = Math.max(0, Math.min(1, scaled - activeIdx));
  const [penX, penY] = strokes[activeIdx].tip(activeLocal);
  const writing = clamped > 0.01 && clamped < 0.99;

  return (
    <WhiteboardFrame title={title} accent={accent}>
      <svg width={620} height={330} viewBox={viewBox} style={{ overflow: "visible" }}>
        {/* Subtle ruled grid */}
        {[82, 165, 248].map((y) => (
          <line key={y} x1={20} y1={y} x2={600} y2={y} stroke="#334155" strokeWidth={1.5} strokeDasharray="6 10" opacity={0.45} />
        ))}
        {/* Progressive strokes */}
        {strokes.map((s, i) => {
          const t = i < activeIdx ? 1 : i === activeIdx ? activeLocal : 0;
          return (
            <path
              key={i}
              d={s.d}
              fill="none"
              stroke={s.color}
              strokeWidth={s.width || 7}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={s.len}
              strokeDashoffset={s.len * (1 - t)}
            />
          );
        })}
        {/* Pop-in chalk labels */}
        {labels.map((lb, i) => {
          const op = Math.max(0, Math.min(1, (clamped - lb.showAt) * 5));
          return (
            <text
              key={i}
              x={lb.x}
              y={lb.y}
              textAnchor="middle"
              fill={lb.color}
              fontSize={lb.size || 30}
              fontWeight={900}
              fontFamily="system-ui, sans-serif"
              opacity={op}
            >
              {lb.text}
            </text>
          );
        })}
        <PenNib x={penX} y={penY} color={accent} writing={writing} />
      </svg>
    </WhiteboardFrame>
  );
};

/** Zero Ka Aavishkar — live pen-drawn boards per beat */
export const ZeroExplainerBoard: React.FC<{ sceneIdx: number; localProgress: number }> = ({
  sceneIdx,
  localProgress,
}) => {
  const p = Math.min(1, localProgress * 1.18);

  if (sceneIdx <= 1) {
    return (
      <AnimatedStrokesBoard
        title={sceneIdx === 0 ? "ANCIENT SYMBOL → 0" : "499 CE · PATNA · ARYABHATA"}
        accent="#FBBF24"
        progress={p}
        strokes={[
          {
            d: "M 190 95 L 155 185 M 190 95 L 225 185 M 148 185 L 232 185",
            color: "#94A3B8",
            len: 310,
            tip: (t) => [lerp(155, 225, t), lerp(110, 185, t)],
          },
          {
            d: "M 265 145 L 345 145 M 322 122 L 348 145 L 322 168",
            color: "#38BDF8",
            len: 170,
            tip: (t) => [lerp(265, 348, t), 145],
          },
          {
            d: "M 455 82 C 510 82, 520 208, 455 208 C 390 208, 400 82, 455 82 Z",
            color: "#FEF08A",
            width: 11,
            len: 440,
            tip: (t) => [
              455 + Math.sin(t * Math.PI * 2) * 54,
              145 - Math.cos(t * Math.PI * 2) * 63,
            ],
          },
        ]}
        labels={[
          { x: 190, y: 252, text: "WEDGE MARK", color: "#94A3B8", size: 22, showAt: 0.25 },
          { x: 455, y: 252, text: sceneIdx === 1 ? "PLACE VALUE: 1→10→100" : "INDIA'S ZERO", color: "#FBBF24", size: 22, showAt: 0.72 },
        ]}
      />
    );
  }

  if (sceneIdx === 2) {
    return (
      <AnimatedStrokesBoard
        title="628 CE · BRAHMAGUPTA RULES"
        accent="#FBBF24"
        progress={p}
        strokes={[
          {
            d: "M 70 112 L 550 112",
            color: "#334155",
            width: 3,
            len: 480,
            tip: (t) => [lerp(70, 550, t), 112],
          },
          {
            d: "M 135 205 L 495 205",
            color: "#FBBF24",
            width: 6,
            len: 360,
            tip: (t) => [lerp(135, 495, t), 205],
          },
          {
            d: "M 135 276 L 495 276",
            color: "#38BDF8",
            width: 6,
            len: 360,
            tip: (t) => [lerp(135, 495, t), 276],
          },
        ]}
        labels={[
          { x: 310, y: 80, text: "'0' = ASLI NUMBER!", color: "#FEF08A", size: 32, showAt: 0.12 },
          { x: 310, y: 186, text: "5  +  0  =  5", color: "#FEF08A", size: 58, showAt: 0.38 },
          { x: 310, y: 260, text: "5  −  5  =  0", color: "#38BDF8", size: 58, showAt: 0.72 },
        ]}
      />
    );
  }

  return (
    <AnimatedStrokesBoard
      title={sceneIdx === 3 ? "ROUTE TO BINARY CODE" : "0 & 1 POWER YOUR SCREEN"}
      accent="#38BDF8"
      progress={p}
      strokes={[
        {
          d: "M 95 215 Q 200 72 310 175",
          color: "#FBBF24",
          width: 8,
          len: 290,
          tip: (t) => [lerp(95, 310, t), 215 - Math.sin(t * Math.PI) * 100],
        },
        {
          d: "M 310 175 Q 415 72 525 185",
          color: "#38BDF8",
          width: 8,
          len: 280,
          tip: (t) => [lerp(310, 525, t), 175 - Math.sin(t * Math.PI) * 85],
        },
        {
          d: "M 230 278 C 280 245, 340 245, 390 278",
          color: "#22C55E",
          width: 6,
          len: 190,
          tip: (t) => [lerp(230, 390, t), 278 - Math.sin(t * Math.PI) * 26],
        },
      ]}
      labels={[
        { x: 95, y: 248, text: "INDIA", color: "#FBBF24", size: 24, showAt: 0.1 },
        { x: 310, y: 215, text: "BAGHDAD", color: "#E2E8F0", size: 24, showAt: 0.38 },
        { x: 525, y: 222, text: "0 / 1", color: "#22C55E", size: 30, showAt: 0.68 },
        { x: 310, y: 310, text: sceneIdx >= 4 ? "PINGALA → BINARY LOGIC" : "AL-KHWARIZMI → EUROPE", color: "#38BDF8", size: 22, showAt: 0.8 },
      ]}
    />
  );
};

/** Pokhran 1998 — live pen-drawn blueprint & seismograph */
export const PokhranExplainerBoard: React.FC<{ sceneIdx: number; localProgress: number }> = ({
  sceneIdx,
  localProgress,
}) => {
  const p = Math.min(1, localProgress * 1.18);

  if (sceneIdx <= 1) {
    return (
      <AnimatedStrokesBoard
        title="POKHRAN · ORBITAL BLIND-SPOT"
        accent="#F97316"
        progress={p}
        strokes={[
          {
            d: "M 70 242 Q 210 198 310 232 Q 430 192 550 242",
            color: "#D97706",
            width: 6,
            len: 500,
            tip: (t) => [lerp(70, 550, t), 230 + Math.sin(t * Math.PI * 3) * 14],
          },
          {
            d: "M 100 105 C 190 48, 430 48, 520 105",
            color: "#38BDF8",
            width: 5,
            len: 460,
            tip: (t) => [lerp(100, 520, t), 105 - Math.sin(t * Math.PI) * 44],
          },
          {
            d: "M 310 72 L 245 232 L 375 232 Z",
            color: "#EF4444",
            width: 4,
            len: 520,
            tip: (t) => [lerp(245, 375, t), 160],
          },
        ]}
        labels={[
          { x: 310, y: 54, text: "SPY SATELLITE ORBIT", color: "#38BDF8", size: 22, showAt: 0.35 },
          { x: 310, y: 282, text: sceneIdx === 1 ? "NIGHT WORK · ZERO TRACKS" : "3 UNDERGROUND SHAFTS", color: "#FBBF24", size: 24, showAt: 0.7 },
        ]}
      />
    );
  }

  if (sceneIdx === 2) {
    return (
      <AnimatedStrokesBoard
        title="CLASSIFIED DOSSIER · 1998"
        accent="#F97316"
        progress={p}
        strokes={[
          {
            d: "M 95 78 L 525 78 L 525 256 L 95 256 Z",
            color: "#F97316",
            width: 6,
            len: 1220,
            tip: (t) =>
              t < 0.25
                ? [lerp(95, 525, t * 4), 78]
                : t < 0.5
                  ? [525, lerp(78, 256, (t - 0.25) * 4)]
                  : t < 0.75
                    ? [lerp(525, 95, (t - 0.5) * 4), 256]
                    : [95, lerp(256, 78, (t - 0.75) * 4)],
          },
        ]}
        labels={[
          { x: 310, y: 126, text: "CODE NAME", color: "#94A3B8", size: 24, showAt: 0.2 },
          { x: 310, y: 184, text: "MAJ. GEN. PRITHVIRAJ", color: "#FBBF24", size: 36, showAt: 0.45 },
          { x: 310, y: 230, text: "58TH ENGINEER REGIMENT", color: "#E2E8F0", size: 22, showAt: 0.72 },
        ]}
      />
    );
  }

  return (
    <AnimatedStrokesBoard
      title="11 MAY 1998 · OPERATION SHAKTI"
      accent="#FBBF24"
      progress={p}
      strokes={[
        {
          d: "M 50 185 L 185 185 L 210 120 L 235 250 L 265 65 L 295 278 L 325 90 L 352 248 L 378 140 L 405 185 L 570 185",
          color: "#FBBF24",
          width: 7,
          len: 1080,
          tip: (t) => [lerp(50, 570, t), 185 + (t > 0.25 && t < 0.72 ? Math.sin(t * 26) * 80 : 0)],
        },
      ]}
      labels={[
        { x: 310, y: 54, text: "SEISMOGRAPH SPIKE · 3:45 PM", color: "#F97316", size: 24, showAt: 0.25 },
        { x: 310, y: 310, text: "JAI HIND · INDIA TESTED 3 DEVICES", color: "#22C55E", size: 22, showAt: 0.75 },
      ]}
    />
  );
};
