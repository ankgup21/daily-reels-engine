import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { HorrorPuppet3D } from "./HorrorPuppet3D";
import { SkinVariant } from "./proceduralTextures";

export type PuppetMood = "amber" | "moon" | "fire" | "crimson";

export const HorrorPuppet3DSprite: React.FC<{
  variant: SkinVariant;
  mood: PuppetMood;
  yaw?: number;
}> = ({ variant, mood, yaw = 0 }) => {
  const { width, height } = useVideoConfig();

  const keyColor =
    mood === "moon"
      ? "#A5BDF8"
      : mood === "fire"
        ? "#FF9E44"
        : mood === "crimson"
          ? "#F87171"
          : "#FFCF96";
  const keyPos: [number, number, number] =
    mood === "moon" ? [-5.2, 3.0, 4.5] : [4.8, 3.4, 5.2];
  const rimColor =
    mood === "fire"
      ? "#FF5722"
      : mood === "crimson"
        ? "#93C5FD"
        : "#7E9EF0";
  const rimPos: [number, number, number] =
    mood === "moon" ? [5.4, 1.8, -1.5] : [-5.8, 2.2, -1.2];
  const underColor =
    mood === "fire"
      ? "#FF4500"
      : mood === "crimson"
        ? "#DC2626"
        : mood === "moon"
          ? "#1E3A8A"
          : "#7F1D1D";

  return (
    <AbsoluteFill style={{ backgroundColor: "transparent" }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
        camera={{ position: [0, 0.25, 5.9], fov: 36 }}
      >
        <ambientLight intensity={mood === "moon" ? 0.16 : 0.24} color="#3B2324" />
        <directionalLight position={keyPos} intensity={2.6} color={keyColor} castShadow />
        <directionalLight position={rimPos} intensity={2.1} color={rimColor} />
        <pointLight
          position={[0, -3.2, 3.6]}
          intensity={mood === "fire" ? 4.2 : 1.7}
          color={underColor}
          distance={14}
        />
        <HorrorPuppet3D
          variant={variant}
          position={[0, variant === "aged" ? -0.15 : 0.20, 0]}
          rotation={[0.04, yaw, 0]}
          scale={variant === "aged" ? 0.96 : 1.08}
        />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
