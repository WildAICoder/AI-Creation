# 07 · 爆款短视频创作插件 (v1.2.1)

> Suno 提示词 → 精准卡点 MV → 横竖版封面与发布文案，一条流水线完成。

![07 爆款短视频创作插件 · 横版预览](./assets/banner.svg)

爆款短视频音乐 MV 创作插件，把 **Suno 洗脑音乐提示词 → 0.1 秒级精准卡点 Remotion 动态 MV → 高点击率 3:4 / 4:3 封面图与发布文案** 打包为可一键启停的统一插件。

## 安装

仓库内目录为 `07_爆款短视频创作插件`，原始安装包为仓库根目录的 `viral-mv-studio-v1.2.1.zip`（解压后目录名为 `viral-mv-studio`）。

```powershell
# Windows：解压到 Antigravity 全局插件目录
Expand-Archive -Path ".\viral-mv-studio-v1.2.1.zip" -DestinationPath "$env:USERPROFILE\.gemini\config\plugins" -Force
```

```bash
# macOS / Linux
mkdir -p ~/.gemini/config/plugins
unzip -o viral-mv-studio-v1.2.1.zip -d ~/.gemini/config/plugins/
```

## 三个技能

- **suno-viral-prompt**：120 BPM 男女对唱洗脑模板、反硬广铁律、一句一场景法则。
- **audio-to-remotion-mv**：0.1 秒级低音与人声双能量时间轴，一句一幕、先静帧质检再渲染。
- **remotion-social-covers**：无字 3D 主视觉 + `<Still>` 矢量排版，输出 1200×1600 与 1600×1200 PNG。

渲染需要 Node.js 18+、FFmpeg/FFprobe、Python 3.9+（librosa / numpy / scipy）与本机中文字体。

## 工程结构

```text
07_爆款短视频创作插件/
├── plugin.json
├── assets/         # logo 与横版 banner
└── skills/
    ├── audio-to-remotion-mv/
    ├── remotion-social-covers/
    └── suno-viral-prompt/
```

[返回仓库主页](../README.md)
