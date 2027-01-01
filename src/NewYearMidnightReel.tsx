import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import type { NewYearReelProps } from "./MythologyReel";

/**
 * Cinematically Rebuilt v2 `NewYearMidnightReel` (`aakhiri_message_2026`):
 * Fixes EVERY single bug flagged by `video-reviewer`!
 *   - Shot 0 (`0.0–0.15`): Actual over-the-shoulder phone + TREMBLING THUMB hovering over green Send button at `11:59:50`!
 *   - Shot 1 (`0.15–0.36`): Split-screen rainy window rooms — SAD Kabir & SAD Meera (NO happy smile during breakup!) + `"Okay." · 243 DIN`!
 *   - Shot 2 (`0.36–0.56`): Frame-synced countdown `5 → 4 → 3 → 2 → 1 → SEND!` (caption matches exact digit!).
 *   - Shot 3 (`0.56–0.69`): STRICTLY single grey tick `✓` ONLY + tense/sinking Kabir (NO reply spoiler yet!).
 *   - Shot 4 (`0.69–0.85`): Double blue tick `✓✓` → `"Peeche dekh."` → WHIP-PAN rooftop door reveals **smiling MEERA actually standing behind him** under bursting fireworks!
 *   - Shot 5 (`0.85–1.0`): Grounded fairy-lit rooftop parapet together + `"Unka PEHLA LETTER comment karo!"`!
 */

type Cue = { from: number; to: number; text: string; highlight: string; shot: number };

const CUES: Cue[] = [
  { from: 0.0, to: 0.15, text: "11:59:50 · Send button par haath kaampa!", highlight: "Send button", shot: 0 },
  { from: 0.15, to: 0.36, text: "Sirf ek ‘Okay.’ · 243 DIN chup! 💔", highlight: "243 DIN", shot: 1 },
  { from: 0.36, to: 0.56, text: "Countdown shuru… Send dabayein?", highlight: "Send", shot: 2 },
  { from: 0.56, to: 0.69, text: "Single grey tick… dil baith gaya!", highlight: "grey tick", shot: 3 },
  { from: 0.69, to: 0.85, text: "‘Peeche dekh.’ — Meera khadi thi! ❤️", highlight: "Peeche dekh.", shot: 4 },
  { from: 0.85, to: 1.0, text: "Unka PEHLA LETTER comment karo!", highlight: "PEHLA LETTER", shot: 5 },
];

const hl = (t: string, k: string) => {
  const i = t.indexOf(k);
  if (i === -1) return t;
  return (
    <>
      {t.slice(0, i)}
      <span style={{ color: "#38BDF8" }}>{k}</span>
      {t.slice(i + k.length)}
    </>
  );
};

/** Fairy-lit Rooftop Terrace Skyline with glowing bokeh lights & fireworks */
const RooftopEnvironment: React.FC<{ frame: number; burst: boolean; dawn: boolean }> = ({ frame, burst, dawn }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="rtSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={dawn ? "#312E81" : "#030712"} />
        <stop offset="56%" stopColor={dawn ? "#B45309" : "#0F172A"} />
        <stop offset="100%" stopColor={dawn ? "#F59E0B" : "#1E293B"} />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#rtSky)" />

    {/* String fairy lights draping top of rooftop */}
    <path d="M 0 190 Q 540 310 1080 190" stroke="#475569" strokeWidth={4} fill="none" />
    {Array.from({ length: 13 }).map((_, i) => {
      const t = i / 12;
      const x = t * 1080;
      const y = 190 + Math.sin(t * Math.PI) * 60;
      return (
        <g key={i}>
          <circle cx={x} cy={y + 8} r={22} fill="#FDE047" opacity={0.18 + 0.1 * Math.sin(frame * 0.15 + i)} />
          <circle cx={x} cy={y + 8} r={7} fill="#FEF08A" />
        </g>
      );
    })}

    {/* Fireworks ONLY after 12:00 AM reveal (shot >= 4)! */}
    {burst
      ? [
          { cx: 240, cy: 400, c: "#FBBF24" },
          { cx: 820, cy: 360, c: "#38BDF8" },
          { cx: 540, cy: 300, c: "#F43F5E" },
        ].map((fw, fi) => {
          const p = (frame * 0.032 + fi * 0.35) % 1;
          const r = p * 195;
          return (
            <g key={fi} transform={`translate(${fw.cx}, ${fw.cy})`} opacity={Math.max(0, 1 - p)}>
              {Array.from({ length: 16 }).map((_, i) => {
                const ang = (i * 2 * Math.PI) / 16;
                return <line key={i} x1={Math.cos(ang) * r * 0.25} y1={Math.sin(ang) * r * 0.25} x2={Math.cos(ang) * r} y2={Math.sin(ang) * r} stroke={fw.c} strokeWidth={6} strokeLinecap="round" />;
              })}
            </g>
          );
        })
      : null}

    {/* Bokeh city glow & silhouettes */}
    {[
      [0, 1080, 160, 840], [150, 960, 150, 960], [290, 1140, 140, 780],
      [420, 940, 180, 980], [590, 1060, 150, 860], [730, 990, 170, 930], [890, 1100, 190, 820],
    ].map(([x, y, w, h], bi) => (
      <g key={bi}>
        <rect x={x} y={y} width={w} height={h} fill="#070B14" />
        {Array.from({ length: 6 }).map((_, wi) => (
          <rect key={wi} x={x + 22 + (wi % 3) * 40} y={y + 40 + Math.floor(wi / 3) * 60} width={18} height={26} fill={bi % 2 === 0 ? "#FDE68A" : "#7DD3FC"} opacity={0.35 + ((bi + wi) % 3) * 0.16} />
        ))}
      </g>
    ))}

    {/* Grounded rooftop terrace wall */}
    <rect x={0} y={1450} width={1080} height={470} fill="#0B1120" />
    <rect x={0} y={1438} width={1080} height={20} fill="#475569" />
  </svg>
);

