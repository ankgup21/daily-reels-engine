import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BahuCharacter, SaasCharacter } from "./components/Characters";

export type StorySfxCue = {
  id: string;
  src: string;
  timeSec: number;
  volume: number;
};

export type StoryScene = {
  id: string;
  image?: string;
  label: string;
  caption: string;
  subCaption?: string;
  highlight?: string;
  mood: "suspense" | "tense" | "suspense_soft" | "emotional" | "warm";
  camera: "hook_zoom" | "tense_push" | "slow_push" | "emotional_drift" | "pull_back";
  startSec: number;
  endSec: number;
  voStartSec: number;
  voDurationSec: number;
};

export type StoryReelData = {
  title: string;
  fps: number;
  width: number;
  height: number;
  totalDurationSec: number;
  voiceoverSrc: string;
  bgmSrc: string;
  sfx: StorySfxCue[];
  scenes: StoryScene[];
  ttsProvider?: string;
};

const FONT_FAMILY =
  '"SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, Helvetica, Arial, sans-serif';
const SERIF_FONT = 'Georgia, "Times New Roman", serif';

const SAFE_SIDE = 72;
const CROSSFADE_SEC = 0.45;

export function getStoryReelDurationInFrames(data: StoryReelData): number {
  const fps = data.fps || 30;
  return Math.max(1, Math.round((data.totalDurationSec || 45) * fps));
}

