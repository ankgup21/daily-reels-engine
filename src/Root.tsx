import React from "react";
import { Composition } from "remotion";
import {
  getReelDurationInFrames,
  ReelComposition,
  ReelData,
} from "./ReelComposition";
import rawReelData from "./data/reelData.json";

const reelData = rawReelData as ReelData;

export const RemotionRoot: React.FC = () => {
  const fps = reelData.fps || 30;
  const width = reelData.width || 1080;
  const height = reelData.height || 1920;
  const durationInFrames = getReelDurationInFrames(reelData);

  return (
    <Composition
      id="ReelComposition"
      component={ReelComposition}
      durationInFrames={durationInFrames}
      fps={fps}
      width={width}
      height={height}
      defaultProps={reelData}
    />
  );
};
