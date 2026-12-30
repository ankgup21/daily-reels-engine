import React from "react";
import { Composition } from "remotion";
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
  getStoryReelDurationInFrames,
  StoryReel,
  StoryReelData,
} from "./StoryReel";
import rawReelData from "./data/reelData.json";
import rawLyricData from "./data/lyricData.json";
import rawRobloxLyricData from "./data/robloxLyricData.json";
import rawStoryReelData from "./data/storyReelData.json";

const reelData = rawReelData as ReelData;
const lyricData = rawLyricData as LyricData;
const robloxLyricData = rawRobloxLyricData as RobloxLyricData;
const storyReelData = rawStoryReelData as StoryReelData;

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
