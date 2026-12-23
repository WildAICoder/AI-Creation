import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FPS } from "../data/timeline";
import { DaytimeTakenScene } from "./v2/FilmPolish";
import { HalfwayLifeScene, StationWaitingScene } from "./v2/HalfwayAndWaiting";
import { LightsOffScene, WavesScene } from "./v2/Part1Extra";
import {
  MidnightUnwillingScene,
  RealFilmCinemaScene,
  RehearsalStageScene,
} from "./v2/RehearsalAndMidnight";
import { WaitingMontageScene } from "./v2/WaitingMontage";

/** Crisp 0.35s crossfade wrapper with subtle Ken Burns scale */
export const FastShot: React.FC<{
  startSec: number;
  endSec: number;
  zoomFrom?: number;
  zoomTo?: number;
  noFadeIn?: boolean;
  noFadeOut?: boolean;
  children: (localSec: number, progress: number, globalFrame: number) => React.ReactNode;
}> = ({
  startSec,
  endSec,
  zoomFrom = 1.0,
  zoomTo = 1.045,
  noFadeIn = false,
  noFadeOut = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const sF = Math.round(startSec * FPS);
  const eF = Math.round(endSec * FPS);
  const cross = eF - sF < 75 ? 5 : 10;

  if (frame < (noFadeIn ? sF : sF - cross) || frame > (noFadeOut ? eF : eF + cross)) {
    return null;
  }

  const fadeIn = noFadeIn
    ? 1
    : interpolate(frame, [sF - cross, sF + cross], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const fadeOut = noFadeOut
    ? 1
    : interpolate(frame, [eF - cross, eF + cross], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const p = interpolate(frame, [sF, eF], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(p, [0, 1], [zoomFrom, zoomTo]);
  const localSec = Math.max(0, (frame - sF) / FPS);

  return (
    <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut), overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: `${scale}` }}>{children(localSec, p, frame)}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Cuts 02 - 13 (11.3s -> 70.8s), 全部按 SRT 字幕节拍逐句对位:
 * 02 人生表盘停在 50% -> 03 翻牌机 "过日子"翻成"等日子" -> 04-07 四连快切 ->
 * 08 一阵接一阵的浪 -> 09 场记板"今日彩排"啪地合板 -> 10 放映机点亮"正片" ->
 * 11 凌晨 02:14 的手机"无事发生" -> 12 白天消息轰炸 -> 13 关灯后属于自己的小串灯
 */
export const ScenesPart1: React.FC = () => {
  return (
    <>
      {/* CUT 02 (11.3s - 16.6s): 暮海长桥与半圆黄铜星盘 — 大多数人活到一半 / 突然反应过来 */}
      <FastShot startSec={11.3} endSec={16.6} zoomFrom={1.0} zoomTo={1.035}>
        {(ls, _p, frame) => <HalfwayLifeScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 03 (16.6s - 21.1s): 真实黄昏站台 — 列车掠过“过日子” → 悬吊大屏翻牌成“等日子” */}
      <FastShot startSec={16.6} endSec={21.1} zoomFrom={1.0} zoomTo={1.03}>
        {(ls, _p, frame) => <StationWaitingScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 04-07 (21.1s - 27.9s): 五连直观实景快剪 — 等考完试 / 等升了职 / 等攒够钱 / 等忙完这一阵 / 再好好生活 */}
      <FastShot startSec={21.1} endSec={27.9} zoomFrom={1.0} zoomTo={1.02}>
        {(ls, _p, frame) => <WaitingMontageScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 08 (27.9s - 35.4s): 一阵接一阵的浪 —— "这一阵刚熬过去，下一阵又顶上来了" */}
      <FastShot startSec={27.9} endSec={35.4} zoomFrom={1.0} zoomTo={1.06}>
        {(ls, _p, frame) => <WavesScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 09 (35.4s - 43.3s): 真实摄影棚与场记板 — 总把今天当彩排 */}
      <FastShot startSec={35.4} endSec={43.3} zoomFrom={1.01} zoomTo={1.0}>
        {(ls, _p, frame) => <RehearsalStageScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 10 (43.3s - 49.8s): 黄金年代影院 — 胶片回忆过渡至暖金“正片 · 正在放映” */}
      <FastShot startSec={43.3} endSec={49.8} zoomFrom={1.0} zoomTo={1.05}>
        {(ls, _p, frame) => <RealFilmCinemaScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 11 (49.8s - 56.9s): 深夜 02:14 卧室与熄灯城市 — 不是手机好玩，只是舍不得睡 */}
      <FastShot startSec={49.8} endSec={56.9} zoomFrom={1.0} zoomTo={1.04}>
        {(ls, _p, frame) => <MidnightUnwillingScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 12 (56.9s - 62.1s): 白天 08:00->23:00 被工作/别人/应该切分至 0 分钟 + 未读通知 */}
      <FastShot startSec={56.9} endSec={62.1} zoomFrom={1.03} zoomTo={1.0}>
        {(ls) => <DaytimeTakenScene ls={ls} />}
      </FastShot>

      {/* CUT 13 (62.1s - 70.8s): 关灯 → 名字被静音 → 窗下属于自己的小串灯 */}
      <FastShot startSec={62.1} endSec={70.8} zoomFrom={1.0} zoomTo={1.05}>
        {(ls, _p, frame) => <LightsOffScene ls={ls} frame={frame} />}
      </FastShot>
    </>
  );
};
