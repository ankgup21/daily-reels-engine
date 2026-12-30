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

export type RobloxTheme = {
  skyTop: string;
  skyMid: string;
  skyHorizon: string;
  baseplate: string;
  baseplateDark: string;
  accent: string;
  accentSecondary: string;
  accentPink: string;
  ink: string;
};

export type RobloxLyricLine = {
  startSec: number;
  endSec: number;
  text: string;
};

export type RobloxLyricData = {
  title: string;
  artist: string;
  badge: string;
  fps: number;
  width: number;
  height: number;
  audioFile: string;
  bpm: number;
  theme: RobloxTheme;
  lines: RobloxLyricLine[];
};

const FONT_FAMILY =
  '"Arial Rounded MT Bold", "Nunito", "Rubik", "Segoe UI Black", Impact, -apple-system, BlinkMacSystemFont, sans-serif';

const SAFE_TOP = 180;
const SAFE_BOTTOM = 240;
const SAFE_SIDE = 80;

export function getRobloxLyricDurationInFrames(data: RobloxLyricData): number {
  const fps = data.fps || 30;
  const lastEndSec =
    data.lines.length > 0 ? data.lines[data.lines.length - 1].endSec : 18;
  return Math.max(1, Math.round(lastEndSec * fps));
}

const VoxelCloud: React.FC<{
  top: number;
  x: number;
  scale?: number;
  ink: string;
}> = ({ top, x, scale = 1, ink }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: x,
      transform: `scale(${scale})`,
      transformOrigin: "top left",
      opacity: 0.92,
    }}
  >
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 34,
        width: 96,
        height: 44,
        backgroundColor: "#FFFFFF",
        border: `4px solid ${ink}`,
        borderBottom: "none",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: 32,
        left: 0,
        width: 176,
        height: 46,
        backgroundColor: "#F8FAFC",
        border: `4px solid ${ink}`,
        boxShadow: `0 8px 0 rgba(11,16,32,0.18)`,
      }}
    />
  </div>
);

const VoxelCube: React.FC<{
  size: number;
  top: number;
  left: number;
  color: string;
  shade: string;
  highlight: string;
  ink: string;
  rotation: number;
}> = ({ size, top, left, color, shade, highlight, ink, rotation }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    style={{
      position: "absolute",
      top,
      left,
      transform: `rotate(${rotation}deg)`,
      overflow: "visible",
    }}
  >
    {/* Top face */}
    <polygon
      points="50,8 90,28 50,48 10,28"
      fill={highlight}
      stroke={ink}
      strokeWidth="5"
      strokeLinejoin="round"
    />
    {/* Left face */}
    <polygon
      points="10,28 50,48 50,92 10,72"
      fill={color}
      stroke={ink}
      strokeWidth="5"
      strokeLinejoin="round"
    />
    {/* Right face */}
    <polygon
      points="50,48 90,28 90,72 50,92"
      fill={shade}
      stroke={ink}
      strokeWidth="5"
      strokeLinejoin="round"
    />
    {/* Top Roblox-style stud */}
    <ellipse
      cx="50"
      cy="28"
      rx="16"
      ry="8"
      fill={color}
      stroke={ink}
      strokeWidth="4"
    />
    <ellipse cx="50" cy="24" rx="16" ry="8" fill={highlight} stroke={ink} strokeWidth="4" />
  </svg>
);

