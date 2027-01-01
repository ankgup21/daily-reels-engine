import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";

/**
 * Cinema-Grade Hybrid Bloodshot MetalRT + Remotion `MythologyReel` (`asli_naya_saal` v3):
 *   - Real 1080x1920 MetalRT path-traced `asli_naya_saal.png` (celestial antique
 *     brass Panchang armillary sphere + radiant solar core + carved granite pedestal
 *     + glowing foreground brass ghee diya against indigo-amber cosmic horizon!)
 *   - Crisp dark-glass safe-zone storytelling for Chaitra Shukla Pratipada,
 *     4 regional New Years, VS 2084, upright Roman wheel (SEPT=7..DEC=10), Shyam Baba close.
 */

export type NewYearReelProps = {
  slug: string;
  durationSec: number;
  fps: number;
  width: number;
  height: number;
  audioFile: string;
};

type Cue = { from: number; to: number; text: string; highlight: string; shot: number };

const CUES: Cue[] = [
  { from: 0.0, to: 0.16, text: "1 Jan ko Naya Saal? Jab sab SO raha hai!", highlight: "SO raha", shot: 0 },
  { from: 0.16, to: 0.36, text: "Chaitra Shukla Pratipada = Srishti ki shuruat!", highlight: "Chaitra Shukla", shot: 1 },
  { from: 0.36, to: 0.6, text: "Gudi Padwa · Ugadi · Navreh · Cheti Chand · VS 2084!", highlight: "VS 2084!", shot: 2 },
  { from: 0.6, to: 0.84, text: "Roman Calendar bhi March se: SEPT=7 · DEC=10! 🤯", highlight: "SEPT=7", shot: 3 },
  { from: 0.84, to: 1.0, text: "Haare Ka Sahara · Jai Shri Shyam 🙏 · 2084", highlight: "Jai Shri Shyam", shot: 4 },
];

const hl = (t: string, k: string) => {
  const i = t.indexOf(k);
  if (i === -1) return t;
  return (
    <>
      {t.slice(0, i)}
      <span style={{ color: "#FBBF24" }}>{k}</span>
      {t.slice(i + k.length)}
    </>
  );
};

const CosmicStars: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    {Array.from({ length: 30 }).map((_, i) => (
      <circle
        key={i}
        cx={((i * 197 + 43) % 1020) + 30}
        cy={((i * 113 + 29) % 880) + 40}
        r={1.5 + (i % 3) * 0.9}
        fill={i % 4 === 0 ? "#FDE68A" : "#E0F2FE"}
        opacity={0.22 + 0.45 * Math.sin(frame * 0.05 + i * 1.8)}
      />
    ))}
  </svg>
);

const RegionalFestivalOverlay: React.FC<{ progress: number }> = ({ progress }) => {
  const cards = [
    { name: "GUDI PADWA", place: "Maharashtra", color: "#F59E0B", emoji: "🚩" },
    { name: "UGADI", place: "Karnataka · AP · TS", color: "#4ADE80", emoji: "🌿" },
    { name: "NAVREH", place: "Kashmir", color: "#38BDF8", emoji: "🪔" },
    { name: "CHETI CHAND", place: "Sindhi Samaj", color: "#F472B6", emoji: "🌊" },
  ];
  return (
    <div style={{ width: 840, display: "flex", flexDirection: "column", gap: 22 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
        {cards.map((c, i) => {
          const show = Math.min(1, Math.max(0, (progress - i * 0.12) * 5));
          return (
            <div
              key={i}
              style={{
                background: "rgba(12,10,24,0.82)",
                backdropFilter: "blur(12px)",
                border: `3px solid ${c.color}`,
                borderRadius: 26,
                padding: "28px 20px",
                textAlign: "center",
                opacity: show,
                transform: `scale(${0.9 + show * 0.1})`,
                boxShadow: "0 14px 40px rgba(0,0,0,0.5)",
              }}
            >
              <div style={{ fontSize: 58 }}>{c.emoji}</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: c.color, marginTop: 10 }}>{c.name}</div>
              <div style={{ fontSize: 22, color: "#E2E8F0", fontWeight: 700, marginTop: 4 }}>{c.place}</div>
            </div>
          );
        })}
      </div>
      <div style={{ background: "linear-gradient(90deg, #92400E, #D97706, #92400E)", border: "3px solid #FEF08A", borderRadius: 22, padding: "18px", textAlign: "center", boxShadow: "0 0 40px rgba(251,191,36,0.4)" }}>
        <span style={{ fontSize: 40, fontWeight: 900, color: "#FFFFFF" }}>2027 = VIKRAM SAMVAT 2084 🇮🇳</span>
      </div>
    </div>
  );
};

