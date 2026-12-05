import React from "react";
import { Composition, Still } from "remotion";
import { Cover3x4 } from "./covers/Cover3x4";
import { Cover4x3 } from "./covers/Cover4x3";
import "./fonts.css";
import { MVComposition } from "./MVComposition";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ClaudeToGeminiMV"
        component={MVComposition}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Still id="Cover3x4" component={Cover3x4} width={1200} height={1600} />
      <Still id="Cover4x3" component={Cover4x3} width={1600} height={1200} />
    </>
  );
};
