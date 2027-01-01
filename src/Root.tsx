import React from "react";
import { Composition, Still } from "remotion";
import {
  getReelDurationInFrames,
  ReelComposition,
  ReelData,
} from "./ReelComposition";
import {
  getLyricDurationInFrames,
  LyricData,
  LyricVideo,
} from "./LyricVideo";
import {
  getRobloxLyricDurationInFrames,
  RobloxLyricData,
  RobloxLyricVideo,
} from "./RobloxLyricVideo";
import {
  getSkyMarketDurationInFrames,
  SkyMarketData,
  SkyMarketLyric,
} from "./SkyMarketLyric";
import {
  getVoxelRapDurationInFrames,
  VoxelRapData,
  VoxelRapLyric,
} from "./VoxelRapLyric";
import {
  getNoirVoxelDurationInFrames,
  NoirVoxelData,
  NoirVoxelLyric,
} from "./NoirVoxelLyric";
import {
  FamilyMysteryData,
  FamilyMysteryReel,
  getFamilyMysteryDurationInFrames,
} from "./FamilyMysteryReel";
import {
  AnimatedDramaData,
  AnimatedDramaReel,
  getAnimatedDramaDurationInFrames,
} from "./AnimatedDramaReel";
import {
  getHorrorReelDurationInFrames,
  HorrorReel,
  HorrorReelData,
} from "./HorrorReel";
import { CharacterSheetA, HorrorCharacterSheet } from "./CharacterShowcase";
import { HorrorCastSprite } from "./components/nicheCharacters/HorrorCastSprite";
import { HorrorPuppet3DSprite } from "./components/three/HorrorPuppet3DSprite";
import { Horror3DShowcase } from "./Horror3DShowcase";
import { SeriesReel, SeriesReelProps } from "./SeriesReel";
import { HorrorSeriesReel } from "./HorrorSeriesReel";
import { DadajiAlmariReel } from "./DadajiAlmariReel";
import { MythologyReel, NewYearReelProps } from "./MythologyReel";
import { NewYearMidnightReel } from "./NewYearMidnightReel";
import { ShyamPujaReel } from "./ShyamPujaReel";
import { ShivPujaReel } from "./ShivPujaReel";
import {
  getStoryReelDurationInFrames,
  StoryReel,
  StoryReelData,
} from "./StoryReel";
import rawReelData from "./data/reelData.json";
import rawLyricData from "./data/lyricData.json";
import rawRobloxLyricData from "./data/robloxLyricData.json";
import rawSkyMarketData from "./data/skyMarketLyricData.json";
import rawVoxelRapData from "./data/voxelRapLyricData.json";
import rawNoirVoxelData from "./data/noirVoxelLyricData.json";
import rawFamilyMysteryData from "./data/familyMysteryData.json";
import rawAnimatedDramaData from "./data/animatedDramaData.json";
import rawHorrorReelData from "./data/horrorReelData.json";
import rawStoryReelData from "./data/storyReelData.json";

