import React, { useMemo } from "react";
import * as THREE from "three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { createFogSpriteTexture, createGlowDotTexture } from "./proceduralTextures";

/**
 * Reusable pure-code 3D atmospheric fog banks + drifting dust/ember motes
 * + volumetric diagonal light cone beams (100% frame-driven, zero useFrame!).
 */
export const VolumetricFogLayer: React.FC<{
  rgb?: string;
  opacity?: number;
  z?: number;
  y?: number;
  scale?: [number, number, number];
  seed?: number;
}> = ({ rgb = "175, 195, 224", opacity = 0.72, z = -1.2, y = -1.8, scale = [18, 6.5, 1], seed = 91 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const fogTex = useMemo(() => createFogSpriteTexture(rgb, seed), [rgb, seed]);

  return (
    <group>
      <mesh position={[-1.4 + Math.sin(t * 0.25) * 0.6, y, z]} scale={scale}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={fogTex}
          transparent
          opacity={opacity}
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </mesh>
      <mesh position={[1.6 - Math.cos(t * 0.22) * 0.6, y - 0.55, z + 1.9]} scale={[scale[0] * 0.9, scale[1] * 0.78, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={fogTex}
          transparent
          opacity={opacity * 0.58}
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </mesh>
    </group>
  );
};

export const FloatingDustMotes: React.FC<{
  rgb?: string;
  count?: number;
  spreadX?: number;
  spreadY?: number;
  size?: number;
}> = ({ rgb = "255, 224, 150", count = 75, spreadX = 12, spreadY = 6.5, size = 0.16 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const dotTex = useMemo(() => createGlowDotTexture(rgb), [rgb]);
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: (((i * 97 + 13) % 1000) / 1000 - 0.5) * spreadX,
        y: (((i * 193 + 47) % 1000) / 1000 - 0.5) * spreadY,
        z: (((i * 61 + 29) % 1000) / 1000 - 0.5) * 4.5 + 1.2,
        sp: 0.18 + (i % 5) * 0.08,
        ph: i * 0.7,
      })),
    [count, spreadX, spreadY]
  );

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    seeds.forEach((s, i) => {
      arr[i * 3] = s.x + Math.sin(t * s.sp + s.ph) * 0.25;
      arr[i * 3 + 1] = ((s.y + t * s.sp * 0.35 + spreadY / 2) % spreadY) - spreadY / 2;
      arr[i * 3 + 2] = s.z;
    });
    return arr;
  }, [count, seeds, spreadY, t]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={dotTex}
        size={size}
        transparent
        opacity={0.78}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

function makeSoftBeamTexture(): THREE.CanvasTexture {
  const S = 512;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d")!;
  ctx.clearRect(0, 0, S, S);
  const g = ctx.createRadialGradient(S * 0.5, S * 0.08, 8, S * 0.5, S * 0.35, S * 0.56);
  g.addColorStop(0, "rgba(255,255,255,0.55)");
  g.addColorStop(0.42, "rgba(255,255,255,0.18)");
  g.addColorStop(0.75, "rgba(255,255,255,0.04)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

export const VolumetricLightShaft: React.FC<{
  position: [number, number, number];
  rotationZ?: number;
  color?: string;
  opacity?: number;
  radiusBottom?: number;
  height?: number;
}> = ({
  position,
  rotationZ = 0,
  color = "#FFD89E",
  opacity = 0.24,
  radiusBottom = 5.4,
  height = 10,
}) => {
  const tex = useMemo(() => makeSoftBeamTexture(), []);
  return (
    <mesh position={position} rotation={[0, 0, rotationZ]}>
      <planeGeometry args={[radiusBottom * 2.2, height]} />
      <meshBasicMaterial
        map={tex}
        color={color}
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
};
