import React from "react";

/**
 * High-craft pure-code SVG stop-motion clay-puppet horror characters.
 * No harsh cartoon black outlines on skin — sculpted with volumetric radial gradients,
 * feGaussianBlur chiaroscuro shadow/light planes, feTurbulence clay grain,
 * individual fibrous hair strands, glossy wet-rim eyes, bloodshot capillaries,
 * curved specular bangles, and floral saree <pattern> textures.
 */

const SharedHorrorDefs: React.FC = () => (
  <defs>
    {/* Fine organic clay surface texture */}
    <filter id="hClayTex" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" seed="11" result="n" />
      <feColorMatrix
        type="matrix"
        values="0 0 0 0 0.22  0 0 0 0 0.11  0 0 0 0 0.06  0 0 0 0.26 0"
        in="n"
        result="tn"
      />
      <feComposite in="tn" in2="SourceGraphic" operator="atop" />
    </filter>

    {/* Soft painterly blur filters for volumetric 3D shading */}
    <filter id="hSoftBlur" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="5.5" />
    </filter>
    <filter id="hDeepBlur" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="11" />
    </filter>
    <filter id="hMicroBlur" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="1.8" />
    </filter>

    {/* Eye & rim glow */}
    <filter id="hEyeGlow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="2.5" result="b" />
      <feMerge>
        <feMergeNode in="b" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    {/* Volumetric skin gradients (no flat tones!) */}
    <radialGradient id="hSkinMalti" cx="56%" cy="34%" r="64%">
      <stop offset="0%" stopColor="#F5BD88" />
      <stop offset="38%" stopColor="#CC7D49" />
      <stop offset="72%" stopColor="#7A3C20" />
      <stop offset="100%" stopColor="#2B110A" />
    </radialGradient>

    <radialGradient id="hSkinAged" cx="50%" cy="34%" r="66%">
      <stop offset="0%" stopColor="#DC9562" />
      <stop offset="42%" stopColor="#9C5630" />
      <stop offset="76%" stopColor="#522614" />
      <stop offset="100%" stopColor="#210D06" />
    </radialGradient>

    <radialGradient id="hSkinSuman" cx="42%" cy="34%" r="66%">
      <stop offset="0%" stopColor="#F2E7D5" />
      <stop offset="44%" stopColor="#C8A284" />
      <stop offset="78%" stopColor="#7D5642" />
      <stop offset="100%" stopColor="#321D18" />
    </radialGradient>

    <linearGradient id="hSkinManSplit" x1="0.08" y1="0.1" x2="0.95" y2="0.35">
      <stop offset="0%" stopColor="#C2CBE0" />
      <stop offset="28%" stopColor="#8B8D9E" />
      <stop offset="56%" stopColor="#4F3C3B" />
      <stop offset="82%" stopColor="#221517" />
      <stop offset="100%" stopColor="#0C070A" />
    </linearGradient>

    <radialGradient id="hSocketShadow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#140504" stopOpacity="0.92" />
      <stop offset="58%" stopColor="#3A120C" stopOpacity="0.58" />
      <stop offset="100%" stopColor="#3A120C" stopOpacity="0" />
    </radialGradient>

    <radialGradient id="hWetSclera" cx="42%" cy="42%" r="60%">
      <stop offset="0%" stopColor="#FFFDF7" />
      <stop offset="72%" stopColor="#E5DAC8" />
      <stop offset="100%" stopColor="#9B8272" />
    </radialGradient>

    <radialGradient id="hCataractIris" cx="46%" cy="44%" r="55%">
      <stop offset="0%" stopColor="#E0DFC0" />
      <stop offset="58%" stopColor="#A69F74" />
      <stop offset="88%" stopColor="#524D30" />
      <stop offset="100%" stopColor="#1C1A0F" />
    </radialGradient>

    <radialGradient id="hDarkIris" cx="44%" cy="42%" r="58%">
      <stop offset="0%" stopColor="#6B3B24" />
      <stop offset="68%" stopColor="#2D150D" />
      <stop offset="100%" stopColor="#0C0504" />
    </radialGradient>

    <linearGradient id="hNoseHighlight" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#FFE1BF" stopOpacity="0.72" />
      <stop offset="50%" stopColor="#CC7D49" stopOpacity="0.1" />
      <stop offset="100%" stopColor="#260D06" stopOpacity="0.78" />
    </linearGradient>

    {/* Saree floral <pattern>s */}
    <pattern id="hPatMaroon" width="28" height="28" patternUnits="userSpaceOnUse">
      <rect width="28" height="28" fill="#5D1418" />
      <g transform="translate(14,14)" stroke="#CC9258" strokeWidth="0.95" fill="none" opacity="0.52">
        <circle cx="0" cy="-4" r="2.2" />
        <circle cx="3.8" cy="-1.2" r="2.2" />
        <circle cx="2.3" cy="3.2" r="2.2" />
        <circle cx="-2.3" cy="3.2" r="2.2" />
        <circle cx="-3.8" cy="-1.2" r="2.2" />
        <circle cx="0" cy="0" r="1" fill="#F3C98B" />
      </g>
    </pattern>

    <pattern id="hPatGreen" width="28" height="28" patternUnits="userSpaceOnUse">
      <rect width="28" height="28" fill="#3F5C45" />
      <g transform="translate(14,14)" stroke="#C6DEB4" strokeWidth="0.95" fill="none" opacity="0.48">
        <circle cx="0" cy="-4" r="2.2" />
        <circle cx="3.8" cy="-1.2" r="2.2" />
        <circle cx="2.3" cy="3.2" r="2.2" />
        <circle cx="-2.3" cy="3.2" r="2.2" />
        <circle cx="-3.8" cy="-1.2" r="2.2" />
        <circle cx="0" cy="0" r="1" fill="#E6F2D9" />
      </g>
    </pattern>

    <pattern id="hPatMagenta" width="28" height="28" patternUnits="userSpaceOnUse">
      <rect width="28" height="28" fill="#9E2160" />
      <g transform="translate(14,14)" stroke="#F6C87D" strokeWidth="1" fill="none" opacity="0.56">
        <circle cx="0" cy="-4" r="2.2" />
        <circle cx="3.8" cy="-1.2" r="2.2" />
        <circle cx="2.3" cy="3.2" r="2.2" />
        <circle cx="-2.3" cy="3.2" r="2.2" />
        <circle cx="-3.8" cy="-1.2" r="2.2" />
        <circle cx="0" cy="0" r="1" fill="#FDE68A" />
      </g>
    </pattern>

    <linearGradient id="hVeilFoldDark" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#050203" stopOpacity="0.82" />
      <stop offset="50%" stopColor="#050203" stopOpacity="0.18" />
      <stop offset="100%" stopColor="#050203" stopOpacity="0.88" />
    </linearGradient>

    <linearGradient id="hGoldBorder" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0%" stopColor="#94A8D8" />
      <stop offset="35%" stopColor="#F5DBA6" />
      <stop offset="100%" stopColor="#B87A3C" />
    </linearGradient>

    <linearGradient id="hHoodShadowTop" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#040102" stopOpacity="0.92" />
      <stop offset="45%" stopColor="#040102" stopOpacity="0.34" />
      <stop offset="100%" stopColor="#040102" stopOpacity="0" />
    </linearGradient>
  </defs>
);

