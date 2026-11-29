import React from 'react';
import {AbsoluteFill, Audio, Still, Sequence, staticFile, useCurrentFrame, registerRoot, Composition} from 'remotion';
import {SCENES, sceneAt} from './data/timeline';
import {Stage, TopHUD, SpectrumBar, Subtitle, CutFlash, worldPal} from './components/Chrome';
import {FPS, TOTAL, getBeatPulse, SANS} from './theme';
import * as S from './components/Scenes';
import {Cover3x4, Cover4x3} from './components/Covers';

const MAP: Record<string, React.FC<{l: number; d: number}>> = {
  title: S.Title, v1a: S.V1a, v1b: S.V1b, v1c: S.V1c, v1d: S.V1d, sp1: S.Sp1,
  v2a: S.V2a, v2b: S.V2b, v2c: S.V2c, v2d: S.V2d, c1a: S.C1a, c1b: S.C1b, c1c: S.C1c, c1d: S.C1d,
  sp2a: S.Sp2a, sp2b: S.Sp2b, f1: S.F1, f2: S.F2, outro: S.Outro,
};

const MV: React.FC = () => {
  const f = useCurrentFrame();
  const sc = sceneAt(f);
  const local = f - sc.s;
  const Comp = MAP[sc.id];
  const pulse = sc.chrome ? 1 + getBeatPulse(f) * 0.01 : 1;
  return (
    <AbsoluteFill style={{fontFamily: SANS}}>
      <style>{`
        @font-face{font-family:'Noto Sans SC';src:url(${staticFile('fonts/NotoSansSC-VF.ttf')});font-weight:100 900;font-display:block}
        @font-face{font-family:'Cascadia Code';src:url(${staticFile('fonts/CascadiaCode.ttf')});font-weight:200 700;font-display:block}`}</style>
      <Audio src={staticFile('audio.mp3')} />
      <Stage scene={sc} />
      <AbsoluteFill style={{transform: `scale(${pulse})`}}><Comp l={local} d={sc.e - sc.s} /></AbsoluteFill>
      {sc.hud && <TopHUD scene={sc} local={local} />}
      {sc.chrome && <SpectrumBar scene={sc} />}
      {sc.line && <Subtitle scene={sc} local={local} />}
      <CutFlash local={local} />
    </AbsoluteFill>
  );
};

registerRoot(() => (<><Composition id="MV" component={MV} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} /><Still id="Cover3x4" component={Cover3x4} width={1200} height={1600} /><Still id="Cover4x3" component={Cover4x3} width={1600} height={1200} /></>));

