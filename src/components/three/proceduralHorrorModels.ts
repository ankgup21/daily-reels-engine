import * as THREE from "three";

/**
 * Real 3D Procedural Vertex-Sculpted Geometry Builders for Stop-Motion Clay Puppets.
 * Takes high-resolution parametric meshes and displaces every vertex using smooth
 * anatomical Gaussians (brow ridge, sunken orbital eye sockets, cheekbones,
 * sharp nose bridge + nostrils, hollow cheeks, chin, mouth cushion, cloth folds).
 */

export type HeadSculptOptions = {
  gauntness?: number;     // 0.7 - 1.3 (higher = narrower hollow cheeks)
  chinLength?: number;    // 0.9 - 1.3
  noseProminence?: number; // 0.16 - 0.34
  socketDepth?: number;   // 0.12 - 0.24
  smileWidth?: number;    // 0 = neutral, >0 = uncanny grin lift
};

function gauss2(dx: number, dy: number, sx: number, sy: number): number {
  return Math.exp(-(dx * dx) / (2 * sx * sx) - (dy * dy) / (2 * sy * sy));
}

export function buildSculptedHeadGeometry(opts: HeadSculptOptions = {}): THREE.BufferGeometry {
  const {
    gauntness = 1.0,
    chinLength = 1.12,
    noseProminence = 0.24,
    socketDepth = 0.18,
    smileWidth = 0,
  } = opts;

  const geo = new THREE.SphereGeometry(0.95, 72, 56);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Base elongated skull proportion
    y *= 1.20;
    x *= 0.84;
    z *= 0.92;

    // Sculpt narrower gaunt jaw/chin below y = 0
    if (y < 0.05) {
      const t = Math.min(1, Math.abs(y - 0.05) / 1.15);
      x *= 1 - 0.38 * Math.pow(t, 1.35) * gauntness;
      y -= t * 0.14 * (chinLength - 1);
      z *= 1 - 0.16 * t;
    }

    // Only displace front face (+Z)
    if (z > 0.08) {
      const fMask = Math.min(1, (z - 0.08) / 0.45);

      // Prominent brow ridge overhanging eye sockets
      const brow = 0.085 * gauss2(x, y - 0.32, 0.44, 0.11);

      // Deep physical orbital eye sockets (casts real 3D shadows!)
      const socketL = socketDepth * gauss2(x + 0.30, y - 0.11, 0.19, 0.15);
      const socketR = socketDepth * gauss2(x - 0.30, y - 0.11, 0.19, 0.15);

      // Prominent sculpted nose bridge + sharp tip + flared nostrils
      const noseBridge = noseProminence * 0.72 * gauss2(x, y + 0.02, 0.085, 0.24);
      const noseTip = noseProminence * 1.15 * gauss2(x, y + 0.22, 0.095, 0.095);
      const nostrilL = noseProminence * 0.32 * gauss2(x + 0.10, y + 0.25, 0.055, 0.055);
      const nostrilR = noseProminence * 0.32 * gauss2(x - 0.10, y + 0.25, 0.055, 0.055);

      // Sharp cheekbones
      const cheekL = 0.11 * gauss2(x + 0.42, y + 0.12, 0.20, 0.15);
      const cheekR = 0.11 * gauss2(x - 0.42, y + 0.12, 0.20, 0.15);

      // Hollow sunken lower cheeks (classic stop-motion horror gauntness)
      const hollowL = 0.12 * gauntness * gauss2(x + 0.40, y + 0.44, 0.18, 0.22);
      const hollowR = 0.12 * gauntness * gauss2(x - 0.40, y + 0.44, 0.18, 0.22);

      // Lips cushion + carved mouth groove
      const lipMound = 0.075 * gauss2(x, y + 0.56, 0.22, 0.085);
      const mouthGroove = 0.045 * gauss2(x, y + 0.56 - Math.abs(x) * smileWidth, 0.20, 0.024);

      // Chin bump
      const chin = 0.09 * gauss2(x, y + 0.86, 0.17, 0.12);

      z += fMask * (brow - socketL - socketR + noseBridge + noseTip + nostrilL + nostrilR + cheekL + cheekR - hollowL - hollowR + lipMound - mouthGroove + chin);
    }

    pos.setXYZ(i, x, y, z);
  }

  // Explicitly project spherical UVs so front face (+Z) maps EXACTLY to (u=0.5, v=0.5)
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vy = pos.getY(i);
    const vz = pos.getZ(i);
    const len = Math.hypot(vx, vy, vz) || 1;
    const u = 0.5 + Math.atan2(vx, vz) / (2 * Math.PI);
    const v = 0.5 + Math.asin(Math.max(-1, Math.min(1, vy / len))) / Math.PI;
    uv.setXY(i, u, v);
  }
  uv.needsUpdate = true;

  geo.computeVertexNormals();
  return geo;
}

/**
 * Draped saree hood shell arching tightly over skull and flaring smoothly over shoulders.
 */
export function buildSareeHoodGeometry(): THREE.BufferGeometry {
  // Wrap left side -> back (-Z) -> right side, leaving front face (+Z) open!
  const geo = new THREE.SphereGeometry(1.16, 48, 36, Math.PI * 0.86, Math.PI * 1.28, 0, Math.PI * 0.72);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    y *= 1.15;
    if (y < 0.05) {
      const t = Math.min(1, Math.abs(y - 0.05) / 1.1);
      x *= 1 + 0.28 * t;
      z *= 1 + 0.16 * t;
    }
    const wave = 0.03 * Math.sin(x * 7.2 + y * 3.0) + 0.02 * Math.cos(y * 6.0);
    x += wave * (x >= 0 ? 1 : -1) * 0.45;
    z += wave * 0.4;

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Gold-trimmed folded inner pallu lip curving organically down into sloping shoulders.
 */
export function buildHoodTrimCurve(): THREE.TubeGeometry {
  const pts = [
    new THREE.Vector3(-1.18, -1.26, 0.36),
    new THREE.Vector3(-0.96, -0.45, 0.44),
    new THREE.Vector3(-0.88, 0.34, 0.48),
    new THREE.Vector3(-0.58, 1.04, 0.36),
    new THREE.Vector3(0.0, 1.22, 0.30),
    new THREE.Vector3(0.58, 1.04, 0.36),
    new THREE.Vector3(0.88, 0.34, 0.48),
    new THREE.Vector3(0.96, -0.45, 0.44),
    new THREE.Vector3(1.18, -1.26, 0.36),
  ];
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, 56, 0.056, 12, false);
}

/**
 * Smooth rounded draped shoulder-to-chest torso via LatheGeometry (zero sharp flat cutoff!).
 */
export function buildDrapedTorsoGeometry(): THREE.BufferGeometry {
  const profile = [
    new THREE.Vector2(1.66, -1.18),
    new THREE.Vector2(1.52, -0.42),
    new THREE.Vector2(1.38, 0.16),
    new THREE.Vector2(1.18, 0.56),
    new THREE.Vector2(0.88, 0.84),
    new THREE.Vector2(0.56, 1.02),
    new THREE.Vector2(0.32, 1.12),
    new THREE.Vector2(0.01, 1.15),
  ];
  const geo = new THREE.LatheGeometry(profile, 56);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    z *= 0.60;
    // Soft diagonal saree drape folds across chest
    const fold = 0.048 * Math.sin((x + y * 0.8) * 5.6);
    z += fold * (z > 0 ? 1 : 0.35);
    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}