/** Dense curved individual parted hair locks */
const FibrousHair: React.FC<{ base: string; sheen: string; side: -1 | 1; yTop?: number }> = ({
  base,
  sheen,
  side,
  yTop = -104,
}) => (
  <g>
    {Array.from({ length: 34 }, (_, i) => {
      const f = i / 33;
      const sx = side * (1.5 + (i % 3) * 1.2);
      const sy = yTop + f * 38;
      const cx = side * (36 + f * 34);
      const cy = sy - 8 + f * 22;
      const ex = side * (58 + f * 48 + (i % 4) * 5);
      const ey = sy + 24 + f * 102 + (i % 3) * 10;
      return (
        <path
          key={i}
          d={`M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}`}
          fill="none"
          stroke={i % 5 === 0 ? sheen : base}
          strokeWidth={i % 4 === 0 ? 2.8 : i % 2 === 0 ? 1.8 : 1.2}
          strokeLinecap="round"
          opacity={0.86 + (i % 3) * 0.05}
        />
      );
    })}
  </g>
);

/** Sculpted wet-rim uncanny eye with optional capillaries & eyelashes */
const SculptedHorrorEye: React.FC<{
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  irisId: string;
  irisR: number;
  pupilR: number;
  lashColor: string;
  bloodshot?: boolean;
  longLashes?: boolean;
}> = ({ cx, cy, rx, ry, irisId, irisR, pupilR, lashColor, bloodshot = false, longLashes = true }) => (
  <g>
    {/* Deep orbital shadow beneath brow */}
    <ellipse cx={cx} cy={cy - 2} rx={rx + 14} ry={ry + 15} fill="url(#hSocketShadow)" />
    {/* Eyeball */}
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#hWetSclera)" />
    {/* Subtle red capillary veins */}
    {bloodshot ? (
      <g stroke="#B91C1C" strokeWidth={0.9} fill="none" opacity={0.55}>
        <path d={`M ${cx - rx + 2} ${cy + 1} Q ${cx - rx + 7} ${cy - 2} ${cx - rx + 11} ${cy + 1}`} />
        <path d={`M ${cx + rx - 2} ${cy - 1} Q ${cx + rx - 7} ${cy + 3} ${cx + rx - 10} ${cy}`} />
      </g>
    ) : null}
    {/* Inner corner pink tear duct */}
    <ellipse cx={cx < 0 ? cx + rx - 3 : cx - rx + 3} cy={cy + 3} rx={3.5} ry={2.4} fill="#C25E66" opacity={0.78} />
    {/* Iris + dark outer limbal ring */}
    <circle cx={cx} cy={cy + 1} r={irisR} fill={`url(#${irisId})`} stroke="#1C120E" strokeWidth={1.6} />
    <circle cx={cx} cy={cy + 1} r={pupilR} fill="#040202" />
    {/* Wet dual specular catchlights */}
    <circle cx={cx - 4.2} cy={cy - 4.5} r={2.8} fill="#FFFFFF" filter="url(#hEyeGlow)" />
    <circle cx={cx + 3.5} cy={cy + 4.5} r={1.2} fill="#FFF7ED" opacity={0.7} />
    {/* Upper cast shadow across top of eyeball */}
    <path
      d={`M ${cx - rx} ${cy - 1} Q ${cx} ${cy - ry - 2} ${cx + rx} ${cy - 1} Q ${cx} ${cy - ry + 8} ${cx - rx} ${cy - 1} Z`}
      fill="#1A0908"
      opacity={0.45}
    />
    {/* Glossy wet lower eyelid rim */}
    <path
      d={`M ${cx - rx + 2} ${cy + 3} Q ${cx} ${cy + ry + 3} ${cx + rx - 2} ${cy + 3}`}
      fill="none"
      stroke="#FCE3D2"
      strokeWidth={1.8}
      opacity={0.62}
    />
    {/* Upper thick lid crease */}
    <path
      d={`M ${cx - rx - 3} ${cy - 6} Q ${cx} ${cy - ry - 11} ${cx + rx + 3} ${cy - 6}`}
      fill="none"
      stroke="#230E09"
      strokeWidth={2.5}
      opacity={0.75}
    />
    {/* Individual curled upper eyelashes */}
    {longLashes
      ? Array.from({ length: 15 }, (_, i) => {
          const a = Math.PI * 1.06 + (i / 14) * Math.PI * 0.88;
          const x0 = cx + Math.cos(a) * rx;
          const y0 = cy + Math.sin(a) * ry;
          const x1 = cx + Math.cos(a) * (rx + 9 + (i % 2) * 3);
          const y1 = cy + Math.sin(a) * (ry + 11 + (i % 2) * 2.5);
          return (
            <path
              key={i}
              d={`M ${x0} ${y0} Q ${(x0 + x1) / 2 + (cx > 0 ? 1 : -1)} ${y0 - 4} ${x1} ${y1}`}
              fill="none"
              stroke={lashColor}
              strokeWidth={1.6}
              strokeLinecap="round"
            />
          );
        })
      : null}
  </g>
);

