import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export type BahuMood = "calm" | "gentle_smile" | "hug";
export type BahuPose = "neutral" | "place_keys" | "slide_diary" | "hug";

export type SaasMood = "shocked" | "stern" | "hesitant" | "softening" | "hug";
export type SaasPose = "neutral" | "arms_crossed" | "holding_diary" | "hug";

function useBlink(offsetSec: number = 0): boolean {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cycle = ((frame / fps) + offsetSec) % 3.8;
  return cycle > 3.66 && cycle < 3.79;
}

/**
 * Pure-code SVG illustration of the young Indian daughter-in-law (Bahu).
 * Deep red saree with gold border, small red bindi, gold jhumkas, glass bangles.
 */
export const BahuCharacter: React.FC<{
  mood?: BahuMood;
  pose?: BahuPose;
  scale?: number;
  flipX?: boolean;
  style?: React.CSSProperties;
}> = ({ mood = "calm", pose = "neutral", scale = 1, flipX = false, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const breath = Math.sin(t * 2.1) * 3.5;
  const blinking = useBlink(0.4);
  const eyesClosed = mood === "hug" || blinking;
  const handReach = Math.sin(t * 2.0) * 4;

  return (
    <div
      style={{
        display: "inline-block",
        transform: `translateY(${breath}px) scale(${flipX ? -scale : scale}, ${scale})`,
        transformOrigin: "bottom center",
        filter: "drop-shadow(0 22px 36px rgba(0,0,0,0.48))",
        ...style,
      }}
    >
      <svg width="340" height="520" viewBox="0 0 340 520" fill="none">
        <defs>
          <linearGradient id="bahuSkin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E6B28A" />
            <stop offset="100%" stopColor="#C98A60" />
          </linearGradient>
          <linearGradient id="bahuSaree" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#B91C1C" />
            <stop offset="55%" stopColor="#991B1B" />
            <stop offset="100%" stopColor="#6B1018" />
          </linearGradient>
          <linearGradient id="bahuPallu" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#7F1D1D" />
          </linearGradient>
          <linearGradient id="goldBorder" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <linearGradient id="bahuHair" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1F1614" />
            <stop offset="100%" stopColor="#0E0A09" />
          </linearGradient>
        </defs>

        {/* Back long hair drape */}
        <path
          d="M 102 128 C 90 198, 94 265, 110 302 L 230 302 C 246 265, 250 198, 238 128 Z"
          fill="url(#bahuHair)"
        />

        {/* Saree torso / blouse & pleats */}
        <clipPath id="bahuTorsoClip">
          <path d="M 78 518 L 96 292 C 102 252, 130 232, 170 232 C 210 232, 238 252, 244 292 L 262 518 Z" />
        </clipPath>
        <path
          d="M 78 518 L 96 292 C 102 252, 130 232, 170 232 C 210 232, 238 252, 244 292 L 262 518 Z"
          fill="url(#bahuSaree)"
        />
        <g clipPath="url(#bahuTorsoClip)">
          {/* Gold saree bottom drape lines */}
          <path d="M 148 338 L 136 518" stroke="rgba(253,230,138,0.22)" strokeWidth="4" />
          <path d="M 176 342 L 172 518" stroke="rgba(253,230,138,0.25)" strokeWidth="4" />
          <path d="M 204 338 L 210 518" stroke="rgba(253,230,138,0.2)" strokeWidth="4" />

          {/* Blouse neckline */}
          <path
            d="M 122 246 Q 170 296 218 246 L 236 296 L 104 296 Z"
            fill="#7F1D1D"
          />
          {/* Skin chest/collarbone triangle */}
          <path d="M 134 240 Q 170 286 206 240 Z" fill="url(#bahuSkin)" />

          {/* Diagonal saree pallu across chest */}
          <path
            d="M 96 254 L 146 238 L 254 416 L 234 518 L 194 518 L 88 332 Z"
            fill="url(#bahuPallu)"
          />
          <path
            d="M 96 254 L 244 456"
            stroke="url(#goldBorder)"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M 136 240 L 256 410"
            stroke="url(#goldBorder)"
            strokeWidth="4"
            opacity="0.85"
          />
        </g>

        {/* Neck */}
        <rect x="148" y="198" width="44" height="58" rx="18" fill="url(#bahuSkin)" />
        <ellipse cx="170" cy="212" rx="22" ry="10" fill="rgba(120,53,15,0.22)" />

        {/* Mangalsutra / thin gold chain */}
        <path
          d="M 146 232 Q 170 278 194 232"
          fill="none"
          stroke="url(#goldBorder)"
          strokeWidth="3.5"
        />
        <circle cx="170" cy="259" r="5" fill="#FDE047" />
        <circle cx="162" cy="255" r="2.2" fill="#111827" />
        <circle cx="178" cy="255" r="2.2" fill="#111827" />

        {/* Back shoulder puff */}
        <circle cx="102" cy="276" r="32" fill="#881317" />
        <circle cx="238" cy="276" r="32" fill="#881317" />

        {/* Ears + Gold Jhumkas */}
        <ellipse cx="112" cy="148" rx="12" ry="20" fill="url(#bahuSkin)" />
        <ellipse cx="228" cy="148" rx="12" ry="20" fill="url(#bahuSkin)" />
        {/* Left jhumka */}
        <circle cx="110" cy="168" r="6" fill="url(#goldBorder)" />
        <path d="M 101 182 Q 110 170 119 182 L 122 190 L 98 190 Z" fill="url(#goldBorder)" />
        {/* Right jhumka */}
        <circle cx="230" cy="168" r="6" fill="url(#goldBorder)" />
        <path d="M 221 182 Q 230 170 239 182 L 242 190 L 218 190 Z" fill="url(#goldBorder)" />

        {/* Face */}
        <ellipse cx="170" cy="142" rx="58" ry="68" fill="url(#bahuSkin)" />

        {/* Soft rosy cheeks */}
        <ellipse
          cx="138"
          cy="158"
          rx="12"
          ry="7"
          fill={mood === "gentle_smile" || mood === "hug" ? "rgba(225,29,72,0.28)" : "rgba(225,29,72,0.16)"}
        />
        <ellipse
          cx="202"
          cy="158"
          rx="12"
          ry="7"
          fill={mood === "gentle_smile" || mood === "hug" ? "rgba(225,29,72,0.28)" : "rgba(225,29,72,0.16)"}
        />

        {/* Hair crown parted in middle */}
        <path
          d="M 110 132 C 106 86, 134 62, 170 62 C 206 62, 234 86, 230 132 C 222 106, 198 90, 170 92 C 142 90, 118 106, 110 132 Z"
          fill="url(#bahuHair)"
        />
        {/* Sindoor line (subtle red touch at parting) */}
        <path d="M 170 64 L 170 92" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
        {/* Small red bindi */}
        <circle cx="170" cy="117" r="4.5" fill="#B91C1C" />

        {/* Eyebrows */}
        <path
          d={
            mood === "calm"
              ? "M 132 126 Q 146 119 158 126"
              : "M 132 125 Q 146 117 158 124"
          }
          stroke="#2A1812"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d={
            mood === "calm"
              ? "M 182 126 Q 194 119 208 126"
              : "M 182 124 Q 194 117 208 125"
          }
          stroke="#2A1812"
          strokeWidth="4.2"
          strokeLinecap="round"
        />

        {/* Eyes */}
        {eyesClosed ? (
          <>
            <path d="M 135 142 Q 146 150 157 142" stroke="#2A1812" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M 183 142 Q 194 150 205 142" stroke="#2A1812" strokeWidth="4" strokeLinecap="round" fill="none" />
          </>
        ) : (
          <>
            <ellipse cx="146" cy="142" rx="10" ry="7.5" fill="#FFFFFF" />
            <circle cx="147" cy="142" r="5" fill="#231610" />
            <circle cx="149" cy="140" r="1.8" fill="#FFFFFF" />

            <ellipse cx="194" cy="142" rx="10" ry="7.5" fill="#FFFFFF" />
            <circle cx="195" cy="142" r="5" fill="#231610" />
            <circle cx="197" cy="140" r="1.8" fill="#FFFFFF" />
            {/* Eyeliner */}
            <path d="M 134 140 Q 146 132 158 140" stroke="#18100C" strokeWidth="3.2" strokeLinecap="round" fill="none" />
            <path d="M 182 140 Q 194 132 206 140" stroke="#18100C" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          </>
        )}

        {/* Nose */}
        <path
          d="M 170 144 Q 167 160 164 166 Q 170 170 176 166"
          stroke="rgba(120,53,15,0.45)"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
        {/* Tiny gold nose pin */}
        <circle cx="163" cy="164" r="2.2" fill="#FDE047" />

        {/* Mouth */}
        {mood === "hug" ? (
          <path d="M 152 181 Q 170 198 188 181" stroke="#881337" strokeWidth="4.2" strokeLinecap="round" fill="none" />
        ) : mood === "gentle_smile" ? (
          <path d="M 154 182 Q 170 196 186 182" stroke="#881337" strokeWidth="4" strokeLinecap="round" fill="none" />
        ) : (
          <path d="M 156 183 Q 170 190 184 183" stroke="#881337" strokeWidth="3.8" strokeLinecap="round" fill="none" />
        )}

        {/* Arm Poses with Red & Green Glass Bangles */}
        {pose === "place_keys" && (
          <g transform={`translate(0, ${handReach * 0.4})`}>
            <path
              d="M 232 276 Q 278 320 318 358"
              stroke="url(#bahuSkin)"
              strokeWidth="28"
              strokeLinecap="round"
              fill="none"
            />
            {/* Glass bangles */}
            <line x1="292" y1="322" x2="275" y2="342" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
            <line x1="298" y1="327" x2="281" y2="347" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
            <line x1="304" y1="333" x2="287" y2="353" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
            {/* Hand */}
            <ellipse cx="320" cy="360" rx="18" ry="13" fill="url(#bahuSkin)" />
          </g>
        )}

        {pose === "slide_diary" && (
          <g transform={`translate(${handReach * 0.8}, 0)`}>
            <path
              d="M 234 282 Q 268 334 316 362"
              stroke="url(#bahuSkin)"
              strokeWidth="26"
              strokeLinecap="round"
              fill="none"
            />
            <line x1="286" y1="334" x2="273" y2="354" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
            <line x1="293" y1="338" x2="280" y2="358" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
            <ellipse cx="318" cy="362" rx="18" ry="12" fill="url(#bahuSkin)" />
          </g>
        )}

        {pose === "hug" && (
          <g>
            {/* Wrapping arm */}
            <path
              d="M 228 286 Q 272 344 312 332"
              stroke="url(#bahuSkin)"
              strokeWidth="28"
              strokeLinecap="round"
              fill="none"
            />
            <line x1="286" y1="322" x2="286" y2="346" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
            <line x1="293" y1="322" x2="293" y2="346" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
            <circle cx="316" cy="332" r="16" fill="url(#bahuSkin)" />
          </g>
        )}
      </svg>
    </div>
  );
};

/**
 * Pure-code SVG illustration of the middle-aged Indian mother-in-law (Saas).
 * Cream-beige cotton saree with maroon border, rectangular glasses, grey-streaked low bun.
 */
export const SaasCharacter: React.FC<{
  mood?: SaasMood;
  pose?: SaasPose;
  scale?: number;
  flipX?: boolean;
  talking?: boolean;
  showTears?: boolean;
  style?: React.CSSProperties;
}> = ({
  mood = "stern",
  pose = "neutral",
  scale = 1,
  flipX = false,
  talking = false,
  showTears = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const breath = Math.sin(t * 1.85 + 1.0) * 3.2;
  const blinking = useBlink(1.9);
  const eyesClosed = mood === "hug" || blinking;
  const talkOpen = talking ? Math.abs(Math.sin(t * 11.5)) * 10 + 3 : 0;
  const tearDropY = ((frame * 1.1) % 34);
  const tearAlpha = interpolate(tearDropY, [0, 8, 28, 34], [0, 0.9, 0.7, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "inline-block",
        transform: `translateY(${breath}px) scale(${flipX ? -scale : scale}, ${scale})`,
        transformOrigin: "bottom center",
        filter: "drop-shadow(0 22px 36px rgba(0,0,0,0.48))",
        ...style,
      }}
    >
      <svg width="360" height="540" viewBox="0 0 360 540" fill="none">
        <defs>
          <linearGradient id="saasSkin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DDA57B" />
            <stop offset="100%" stopColor="#BC7F56" />
          </linearGradient>
          <linearGradient id="saasSaree" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5EBDC" />
            <stop offset="55%" stopColor="#E4D4BE" />
            <stop offset="100%" stopColor="#C8B296" />
          </linearGradient>
          <linearGradient id="saasMaroon" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7F1D1D" />
            <stop offset="100%" stopColor="#450A0A" />
          </linearGradient>
          <linearGradient id="saasHair" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#262626" />
            <stop offset="100%" stopColor="#141414" />
          </linearGradient>
        </defs>

        {/* Neat low hair bun behind head */}
        <circle cx="180" cy="182" r="36" fill="url(#saasHair)" />
        <path
          d="M 152 178 Q 180 164 208 178"
          stroke="rgba(212,212,216,0.45)"
          strokeWidth="3"
          fill="none"
        />

        {/* Saree torso */}
        <clipPath id="saasTorsoClip">
          <path d="M 74 538 L 96 298 C 102 254, 134 234, 180 234 C 226 234, 258 254, 264 298 L 286 538 Z" />
        </clipPath>
        <path
          d="M 74 538 L 96 298 C 102 254, 134 234, 180 234 C 226 234, 258 254, 264 298 L 286 538 Z"
          fill="url(#saasSaree)"
        />
        <g clipPath="url(#saasTorsoClip)">
          {/* Maroon blouse shoulders */}
          <path
            d="M 102 296 C 106 254, 134 238, 180 238 C 226 238, 254 254, 258 296 L 266 322 L 94 322 Z"
            fill="url(#saasMaroon)"
          />
          {/* Collarbone skin */}
          <path d="M 142 242 Q 180 292 218 242 Z" fill="url(#saasSkin)" />

          {/* Diagonal cream cotton saree pallu with maroon & gold border */}
          <path
            d="M 104 254 L 154 240 L 268 426 L 250 538 L 198 538 L 92 342 Z"
            fill="url(#saasSaree)"
          />
          <path
            d="M 102 254 L 256 468"
            stroke="#7F1D1D"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 102 254 L 256 468"
            stroke="#D97706"
            strokeWidth="3"
            strokeDasharray="10 6"
            strokeLinecap="round"
          />
          <path
            d="M 148 240 L 270 420"
            stroke="#7F1D1D"
            strokeWidth="9"
            opacity="0.9"
          />
        </g>

        {/* Neck */}
        <rect x="156" y="200" width="48" height="58" rx="18" fill="url(#saasSkin)" />
        <ellipse cx="180" cy="214" rx="24" ry="10" fill="rgba(120,53,15,0.22)" />

        {/* Gold chain */}
        <path
          d="M 152 232 Q 180 282 208 232"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="3.5"
        />

        {/* Ears + Small Gold Studs */}
        <ellipse cx="118" cy="148" rx="12" ry="20" fill="url(#saasSkin)" />
        <ellipse cx="242" cy="148" rx="12" ry="20" fill="url(#saasSkin)" />
        <circle cx="116" cy="162" r="5" fill="#FBBF24" />
        <circle cx="244" cy="162" r="5" fill="#FBBF24" />

        {/* Face */}
        <ellipse cx="180" cy="144" rx="62" ry="70" fill="url(#saasSkin)" />

        {/* Gentle mature laugh/expression lines */}
        <path d="M 140 166 Q 134 176 140 186" stroke="rgba(120,53,15,0.22)" strokeWidth="2.2" fill="none" />
        <path d="M 220 166 Q 226 176 220 186" stroke="rgba(120,53,15,0.22)" strokeWidth="2.2" fill="none" />

        {/* Hair crown with grey streaks */}
        <path
          d="M 116 134 C 112 86, 142 62, 180 62 C 218 62, 248 86, 244 134 C 234 104, 210 90, 180 92 C 150 90, 126 104, 116 134 Z"
          fill="url(#saasHair)"
        />
        {/* Grey streaks */}
        <path d="M 136 86 Q 124 106 122 126" stroke="#D4D4D8" strokeWidth="3.5" opacity="0.6" fill="none" />
        <path d="M 224 86 Q 236 106 238 126" stroke="#D4D4D8" strokeWidth="3.5" opacity="0.6" fill="none" />
        <path d="M 164 68 Q 158 84 156 96" stroke="#D4D4D8" strokeWidth="2.5" opacity="0.5" fill="none" />
        <path d="M 196 68 Q 202 84 204 96" stroke="#D4D4D8" strokeWidth="2.5" opacity="0.5" fill="none" />

        {/* Maroon bindi */}
        <circle cx="180" cy="116" r="5.5" fill="#7F1D1D" />

        {/* Eyebrows by mood */}
        {mood === "stern" && (
          <>
            <path d="M 134 121 L 166 129" stroke="#262626" strokeWidth="5" strokeLinecap="round" />
            <path d="M 226 121 L 194 129" stroke="#262626" strokeWidth="5" strokeLinecap="round" />
          </>
        )}
        {mood === "shocked" && (
          <>
            <path d="M 136 118 Q 152 106 168 118" stroke="#262626" strokeWidth="4.6" strokeLinecap="round" fill="none" />
            <path d="M 192 118 Q 208 106 224 118" stroke="#262626" strokeWidth="4.6" strokeLinecap="round" fill="none" />
          </>
        )}
        {(mood === "hesitant" || mood === "softening" || mood === "hug") && (
          <>
            <path d="M 138 126 Q 152 119 166 126" stroke="#262626" strokeWidth="4.4" strokeLinecap="round" fill="none" />
            <path d="M 194 126 Q 208 119 222 126" stroke="#262626" strokeWidth="4.4" strokeLinecap="round" fill="none" />
          </>
        )}

        {/* Eyes */}
        {eyesClosed ? (
          <>
            <path d="M 140 144 Q 153 152 166 144" stroke="#231610" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M 194 144 Q 207 152 220 144" stroke="#231610" strokeWidth="4" strokeLinecap="round" fill="none" />
          </>
        ) : (
          <>
            <ellipse
              cx="153"
              cy="144"
              rx="11"
              ry={mood === "shocked" ? 10.5 : 7.5}
              fill="#FFFFFF"
            />
            <circle cx="153" cy="144" r={mood === "shocked" ? 4.2 : 5} fill="#1F1614" />
            <circle cx="155" cy="142" r="1.8" fill="#FFFFFF" />

            <ellipse
              cx="207"
              cy="144"
              rx="11"
              ry={mood === "shocked" ? 10.5 : 7.5}
              fill="#FFFFFF"
            />
            <circle cx="207" cy="144" r={mood === "shocked" ? 4.2 : 5} fill="#1F1614" />
            <circle cx="209" cy="142" r="1.8" fill="#FFFFFF" />
          </>
        )}

        {/* Glistening emotional happy tears */}
        {showTears && (
          <>
            <ellipse cx="146" cy={156 + tearDropY} rx="4" ry="7" fill="#BAE6FD" opacity={tearAlpha} />
            <ellipse cx="214" cy={158 + (tearDropY + 12) % 34} rx="4" ry="7" fill="#BAE6FD" opacity={tearAlpha} />
          </>
        )}

        {/* Rectangular Glasses */}
        <rect
          x="130"
          y="130"
          width="44"
          height="28"
          rx="6"
          fill="rgba(255,255,255,0.10)"
          stroke="#451A03"
          strokeWidth="3.5"
        />
        <rect
          x="186"
          y="130"
          width="44"
          height="28"
          rx="6"
          fill="rgba(255,255,255,0.10)"
          stroke="#451A03"
          strokeWidth="3.5"
        />
        <line x1="174" y1="142" x2="186" y2="142" stroke="#451A03" strokeWidth="3.5" />
        <line x1="120" y1="142" x2="130" y2="142" stroke="#451A03" strokeWidth="3" />
        <line x1="230" y1="142" x2="240" y2="142" stroke="#451A03" strokeWidth="3" />
        {/* Lens glare */}
        <line x1="136" y1="135" x2="146" y2="152" stroke="rgba(255,255,255,0.35)" strokeWidth="2.5" />
        <line x1="192" y1="135" x2="202" y2="152" stroke="rgba(255,255,255,0.35)" strokeWidth="2.5" />

        {/* Nose */}
        <path
          d="M 180 148 Q 176 164 173 170 Q 180 174 187 170"
          stroke="rgba(120,53,15,0.45)"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />

        {/* Mouth by mood */}
        {mood === "shocked" && (
          <ellipse cx="180" cy="190" rx="11" ry="13" fill="#7F1D1D" stroke="#450A0A" strokeWidth="2.5" />
        )}
        {mood === "stern" && !talking && (
          <path d="M 160 192 Q 180 182 200 192" stroke="#7F1D1D" strokeWidth="4.4" strokeLinecap="round" fill="none" />
        )}
        {mood === "stern" && talking && (
          <ellipse cx="180" cy="190" rx="15" ry={Math.max(4, talkOpen)} fill="#7F1D1D" stroke="#450A0A" strokeWidth="2" />
        )}
        {mood === "hesitant" && (
          <line x1="164" y1="190" x2="196" y2="190" stroke="#7F1D1D" strokeWidth="4" strokeLinecap="round" />
        )}
        {mood === "softening" && (
          <path d="M 160 186 Q 180 202 200 186" stroke="#881337" strokeWidth="4.2" strokeLinecap="round" fill="none" />
        )}
        {mood === "hug" && (
          <path d="M 158 184 Q 180 204 202 184" stroke="#881337" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        )}

        {/* Arms Pose */}
        {pose === "arms_crossed" && (
          <g>
            {/* Left arm across chest */}
            <path
              d="M 104 316 Q 140 374 234 352"
              stroke="url(#saasSkin)"
              strokeWidth="30"
              strokeLinecap="round"
              fill="none"
            />
            {/* Right arm folded under/over */}
            <path
              d="M 256 316 Q 220 376 126 356"
              stroke="url(#saasSkin)"
              strokeWidth="30"
              strokeLinecap="round"
              fill="none"
            />
            {/* Gold bangles */}
            <line x1="142" y1="344" x2="136" y2="372" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
            <line x1="216" y1="344" x2="222" y2="370" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
          </g>
        )}

        {pose === "holding_diary" && (
          <g>
            <path
              d="M 104 318 Q 118 386 150 402"
              stroke="url(#saasSkin)"
              strokeWidth="26"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 256 318 Q 242 386 210 402"
              stroke="url(#saasSkin)"
              strokeWidth="26"
              strokeLinecap="round"
              fill="none"
            />
            <line x1="142" y1="384" x2="136" y2="408" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
            <line x1="218" y1="384" x2="224" y2="408" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
          </g>
        )}

        {pose === "hug" && (
          <g>
            <path
              d="M 110 310 Q 68 362 42 344"
              stroke="url(#saasSkin)"
              strokeWidth="28"
              strokeLinecap="round"
              fill="none"
            />
            <line x1="72" y1="334" x2="68" y2="360" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
            <circle cx="38" cy="342" r="16" fill="url(#saasSkin)" />
          </g>
        )}
      </svg>
    </div>
  );
};
