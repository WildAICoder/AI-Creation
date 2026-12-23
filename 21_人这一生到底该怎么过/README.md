# 21 · 人这一生到底该怎么过

![21 人这一生到底该怎么过 · 横版预览](./outputs/人这一生到底该怎么过-横版4比3.png)

凌晨两点问 GPT-6.3：人这一生到底该怎么过？这次不让它列一二三点，而是代入会老、会累、也会后悔的普通人来回答。全片纯代码绘制，37 个快切场景串联「等日子」「深夜关灯」「雨夜小馆」「晒太阳的下午」，4 分 30 秒，1920×1080 / 30fps / 8094 帧。

- **技术**：Remotion 4 · React 19 · TypeScript · 程序化 Canvas · 音频频谱驱动
- **运行**：`npm install && npm run dev`（Remotion Studio）
- **渲染**：`npx remotion render LifeEssay-16x9 out/life-essay.mp4`
- **详细**：[发布文案](./outputs/人这一生到底该怎么过-发布文案.md)

## 结构与时间轴

| 段 | 时间 | 内容 |
|---|---|---|
| 01 Opening | 0:01–0:10 | GPT-6.3 电脑屏幕开场（真实感发光屏） |
| 02 Waiting for Life | 0:11–0:49 | 活到一半才反应过来：一直在等日子，把今天当彩排 |
| 03 Midnight & Self-Forgiveness | 0:50–1:44 | 深夜舍不得睡、太紧绷、别审判当年的自己 |
| 04 Cherish People | 1:45–2:28 | 珍惜身边人 |
| 05 How to Live | 2:29–3:14 | 到底该怎么活 |
| 06 Golden Hour Reflection | 3:16–4:00 | 晒着太阳的下午，回想这辈子 |
| 07 Outro | 4:01–4:19 | 回到 GPT 屏幕，收束「该怎么好好活着」 |

- 共 **118 条逐帧对齐字幕**（单句、零中文标点、重点词高亮）
- 开场 0–11.3s 与收尾 240.8–252.2s 为 GPT 电脑屏幕镜头，首尾呼应
- 中间 37 个快切场景，0.35s 交叉淡化 + 轻微 Ken Burns 缩放
- 全片暗角 + 底部极细进度线

## 工程结构

```
21_人这一生到底该怎么过/
├── src/
│   ├── Root.tsx              注册主片与两张封面 Still
│   ├── LifeEssayVideo.tsx    主合成：音频 + 开场/收尾 + 场景 + 字幕 + 暗角
│   ├── data/timeline.ts      8094 帧时间轴 + 116 条字幕 cue
│   ├── data/audioSpectrum.json  逐帧频谱（驱动画面律动）
│   ├── cinema/               GPT 电脑屏镜头 + 字幕组件
│   ├── codeCinema/           场景主体（ScenesPart1–3 + v2/ 精细化场景）
│   ├── covers/SocialCovers.tsx  横竖版封面组件
│   ├── audioUtils.ts         频谱能量读取工具
│   └── fonts.ts              本地字体加载
├── public/                   audio.mp3 + 三套字体
├── outputs/                  横竖版封面 + 发布文案
└── remotion.config.ts        Rspack / jpeg 帧 / 预挂载 2s
```

[返回主页](../README.md)
