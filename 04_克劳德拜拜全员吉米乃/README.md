# 04 · 克劳德拜拜全员吉米乃

> 123 BPM · 1 分 15 秒 · 戏精对唱 MV。

![04 克劳德拜拜全员吉米乃 · 横版预览](./public/hero-4x3.jpg)

用 **Remotion + React + TypeScript** 全代码生成的动态歌词 MV。主题是「刚续会员秒封号，连夜搬家投奔 Gemini」：男女戏精对唱吐槽封号、换节点改时区、发个你好就爆，最后全员上岸吉米乃。成片 1920×1080 / 30fps / 2249 帧。

## 快速开始

```bash
cd 04_克劳德拜拜全员吉米乃
npm install
npm run studio   # Remotion Studio，端口 3000
npm run render   # 渲染到 out/claude-to-gemini-mv.mp4
```

## 主要功能

- **8 幕结构**：片头、主歌 1、口播 1、主歌 2、副歌 1、口播 2、最终副歌、尾声。
- **吉祥物角色**：两位 Mascots 承担戏精对唱表演。
- **0.1 秒级对齐**：字幕逐句对齐到 123.05 BPM 的真实音频 onset。
- **视觉组件**：高亮药丸字幕、频谱条、TopHUD 指标、多套舞台灯光皮肤。

## 工程结构

```text
04_克劳德拜拜全员吉米乃/
├── public/        # 音频、字体、横竖版主视觉
├── src/
│   ├── index.ts / Root.tsx / MVComposition.tsx
│   ├── theme.ts / data/
│   ├── components/  # 字幕、吉祥物、频谱、HUD、舞台
│   ├── scenes/      # 8 幕
│   └── covers/      # 横竖版封面
└── out/
```

[返回仓库主页](../README.md)
