import * as THREE from "three";

/**
 * 100% Pure-Code Procedural PBR Texture Generator (HTML5 Canvas -> THREE.CanvasTexture).
 * Generates color albedo maps, bump/height maps, and roughness maps purely with math:
 * zero external image files, zero AI images, zero downloaded textures.
 */

export type SkinVariant = "malti" | "aged" | "suman" | "husband";

export type PBRTextureSet = {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
};

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  return [canvas, ctx];
}

function configureTexture(canvas: HTMLCanvasElement, isColor = true, repeat = 1): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

/**
 * Procedural Indian clay-puppet skin textures (albedo, pore/wrinkle bump, matte/oily roughness).
 * Note: SphereGeometry UV front face center is around u = 0.25 (or 0.75 depending on rotation).
 * We orient head so UV center (u=0.5, v=0.5) faces +Z camera cleanly via head.rotation.y = -Math.PI/2!
 */
export function createSkinTextures(variant: SkinVariant): PBRTextureSet {
  const W = 512;
  const H = 512;
  const [cCol, col] = makeCanvas(W, H);
  const [cBump, bump] = makeCanvas(W, H);
  const [cRough, rough] = makeCanvas(W, H);

  const seed =
    variant === "malti" ? 101 : variant === "aged" ? 202 : variant === "suman" ? 303 : 404;
  const rng = mulberry32(seed);

  const palette: Record<
    SkinVariant,
    { base: string; mottleA: string; mottleB: string; blush: string; hollow: string; lip: string; bindi: boolean }
  > = {
    malti: {
      base: "#D48854",
      mottleA: "rgba(96, 42, 20, 0.22)",
      mottleB: "rgba(248, 198, 146, 0.16)",
      blush: "rgba(128, 36, 26, 0.26)",
      hollow: "rgba(56, 20, 14, 0.44)",
      lip: "#8C1620",
      bindi: true,
    },
    aged: {
      base: "#B87244",
      mottleA: "rgba(72, 32, 16, 0.34)",
      mottleB: "rgba(222, 166, 118, 0.16)",
      blush: "rgba(104, 42, 24, 0.24)",
      hollow: "rgba(44, 18, 10, 0.50)",
      lip: "#5C201C",
      bindi: false,
    },
    suman: {
      base: "#DAC0A4",
      mottleA: "rgba(128, 86, 60, 0.26)",
      mottleB: "rgba(255, 246, 232, 0.22)",
      blush: "rgba(148, 66, 62, 0.18)",
      hollow: "rgba(76, 44, 34, 0.38)",
      lip: "#A81624",
      bindi: true,
    },
    husband: {
      base: "#A89892",
      mottleA: "rgba(62, 48, 52, 0.28)",
      mottleB: "rgba(210, 218, 236, 0.14)",
      blush: "rgba(72, 46, 52, 0.20)",
      hollow: "rgba(32, 22, 28, 0.52)",
      lip: "#4F2224",
      bindi: false,
    },
  };
  const p = palette[variant];

  // Base fill
  col.fillStyle = p.base;
  col.fillRect(0, 0, W, H);
  bump.fillStyle = "#808080";
  bump.fillRect(0, 0, W, H);
  rough.fillStyle = "#B8B8B8"; // matte clay base
  rough.fillRect(0, 0, W, H);

  // Soft mottled clay & age blotches
  for (let i = 0; i < 420; i++) {
    const x = rng() * W;
    const y = rng() * H;
    const r = 8 + rng() * 38;
    const g = col.createRadialGradient(x, y, 0, x, y, r);
    const tint = i % 2 === 0 ? p.mottleA : p.mottleB;
    g.addColorStop(0, tint);
    g.addColorStop(1, "rgba(0,0,0,0)");
    col.fillStyle = g;
    col.beginPath();
    col.arc(x, y, r, 0, Math.PI * 2);
    col.fill();

    // Subtle organic clay unevenness in bump
    const bg = bump.createRadialGradient(x, y, 0, x, y, r * 0.7);
    const val = i % 2 === 0 ? 105 : 150;
    bg.addColorStop(0, `rgba(${val},${val},${val},0.20)`);
    bg.addColorStop(1, "rgba(128,128,128,0)");
    bump.fillStyle = bg;
    bump.beginPath();
    bump.arc(x, y, r * 0.7, 0, Math.PI * 2);
    bump.fill();
  }

  // Micro skin pores & clay fingerprint grain
  for (let i = 0; i < 4200; i++) {
    const x = rng() * W;
    const y = rng() * H;
    const sz = 0.8 + rng() * 1.6;
    const dark = rng() > 0.45 ? 92 : 162;
    bump.fillStyle = `rgba(${dark},${dark},${dark},0.26)`;
    bump.fillRect(x, y, sz, sz);
    col.fillStyle = rng() > 0.5 ? "rgba(42,18,10,0.08)" : "rgba(255,232,205,0.06)";
    col.fillRect(x, y, sz, sz);
  }

  // Front face center UV = (0.5, 0.5) => (256, 256)
  // Sunken dark eye socket shading
  for (const sx of [214, 298]) {
    const sg = col.createRadialGradient(sx, 232, 4, sx, 234, 34);
    sg.addColorStop(0, p.hollow);
    sg.addColorStop(0.65, p.blush);
    sg.addColorStop(1, "rgba(0,0,0,0)");
    col.fillStyle = sg;
    col.beginPath();
    col.arc(sx, 234, 34, 0, Math.PI * 2);
    col.fill();

    // Under-eye concentric wrinkle creases in color + bump
    for (let k = 0; k < 3; k++) {
      col.strokeStyle = variant === "aged" ? "rgba(44,18,10,0.62)" : "rgba(64,26,16,0.44)";
      col.lineWidth = variant === "aged" ? 2.4 : 1.7;
      col.beginPath();
      col.arc(sx, 234, 22 + k * 6, 0.28 * Math.PI, 0.72 * Math.PI);
      col.stroke();

      bump.strokeStyle = "rgba(40,40,40,0.75)";
      bump.lineWidth = 2.2;
      bump.beginPath();
      bump.arc(sx, 234, 22 + k * 6, 0.28 * Math.PI, 0.72 * Math.PI);
      bump.stroke();
    }
  }

  // Bruised hollow cheeks shading
  for (const cx of [186, 326]) {
    const cg = col.createRadialGradient(cx, 286, 2, cx, 286, 42);
    cg.addColorStop(0, p.mottleA);
    cg.addColorStop(1, "rgba(0,0,0,0)");
    col.fillStyle = cg;
    col.beginPath();
    col.arc(cx, 286, 42, 0, Math.PI * 2);
    col.fill();
  }

  // Nose bridge oil highlight (slightly glossier in roughnessMap!)
  const ng = rough.createRadialGradient(256, 266, 2, 256, 266, 44);
  ng.addColorStop(0, "#505050"); // glossy nose/forehead center
  ng.addColorStop(1, "rgba(184,184,184,0)");
  rough.fillStyle = ng;
  rough.beginPath();
  rough.arc(256, 266, 44, 0, Math.PI * 2);
  rough.fill();

  const fg = rough.createRadialGradient(256, 178, 4, 256, 178, 48);
  fg.addColorStop(0, "#686868");
  fg.addColorStop(1, "rgba(184,184,184,0)");
  rough.fillStyle = fg;
  rough.beginPath();
  rough.arc(256, 178, 48, 0, Math.PI * 2);
  rough.fill();

  // Deep nasolabial folds (smile/frown creases)
  for (const dir of [-1, 1]) {
    col.strokeStyle = variant === "aged" ? "rgba(42,16,8,0.68)" : "rgba(68,28,16,0.46)";
    col.lineWidth = variant === "aged" ? 3.2 : 2.2;
    col.beginPath();
    col.moveTo(256 + dir * 22, 276);
    col.quadraticCurveTo(256 + dir * 42, 304, 256 + dir * 38, 336);
    col.stroke();

    bump.strokeStyle = "rgba(32,32,32,0.8)";
    bump.lineWidth = 3.0;
    bump.beginPath();
    bump.moveTo(256 + dir * 22, 276);
    bump.quadraticCurveTo(256 + dir * 42, 304, 256 + dir * 38, 336);
    bump.stroke();
  }

  // Forehead worry wrinkles for aged / husband
  if (variant === "aged" || variant === "husband") {
    const count = variant === "aged" ? 4 : 3;
    for (let i = 0; i < count; i++) {
      const y = 166 + i * 11;
      col.strokeStyle = "rgba(46,20,12,0.52)";
      col.lineWidth = 2.0;
      col.beginPath();
      col.moveTo(212, y);
      col.quadraticCurveTo(256, y - 6, 300, y);
      col.stroke();

      bump.strokeStyle = "rgba(40,40,40,0.72)";
      bump.lineWidth = 2.4;
      bump.beginPath();
      bump.moveTo(212, y);
      bump.quadraticCurveTo(256, y - 6, 300, y);
      bump.stroke();
    }
  }

  // Fine beard stubble dots for husband
  if (variant === "husband") {
    for (let i = 0; i < 650; i++) {
      const x = 196 + rng() * 120;
      const y = 304 + rng() * 80;
      if (Math.hypot(x - 256, y - 340) < 62) {
        col.fillStyle = "rgba(18,16,22,0.45)";
        col.fillRect(x, y, 1.8, 2.2);
        bump.fillStyle = "rgba(210,210,210,0.5)";
        bump.fillRect(x, y, 1.8, 2.0);
      }
    }
  }

  // Subtle painted lips & glossy lip roughness
  col.fillStyle = p.lip;
  col.beginPath();
  col.ellipse(256, 326, variant === "suman" ? 30 : 24, variant === "suman" ? 9 : 8, 0, 0, Math.PI * 2);
  col.fill();
  col.strokeStyle = "rgba(24,4,6,0.75)";
  col.lineWidth = 2.6;
  col.beginPath();
  col.moveTo(230, 326);
  col.quadraticCurveTo(256, variant === "suman" ? 334 : 325, 282, 326);
  col.stroke();

  rough.fillStyle = "#3E3E3E"; // wet glossy lips
  rough.beginPath();
  rough.ellipse(256, 326, 24, 8, 0, 0, Math.PI * 2);
  rough.fill();

  // Traditional red bindi
  if (p.bindi) {
    col.fillStyle = "#DC2626";
    col.beginPath();
    col.arc(256, 192, 6.2, 0, Math.PI * 2);
    col.fill();
  }

  // Faint peeling crack on Malti's right cheek
  if (variant === "malti") {
    col.strokeStyle = "rgba(20,6,4,0.78)";
    col.lineWidth = 2.2;
    col.beginPath();
    col.moveTo(316, 250);
    col.lineTo(304, 274);
    col.lineTo(318, 294);
    col.lineTo(308, 318);
    col.stroke();
    bump.strokeStyle = "#101010";
    bump.lineWidth = 3.2;
    bump.stroke();
  }

  return {
    map: configureTexture(cCol, true),
    bumpMap: configureTexture(cBump, false),
    roughnessMap: configureTexture(cRough, false),
  };
}

