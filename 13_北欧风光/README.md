# 13 · 北欧极光夜

> 0 实拍、0 视频，代码写出一整夜北欧极光。

![13 北欧极光夜 · 横版预览](./outputs/北欧极光夜-横版4比3.png)

电影级 3D 场景：用 Blender 程序化生成罗弗敦峡湾雪村、冷杉林、溪流与拱桥，再用 Three.js + GLSL 实时算出极光、水面倒影与飘雪，配合同样由代码合成的 84 秒无缝循环 BGM。五段电影运镜可自动巡游，也能自由漫游走进渔村。

## 快速开始

```bash
cd 13_北欧风光
npm install
npm run dev      # Vite 开发服务器
npm run build
npm run preview
```

## 交互

| 按键 | 功能 |
|---|---|
| `H` | 隐藏 / 显示界面 |
| `M` | 背景音乐开关 |
| `1`–`5` | 切换五段电影机位 |

顶部可切换「电影巡游 / 自由漫游」；微调面板实时调节极光强度、流速、水面波纹、Bloom、音乐音量与飘雪。

## 主要功能

- **GLSL 着色器**：天空、极光帘幕、峡湾平面反射与波纹。
- **程序化建模**：`generate_nordic_night.py` 用 Blender 导出 `nordic_night.glb`。
- **程序化 BGM**：`generate_nordic_bgm.py` 合成 D 小调 84 秒无缝立体声环境曲。
- **五段运镜**：`cameraDirector.js` 管理预设机位与自由漫游。

## 工程结构

```text
13_北欧风光/
├── generate_nordic_night.py / generate_nordic_bgm.py
├── public/      # GLB、BGM、Draco 解码器
├── src/
│   ├── main.js
│   ├── shaders/  # 天空、极光、水面
│   └── scene/    # 加载、材质增强、后期、运镜、音频
├── outputs/     # 横竖版封面与发布文案
└── dist/        # 已构建静态站点
```

[返回仓库主页](../README.md)
