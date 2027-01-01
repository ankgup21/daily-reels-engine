import React, { useMemo } from "react";
import * as THREE from "three";
import {
  buildDrapedTorsoGeometry,
  buildHoodTrimCurve,
  buildSareeHoodGeometry,
  buildSculptedHeadGeometry,
} from "./proceduralHorrorModels";
import {
  createEyeTexture,
  createFloralFabricTextures,
  createHairTextures,
  createSkinTextures,
  SkinVariant,
} from "./proceduralTextures";

export type HorrorPuppet3DProps = {
  variant: SkinVariant;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
};

/**
 * Full 3D Procedurally Modeled + PBR Canvas-Textured Clay-Puppet Horror Character.
 * Built 100% in code with Three.js: zero external models, zero external images.
 */
export const HorrorPuppet3D: React.FC<HorrorPuppet3DProps> = ({
  variant,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}) => {
  const resources = useMemo(() => {
    const isFemale = variant !== "husband";
    const headGeo = buildSculptedHeadGeometry({
      gauntness: variant === "husband" ? 1.2 : variant === "aged" ? 1.15 : 1.0,
      chinLength: variant === "aged" ? 1.18 : 1.12,
      noseProminence: variant === "husband" ? 0.30 : 0.24,
      socketDepth: variant === "husband" ? 0.22 : 0.18,
      smileWidth: variant === "suman" ? 0.36 : 0,
    });
    const skin = createSkinTextures(variant);

    const fabricPalette =
      variant === "malti"
        ? { base: "#5C1418", flower: "#CC9258", center: "#F3C98B", trim: "#D8AE68" }
        : variant === "aged"
          ? { base: "#3E5C45", flower: "#C8DEB4", center: "#E6F2D9", trim: "#E0BC82" }
          : variant === "suman"
            ? { base: "#9B1D5C", flower: "#F6C87D", center: "#FDE68A", trim: "#F6E299" }
            : { base: "#3A1416", flower: "#A3785C", center: "#D6B088", trim: "#6B423C" };

    const fabric = createFloralFabricTextures(
      fabricPalette.base,
      fabricPalette.flower,
      fabricPalette.center
    );
    const hoodGeo = buildSareeHoodGeometry();
    const trimGeo = buildHoodTrimCurve();
    const torsoGeo = buildDrapedTorsoGeometry();

    const eyeTex = createEyeTexture(
      variant === "aged"
        ? "#D0C898"
        : variant === "suman"
          ? "#C4CCB0"
          : "#82492B",
      variant === "aged" ? "#68623C" : variant === "suman" ? "#4E523A" : "#2D120A",
      variant === "suman" ? 0.13 : variant === "aged" ? 0.15 : 0.16,
      variant === "malti" || variant === "husband"
    );

    const hair = createHairTextures(
      variant === "aged" ? "#B8B09D" : "#110D0E",
      variant === "aged" ? "#FFFFFF" : "#4A4044"
    );

    // Curved 3D eyebrow tubes
    const browColor = variant === "aged" ? "#E2DBD0" : "#0D0A0B";
    const browLift = variant === "husband" ? 0.08 : 0.02;
    const makeBrow = (dir: -1 | 1) =>
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(dir * 0.14, 0.34 + browLift, 0.80),
          new THREE.Vector3(dir * 0.31, 0.42 + browLift, 0.83),
          new THREE.Vector3(dir * 0.49, 0.30, 0.72),
        ]),
        16,
        0.032,
        8,
        false
      );
    const browL = makeBrow(-1);
    const browR = makeBrow(1);

    // Sculpted 3D eye lash spikes for female puppets
    const lashColor = variant === "aged" ? "#EAE4D8" : "#090708";

    return {
      isFemale,
      headGeo,
      skin,
      fabric,
      fabricPalette,
      hoodGeo,
      trimGeo,
      torsoGeo,
      eyeTex,
      hair,
      browL,
      browR,
      browColor,
      lashColor,
    };
  }, [variant]);

  const headTiltZ = variant === "suman" ? -0.15 : variant === "aged" ? 0.02 : 0;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Draped floral saree / blanket rounded shoulders torso */}
      <mesh geometry={resources.torsoGeo} position={[0, -2.02, -0.05]} castShadow receiveShadow>
        <meshStandardMaterial
          map={resources.fabric.map}
          bumpMap={resources.fabric.bumpMap}
          bumpScale={0.05}
          roughnessMap={resources.fabric.roughnessMap}
          roughness={0.88}
        />
      </mesh>

      {/* Shaded neck connecting head seamlessly into rounded shoulders */}
      <mesh position={[0, -0.98, 0.0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.26, 0.34, 0.72, 24]} />
        <meshStandardMaterial
          color={variant === "suman" ? "#B89378" : variant === "aged" ? "#8E502E" : variant === "husband" ? "#6C6066" : "#AA6840"}
          roughness={0.78}
        />
      </mesh>

      {/* Tilted sculpted head assembly */}
      <group rotation={[0.04, 0, headTiltZ]}>
        {/* Main sculpted clay head */}
        <mesh geometry={resources.headGeo} castShadow receiveShadow>
          <meshStandardMaterial
            map={resources.skin.map}
            bumpMap={resources.skin.bumpMap}
            bumpScale={0.045}
            roughnessMap={resources.skin.roughnessMap}
            roughness={0.76}
            metalness={0.02}
          />
        </mesh>

        {/* Ears tucked gently */}
        {[-0.78, 0.78].map((ex, i) => (
          <mesh key={i} position={[ex, 0.04, 0.02]} scale={[0.22, 0.42, 0.32]} castShadow>
            <sphereGeometry args={[0.6, 18, 16]} />
            <meshStandardMaterial
              color={variant === "suman" ? "#C29C80" : variant === "aged" ? "#8E502E" : variant === "husband" ? "#7C747E" : "#B87248"}
              roughness={0.8}
            />
          </mesh>
        ))}

        {/* Glossy 3D eyeballs seated physically INSIDE the carved eye sockets! */}
        {[-0.29, 0.29].map((ex, i) => (
          <group key={i} position={[ex, 0.12, 0.72]}>
            <mesh rotation={[0, -Math.PI / 2, 0]} castShadow>
              <sphereGeometry args={[0.172, 32, 24]} />
              <meshPhysicalMaterial
                map={resources.eyeTex}
                roughness={0.04}
                clearcoat={1.0}
                clearcoatRoughness={0.03}
              />
            </mesh>
            {/* Individual arched 3D eyelashes */}
            {resources.isFemale &&
              Array.from({ length: 11 }, (_, li) => {
                const a = Math.PI * 0.18 + (li / 10) * Math.PI * 0.64;
                const lx = Math.cos(a) * 0.16;
                const ly = Math.sin(a) * 0.15;
                return (
                  <mesh
                    key={li}
                    position={[lx, ly + 0.03, 0.14]}
                    rotation={[0.45, 0, Math.cos(a) * -0.5]}
                  >
                    <coneGeometry args={[0.011, 0.09, 5]} />
                    <meshStandardMaterial color={resources.lashColor} roughness={0.65} />
                  </mesh>
                );
              })}
          </group>
        ))}

        {/* Curved 3D sculpted eyebrows */}
        <mesh geometry={resources.browL} castShadow>
          <meshStandardMaterial color={resources.browColor} roughness={0.78} />
        </mesh>
        <mesh geometry={resources.browR} castShadow>
          <meshStandardMaterial color={resources.browColor} roughness={0.78} />
        </mesh>

        {/* Textured parted fibrous 3D hair dome + side locks */}
        <mesh position={[0, 0.24, -0.06]} scale={[0.88, 1.02, 0.92]} castShadow>
          <sphereGeometry args={[0.98, 42, 32, 0, Math.PI * 2, 0, Math.PI * 0.44]} />
          <meshStandardMaterial
            map={resources.hair.map}
            bumpMap={resources.hair.bumpMap}
            bumpScale={0.07}
            roughness={0.68}
          />
        </mesh>
        {resources.isFemale && (
          <>
            {/* Flowing parted side hair wings tucked neatly inside hood */}
            <mesh position={[-0.64, 0.22, 0.16]} rotation={[0.06, 0.35, 0.28]} scale={[0.22, 0.78, 0.44]} castShadow>
              <sphereGeometry args={[0.82, 24, 20]} />
              <meshStandardMaterial
                map={resources.hair.map}
                bumpMap={resources.hair.bumpMap}
                bumpScale={0.08}
                roughness={0.68}
              />
            </mesh>
            <mesh position={[0.64, 0.22, 0.16]} rotation={[0.06, -0.35, -0.28]} scale={[0.22, 0.78, 0.44]} castShadow>
              <sphereGeometry args={[0.82, 24, 20]} />
              <meshStandardMaterial
                map={resources.hair.map}
                bumpMap={resources.hair.bumpMap}
                bumpScale={0.08}
                roughness={0.68}
              />
            </mesh>

            {/* Draped floral saree hood + gold trim rim */}
            <mesh geometry={resources.hoodGeo} position={[0, 0.12, -0.06]} castShadow receiveShadow>
              <meshStandardMaterial
                map={resources.fabric.map}
                bumpMap={resources.fabric.bumpMap}
                bumpScale={0.05}
                roughnessMap={resources.fabric.roughnessMap}
                roughness={0.86}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh geometry={resources.trimGeo} position={[0, 0.08, -0.08]} castShadow>
              <meshStandardMaterial
                color={resources.fabricPalette.trim}
                roughness={0.42}
                metalness={0.35}
              />
            </mesh>
          </>
        )}

        {/* Hanging 3D glossy glass bangle rack for Choodi Wali */}
        {variant === "aged" && (
          <group position={[0, 1.56, 0.18]}>
            {Array.from({ length: 16 }, (_, i) => {
              const col = i < 6 ? "#16A34A" : i < 11 ? "#DB2777" : "#0284C7";
              return (
                <mesh key={i} position={[-1.08 + i * 0.145, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                  <torusGeometry args={[0.32, 0.036, 12, 28]} />
                  <meshPhysicalMaterial
                    color={col}
                    roughness={0.1}
                    metalness={0.12}
                    clearcoat={1.0}
                    clearcoatRoughness={0.05}
                  />
                </mesh>
              );
            })}
          </group>
        )}
      </group>
    </group>
  );
};