/**
 * Procedural Indian woven floral saree fabric textures (color, weave bump, cotton/silk roughness).
 */
export function createFloralFabricTextures(
  baseHex: string,
  flowerHex: string,
  centerHex: string
): PBRTextureSet {
  const S = 512;
  const [cCol, col] = makeCanvas(S, S);
  const [cBump, bump] = makeCanvas(S, S);
  const [cRough, rough] = makeCanvas(S, S);

  col.fillStyle = baseHex;
  col.fillRect(0, 0, S, S);
  bump.fillStyle = "#808080";
  bump.fillRect(0, 0, S, S);
  rough.fillStyle = "#D2D2D2";
  rough.fillRect(0, 0, S, S);

  // Woven crosshatch threads
  for (let y = 0; y < S; y += 4) {
    bump.fillStyle = y % 8 === 0 ? "rgba(155,155,155,0.4)" : "rgba(105,105,105,0.4)";
    bump.fillRect(0, y, S, 2);
    col.fillStyle = "rgba(0,0,0,0.06)";
    col.fillRect(0, y, S, 1);
  }
  for (let x = 0; x < S; x += 4) {
    bump.fillStyle = x % 8 === 0 ? "rgba(148,148,148,0.35)" : "rgba(110,110,110,0.35)";
    bump.fillRect(x, 0, 2, S);
  }

  // Tiny 5-petal golden floral motifs
  const step = 64;
  for (let gy = 0; gy < S; gy += step) {
    for (let gx = 0; gx < S; gx += step) {
      const cx = gx + ((gy / step) % 2 === 0 ? 24 : 44);
      const cy = gy + 28;
      col.strokeStyle = flowerHex;
      col.lineWidth = 1.8;
      col.globalAlpha = 0.65;
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        col.beginPath();
        col.arc(cx + Math.cos(a) * 6.5, cy + Math.sin(a) * 6.5, 4.2, 0, Math.PI * 2);
        col.stroke();
      }
      col.fillStyle = centerHex;
      col.beginPath();
      col.arc(cx, cy, 2.2, 0, Math.PI * 2);
      col.fill();

      // Slight raised embroidery bump & metallic sheen
      col.globalAlpha = 1;
      bump.fillStyle = "#B8B8B8";
      bump.beginPath();
      bump.arc(cx, cy, 10, 0, Math.PI * 2);
      bump.fill();
      rough.fillStyle = "#686868";
      rough.beginPath();
      rough.arc(cx, cy, 10, 0, Math.PI * 2);
      rough.fill();
    }
  }

  return {
    map: configureTexture(cCol, true, 2),
    bumpMap: configureTexture(cBump, false, 2),
    roughnessMap: configureTexture(cRough, false, 2),
  };
}

