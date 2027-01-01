import React from "react";
import { AbsoluteFill } from "remotion";
import { AnanyaChar, DadajiChar, MaaChar, ShadowChildChar } from "./components/nicheCharacters/FamilyCharacters";
import { BossChar, KavyaChar, NakulChar, TanyaChar } from "./components/nicheCharacters/AnimatedCharacters";
import { DoorwayApparitionChar, MaskEntityChar, OldBangleWomanChar, TerrifiedManChar } from "./components/nicheCharacters/HorrorCharacters";
import { NoirGirlChar, SkyBoyChar, SkyGirlChar, VoxelRapHeroChar } from "./components/nicheCharacters/LyricsCharacters";

const Card: React.FC<{ name: string; role: string; bg: string; children: React.ReactNode }> = ({
  name,
  role,
  bg,
  children,
}) => (
  <div
    style={{
      flex: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "16px 12px 14px",
      borderRadius: 22,
      background: bg,
      border: "2px solid rgba(255,255,255,0.16)",
      boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
      overflow: "hidden",
    }}
  >
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 300 }}>
      {children}
    </div>
    <div style={{ textAlign: "center", marginTop: 4 }}>
      <div style={{ color: "#FFFFFF", fontSize: 25, fontWeight: 800 }}>{name}</div>
      <div style={{ color: "#CBD5E1", fontSize: 17, marginTop: 2 }}>{role}</div>
    </div>
  </div>
);

export const CharacterSheetA: React.FC = () => (
  <AbsoluteFill
    style={{
      background: "linear-gradient(160deg, #0B1020 0%, #17192B 100%)",
      padding: "28px 48px",
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      display: "flex",
      flexDirection: "column",
      gap: 20,
    }}
  >
    <div style={{ textAlign: "center" }}>
      <div style={{ color: "#FACC15", fontSize: 20, fontWeight: 800, letterSpacing: 3 }}>
        PURE-CODE CHARACTER LINEUP · SHEET 1 / 2
      </div>
      <div style={{ color: "#FFFFFF", fontSize: 42, fontWeight: 900, marginTop: 4 }}>
        Family Mystery &amp; Animated Cartoon Cast
      </div>
    </div>

    {/* Row 1: Family Mystery */}
    <div style={{ display: "flex", gap: 20, flex: 1 }}>
      <Card name="Dadaji" role="Family · Stern / Key Holder" bg="linear-gradient(180deg, #2A1E17, #120D0A)">
        <DadajiChar mood="stern" scale={0.68} />
      </Card>
      <Card name="Maa Ji" role="Family · Worried / Elder" bg="linear-gradient(180deg, #2D161A, #120A0C)">
        <MaaChar mood="worried" scale={0.68} />
      </Card>
      <Card name="Ananya" role="Family · Shocked Lead" bg="linear-gradient(180deg, #2E2414, #120E08)">
        <AnanyaChar mood="shocked" scale={0.68} />
      </Card>
      <Card name="Shadow Child" role="Family · Midnight Ghost" bg="linear-gradient(180deg, #132238, #080E18)">
        <ShadowChildChar scale={0.72} />
      </Card>
    </div>

    {/* Row 2: Animated Cartoon Drama */}
    <div style={{ display: "flex", gap: 20, flex: 1 }}>
      <Card name="Nakul" role="Animated · Auditor Lead" bg="linear-gradient(180deg, #1E3A5F, #0F172A)">
        <NakulChar mood="talking" scale={0.66} />
      </Card>
      <Card name="Kavya" role="Animated · Strategist" bg="linear-gradient(180deg, #144336, #0A1F19)">
        <KavyaChar mood="smirk" scale={0.66} />
      </Card>
      <Card name="Tanya" role="Animated · Emotional Rival" bg="linear-gradient(180deg, #4C1D2E, #1E0B13)">
        <TanyaChar mood="sad" scale={0.66} />
      </Card>
      <Card name="Boss" role="Animated · Suit Authority" bg="linear-gradient(180deg, #292F3A, #101318)">
        <BossChar mood="neutral" scale={0.66} />
      </Card>
    </div>
  </AbsoluteFill>
);