const BlockyWorldBackground: React.FC<{
  theme: RobloxTheme;
  bpm: number;
}> = ({ theme, bpm }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const beatsPerSec = (bpm || 120) / 60;
  const beatPulse = Math.pow(Math.abs(Math.sin(t * Math.PI * beatsPerSec)), 4);

  const cloud1X = ((t * 36 + 120) % 1380) - 220;
  const cloud2X = ((t * 24 + 680) % 1420) - 240;
  const cloud3X = ((t * 44 + 420) % 1400) - 220;

  const gridScroll = (t * 150) % 90;
  const tileOffset = (t * 210) % 900;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${theme.skyTop} 0%, ${theme.skyMid} 50%, ${theme.skyHorizon} 71%, ${theme.baseplateDark} 71%, ${theme.baseplate} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Crisp rotating blocky sun in open right sky */}
      <div
        style={{
          position: "absolute",
          top: 410,
          right: 68,
          width: 118 + beatPulse * 12,
          height: 118 + beatPulse * 12,
          backgroundColor: "#FEF08A",
          border: `5px solid ${theme.ink}`,
          boxShadow: `0 0 70px rgba(254, 240, 138, 0.85), 8px 8px 0 rgba(11,16,32,0.2)`,
          transform: `rotate(${t * 10}deg)`,
        }}
      />

      {/* Blocky drifting clouds in clear sky bands */}
      <VoxelCloud top={435} x={cloud1X} scale={0.95} ink={theme.ink} />
      <VoxelCloud top={560} x={cloud2X} scale={0.78} ink={theme.ink} />
      <VoxelCloud top={1185} x={cloud3X} scale={0.85} ink={theme.ink} />

      {/* Crisp gapless isometric voxel cubes in outer safe zones */}
      <VoxelCube
        size={104}
        top={565 + Math.sin(t * 2.1) * 20}
        left={48}
        color={theme.accent}
        shade="#CA8A04"
        highlight="#FEF08A"
        ink={theme.ink}
        rotation={-10 + Math.sin(t * 1.4) * 8}
      />
      <VoxelCube
        size={112}
        top={550 + Math.cos(t * 1.8) * 22}
        left={912}
        color={theme.accentPink}
        shade="#E11D48"
        highlight="#FDA4AF"
        ink={theme.ink}
        rotation={12 + Math.cos(t * 1.2) * 8}
      />
      <VoxelCube
        size={96}
        top={1145 + Math.sin(t * 2.4 + 1) * 18}
        left={58}
        color={theme.accentSecondary}
        shade="#0891B2"
        highlight="#A5F3FC"
        ink={theme.ink}
        rotation={8 + Math.sin(t * 1.6) * 10}
      />
      <VoxelCube
        size={102}
        top={1155 + Math.cos(t * 2.0 + 0.5) * 20}
        left={920}
        color="#A855F7"
        shade="#7E22CE"
        highlight="#D8B4FE"
        ink={theme.ink}
        rotation={-12 + Math.cos(t * 1.5) * 8}
      />

      {/* Horizon dark pixel stripe */}
      <div
        style={{
          position: "absolute",
          top: "71%",
          left: 0,
          right: 0,
          height: 10,
          backgroundColor: theme.ink,
          zIndex: 2,
        }}
      />

      {/* 3D Perspective scrolling Roblox-style studded baseplate */}
      <div
        style={{
          position: "absolute",
          top: "71%",
          left: 0,
          right: 0,
          height: 560,
          perspective: "460px",
          perspectiveOrigin: "50% 0%",
          overflow: "hidden",
          zIndex: 1,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: -420,
            right: -420,
            height: 1400,
            transformOrigin: "50% 0%",
            transform: "rotateX(58deg)",
            backgroundColor: theme.baseplate,
            backgroundImage: `
              radial-gradient(circle at 50% 50%, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.34) 17%, rgba(11,16,32,0.28) 19%, rgba(11,16,32,0.28) 23%, transparent 25%),
              linear-gradient(to right, rgba(11,16,32,0.24) 4px, transparent 4px),
              linear-gradient(to bottom, rgba(11,16,32,0.24) 4px, transparent 4px)
            `,
            backgroundSize: "90px 90px",
            backgroundPosition: `0px ${gridScroll}px`,
          }}
        >
          {/* Neon obby runway strips */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              top: 0,
              height: 1400,
              width: 390,
              background:
                "linear-gradient(180deg, rgba(15,23,42,0.58), rgba(15,23,42,0.82))",
              borderLeft: `10px solid ${theme.accent}`,
              borderRight: `10px solid ${theme.accent}`,
            }}
          >
            {[0, 1, 2, 3, 4].map((i) => {
              const colors = [
                theme.accent,
                theme.accentSecondary,
                theme.accentPink,
                "#4ADE80",
                "#A855F7",
              ];
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: 38,
                    right: 38,
                    top: (i * 225 + tileOffset) % 1125 - 90,
                    height: 68,
                    backgroundColor: colors[i % colors.length],
                    border: `6px solid ${theme.ink}`,
                    boxShadow: `0 0 28px ${colors[i % colors.length]}AA`,
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Soft vignette */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(11,16,32,0.34) 0%, rgba(11,16,32,0) 20%, rgba(11,16,32,0) 80%, rgba(11,16,32,0.38) 100%)",
          zIndex: 2,
        }}
      />
    </AbsoluteFill>
  );
};

