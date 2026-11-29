# 你注定是公务员

> 123 BPM · 1 分 15 秒 · 国考上岸祝福对唱 MV

![竖版封面](./out/cover-3x4.png)

![横版封面](./out/cover-4x3.png)

用 **Remotion + React + TypeScript** 全代码生成的动态歌词 MV。男女戏精对唱把公考流程编成一段吉利洗脑曲：考完先别对答案、猜的全对不用看，行测涂卡申论写到笔生烟，查分红榜、面试体检政审全过线，副歌一句「你注定是公务员」把祝福推到顶点。

成片规格：**1920×1080 / 30fps / 2256 帧（约 75.2 秒）**，音频为 `public/audio.mp3`，Remotion 合成 ID 为 `MV`。`out/` 里已含渲染好的 `你注定是公务员.mp4` 与横竖版封面。

## 预览与渲染

```bash
cd 你注定是公务员
npm install
npm run studio   # Remotion Studio 预览
```

如需重新渲染：

```bash
npx remotion render src/index.tsx MV out/你注定是公务员.mp4 --codec=h264 --crf=18
```

## 场景结构

| 段落 | 时间 | 内容 |
|---|---|---|
| 片头 | 0–2s | 吉利开场 |
| 主歌 1 | 2–17.68s | 考完别对答案、行测申论、考场门口风都甜、庆功宴 |
| 口播 1 | 17.68–23.96s | 「查分那天我请全村吃席，一个都不许缺席」 |
| 主歌 2 | 23.96–39.68s | 好运签收、查分高到离谱、面试体检政审、红榜全家转发 |
| 副歌 1 | 39.68–55.38s | 岸岸岸 / 编编编 / 前程似锦 / 喜糖备好 |
| 口播 2 | 55.38–62.32s | 哎呀妈呀这歌太吉利了、喜糖记得买双份 |
| 最终副歌 | 62.32–70.08s | 编编编编 / 圆圆圆圆，情绪最高点 |
| 尾声 | 70.08–75.2s | 「你的录用通知，在路上了哦~」 |

逐句时间轴见 `src/data/timeline.ts`；`scratch/` 保留歌词草稿、转录稿与人声包络，用于对齐音频。

## 视觉与音频

- 多套 `world` 皮肤：`pop1`–`pop4`、`cream`、`pastel`、`aurora`、`red`、`obsidian`，在喜剧段落与祝福段落间切换。
- `TopHUD` 显示动态指标：自信指数、笔温、心情甜度、上岸进度、编制、转发数等。
- `SpectrumBar` 随逐帧频谱起伏，`CutFlash` 负责场景切换闪光，重点词在字幕里高亮。
- `theme.ts` 提供 `getBeatPulse`、`getBassEnergy`、`getSpectrumBands`，`audioSpectrum.json` 存放逐帧音频分析数据。

## 工程结构

```text
你注定是公务员/
├── package.json / tsconfig.json / remotion.config.ts
├── public/      # 音频、字体、横竖版主视觉
├── src/
│   ├── index.tsx          # 合成注册与 MV 主组件
│   ├── theme.ts / data/   # 配色、时间轴、频谱
│   ├── components/        # 舞台、HUD、字幕、频谱、封面、场景
│   └── ...                
├── scratch/     # 歌词、转录、人声包络
└── out/         # 成片 MP4 与封面
```

[返回仓库主页](../README.md)
