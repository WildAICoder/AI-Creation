import React from "react";
import { GentleSelfJudgeScene, WarmTableFriendsScene } from "./v2/AuditUpgrades";
import { CherishPeopleFilm } from "./v2/CherishPeopleFilm";
import { MealsYearsScene } from "./v2/Part2More";
import { LanternRainScene, PhonesScene } from "./v2/Part2Extra";
import { KintsugiBackboneScene, NotScrapFilmScene } from "./v2/ScarsToBackbone";
import { TensionToNoScriptScene } from "./v2/TensionToNoScript";
import { FastShot } from "./ScenesPart1";

/**
 * Cuts 14 - 25 (70.8s -> 149.0s), 按字幕节拍逐句对位:
 * 14-15 钢丝紧绷 -> 追光跑道 -> 错一次全灰 -> 暖光剧场空白剧本 ->
 * 16 现在的眼光审判当年的自己 -> 17 雨夜提灯往前走 -> 18 三格胶片"不是废片" ->
 * 19 金缮陶碗 -> 20 两部手机(陌生人 vs 妈妈) -> 22 很多顿饭/很多个过年 ->
 * 23 父母走慢、老友走散 -> 24 去见想见的人吃顿不赶时间的饭 ->
 * 25 不需要被全世界理解，两三个人陪你吃饭就是顶大的福气
 */
export const ScenesPart2: React.FC = () => {
  return (
    <>
      {/* CUT 14-15 (70.8s - 81.3s): 四幕直观情绪转场 —— 紧绷钢丝 / 追光跑道 / 23✓1✗ / 剧场空白剧本 */}
      <FastShot startSec={70.8} endSec={81.3} zoomFrom={1.0} zoomTo={1.02}>
        {(ls, _p, frame) => <TensionToNoScriptScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 16 (81.3s - 86.7s): 温柔回望十七岁 — 告别怪兽与大槌 */}
      <FastShot startSec={81.3} endSec={86.7} zoomFrom={1.0} zoomTo={1.04}>
        {(ls, _p, frame) => <GentleSelfJudgeScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 17 (86.7s - 93.1s): 雨夜里提着仅有的一盏小灯往前走 */}
      <FastShot startSec={86.7} endSec={93.1} zoomFrom={1.0} zoomTo={1.06}>
        {(ls, _p, frame) => <LanternRainScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 18 (93.1s - 99.6s): 暗房灯台三格诗意胶片 —— 摔过的跤 / 走错的路 / 流过的眼泪，从来不是废片 */}
      <FastShot startSec={93.1} endSec={99.6} zoomFrom={1.0} zoomTo={1.035}>
        {(ls, _p, frame) => <NotScrapFilmScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 19 (99.6s - 104.8s): 匠人金缮茶盏 —— 底足扎实落地，有机金缮裂纹长出底气 */}
      <FastShot startSec={99.6} endSec={104.8} zoomFrom={1.0} zoomTo={1.05}>
        {(ls, _p, frame) => <KintsugiBackboneScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 20/21 (104.8s - 119.1s): 两部手机 —— 好脾气给陌生人，敷衍留给妈妈 */}
      <FastShot startSec={104.8} endSec={119.1} zoomFrom={1.0} zoomTo={1.03}>
        {(ls) => <PhonesScene ls={ls} />}
      </FastShot>

      {/* CUT 22 (119.1s - 122.9s): 很多顿饭 → 很多个过年 */}
      <FastShot startSec={119.1} endSec={122.9} zoomFrom={1.0} zoomTo={1.05}>
        {(ls, _p, frame) => <MealsYearsScene ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 23-24 (122.9s - 135.4s): 催泪五幕 —— 父母走慢记忆呼应 / 老友走散 / 不提前敲门 / 趁来得及回家 / 妈妈夹菜不赶时间 */}
      <FastShot startSec={122.9} endSec={135.4} zoomFrom={1.0} zoomTo={1.02}>
        {(ls, _p, frame) => <CherishPeopleFilm ls={ls} frame={frame} />}
      </FastShot>

      {/* CUT 25 (135.4s - 149.0s): 雨夜小馆两三好友围坐 — 告别笑脸布偶人 */}
      <FastShot startSec={135.4} endSec={149.0} zoomFrom={1.0} zoomTo={1.035}>
        {(ls, _p, frame) => <WarmTableFriendsScene ls={ls} frame={frame} />}
      </FastShot>
    </>
  );
};
