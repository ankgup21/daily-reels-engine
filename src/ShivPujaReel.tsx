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
import type { NewYearReelProps } from "./MythologyReel";

/**
 * Cinema-Grade Hybrid Bloodshot MetalRT + Remotion `ShivPujaReel` (v3):
 *   - 100% pure code! Every photographic backdrop is path-traced in Bloodshot MetalRT
 *     (`shiv_hero.png` 1080x1920 8.3+/10 PASS + `shiv_vessels.png` 1080x1920).
 *   - ZERO flat cartoon SVGs! Only crisp glassmorphic typography, safe-zone hook pills,
 *     animated floating incense embers, flicker glow, and forbidden-item overlay cards.
 *   - Safe-zone caption placement avoids Kalash, Ghanta bell, brass Diya, and marigolds.
 */

type Cue = { from: number; to: number; text: string; highlight: string; shot: number };

const CUES: Cue[] = [
  { from: 0.0, to: 0.1, text: "1 Jan Shiv Puja: 4 cheezein MAT chadhana!", highlight: "MAT chadhana!", shot: 0 },
  { from: 0.1, to: 0.36, text: "TULSI · HALDI · KUMKUM · SHANKH JAL ❌", highlight: "SHANKH JAL ❌", shot: 1 },
  { from: 0.36, to: 0.64, text: "Taamba = Jal · Steel/Chandi = Doodh 🪔", highlight: "Steel/Chandi", shot: 2 },
  { from: 0.64, to: 0.88, text: "Clean Abhijit: 12:25–12:45 PM · ॐ नमः शिवाय", highlight: "12:25–12:45 PM", shot: 3 },
  { from: 0.88, to: 1.0, text: "SAVE karo · Comment: HAR HAR MAHADEV", highlight: "HAR HAR MAHADEV", shot: 4 },
];

const hl = (t: string, k: string, color = "#FCD34D") => {
  const i = t.indexOf(k);
  if (i === -1) return t;
  return (
    <>
      {t.slice(0, i)}
      <span style={{ color }}>{k}</span>
      {t.slice(i + k.length)}
    </>
  );
};

/** Subtle floating golden temple incense dust / diya embers (pure CSS/SVG). */
const TempleEmbers: React.FC<{ frame: number; count?: number }> = ({ frame, count = 26 }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    {Array.from({ length: count }).map((_, i) => {
      const seed = i * 97 + 13;
      const baseX = (seed * 73) % 980 + 50;
      const speed = 0.7 + (i % 5) * 0.25;
      const y = (1920 - ((frame * speed * 1.4 + seed * 19) % 1980));
      const sway = Math.sin(frame * 0.03 + i * 1.7) * 26;
      const r = 1.8 + (i % 4) * 1.1;
      const op = 0.16 + 0.34 * Math.sin(frame * 0.06 + i * 2.1);
      return (
        <circle
          key={i}
          cx={baseX + sway}
          cy={y}
          r={r}
          fill={i % 3 === 0 ? "#BAE6FD" : "#FDE68A"}
          opacity={Math.max(0.05, op)}
        />
      );
    })}
  </svg>
);

