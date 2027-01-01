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
 * Cinema-Grade Hybrid Bloodshot MetalRT + Remotion `ShyamPujaReel` (v3):
 *   - Real 1080x1920 MetalRT path-traced `shyam_altar.png` (brass puja thali,
 *     grounded 3D Morpankh in copper Kalash, ghee diya, crystal Gulab Itra,
 *     Mawa-Mishri pedas, kalawa-tied white Arzi scroll, hanging brass Ghanta bell!)
 *   - Crisp dark-glass safe-zone instructional overlays synced tightly to Charon VO (44.33s).
 */

type Cue = { from: number; to: number; text: string; highlight: string; shot: number };

const CUES: Cue[] = [
  { from: 0.0, to: 0.11, text: "90% log karte hain yeh BHOG GALTI!", highlight: "BHOG GALTI!", shot: 0 },
  { from: 0.11, to: 0.22, text: "1. Ishaan Kon (North-East) mein sthapana!", highlight: "Ishaan Kon", shot: 1 },
  { from: 0.22, to: 0.35, text: "2. Ghee Deepak · Gulab Itra · Morpankh!", highlight: "Morpankh!", shot: 2 },
  { from: 0.35, to: 0.48, text: "3. Bhog mein Tulsi patta zaroor dalo!", highlight: "Tulsi patta", shot: 3 },
  { from: 0.48, to: 0.61, text: "Ekadashi: Kheer nahi · Mawa-Mishri!", highlight: "Mawa-Mishri!", shot: 3 },
  { from: 0.61, to: 0.74, text: "4. Safed kagaz + kalawa se Arzi baandho!", highlight: "Arzi baandho!", shot: 4 },
  { from: 0.74, to: 0.87, text: "5. ‘ॐ श्री श्याम देवाय नमः’ japo!", highlight: "ॐ श्री श्याम", shot: 5 },
  { from: 0.87, to: 1.0, text: "Save karo · ‘JAI SHRI SHYAM’ 🙏", highlight: "JAI SHRI SHYAM", shot: 6 },
];

const hl = (t: string, k: string) => {
  const i = t.indexOf(k);
  if (i === -1) return t;
  return (
    <>
      {t.slice(0, i)}
      <span style={{ color: "#FDE047" }}>{k}</span>
      {t.slice(i + k.length)}
    </>
  );
};

const TempleEmbers: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    {Array.from({ length: 24 }).map((_, i) => {
      const x = ((i * 151 + Math.sin(frame * 0.03 + i) * 32) % 980) + 50;
      const y = 1920 - ((frame * (0.85 + (i % 4) * 0.28) + i * 119) % 1980);
      return (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={2 + (i % 3) * 1.1}
          fill={i % 3 === 0 ? "#FDBA74" : "#FEF08A"}
          opacity={0.18 + 0.34 * Math.sin(frame * 0.06 + i * 1.9)}
        />
      );
    })}
  </svg>
);

const IshaanCompassOverlay: React.FC<{ progress: number }> = ({ progress }) => {
  const needle = interpolate(progress, [0, 0.6], [-115, 45], { extrapolateRight: "clamp" });
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
      <svg width={490} height={490} viewBox="-245 -245 490 490">
        <circle cx={0} cy={0} r={212} fill="rgba(22,8,8,0.88)" stroke="#FBBF24" strokeWidth={12} />
        <circle cx={0} cy={0} r={180} fill="none" stroke="rgba(251,191,36,0.45)" strokeWidth={4} strokeDasharray="10 8" />
        <path d="M 0 0 L 0 -180 A 180 180 0 0 1 180 0 Z" fill="rgba(251,191,36,0.28)" />
        <text x={0} y={-146} textAnchor="middle" fill="#FEF08A" fontSize={28} fontWeight={900}>N (उत्तर)</text>
        <text x={142} y={10} textAnchor="middle" fill="#FEF08A" fontSize={28} fontWeight={900}>E</text>
        <text x={0} y={158} textAnchor="middle" fill="#94A3B8" fontSize={26} fontWeight={800}>S</text>
        <text x={-142} y={10} textAnchor="middle" fill="#94A3B8" fontSize={26} fontWeight={800}>W</text>
        <text x={86} y={-76} textAnchor="middle" fill="#FFFFFF" fontSize={26} fontWeight={900}>ईशान</text>
        <g transform={`rotate(${needle})`}>
          <polygon points="0,-112 -15,0 15,0" fill="#EF4444" stroke="#FEF08A" strokeWidth={2.5} />
          <polygon points="0,104 -15,0 15,0" fill="#CBD5E1" stroke="#0F172A" strokeWidth={2.5} />
          <circle cx={0} cy={0} r={16} fill="#FBBF24" stroke="#451A03" strokeWidth={5} />
        </g>
      </svg>
      <div style={{ background: "rgba(24,8,8,0.88)", border: "3px solid #FBBF24", borderRadius: 999, padding: "12px 38px", fontSize: 30, fontWeight: 900, color: "#FEF08A" }}>
        ISHAAN KON · NORTH-EAST ✓
      </div>
    </div>
  );
};

