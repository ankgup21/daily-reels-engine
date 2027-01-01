import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { HorrorPuppet3D } from "./components/three/HorrorPuppet3D";
import { createCrackedWallTextures, SkinVariant } from "./components/three/proceduralTextures";

const CrackedBackdropPlane: React.FC<{ color: string; position: [number, number, number] }> = ({
  color,
  position,
}) => {
  const wall = useMemo(() => createCrackedWallTextures(color), [color]);
  return (
    <mesh position={position} receiveShadow>
      <planeGeometry args={[18, 11]} />
      <meshStandardMaterial
        map={wall.map}
        bumpMap={wall.bumpMap}
        bumpScale={0.14}
        roughness={0.94}
      />
    </mesh>
  );
};

export const Horror3DShowcase: React.FC = () => {
  const { width, height } = useVideoConfig();

  const lineup: Array<{
    variant: SkinVariant;
    x: number;
    label: string;
    sub: string;
  }> = [
    { variant: "malti", x: -3.95, label: "Malti", sub: "Haunted Bride · Procedural Clay" },
    { variant: "husband", x: -1.32, label: "Husband", sub: "2:00 AM POV · Chiaroscuro" },
    { variant: "aged", x: 1.32, label: "Choodi Wali", sub: "Elder · Glass Bangle Rack" },
    { variant: "suman", x: 3.95, label: "Suman", sub: "Doorway · Uncanny Stare" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#080404" }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ position: [0, 0.18, 10.1], fov: 35 }}
      >
        <color attach="background" args={["#0A0505"]} />
        <fog attach="fog" args={["#0A0505", 10, 22]} />

        {/* Soft front bounce fill so eye sockets show glossy sclera clearly */}
        <ambientLight intensity={0.46} color="#583430" />
        {/* Warm oil-lamp amber key light casting real sculpted shadows */}
        <directionalLight
          position={[5.5, 4.2, 6.5]}
          intensity={2.5}
          color="#FFD5A6"
          castShadow
        />
        {/* Cold moonlight blue rim light slicing left edges */}
        <directionalLight position={[-6.5, 2.2, 0.5]} intensity={1.85} color="#8EA8F2" />
        {/* Eerie crimson horror under-bounce */}
        <pointLight position={[0, -3.5, 4.5]} intensity={1.35} color="#B91C1C" distance={16} />

        {/* Cracked plaster 3D studio backdrop */}
        <CrackedBackdropPlane color="#2D1512" position={[0, 0, -2.6]} />

        {lineup.map((item) => (
          <HorrorPuppet3D
            key={item.variant}
            variant={item.variant}
            position={[item.x, 0.12, 0]}
            rotation={[0.04, item.x * -0.04, 0]}
            scale={0.96}
          />
        ))}
      </ThreeCanvas>

      {/* Clean studio header overlay */}
      <div
        style={{
          position: "absolute",
          top: 30,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
      >
        <div style={{ color: "#F59E0B", fontSize: 20, fontWeight: 800, letterSpacing: 4 }}>
          100% PURE-CODE 3D PROCEDURAL MODELING + PBR CANVAS TEXTURES
        </div>
        <div style={{ color: "#FFFFFF", fontSize: 40, fontWeight: 900, marginTop: 4 }}>
          Vertex-Sculpted Three.js Clay Puppets (Zero Images / Zero External Models)
        </div>
      </div>

      {/* Bottom character labels */}
      <div
        style={{
          position: "absolute",
          left: 90,
          right: 90,
          bottom: 34,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
      >
        {lineup.map((item) => (
          <div key={item.variant} style={{ width: 320, textAlign: "center" }}>
            <div style={{ color: "#FEF08A", fontSize: 28, fontWeight: 900 }}>{item.label}</div>
            <div style={{ color: "#CBD5E1", fontSize: 18, marginTop: 2 }}>{item.sub}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
