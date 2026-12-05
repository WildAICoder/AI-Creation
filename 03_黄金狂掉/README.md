# 03 · 黄金狂掉

> 126 BPM · 1 分 52 秒 · 全代码生成的动态歌词 MV。

![03 黄金狂掉 · 横版预览](./out/cover-4x3.png)

基于 **Remotion + React + TypeScript** 的动态歌词 MV。画面、节拍脉冲、频谱、逐句字幕与场景切换全部由代码生成，主题是黄金价格从 5598 跌到 3502 的断崖回撤与风险提示。成片规格 1920×1080 / 30fps / 3358 帧。

## 快速开始

```bash
cd 03_黄金狂掉
npm install
npm run dev      # Remotion Studio
npm run build    # 渲染到 out/gold-crash-mv.mp4
```

## 主要功能

- **9 个场景**：冷开场、两段主歌、两段口播、两次副歌、最终副歌与尾声。
- **音频驱动**：逐帧 beats / bass / rms / 频段能量驱动画面脉冲与频谱条。
- **动态字幕**：前缀 + 高亮药丸、逐词延时弹入。
- **多套场景皮肤**：暗色、珊瑚、浅色、奶油，配合 HUD 回撤指标。

## 工程结构

```text
03_黄金狂掉/
├── public/     # 音频、字体、横竖版主视觉
├── src/
│   ├── Root.tsx / GoldCrashMV.tsx
│   ├── theme.ts / data/       # 时间轴与逐帧频谱
│   ├── components/            # 背景、HUD、字幕、频谱、特效
│   └── scenes/ / covers/      # 场景与封面合成
└── out/        # 已渲染封面
```

[返回仓库主页](../README.md)