/** Soft sculpted sunken eye bags */
const DeepEyeBags: React.FC<{ cx: number; cy: number }> = ({ cx, cy }) => (
  <g fill="none" strokeLinecap="round">
    <path d={`M ${cx - 26} ${cy + 16} Q ${cx} ${cy + 33} ${cx + 26} ${cy + 16}`} stroke="#3D170E" strokeWidth={2.6} opacity={0.55} filter="url(#hMicroBlur)" />
    <path d={`M ${cx - 29} ${cy + 23} Q ${cx} ${cy + 41} ${cx + 29} ${cy + 23}`} stroke="#2C0F09" strokeWidth={2.1} opacity={0.48} filter="url(#hMicroBlur)" />
    <path d={`M ${cx - 22} ${cy + 18} Q ${cx} ${cy + 30} ${cx + 22} ${cy + 18}`} stroke="#E9AF83" strokeWidth={1.6} opacity={0.28} />
  </g>
);

/** 1. Malti / Haunted Bride (matching horro-01.mp4 h1_mask.jpg — zero cartoon outlines!) */
export const MaskEntityChar: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <svg width={280 * scale} height={440 * scale} viewBox="-140 -132 280 440" style={{ overflow: "visible" }}>
    <SharedHorrorDefs />
    {/* Draped maroon floral saree hood reaching off shoulders */}
    <path d="M -134 306 C -132 108, -110 -106, 0 -116 C 110 -106, 132 108, 134 306 Z" fill="url(#hPatMaroon)" />
    <path d="M -134 306 C -132 108, -110 -106, 0 -116 C 110 -106, 132 108, 134 306 Z" fill="url(#hVeilFoldDark)" />
    {/* Gold/cold-blue inner rim-lit dupatta border */}
    <path d="M -98 158 C -108 -12, -76 -104, 0 -108 C 76 -104, 108 -12, 98 158" fill="none" stroke="url(#hGoldBorder)" strokeWidth={10} />
    {/* Dark inner cavity behind head */}
    <ellipse cx={0} cy={22} rx={90} ry={116} fill="#0F0405" />

    {/* Draped shoulders floral pallu with curved folds */}
    <path d="M -140 162 Q -48 118 140 166 L 140 310 L -140 310 Z" fill="url(#hPatMaroon)" />
    <path d="M -136 196 Q -18 154 136 210" stroke="#1E0607" strokeWidth={18} fill="none" opacity={0.42} filter="url(#hSoftBlur)" />
    <path d="M -134 252 Q 0 210 134 258" stroke="#1E0607" strokeWidth={22} fill="none" opacity={0.38} filter="url(#hSoftBlur)" />

    {/* Neck shadow plunging into pallu */}
    <path d="M -32 84 L 32 84 L 44 156 L -44 156 Z" fill="#461E11" />
    <ellipse cx={0} cy={120} rx={36} ry={28} fill="#140504" opacity={0.78} filter="url(#hSoftBlur)" />

    {/* Volumetric sculpted gaunt clay head */}
    <g filter="url(#hClayTex)">
      <path
        d="M -70 -16 C -70 -78, -36 -100, 0 -100 C 36 -100, 70 -78, 70 -16 C 66 48, 38 116, 0 124 C -38 116, -66 48, -70 -16 Z"
        fill="url(#hSkinMalti)"
      />
    </g>

    {/* Softly blurred cheek hollows, forehead shadow & bruised right temple */}
    <ellipse cx={-48} cy={44} rx={22} ry={34} fill="#2B0E0A" opacity={0.44} filter="url(#hDeepBlur)" />
    <ellipse cx={48} cy={40} rx={22} ry={36} fill="#1E0806" opacity={0.56} filter="url(#hDeepBlur)" />
    <ellipse cx={-28} cy={-54} rx={24} ry={16} fill="#FCD4AB" opacity={0.22} filter="url(#hDeepBlur)" />
    <path d="M -68 -18 C -66 -76, -34 -96, 0 -98 C 34 -96, 66 -76, 68 -18 L 62 -46 L -62 -46 Z" fill="url(#hHoodShadowTop)" />

    {/* Under-eye deep bags */}
    <DeepEyeBags cx={-30} cy={0} />
    <DeepEyeBags cx={30} cy={0} />

    {/* Sculpted 3D nose bridge + nostrils + soft philtrum */}
    <path d="M -2 -26 L -14 42 Q 0 54 14 42 L 7 -26 Z" fill="url(#hNoseHighlight)" filter="url(#hMicroBlur)" />
    <ellipse cx={0} cy={46} rx={12} ry={8} fill="#8F4C2D" opacity={0.62} filter="url(#hMicroBlur)" />
    <ellipse cx={-8} cy={44} rx={5.5} ry={3.2} fill="#1A0705" />
    <ellipse cx={8} cy={44} rx={5.5} ry={3.2} fill="#1A0705" />
    <path d="M -19 48 Q -34 74 -40 94" stroke="#30100A" strokeWidth={4} fill="none" opacity={0.6} filter="url(#hMicroBlur)" />
    <path d="M 19 48 Q 34 74 40 94" stroke="#30100A" strokeWidth={4} fill="none" opacity={0.6} filter="url(#hMicroBlur)" />

    {/* Subtle peeling crack hint along right cheek (teasing mask horror!) */}
    <path d="M 46 22 L 38 44 L 49 62 L 42 82" stroke="#180604" strokeWidth={2.2} fill="none" opacity={0.68} />

    {/* Bindi + brow tension furrow */}
    <circle cx={0} cy={-46} r={5.8} fill="#DC2626" />
    <path d="M 7 -54 Q 10 -34 4 -18" stroke="#38140C" strokeWidth={2.8} fill="none" filter="url(#hMicroBlur)" />

    {/* Dense fibrous black parted hair */}
    <FibrousHair base="#0D090A" sheen="#4E4246" side={-1} yTop={-100} />
    <FibrousHair base="#0D090A" sheen="#4E4246" side={1} yTop={-100} />

    {/* Arched furrowed brows */}
    <path d="M -56 -26 Q -34 -42 -12 -32" stroke="#090708" strokeWidth={5.2} fill="none" strokeLinecap="round" />
    <path d="M 12 -32 Q 34 -42 56 -26" stroke="#090708" strokeWidth={5.2} fill="none" strokeLinecap="round" />

    {/* Uncanny wide glossy eyes */}
    <SculptedHorrorEye cx={-30} cy={0} rx={21} ry={17} irisId="hDarkIris" irisR={10.5} pupilR={5.4} lashColor="#090708" bloodshot />
    <SculptedHorrorEye cx={30} cy={0} rx={21} ry={17} irisId="hDarkIris" irisR={10.5} pupilR={5.4} lashColor="#090708" bloodshot />

    {/* Full sculpted parted crimson lips */}
    <path d="M -28 78 Q -12 66 0 72 Q 12 66 28 78 Q 0 98 -28 78 Z" fill="#8C101C" />
    <path d="M -26 78 Q 0 73 26 78 Q 0 85 -26 78 Z" fill="#180406" />
    <ellipse cx={-6} cy={88} rx={10} ry={2.8} fill="#F8A6B0" opacity={0.45} filter="url(#hMicroBlur)" />
    {/* Soft chin shadow */}
    <ellipse cx={0} cy={104} rx={22} ry={8} fill="#210906" opacity={0.55} filter="url(#hSoftBlur)" />
  </svg>
);