const RomanCalendarWheel: React.FC<{ progress: number }> = ({ progress }) => {
  const rot = interpolate(progress, [0, 1], [0, -55]);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
      <svg width={560} height={560} viewBox="-280 -280 560 560">
        <circle cx={0} cy={0} r={240} fill="rgba(12,10,26,0.86)" stroke="#FBBF24" strokeWidth={12} />
        <circle cx={0} cy={0} r={168} fill="none" stroke="rgba(56,189,248,0.65)" strokeWidth={5} strokeDasharray="12 10" />
        <g transform={`rotate(${rot})`}>
          {[
            { a: 0, l: "MAR (1)", c: "#4ADE80" },
            { a: 72, l: "SEPT (7)", c: "#38BDF8" },
            { a: 144, l: "OCT (8)", c: "#FBBF24" },
            { a: 216, l: "NOV (9)", c: "#A78BFA" },
            { a: 288, l: "DEC (10)", c: "#EF4444" },
          ].map((m, i) => (
            <g key={i} transform={`rotate(${m.a})`}>
              <g transform={`translate(0, -204) rotate(${-m.a - rot})`}>
                <circle cx={0} cy={0} r={52} fill="#090D1A" stroke={m.c} strokeWidth={5} />
                <text x={0} y={6} textAnchor="middle" fill={m.c} fontSize={17} fontWeight={900}>{m.l}</text>
              </g>
            </g>
          ))}
        </g>
        <text x={0} y={-8} textAnchor="middle" fill="#FEF08A" fontSize={36} fontWeight={900}>MARCH</text>
        <text x={0} y={32} textAnchor="middle" fill="#E2E8F0" fontSize={23} fontWeight={800}>ASLI START!</text>
      </svg>
      <div style={{ background: "rgba(12,10,24,0.88)", border: "2.5px solid #FBBF24", borderRadius: 999, padding: "12px 34px", color: "#FFFFFF", fontSize: 26, fontWeight: 900 }}>
        SEPT=7 · OCT=8 · NOV=9 · DEC=10!
      </div>
    </div>
  );
};