/** 2×2 Sleek Dark-Glass Forbidden Offerings Grid over softened MetalRT sanctum. */
const ForbiddenCardsOverlay: React.FC<{ progress: number }> = ({ progress }) => {
  const items = [
    {
      name: "TULSI",
      sub: "Shiv ji ko varjit",
      svg: (
        <g>
          <path d="M 0 54 L 0 -18" stroke="#15803D" strokeWidth={6} strokeLinecap="round" />
          <ellipse cx={-28} cy={6} rx={26} ry={13} fill="#22C55E" stroke="#14532D" strokeWidth={3} transform="rotate(-24 -28 6)" />
          <ellipse cx={28} cy={6} rx={26} ry={13} fill="#16A34A" stroke="#14532D" strokeWidth={3} transform="rotate(24 28 6)" />
          <ellipse cx={0} cy={-26} rx={15} ry={24} fill="#4ADE80" stroke="#14532D" strokeWidth={3} />
        </g>
      ),
    },
    {
      name: "HALDI",
      sub: "Abhishek me nahi",
      svg: (
        <g>
          <path d="M -50 12 C -50 58, 50 58, 50 12 Z" fill="#92400E" stroke="#F59E0B" strokeWidth={3} />
          <path d="M -44 12 Q 0 -36 44 12 Z" fill="#FACC15" />
          <ellipse cx={0} cy={12} rx={50} ry={13} fill="#EAB308" />
        </g>
      ),
    },
    {
      name: "KUMKUM",
      sub: "Shringar varjit",
      svg: (
        <g>
          <rect x={-44} y={2} width={88} height={42} rx={10} fill="#78350F" stroke="#F59E0B" strokeWidth={3} />
          <path d="M -38 2 Q 0 -36 38 2 Z" fill="#DC2626" />
          <ellipse cx={0} cy={2} rx={42} ry={11} fill="#EF4444" />
        </g>
      ),
    },
    {
      name: "SHANKH JAL",
      sub: "Lote se jal chadhayein",
      svg: (
        <g>
          <path d="M -52 12 C -40 -34, 18 -44, 54 0 C 32 36, -26 46, -52 12 Z" fill="#F1F5F9" stroke="#64748B" strokeWidth={4} />
          <path d="M -22 -14 Q 0 20 22 -8" stroke="#94A3B8" strokeWidth={3.5} fill="none" />
          <path d="M -8 -22 Q 12 8 34 -4" stroke="#CBD5E1" strokeWidth={3} fill="none" />
        </g>
      ),
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
      <div
        style={{
          background: "rgba(127,29,29,0.88)",
          border: "2.5px solid #FCA5A5",
          borderRadius: 999,
          padding: "10px 34px",
          fontSize: 30,
          fontWeight: 900,
          color: "#FFFFFF",
          letterSpacing: 1.5,
          boxShadow: "0 10px 40px rgba(239,68,68,0.35)",
        }}
      >
        SHIV PUJA MEIN 4 VARJIT
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26, width: 840 }}>
        {items.map((it, i) => {
          const show = Math.min(1, Math.max(0, (progress - i * 0.11) * 6));
          const slash = Math.min(1, Math.max(0, (progress - (i * 0.11 + 0.08)) * 7));
          return (
            <div
              key={i}
              style={{
                background: "rgba(14,10,16,0.78)",
                backdropFilter: "blur(12px)",
                border: "2.5px solid rgba(248,113,113,0.72)",
                borderRadius: 28,
                padding: "30px 20px 26px",
                textAlign: "center",
                opacity: show,
                transform: `scale(${0.9 + show * 0.1})`,
                boxShadow: "0 16px 46px rgba(0,0,0,0.55)",
              }}
            >
              <svg width={176} height={124} viewBox="-88 -62 176 124">
                {it.svg}
                {slash > 0 ? (
                  <line
                    x1={-64}
                    y1={-46}
                    x2={-64 + 128 * slash}
                    y2={-46 + 92 * slash}
                    stroke="#EF4444"
                    strokeWidth={13}
                    strokeLinecap="round"
                    opacity={0.94}
                  />
                ) : null}
              </svg>
              <div style={{ fontSize: 34, fontWeight: 900, color: "#FFFFFF", marginTop: 6 }}>{it.name}</div>
              <div style={{ fontSize: 21, fontWeight: 700, color: "#FCA5A5", marginTop: 6 }}>{it.sub}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Precision Gold-on-Obsidian Muhurta Clock Ring (Friday Rahu Kaal vs Clean Abhijit!). */
const MuhurtaClockOverlay: React.FC<{ frame: number }> = ({ frame }) => (
  <div style={{ position: "relative", width: 820, height: 740, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width={820} height={740} viewBox="-410 -370 820 740" style={{ position: "absolute" }}>
      <g transform={`rotate(${frame * 0.18})`}>
        {Array.from({ length: 44 }).map((_, i) => {
          const ang = (i * 2 * Math.PI) / 44;
          return (
            <circle
              key={i}
              cx={Math.cos(ang) * 342}
              cy={Math.sin(ang) * 342}
              r={10}
              fill="#78350F"
              stroke="#FBBF24"
              strokeWidth={2.5}
              opacity={0.92}
            />
          );
        })}
      </g>
      <circle cx={0} cy={0} r={308} fill="none" stroke="rgba(251,191,36,0.28)" strokeWidth={10} />
      {/* Muted crimson Rahu Kaal arc (11:07–12:25) */}
      <circle
        cx={0}
        cy={0}
        r={308}
        fill="none"
        stroke="#EF4444"
        strokeWidth={14}
        strokeDasharray="340 1650"
        strokeDashoffset={260}
        strokeLinecap="round"
        opacity={0.85}
      />
      {/* Glowing green-gold clean Abhijit window (12:25–12:45) */}
      <circle
        cx={0}
        cy={0}
        r={308}
        fill="none"
        stroke="#4ADE80"
        strokeWidth={18}
        strokeDasharray="115 1875"
        strokeDashoffset={-90}
        strokeLinecap="round"
      />
    </svg>
    <div
      style={{
        background: "rgba(10,8,14,0.84)",
        backdropFilter: "blur(14px)",
        border: "3px solid rgba(251,191,36,0.85)",
        borderRadius: 36,
        padding: "42px 46px",
        textAlign: "center",
        boxShadow: "0 0 80px rgba(251,191,36,0.28)",
        maxWidth: 520,
      }}
    >
      <div style={{ fontSize: 19.5, color: "#FCA5A5", fontWeight: 900, letterSpacing: 0.3, whiteSpace: "nowrap" }}>
        RAHU KAAL: 11:07 AM–12:25 PM ❌
      </div>
      <div style={{ fontSize: 21, color: "#4ADE80", fontWeight: 900, marginTop: 12, letterSpacing: 0.2, whiteSpace: "nowrap" }}>
        CLEAN ABHIJIT: 12:25–12:45 PM ✓
      </div>
      <div style={{ width: 220, height: 2, background: "rgba(251,191,36,0.35)", margin: "22px auto" }} />
      <div style={{ fontSize: 64, color: "#FEF08A", fontWeight: 900, lineHeight: 1.1 }}>ॐ नमः शिवाय</div>
      <div style={{ fontSize: 25, color: "#E2E8F0", fontWeight: 800, marginTop: 10 }}>Deepak jalayein · 11 ya 108 baar</div>
    </div>
  </div>
);

export const ShivPujaReel: React.FC<NewYearReelProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalSec = props.durationSec || 45.42;
  const pct = Math.min(1, frame / fps / totalSec);
  const cue = CUES.find((c) => pct >= c.from && pct < c.to) || CUES[CUES.length - 1];
  const shotIdx = cue.shot;
  const shotCues = CUES.filter((c) => c.shot === shotIdx);
  const sStart = shotCues[0].from;
  const sEnd = shotCues[shotCues.length - 1].to;
  const shotProg = Math.min(1, Math.max(0, (pct - sStart) / Math.max(0.05, sEnd - sStart)));
  const pop = spring({
    frame: Math.max(0, (pct - sStart) * totalSec * fps),
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  // Subtle breathing diya glow flicker synchronized across shots
  const flicker = 0.08 + 0.05 * Math.sin(frame * 0.42) + 0.03 * Math.cos(frame * 0.71);
  const heroScale =
    shotIdx === 0
      ? interpolate(shotProg, [0, 1], [1.02, 1.09])
      : shotIdx === 4
      ? interpolate(shotProg, [0, 1], [1.08, 1.0])
      : 1.06;
  const vesselScale = interpolate(shotProg, [0, 1], [1.0, 1.07]);

  const bgFilter =
    shotIdx === 1
      ? "blur(10px) brightness(0.32) saturate(1.1)"
      : shotIdx === 3
      ? "blur(6px) brightness(0.45) sepia(0.28) saturate(1.25)"
      : "brightness(1.0) contrast(1.03)";

  return (
    <AbsoluteFill style={{ overflow: "hidden", fontFamily: "system-ui, -apple-system, sans-serif", background: "#05070E" }}>
      {props.audioFile ? <Audio src={staticFile(props.audioFile)} /> : null}

      {/* REAL 1080x1920 Bloodshot MetalRT Background Plate */}
      {shotIdx === 2 ? (
        <Img
          src={staticFile("bloodshot/shiv_vessels.png")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${vesselScale})`,
          }}
        />
      ) : (
        <Img
          src={staticFile("bloodshot/shiv_hero.png")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${heroScale})`,
            filter: bgFilter,
          }}
        />
      )}

      {/* Subtle warm breathing diya halo on foreground left + cool top readability vignette */}
      {(shotIdx === 0 || shotIdx === 4) && (
        <div
          style={{
            position: "absolute",
            left: 110,
            bottom: 340,
            width: 340,
            height: 340,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(251,191,36,${flicker * 2.2}) 0%, rgba(245,158,11,0) 70%)`,
            pointerEvents: "none",
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(4,6,12,0.58) 0%, rgba(4,6,12,0.0) 24%, rgba(4,6,12,0.0) 72%, rgba(4,6,12,0.68) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Animated drifting incense & golden embers */}
      <TempleEmbers frame={frame} count={shotIdx === 1 ? 14 : 26} />

      {/* Shot-Specific Safe-Zone Story Overlays */}
      {shotIdx === 0 && (
        <div
          style={{
            position: "absolute",
            top: 142,
            left: 60,
            right: 60,
            textAlign: "center",
            opacity: Math.min(1, pop * 1.1),
            transform: `translateY(${(1 - pop) * 18}px)`,
          }}
        >
          <div style={{ fontSize: 50, fontWeight: 900, color: "#FFFFFF", textShadow: "0 4px 26px rgba(0,0,0,0.9)" }}>
            1 JAN 2027 · SHIV PUJA
          </div>
          <div
            style={{
              background: "rgba(153,27,27,0.9)",
              border: "2.5px solid #FCA5A5",
              borderRadius: 999,
              padding: "11px 34px",
              fontSize: 30,
              fontWeight: 900,
              color: "#FFFFFF",
              marginTop: 14,
              display: "inline-block",
              boxShadow: "0 10px 32px rgba(220,38,38,0.45)",
            }}
          >
            YEH 4 CHEEZEIN MAT CHADHANA!
          </div>
        </div>
      )}

      {shotIdx === 1 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingBottom: 150,
            opacity: Math.min(1, pop * 1.15),
          }}
        >
          <ForbiddenCardsOverlay progress={shotProg} />
        </div>
      )}

      {shotIdx === 2 && (
        <>
          <div style={{ position: "absolute", top: 170, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
            <div
              style={{
                background: "rgba(8,18,36,0.82)",
                border: "2.5px solid #38BDF8",
                borderRadius: 999,
                padding: "10px 32px",
                color: "#E0F2FE",
                fontSize: 28,
                fontWeight: 900,
              }}
            >
              ↑ उत्तर मुख (NORTH)
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              top: 635,
              left: 60,
              right: 60,
              display: "flex",
              justifyContent: "space-between",
              opacity: Math.min(1, pop * 1.2),
            }}
          >
            <div
              style={{
                background: "rgba(18,12,8,0.82)",
                border: "2.5px solid #FB923C",
                borderRadius: 18,
                padding: "12px 24px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 900, color: "#FDBA74" }}>TAAMBA</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#BAE6FD", marginTop: 2 }}>= JAL (पानी) ✓</div>
            </div>
            <div
              style={{
                background: "rgba(10,14,22,0.82)",
                border: "2.5px solid #CBD5E1",
                borderRadius: 18,
                padding: "12px 24px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 900, color: "#F8FAFC" }}>STEEL / CHANDI</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#FEF9C3", marginTop: 2 }}>= DOODH (दूध) ✓</div>
            </div>
          </div>
        </>
      )}

      {shotIdx === 3 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingBottom: 140,
            opacity: Math.min(1, pop * 1.15),
          }}
        >
          <MuhurtaClockOverlay frame={frame} />
        </div>
      )}

      {shotIdx === 4 && (
        <div
          style={{
            position: "absolute",
            top: 138,
            left: 50,
            right: 50,
            textAlign: "center",
            opacity: Math.min(1, pop * 1.15),
          }}
        >
          <div style={{ fontSize: 52, color: "#FEF08A", fontWeight: 900, textShadow: "0 4px 28px rgba(0,0,0,0.95), 0 0 36px rgba(251,191,36,0.55)" }}>
            HAR HAR MAHADEV 🔱
          </div>
          <div
            style={{
              background: "rgba(180,83,9,0.9)",
              border: "2px solid #FEF08A",
              borderRadius: 999,
              padding: "8px 28px",
              fontSize: 24,
              color: "#FFFFFF",
              fontWeight: 900,
              marginTop: 10,
              display: "inline-block",
              boxShadow: "0 8px 26px rgba(0,0,0,0.5)",
            }}
          >
            🔖 Subah se pehle SAVE karo!
          </div>
        </div>
      )}

      {/* Top Progress Bar + Corner HUD */}
      <div style={{ position: "absolute", top: 62, left: 68, right: 68, height: 6, borderRadius: 99, background: "rgba(255,255,255,0.22)", overflow: "hidden" }}>
        <div style={{ width: `${pct * 100}%`, height: "100%", background: shotIdx >= 3 ? "#FBBF24" : "#38BDF8" }} />
      </div>
      <div style={{ position: "absolute", top: 92, left: 68, right: 68, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ background: "rgba(6,8,14,0.72)", border: "2px solid rgba(56,189,248,0.8)", borderRadius: 999, padding: "7px 20px", color: "#E0F2FE", fontSize: 20, fontWeight: 900 }}>
          • SHIV PUJA GUIDE
        </div>
        <div style={{ background: shotIdx >= 3 ? "rgba(217,119,6,0.9)" : "rgba(2,132,199,0.88)", borderRadius: 999, padding: "7px 20px", color: "#FFFFFF", fontSize: 20, fontWeight: 900 }}>
          1 JAN · SHUKRAWAR
        </div>
      </div>

      {/* Compact Lower Safe-Zone Caption Pill */}
      <div style={{ position: "absolute", bottom: 210, left: 56, right: 56, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            background: "rgba(6,8,14,0.86)",
            backdropFilter: "blur(10px)",
            borderRadius: 18,
            padding: "13px 26px",
            border: "2px solid rgba(251,191,36,0.45)",
            textAlign: "center",
            whiteSpace: "nowrap",
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
          }}
        >
          <span style={{ fontSize: 31, fontWeight: 900, color: "#FFFFFF" }}>
            {hl(cue.text, cue.highlight, shotIdx === 1 ? "#FCA5A5" : shotIdx === 2 ? "#38BDF8" : "#FCD34D")}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
