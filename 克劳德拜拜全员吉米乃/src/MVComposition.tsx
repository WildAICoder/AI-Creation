import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { KineticSubtitle } from "./components/KineticSubtitle";
import { SpectrumBar } from "./components/SpectrumBar";
import { StageCanvas } from "./components/StageCanvas";
import { TopHUD } from "./components/TopHUD";
import { getSceneAtFrame, LYRIC_CUES } from "./data/timeline";
import { Act0Title } from "./scenes/Act0Title";
import { V1Scene1Bill, V1Scene2Spy, V1Scene3Fragile, V1Scene4Fired } from "./scenes/Act1Verse1";
import { Act2Spoken1 } from "./scenes/Act2Spoken1";
import { V2Scene5Harbor, V2Scene6Group, V2Scene7Code, V2Scene8Desks } from "./scenes/Act3Verse2";
import { C1Scene9Bye, C1Scene10Ai, C1Scene11Combo, C1Scene12Station } from "./scenes/Act4Chorus1";
import { Act5Spoken2 } from "./scenes/Act5Spoken2";
import { FCScene13CubeAward, FCScene14Tunnel } from "./scenes/Act6FinalChorus";
import { Act7Outro } from "./scenes/Act7Outro";
import { getImpactShake, WORLD_PALETTES } from "./theme";

// Exact impact-shake trigger frames aligned to 0.1s verified stamps, explosions & band hits
const IMPACT_FRAMES = [88, 274, 414, 444, 471, 846, 1062, 1488, 1665, 2150, 2215, 2221, 2227, 2233];

export const MVComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = getSceneAtFrame(frame);
  const palette = WORLD_PALETTES[scene.world];

  let shakeX = 0;
  let shakeY = 0;
  for (const hit of IMPACT_FRAMES) {
    const s = getImpactShake(frame, hit, hit >= 2215 ? 5 : 8);
    shakeX += s.x;
    shakeY += s.y;
  }

  const renderScene = () => {
    switch (scene.id) {
      case "act0_title":
        return <Act0Title frame={frame} />;
      case "v1_s1_bill":
        return <V1Scene1Bill frame={frame} />;
      case "v1_s2_spy":
        return <V1Scene2Spy frame={frame} />;
      case "v1_s3_fragile":
        return <V1Scene3Fragile frame={frame} />;
      case "v1_s4_fired":
        return <V1Scene4Fired frame={frame} />;
      case "act2_spoken1":
        return <Act2Spoken1 frame={frame} />;
      case "v2_s5_harbor":
        return <V2Scene5Harbor frame={frame} />;
      case "v2_s6_group":
        return <V2Scene6Group frame={frame} />;
      case "v2_s7_code":
        return <V2Scene7Code frame={frame} />;
      case "v2_s8_desks":
        return <V2Scene8Desks frame={frame} />;
      case "c1_s9_bye":
        return <C1Scene9Bye frame={frame} />;
      case "c1_s10_ai":
        return <C1Scene10Ai frame={frame} />;
      case "c1_s11_combo":
        return <C1Scene11Combo frame={frame} />;
      case "c1_s12_station":
        return <C1Scene12Station frame={frame} />;
      case "act5_spoken2":
        return <Act5Spoken2 frame={frame} />;
      case "fc_s13_cube_award":
        return <FCScene13CubeAward frame={frame} />;
      case "fc_s14_tunnel":
        return <FCScene14Tunnel frame={frame} />;
      case "act7_outro":
        return <Act7Outro frame={frame} />;
      default:
        return null;
    }
  };

  const showChrome = !scene.hideChrome;

  return (
    <AbsoluteFill>
      <Audio src={staticFile("audio.mp3")} />

      <StageCanvas
        world={scene.world}
        frame={frame}
        sceneStartFrame={scene.startFrame}
        isDrySpoken={scene.isDrySpoken}
        shake={{ x: shakeX, y: shakeY }}
        hideGrid={scene.world === "popCoral" || scene.world === "popAurora"}
      >
        {renderScene()}
      </StageCanvas>

      <TopHUD
        frame={frame}
        sceneStartFrame={scene.startFrame}
        isLight={palette.isLight}
        code={scene.code}
        subtitle={scene.subtitle}
        metricLabel={scene.metricLabel}
        metricValue={scene.metricValue}
        metricProgress={scene.metricProgress}
        metricCaption={scene.metricCaption}
        accentColor={scene.accentColor}
        accentGradient={scene.accentGradient}
        visible={showChrome}
      />

      <KineticSubtitle
        frame={frame}
        cues={LYRIC_CUES}
        isLight={palette.isLight}
        visible={showChrome}
      />

      <SpectrumBar
        frame={frame}
        fromColor={palette.spectrumFrom}
        toColor={palette.spectrumTo}
        visible={showChrome}
      />
    </AbsoluteFill>
  );
};