const ProgressBar: React.FC<{ scenes: StoryScene[] }> = ({ scenes }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  return (
    <div
      style={{
        position: "absolute",
        top: 64,
        left: SAFE_SIDE,
        right: SAFE_SIDE,
        display: "flex",
        gap: 10,
        zIndex: 40,
      }}
    >
      {scenes.map((scene) => {
        const segDur = Math.max(0.01, scene.endSec - scene.startSec);
        const pct = Math.max(
          0,
          Math.min(100, ((currentSec - scene.startSec) / segDur) * 100)
        );
        return (
          <div
            key={scene.id}
            style={{
              flex: segDur,
              height: 6,
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.28)",
              overflow: "hidden",
              boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
            }}
          >
            <div
              style={{
                width: `${pct}%`,
                height: "100%",
                borderRadius: 999,
                background:
                  scene.mood === "emotional" || scene.mood === "warm"
                    ? "linear-gradient(90deg, #F59E0B, #FDE68A)"
                    : "linear-gradient(90deg, #FB7185, #F59E0B)",
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

const SubtleFilmGrain: React.FC = () => {
  const frame = useCurrentFrame();
  const seed = frame % 12;
  const offsetX = (seed * 37) % 100;
  const offsetY = (seed * 53) % 100;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        opacity: 0.055,
        backgroundImage:
          "repeating-radial-gradient(circle at 17% 32%, rgba(255,255,255,0.5) 0, rgba(255,255,255,0.5) 1px, transparent 1px, transparent 4px)",
        backgroundSize: "180px 180px",
        backgroundPosition: `${offsetX}px ${offsetY}px`,
        mixBlendMode: "overlay",
        zIndex: 25,
      }}
    />
  );
};

const BokehParticles: React.FC<{ color: string; count?: number }> = ({
  color,
  count = 18,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {Array.from({ length: count }).map((_, i) => {
        const baseX = ((i * 197) % 100) + 2;
        const baseY = ((i * 131) % 100) + 2;
        const size = 18 + ((i * 23) % 72);
        const speed = 0.25 + ((i * 11) % 10) * 0.04;
        const y = (baseY - t * speed * 14 + 120) % 120 - 10;
        const x = baseX + Math.sin(t * 0.7 + i * 1.4) * 3.5;
        const alpha = 0.14 + 0.16 * (0.5 + 0.5 * Math.sin(t * 1.3 + i * 0.9));

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${x}%`,
              top: `${y}%`,
              width: size,
              height: size,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${color} 0%, transparent 72%)`,
              opacity: alpha,
              filter: "blur(6px)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const CharacterNameTag: React.FC<{ name: string; color?: string }> = ({
  name,
  color = "rgba(253,230,138,0.9)",
}) => (
  <div
    style={{
      marginTop: 8,
      padding: "5px 18px",
      borderRadius: 999,
      backgroundColor: "rgba(0,0,0,0.52)",
      border: `1px solid ${color}66`,
      color,
      fontSize: 22,
      fontWeight: 700,
      letterSpacing: 1.5,
      textAlign: "center",
    }}
  >
    {name}
  </div>
);

const PureCodeScene: React.FC<{
  scene: StoryScene;
  durationFrames: number;
}> = ({ scene, durationFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const progress = interpolate(frame, [0, Math.max(1, durationFrames - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // SCENE 1: Bahu places steel kitchen keys on table while Saas reacts shocked
  if (scene.id === "scene1") {
    const impactFrame = Math.max(24, durationFrames - Math.round(0.95 * fps));
    const dropStartFrame = Math.max(8, impactFrame - 10);
    const dropSpring = spring({
      frame,
      fps,
      delay: dropStartFrame,
      config: { damping: 11, stiffness: 220, mass: 0.75 },
    });
    const keyY = interpolate(dropSpring, [0, 1], [-180, 10]);
    const keyRot = interpolate(dropSpring, [0, 0.7, 1], [-20, 10, -4]);
    const impactAge = Math.max(0, frame - impactFrame);
    const rippleScale = interpolate(impactAge, [0, 32], [0.4, 3.0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const rippleOpacity = interpolate(impactAge, [0, 6, 32], [0, 0.7, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const shockScale = spring({
      frame,
      fps,
      delay: impactFrame - 2,
      config: { damping: 10, stiffness: 240 },
    });

    return (
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 34%, #422218 0%, #170C09 55%, #070404 100%)",
          overflow: "hidden",
        }}
      >
        <BokehParticles color="rgba(251,146,60,0.62)" count={14} />

        {/* Overhead dramatic tungsten spotlight cone */}
        <div
          style={{
            position: "absolute",
            top: -120,
            left: "50%",
            transform: "translateX(-50%)",
            width: 820,
            height: 1200,
            background:
              "conic-gradient(from 180deg at 50% 0%, transparent 34%, rgba(251,191,36,0.22) 50%, transparent 66%)",
            filter: "blur(24px)",
          }}
        />

        {/* Subtle story opener line */}
        <div
          style={{
            position: "absolute",
            top: 205,
            left: SAFE_SIDE,
            right: SAFE_SIDE,
            textAlign: "center",
            fontFamily: SERIF_FONT,
            fontSize: 40,
            fontStyle: "italic",
            color: "rgba(253,230,138,0.92)",
            letterSpacing: 1,
            textShadow: "0 6px 24px rgba(0,0,0,0.7)",
          }}
        >
          Shaadi ke teesre hi din...
        </div>

        {/* Characters standing grounded behind the wooden dining table */}
        <div
          style={{
            position: "absolute",
            top: 418,
            left: 16,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            zIndex: 4,
          }}
        >
          <BahuCharacter mood="calm" pose="place_keys" scale={1.16} />
        </div>
        <div style={{ position: "absolute", top: 332, left: 132, zIndex: 8 }}>
          <CharacterNameTag name="BAHU" color="#FCA5A5" />
        </div>

        <div
          style={{
            position: "absolute",
            top: 400,
            right: 12,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            zIndex: 4,
          }}
        >
          <SaasCharacter mood="shocked" pose="neutral" scale={1.16} />
        </div>
        <div style={{ position: "absolute", top: 322, right: 140, zIndex: 8 }}>
          <CharacterNameTag name="SAAS" color="#FDE68A" />
        </div>

        {/* Shock exclamation lines above Saas right at impact */}
        <div
          style={{
            position: "absolute",
            top: 332,
            right: 76,
            fontSize: 62,
            fontWeight: 900,
            color: "#FDE047",
            transform: `scale(${shockScale}) rotate(12deg)`,
            opacity: shockScale,
            textShadow: "0 0 28px rgba(245,158,11,0.85)",
            zIndex: 9,
          }}
        >
          ?!
        </div>

        {/* Polished wooden dining table foreground */}
        <div
          style={{
            position: "absolute",
            left: -80,
            right: -80,
            top: 930,
            height: 620,
            background:
              "linear-gradient(180deg, #744021 0%, #422211 38%, #180B05 100%)",
            transform: "perspective(850px) rotateX(26deg)",
            borderTop: "3px solid rgba(251,191,36,0.42)",
            boxShadow: "0 -26px 90px rgba(0,0,0,0.62)",
            zIndex: 6,
          }}
        />

        {/* Impact ripple ring when keys hit table */}
        <div
          style={{
            position: "absolute",
            top: 1095,
            left: "50%",
            width: 210,
            height: 70,
            marginLeft: -105,
            marginTop: -35,
            borderRadius: "50%",
            border: "3px solid rgba(253,224,71,0.85)",
            transform: `scale(${rippleScale})`,
            opacity: rippleOpacity,
            boxShadow: "0 0 28px rgba(251,191,36,0.5)",
            zIndex: 9,
          }}
        />

        {/* Pure SVG steel kitchen keychain dropping onto center of table */}
        <div
          style={{
            position: "absolute",
            top: 905,
            left: "50%",
            transform: `translate(-50%, ${keyY}px) rotate(${keyRot}deg)`,
            filter: "drop-shadow(0 24px 32px rgba(0,0,0,0.75))",
            zIndex: 10,
          }}
        >
          <svg width="260" height="260" viewBox="0 0 360 360">
            <defs>
              <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="40%" stopColor="#94A3B8" />
                <stop offset="70%" stopColor="#E2E8F0" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
              <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="50%" stopColor="#D97706" />
                <stop offset="100%" stopColor="#78350F" />
              </linearGradient>
            </defs>
            <circle cx="180" cy="92" r="52" fill="none" stroke="url(#steel)" strokeWidth="14" />
            <g transform="translate(150 120) rotate(28)">
              <rect x="-12" y="18" width="24" height="175" rx="6" fill="url(#steel)" />
              <circle cx="0" cy="0" r="34" fill="none" stroke="url(#steel)" strokeWidth="16" />
              <rect x="8" y="140" width="28" height="14" rx="3" fill="url(#steel)" />
              <rect x="8" y="164" width="20" height="14" rx="3" fill="url(#steel)" />
            </g>
            <g transform="translate(212 122) rotate(-26)">
              <rect x="-11" y="18" width="22" height="165" rx="6" fill="url(#brass)" />
              <circle cx="0" cy="0" r="32" fill="none" stroke="url(#brass)" strokeWidth="15" />
              <rect x="-32" y="135" width="26" height="13" rx="3" fill="url(#brass)" />
              <rect x="-24" y="158" width="18" height="13" rx="3" fill="url(#brass)" />
            </g>
            <g transform="translate(180 128)">
              <rect x="-14" y="20" width="28" height="196" rx="7" fill="url(#steel)" />
              <circle cx="0" cy="0" r="40" fill="none" stroke="url(#steel)" strokeWidth="18" />
              <rect x="10" y="152" width="34" height="16" rx="4" fill="url(#steel)" />
              <rect x="10" y="180" width="26" height="16" rx="4" fill="url(#steel)" />
              <rect x="-6" y="34" width="6" height="150" fill="rgba(255,255,255,0.45)" />
            </g>
          </svg>
        </div>
      </AbsoluteFill>
    );
  }

  // SCENE 2: Hero Saas inside kitchen doorway arch speaking firmly with arms crossed
  if (scene.id === "scene2") {
    const pulse = 0.5 + 0.5 * Math.sin(t * 5.2);
    const cardSpring = spring({
      frame,
      fps,
      delay: 6,
      config: { damping: 14, stiffness: 160 },
    });
    const isTalking = frame > 12 && frame < durationFrames - 16;

    return (
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 38%, #511320 0%, #1C080E 55%, #090305 100%)",
          overflow: "hidden",
        }}
      >
        <BokehParticles color="rgba(251,113,133,0.45)" count={12} />

        {/* Kitchen doorway arch */}
        <div
          style={{
            position: "absolute",
            top: 230,
            left: "50%",
            transform: "translateX(-50%)",
            width: 800,
            height: 1080,
            borderRadius: "400px 400px 24px 24px",
            border: `3.5px solid rgba(251,113,133,${0.28 + pulse * 0.28})`,
            background:
              "linear-gradient(180deg, rgba(127,29,29,0.28) 0%, rgba(25,8,12,0.5) 70%, rgba(0,0,0,0.68) 100%)",
            boxShadow: `inset 0 0 120px rgba(225,29,72,${0.12 + pulse * 0.14}), 0 0 80px rgba(0,0,0,0.65)`,
          }}
        />

        {/* 6:00 AM Rule Badge cleanly above doorway arch */}
        <div
          style={{
            position: "absolute",
            top: 176,
            left: "50%",
            transform: `translateX(-50%) scale(${interpolate(cardSpring, [0, 1], [0.85, 1])})`,
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "14px 32px",
            borderRadius: 999,
            backgroundColor: "rgba(159,18,57,0.58)",
            border: "1.5px solid rgba(251,113,133,0.72)",
            boxShadow: `0 0 ${26 + pulse * 24}px rgba(244,63,94,0.40)`,
            zIndex: 10,
          }}
        >
          <span style={{ fontSize: 32 }}>⏰</span>
          <span
            style={{
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: 3,
              color: "#FFE4E6",
            }}
          >
            6:00 AM RULE
          </span>
        </div>

        {/* Hero Saas Character cleanly framed inside doorway arch */}
        <div
          style={{
            position: "absolute",
            top: 365,
            left: "50%",
            transform: `translateX(-50%) scale(${interpolate(progress, [0, 1], [1.0, 1.06])})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            zIndex: 6,
          }}
        >
          <SaasCharacter
            mood="stern"
            pose="arms_crossed"
            talking={isTalking}
            scale={1.34}
          />
        </div>

        {/* Secondary dialogue line strip cleanly under crossed arms */}
        <div
          style={{
            position: "absolute",
            top: 1120,
            left: SAFE_SIDE + 24,
            right: SAFE_SIDE + 24,
            padding: "20px 28px",
            borderRadius: 22,
            backgroundColor: "rgba(14,6,8,0.82)",
            border: "1px solid rgba(251,113,133,0.44)",
            textAlign: "center",
            fontFamily: SERIF_FONT,
            fontStyle: "italic",
            fontSize: 32,
            color: "#FFE4E6",
            opacity: cardSpring,
            zIndex: 9,
          }}
        >
          “Itni jaldi raaj chalana hai? Subah 6 baje sabko chai milti hai!”
        </div>
      </AbsoluteFill>
    );
  }

  // SCENE 3: Both characters at wooden table; Bahu calmly slides recipe diary toward Saas
  if (scene.id === "scene3") {
    const slideX = interpolate(progress, [0, 0.72, 1], [-145, 70, 82]);
    const slideRot = interpolate(progress, [0, 0.72, 1], [-10, -2, -1]);

    return (
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(170deg, #24160D 0%, #482B18 48%, #1A0E08 100%)",
          overflow: "hidden",
        }}
      >
        {/* Warm afternoon sunlight rays */}
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -180,
            width: 820,
            height: 1500,
            background:
              "linear-gradient(145deg, rgba(253,224,71,0.32) 0%, rgba(245,158,11,0.10) 45%, transparent 75%)",
            transform: "rotate(-18deg)",
            filter: "blur(26px)",
          }}
        />
        <BokehParticles color="rgba(253,230,138,0.82)" count={18} />

        {/* Quiet moment badge */}
        <div
          style={{
            position: "absolute",
            top: 205,
            left: SAFE_SIDE,
            right: SAFE_SIDE,
            textAlign: "center",
            fontFamily: SERIF_FONT,
            fontSize: 38,
            fontStyle: "italic",
            color: "rgba(254,243,199,0.92)",
            textShadow: "0 4px 18px rgba(0,0,0,0.6)",
          }}
        >
          Poora ghar shaant ho gaya...
        </div>

        {/* Bahu (left, calm gentle smile sliding diary behind table) */}
        <div
          style={{
            position: "absolute",
            top: 418,
            left: 16,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            zIndex: 4,
          }}
        >
          <BahuCharacter mood="gentle_smile" pose="slide_diary" scale={1.16} />
        </div>
        <div style={{ position: "absolute", top: 332, left: 132, zIndex: 8 }}>
          <CharacterNameTag name="BAHU" color="#FCA5A5" />
        </div>

        {/* Saas (right, hesitant expression behind table) */}
        <div
          style={{
            position: "absolute",
            top: 400,
            right: 12,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            zIndex: 4,
          }}
        >
          <SaasCharacter mood="hesitant" pose="arms_crossed" scale={1.16} />
        </div>
        <div style={{ position: "absolute", top: 322, right: 140, zIndex: 8 }}>
          <CharacterNameTag name="SAAS" color="#FDE68A" />
        </div>

        {/* Wooden table plane */}
        <div
          style={{
            position: "absolute",
            left: -80,
            right: -80,
            top: 930,
            height: 620,
            background:
              "linear-gradient(180deg, #693A1E 0%, #3E2110 52%, #1E0F07 100%)",
            transform: "perspective(900px) rotateX(24deg)",
            boxShadow: "0 -24px 90px rgba(0,0,0,0.52)",
            borderTop: "2.5px solid rgba(251,191,36,0.34)",
            zIndex: 6,
          }}
        />

        {/* Animated cloth-bound recipe diary sliding smoothly across table */}
        <div
          style={{
            position: "absolute",
            top: 910,
            left: "50%",
            transform: `translate(-50%, 0) translateX(${slideX}px) rotate(${slideRot}deg)`,
            zIndex: 9,
          }}
        >
          <div
            style={{
              width: 240,
              height: 300,
              borderRadius: "10px 20px 20px 10px",
              background:
                "linear-gradient(145deg, #991B1B 0%, #5B1622 65%, #3B0C15 100%)",
              boxShadow:
                "16px 26px 50px rgba(0,0,0,0.68), inset 10px 0 18px rgba(0,0,0,0.45), 0 0 60px rgba(251,191,36,0.28)",
              border: "2px solid rgba(245,158,11,0.52)",
              padding: "28px 22px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 12,
                top: 0,
                bottom: 0,
                width: 4,
                background: "rgba(0,0,0,0.35)",
              }}
            />
            <div
              style={{
                marginTop: 24,
                padding: "16px 12px",
                borderRadius: 10,
                background: "linear-gradient(180deg, #FEF3C7 0%, #FDE68A 100%)",
                border: "1px solid rgba(180,83,9,0.35)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: SERIF_FONT,
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#78350F",
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                  marginBottom: 4,
                }}
              >
                25 Saal Ki
              </div>
              <div
                style={{
                  fontFamily: SERIF_FONT,
                  fontSize: 26,
                  fontWeight: 700,
                  color: "#451A03",
                  lineHeight: 1.15,
                }}
              >
                Recipes Diary
              </div>
            </div>
            <div
              style={{
                alignSelf: "center",
                width: 10,
                height: 44,
                background: "linear-gradient(180deg, #F59E0B, #B45309)",
                borderRadius: "0 0 6px 6px",
              }}
            />
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // SCENE 4: Emotional Saas holding open recipe diary with glistening tears & golden halo
  if (scene.id === "scene4") {
    const recipes = [
      "1. Subah 6 Baje — Adrak Elaichi Chai",
      "2. Sunday Special — Aloo Paratha",
      "3. Ghar wali — Dal Tadka & Jeera Rice",
      "4. Tyohar — Kesar Wali Kheer",
      "5. Sardi me — Besan ke Laddoo",
      "6. Unka Favourite — Masala Bhindi",
    ];
    const openScale = spring({
      frame,
      fps,
      config: { damping: 18, stiffness: 110 },
    });

    return (
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 30%, #7C4514 0%, #2C1608 56%, #120904 100%)",
          overflow: "hidden",
        }}
      >
        <BokehParticles color="rgba(253,224,71,0.92)" count={24} />

        {/* Central golden light halo */}
        <div
          style={{
            position: "absolute",
            top: 120,
            left: "50%",
            width: 820,
            height: 820,
            borderRadius: "50%",
            transform: "translateX(-50%)",
            background:
              "radial-gradient(circle, rgba(251,191,36,0.38) 0%, rgba(245,158,11,0.08) 52%, transparent 72%)",
            filter: "blur(32px)",
          }}
        />

        {/* Emotional Saas Character holding diary with glistening tears */}
        <div
          style={{
            position: "absolute",
            top: 205,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 4,
          }}
        >
          <SaasCharacter
            mood="softening"
            pose="holding_diary"
            showTears={true}
            scale={1.06}
          />
        </div>

        {/* Open glowing recipe diary in front of Saas */}
        <div
          style={{
            position: "absolute",
            top: 730,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(openScale, [0, 1], [0.84, 1])})`,
            width: 880,
            height: 550,
            borderRadius: 22,
            background:
              "linear-gradient(90deg, #FEF3C7 0%, #FDE68A 46%, #D9B36C 50%, #FDE68A 54%, #FEF3C7 100%)",
            boxShadow:
              "0 36px 90px rgba(0,0,0,0.68), 0 0 90px rgba(251,191,36,0.3)",
            border: "10px solid #5B1622",
            display: "flex",
            flexDirection: "column",
            padding: "36px 50px",
            boxSizing: "border-box",
            zIndex: 8,
          }}
        >
          <div
            style={{
              textAlign: "center",
              fontFamily: SERIF_FONT,
              fontSize: 32,
              fontWeight: 700,
              color: "#78350F",
              letterSpacing: 1,
              borderBottom: "2px solid rgba(120,53,15,0.28)",
              paddingBottom: 14,
              marginBottom: 20,
            }}
          >
            Maa Ji Ki 25 Saal Ki Pasandida Dishes ❤️
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {recipes.map((line, i) => {
              const appear = interpolate(
                frame,
                [18 + i * 24, 42 + i * 24],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              return (
                <div
                  key={line}
                  style={{
                    fontFamily: SERIF_FONT,
                    fontStyle: "italic",
                    fontSize: 33,
                    fontWeight: 600,
                    color: "#451A03",
                    opacity: appear,
                    transform: `translateX(${interpolate(appear, [0, 1], [-18, 0])}px)`,
                    borderBottom: "1px dashed rgba(146,64,14,0.28)",
                    paddingBottom: 8,
                  }}
                >
                  {line}
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // SCENE 5: Heartwarming hug between Saas & Bahu behind two steaming cups of masala chai
  const hugSway = Math.sin(t * 1.9) * 6;
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #451A03 0%, #92400E 36%, #2C1408 72%, #150A04 100%)",
        overflow: "hidden",
      }}
    >
      {/* Sunlit window morning glow */}
      <div
        style={{
          position: "absolute",
          top: -60,
          left: "50%",
          width: 980,
          height: 980,
          borderRadius: "50%",
          transform: "translateX(-50%)",
          background:
            "radial-gradient(circle, rgba(254,240,138,0.50) 0%, rgba(251,191,36,0.18) 45%, transparent 72%)",
          filter: "blur(36px)",
        }}
      />
      <BokehParticles color="rgba(254,240,138,0.9)" count={24} />

      {/* Glowing warm heart emblem rising softly above their hug */}
      <div
        style={{
          position: "absolute",
          top: 205,
          left: "50%",
          transform: `translateX(-50%) scale(${1 + 0.06 * Math.sin(t * 2.5)})`,
          fontSize: 96,
          filter: "drop-shadow(0 0 38px rgba(251,191,36,0.72))",
          zIndex: 8,
        }}
      >
        ❤️
      </div>

      {/* Bahu & Saas warmly hugging side by side — grounded behind kitchen counter */}
      <div
        style={{
          position: "absolute",
          top: 405,
          left: "50%",
          transform: `translateX(-50%) translateX(${hugSway * 0.35}px)`,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          zIndex: 5,
        }}
      >
        <div
          style={{
            marginRight: -54,
            transform: "rotate(5deg)",
            zIndex: 6,
          }}
        >
          <BahuCharacter mood="hug" pose="hug" scale={1.14} />
        </div>
        <div
          style={{
            marginLeft: -54,
            transform: "rotate(-5deg)",
            zIndex: 5,
          }}
        >
          <SaasCharacter mood="hug" pose="hug" scale={1.14} />
        </div>
      </div>

      {/* Sunlit kitchen counter */}
      <div
        style={{
          position: "absolute",
          left: -40,
          right: -40,
          top: 960,
          height: 360,
          background: "linear-gradient(180deg, #623D22 0%, #2D180A 55%, #160A04 100%)",
          borderTop: "3px solid rgba(253,224,71,0.5)",
          boxShadow: "0 -18px 60px rgba(0,0,0,0.48)",
          zIndex: 7,
        }}
      />

      {/* Two steaming masala chai cups on foreground counter with attached handles */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 905,
          transform: `translateX(-50%) scale(${interpolate(progress, [0, 1], [1.0, 0.94])})`,
          display: "flex",
          gap: 118,
          alignItems: "flex-end",
          zIndex: 9,
        }}
      >
        {[0, 1].map((cupIdx) => (
          <div
            key={cupIdx}
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <svg
              width="90"
              height="120"
              viewBox="0 0 120 180"
              style={{ marginBottom: -14, overflow: "visible" }}
            >
              {[0, 1, 2].map((s) => {
                const phase = t * 1.9 + s * 1.1 + cupIdx * 0.7;
                const sway = Math.sin(phase) * 14;
                const rise = (phase * 18) % 60;
                return (
                  <path
                    key={s}
                    d={`M ${35 + s * 25} ${165 - rise * 0.4} Q ${35 + s * 25 + sway} ${110 - rise * 0.5} ${35 + s * 25 - sway * 0.6} ${55 - rise * 0.3} T ${35 + s * 25 + sway * 0.4} ${12}`}
                    fill="none"
                    stroke="rgba(255,250,235,0.68)"
                    strokeWidth="7"
                    strokeLinecap="round"
                    opacity={0.35 + 0.32 * Math.sin(phase)}
                  />
                );
              })}
            </svg>
            <div style={{ position: "relative" }}>
              {/* Attached handle behind cup body */}
              <div
                style={{
                  position: "absolute",
                  right: cupIdx === 0 ? -24 : undefined,
                  left: cupIdx === 1 ? -24 : undefined,
                  top: 22,
                  width: 44,
                  height: 60,
                  borderRadius: 999,
                  border: "11px solid #FDE68A",
                  boxShadow: "0 8px 18px rgba(0,0,0,0.38)",
                  zIndex: 0,
                }}
              />
              <div
                style={{
                  position: "relative",
                  width: 140,
                  height: 120,
                  borderRadius: "12px 12px 54px 54px",
                  background:
                    "linear-gradient(135deg, #FFFBEB 0%, #FDE68A 55%, #D97706 100%)",
                  boxShadow: "0 20px 42px rgba(0,0,0,0.55)",
                  border: "3px solid rgba(255,255,255,0.72)",
                  overflow: "hidden",
                  zIndex: 1,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 24,
                    background:
                      "radial-gradient(ellipse at center, #C27B38 0%, #8A4A1C 100%)",
                  }}
                />
              </div>
            </div>
            <div
              style={{
                marginTop: -6,
                width: 200,
                height: 22,
                borderRadius: "50%",
                background: "linear-gradient(180deg, #FEF3C7 0%, #B45309 100%)",
                boxShadow: "0 12px 28px rgba(0,0,0,0.6)",
              }}
            />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const HighlightedCaption: React.FC<{
  text: string;
  highlight?: string;
  isWarm: boolean;
}> = ({ text, highlight, isWarm }) => {
  const h = (highlight || "").trim();
  if (!h) {
    return <>{text}</>;
  }
  const idx = text.toLowerCase().indexOf(h.toLowerCase());
  if (idx === -1) {
    return <>{text}</>;
  }
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + h.length);
  const after = text.slice(idx + h.length);

  return (
    <>
      {before}
      <span
        style={{
          color: isWarm ? "#FDE047" : "#FCD34D",
          textShadow: isWarm
            ? "0 0 28px rgba(251,191,36,0.55)"
            : "0 0 24px rgba(245,158,11,0.5)",
        }}
      >
        {match}
      </span>
      {after}
    </>
  );
};

const SceneVisual: React.FC<{
  scene: StoryScene;
  isFirst: boolean;
  isLast: boolean;
  durationFrames: number;
  fadeFrames: number;
}> = ({ scene, isFirst, isLast, durationFrames, fadeFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = interpolate(frame, [0, Math.max(1, durationFrames - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeIn = isFirst
    ? interpolate(frame, [0, 8], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : interpolate(frame, [0, fadeFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = isLast
    ? 1
    : interpolate(frame, [durationFrames - fadeFrames, durationFrames], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const opacity = Math.min(fadeIn, fadeOut);
  const isWarm = scene.mood === "emotional" || scene.mood === "warm";

  const captionSpring = spring({
    frame,
    fps,
    delay: isFirst ? 3 : 8,
    config: { damping: 16, stiffness: 190 },
  });
  const captionY = interpolate(captionSpring, [0, 1], [34, 0]);
  const captionScale = interpolate(captionSpring, [0, 1], [0.92, 1]);

  const ctaPulse =
    scene.id === "scene5"
      ? 1 + 0.025 * Math.sin(((frame / fps) * 2 * Math.PI) / 1.4)
      : 1;

  const glowOpacity = isWarm
    ? interpolate(progress, [0, 0.3, 1], [0.16, 0.30, 0.24])
    : 0.0;

  return (
    <AbsoluteFill style={{ opacity, overflow: "hidden", backgroundColor: "#0B0908" }}>
      <PureCodeScene scene={scene} durationFrames={durationFrames} />

      {isWarm && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 24%, rgba(251,191,36,0.36) 0%, rgba(245,158,11,0.10) 45%, transparent 72%)",
            opacity: glowOpacity,
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        />
      )}

      <AbsoluteFill
        style={{
          background: isWarm
            ? "radial-gradient(ellipse at center, transparent 54%, rgba(20,12,6,0.42) 100%)"
            : "radial-gradient(ellipse at center, transparent 46%, rgba(0,0,0,0.56) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Top scene label badge */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: SAFE_SIDE,
          right: SAFE_SIDE,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 20,
        }}
      >
        <div
          style={{
            padding: "8px 20px",
            borderRadius: 999,
            backgroundColor: "rgba(0,0,0,0.46)",
            backdropFilter: "blur(8px)",
            border: isWarm
              ? "1px solid rgba(253,224,71,0.5)"
              : "1px solid rgba(255,255,255,0.28)",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 2.2,
            color: isWarm ? "#FDE68A" : "#F8FAFC",
          }}
        >
          {scene.label}
        </div>
        <div
          style={{
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: "rgba(0,0,0,0.42)",
            backdropFilter: "blur(8px)",
            fontSize: 21,
            fontWeight: 600,
            letterSpacing: 1,
            color: "rgba(255,255,255,0.88)",
          }}
        >
          FAMILY STORY
        </div>
      </div>

      {/* Center-Safe Zone Bold On-Screen Caption */}
      <div
        style={{
          position: "absolute",
          left: SAFE_SIDE,
          right: SAFE_SIDE,
          bottom: 295,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 18,
          transform: `translateY(${captionY}px) scale(${captionScale * ctaPulse})`,
          opacity: captionSpring,
          zIndex: 22,
        }}
      >
        {scene.subCaption ? (
          <div
            style={{
              padding: "10px 26px",
              borderRadius: 999,
              backgroundColor: "rgba(15,10,8,0.72)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.18)",
              color: "#F8FAFC",
              fontSize: 32,
              fontWeight: 600,
              lineHeight: 1.3,
              maxWidth: 900,
              boxShadow: "0 10px 30px rgba(0,0,0,0.42)",
            }}
          >
            {scene.subCaption}
          </div>
        ) : null}

        <div
          style={{
            padding: scene.id === "scene5" ? "26px 38px" : "24px 36px",
            borderRadius: 28,
            background:
              scene.id === "scene5"
                ? "linear-gradient(135deg, rgba(180,83,9,0.92) 0%, rgba(124,45,18,0.95) 100%)"
                : "rgba(10, 8, 7, 0.78)",
            backdropFilter: "blur(14px)",
            border: isWarm
              ? "1.5px solid rgba(253,224,71,0.52)"
              : "1.5px solid rgba(255,255,255,0.22)",
            boxShadow: "0 18px 48px rgba(0,0,0,0.55)",
            maxWidth: 920,
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: scene.id === "scene1" ? 44 : scene.id === "scene5" ? 50 : 48,
              fontWeight: 800,
              lineHeight: 1.24,
              letterSpacing: -0.6,
              color: "#FFFFFF",
              textShadow: "0 4px 18px rgba(0,0,0,0.55)",
            }}
          >
            <HighlightedCaption
              text={scene.caption}
              highlight={scene.highlight}
              isWarm={isWarm}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const StoryReel: React.FC<StoryReelData> = ({
  voiceoverSrc,
  bgmSrc,
  sfx,
  scenes,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeFrames = Math.round(CROSSFADE_SEC * fps);

  let shakeX = 0;
  let shakeY = 0;
  for (const cue of sfx) {
    if (cue.id === "key_clink" || cue.id === "bass_thud") {
      const cueFrame = Math.round(cue.timeSec * fps);
      const dt = frame - cueFrame;
      if (dt >= 0 && dt < 12) {
        const amp = cue.id === "bass_thud" ? 9 : 6;
        const decay = Math.exp(-dt * 0.35);
        shakeX += Math.sin(dt * 3.1) * amp * decay;
        shakeY += Math.cos(dt * 2.7) * (amp * 0.6) * decay;
      }
    }
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B0908",
        fontFamily: FONT_FAMILY,
        transform: `translate(${shakeX}px, ${shakeY}px) scale(${shakeX !== 0 || shakeY !== 0 ? 1.015 : 1})`,
      }}
    >
      <Audio src={staticFile(voiceoverSrc)} volume={1.0} />
      <Audio src={staticFile(bgmSrc)} volume={0.34} />

      {sfx.map((cue) => (
        <Sequence
          key={cue.id}
          from={Math.max(0, Math.round(cue.timeSec * fps))}
          durationInFrames={Math.round(2.0 * fps)}
        >
          <Audio src={staticFile(cue.src)} volume={cue.volume} />
        </Sequence>
      ))}

      {scenes.map((scene, index) => {
        const isFirst = index === 0;
        const isLast = index === scenes.length - 1;
        const rawFrom = Math.round(scene.startSec * fps);
        const rawTo = Math.round(scene.endSec * fps);
        const from = isFirst ? 0 : Math.max(0, rawFrom - Math.floor(fadeFrames / 2));
        const to = isLast ? rawTo : rawTo + Math.floor(fadeFrames / 2);
        const durationFrames = Math.max(1, to - from);

        return (
          <Sequence key={scene.id} from={from} durationInFrames={durationFrames}>
            <SceneVisual
              scene={scene}
              isFirst={isFirst}
              isLast={isLast}
              durationFrames={durationFrames}
              fadeFrames={fadeFrames}
            />
          </Sequence>
        );
      })}

      <SubtleFilmGrain />
      <ProgressBar scenes={scenes} />
    </AbsoluteFill>
  );
};