/** Procedural eyeball texture with iris fibers, dark limbal ring & optional capillaries */
export function createEyeTexture(
  irisColor: string,
  irisDark: string,
  irisRadius = 0.22,
  bloodshot = false
): THREE.CanvasTexture {
  const S = 256;
  const [c, ctx] = makeCanvas(S, S);
  const cx = S / 2;
  const cy = S / 2;

  // Glossy slightly aged sclera
  const sg = ctx.createRadialGradient(cx, cy, 18, cx, cy, S * 0.52);
  sg.addColorStop(0, "#FFFDF7");
  sg.addColorStop(0.65, "#E8DFCF");
  sg.addColorStop(1, "#9B7B6B");
  ctx.fillStyle = sg;
  ctx.fillRect(0, 0, S, S);

  // Subtle red capillary veins
  if (bloodshot) {
    const rng = mulberry32(888);
    ctx.strokeStyle = "rgba(185, 28, 28, 0.55)";
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 16; i++) {
      const a = rng() * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * S * 0.44, cy + Math.sin(a) * S * 0.44);
      ctx.quadraticCurveTo(
        cx + Math.cos(a + 0.14) * S * 0.32,
        cy + Math.sin(a - 0.1) * S * 0.32,
        cx + Math.cos(a) * (S * irisRadius + 10),
        cy + Math.sin(a) * (S * irisRadius + 10)
      );
      ctx.stroke();
    }
  }

  // Iris disk + limbal ring
  const ir = S * irisRadius;
  const ig = ctx.createRadialGradient(cx, cy, ir * 0.22, cx, cy, ir);
  ig.addColorStop(0, irisColor);
  ig.addColorStop(0.75, irisDark);
  ig.addColorStop(1, "#0E0705");
  ctx.fillStyle = ig;
  ctx.beginPath();
  ctx.arc(cx, cy, ir, 0, Math.PI * 2);
  ctx.fill();

  // Radial iris striations
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    ctx.strokeStyle = i % 2 === 0 ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.28)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * ir * 0.42, cy + Math.sin(a) * ir * 0.42);
    ctx.lineTo(cx + Math.cos(a) * ir * 0.92, cy + Math.sin(a) * ir * 0.92);
    ctx.stroke();
  }

  // Deep pupil
  ctx.fillStyle = "#040202";
  ctx.beginPath();
  ctx.arc(cx, cy, ir * 0.45, 0, Math.PI * 2);
  ctx.fill();

  return configureTexture(c, true);
}

