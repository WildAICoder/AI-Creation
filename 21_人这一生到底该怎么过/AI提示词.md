# 《人这一生到底该怎么过》完整开发提示词

> 目标：用 Remotion + React + TypeScript 全代码生成一支 **4 分 30 秒（8094 帧 @30fps）**的治愈系人生独白短片。凌晨两点问 GPT-6.3「人这一生到底该怎么过」，它不以列表回答，而是代入一个会老、会累、也会后悔的普通人，讲完一整段话。

---

## 0. 一句话内核

**别把今天当彩排。** 观众看完应该安静几秒，然后想给某个人打个电话，或者认真吃一顿饭。

## 1. 产物要求

- Remotion 工程，`npm run dev` 可进 Studio，`npx remotion render LifeEssay-16x9 out/life-essay.mp4` 可出片
- 主合成：`LifeEssay-16x9`，1920×1080 / 30fps / **8094 帧 / 269.8s**
- 两张封面 Still：`Cover-LifeEssay-3x4`（1080×1440）、`Cover-LifeEssay-4x3`（1440×1080）
- 配音 + 钢琴音频 `public/audio.mp3`，逐帧频谱 `src/data/audioSpectrum.json`
- 时间轴与 118 条字幕 `src/data/timeline.ts`
- 三套本地字体：Noto Serif SC、Noto Sans SC、Cascadia Code
- 横竖版封面 + 发布文案

## 2. 叙事结构（7 段）

| 段 | 时间 | 字幕条数 | 内容 |
|---|---|---|---|
| 01 Opening | 1.1–9.8s | 5 | 我问 GPT 6.3：人这一生到底该怎么过 |
| 02 Waiting for Life | 11.5–48.5s | 18 | 活到一半才明白，我们一直在等日子，总把今天当彩排 |
| 03 Midnight & Self-Forgiveness | 50.5–103.8s | 27 | 深夜舍不得睡、活得太紧绷、别用现在的眼光审判当年的自己 |
| 04 Cherish People | 105.5–147.6s | 18 | 珍惜身边人，饭桌上的温度 |
| 05 How to Live | 149.5–194.3s | 20 | 到底该怎么活：具体的小事、当下、认真 |
| 06 Golden Hour Reflection | 196.5–240.3s | 22 | 晒着太阳的下午回望一生：甜尝过、苦扛过、认真爱过 |
| 07 Outro | 241.7–259.1s | 8 | 回到 GPT 屏幕：它没有体温，却提醒我们该怎么好好活着 |

- 片头 0–11.3s、片尾 240.8–252.2s 为 GPT-6.3 电脑屏幕镜头，首尾呼应
- 全片 269.8s，最后 10 秒留给音乐收束

## 3. 字幕规范（核心）

- **一句一条**，零中文标点（不出现，。！？、；：）
- 每条 `{ startSec, endSec, text, highlight? }`，逐帧对齐配音
- 位置：底部居中，安全区上方；底部有柔和电影遮罩保证可读
- 入场 7 帧淡入，退场 5 帧淡出，缓动 `cubic-bezier(0.22, 1, 0.36, 1)`
- 重点词用 `highlight` 字段标出，用暖金/亮色强调
- 字体：Noto Sans SC；字号保证 1080p 下手机端可读
- 禁止：整段长句、标点符号、字幕压住画面主体

## 4. 画面构成

### 4.1 场景主体（37 个快切场景）
- 全部程序化绘制（Canvas 2D / CSS / SVG / React），**不使用任何外部图片或视频素材**
- 每个场景 0.35s 交叉淡化，带轻微 Ken Burns 缩放（1.000 → 1.045）
- 关键场景（组件名）：
  - 等待与彩排：`WaitingMontageScene`、`HalfwayLifeScene`、`StationWaitingScene`、`RehearsalStageScene`、`ClapperScene`
  - 深夜与自责：`MidnightUnwillingScene`、`LightsOffScene`、`PhoneNightScene`、`GentleSelfJudgeScene`、`TautBowScene`、`TensionToNoScriptScene`
  - 伤痕与骨气：`KintsugiScene`、`KintsugiBackboneScene`、`NotScrapFilmScene`、`ScarsToBackbone`
  - 珍惜身边人：`WarmTableFriendsScene`、`TableBlessingScene`、`DinnerArriveScene`、`WarmMealScene`、`LanternRainScene`、`MealsYearsScene`
  - 怎么活：`SunriseEndingScene`、`MorningWindowScene`、`AutumnWalkScene`、`PoeticPassionScene`、`PoeticPolaroidsScene`、`RaceToTasteScene`、`ScaleScene`、`TuesdayStableScene`、`WindSkyScene`、`WavesScene`、`EyesLightScene`、`WatchDialScene`
  - 黄金时刻回望：`SunlitElderScene`、`PolaroidMemoriesScene`、`FilmKeptScene`、`RealFilmCinemaScene`、`RestfulSleepScene`

