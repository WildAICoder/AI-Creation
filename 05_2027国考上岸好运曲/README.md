# 05 · 2027国考上岸好运曲

> 120 BPM · 1 分 30 秒 · 红金喜庆祝福 MV。

![05 2027国考上岸好运曲 · 横版预览](./out/cover-4x3.png)

用 **Remotion + React + TypeScript** 全代码生成的祝福向动态歌词 MV。以「听完这首歌，国考就上岸」为核心，红金喜庆视觉配高燃节奏：鸿运当头、神笔加持、逢考必过、笔试 NO.1。成片 1920×1080 / 30fps / 2687 帧。

## 快速开始

```bash
cd 05_2027国考上岸好运曲
npm install
npm run studio       # Remotion Studio
npm run typecheck

npx remotion render src/index.ts Guokao2027MV out/guokao-2027-mv.mp4 --codec=h264 --crf=18
```

## 主要功能

- **18 个场景节点**：片头、两段主歌、两段口播、副歌、最终副歌与尾声。
- **红金视觉**：`imperialCrimson` 主皮肤，搭配 `lightPastel` / `deepAurora` 情绪反差。
- **动态 HUD**：LUCK STATUS 大吉、欧气 +999%、笔试 NO.1 等指标。
- **字体打包**：Noto Sans SC、Noto Serif SC、Cascadia Code，离线可渲染。

## 工程结构

```text
05_2027国考上岸好运曲/
├── public/       # 音频、三套字体、横竖版主视觉
├── src/
│   ├── Root.tsx / GuokaoMV.tsx
│   ├── theme.ts / styles.css / data/
│   ├── components/  # 字幕、吉祥物、频谱、HUD、舞台
│   ├── scenes/ / covers/
└── out/          # 已渲染封面
```

[返回仓库主页](../README.md)