export const MythologyReel: React.FC<NewYearReelProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalSec = props.durationSec || 53.8;
  const pct = Math.min(1, frame / fps / totalSec);
  const cue = CUES.find((c) => pct >= c.from && pct < c.to) || CUES[CUES.length - 1];
  const shotIdx = cue.shot;
  const shotCues = CUES.filter((c) => c.shot === shotIdx);
  const sStart = shotCues[0].from;
  const sEnd = shotCues[shotCues.length - 1].to;
  const shotProg = Math.min(1, Math.max(0, (pct - sStart) / Math.max(0.05, sEnd - sStart)));
  const pop = spring({ frame: Math.max(0, (pct - sStart) * totalSec * fps), fps, config: { damping: 16, stiffness: 125 } });

  const zoom =
    shotIdx === 0
      ? interpolate(shotProg, [0, 1], [1.0, 1.07])
      : shotIdx === 1
      ? interpolate(shotProg, [0, 1], [1.28, 1.38])
      : shotIdx === 4
      ? interpolate(shotProg, [0, 1], [1.14, 1.02])
      : 1.06;
  const originY = shotIdx === 1 ? "42%" : "50%";
  const isBlurred = shotIdx === 2 || shotIdx === 3;
  const flicker = 0.08 + 0.04 * Math.sin(frame * 0.4);

  return (
    <AbsoluteFill style={{ overflow: "hidden", fontFamily: "system-ui, -apple-system, sans-serif", background: "#0A0918" }}>
      {props.audioFile ? <Audio src={staticFile(props.audioFile)} /> : null}

      {/* REAL 1080x1920 Bloodshot MetalRT Celestial Armillary Sphere! */}
      <Img
        src={staticFile("bloodshot/asli_naya_saal.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transformOrigin: `50% ${originY}`,
          transform: `scale(${zoom})`,
          filter: isBlurred
            ? "blur(10px) brightness(0.38)"
            : shotIdx === 0
            ? "brightness(0.84) saturate(0.80) hue-rotate(8deg)"
            : shotIdx === 1
            ? "brightness(1.16) saturate(1.22) sepia(0.14)"
            : "brightness(1.12) saturate(1.28) sepia(0.22)",
        }}
      />

      {!isBlurred && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "42%",
            transform: "translate(-50%, -50%)",
            width: 520,
            height: 520,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(251,191,36,${flicker * 1.9}) 0%, rgba(245,158,11,0) 68%)`,
            pointerEvents: "none",
          }}
        />
      )}
      <CosmicStars frame={frame} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(8,8,20,0.56) 0%, rgba(8,8,20,0.0) 26%, rgba(8,8,20,0.0) 74%, rgba(8,8,20,0.68) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Shot-Specific Overlays */}
      {shotIdx === 0 && (
        <div style={{ position: "absolute", top: 152, left: 50, right: 50, textAlign: "center", opacity: Math.min(1, pop * 1.15) }}>
          <div style={{ fontSize: 82, fontWeight: 900, color: "#E0F2FE", textShadow: "0 4px 28px rgba(0,0,0,0.9)" }}>
            1 JAN 2027?
          </div>
          <div style={{ background: "rgba(12,24,48,0.88)", border: "2.5px solid #7DD3FC", borderRadius: 999, padding: "10px 34px", fontSize: 27, fontWeight: 900, color: "#BAE6FD", marginTop: 10, display: "inline-block" }}>
            ❄️ Jab prakriti so rahi ho… Naya Saal kaise?
          </div>
        </div>
      )}

      {shotIdx === 1 && (
        <div style={{ position: "absolute", top: 154, left: 50, right: 50, textAlign: "center", opacity: Math.min(1, pop * 1.15) }}>
          <div style={{ fontSize: 48, fontWeight: 900, color: "#FEF08A", textShadow: "0 4px 26px rgba(0,0,0,0.95)" }}>
            CHAITRA SHUKLA PRATIPADA
          </div>
          <div style={{ background: "rgba(146,64,14,0.88)", border: "2.5px solid #FDE047", borderRadius: 999, padding: "9px 32px", fontSize: 26, fontWeight: 900, color: "#FFFFFF", marginTop: 10, display: "inline-block" }}>
            ☀️ Srishti ki Asli Shuruat · Vasanta Ritu
          </div>
        </div>
      )}

      {shotIdx === 2 && (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingBottom: 150, opacity: Math.min(1, pop * 1.15) }}>
          <RegionalFestivalOverlay progress={shotProg} />
        </div>
      )}

      {shotIdx === 3 && (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingBottom: 150, opacity: Math.min(1, pop * 1.15) }}>
          <RomanCalendarWheel progress={shotProg} />
        </div>
      )}

      {shotIdx === 4 && (
        <div style={{ position: "absolute", top: 146, left: 50, right: 50, textAlign: "center", opacity: Math.min(1, pop * 1.15) }}>
          <div style={{ fontSize: 28, color: "#FDE68A", fontWeight: 900, letterSpacing: 2.5, textShadow: "0 2px 16px #000" }}>
            VIKRAM SAMVAT 2084 · ASLI NAYA SAAL
          </div>
          <div style={{ fontSize: 58, color: "#FFFFFF", fontWeight: 900, marginTop: 6, textShadow: "0 4px 28px rgba(0,0,0,0.95), 0 0 36px rgba(251,191,36,0.55)" }}>
            JAI SHRI SHYAM 🙏
          </div>
          <div style={{ background: "rgba(180,83,9,0.92)", border: "2px solid #FEF08A", borderRadius: 999, padding: "8px 30px", fontSize: 24, fontWeight: 900, color: "#FFFFFF", marginTop: 10, display: "inline-block" }}>
            🔖 SAVE karo · Apnon ko bhejo!
          </div>
        </div>
      )}

      {/* Top Bar + HUD */}
      <div style={{ position: "absolute", top: 62, left: 68, right: 68, height: 6, borderRadius: 99, background: "rgba(255,255,255,0.2)", overflow: "hidden" }}>
        <div style={{ width: `${pct * 100}%`, height: "100%", background: "#FBBF24" }} />
      </div>
      <div style={{ position: "absolute", top: 92, left: 68, right: 68, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ background: "rgba(8,8,20,0.72)", border: "2px solid #FBBF24", borderRadius: 999, padding: "7px 20px", color: "#FEF08A", fontSize: 20, fontWeight: 900 }}>
          • ASLI NAYA SAAL
        </div>
        <div style={{ background: "#D97706", borderRadius: 999, padding: "7px 20px", color: "#FFFFFF", fontSize: 20, fontWeight: 900 }}>
          VS 2084 · 2027
        </div>
      </div>

      {/* Compact Lower Safe-Zone Caption Pill */}
      <div style={{ position: "absolute", bottom: 210, left: 56, right: 56, display: "flex", justifyContent: "center" }}>
        <div style={{ background: "rgba(10,8,20,0.88)", backdropFilter: "blur(10px)", borderRadius: 18, padding: "13px 26px", border: "2px solid rgba(251,191,36,0.5)", textAlign: "center", whiteSpace: "nowrap" }}>
          <span style={{ fontSize: 30, fontWeight: 900, color: "#FFFFFF" }}>{hl(cue.text, cue.highlight)}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