/** Procedural vertical fibrous hair strand texture */
export function createHairTextures(baseHex: string, sheenHex: string): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const W = 256;
  const H = 256;
  const [cCol, col] = makeCanvas(W, H);
  const [cBump, bump] = makeCanvas(W, H);
  const rng = mulberry32(555);

  col.fillStyle = baseHex;
  col.fillRect(0, 0, W, H);
  bump.fillStyle = "#505050";
  bump.fillRect(0, 0, W, H);

  for (let x = 0; x < W; x += 2) {
    const b = rng();
    col.strokeStyle = b > 0.78 ? sheenHex : baseHex;
    col.globalAlpha = 0.55 + b * 0.4;
    col.lineWidth = 1 + rng() * 1.4;
    col.beginPath();
    col.moveTo(x, 0);
    col.bezierCurveTo(x + (rng() - 0.5) * 6, 85, x + (rng() - 0.5) * 6, 170, x, H);
    col.stroke();

    const bv = Math.floor(70 + b * 170);
    bump.strokeStyle = `rgb(${bv},${bv},${bv})`;
    bump.lineWidth = 1.6;
    bump.beginPath();
    bump.moveTo(x, 0);
    bump.lineTo(x, H);
    bump.stroke();
  }
  col.globalAlpha = 1;

  return {
    map: configureTexture(cCol, true),
    bumpMap: configureTexture(cBump, false),
  };
}

