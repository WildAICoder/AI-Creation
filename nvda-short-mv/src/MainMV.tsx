import React, { useEffect, useState } from 'react';
import {
  AbsoluteFill,
  Audio,
  continueRender,
  delayRender,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { KineticSubtitle } from './components/KineticSubtitle';
import { SpectrumBar } from './components/SpectrumBar';
import { StageCanvas } from './components/StageCanvas';
import { TopHUD } from './components/TopHUD';
import { getActiveLyricCue, getActiveScene, getSceneHud, SceneId } from './data/timeline';
import { Act0Intro } from './scenes/Act0Intro';
import {
  Scene1ADrop125,
  Scene1BBoardHunt,
  Scene1CEarningsCrash,
  Scene1DShortAllIn,
} from './scenes/Act1Verse1';
import { Act2Spoken1 } from './scenes/Act2Spoken1';
import {
  Scene3A11Days,
  Scene3BJacketFlip,
  Scene3CVerticalCandle,
  Scene3DTrillionSmoke,
} from './scenes/Act3Verse2';
import {
  Scene4AHaiPop,
  Scene4BAiPop,
  Scene4CDoubleKill,
  Scene4DRooftopQueue,
} from './scenes/Act4Chorus1';
import { Act5Spoken2, SPOKEN2_FLIP_LOCAL_FRAME } from './scenes/Act5Spoken2';
import {
  Scene6A3DCube,
  Scene6BCharityAward,
  Scene6CNeonTunnel,
} from './scenes/Act6FinalChorus';
import { Act7Outro } from './scenes/Act7Outro';
import { getImpactShake, WorldTheme } from './theme';

function getSceneShake(sceneId: SceneId, localFrame: number): { x: number; y: number } {
  const combine = (impacts: Array<[number, number]>) =>
    impacts.reduce(
      (acc, [at, intensity]) => {
        const s = getImpactShake(localFrame, at, intensity);
        return { x: acc.x + s.x, y: acc.y + s.y };
      },
      { x: 0, y: 0 }
    );

  switch (sceneId) {
    case 'v1_drop125':
      return combine([[24, 9]]);
    case 'v1_board_hunt':
      return combine([[20, 10]]);
    case 'v1_earnings_crash':
      return combine([[34, 9]]);
    case 'v2_11days':
      return combine([[78, 8]]);
    case 'v2_jacket_flip':
      return combine([[68, 9]]);
    case 'v2_vertical_candle':
      return combine([[64, 15]]);
    case 'v2_trillion_smoke':
      return combine([[64, 9]]);
    case 'c1_double_kill':
      return combine([
        [26, 9],
        [76, 13],
      ]);
    case 'fc_neon_tunnel':
      return combine([[92, 13]]);
    case 'outro':
      return combine([
        [98, 10],
        [198, 9],
        [227, 9],
        [257, 9],
        [287, 11],
      ]);
    default:
      return { x: 0, y: 0 };
  }
}

const FONT_CSS = `
@font-face {
  font-family: 'NotoSansSC';
  src: url('${staticFile('fonts/NotoSansSC-VF.ttf')}') format('truetype');
  font-weight: 100 900;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: 'CascadiaCode';
  src: url('${staticFile('fonts/CascadiaCode.ttf')}') format('truetype');
  font-weight: 200 700;
  font-style: normal;
  font-display: block;
}
`;

export const MainMV: React.FC = () => {
  const [fontHandle] = useState(() => delayRender('Loading local CJK & mono fonts'));

  useEffect(() => {
    let cancelled = false;
    const loadFonts = async () => {
      try {
        const sans = new FontFace('NotoSansSC', `url(${staticFile('fonts/NotoSansSC-VF.ttf')})`, {
          weight: '100 900',
          display: 'block',
        });
        const mono = new FontFace('CascadiaCode', `url(${staticFile('fonts/CascadiaCode.ttf')})`, {
          weight: '200 700',
          display: 'block',
        });
        const [loadedSans, loadedMono] = await Promise.all([sans.load(), mono.load()]);
        document.fonts.add(loadedSans);
        document.fonts.add(loadedMono);
      } catch {
        // Fallback to @font-face CSS rule if FontFace API throws
      } finally {
        if (!cancelled) {
          continueRender(fontHandle);
        }
      }
    };
    loadFonts();
    return () => {
      cancelled = true;
    };
  }, [fontHandle]);

  const frame = useCurrentFrame();
  const scene = getActiveScene(frame);
  const localFrame = frame - scene.startFrame;

  // Dynamic Dark -> Warm Cream flip mid-scene during Spoken Break 2!
  let activeTheme: WorldTheme = scene.theme;
  let canvasLocalFrame = localFrame;
  if (scene.id === 'spoken2' && localFrame >= SPOKEN2_FLIP_LOCAL_FRAME) {
    activeTheme = 'cream';
    canvasLocalFrame = localFrame - SPOKEN2_FLIP_LOCAL_FRAME;
  }

  const showChrome = !scene.hideChrome;
  const disableBeatScale =
    scene.id === 'spoken1' ||
    scene.id === 'spoken2' ||
    (scene.id === 'outro' && localFrame < 195);

  const shake = getSceneShake(scene.id, localFrame);
  const hud = getSceneHud(scene, frame);
  const cue = getActiveLyricCue(frame);

  return (
    <AbsoluteFill>
      <style>{FONT_CSS}</style>
      <Audio src={staticFile('audio.mp3')} />

      <StageCanvas
        theme={activeTheme}
        frame={frame}
        localFrame={canvasLocalFrame}
        customGlow={scene.id === 'spoken2' && activeTheme === 'cream' ? undefined : scene.customGlow}
        disableBeatScale={disableBeatScale}
        shake={shake}
      >
        {scene.id === 'intro' && <Act0Intro localFrame={localFrame} />}

        {scene.id === 'v1_drop125' && <Scene1ADrop125 localFrame={localFrame} />}
        {scene.id === 'v1_board_hunt' && <Scene1BBoardHunt localFrame={localFrame} />}
        {scene.id === 'v1_earnings_crash' && <Scene1CEarningsCrash localFrame={localFrame} />}
        {scene.id === 'v1_short_allin' && <Scene1DShortAllIn localFrame={localFrame} />}

        {scene.id === 'spoken1' && <Act2Spoken1 localFrame={localFrame} />}

        {scene.id === 'v2_11days' && <Scene3A11Days localFrame={localFrame} />}
        {scene.id === 'v2_jacket_flip' && <Scene3BJacketFlip localFrame={localFrame} />}
        {scene.id === 'v2_vertical_candle' && <Scene3CVerticalCandle localFrame={localFrame} />}
        {scene.id === 'v2_trillion_smoke' && <Scene3DTrillionSmoke localFrame={localFrame} />}

        {scene.id === 'c1_hai_pop' && <Scene4AHaiPop localFrame={localFrame} globalFrame={frame} />}
        {scene.id === 'c1_ai_pop' && <Scene4BAiPop localFrame={localFrame} globalFrame={frame} />}
        {scene.id === 'c1_double_kill' && <Scene4CDoubleKill localFrame={localFrame} />}
        {scene.id === 'c1_rooftop_queue' && <Scene4DRooftopQueue localFrame={localFrame} />}

        {scene.id === 'spoken2' && <Act5Spoken2 localFrame={localFrame} />}

        {scene.id === 'fc_3d_cube' && <Scene6A3DCube localFrame={localFrame} globalFrame={frame} />}
        {scene.id === 'fc_charity_award' && <Scene6BCharityAward localFrame={localFrame} />}
        {scene.id === 'fc_neon_tunnel' && (
          <Scene6CNeonTunnel localFrame={localFrame} globalFrame={frame} />
        )}

        {scene.id === 'outro' && <Act7Outro localFrame={localFrame} globalFrame={frame} />}
      </StageCanvas>

      {/* Persistent Editorial Tech-UI Chrome (automatically hidden on dry spoken breaks & outro) */}
      <TopHUD frame={frame} theme={activeTheme} hud={hud} visible={showChrome} />
      <KineticSubtitle frame={frame} theme={activeTheme} cue={cue} visible={showChrome} />
      <SpectrumBar
        frame={frame}
        theme={activeTheme}
        visible={showChrome}
        overrideColors={scene.spectrumColors}
      />
    </AbsoluteFill>
  );
};