### 4.2 GPT 电脑屏幕镜头（`GptComputerShot`）
- 开场 `mode="opening"` 0–11.3s：黑暗房间里一块发光的屏幕，深夜蓝黑环境，屏幕上是 GPT 对话界面
- 收尾 `mode="closing"` 240.8–252.2s：同一块屏幕，回答已经生成完，光标停在最后一句
- 要有真实屏幕质感：扫描线、像素微光、屏幕反光、周围环境暗
- 打字逐字出现，带光标闪烁；镜头极慢推近

### 4.3 全局氛围
- 背景底色 `#05070D`
- 暗角：`radial-gradient(ellipse at center, transparent 60%, rgba(4,6,12,0.42) 100%)`
- 底部 3px 进度细线，颜色由冷蓝到暖金渐变（`rgba(175,204,255,0.65)` → `rgba(255,212,146,0.88)`）
- 整体色调：深夜冷蓝 → 回忆暖金，随段落推进由冷转暖

## 5. 音频驱动

- 音频：Suno 人声独白 + 毛毡钢琴（felt piano）铺底
- `audioSpectrum.json` 提供 `fps / duration / totalFrames / bpm / beats / bass / rms / bands`
- `getPianoEnergy(frame)`：取 rms 做 7 帧平滑，驱动画面呼吸、光晕、粒子与转场节奏
- 画面律动必须平滑，禁止随节拍硬跳
- 音量与画面情绪匹配：副歌/金句处画面更亮更暖

## 6. 视觉规范

- 字体：标题 Noto Serif SC 600–900，正文 Noto Sans SC，数字/代码 Cascadia Code
- 配色：夜蓝 `#0B1220`、暖金 `#FFD492`、柔白 `#F5F1E8`、暮橘 `#E8A46B`、灰蓝 `#8FA3BF`
- 光影：柔光、胶片颗粒、轻微色差、漏光
- 质感关键词：电影感、治愈、克制、留白、慢
- 禁止：高饱和撞色、赛博霓虹、卡通表情包、AI 乱码文字

## 7. 封面

- `src/covers/SocialCovers.tsx` 用 React 组件渲染，禁止 PS
- 竖版 3:4（1080×1440）与横版 4:3（1440×1080）
- 主视觉：深夜屏幕微光 + 大字「人这一生到底该怎么过」+ 副标「GPT-6.3 的回答」
- 由 `Still` 注册，可直接 `npx remotion still` 导出

## 8. 实现顺序

1. **定音频与字幕**：先拿 `audio.mp3`，切句得到 118 条 `timeline.ts` cue
2. **算频谱**：生成 `audioSpectrum.json`
3. **字体与全局框架**：`fonts.ts`、`LifeEssayVideo.tsx`、暗角与进度线
4. **GPT 屏幕镜头**：先做开场，再复用做收尾
5. **字幕组件**：`CinemaSubtitle`，验证 118 条全部对齐
6. **场景分批实现**：Part1（等待/彩排）→ Part2（深夜/自责/珍惜）→ Part3（怎么活/回望）
7. **v2 精修**：`codeCinema/v2/` 逐场景打磨（光影、构图、动效）
8. **封面**：`SocialCovers.tsx` 两个 Still
9. **渲染与自检**：逐段抽帧，检查字幕同步、场景衔接、无空白帧

## 9. 关键参数速查

| 项 | 值 |
|---|---|
| 分辨率 / 帧率 | 1920×1080 / 30fps |
| 总帧数 / 时长 | 8094 帧 / 269.8s |
| 字幕条数 | 118 条（单句、零标点） |
| 场景数 | 37 个快切场景 |
| 转场 | 0.35s 交叉淡化 + Ken Burns 1.0→1.045 |
| 字幕淡入/淡出 | 7 帧 / 5 帧 |
| 开场 / 收尾 GPT 屏 | 0–11.3s / 240.8–252.2s |
| 背景色 | #05070D |
| 进度线 | 底部 3px，冷蓝→暖金 |
| 字体 | Noto Serif SC / Noto Sans SC / Cascadia Code |

## 10. 常见错误

- 字幕带标点 → 必须逐条清理，只留纯文本
- 字幕与配音不同步 → 以音频 onset 为准逐条校对
- 场景只是静态图 → 每个场景都要有缓慢运镜或光影变化
- 画面过亮失去深夜感 → 整体压暗，只留局部光源
- 音频频谱硬跳 → 必须做 7 帧平滑
- 封面用截图拼 → 必须用 React 组件重新排版
- 字体走网络 → 必须本地打包三套字体

## 11. 禁止事项

- 不要使用任何外部图片、视频素材（全片纯代码绘制）
- 不要出现真实人物肖像、真实平台界面截图
- 不要煽情配乐大起大落（保持毛毡钢琴的克制）
- 不要字幕多行堆叠或遮挡主体
- 不要外链字体与资源