const BhogComparisonOverlay: React.FC<{ progress: number }> = ({ progress }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
    <div style={{ display: "flex", gap: 28, alignItems: "stretch" }}>
      <div style={{ background: "rgba(10,36,20,0.84)", backdropFilter: "blur(12px)", border: "3px solid #4ADE80", borderRadius: 28, padding: "30px 26px", textAlign: "center", width: 410, boxShadow: "0 14px 40px rgba(0,0,0,0.5)" }}>
        <div style={{ fontSize: 21, color: "#86EFAC", fontWeight: 900, letterSpacing: 1.5 }}>REGULAR / DWADASHI</div>
        <div style={{ fontSize: 72, margin: "18px 0" }}>🥣</div>
        <div style={{ fontSize: 38, color: "#FFFFFF", fontWeight: 900 }}>Kheer-Churma</div>
        <div style={{ fontSize: 24, color: "#DCFCE7", marginTop: 10, fontWeight: 700 }}>+ Tulsi Patta 🌿</div>
      </div>
      <div style={{ background: "rgba(48,12,14,0.86)", backdropFilter: "blur(12px)", border: "3px solid #FBBF24", borderRadius: 28, padding: "30px 26px", textAlign: "center", width: 410, boxShadow: "0 14px 40px rgba(0,0,0,0.5)" }}>
        <div style={{ fontSize: 21, color: "#FDE68A", fontWeight: 900, letterSpacing: 1.5 }}>EKADASHI (NO GRAIN)</div>
        <div style={{ display: "flex", justifyContent: "center", margin: "16px 0 10px" }}>
          <svg width={150} height={82} viewBox="-75 -41 150 82">
            <ellipse cx={0} cy={14} rx={62} ry={22} fill="#CBD5E1" stroke="#64748B" strokeWidth={3} />
            <ellipse cx={-24} cy={4} rx={18} ry={12} fill="#FEF3C7" stroke="#D97706" strokeWidth={2.5} />
            <ellipse cx={22} cy={4} rx={18} ry={12} fill="#FEF3C7" stroke="#D97706" strokeWidth={2.5} />
            <ellipse cx={0} cy={-8} rx={19} ry={13} fill="#FFFBEB" stroke="#D97706" strokeWidth={2.5} />
            <circle cx={0} cy={-11} r={3.2} fill="#DC2626" />
            <polygon points="-38,20 -30,10 -24,22" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth={1.5} />
            <polygon points="28,22 36,12 42,24" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth={1.5} />
          </svg>
        </div>
        <div style={{ fontSize: 38, color: "#FFFFFF", fontWeight: 900 }}>Mawa-Mishri</div>
        <div style={{ fontSize: 24, color: "#FCA5A5", marginTop: 10, fontWeight: 800 }}>
          {progress > 0.35 ? "Chawal Kheer ❌" : "Shuddh Upwas Bhog ✓"}
        </div>
      </div>
    </div>
    <div style={{ background: "rgba(12,18,28,0.88)", border: "2.5px solid #4ADE80", borderRadius: 999, padding: "12px 34px", fontSize: 25, color: "#DCFCE7", fontWeight: 900 }}>
      🌿 Tulsi Ekadashi ko mat todein (pehle din rakhein)
    </div>
  </div>
);

