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

export type ReelTheme = {
  backgroundStart: string;
  backgroundEnd: string;
  accent: string;
  accentSecondary: string;
  textPrimary: string;
  textSecondary: string;
};

export type ReelScene = {
  startSec: number;
  endSec: number;
  label: string;
  mainText: string;
  highlightWord: string;
};

export type ReelData = {
  niche: string;
  title: string;
  fps: number;
  width: number;
  height: number;
  theme: ReelTheme;
  audioText: string;
  scenes: ReelScene[];
};

const FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, Helvetica, Arial, sans-serif';

// Instagram Reels mobile safe zones (px)
const SAFE_TOP = 180;
const SAFE_BOTTOM = 240;
const SAFE_SIDE = 80;

export function getReelDurationInFrames(data: ReelData): number {
  const fps = data.fps || 30;
  const lastEndSec =
    data.scenes.length > 0 ? data.scenes[data.scenes.length - 1].endSec : 30;
  return Math.max(1, Math.round(lastEndSec * fps));
}

const GradientBackground: React.FC<{ theme: ReelTheme }> = ({ theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const orb1X = Math.sin(t * 0.45) * 90;
  const orb1Y = Math.cos(t * 0.35) * 70;
  const orb2X = Math.cos(t * 0.4) * 100;
  const orb2Y = Math.sin(t * 0.5) * 80;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${theme.backgroundStart} 0%, ${theme.backgroundEnd} 100%)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -220 + orb1Y,
          left: -180 + orb1X,
          width: 760,
          height: 760,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.accent}35 0%, transparent 70%)`,
          filter: "blur(64px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -240 + orb2Y,
          right: -180 + orb2X,
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.accentSecondary}30 0%, transparent 70%)`,
          filter: "blur(72px)",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "48px 48px",
          opacity: 0.32,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 76%, rgba(0,0,0,0.6) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

const RetentionProgressBar: React.FC<{
  scenes: ReelScene[];
  theme: ReelTheme;
}> = ({ scenes, theme }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  const overallProgress = interpolate(
    frame,
    [0, Math.max(1, durationInFrames - 1)],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const totalSec = durationInFrames / fps;

  return (
    <div
      style={{
        position: "absolute",
        top: 56,
        left: SAFE_SIDE,
        right: SAFE_SIDE,
        zIndex: 30,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 8,
          borderRadius: 999,
          backgroundColor: "rgba(255,255,255,0.18)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${overallProgress}%`,
            height: "100%",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${theme.accent}, ${theme.accentSecondary})`,
            boxShadow: `0 0 20px ${theme.accent}88`,
          }}
        />
        {scenes.slice(0, -1).map((scene, idx) => {
          const pct = totalSec > 0 ? (scene.endSec / totalSec) * 100 : 0;
          return (
            <div
              key={`${scene.label}-${idx}`}
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: `${pct}%`,
                width: 4,
                backgroundColor: theme.backgroundStart,
                opacity: 0.9,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

const HighlightedText: React.FC<{
  text: string;
  highlightWord: string;
  theme: ReelTheme;
  highlightScale: number;
}> = ({ text, highlightWord, theme, highlightScale }) => {
  const trimmedHighlight = highlightWord.trim();
  if (!trimmedHighlight) {
    return <>{text}</>;
  }

  const lowerText = text.toLowerCase();
  const lowerHighlight = trimmedHighlight.toLowerCase();
  const matchIndex = lowerText.indexOf(lowerHighlight);

  if (matchIndex === -1) {
    return <>{text}</>;
  }

  const before = text.slice(0, matchIndex);
  const match = text.slice(matchIndex, matchIndex + trimmedHighlight.length);
  const after = text.slice(matchIndex + trimmedHighlight.length);

  return (
    <>
      {before}
      <span
        style={{
          display: "inline-block",
          padding: "4px 18px 8px",
          margin: "0 4px",
          borderRadius: 20,
          background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentSecondary})`,
          color: "#FFFFFF",
          boxShadow: `0 12px 36px ${theme.accent}4D`,
          transform: `scale(${highlightScale})`,
          transformOrigin: "center bottom",
        }}
      >
        {match}
      </span>
      {after}
    </>
  );
};

const WaveformBar: React.FC<{ theme: ReelTheme }> = ({ theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const barCount = 22;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        height: 48,
      }}
    >
      {Array.from({ length: barCount }).map((_, i) => {
        const wave =
          (Math.sin(t * 7.2 + i * 0.55) + Math.cos(t * 4.4 - i * 0.4) + 2) / 4;
        const height = 10 + wave * 36;
        return (
          <div
            key={i}
            style={{
              width: 7,
              height,
              borderRadius: 999,
              backgroundColor: i % 2 === 0 ? theme.accent : theme.accentSecondary,
              opacity: 0.45 + wave * 0.55,
            }}
          />
        );
      })}
    </div>
  );
};

