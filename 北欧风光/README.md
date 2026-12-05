# 北欧极光夜

![竖版封面](./outputs/北欧极光夜-竖版3比4.png)

![横版封面](./outputs/北欧极光夜-横版4比3.png)

**0 实拍、0 视频**的电影级 3D 场景：用 Blender 程序化生成罗弗敦峡湾雪村、冷杉林、溪流与拱桥，再用 Three.js + GLSL 实时算出极光、水面倒影与飘雪，配合同样由代码合成的 84 秒无缝循环 BGM。五段电影运镜可自动巡游，也能切换自由漫游走进渔村。

## 运行

```bash
cd 北欧风光
npm install
npm run dev      # Vite 开发服务器
npm run build    # 构建到 dist/
npm run preview
```

`dist/` 已包含可直接托管的构建产物（含 GLB 与 BGM）。

## 交互

| 按键 | 功能 |
|---|---|
| `H` | 隐藏 / 显示界面 |
| `M` | 背景音乐开关 |
| `1`–`5` | 切换五段电影机位 |

顶部「电影巡游 / 自由漫游」可切换自动导览与 `OrbitControls` 自由视角；微调面板可实时调节极光强度、流速、水面波纹、Bloom、音乐音量和飘雪。

## 视觉与音频

- `src/shaders/auroraShader.js`：GLSL 极光帘幕。
- `src/shaders/waterShader.js`：峡湾平面反射与波纹。
- `src/shaders/skyShader.js`：北欧夜空与星点。
- `src/scene/cameraDirector.js`：五段预设运镜与自由漫游切换。
- `generate_nordic_night.py`：Blender 4.x/5.x 程序化建模并导出 `nordic_night.glb`。
- `generate_nordic_bgm.py`：合成 D 小调 / D 多利亚 84 秒无缝立体声环境曲（钢琴、弦乐、冰晶钟琴、极地风声与卷积混响）。

## 工程结构

```text
北欧风光/
├── index.html / package.json / vite.config.js
├── generate_nordic_night.py   # Blender 场景与 GLB 生成
├── generate_nordic_bgm.py     # 程序化 BGM 合成
├── nordic_night.glb           # 根目录副本
├── public/                    # GLB、BGM、Draco 解码器
├── src/
│   ├── main.js
│   ├── shaders/               # 天空、极光、水面
│   └── scene/                 # 模型加载、材质增强、后期、运镜、音频
├── outputs/                   # 横竖版封面与发布文案
└── dist/                      # 已构建静态站点
```

[返回仓库主页](../README.md)