export const ShyamPujaReel: React.FC<NewYearReelProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalSec = props.durationSec || 44.33;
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
      ? interpolate(shotProg, [0, 1], [1.02, 1.08])
      : shotIdx === 2
      ? interpolate(shotProg, [0, 1], [1.18, 1.26])
      : shotIdx === 4
      ? interpolate(shotProg, [0, 1], [1.38, 1.50])
      : shotIdx === 6
      ? interpolate(shotProg, [0, 1], [1.08, 1.0])
      : 1.05;

  // Distinct purposeful camera framing per shot: Shot 2 hugs thali props, Shot 4 zooms tight onto Kalawa Arzi!
  const originY = shotIdx === 4 ? "76%" : shotIdx === 2 ? "66%" : "50%";
  const isBlurred = shotIdx === 1 || shotIdx === 3 || shotIdx === 5;
  const flicker = 0.08 + 0.04 * Math.sin(frame * 0.42);

  return (
    <AbsoluteFill style={{ overflow: "hidden", fontFamily: "system-ui, -apple-system, sans-serif", background: "#1A0508" }}>
      {props.audioFile ? <Audio src={staticFile(props.audioFile)} /> : null}

      {/* REAL 1080x1920 Bloodshot MetalRT Shyam Baba Puja Altar! */}
      <Img
        src={staticFile("bloodshot/shyam_altar.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transformOrigin: `50% ${originY}`,
          transform: `scale(${zoom})`,
          filter: isBlurred ? "blur(10px) brightness(0.36) saturate(1.1)" : "brightness(1.0) contrast(1.04)",
        }}
      />

      {/* Breathing warm diya glow pulse + top/bottom readability vignette */}
      {!isBlurred && (
        <div
          style={{
            position: "absolute",
            left: 140,
            bottom: 430,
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
            "linear-gradient(180deg, rgba(16,4,6,0.58) 0%, rgba(16,4,6,0.0) 24%, rgba(16,4,6,0.0) 74%, rgba(16,4,6,0.68) 100%)",
          pointerEvents: "none",
        }}
      />
      <TempleEmbers frame={frame} />

      {/* Clean Shot-Specific Overlays */}
      {shotIdx === 0 && (
        <div style={{ position: "absolute", top: 148, left: 50, right: 50, textAlign: "center", opacity: Math.min(1, pop * 1.15) }}>
          <div style={{ fontSize: 52, fontWeight: 900, color: "#FFFFFF", textShadow: "0 4px 24px #000" }}>
            KHATU SHYAM BABA
          </div>
          <div style={{ background: "rgba(153,27,27,0.92)", border: "2.5px solid #FDE047", borderRadius: 999, padding: "10px 34px", fontSize: 28, fontWeight: 900, color: "#FEF08A", marginTop: 12, display: "inline-block" }}>
            90% LOG KARTE HAIN YEH BHOG GALTI!
          </div>
        </div>
      )}

      {shotIdx === 1 && (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingBottom: 150, opacity: Math.min(1, pop * 1.15) }}>
          <IshaanCompassOverlay progress={shotProg} />
        </div>
      )}

      {shotIdx === 2 && (
        <div style={{ position: "absolute", top: 192, left: 60, right: 60, display: "flex", justifyContent: "center", gap: 14, opacity: Math.min(1, pop * 1.15) }}>
          {["🪔 GHEE DEEPAK", "🌹 GULAB ITRA", "🦚 MORPANKH"].map((t) => (
            <div key={t} style={{ background: "rgba(22,8,8,0.84)", border: "2px solid #FBBF24", borderRadius: 999, padding: "10px 20px", fontSize: 22, fontWeight: 900, color: "#FEF08A", whiteSpace: "nowrap" }}>
              {t}
            </div>
          ))}
        </div>
      )}

      {shotIdx === 3 && (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingBottom: 150, opacity: Math.min(1, pop * 1.15) }}>
          <BhogComparisonOverlay progress={shotProg} />
        </div>
      )}

      {shotIdx === 4 && (
        <div style={{ position: "absolute", top: 150, left: 50, right: 50, textAlign: "center", opacity: Math.min(1, pop * 1.15) }}>
          <div style={{ fontSize: 44, fontWeight: 900, color: "#FEF08A", textShadow: "0 4px 24px #000" }}>
            SAFED KAGAZ + KALAWA ARZI
          </div>
          <div style={{ background: "rgba(153,27,27,0.9)", border: "2px solid #FACC15", borderRadius: 999, padding: "8px 28px", fontSize: 24, fontWeight: 900, color: "#FFFFFF", marginTop: 10, display: "inline-block" }}>
            Apni ichchha likhkar Baba ko arpit karein ✓
          </div>
        </div>
      )}

      {shotIdx === 5 && (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingBottom: 150, opacity: Math.min(1, pop * 1.15) }}>
          <div style={{ background: "rgba(18,6,8,0.86)", backdropFilter: "blur(12px)", border: "4px solid #FBBF24", borderRadius: 36, padding: "48px 52px", textAlign: "center", boxShadow: "0 0 80px rgba(251,191,36,0.38)" }}>
            <div style={{ fontSize: 26, color: "#FDE68A", fontWeight: 900, letterSpacing: 3 }}>SHYAM MANTRA</div>
            <div style={{ fontSize: 60, color: "#FFFFFF", fontWeight: 900, marginTop: 16 }}>ॐ श्री श्याम देवाय नमः</div>
            <div style={{ fontSize: 26, color: "#FDE68A", fontWeight: 800, marginTop: 16 }}>Teen Baan Dhari · Sachche Bhaav Se</div>
          </div>
        </div>
      )}

      {shotIdx === 6 && (
        <div style={{ position: "absolute", top: 146, left: 50, right: 50, textAlign: "center", opacity: Math.min(1, pop * 1.15) }}>
          <div style={{ fontSize: 58, color: "#FEF08A", fontWeight: 900, textShadow: "0 4px 28px rgba(0,0,0,0.95), 0 0 36px rgba(251,191,36,0.55)" }}>
            JAI SHRI SHYAM 🙏
          </div>
          <div style={{ background: "rgba(180,83,9,0.92)", border: "2px solid #FEF08A", borderRadius: 999, padding: "9px 30px", fontSize: 24, fontWeight: 900, color: "#FFFFFF", marginTop: 10, display: "inline-block" }}>
            🔖 SAVE · Part 2: Sahi Arzi Vidhi
          </div>
        </div>
      )}

      {/* Top Bar + Corner HUD */}
      <div style={{ position: "absolute", top: 62, left: 68, right: 68, height: 6, borderRadius: 99, background: "rgba(255,255,255,0.2)", overflow: "hidden" }}>
        <div style={{ width: `${pct * 100}%`, height: "100%", background: "#FBBF24" }} />
      </div>
      <div style={{ position: "absolute", top: 92, left: 68, right: 68, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ background: "rgba(12,4,6,0.72)", border: "2px solid #FBBF24", borderRadius: 999, padding: "7px 20px", color: "#FEF08A", fontSize: 20, fontWeight: 900 }}>
          • SHYAM BABA PUJA
        </div>
        <div style={{ background: "#B45309", borderRadius: 999, padding: "7px 20px", color: "#FFFFFF", fontSize: 20, fontWeight: 900 }}>
          5 ASLI NIYAM
        </div>
      </div>

      {/* Compact Lower Safe-Zone Caption Pill */}
      <div style={{ position: "absolute", bottom: 210, left: 56, right: 56, display: "flex", justifyContent: "center" }}>
        <div style={{ background: "rgba(12,4,6,0.88)", backdropFilter: "blur(10px)", borderRadius: 18, padding: "13px 26px", border: "2px solid rgba(251,191,36,0.5)", textAlign: "center", whiteSpace: "nowrap" }}>
          <span style={{ fontSize: 31, fontWeight: 900, color: "#FFFFFF" }}>{hl(cue.text, cue.highlight)}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
