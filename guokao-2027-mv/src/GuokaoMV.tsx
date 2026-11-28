import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import { getActiveScene, LYRIC_CUES, SCENE_CUT_FRAMES, SPOKEN2_FLIP_FRAME } from './data/timeline';
import { getImpactShake } from './theme';
import { SceneCutFlash, StageCanvas } from './components/StageCanvas';
import { TopHUD } from './components/TopHUD';
import { SpectrumBar } from './components/SpectrumBar';
import { KineticSubtitle } from './components/KineticSubtitle';
import {
  TitleSplashScene,
  V1BellScene,
  V1HongyunScene,
  V1PenScene,
  V1ScoreScene,
} from './scenes/Act0And1Scenes';
import {
  Spoken1Scene,
  V2EasyScene,
  V2HarborScene,
  V2PassScene,
  V2ShenlunScene,
} from './scenes/Act2And3Scenes';
import {
  C1BloomScene,
  C1GloryScene,
  C1HaiScene,
  C1LaiScene,
  Spoken2Scene,
} from './scenes/Act4And5Scenes';
import { FCKuaiScene, FCTopScene, OutroScene } from './scenes/Act6And7Scenes';

const IMPACT_FRAMES = [
  12,   // Title Cover 一战成公 stamp slam!
  106,  // V1-1 鸿运当头 stamp
  235,  // V1-2 记超牢 stamp
  354,  // V1-3 全找到 stamp
  542,  // Spoken 1 出发!
  714,  // Spoken 1 稳稳上岸——!
  855,  // V2-1 稳稳上岸 stamp
  1099, // V2-3 拍手称赞 stamp
  1225, // V2-4 全部过关 stamp
  1286, // C1-1 来!
  1406, // C1-2 嗨!
  1950, // Spoken 2 VIP 留位 stamp
  2102, // FC-1 夺头彩切奖杯卡
  2216, // FC-2 快快快 -> 来
  2415, // Outro Stamp 1
  2460, // Outro Stamp 2
  2505, // Outro Stamp 3
  2562, // Outro Stamp 4
];

export const GuokaoMV: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = getActiveScene(frame);
  const shake = getImpactShake(frame, IMPACT_FRAMES, 11);

  const effectiveTheme =
    scene.id === 'spoken2' && frame >= SPOKEN2_FLIP_FRAME ? 'warmGoldCream' : scene.theme;

  // Enable beat kick pulse during the celebratory vocal/funk finale after f=2376
  const activeMusic = scene.id === 'outro' ? frame >= 2376 : scene.activeMusic;

  const renderScene = () => {
    switch (scene.id) {
      case 'title':
        return <TitleSplashScene frame={frame} />;
      case 'v1_hongyun':
        return <V1HongyunScene frame={frame} startFrame={scene.startFrame} />;
      case 'v1_score':
        return <V1ScoreScene frame={frame} startFrame={scene.startFrame} />;
      case 'v1_pen':
        return <V1PenScene frame={frame} startFrame={scene.startFrame} />;
      case 'v1_bell':
        return <V1BellScene frame={frame} startFrame={scene.startFrame} />;
      case 'spoken1':
        return <Spoken1Scene frame={frame} startFrame={scene.startFrame} />;
      case 'v2_harbor':
        return <V2HarborScene frame={frame} startFrame={scene.startFrame} />;
      case 'v2_easy':
        return <V2EasyScene frame={frame} startFrame={scene.startFrame} />;
      case 'v2_shenlun':
        return <V2ShenlunScene frame={frame} startFrame={scene.startFrame} />;
      case 'v2_pass':
        return <V2PassScene frame={frame} startFrame={scene.startFrame} />;
      case 'c1_lai':
        return <C1LaiScene frame={frame} startFrame={scene.startFrame} />;
      case 'c1_hai':
        return <C1HaiScene frame={frame} startFrame={scene.startFrame} />;
      case 'c1_bloom':
        return <C1BloomScene frame={frame} startFrame={scene.startFrame} />;
      case 'c1_glory':
        return <C1GloryScene frame={frame} startFrame={scene.startFrame} />;
      case 'spoken2':
        return <Spoken2Scene frame={frame} startFrame={scene.startFrame} />;
      case 'fc_top':
        return <FCTopScene frame={frame} startFrame={scene.startFrame} />;
      case 'fc_kuai':
        return <FCKuaiScene frame={frame} startFrame={scene.startFrame} />;
      case 'outro':
        return <OutroScene frame={frame} startFrame={scene.startFrame} />;
      default:
        return null;
    }
  };

  return (
    <AbsoluteFill>
      <Audio src={staticFile('audio.mp3')} />

      <StageCanvas theme={effectiveTheme} frame={frame} activeMusic={activeMusic} shake={shake}>
        {renderScene()}
      </StageCanvas>

      <TopHUD frame={frame} theme={effectiveTheme} hud={scene.hud} visible={scene.showChrome} />
      <KineticSubtitle frame={frame} cues={LYRIC_CUES} theme={effectiveTheme} visible={scene.showChrome} />
      <SpectrumBar frame={frame} palette={scene.spectrumPalette} visible={scene.showChrome} />

      <SceneCutFlash frame={frame} cutFrames={[...SCENE_CUT_FRAMES, SPOKEN2_FLIP_FRAME]} />
    </AbsoluteFill>
  );
};
