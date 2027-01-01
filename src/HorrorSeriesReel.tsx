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
import type { SeriesReelProps } from "./SeriesReel";

/**
 * A24 / Tumbbad-Grade Hybrid Bloodshot MetalRT + Remotion `HorrorSeriesReel` (v4):
 *   - 6 DISTINCT 1080x1920 Bloodshot MetalRT path-traced plates:
 *       1. horror_doorway.png        (ajar teak door, full brass lantern, sindoor powder, bangle shards)
 *       2. horror_doorway_entity.png (shadowy silhouette + pale hand gripping door edge!)
 *       3. horror_doorway_fire.png   (licking orange flames erupting off the sindoor line!)
 *       4. horror_bed_empty.png      (moonlit bedroom, rumpled zari maroon saree, bangle)
 *       5. horror_bed_ring.png       (granular crimson sindoor powder circle around bed!)
 *       6. horror_almari.png         (carved antique teak almari ajar w/ amber crack, zero phantom flare)
 *   - Soft Gaussian radial mist (NO hard ellipses!), subtle 35mm grain, zero emojis,
 *     zero duplicated top/bottom text!
 */

/**
 * Scene-aware mood-lit 3D procedural puppet actor (exported from HorrorPuppet3D.tsx / horror_3d_procedural).
 * Anchored behind mist/flames/captions with soft bottom feathering, stop-motion breathing & scene-matched lighting.
 */
type ActorConfig = {
  src: string;
  width: number;
  left?: string;
  bottom?: number;
  opacity?: number;
  filter?: string;
  flipX?: boolean;
  tiltDeg?: number;
  z?: number;
  maskBottom?: boolean;
  emerges?: boolean;
};

const HorrorActorLayer: React.FC<{
  actors: ActorConfig[];
  frame: number;
  p: number;
  pop: number;
}> = ({ actors, frame, p, pop }) => (
  <>
    {actors.map((a, idx) => {
      const breatheY = Math.sin(frame * 0.08 + idx * 1.9) * 8;
      const swayDeg = (a.tiltDeg || 0) + Math.sin(frame * 0.055 + idx * 2.4) * 1.8;
      const rise = a.emerges ? interpolate(p, [0, 0.25], [46, 0], { extrapolateRight: "clamp" }) : 0;
      const fade = a.emerges ? Math.min(1, pop * 1.05) : 1;
      const scaleBreathe = 1 + Math.sin(frame * 0.065 + idx) * 0.012;
      const tx = a.flipX ? "scaleX(-1)" : "scaleX(1)";
      return (
        <div
          key={`${a.src}-${idx}`}
          style={{
            position: "absolute",
            left: a.left || "50%",
            bottom: a.bottom ?? 180,
            width: a.width,
            transform: `translate(-50%, ${breatheY + rise}px) scale(${scaleBreathe}) rotate(${swayDeg}deg) ${tx}`,
            transformOrigin: "50% 92%",
            opacity: (a.opacity ?? 0.96) * fade,
            pointerEvents: "none",
            zIndex: a.z ?? 2,
            filter: a.filter || "brightness(0.92) contrast(1.08) drop-shadow(0 24px 36px rgba(0,0,0,0.85))",
            WebkitMaskImage: a.maskBottom
              ? "linear-gradient(180deg, rgba(0,0,0,1) 66%, rgba(0,0,0,0) 100%)"
              : undefined,
            maskImage: a.maskBottom
              ? "linear-gradient(180deg, rgba(0,0,0,1) 66%, rgba(0,0,0,0) 100%)"
              : undefined,
          }}
        >
          <Img src={staticFile(a.src)} style={{ width: "100%", height: "auto", display: "block" }} />
        </div>
      );
    })}
  </>
);