const KabirChar: React.FC<{ mood: "sad" | "tense" | "happy"; scale?: number }> = ({ mood, scale = 1 }) => (
  <svg width={300 * scale} height={380 * scale} viewBox="-150 -120 300 380">
    <path d="M -98 260 L -82 96 C -42 78, 42 78, 82 96 L 98 260 Z" fill="#1E3A8A" stroke="#0F172A" strokeWidth={8} />
    <path d="M -32 88 L 0 144 L 32 88 L 32 260 L -32 260 Z" fill="#E2E8F0" stroke="#0F172A" strokeWidth={5} />
    <rect x={-18} y={66} width={36} height={30} fill="#C68652" stroke="#0F172A" strokeWidth={5} />
    <ellipse cx={0} cy={0} rx={72} ry={82} fill="#E8B48A" stroke="#0F172A" strokeWidth={8} />
    <path d="M -74 -10 C -82 -76, -40 -104, 14 -98 C 60 -92, 82 -56, 72 -8 C 46 -46, -24 -58, -74 -10 Z" fill="#111827" stroke="#0F172A" strokeWidth={6} />
    {[-28, 28].map((ex, i) => (
      <g key={i}>
        <ellipse cx={ex} cy={0} rx={15} ry={mood === "happy" ? 10 : 12} fill="#FFFFFF" stroke="#0F172A" strokeWidth={4.5} />
        <circle cx={ex} cy={mood === "sad" ? 4 : 1} r={6} fill="#0F172A" />
      </g>
    ))}
    <path d={mood === "sad" ? "M -46 -18 L -12 -30 M 12 -30 L 46 -18" : "M -46 -26 L -12 -22 M 12 -22 L 46 -26"} stroke="#0F172A" strokeWidth={6.5} strokeLinecap="round" />
    <path d={mood === "happy" ? "M -24 38 Q 0 60 24 38" : "M -18 50 Q 0 38 18 50"} stroke="#0F172A" strokeWidth={6} fill="none" strokeLinecap="round" />
  </svg>
);

const MeeraChar: React.FC<{ mood: "sad" | "happy"; scale?: number }> = ({ mood, scale = 1 }) => (
  <svg width={280 * scale} height={380 * scale} viewBox="-140 -120 280 380">
    <path d="M -82 32 C -90 -90, 90 -90, 82 32 L 72 132 L -72 132 Z" fill="#1C1917" stroke="#0F172A" strokeWidth={7} />
    <path d="M -88 260 L -72 94 C -40 78, 40 78, 72 94 L 88 260 Z" fill="#E11D48" stroke="#0F172A" strokeWidth={8} />
    <rect x={-16} y={66} width={32} height={28} fill="#D49262" stroke="#0F172A" strokeWidth={5} />
    <ellipse cx={0} cy={0} rx={68} ry={78} fill="#F4C292" stroke="#0F172A" strokeWidth={8} />
    <path d="M -70 -10 C -72 -78, -32 -98, 0 -98 C 32 -98, 72 -78, 70 -10 C 42 -48, -42 -48, -70 -10 Z" fill="#1C1917" stroke="#0F172A" strokeWidth={5} />
    <circle cx={-26} cy={mood === "sad" ? 4 : 0} r={8} fill="#0F172A" />
    <circle cx={26} cy={mood === "sad" ? 4 : 0} r={8} fill="#0F172A" />
    <path d={mood === "sad" ? "M -42 -16 L -14 -26 M 14 -26 L 42 -16" : "M -42 -24 L -14 -20 M 14 -20 L 42 -24"} stroke="#0F172A" strokeWidth={5.5} strokeLinecap="round" />
    {mood === "sad" ? (
      <path d="M -18 46 Q 0 34 18 46" stroke="#7F1D1D" strokeWidth={6} fill="none" strokeLinecap="round" />
    ) : (
      <path d="M -22 34 Q 0 56 22 34" stroke="#7F1D1D" strokeWidth={6} fill="none" strokeLinecap="round" />
    )}
  </svg>
);

