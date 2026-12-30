import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type LyricTheme = {
  backgroundStart: string;
  backgroundEnd: string;
  accent: string;
  accentSecondary: string;
  textPrimary: string;
  textMuted: string;
};

export type LyricLine = {
  startSec: number;
  endSec: number;
  text: string;
};

export type LyricData = {
  title: string;
  artist: string;
  fps: number;
  width: number;
  height: number;
  audioFile: string;
  theme: LyricTheme;
  lines: LyricLine[];
};

const FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, Helvetica, Arial, sans-serif';

const SAFE_TOP = 180;
const SAFE_BOTTOM = 240;
const SAFE_SIDE = 80;

export function getLyricDurationInFrames(data: LyricData): number {
  const fps = data.fps || 30;
  const lastEndSec =
    data.lines.length > 0 ? data.lines[data.lines.length - 1].endSec : 20;
  return Math.max(1, Math.round(lastEndSec * fps));
}

const AmbientLyricBackdrop: React.FC<{ theme: LyricTheme }> = ({ theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const orb1X = Math.sin(t * 0.35) * 110;
  const orb1Y = Math.cos(t * 0.28) * 90;
  const orb2X = Math.cos(t * 0.3) * 120;
  const orb2Y = Math.sin(t * 0.4) * 100;
  const ringScale = 1 + Math.sin(t * 1.1) * 0.04;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 42%, ${theme.backgroundEnd} 0%, ${theme.backgroundStart} 72%)`,
        overflow: "hidden",
      }}
    >
      {/* Drifting soft glow orbs */}
      <div
        style={{
          position: "absolute",
          top: 120 + orb1Y,
          left: -200 + orb1X,
          width: 780,
          height: 780,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.accent}38 0%, transparent 68%)`,
          filter: "blur(80px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 80 + orb2Y,
          right: -200 + orb2X,
          width: 820,
          height: 820,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.accentSecondary}2E 0%, transparent 70%)`,
          filter: "blur(88px)",
        }}
      />

      {/* Subtle pulsing aura ring */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 760,
          height: 760,
          borderRadius: "50%",
          border: `1.5px solid ${theme.accent}24`,
          transform: `translate(-50%, -50%) scale(${ringScale})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 960,
          height: 960,
          borderRadius: "50%",
          border: `1px solid ${theme.accentSecondary}1A`,
          transform: `translate(-50%, -50%) scale(${1 + Math.cos(t * 0.9) * 0.03})`,
        }}
      />

      {/* Fine stardust dot texture */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.12) 1.2px, transparent 1.2px)",
          backgroundSize: "58px 58px",
          opacity: 0.25,
          transform: `translateY(${(t * 8) % 58}px)`,
        }}
      />

      {/* Cinematic vignette */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.0) 24%, rgba(0,0,0,0.0) 74%, rgba(0,0,0,0.68) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