const reelData = rawReelData as ReelData;
const lyricData = rawLyricData as LyricData;
const robloxLyricData = rawRobloxLyricData as RobloxLyricData;
const skyMarketData = rawSkyMarketData as SkyMarketData;
const voxelRapData = rawVoxelRapData as VoxelRapData;
const noirVoxelData = rawNoirVoxelData as NoirVoxelData;
const familyMysteryData = rawFamilyMysteryData as FamilyMysteryData;
const animatedDramaData = rawAnimatedDramaData as AnimatedDramaData;
const horrorReelData = rawHorrorReelData as HorrorReelData;
const storyReelData = rawStoryReelData as StoryReelData;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Lyrics Niche — 3 Distinct Pure-Code Reference Styles */}
      <Composition
        id="SkyMarketLyric"
        component={SkyMarketLyric}
        durationInFrames={getSkyMarketDurationInFrames(skyMarketData)}
        fps={skyMarketData.fps || 30}
        width={skyMarketData.width || 1080}
        height={skyMarketData.height || 1920}
        defaultProps={skyMarketData}
      />
      <Composition
        id="VoxelRapLyric"
        component={VoxelRapLyric}
        durationInFrames={getVoxelRapDurationInFrames(voxelRapData)}
        fps={voxelRapData.fps || 30}
        width={voxelRapData.width || 1080}
        height={voxelRapData.height || 1920}
        defaultProps={voxelRapData}
      />
      <Composition
        id="NoirVoxelLyric"
        component={NoirVoxelLyric}
        durationInFrames={getNoirVoxelDurationInFrames(noirVoxelData)}
        fps={noirVoxelData.fps || 30}
        width={noirVoxelData.width || 1080}
        height={noirVoxelData.height || 1920}
        defaultProps={noirVoxelData}
      />

      {/* Family Mystery Niche (multi-story, not just Saas-Bahu) */}
      <Composition
        id="FamilyMysteryReel"
        component={FamilyMysteryReel}
        durationInFrames={getFamilyMysteryDurationInFrames(familyMysteryData)}
        fps={familyMysteryData.fps || 30}
        width={familyMysteryData.width || 1080}
        height={familyMysteryData.height || 1920}
        defaultProps={familyMysteryData}
      />

      {/* Animated Cartoon Drama Niche */}
      <Composition
        id="AnimatedDramaReel"
        component={AnimatedDramaReel}
        durationInFrames={getAnimatedDramaDurationInFrames(animatedDramaData)}
        fps={animatedDramaData.fps || 30}
        width={animatedDramaData.width || 1080}
        height={animatedDramaData.height || 1920}
        defaultProps={animatedDramaData}
      />

      {/* Folk Horror Niche */}
      <Composition
        id="HorrorReel"
        component={HorrorReel}
        durationInFrames={getHorrorReelDurationInFrames(horrorReelData)}
        fps={horrorReelData.fps || 30}
        width={horrorReelData.width || 1080}
        height={horrorReelData.height || 1920}
        defaultProps={horrorReelData}
      />

      {/* Bespoke Devotional Guides: Khatu Shyam Baba & Shiv Ji (1 Jan 2027) */}
      <Composition
        id="ShyamPujaReel"
        component={ShyamPujaReel}
        durationInFrames={1380}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          slug: "mythology_shyam_puja_p01",
          durationSec: 46,
          fps: 30,
          width: 1080,
          height: 1920,
          audioFile: "",
        } as NewYearReelProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.max(90, Math.ceil((props.durationSec || 46) * (props.fps || 30))),
          fps: props.fps || 30,
          width: props.width || 1080,
          height: props.height || 1920,
        })}
      />
      <Composition
        id="ShivPujaReel"
        component={ShivPujaReel}
        durationInFrames={1320}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          slug: "mythology_shiv_puja_p01",
          durationSec: 44,
          fps: 30,
          width: 1080,
          height: 1920,
          audioFile: "",
        } as NewYearReelProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.max(90, Math.ceil((props.durationSec || 44) * (props.fps || 30))),
          fps: props.fps || 30,
          width: props.width || 1080,
          height: props.height || 1920,
        })}
      />

      {/* Bespoke New Year 2027 Specials */}
      <Composition
        id="MythologyReel"
        component={MythologyReel}
        durationInFrames={1320}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          slug: "mythology_asli_naya_saal_p01",
          durationSec: 44,
          fps: 30,
          width: 1080,
          height: 1920,
          audioFile: "",
        } as NewYearReelProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.max(90, Math.ceil((props.durationSec || 44) * (props.fps || 30))),
          fps: props.fps || 30,
          width: props.width || 1080,
          height: props.height || 1920,
        })}
      />
      <Composition
        id="NewYearMidnightReel"
        component={NewYearMidnightReel}
        durationInFrames={1260}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          slug: "animated_aakhiri_message_2026_p01",
          durationSec: 42,
          fps: 30,
          width: 1080,
          height: 1920,
          audioFile: "",
        } as NewYearReelProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.max(90, Math.ceil((props.durationSec || 42) * (props.fps || 30))),
          fps: props.fps || 30,
          width: props.width || 1080,
          height: props.height || 1920,
        })}
      />

      {/* Bespoke Reference-Level Multi-Scene Composition: Dadaji Ki Band Almari */}
      <Composition
        id="DadajiAlmariReel"
        component={DadajiAlmariReel}
        durationInFrames={1200}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          slug: "family_dadaji_almari_p01",
          niche: "family",
          subCategory: "Suspense Mystery",
          seriesTitle: "Dadaji Ki Band Almari",
          partLabel: "PART 1 / 3",
          visualTheme: "dadaji_p1",
          title: "Gyarah Baje Ki Chabi",
          accent: "#F59E0B",
          bgTop: "#0F172A",
          bgBot: "#2B1418",
          fps: 30,
          width: 1080,
          height: 1920,
          durationSec: 40,
          audioFile: "",
          scenes: [],
        } as SeriesReelProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.max(90, Math.ceil((props.durationSec || 40) * (props.fps || 30))),
          fps: props.fps || 30,
          width: props.width || 1080,
          height: props.height || 1920,
        })}
      />

      {/* Dynamic Approved Multi-Niche Series Compositions */}
      <Composition
        id="SeriesReel"
        component={SeriesReel}
        durationInFrames={1200}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          slug: "default",
          niche: "family",
          subCategory: "Mystery",
          seriesTitle: "Series Preview",
          partLabel: "PART 1",
          visualTheme: "puzzle_haar",
          title: "Preview",
          accent: "#FBBF24",
          bgTop: "#0F172A",
          bgBot: "#1E1B4B",
          fps: 30,
          width: 1080,
          height: 1920,
          durationSec: 40,
          audioFile: "",
          scenes: [],
        } as SeriesReelProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.max(90, Math.ceil((props.durationSec || 40) * (props.fps || 30))),
          fps: props.fps || 30,
          width: props.width || 1080,
          height: props.height || 1920,
        })}
      />
      <Composition
        id="HorrorSeriesReel"
        component={HorrorSeriesReel}
        durationInFrames={1200}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          slug: "default",
          niche: "horror",
          subCategory: "Folk Horror",
          seriesTitle: "Do Baje Ki Lakeer",
          partLabel: "PART 1 / 3",
          visualTheme: "lakeer_p1",
          title: "Khaali Khaal",
          accent: "#DC2626",
          bgTop: "#050306",
          bgBot: "#24080C",
          fps: 30,
          width: 1080,
          height: 1920,
          durationSec: 40,
          audioFile: "",
          scenes: [],
        } as SeriesReelProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.max(90, Math.ceil((props.durationSec || 40) * (props.fps || 30))),
          fps: props.fps || 30,
          width: props.width || 1080,
          height: props.height || 1920,
        })}
      />

      {/* Approved Pure-Code Character Showcase Sheets */}
      <Still id="CharacterSheetA" component={CharacterSheetA} width={1920} height={1080} />
      <Still id="HorrorCharacterSheet" component={HorrorCharacterSheet} width={1920} height={1080} />
      <Still id="Horror3DShowcase" component={Horror3DShowcase} width={1920} height={1080} />
      <Still
        id="HorrorCastSprite"
        component={HorrorCastSprite}
        width={900}
        height={1320}
        defaultProps={{ who: "malti" as const }}
      />
      <Still
        id="HorrorPuppet3DSprite"
        component={HorrorPuppet3DSprite}
        width={900}
        height={1200}
        defaultProps={{ variant: "malti" as const, mood: "amber" as const, yaw: 0.12 }}
      />

      {/* Existing Compositions Preserved */}
      <Composition
        id="ReelComposition"
        component={ReelComposition}
        durationInFrames={getReelDurationInFrames(reelData)}
        fps={reelData.fps || 30}
        width={reelData.width || 1080}
        height={reelData.height || 1920}
        defaultProps={reelData}
      />
      <Composition
        id="LyricVideo"
        component={LyricVideo}
        durationInFrames={getLyricDurationInFrames(lyricData)}
        fps={lyricData.fps || 30}
        width={lyricData.width || 1080}
        height={lyricData.height || 1920}
        defaultProps={lyricData}
      />
      <Composition
        id="RobloxLyricVideo"
        component={RobloxLyricVideo}
        durationInFrames={getRobloxLyricDurationInFrames(robloxLyricData)}
        fps={robloxLyricData.fps || 30}
        width={robloxLyricData.width || 1080}
        height={robloxLyricData.height || 1920}
        defaultProps={robloxLyricData}
      />
      <Composition
        id="StoryReel"
        component={StoryReel}
        durationInFrames={getStoryReelDurationInFrames(storyReelData)}
        fps={storyReelData.fps || 30}
        width={storyReelData.width || 1080}
        height={storyReelData.height || 1920}
        defaultProps={storyReelData}
      />
    </>
  );
};
