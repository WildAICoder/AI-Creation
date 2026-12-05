# 06 · 英伟达逼空大阳线

> 123 BPM · 1 分 30 秒 · 股市戏精对唱 MV。

![06 英伟达逼空大阳线 · 横版预览](./out/prev_candle.png)

用 **Remotion + React + TypeScript** 全代码生成的动态歌词 MV。主题是 NVDA 逼空大戏：从 $125 做空、财报暴跌、十一天翻脸，到 $165 垂直大阳线、近万亿市值化成烟、大空头彻底栽。成片 1920×1080 / 30fps / 2690 帧。

## 快速开始

```bash
cd 06_英伟达逼空大阳线
npm install
npm run studio       # Remotion Studio
npm run typecheck

npx remotion render src/index.ts NvdaShortMV out/nvda-short-mv.mp4 --codec=h264 --crf=18
```

## 主要功能

- **多幕结构**：片头、两段主歌、两段口播、副歌、最终副歌与尾声。
- **强反差皮肤**：`obsidian`、`cream`、`lightPastel`、`deepAurora`、`popGreen`、`popCrimson`、`arcticMood` 随叙事切换。
- **动态 HUD**：SHORT SQUEEZE 与股价指标。
- **静帧质检**：`out/prev_*.png` 为渲染前检查图。

## 工程结构

```text
06_英伟达逼空大阳线/
├── public/       # 音频、字体
├── src/
│   ├── index.ts / Root.tsx / MainMV.tsx
│   ├── theme.ts / fonts.css / data/
│   ├── components/  # 字幕、吉祥物、频谱、HUD、舞台
│   └── scenes/      # 8 幕
└── out/          # 静帧质检图
```

[返回仓库主页](../README.md)