const BlockyAvatar: React.FC<{ theme: RobloxTheme; bpm: number }> = ({
  theme,
  bpm,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const beatsPerSec = (bpm || 120) / 60;
  const bounce = Math.abs(Math.sin(t * Math.PI * beatsPerSec)) * 22;
  const armSwing = Math.sin(t * Math.PI * beatsPerSec) * 28;
  const headTilt = Math.sin(t * Math.PI * beatsPerSec * 0.5) * 6;

  return (
    <div
      style={{
        position: "relative",
        width: 170,
        height: 205,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `translateY(${-bounce}px)`,
      }}
    >
      {/* Head (classic yellow voxel head) */}
      <div
        style={{
          position: "relative",
          width: 78,
          height: 70,
          borderRadius: 16,
          backgroundColor: "#FACC15",
          border: `5px solid ${theme.ink}`,
          boxShadow: "inset -8px -8px 0 #EAB308, 0 6px 0 rgba(11,16,32,0.28)",
          transform: `rotate(${headTilt}deg)`,
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
        }}
      >
        <div style={{ display: "flex", gap: 18 }}>
          <div
            style={{
              width: 10,
              height: 12,
              borderRadius: 999,
              backgroundColor: theme.ink,
            }}
          />
          <div
            style={{
              width: 10,
              height: 12,
              borderRadius: 999,
              backgroundColor: theme.ink,
            }}
          />
        </div>
        <div
          style={{
            width: 30,
            height: 12,
            borderBottom: `5px solid ${theme.ink}`,
            borderRadius: "0 0 18px 18px",
          }}
        />
      </div>

      {/* Torso + Arms */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "flex-start",
          marginTop: -2,
          zIndex: 2,
        }}
      >
        {/* Left arm */}
        <div
          style={{
            width: 34,
            height: 72,
            borderRadius: 8,
            backgroundColor: "#FACC15",
            border: `5px solid ${theme.ink}`,
            transformOrigin: "top center",
            transform: `rotate(${16 + armSwing}deg)`,
            marginRight: -4,
          }}
        />
        {/* Blue torso */}
        <div
          style={{
            width: 82,
            height: 76,
            borderRadius: 8,
            backgroundColor: "#2563EB",
            border: `5px solid ${theme.ink}`,
            boxShadow: "inset -8px -8px 0 #1D4ED8",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/* Neon star emblem */}
          <div
            style={{
              width: 24,
              height: 24,
              backgroundColor: theme.accentSecondary,
              border: `3px solid ${theme.ink}`,
              transform: "rotate(45deg)",
            }}
          />
        </div>
        {/* Right arm */}
        <div
          style={{
            width: 34,
            height: 72,
            borderRadius: 8,
            backgroundColor: "#FACC15",
            border: `5px solid ${theme.ink}`,
            transformOrigin: "top center",
            transform: `rotate(${-16 - armSwing}deg)`,
            marginLeft: -4,
          }}
        />
      </div>

      {/* Green legs */}
      <div
        style={{
          display: "flex",
          gap: 2,
          marginTop: -3,
          zIndex: 1,
        }}
      >
        <div
          style={{
            width: 38,
            height: 58,
            borderRadius: 6,
            backgroundColor: "#22C55E",
            border: `5px solid ${theme.ink}`,
            boxShadow: "inset -6px -6px 0 #16A34A",
            transform: `translateY(${Math.sin(t * Math.PI * beatsPerSec) > 0 ? -4 : 0}px)`,
          }}
        />
        <div
          style={{
            width: 38,
            height: 58,
            borderRadius: 6,
            backgroundColor: "#22C55E",
            border: `5px solid ${theme.ink}`,
            boxShadow: "inset -6px -6px 0 #16A34A",
            transform: `translateY(${Math.sin(t * Math.PI * beatsPerSec) <= 0 ? -4 : 0}px)`,
          }}
        />
      </div>
    </div>
  );
};

const ActiveRobloxLine: React.FC<{
  line: RobloxLyricLine;
  lineIndex: number;
  currentSec: number;
  lineStartFrame: number;
  theme: RobloxTheme;
}> = ({ line, lineIndex, currentSec, lineStartFrame, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - lineStartFrame);
  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const words = line.text.trim().split(/\s+/).filter(Boolean);
  const duration = Math.max(0.1, line.endSec - line.startSec);
  const progress = Math.min(1, Math.max(0, (currentSec - line.startSec) / duration));
  const activeFloat = progress * words.length;
  const activeWordIdx = Math.min(words.length - 1, Math.floor(activeFloat));

  const pillPalette = [theme.accent, theme.accentSecondary, theme.accentPink, "#4ADE80"];
  const activeBg = pillPalette[lineIndex % pillPalette.length];

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        columnGap: 18,
        rowGap: 18,
        maxWidth: 920,
        padding: "36px 32px",
        borderRadius: 30,
        backgroundColor: "rgba(11, 16, 32, 0.88)",
        border: `6px solid ${theme.ink}`,
        boxShadow: `0 14px 0 ${theme.ink}, 0 0 0 4px rgba(255,255,255,0.2) inset`,
        transform: `scale(${interpolate(pop, [0, 1], [0.84, 1])}) translateY(${interpolate(pop, [0, 1], [28, 0])}px)`,
      }}
    >
      {words.map((word, idx) => {
        const isCurrent = idx === activeWordIdx;
        const isPast = idx < activeWordIdx;
        const wordFrac = Math.min(1, Math.max(0, activeFloat - idx));
        const scale = isCurrent ? interpolate(wordFrac, [0, 0.25, 1], [0.96, 1.15, 1.06]) : 1;
        const tilt = isCurrent ? (idx % 2 === 0 ? -3 : 3) : 0;

        if (isCurrent) {
          return (
            <span
              key={`${idx}-${word}`}
              style={{
                display: "inline-block",
                padding: "8px 22px 10px",
                borderRadius: 18,
                backgroundColor: activeBg,
                border: `5px solid ${theme.ink}`,
                boxShadow: `0 8px 0 ${theme.ink}`,
                fontSize: 70,
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: 0.5,
                color: theme.ink,
                transform: `scale(${scale}) rotate(${tilt}deg)`,
              }}
            >
              {word}
            </span>
          );
        }

        return (
          <span
            key={`${idx}-${word}`}
            style={{
              display: "inline-block",
              fontSize: 68,
              fontWeight: 900,
              lineHeight: 1.15,
              letterSpacing: 0.5,
              color: isPast ? "#FFFFFF" : "rgba(255,255,255,0.68)",
              WebkitTextStroke: `8px ${theme.ink}`,
              paintOrder: "stroke fill",
              textShadow: `0 6px 0 ${theme.ink}`,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

export const RobloxLyricVideo: React.FC<RobloxLyricData> = ({
  title,
  artist,
  badge,
  audioFile,
  bpm,
  theme,
  lines,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const currentSec = frame / fps;

  const activeIdx = lines.findIndex(
    (line) => currentSec >= line.startSec && currentSec < line.endSec
  );
  const resolvedIdx =
    activeIdx !== -1
      ? activeIdx
      : currentSec >= (lines[lines.length - 1]?.endSec ?? 0)
        ? lines.length - 1
        : 0;

  const prevLine = resolvedIdx > 0 ? lines[resolvedIdx - 1] : null;
  const currentLine = lines[resolvedIdx] ?? null;
  const nextLine = resolvedIdx < lines.length - 1 ? lines[resolvedIdx + 1] : null;

  const overallProgress = interpolate(
    frame,
    [0, Math.max(1, durationInFrames - 1)],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const hasAudio = Boolean(audioFile && audioFile.trim());

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_FAMILY,
        color: "#FFFFFF",
      }}
    >
      <BlockyWorldBackground theme={theme} bpm={bpm} />

      {hasAudio ? <Audio src={staticFile(audioFile.trim())} /> : null}

      {/* Safe zone layout */}
      <AbsoluteFill
        style={{
          zIndex: 10,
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
        {/* Roblox-style top HUD card */}
        <div
          style={{
            width: "100%",
            padding: "22px 26px",
            borderRadius: 24,
            backgroundColor: "rgba(15, 23, 42, 0.96)",
            border: `5px solid ${theme.ink}`,
            boxShadow: `0 10px 0 ${theme.ink}`,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              {/* Blocky tilted music emblem */}
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 12,
                  backgroundColor: theme.accentPink,
                  border: `4px solid ${theme.ink}`,
                  boxShadow: `0 5px 0 ${theme.ink}`,
                  transform: "rotate(-8deg)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 30,
                  fontWeight: 900,
                }}
              >
                ♪
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontSize: 36,
                    fontWeight: 900,
                    letterSpacing: 1,
                    lineHeight: 1.1,
                    color: "#FFFFFF",
                  }}
                >
                  {title}
                </span>
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    color: "#CBD5E1",
                    marginTop: 2,
                  }}
                >
                  {artist}
                </span>
              </div>
            </div>

            <div
              style={{
                padding: "10px 18px",
                borderRadius: 14,
                backgroundColor: theme.accent,
                border: `4px solid ${theme.ink}`,
                boxShadow: `0 4px 0 ${theme.ink}`,
                fontSize: 20,
                fontWeight: 900,
                color: theme.ink,
                letterSpacing: 1,
              }}
            >
              {badge}
            </div>
          </div>

          {/* Glossy green XP / song progress bar */}
          <div
            style={{
              width: "100%",
              height: 22,
              borderRadius: 999,
              backgroundColor: "#1E293B",
              border: `4px solid ${theme.ink}`,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${overallProgress}%`,
                height: "100%",
                background: "linear-gradient(180deg, #4ADE80 0%, #22C55E 65%, #16A34A 100%)",
              }}
            />
          </div>
        </div>

        {/* Center Lyric Obby Stage */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
            textAlign: "center",
          }}
        >
          {/* Previous line hint */}
          <div
            style={{
              minHeight: 44,
              fontSize: 32,
              fontWeight: 900,
              color: "rgba(255,255,255,0.92)",
              WebkitTextStroke: `6px ${theme.ink}`,
              paintOrder: "stroke fill",
              textShadow: `0 4px 0 ${theme.ink}`,
              opacity: prevLine ? 0.82 : 0,
            }}
          >
            {prevLine ? prevLine.text : "."}
          </div>

          {/* Active blocky lyric card */}
          {currentLine ? (
            <ActiveRobloxLine
              key={resolvedIdx}
              line={currentLine}
              lineIndex={resolvedIdx}
              currentSec={currentSec}
              lineStartFrame={Math.round(currentLine.startSec * fps)}
              theme={theme}
            />
          ) : null}

          {/* Next line hint */}
          <div
            style={{
              minHeight: 44,
              fontSize: 32,
              fontWeight: 900,
              color: "rgba(255,255,255,0.92)",
              WebkitTextStroke: `6px ${theme.ink}`,
              paintOrder: "stroke fill",
              textShadow: `0 4px 0 ${theme.ink}`,
              opacity: nextLine ? 0.88 : 0,
            }}
          >
            {nextLine ? nextLine.text : "."}
          </div>
        </div>

        {/* Bottom bouncing blocky avatar standing on neon obby platform */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <BlockyAvatar theme={theme} bpm={bpm} />
          <div
            style={{
              width: 240,
              height: 28,
              borderRadius: 10,
              marginTop: -6,
              background: `linear-gradient(90deg, ${theme.accentSecondary}, ${theme.accentPink})`,
              border: `5px solid ${theme.ink}`,
              boxShadow: `0 8px 0 ${theme.ink}`,
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