/** Procedural cracked dark plaster wall backdrop textures */
export function createCrackedWallTextures(baseHex: string): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const S = 512;
  const [cCol, col] = makeCanvas(S, S);
  const [cBump, bump] = makeCanvas(S, S);
  const rng = mulberry32(777);

  col.fillStyle = baseHex;
  col.fillRect(0, 0, S, S);
  bump.fillStyle = "#808080";
  bump.fillRect(0, 0, S, S);

  for (let i = 0; i < 650; i++) {
    const x = rng() * S;
    const y = rng() * S;
    const r = 8 + rng() * 34;
    const g = col.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, i % 2 === 0 ? "rgba(0,0,0,0.22)" : "rgba(255,220,180,0.06)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    col.fillStyle = g;
    col.beginPath();
    col.arc(x, y, r, 0, Math.PI * 2);
    col.fill();
  }

  // Branching plaster cracks
  for (let k = 0; k < 5; k++) {
    let x = rng() * S;
    let y = rng() * S * 0.4;
    col.strokeStyle = "rgba(8,4,3,0.78)";
    col.lineWidth = 2.4;
    bump.strokeStyle = "#181818";
    bump.lineWidth = 3.2;
    col.beginPath();
    bump.beginPath();
    col.moveTo(x, y);
    bump.moveTo(x, y);
    for (let s = 0; s < 10; s++) {
      x += (rng() - 0.5) * 44;
      y += 28 + rng() * 28;
      col.lineTo(x, y);
      bump.lineTo(x, y);
    }
    col.stroke();
    bump.stroke();
  }

  return {
    map: configureTexture(cCol, true),
    bumpMap: configureTexture(cBump, false),
  };
}