const ActiveLyricLine: React.FC<{
  line: LyricLine;
  currentSec: number;
  lineStartFrame: number;
  theme: LyricTheme;
}> = ({ line, currentSec, lineStartFrame, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - lineStartFrame);
  const entrance = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 160 },
  });

  const words = line.text.trim().split(/\s+/).filter(Boolean);
  const duration = Math.max(0.1, line.endSec - line.startSec);
  const progress = Math.min(1, Math.max(0, (currentSec - line.startSec) / duration));
  const activeWordFloat = progress * words.length;

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        columnGap: 20,
        rowGap: 14,
        textAlign: "center",
        maxWidth: 920,
        transform: `translateY(${interpolate(entrance, [0, 1], [34, 0])}px) scale(${interpolate(entrance, [0, 1], [0.94, 1])})`,
        opacity: interpolate(entrance, [0, 1], [0.25, 1]),
      }}
    >
      {words.map((word, idx) => {
        const isPast = idx < Math.floor(activeWordFloat);
        const isCurrent = idx === Math.floor(activeWordFloat);
        const wordFill = Math.min(1, Math.max(0, activeWordFloat - idx));

        const scale = isCurrent
          ? interpolate(wordFill, [0, 0.25, 1], [1.0, 1.09, 1.02])
          : 1;

        const color = isCurrent
          ? theme.accentSecondary
          : isPast
            ? theme.textPrimary
            : theme.textMuted;

        const textShadow = isCurrent
          ? `0 0 36px ${theme.accentSecondary}88, 0 8px 24px rgba(0,0,0,0.45)`
          : isPast
            ? `0 0 18px ${theme.accent}40`
            : "none";

        return (
          <span
            key={`${idx}-${word}`}
            style={{
              display: "inline-block",
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.24,
              letterSpacing: -1.4,
              color,
              textShadow,
              transform: `scale(${scale})`,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

const MusicBars: React.FC<{ theme: LyricTheme }> = ({ theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const barCount = 26;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 9,
        height: 44,
      }}
    >
      {Array.from({ length: barCount }).map((_, i) => {
        const centerDist = Math.abs(i - (barCount - 1) / 2) / (barCount / 2);
        const envelope = 1 - centerDist * 0.55;
        const wave =
          (Math.sin(t * 6.5 + i * 0.6) + Math.cos(t * 4.2 - i * 0.45) + 2) / 4;
        const height = 8 + wave * 34 * envelope;

        return (
          <div
            key={i}
            style={{
              width: 6,
              height,
              borderRadius: 999,
              background: `linear-gradient(180deg, ${theme.accentSecondary}, ${theme.accent})`,
              opacity: 0.4 + wave * 0.6,
            }}
          />
        );
      })}
    </div>
  );
};

export const LyricVideo: React.FC<LyricData> = ({
  title,
  artist,
  audioFile,
  theme,
  lines,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const currentSec = frame / fps;

  const activeIndex = lines.findIndex(
    (line) => currentSec >= line.startSec && currentSec < line.endSec
  );
  const resolvedIndex =
    activeIndex !== -1
      ? activeIndex
      : currentSec >= (lines[lines.length - 1]?.endSec ?? 0)
        ? lines.length - 1
        : 0;

  const prevLine = resolvedIndex > 0 ? lines[resolvedIndex - 1] : null;
  const currentLine = lines[resolvedIndex] ?? null;
  const nextLine = resolvedIndex < lines.length - 1 ? lines[resolvedIndex + 1] : null;

  const overallProgress = interpolate(
    frame,
    [0, Math.max(1, durationInFrames - 1)],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const hasAudio = Boolean(audioFile && audioFile.trim());

  const formatTime = (sec: number) => {
    const clamped = Math.max(0, Math.floor(sec));
    const m = Math.floor(clamped / 60);
    const s = clamped % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  const totalSec = durationInFrames / fps;

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_FAMILY,
        color: theme.textPrimary,
      }}
    >
      <AmbientLyricBackdrop theme={theme} />

      {hasAudio ? <Audio src={staticFile(audioFile.trim())} /> : null}

      {/* Top thin song progress bar */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: SAFE_SIDE,
          right: SAFE_SIDE,
          height: 6,
          borderRadius: 999,
          backgroundColor: "rgba(255,255,255,0.16)",
          overflow: "hidden",
          zIndex: 20,
        }}
      >
        <div
          style={{
            width: `${overallProgress}%`,
            height: "100%",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${theme.accent}, ${theme.accentSecondary})`,
          }}
        />
      </div>

      {/* Safe-zone main layout */}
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
        {/* Top song metadata pill */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 26px",
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.16)",
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 2,
              color: theme.accent,
              textTransform: "uppercase",
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: theme.accent,
                boxShadow: `0 0 12px ${theme.accent}`,
              }}
            />
            {title}
          </div>
          <span
            style={{
              fontSize: 28,
              fontWeight: 500,
              color: theme.textMuted,
              letterSpacing: 0.4,
            }}
          >
            {artist}
          </span>
        </div>

        {/* Center 3-line kinetic lyric stage */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 54,
            textAlign: "center",
          }}
        >
          <div
            style={{
              minHeight: 72,
              fontSize: 40,
              fontWeight: 600,
              lineHeight: 1.35,
              color: "rgba(255,255,255,0.22)",
              maxWidth: 820,
              filter: "blur(1px)",
            }}
          >
            {prevLine ? prevLine.text : ""}
          </div>

          <div style={{ minHeight: 240, display: "flex", alignItems: "center" }}>
            {currentLine ? (
              <ActiveLyricLine
                key={resolvedIndex}
                line={currentLine}
                currentSec={currentSec}
                lineStartFrame={Math.round(currentLine.startSec * fps)}
                theme={theme}
              />
            ) : null}
          </div>

          <div
            style={{
              minHeight: 72,
              fontSize: 40,
              fontWeight: 600,
              lineHeight: 1.35,
              color: "rgba(255,255,255,0.26)",
              maxWidth: 820,
              filter: "blur(0.6px)",
            }}
          >
            {nextLine ? nextLine.text : ""}
          </div>
        </div>

        {/* Bottom equalizer & timestamp inside safe zone */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
          }}
        >
          <MusicBars theme={theme} />
          <div
            style={{
              width: "100%",
              maxWidth: 760,
              display: "flex",
              justifyContent: "space-between",
              fontSize: 24,
              fontWeight: 600,
              color: "rgba(255,255,255,0.45)",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            <span>{formatTime(currentSec)}</span>
            <span>{formatTime(totalSec)}</span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