/** 2. Terrified Sleepless Husband (dramatic side-lit chiaroscuro close-up!) */
export const TerrifiedManChar: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <svg width={280 * scale} height={440 * scale} viewBox="-140 -132 280 440" style={{ overflow: "visible" }}>
    <SharedHorrorDefs />
    {/* Dark maroon patterned blanket curving up */}
    <path d="M -140 206 Q -20 128 140 198 L 140 310 L -140 310 Z" fill="#3B1216" />
    <path d="M -136 210 Q -20 138 136 204" fill="none" stroke="#8FA1C8" strokeWidth={5} opacity={0.42} filter="url(#hMicroBlur)" />
    <path d="M -110 250 Q 10 190 120 260" stroke="#D97706" strokeWidth={3} strokeDasharray="8 14" fill="none" opacity={0.32} />

    {/* Shaded muscular neck & collarbone hollow */}
    <path d="M -40 94 L 40 94 L 54 196 L -54 196 Z" fill="url(#hSkinManSplit)" />
    <ellipse cx={0} cy={128} rx={36} ry={22} fill="#0E0A12" opacity={0.72} filter="url(#hSoftBlur)" />

    {/* Ears tucked against head */}
    <ellipse cx={-66} cy={4} rx={12} ry={24} fill="#8B96B0" />
    <ellipse cx={66} cy={4} rx={12} ry={24} fill="#181014" />

    {/* Gaunt angular head */}
    <g filter="url(#hClayTex)">
      <path
        d="M -68 -18 C -72 -84, -36 -104, 0 -104 C 36 -104, 72 -84, 68 -18 C 64 46, 38 112, 0 120 C -38 112, -64 46, -68 -18 Z"
        fill="url(#hSkinManSplit)"
      />
    </g>

    {/* Intense cold moonlight rim along left jaw/brow/cheek */}
    <path d="M -67 -14 C -68 42, -38 106, -4 118" fill="none" stroke="#DCE5F8" strokeWidth={6} opacity={0.55} filter="url(#hMicroBlur)" />
    <path d="M 10 -94 C 52 -88, 68 -40, 66 28 C 60 80, 32 114, 0 120" fill="#070408" opacity={0.58} filter="url(#hDeepBlur)" />

    {/* Deep brow panic lines */}
    <path d="M -42 -58 Q -8 -66 24 -54" stroke="#1E1822" strokeWidth={3} fill="none" opacity={0.6} filter="url(#hMicroBlur)" />
    <path d="M -36 -48 Q -6 -54 20 -44" stroke="#1E1822" strokeWidth={2.5} fill="none" opacity={0.55} filter="url(#hMicroBlur)" />

    {/* Sunken cheekbones & temples */}
    <ellipse cx={-48} cy={38} rx={18} ry={34} fill="#1C1A28" opacity={0.42} filter="url(#hDeepBlur)" />
    <ellipse cx={46} cy={42} rx={24} ry={40} fill="#050307" opacity={0.65} filter="url(#hDeepBlur)" />

    {/* Solid dark hair crown + sculpted side-swept locks */}
    <path d="M -70 -16 C -76 -84, -40 -112, 0 -112 C 40 -112, 76 -84, 70 -16 C 58 -48, 30 -60, -2 -56 C -30 -58, -56 -48, -70 -16 Z" fill="#0A0A0F" />
    {Array.from({ length: 22 }, (_, i) => {
      const f = i / 21;
      const x = -66 + f * 132;
      const yTop = -100 + Math.abs(f - 0.5) * 28;
      const drop = 20 + (i % 3) * 10;
      return (
        <path
          key={i}
          d={`M ${x} ${yTop} Q ${x + (f - 0.5) * 14} ${yTop + drop * 0.6} ${x + (f - 0.5) * 22} ${yTop + drop}`}
          stroke={f < 0.35 ? "#2B3448" : "#06060A"}
          strokeWidth={3.5 + (i % 2) * 2}
          strokeLinecap="round"
          fill="none"
        />
      );
    })}

    {/* Panic raised brows */}
    <path d="M -56 -24 Q -30 -48 -8 -24" stroke="#0B090E" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M 8 -24 Q 30 -48 56 -24" stroke="#0B090E" strokeWidth={6} fill="none" strokeLinecap="round" />

    {/* Wide terrified bloodshot wet eyes (no mascara lashes) */}
    <SculptedHorrorEye cx={-30} cy={-2} rx={22} ry={19} irisId="hDarkIris" irisR={8} pupilR={4.2} lashColor="#09070C" bloodshot longLashes={false} />
    <SculptedHorrorEye cx={30} cy={-2} rx={22} ry={19} irisId="hDarkIris" irisR={8} pupilR={4.2} lashColor="#09070C" bloodshot longLashes={false} />

    {/* Sharp moonlight-sliced nose */}
    <path d="M -2 -26 L -14 44 L 10 42 L 6 -26 Z" fill="#18121B" opacity={0.45} filter="url(#hMicroBlur)" />
    <path d="M -2 -22 L -12 40" stroke="#DCE5F8" strokeWidth={4.5} opacity={0.62} strokeLinecap="round" filter="url(#hMicroBlur)" />

    {/* Glistening sweat beads */}
    <circle cx={-48} cy={-38} r={3.2} fill="#E0F2FE" opacity={0.85} />
    <path d="M -54 14 Q -58 26 -54 32 Q -50 26 -54 14 Z" fill="#BAE6FD" opacity={0.78} />

    {/* Dense realistic stubble */}
    {Array.from({ length: 44 }, (_, i) => (
      <circle
        key={i}
        cx={-42 + (i % 11) * 8.4 + ((i * 3) % 3)}
        cy={76 + Math.floor(i / 11) * 9.5}
        r={1.3}
        fill="#0A080C"
        opacity={0.58}
      />
    ))}

    {/* Parted gasped mouth */}
    <path d="M -26 70 Q 0 56 26 70 Q 0 92 -26 70 Z" fill="#16060A" />
    <path d="M -16 66 Q 0 63 16 66 L 14 70 Q 0 68 -14 70 Z" fill="#CBD5E1" opacity={0.72} />
  </svg>
);