/** Procedural soft layered volumetric mist/fog texture for depth billboards */
export function createFogSpriteTexture(rgb = "180, 198, 224", seed = 91): THREE.CanvasTexture {
  const S = 512;
  const [c, ctx] = makeCanvas(S, S);
  const rng = mulberry32(seed);
  ctx.clearRect(0, 0, S, S);

  for (let i = 0; i < 42; i++) {
    const x = S * (0.18 + rng() * 0.64);
    const y = S * (0.25 + rng() * 0.52);
    const r = 64 + rng() * 145;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const a = 0.045 + rng() * 0.055;
    g.addColorStop(0, `rgba(${rgb}, ${a})`);
    g.addColorStop(0.55, `rgba(${rgb}, ${a * 0.45})`);
    g.addColorStop(1, `rgba(${rgb}, 0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

/** Procedural soft glowing bokeh / dust / ember particle texture */
export function createGlowDotTexture(rgb = "255, 224, 150"): THREE.CanvasTexture {
  const S = 64;
  const [c, ctx] = makeCanvas(S, S);
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
  g.addColorStop(0, `rgba(255, 255, 255, 0.95)`);
  g.addColorStop(0.3, `rgba(${rgb}, 0.65)`);
  g.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

/** Simple tinted clay-skin PBR texture generator for Family / Animated / Lyrics casts */
export function createCustomSkinTextures(
  baseHex: string,
  blushHex = "rgba(148, 56, 44, 0.22)",
  lipHex = "#9A3434",
  opts: { bindi?: boolean; mustache?: boolean; wrinkles?: boolean; seed?: number } = {}
): PBRTextureSet {
  const W = 512;
  const H = 512;
  const [cCol, col] = makeCanvas(W, H);
  const [cBump, bump] = makeCanvas(W, H);
  const [cRough, rough] = makeCanvas(W, H);
  const rng = mulberry32(opts.seed ?? 314);

  col.fillStyle = baseHex;
  col.fillRect(0, 0, W, H);
  bump.fillStyle = "#808080";
  bump.fillRect(0, 0, W, H);
  rough.fillStyle = "#A8A8A8";
  rough.fillRect(0, 0, W, H);

  // Subtle clay mottling + pores
  for (let i = 0; i < 280; i++) {
    const x = rng() * W;
    const y = rng() * H;
    const r = 10 + rng() * 34;
    const g = col.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, i % 2 === 0 ? "rgba(0,0,0,0.06)" : "rgba(255,240,220,0.07)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    col.fillStyle = g;
    col.beginPath();
    col.arc(x, y, r, 0, Math.PI * 2);
    col.fill();
  }
  for (let i = 0; i < 2400; i++) {
    const x = rng() * W;
    const y = rng() * H;
    const v = rng() > 0.5 ? 108 : 148;
    bump.fillStyle = `rgba(${v},${v},${v},0.18)`;
    bump.fillRect(x, y, 1.5, 1.5);
  }

  // Soft cheek warmth
  for (const cx of [196, 316]) {
    const cg = col.createRadialGradient(cx, 282, 4, cx, 282, 38);
    cg.addColorStop(0, blushHex);
    cg.addColorStop(1, "rgba(0,0,0,0)");
    col.fillStyle = cg;
    col.beginPath();
    col.arc(cx, 282, 38, 0, Math.PI * 2);
    col.fill();
  }

  // Glossy nose/forehead highlight
  const ng = rough.createRadialGradient(256, 260, 2, 256, 260, 48);
  ng.addColorStop(0, "#4E4E4E");
  ng.addColorStop(1, "rgba(168,168,168,0)");
  rough.fillStyle = ng;
  rough.beginPath();
  rough.arc(256, 260, 48, 0, Math.PI * 2);
  rough.fill();

  if (opts.wrinkles) {
    for (let i = 0; i < 3; i++) {
      const y = 172 + i * 11;
      col.strokeStyle = "rgba(72,38,22,0.36)";
      col.lineWidth = 2;
      col.beginPath();
      col.moveTo(216, y);
      col.quadraticCurveTo(256, y - 5, 296, y);
      col.stroke();
      bump.strokeStyle = "rgba(45,45,45,0.58)";
      bump.lineWidth = 2.4;
      bump.stroke();
    }
  }

  if (opts.mustache) {
    col.fillStyle = "#CBD5E1";
    col.beginPath();
    col.moveTo(218, 308);
    col.quadraticCurveTo(256, 288, 294, 308);
    col.quadraticCurveTo(256, 316, 218, 308);
    col.fill();
  }

  // Lips
  col.fillStyle = lipHex;
  col.beginPath();
  col.ellipse(256, 326, 22, 6.5, 0, 0, Math.PI * 2);
  col.fill();
  rough.fillStyle = "#484848";
  rough.beginPath();
  rough.ellipse(256, 326, 22, 6.5, 0, 0, Math.PI * 2);
  rough.fill();

  if (opts.bindi) {
    col.fillStyle = "#DC2626";
    col.beginPath();
    col.arc(256, 192, 5.8, 0, Math.PI * 2);
    col.fill();
  }

  return {
    map: configureTexture(cCol, true),
    bumpMap: configureTexture(cBump, false),
    roughnessMap: configureTexture(cRough, false),
  };
}

/** Procedural solid woven cloth (kurta / suit / cotton) PBR textures */
export function createWovenClothTextures(baseHex: string, stripeHex?: string): PBRTextureSet {
  const S = 256;
  const [cCol, col] = makeCanvas(S, S);
  const [cBump, bump] = makeCanvas(S, S);
  const [cRough, rough] = makeCanvas(S, S);

  col.fillStyle = baseHex;
  col.fillRect(0, 0, S, S);
  bump.fillStyle = "#808080";
  bump.fillRect(0, 0, S, S);
  rough.fillStyle = "#CECECE";
  rough.fillRect(0, 0, S, S);

  for (let y = 0; y < S; y += 3) {
    bump.fillStyle = y % 6 === 0 ? "rgba(155,155,155,0.45)" : "rgba(105,105,105,0.45)";
    bump.fillRect(0, y, S, 1.5);
  }
  for (let x = 0; x < S; x += 3) {
    bump.fillStyle = x % 6 === 0 ? "rgba(148,148,148,0.35)" : "rgba(110,110,110,0.35)";
    bump.fillRect(x, 0, 1.5, S);
  }
  if (stripeHex) {
    col.fillStyle = stripeHex;
    col.globalAlpha = 0.25;
    for (let x = 0; x < S; x += 32) {
      col.fillRect(x, 0, 6, S);
    }
    col.globalAlpha = 1;
  }

  return {
    map: configureTexture(cCol, true, 2),
    bumpMap: configureTexture(cBump, false, 2),
    roughnessMap: configureTexture(cRough, false, 2),
  };
}