const SceneCard: React.FC<{
  scene: ReelScene;
  index: number;
  totalScenes: number;
  theme: ReelTheme;
  durationInFrames: number;
}> = ({ scene, index, totalScenes, theme, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const labelSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  const textSpring = spring({
    frame,
    fps,
    delay: 6,
    config: { damping: 200 },
  });

  const highlightSpring = spring({
    frame,
    fps,
    delay: 12,
    config: { damping: 12, stiffness: 170 },
  });

  const fadeOutFrames = Math.min(10, Math.floor(durationInFrames / 4));
  const exitOpacity =
    fadeOutFrames > 0
      ? interpolate(
          frame,
          [durationInFrames - fadeOutFrames, durationInFrames],
          [1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        )
      : 1;

  const paddedIndex = String(index + 1).padStart(2, "0");
  const paddedTotal = String(totalScenes).padStart(2, "0");

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        width: "100%",
        gap: 44,
        opacity: exitOpacity,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          transform: `translateY(${interpolate(labelSpring, [0, 1], [24, 0])}px) scale(${interpolate(labelSpring, [0, 1], [0.9, 1])})`,
          opacity: labelSpring,
        }}
      >
        <div
          style={{
            padding: "14px 30px",
            borderRadius: 999,
            backgroundColor: `${theme.accent}22`,
            border: `1.5px solid ${theme.accent}80`,
            color: theme.accent,
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: 3,
          }}
        >
          {scene.label}
        </div>
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: theme.textSecondary,
            letterSpacing: 1.5,
          }}
        >
          {paddedIndex} / {paddedTotal}
        </div>
      </div>

      <h1
        style={{
          margin: 0,
          fontSize: 82,
          fontWeight: 800,
          lineHeight: 1.18,
          letterSpacing: -1.8,
          color: theme.textPrimary,
          maxWidth: 920,
          transform: `translateY(${interpolate(textSpring, [0, 1], [44, 0])}px)`,
          opacity: textSpring,
        }}
      >
        <HighlightedText
          text={scene.mainText}
          highlightWord={scene.highlightWord}
          theme={theme}
          highlightScale={interpolate(highlightSpring, [0, 1], [0.88, 1])}
        />
      </h1>

      <div
        style={{
          width: interpolate(textSpring, [0, 1], [0, 220]),
          height: 7,
          borderRadius: 999,
          background: `linear-gradient(90deg, ${theme.accent}, ${theme.accentSecondary})`,
        }}
      />
    </div>
  );
};

export const ReelComposition: React.FC<ReelData> = ({
  niche,
  title,
  theme,
  scenes,
}) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_FAMILY,
        color: theme.textPrimary,
      }}
    >
      <GradientBackground theme={theme} />

      <Audio src={staticFile("voiceover.wav")} />

      <RetentionProgressBar scenes={scenes} theme={theme} />

      {/* Mobile safe zone container: top >= 180px, bottom >= 240px, sides >= 80px */}
      <AbsoluteFill
        style={{
          paddingTop: SAFE_TOP,
          paddingBottom: SAFE_BOTTOM,
          paddingLeft: SAFE_SIDE,
          paddingRight: SAFE_SIDE,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Top header inside safe zone */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 24px",
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.16)",
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 1.5,
              color: theme.textPrimary,
              textTransform: "uppercase",
            }}
          >
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: theme.accent,
                boxShadow: `0 0 14px ${theme.accent}`,
              }}
            />
            {niche}
          </div>
          <p
            style={{
              margin: 0,
              fontSize: 30,
              fontWeight: 600,
              color: theme.textSecondary,
              maxWidth: 880,
              lineHeight: 1.3,
            }}
          >
            {title}
          </p>
        </div>

        {/* Spacer preserving centered area for sequenced scenes */}
        <div style={{ flex: 1 }} />

        {/* Bottom subtle waveform inside safe zone */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
          }}
        >
          <WaveformBar theme={theme} />
        </div>
      </AbsoluteFill>

      {/* Sequenced scenes centered inside the safe zone */}
      {scenes.map((scene, index) => {
        const from = Math.round(scene.startSec * fps);
        const durationInFrames = Math.max(
          1,
          Math.round((scene.endSec - scene.startSec) * fps)
        );

        return (
          <Sequence
            key={`${scene.label}-${index}`}
            from={from}
            durationInFrames={durationInFrames}
          >
            <AbsoluteFill
              style={{
                paddingTop: SAFE_TOP + 120,
                paddingBottom: SAFE_BOTTOM + 90,
                paddingLeft: SAFE_SIDE,
                paddingRight: SAFE_SIDE,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <SceneCard
                scene={scene}
                index={index}
                totalScenes={scenes.length}
                theme={theme}
                durationInFrames={durationInFrames}
              />
            </AbsoluteFill>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
