import React from "react";
import { Composition, Still } from "remotion";
import { SocialCoverHorizontal, SocialCoverVertical } from "./covers/SocialCovers";
import { FPS, TOTAL_FRAMES } from "./data/timeline";
import { LifeEssayVideo } from "./LifeEssayVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="LifeEssay-16x9"
        component={LifeEssayVideo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ title: "人这一生，到底该怎么过" }}
      />
      <Still
        id="Cover-LifeEssay-3x4"
        component={SocialCoverVertical}
        width={1080}
        height={1440}
      />
      <Still
        id="Cover-LifeEssay-4x3"
        component={SocialCoverHorizontal}
        width={1440}
        height={1080}
      />
    </>
  );
};
