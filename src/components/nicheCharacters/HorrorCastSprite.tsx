import React from "react";
import { AbsoluteFill } from "remotion";
import {
  DoorwayApparitionChar,
  MaskEntityChar,
  OldBangleWomanChar,
  TerrifiedManChar,
} from "./HorrorCharacters";

export type HorrorCastKey = "malti" | "husband" | "choodi_wali" | "suman";

export const HorrorCastSprite: React.FC<{ who: HorrorCastKey }> = ({ who }) => {
  return (
    <AbsoluteFill
      style={{
        background: "transparent",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        paddingBottom: 24,
      }}
    >
      {who === "malti" ? (
        <MaskEntityChar scale={2.5} />
      ) : who === "husband" ? (
        <TerrifiedManChar scale={2.5} />
      ) : who === "choodi_wali" ? (
        <OldBangleWomanChar scale={2.35} />
      ) : (
        <DoorwayApparitionChar scale={2.5} />
      )}
    </AbsoluteFill>
  );
};
