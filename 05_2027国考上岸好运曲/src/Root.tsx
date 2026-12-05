import React from 'react';
import { Composition, Still, staticFile } from 'remotion';
import { GuokaoMV } from './GuokaoMV';
import { Cover3x4 } from './covers/Cover3x4';
import { Cover4x3 } from './covers/Cover4x3';
import { TOTAL_FRAMES, VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from './theme';

const fontStyles = `
@font-face {
  font-family: 'NotoSansSC';
  src: url('${staticFile('fonts/NotoSansSC-VF.ttf')}') format('truetype');
  font-weight: 100 900;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: 'NotoSerifSC';
  src: url('${staticFile('fonts/NotoSerifSC-VF.ttf')}') format('truetype');
  font-weight: 200 900;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: 'CascadiaCode';
  src: url('${staticFile('fonts/CascadiaCode.ttf')}') format('truetype');
  font-weight: 300 700;
  font-style: normal;
  font-display: block;
}
`;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: fontStyles }} />
      <Composition
        id="Guokao2027MV"
        component={GuokaoMV}
        durationInFrames={TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Still id="Cover3x4" component={Cover3x4} width={1200} height={1600} />
      <Still id="Cover4x3" component={Cover4x3} width={1600} height={1200} />
    </>
  );
};
