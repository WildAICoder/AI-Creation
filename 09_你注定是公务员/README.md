# 09 · 你注定是公务员

> 123 BPM · 1 分 15 秒 · 国考上岸祝福对唱 MV。

![09 你注定是公务员 · 横版预览](./out/cover-4x3.png)

用 **Remotion + React + TypeScript** 全代码生成的动态歌词 MV。男女对唱把公考流程编成吉利洗脑曲：考完别对答案、行测涂卡申论冒烟、查分红榜、面试体检政审全过线，副歌一句「你注定是公务员」把祝福推到顶点。成片 1920×1080 / 30fps / 2256 帧，`out/` 含成片 MP4。

## 快速开始

```bash
cd 09_你注定是公务员
npm install
npm run studio   # Remotion Studio

npx remotion render src/index.tsx MV out/你注定是公务员.mp4 --codec=h264 --crf=18
```

## 主要功能

- **19 个场景节点**：片头、两段主歌、两段口播、副歌、最终副歌与尾声。
- **多套皮肤**：`pop1`–`pop4`、`cream`、`pastel`、`aurora`、`red`、`obsidian`。
- **动态 HUD**：自信指数、笔温、上岸进度、编制、转发数等。
- **字幕重点词高亮** + 频谱条 + 切镜闪光；逐帧音频数据来自 `audioSpectrum.json`。

## 工程结构

```text
09_你注定是公务员/
├── public/      # 音频、字体、横竖版主视觉
├── src/
│   ├── index.tsx / theme.ts
│   ├── data/       # 时间轴与频谱
│   └── components/ # 舞台、HUD、字幕、频谱、封面、场景
├── scratch/     # 歌词、转录与人声包络
└── out/         # 成片 MP4 与封面
```

[返回仓库主页](../README.md)