const AtmosphericMistAndEmbers: React.FC<{ frame: number; fiery?: boolean }> = ({ frame, fiery = false }) => (
  <>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <defs>
        <radialGradient id="mistSoftA" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={fiery ? "#991B1B" : "#64748B"} stopOpacity={fiery ? 0.22 : 0.14} />
          <stop offset="55%" stopColor={fiery ? "#7F1D1D" : "#334155"} stopOpacity={fiery ? 0.08 : 0.05} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Soft feathered radial mist drifts (zero hard oval edges!) */}
      {[0, 1].map((i) => {
        const cx = ((frame * (0.45 + i * 0.22) + i * 640) % 1840) - 380;
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={1480 + i * 160}
            rx={620}
            ry={210}
            fill="url(#mistSoftA)"
          />
        );
      })}

      {/* Rising embers / dust motes */}
      {Array.from({ length: fiery ? 42 : 18 }).map((_, i) => {
        const seed = i * 83 + 17;
        const x = ((seed * 59 + Math.sin(frame * 0.04 + i) * 34) % 980) + 50;
        const speed = fiery ? 2.6 + (i % 4) * 0.7 : 0.7 + (i % 3) * 0.25;
        const y = 1920 - ((frame * speed + seed * 23) % 1980);
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={fiery ? 2.4 + (i % 3) * 1.4 : 1.5 + (i % 2) * 0.8}
            fill={fiery ? (i % 2 === 0 ? "#FDBA74" : "#EF4444") : "#CBD5E1"}
            opacity={fiery ? 0.36 + 0.42 * Math.sin(frame * 0.16 + i) : 0.10 + 0.16 * Math.sin(frame * 0.06 + i)}
          />
        );
      })}
    </svg>

    {/* Pre-rendered procedural 35mm grain tile shifted per-frame (0ms CPU vs slow feTurbulence!) */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        backgroundImage: `url(${staticFile("generated/grain_tile.png")})`,
        backgroundRepeat: "repeat",
        backgroundPosition: `${(frame * 73) % 256}px ${(frame * 131) % 256}px`,
        opacity: 0.75,
      }}
    />
  </>
);

const Clock2AMOverlay: React.FC<{ frame: number }> = ({ frame }) => {
  const blink = Math.floor(frame / 15) % 2 === 0;
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: 22, color: "#FCA5A5", fontWeight: 900, letterSpacing: 5, textShadow: "0 2px 16px #000" }}>
        SAATVIN RAAT
      </div>
      <div
        style={{
          fontSize: 124,
          fontWeight: 900,
          color: "#EF4444",
          fontFamily: "monospace",
          letterSpacing: 8,
          textShadow: "0 0 42px rgba(239,68,68,0.9), 0 4px 20px #000",
          marginTop: 4,
        }}
      >
        02{blink ? ":" : " "}00
      </div>
      <div style={{ fontSize: 28, color: "#FECACA", fontWeight: 900, letterSpacing: 7 }}>AM</div>
    </div>
  );
};