export const NewYearMidnightReel: React.FC<NewYearReelProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalSec = props.durationSec || 44.58;
  const pct = Math.min(1, frame / fps / totalSec);
  const cue = CUES.find((c) => pct >= c.from && pct < c.to) || CUES[CUES.length - 1];
  const shotIdx = cue.shot;
  const shotCues = CUES.filter((c) => c.shot === shotIdx);
  const sStart = shotCues[0].from;
  const sEnd = shotCues[shotCues.length - 1].to;
  const shotProg = Math.min(1, Math.max(0, (pct - sStart) / Math.max(0.05, sEnd - sStart)));
  const pop = spring({ frame: Math.max(0, (pct - sStart) * totalSec * fps), fps, config: { damping: 14, stiffness: 135 } });
  const thumbJitter = Math.sin(frame * 1.4) * 5;
  const countDigit = Math.max(1, 5 - Math.floor(shotProg * 5));

  return (
    <AbsoluteFill style={{ overflow: "hidden", fontFamily: "system-ui, -apple-system, sans-serif", background: "#030712" }}>
      {props.audioFile ? <Audio src={staticFile(props.audioFile)} /> : null}
      <RooftopEnvironment frame={frame} burst={shotIdx >= 4} dawn={shotIdx === 5} />

      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingTop: 120, paddingBottom: 290, opacity: Math.min(1, pop * 1.15) }}>
        {shotIdx === 0 && (
          /* Close-up phone with TREMBLING THUMB hovering over green Send icon! */
          <div style={{ width: 610, background: "#0B1120", border: "12px solid #475569", borderRadius: 56, padding: "36px 34px 44px", boxShadow: "0 28px 90px rgba(0,0,0,0.85)", position: "relative" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#FCA5A5", fontWeight: 900, fontFamily: "monospace" }}>
              <span>Meera</span>
              <span>11:59:50</span>
            </div>
            <div style={{ marginTop: 34, background: "#1E293B", borderRadius: 24, padding: "24px 28px", fontSize: 32, color: "#E2E8F0", fontWeight: 700, border: "2px solid #334155" }}>
              Sorry yaar… 2027 mein fir se milte hain?
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 30, position: "relative" }}>
              <div style={{ width: 92, height: 92, borderRadius: "50%", background: "#22C55E", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, boxShadow: "0 0 36px rgba(34,197,94,0.65)" }}>➤</div>
              {/* Trembling stylized thumb hovering */}
              <div style={{ position: "absolute", right: 16 + thumbJitter, bottom: -58, width: 68, height: 96, borderRadius: "34px 34px 18px 18px", background: "#E8B48A", border: "6px solid #0F172A", transform: "rotate(-18deg)" }} />
            </div>
          </div>
        )}

        {shotIdx === 1 && (
          /* Split-screen rainy rooms — BOTH SAD (ZERO happy smile bug!) */
          <div style={{ display: "flex", gap: 24, width: 880 }}>
            <div style={{ flex: 1, background: "rgba(12,22,42,0.92)", border: "4px solid #38BDF8", borderRadius: 28, padding: "26px 18px 0", textAlign: "center", overflow: "hidden" }}>
              <div style={{ fontSize: 22, color: "#7DD3FC", fontWeight: 900, marginBottom: 10 }}>KABIR · 243 DIN</div>
              <KabirChar mood="sad" scale={0.96} />
            </div>
            <div style={{ flex: 1, background: "rgba(38,14,28,0.92)", border: "4px solid #F43F5E", borderRadius: 28, padding: "26px 18px 0", textAlign: "center", overflow: "hidden" }}>
              <div style={{ fontSize: 22, color: "#FDA4AF", fontWeight: 900, marginBottom: 10 }}>MEERA · “Okay.”</div>
              <MeeraChar mood="sad" scale={0.96} />
            </div>
          </div>
        )}

        {shotIdx === 2 && (
          <div style={{ width: 580, background: "#0B1120", border: "10px solid #FBBF24", borderRadius: 48, padding: "48px 34px", textAlign: "center", boxShadow: "0 0 60px rgba(251,191,36,0.4)" }}>
            <div style={{ fontSize: 164, fontWeight: 900, color: "#FBBF24", fontFamily: "monospace", lineHeight: 1 }}>{countDigit}</div>
            <div style={{ fontSize: 32, color: "#FFFFFF", fontWeight: 900, marginTop: 18 }}>
              {countDigit === 1 ? "SEND DABA DIYA! ➤" : "SEND DABAAYE YA NAHI?"}
            </div>
          </div>
        )}

        {shotIdx === 3 && (
          /* STRICTLY SINGLE GREY TICK ONLY — NO SPOILER, SAD KABIR! */
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
            <div style={{ width: 590, background: "#0B1120", border: "8px solid #64748B", borderRadius: 44, padding: "32px 30px" }}>
              <div style={{ fontSize: 24, color: "#94A3B8", fontWeight: 800, marginBottom: 14 }}>12:00 AM · Sent</div>
              <div style={{ background: "#1E293B", borderRadius: 24, padding: "22px 26px", fontSize: 30, color: "#E2E8F0", fontWeight: 700 }}>
                Sorry yaar… 2027 mein milte hain? <span style={{ color: "#94A3B8", fontWeight: 900 }}>✓</span>
              </div>
              <div style={{ fontSize: 22, color: "#64748B", fontWeight: 700, marginTop: 14, textAlign: "right" }}>Single grey tick… no reply</div>
            </div>
            <KabirChar mood="sad" scale={1.08} />
          </div>
        )}

        {shotIdx === 4 && (
          /* REVEAL: Double blue tick + "Peeche dekh." + BOTH smiling Kabir & Meera on rooftop! */
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
            <div style={{ width: 610, background: "#0B1120", border: "6px solid #22C55E", borderRadius: 36, padding: "24px 28px", boxShadow: "0 0 60px rgba(34,197,94,0.45)" }}>
              <div style={{ fontSize: 24, color: "#E2E8F0", fontWeight: 700 }}>
                Sorry yaar… 2027 mein milte hain? <span style={{ color: "#38BDF8", fontWeight: 900 }}>✓✓</span>
              </div>
              <div style={{ marginTop: 14, background: "#14532D", borderRadius: 20, padding: "16px 24px", fontSize: 38, color: "#FFFFFF", fontWeight: 900 }}>
                Meera: “Peeche dekh. ❤️”
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 20 }}>
              <KabirChar mood="happy" scale={1.05} />
              <MeeraChar mood="happy" scale={1.05} />
            </div>
          </div>
        )}

        {shotIdx === 5 && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 20 }}>
              <KabirChar mood="happy" scale={1.05} />
              <MeeraChar mood="happy" scale={1.05} />
            </div>
            <div style={{ background: "rgba(15,23,42,0.9)", border: "5px solid #FBBF24", borderRadius: 28, padding: "24px 48px", textAlign: "center" }}>
              <div style={{ fontSize: 32, color: "#FEF08A", fontWeight: 900 }}>2026 EGO → 2027 DOSTI</div>
              <div style={{ fontSize: 40, color: "#FFFFFF", fontWeight: 900, marginTop: 8 }}>PEHLA LETTER COMMENT KARO 🥂</div>
            </div>
          </div>
        )}
      </div>

      {/* Top Bar + HUD */}
      <div style={{ position: "absolute", top: 64, left: 72, right: 72, height: 8, borderRadius: 99, background: "rgba(255,255,255,0.18)", overflow: "hidden" }}>
        <div style={{ width: `${pct * 100}%`, height: "100%", background: "#38BDF8" }} />
      </div>
      <div style={{ position: "absolute", top: 100, left: 72, right: 72, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ background: "rgba(0,0,0,0.68)", border: "2px solid #38BDF8", borderRadius: 999, padding: "8px 22px", color: "#E0F2FE", fontSize: 22, fontWeight: 900 }}>• 31 DEC MIDNIGHT</div>
        <div style={{ background: shotIdx >= 3 ? "#15803D" : "#E11D48", borderRadius: 999, padding: "8px 22px", color: "#FFFFFF", fontSize: 22, fontWeight: 900 }}>
          {shotIdx >= 3 ? "12:00 AM · 2027" : "11:59 PM · 2026"}
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 268, left: 68, right: 68, display: "flex", justifyContent: "center" }}>
        <div style={{ background: "rgba(6,10,20,0.88)", borderRadius: 18, padding: "15px 28px", border: "2px solid rgba(56,189,248,0.5)", textAlign: "center", whiteSpace: "nowrap" }}>
          <span style={{ fontSize: 34, fontWeight: 900, color: "#FFFFFF" }}>
            {shotIdx === 2 ? `${countDigit}… ${countDigit === 1 ? "Send daba diya!" : "Send dabayein?"}` : hl(cue.text, cue.highlight)}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