/** 3. Boodhi Choodi Wali (matching horro-01.mp4 h1_bangle_woman.jpg!) */
export const OldBangleWomanChar: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <svg width={280 * scale} height={440 * scale} viewBox="-140 -132 280 440" style={{ overflow: "visible" }}>
    <SharedHorrorDefs />
    {/* Glossy tubular glass bangle rack overhead */}
    <g transform="translate(0, -108)">
      {Array.from({ length: 18 }, (_, i) => {
        const col = i < 7 ? "#15803D" : i < 12 ? "#BE185D" : "#0369A1";
        const shine = i < 7 ? "#86EFAC" : i < 12 ? "#FBCFE8" : "#7DD3FC";
        return (
          <g key={i} transform={`translate(${-104 + i * 12.2}, 0)`}>
            <ellipse cx={0} cy={0} rx={5.5} ry={28} fill="none" stroke={col} strokeWidth={5} />
            <path d="M -2 -18 Q 2 -8 0 2" stroke={shine} strokeWidth={1.6} fill="none" opacity={0.85} />
          </g>
        );
      })}
    </g>

    {/* Sage-green floral saree hood + folded gold border */}
    <path d="M -134 306 C -132 104, -106 -86, 0 -92 C 106 -86, 132 104, 134 306 Z" fill="url(#hPatGreen)" />
    <path d="M -134 306 C -132 104, -106 -86, 0 -92 C 106 -86, 132 104, 134 306 Z" fill="url(#hVeilFoldDark)" />
    <path d="M -98 150 C -106 -8, -72 -80, 0 -84 C 72 -80, 106 -8, 98 150" fill="none" stroke="#E8C38D" strokeWidth={9} />
    <ellipse cx={0} cy={24} rx={88} ry={108} fill="#141C16" />

    {/* Draped green floral chest saree */}
    <path d="M -140 162 Q 0 116 140 162 L 140 310 L -140 310 Z" fill="url(#hPatGreen)" />
    <path d="M -136 210 Q 0 168 136 218" stroke="#0D190F" strokeWidth={20} fill="none" opacity={0.38} filter="url(#hSoftBlur)" />

    {/* Weathered sculpted elder face */}
    <g filter="url(#hClayTex)">
      <path
        d="M -68 -14 C -68 -72, -34 -90, 0 -90 C 34 -90, 68 -72, 68 -14 C 64 48, 36 112, 0 120 C -36 112, -64 48, -68 -14 Z"
        fill="url(#hSkinAged)"
      />
    </g>

    {/* Mottled liver spots + deep wrinkle shadows */}
    <ellipse cx={-40} cy={42} rx={14} ry={22} fill="#36160C" opacity={0.38} filter="url(#hSoftBlur)" />
    <ellipse cx={38} cy={56} rx={18} ry={26} fill="#36160C" opacity={0.42} filter="url(#hSoftBlur)" />
    <path d="M -68 -16 C -66 -70, -34 -88, 0 -90 C 34 -88, 66 -70, 68 -16 L 62 -42 L -62 -42 Z" fill="url(#hHoodShadowTop)" />
    <path d="M -42 -42 Q 0 -54 42 -42" stroke="#36150A" strokeWidth={3} fill="none" filter="url(#hMicroBlur)" />
    <path d="M -32 -32 Q 0 -42 32 -32" stroke="#36150A" strokeWidth={2.4} fill="none" filter="url(#hMicroBlur)" />
    <DeepEyeBags cx={-28} cy={2} />
    <DeepEyeBags cx={28} cy={2} />
    {/* Deep gaunt nasolabial creases */}
    <path d="M -18 46 Q -38 74 -46 98" stroke="#260D06" strokeWidth={4.2} fill="none" filter="url(#hMicroBlur)" />
    <path d="M 18 46 Q 38 74 46 98" stroke="#260D06" strokeWidth={4.2} fill="none" filter="url(#hMicroBlur)" />

    {/* Dense fibrous silver-white parted hair strands */}
    <FibrousHair base="#B3A996" sheen="#FFFDF7" side={-1} yTop={-90} />
    <FibrousHair base="#B3A996" sheen="#FFFDF7" side={1} yTop={-90} />

    {/* Silver brows */}
    <path d="M -54 -24 Q -30 -36 -10 -28" stroke="#ECE6D8" strokeWidth={5.2} fill="none" strokeLinecap="round" />
    <path d="M 10 -28 Q 30 -36 54 -24" stroke="#ECE6D8" strokeWidth={5.2} fill="none" strokeLinecap="round" />

    {/* Uncanny cloudy cataract-tinted staring eyes + silver lashes */}
    <SculptedHorrorEye cx={-28} cy={2} rx={21} ry={17} irisId="hCataractIris" irisR={10.5} pupilR={4.2} lashColor="#EFEAE0" />
    <SculptedHorrorEye cx={28} cy={2} rx={21} ry={17} irisId="hCataractIris" irisR={10.5} pupilR={4.2} lashColor="#EFEAE0" />

    {/* Sculpted weathered nose */}
    <path d="M -2 -20 L -13 42 Q 0 54 13 42 L 6 -20 Z" fill="url(#hNoseHighlight)" filter="url(#hMicroBlur)" />
    <ellipse cx={-7} cy={43} rx={5} ry={3} fill="#1A0904" />
    <ellipse cx={7} cy={43} rx={5} ry={3} fill="#1A0904" />

    {/* Whispering parted mouth peeking subtle teeth */}
    <path d="M -26 80 Q 0 68 26 80 Q 0 92 -26 80 Z" fill="#1C0906" />
    <path d="M -15 76 Q 0 73 15 76 L 13 79 Q 0 77 -13 79 Z" fill="#E6DAC0" opacity={0.7} />
  </svg>
);