export const HorrorSeriesReel: React.FC<SeriesReelProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;
  const totalSec = props.durationSec || 52;
  const progressPct = Math.min(100, Math.max(0, (timeSec / totalSec) * 100));

  const scenes = props.scenes || [];
  let activeIdx = scenes.findIndex((s) => timeSec >= s.startSec && timeSec < s.endSec);
  if (activeIdx === -1) activeIdx = Math.max(0, scenes.length - 1);
  const active = scenes[activeIdx] || {
    label: "HORROR",
    startSec: 0,
    endSec: totalSec,
    caption: props.title,
    hinglish: "",
    hindi: "",
    sfx: [],
  };

  const localFrame = Math.max(0, frame - active.startSec * fps);
  const sceneDurSec = Math.max(0.5, active.endSec - active.startSec);
  const p = Math.min(1, Math.max(0, (timeSec - active.startSec) / sceneDurSec));
  const pop = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 120 } });

  const isPart2 = props.visualTheme === "lakeer_p2";
  const isPart3 = props.visualTheme === "lakeer_p3";

  let plate = "bloodshot/horror_doorway.png";
  let zoom = interpolate(p, [0, 1], [1.0, 1.08]);
  let originY = "50%";
  let filter = "brightness(1.0) contrast(1.06)";
  let rotDeg = 0;
  let shakeAmp = 0;
  let fiery = false;
  let topEyebrow = "";
  let showClock = false;
  let captionText = active.caption.replace(/[😱🔥]/g, "").trim();
  let actors: ActorConfig[] = [];

  if (!isPart2 && !isPart3) {
    // PART 1: "Khaali Khaal"
    if (activeIdx === 0) {
      plate = "bloodshot/horror_bed_empty.png";
      zoom = interpolate(p, [0, 1], [1.0, 1.09]);
      originY = "52%";
      topEyebrow = "KHAALI KHAAL";
      actors = [
        {
          src: "generated/horror_cast_3d/malti_amber.png",
          width: 490,
          left: "70%",
          bottom: 185,
          opacity: 0.95,
          maskBottom: true,
          emerges: true,
          filter: "brightness(0.84) contrast(1.12) saturate(0.95) drop-shadow(0 24px 38px rgba(0,0,0,0.95))",
        },
      ];
    } else if (activeIdx === 1) {
      plate = "bloodshot/horror_doorway.png";
      zoom = interpolate(p, [0, 1], [1.0, 1.07]);
      originY = "56%";
      topEyebrow = "SINDOOR KI LAKEER";
      actors = [
        {
          src: "generated/horror_cast_3d/malti_amber.png",
          width: 540,
          left: "44%",
          bottom: 360,
          opacity: 0.94,
          maskBottom: true,
          emerges: true,
          filter: "brightness(0.88) contrast(1.10) drop-shadow(0 26px 42px rgba(0,0,0,0.9))",
        },
      ];
    } else if (activeIdx === 2) {
      plate = "bloodshot/horror_bed_empty.png";
      zoom = interpolate(p, [0, 1], [1.14, 1.24]);
      filter = "blur(8px) brightness(0.30) saturate(0.85)";
      showClock = true;
      actors = [
        {
          src: "generated/horror_cast_3d/husband_moon.png",
          width: 600,
          left: "50%",
          bottom: 185,
          opacity: 0.84,
          maskBottom: true,
          emerges: true,
          filter: "brightness(0.78) contrast(1.18) drop-shadow(0 20px 38px rgba(0,0,0,0.95))",
        },
      ];
    } else if (activeIdx === 3) {
      plate = "bloodshot/horror_bed_macro.png";
      zoom = interpolate(p, [0, 1], [1.0, 1.12]);
      originY = "50%";
      filter = "brightness(1.06) contrast(1.16)";
      shakeAmp = 3;
      topEyebrow = "RAAT 2:10 AM";
      actors = [
        {
          src: "generated/horror_cast_3d/husband_moon.png",
          width: 470,
          left: "74%",
          bottom: 195,
          opacity: 0.94,
          maskBottom: true,
          emerges: true,
          flipX: true,
          filter: "brightness(0.86) contrast(1.16) drop-shadow(0 22px 38px rgba(0,0,0,0.92))",
        },
      ];
    } else {
      plate = "bloodshot/horror_doorway.png";
      zoom = interpolate(p, [0, 1], [1.30, 1.40]);
      originY = "78%";
      filter = "brightness(0.96) contrast(1.14)";
      topEyebrow = "COMMENT · PART 2";
      actors = [
        {
          src: "generated/horror_cast_3d/choodi_wali_amber.png",
          width: 590,
          left: "48%",
          bottom: 240,
          opacity: 0.96,
          maskBottom: true,
          emerges: true,
          filter: "brightness(0.90) contrast(1.12) drop-shadow(0 28px 42px rgba(0,0,0,0.94))",
        },
      ];
    }
  } else if (isPart2) {
    // PART 2: "Chheeni Hui Aawaz"
    if (activeIdx === 0) {
      plate = "bloodshot/horror_doorway.png";
      zoom = interpolate(p, [0, 1], [1.32, 1.42]);
      originY = "78%";
      topEyebrow = "SUBAH 6:00 AM";
      actors = [
        {
          src: "generated/horror_cast_3d/choodi_wali_amber.png",
          width: 610,
          left: "50%",
          bottom: 230,
          opacity: 0.96,
          maskBottom: true,
          emerges: true,
          filter: "brightness(0.92) contrast(1.10) drop-shadow(0 26px 40px rgba(0,0,0,0.92))",
        },
      ];
    } else if (activeIdx === 1) {
      plate = "bloodshot/horror_doorway.png";
      zoom = interpolate(p, [0, 1], [1.0, 1.06]);
      filter = "brightness(0.88) contrast(1.12)";
      topEyebrow = "CHETAVANI";
      actors = [
        {
          src: "generated/horror_cast_3d/choodi_wali_amber.png",
          width: 580,
          left: "44%",
          bottom: 250,
          opacity: 0.95,
          maskBottom: true,
          filter: "brightness(0.88) contrast(1.14) drop-shadow(0 26px 40px rgba(0,0,0,0.92))",
        },
      ];
    } else if (activeIdx === 2) {
      plate = "bloodshot/horror_doorway_entity.png";
      zoom = interpolate(p, [0, 1], [1.02, 1.12]);
      originY = "46%";
      filter = "brightness(1.04) contrast(1.16)";
      shakeAmp = p > 0.35 && p < 0.65 ? 3 : 0;
      topEyebrow = "RAAT 2:00 AM · DASTAK";
      actors = [
        {
          src: "generated/horror_cast_3d/malti_moon.png",
          width: 530,
          left: "54%",
          bottom: 430,
          opacity: 0.88,
          maskBottom: true,
          emerges: true,
          filter: "brightness(0.84) contrast(1.16) saturate(0.88) drop-shadow(0 28px 46px rgba(0,0,0,0.94))",
        },
      ];
    } else {
      plate = "bloodshot/horror_doorway_entity.png";
      zoom = interpolate(p, [0, 1], [1.18, 1.32]);
      originY = "44%";
      rotDeg = interpolate(p, [0, 0.4], [0, -3.5], { extrapolateRight: "clamp" });
      filter = "brightness(1.06) contrast(1.22) saturate(1.18)";
      shakeAmp = 4;
      topEyebrow = "";
      captionText = "आवाज़ उस बूढ़ी चूड़ी वाली की थी।";
      actors = [
        {
          src: "generated/horror_cast_3d/suman_crimson.png",
          width: 650,
          left: "50%",
          bottom: 245,
          opacity: 0.96,
          tiltDeg: -5,
          maskBottom: true,
          emerges: true,
          filter: "brightness(0.92) contrast(1.20) saturate(1.08) drop-shadow(0 28px 48px rgba(0,0,0,0.96))",
        },
      ];
    }
  } else {
    // PART 3 FINALE: "Sindoor Ki Lakeer"
    if (activeIdx === 0) {
      plate = "bloodshot/horror_almari.png";
      zoom = interpolate(p, [0, 1], [1.0, 1.10]);
      originY = "50%";
      shakeAmp = 4.5;
      topEyebrow = "BAND ALMARI";
      actors = [
        {
          src: "generated/horror_cast_3d/malti_moon.png",
          width: 560,
          left: "50%",
          bottom: 230,
          opacity: 0.95,
          maskBottom: true,
          emerges: true,
          filter: "brightness(0.86) contrast(1.16) drop-shadow(0 26px 42px rgba(0,0,0,0.95))",
        },
      ];
    } else if (activeIdx === 1) {
      plate = "bloodshot/horror_doorway_fire.png";
      zoom = interpolate(p, [0, 1], [1.02, 1.14]);
      originY = "62%";
      filter = "brightness(1.08) contrast(1.18) saturate(1.25)";
      fiery = true;
      shakeAmp = 4;
      topEyebrow = "CHAUKHAT AGNI";
      actors = [
        {
          src: "generated/horror_cast_3d/suman_fire.png",
          width: 600,
          left: "48%",
          bottom: 350,
          opacity: 0.94,
          tiltDeg: -4,
          maskBottom: true,
          emerges: true,
          filter: "brightness(0.98) contrast(1.18) saturate(1.16) drop-shadow(0 20px 38px rgba(0,0,0,0.88))",
        },
      ];
    } else if (activeIdx === 2) {
      plate = "bloodshot/horror_almari.png";
      zoom = interpolate(p, [0, 1], [1.12, 1.0]);
      filter = "brightness(0.86) saturate(0.72) hue-rotate(-8deg)";
      topEyebrow = "SUBAH";
      actors = [
        {
          src: "generated/horror_cast_3d/husband_moon.png",
          width: 470,
          left: "30%",
          bottom: 205,
          opacity: 0.94,
          maskBottom: true,
          filter: "brightness(0.88) contrast(1.08) drop-shadow(0 22px 34px rgba(0,0,0,0.9))",
        },
        {
          src: "generated/horror_cast_3d/malti_amber.png",
          width: 470,
          left: "70%",
          bottom: 205,
          opacity: 0.94,
          maskBottom: true,
          flipX: true,
          filter: "brightness(0.90) contrast(1.08) drop-shadow(0 22px 34px rgba(0,0,0,0.9))",
        },
      ];
    } else if (activeIdx === 3) {
      plate = "bloodshot/horror_bed_ring.png";
      zoom = interpolate(p, [0, 1], [1.0, 1.09]);
      originY = "54%";
      filter = "brightness(1.06) contrast(1.18) saturate(1.18)";
      fiery = true;
      shakeAmp = p > 0.5 ? 2 : 0;
      topEyebrow = "NAYI LAKEER";
      actors = [
        {
          src: "generated/horror_cast_3d/suman_crimson.png",
          width: 315,
          left: "50%",
          bottom: 1275,
          opacity: 0.62,
          tiltDeg: -5,
          maskBottom: true,
          emerges: true,
          filter: "brightness(0.76) contrast(1.22) saturate(1.18) drop-shadow(0 18px 34px rgba(0,0,0,0.95))",
        },
      ];
    } else {
      plate = "bloodshot/horror_bed_ring.png";
      zoom = interpolate(p, [0, 1], [1.08, 1.0]);
      filter = "brightness(0.82) contrast(1.18) saturate(1.2)";
      fiery = true;
      topEyebrow = "FOLLOW @2AM";
      captionText = "रोंगटे खड़े हुए? Comment ‘DAR’";
      actors = [
        {
          src: "generated/horror_cast_3d/choodi_wali_amber.png",
          width: 560,
          left: "50%",
          bottom: 240,
          opacity: 0.92,
          maskBottom: true,
          filter: "brightness(0.82) contrast(1.16) drop-shadow(0 24px 40px rgba(0,0,0,0.96))",
        },
      ];
    }
  }

  const flicker = 0.90 + 0.10 * Math.sin(frame * 0.41) * Math.cos(frame * 0.23);
  const sx = shakeAmp > 0 ? Math.sin(frame * 1.15) * shakeAmp : 0;
  const sy = shakeAmp > 0 ? Math.cos(frame * 0.9) * shakeAmp * 0.5 : 0;
  const blackout = !isPart2 && !isPart3 && activeIdx === 2 && p < 0.05;

  return (
    <AbsoluteFill style={{ overflow: "hidden", fontFamily: "system-ui, -apple-system, sans-serif", background: "#030204" }}>
      {props.audioFile ? <Audio src={staticFile(props.audioFile)} /> : null}

      {/* Transform-locked camera layer so Bloodshot plate + flames + crimson glow zoom in 100% sync! */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformOrigin: `50% ${originY}`,
          transform: `translate(${sx}px, ${sy}px) scale(${zoom}) rotate(${rotDeg}deg)`,
          opacity: blackout ? 0.08 : flicker,
        }}
      >
        <Img
          src={staticFile(plate)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter,
          }}
        />

        {/* Approved 3D procedural clay puppets composited INSIDE the room behind mist & flames! */}
        <HorrorActorLayer actors={actors} frame={frame} p={p} pop={pop} />

        {/* Subtle cold-mist feather softening silhouette edge facets (Part 2 Ghunghat) */}
        {isPart2 && (activeIdx === 2 || activeIdx === 3) && (
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <defs>
              <radialGradient id="ghunghatFeather" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.24" />
                <stop offset="55%" stopColor="#64748B" stopOpacity="0.10" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse cx={622} cy={760} rx={115} ry={290} fill="url(#ghunghatFeather)" />
          </svg>
        )}

        {/* Organic roaring asymmetric flame licks LOCKED flush onto the glowing sindoor line (Part 3 Climax!) */}
        {isPart3 && activeIdx === 1 && (
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, pointerEvents: "none", mixBlendMode: "screen" }}>
            <defs>
              <linearGradient id="flameOuter" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
                <stop offset="28%" stopColor="#FB923C" stopOpacity="0.86" />
                <stop offset="68%" stopColor="#DC2626" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#450A0A" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="flameCore" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="42%" stopColor="#FEF08A" stopOpacity="0.80" />
                <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="flameBed" cx="50%" cy="55%" r="50%">
                <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.72" />
                <stop offset="45%" stopColor="#EA580C" stopOpacity="0.40" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>
              <filter id="flameBlurWide" x="-35%" y="-35%" width="170%" height="170%">
                <feGaussianBlur stdDeviation="20" />
              </filter>
              <filter id="flameBlurSoft" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="9.5" />
              </filter>
              <filter id="flameBlurCore" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="5" />
              </filter>
            </defs>
            {/* Wide roaring orange ember wash hugging the threshold line */}
            <ellipse cx={492} cy={1500} rx={485} ry={105} fill="url(#flameBed)" opacity={0.85 + 0.12 * Math.sin(frame * 0.42)} filter="url(#flameBlurWide)" />
            {/* Irregular clustered S-curved flame tongues — taller near the door crack, zero picket fence! */}
            {[
              { x: 96, w: 30, h: 95, lean: -14 },
              { x: 148, w: 42, h: 165, lean: 18 },
              { x: 196, w: 24, h: 72, lean: -8 },
              { x: 254, w: 50, h: 215, lean: -22 },
              { x: 308, w: 32, h: 118, lean: 16 },
              { x: 368, w: 46, h: 190, lean: 12 },
              { x: 424, w: 58, h: 270, lean: -18 },
              { x: 472, w: 38, h: 155, lean: 24 },
              { x: 526, w: 62, h: 315, lean: 16 },
              { x: 588, w: 54, h: 245, lean: -26 },
              { x: 636, w: 44, h: 280, lean: 14 },
              { x: 688, w: 36, h: 168, lean: -12 },
              { x: 742, w: 48, h: 210, lean: 22 },
              { x: 794, w: 28, h: 112, lean: -10 },
              { x: 846, w: 34, h: 138, lean: 15 },
              { x: 882, w: 22, h: 74, lean: 8 },
            ].map((f, i) => {
              const baseY = 1546 - ((f.x - 60) / 840) * 18;
              const pulse = 0.78 + 0.34 * Math.sin(frame * 0.27 + i * 2.37) * Math.cos(frame * 0.19 + i * 1.13);
              const h = f.h * pulse;
              const sway = f.lean + Math.sin(frame * 0.33 + i * 1.7) * 22;
              const mid = f.x + sway * 0.38;
              const tip = f.x + sway;
              return (
                <g key={i}>
                  <path
                    d={`M ${f.x - f.w} ${baseY + 8} C ${f.x - f.w * 0.9} ${baseY - h * 0.36} ${mid - f.w * 0.35} ${baseY - h * 0.68} ${tip} ${baseY - h} C ${mid + f.w * 0.55} ${baseY - h * 0.58} ${f.x + f.w * 0.85} ${baseY - h * 0.28} ${f.x + f.w} ${baseY + 8} Z`}
                    fill="url(#flameOuter)"
                    opacity={0.78}
                    filter="url(#flameBlurSoft)"
                  />
                  <path
                    d={`M ${f.x - f.w * 0.42} ${baseY + 4} Q ${mid - f.w * 0.1} ${baseY - h * 0.35} ${tip * 0.45 + f.x * 0.55} ${baseY - h * 0.56} Q ${f.x + f.w * 0.28} ${baseY - h * 0.24} ${f.x + f.w * 0.42} ${baseY + 4} Z`}
                    fill="url(#flameCore)"
                    opacity={0.82}
                    filter="url(#flameBlurCore)"
                  />
                </g>
              );
            })}
          </svg>
        )}

        {/* Supernatural screen-blended crimson floor glow tracing the bed sindoor ring (Part 3 Stinger!) */}
        {isPart3 && (activeIdx === 3 || activeIdx === 4) && (
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, pointerEvents: "none", mixBlendMode: "screen" }}>
            <defs>
              <filter id="ringGlowWide" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="28" />
              </filter>
              <filter id="ringGlowTight" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="11" />
              </filter>
              <mask id="outsideBedMask">
                <rect width={1080} height={1920} fill="#FFFFFF" />
                <rect x={210} y={505} width={660} height={745} rx={36} fill="#000000" />
              </mask>
            </defs>
            <g mask="url(#outsideBedMask)" opacity={0.48 + 0.10 * Math.sin(frame * 0.16)}>
              <ellipse cx={528} cy={1155} rx={468} ry={495} fill="none" stroke="#FF1E08" strokeWidth={58} filter="url(#ringGlowWide)" />
              <ellipse cx={528} cy={1155} rx={468} ry={495} fill="none" stroke="#FF4514" strokeWidth={20} filter="url(#ringGlowTight)" opacity={0.72} />
            </g>
          </svg>
        )}
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 44%, rgba(0,0,0,0.68) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, rgba(4,2,6,0.62) 0%, rgba(4,2,6,0.0) 20%, rgba(4,2,6,0.0) 78%, rgba(4,2,6,0.82) 100%)",
          pointerEvents: "none",
        }}
      />

      <AtmosphericMistAndEmbers frame={frame} fiery={fiery} />

      {showClock && (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingBottom: 110, opacity: Math.min(1, pop * 1.15) }}>
          <Clock2AMOverlay frame={frame} />
        </div>
      )}

      {/* Minimal A24 Eyebrow Title — ZERO duplicate sentence with bottom caption! */}
      {topEyebrow && !showClock ? (
        <div style={{ position: "absolute", top: 148, left: 60, right: 60, textAlign: "center", opacity: Math.min(1, pop * 1.1) }}>
          <span
            style={{
              fontSize: 28,
              fontWeight: 900,
              letterSpacing: 6,
              color: fiery ? "#FCD34D" : "#FCA5A5",
              textShadow: "0 2px 18px rgba(0,0,0,0.95)",
            }}
          >
            {topEyebrow}
          </span>
        </div>
      ) : null}

      {/* Top Retention Bar + Corner Episode HUD */}
      <div style={{ position: "absolute", top: 62, left: 68, right: 68, height: 6, borderRadius: 99, background: "rgba(255,255,255,0.2)", overflow: "hidden" }}>
        <div style={{ width: `${progressPct}%`, height: "100%", background: "#DC2626" }} />
      </div>
      <div style={{ position: "absolute", top: 92, left: 68, right: 68, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ background: "rgba(8,4,6,0.78)", border: "2px solid rgba(220,38,38,0.85)", borderRadius: 999, padding: "7px 20px", color: "#FCA5A5", fontSize: 19, fontWeight: 900 }}>
          • {props.seriesTitle.toUpperCase()}
        </div>
        <div style={{ background: "#991B1B", borderRadius: 999, padding: "7px 20px", color: "#FFFFFF", fontSize: 19, fontWeight: 900 }}>
          {props.partLabel}
        </div>
      </div>

      {/* Single Lower Safe-Zone Caption — cleared well BELOW sindoor threshold line! */}
      <div style={{ position: "absolute", bottom: 132, left: 56, right: 56, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            background: "rgba(6,3,5,0.90)",
            borderRadius: 16,
            padding: "13px 26px",
            border: "1.5px solid rgba(220,38,38,0.58)",
            textAlign: "center",
            maxWidth: 940,
            boxShadow: "0 10px 30px rgba(0,0,0,0.65)",
          }}
        >
          <span style={{ fontSize: 31, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.28 }}>
            {captionText}
          </span>
        </div>
      </div>

      {/* Crisp 1.6s A24 end-card CTA on Part 2 (keeps p2_s3 frame completely uncluttered!) */}
      {isPart2 && timeSec >= totalSec - 1.6 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse at center, rgba(24,4,8,0.92) 0%, rgba(3,2,4,0.98) 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            opacity: interpolate(timeSec, [totalSec - 1.6, totalSec - 1.25], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 6, color: "#FCA5A5", marginBottom: 18 }}>
            DO BAJE KI LAKEER
          </div>
          <div style={{ fontSize: 48, fontWeight: 900, letterSpacing: 4, color: "#FFFFFF", textShadow: "0 0 32px rgba(220,38,38,0.75)" }}>
            FINALE PART 3 → FOLLOW
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