export const CharacterSheetB: React.FC = () => (
  <AbsoluteFill
    style={{
      background: "linear-gradient(160deg, #0D0914 0%, #1B1226 100%)",
      padding: "28px 48px",
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      display: "flex",
      flexDirection: "column",
      gap: 20,
    }}
  >
    <div style={{ textAlign: "center" }}>
      <div style={{ color: "#FB7185", fontSize: 20, fontWeight: 800, letterSpacing: 3 }}>
        PURE-CODE CHARACTER LINEUP · SHEET 2 / 2
      </div>
      <div style={{ color: "#FFFFFF", fontSize: 42, fontWeight: 900, marginTop: 4 }}>
        Folk Horror &amp; 3 Lyric World Cast
      </div>
    </div>

    {/* Row 1: Folk Horror */}
    <div style={{ display: "flex", gap: 20, flex: 1 }}>
      <Card name="Mask Entity" role="Horror · Cracked Clay Hook" bg="linear-gradient(180deg, #3B0F0F, #120606)">
        <MaskEntityChar scale={0.68} />
      </Card>
      <Card name="Terrified Man" role="Horror · 2:00 AM POV" bg="linear-gradient(180deg, #1E242E, #0B0D11)">
        <TerrifiedManChar scale={0.68} />
      </Card>
      <Card name="Bangle Woman" role="Horror · Warning Elder" bg="linear-gradient(180deg, #1E2B22, #0A0F0C)">
        <OldBangleWomanChar scale={0.68} />
      </Card>
      <Card name="Door Shadow" role="Horror · Ajar Hallway" bg="linear-gradient(180deg, #422006, #140902)">
        <DoorwayApparitionChar scale={0.68} />
      </Card>
    </div>

    {/* Row 2: Lyrics 3 Distinct Styles */}
    <div style={{ display: "flex", gap: 20, flex: 1 }}>
      <Card name="Sky Girl" role="Lyrics · Sky Market" bg="linear-gradient(180deg, #1E255C, #0D1230)">
        <SkyGirlChar scale={0.68} />
      </Card>
      <Card name="Sky Boy" role="Lyrics · Sky Market" bg="linear-gradient(180deg, #272E6E, #0D1230)">
        <SkyBoyChar scale={0.68} />
      </Card>
      <Card name="Voxel Rap Hero" role="Lyrics · Sunburst Rap" bg="linear-gradient(180deg, #7C2D12, #260B0B)">
        <VoxelRapHeroChar scale={0.68} />
      </Card>
      <Card name="Noir Dancer" role="Lyrics · Sin City Color-Pop" bg="linear-gradient(180deg, #3F3F46, #18181B)">
        <NoirGirlChar scale={0.68} />
      </Card>
    </div>
  </AbsoluteFill>
);

export const HorrorCharacterSheet: React.FC = () => {
  const items = [
    {
      name: "Malti · Haunted Bride",
      sub: "horro-01.mp4 · Mask Reveal",
      bg: "radial-gradient(circle at 55% 32%, #4C1612 0%, #120504 78%)",
      el: <MaskEntityChar scale={1.55} />,
    },
    {
      name: "Husband · 2:00 AM POV",
      sub: "horro-01.mp4 · Chiaroscuro Split",
      bg: "radial-gradient(circle at 28% 36%, #24314A 0%, #07090F 78%)",
      el: <TerrifiedManChar scale={1.55} />,
    },
    {
      name: "Choodi Wali · Elder",
      sub: "horro-01.mp4 · Bangle Rack Warning",
      bg: "radial-gradient(circle at 50% 28%, #5E3F14 0%, #120C06 78%)",
      el: <OldBangleWomanChar scale={1.55} />,
    },
    {
      name: "Suman · Tilted Grin",
      sub: "horro-02.mp4 · Doorway Uncanny Stare",
      bg: "radial-gradient(circle at 60% 35%, #6B3110 0%, #120804 78%)",
      el: <DoorwayApparitionChar scale={1.55} />,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#070404",
        padding: "36px 40px",
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div style={{ color: "#F59E0B", fontSize: 20, fontWeight: 800, letterSpacing: 4 }}>
          UPGRADED 100% PURE-CODE CLAY-PUPPET HORROR CAST
        </div>
        <div style={{ color: "#FFFFFF", fontSize: 44, fontWeight: 900, marginTop: 4 }}>
          No Cartoon Outlines · Procedural Clay Grain · Chiaroscuro Rim Lighting
        </div>
      </div>

      <div style={{ display: "flex", gap: 22, flex: 1 }}>
        {items.map((item) => (
          <div
            key={item.name}
            style={{
              flex: 1,
              position: "relative",
              borderRadius: 24,
              background: item.bg,
              border: "2px solid rgba(255,255,255,0.14)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-end",
              boxShadow: "0 24px 60px rgba(0,0,0,0.65)",
            }}
          >
            {/* Subtle cracked wall vignette */}
            <svg width={440} height={860} viewBox="0 0 440 860" style={{ position: "absolute", inset: 0, opacity: 0.22 }}>
              <path d="M 80 0 L 104 160 L 62 320 L 118 480" stroke="#000" strokeWidth={5} fill="none" />
              <path d="M 360 40 L 328 220 L 380 390" stroke="#000" strokeWidth={4} fill="none" />
            </svg>
            <div style={{ position: "relative", top: 68, display: "flex", justifyContent: "center" }}>
              {item.el}
            </div>
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                padding: "36px 16px 22px",
                background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.92) 72%)",
                textAlign: "center",
              }}
            >
              <div style={{ color: "#FEF08A", fontSize: 26, fontWeight: 900 }}>{item.name}</div>
              <div style={{ color: "#CBD5E1", fontSize: 17, marginTop: 4 }}>{item.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
