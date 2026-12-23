import React from "react";
import { AbsoluteFill } from "remotion";
import { ProceduralFireworks, ProceduralGoldenSea, ProceduralSunblinds } from "./ProceduralCanvas";
import { FastShot } from "./ScenesPart1";
import { PoeticPolaroidsScene, SunlitElderScene } from "./v2/AuditUpgrades";
import {
  MorningWindowScene,
  PoeticPassionScene,
  RestfulSleepScene,
  WarmMealScene,
} from "./v2/FilmPolish";
import { RaceToTasteScene, TuesdayStableScene, WindSkyScene } from "./v2/Part3Extra";
import { ScaleScene, SeaWalkerOverlay, seaWalkerWarmth, SunriseEndingScene } from "./v2/Part3End";

/**
 * Cuts 26 - 39 (149.0s -> 269.8s), 按字幕节拍逐句对位:
 * 26 晨光窗帘 -> 27 跑道比赛变成亲口尝味道 -> 28 冒热气的饭 -> 29 关掉闹钟睡个好觉 ->
 * 30 起风、手机入兜、抬头看天 -> 31 闭眼听歌，睁眼眼里有光 -> 32 烟花 ->
 * 33 周二台历与"大半已稳" -> 34 衡量这一生的天平 -> 35 摇椅上晒太阳的老人 ->
 * 36 五张拍立得(甜/苦/哭/笑/爱) -> 37 金色海面一步一步走完 ->
 * (240.8-252.2s is GptComputerShot closing) -> 39 心跳变成晨光，窗前伸懒腰的人
 */
export const ScenesPart3: React.FC = () => {
  return (
    <>
      {/* CUT 26 (149.0s - 154.1s): 晨光法国木窗与微风纱帘 ("所以如果真要问我，人这一生该怎么过") */}
      <FastShot startSec={149.0} endSec={154.1} zoomFrom={1.04} zoomTo={1.0}>
        {(_ls, _p, frame) => <MorningWindowScene frame={frame} />}
      </FastShot>

      {/* CUT 27 (154.1s - 161.6s): 交差的比赛 → 自己亲身尝过味道的体验 */}
      <FastShot startSec={154.1} endSec={161.6} zoomFrom={1.0} zoomTo={1.04}>
        {(ls, _p, frame) => <RaceToTasteScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 28 (161.6s - 165.5s): 晨光餐桌 · 热气米饭、蛋花汤与炒青菜 */}
      <FastShot startSec={161.6} endSec={165.5} zoomFrom={1.0} zoomTo={1.05}>
        {(_ls, _p, frame) => <WarmMealScene frame={frame} />}
      </FastShot>

      {/* CUT 29 (165.5s - 169.6s): 深夜卧室床头 · 台灯渐暗 + 关掉 07:00 闹钟 */}
      <FastShot startSec={165.5} endSec={169.6} zoomFrom={1.0} zoomTo={1.04}>
        {(ls, _p, frame) => <RestfulSleepScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 30 (169.6s - 174.7s): 起风 → 手机入兜 → 抬头看一眼天 */}
      <FastShot startSec={169.6} endSec={174.7} zoomFrom={1.0} zoomTo={1.05}>
        {(ls, _p, frame) => <WindSkyScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 31 (174.7s - 182.2s): 暖光热爱书桌（黑胶/写生本/相机/新芽）+ 眼里有光星芒 */}
      <FastShot startSec={174.7} endSec={182.2} zoomFrom={1.0} zoomTo={1.04}>
        {(ls, _p, frame) => <PoeticPassionScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 32 (182.2s - 186.1s): Real-Time Procedural Fireworks Bursting in Night Sky ("轰轰烈烈的日子没几天") */}
      <FastShot startSec={182.2} endSec={186.1} zoomFrom={1.0} zoomTo={1.05}>
        {(ls) => <ProceduralFireworks localFrame={Math.round(ls * 30)} />}
      </FastShot>

      {/* CUT 33 (186.1s - 195.6s): 寻常的周二过暖了，这一生的大半就已经稳了 */}
      <FastShot startSec={186.1} endSec={195.6} zoomFrom={1.0} zoomTo={1.04}>
        {(ls, _p, frame) => <TuesdayStableScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 34 (195.6s - 206.0s): 衡量这一生值不值得的天平 */}
      <FastShot startSec={195.6} endSec={206.0} zoomFrom={1.0} zoomTo={1.04}>
        {(ls, _p, frame) => <ScaleScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 35 (206.0s - 215.3s): 晒太阳的下午 — 扎实木摇椅、白发老人侧颜与睡猫 */}
      <FastShot startSec={206.0} endSec={215.3} zoomFrom={1.0} zoomTo={1.04}>
        {(ls, _p, frame) => (
          <AbsoluteFill>
            <ProceduralSunblinds globalFrame={frame} />
            <SunlitElderScene ls={ls} frame={frame} />
          </AbsoluteFill>
        )}
      </FastShot>

      {/* CUT 36 (215.3s - 225.7s): 五张电影插画拍立得 — 甜 / 苦 / 怕过哭过 / 仙女棒大笑 / 夕阳爱过 */}
      <FastShot startSec={215.3} endSec={225.7} zoomFrom={1.0} zoomTo={1.035}>
        {(ls, _p, frame) => <PoeticPolaroidsScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 37 (225.7s - 240.8s): 金色海面，一步一步自己走完 —— "就值了" */}
      <FastShot startSec={225.7} endSec={240.8} zoomFrom={1.0} zoomTo={1.05}>
        {(ls, _p, frame) => (
          <AbsoluteFill>
            <ProceduralGoldenSea globalFrame={frame} showFootprints={false} warmth={seaWalkerWarmth(ls)} />
            <SeaWalkerOverlay ls={ls} frame={frame} />
          </AbsoluteFill>
        )}
      </FastShot>

      {/* CUT 39 (252.2s - 269.8s): 心跳变成晨光，窗前伸个懒腰 —— 该怎么好好活着 */}
      <FastShot startSec={252.2} endSec={269.8} zoomFrom={1.0} zoomTo={1.04} noFadeOut>
        {(ls, _p, frame) => <SunriseEndingScene ls={ls} frame={frame} />}
      </FastShot>
    </>
  );
};
