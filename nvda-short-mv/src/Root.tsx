import React from 'react';
import { Composition } from 'remotion';
import './fonts.css';
import { MainMV } from './MainMV';
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="NvdaShortMV"
      component={MainMV}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