/** 4. Suman / Tilted Uncanny Grin (matching horro-02.mp4 h2_door.jpg!) */
export const DoorwayApparitionChar: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <svg width={280 * scale} height={440 * scale} viewBox="-140 -132 280 440" style={{ overflow: "visible" }}>
    <SharedHorrorDefs />
    <g transform="rotate(-9)">
      {/* Draped magenta floral hood */}
      <path d="M -134 306 C -132 108, -108 -106, 0 -114 C 108 -106, 132 108, 134 306 Z" fill="url(#hPatMagenta)" />
      <path d="M -134 306 C -132 108, -108 -106, 0 -114 C 108 -106, 132 108, 134 306 Z" fill="url(#hVeilFoldDark)" />
      <path d="M -98 158 C -106 -10, -74 -102, 0 -106 C 74 -102, 106 -10, 98 158" fill="none" stroke="#F8E49C" strokeWidth={10} />
      <ellipse cx={0} cy={22} rx={90} ry={116} fill="#14040C" />

      {/* Thick folded floral saree collar hugging shoulders */}
      <path d="M -140 164 Q 0 112 140 164 L 140 310 L -140 310 Z" fill="url(#hPatMagenta)" />
      <path d="M -136 186 Q 10 132 136 226" stroke="#F8E49C" strokeWidth={4} fill="none" opacity={0.62} />
      <path d="M -136 218 Q -10 170 136 268" stroke="#36061C" strokeWidth={18} fill="none" opacity={0.44} filter="url(#hSoftBlur)" />

      {/* Pale mottled uncanny clay face */}
      <g filter="url(#hClayTex)">
        <path
          d="M -70 -16 C -70 -76, -34 -98, 0 -98 C 34 -98, 70 -76, 70 -16 C 66 48, 38 116, 0 124 C -38 116, -66 48, -70 -16 Z"
          fill="url(#hSkinSuman)"
        />
      </g>
      <path d="M -68 -18 C -66 -74, -34 -96, 0 -98 C 34 -96, 66 -74, 68 -18 L 62 -46 L -62 -46 Z" fill="url(#hHoodShadowTop)" />
      <ellipse cx={46} cy={40} rx={22} ry={38} fill="#4E2A1E" opacity={0.42} filter="url(#hDeepBlur)" />
      <DeepEyeBags cx={-30} cy={0} />
      <DeepEyeBags cx={30} cy={0} />

      {/* Red bindi + black fibrous hair */}
      <circle cx={0} cy={-46} r={5.8} fill="#DC2626" />
      <FibrousHair base="#0D090A" sheen="#40383C" side={-1} yTop={-98} />
      <FibrousHair base="#0D090A" sheen="#40383C" side={1} yTop={-98} />

      {/* High taut brows */}
      <path d="M -56 -26 Q -32 -40 -12 -32" stroke="#090708" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M 12 -32 Q 32 -40 56 -26" stroke="#090708" strokeWidth={5} fill="none" strokeLinecap="round" />

      {/* HUGE unblinking psycho-horror eyes (white sclera ALL around pale iris!) */}
      <SculptedHorrorEye cx={-30} cy={0} rx={23} ry={22} irisId="hCataractIris" irisR={9} pupilR={4.2} lashColor="#090708" bloodshot />
      <SculptedHorrorEye cx={30} cy={0} rx={23} ry={22} irisId="hCataractIris" irisR={9} pupilR={4.2} lashColor="#090708" bloodshot />

      {/* Sculpted nose + deep uncanny smile creases */}
      <path d="M -2 -22 L -12 40 Q 0 52 12 40 L 6 -22 Z" fill="url(#hNoseHighlight)" filter="url(#hMicroBlur)" />
      <path d="M -20 46 Q -42 70 -48 92" stroke="#4D2E22" strokeWidth={3.5} fill="none" filter="url(#hMicroBlur)" />
      <path d="M 20 46 Q 42 70 48 92" stroke="#4D2E22" strokeWidth={3.5} fill="none" filter="url(#hMicroBlur)" />

      {/* Wide tight unnatural glossy crimson smile */}
      <path d="M -36 72 Q 0 104 36 72 Q 0 78 -36 72 Z" fill="#A6101B" />
      <path d="M -32 74 Q 0 88 32 74" stroke="#FFFFFF" strokeWidth={3.6} fill="none" opacity={0.86} strokeLinecap="round" />
      <ellipse cx={0} cy={90} rx={14} ry={3} fill="#FCA5A5" opacity={0.45} filter="url(#hMicroBlur)" />
    </g>
  </svg>
);
