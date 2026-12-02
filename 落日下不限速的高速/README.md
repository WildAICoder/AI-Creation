# 落日下不限速的高速

![竖版封面](./outputs/滨海高速超跑-竖版3比4.png)

![横版封面](./outputs/滨海高速超跑-横版4比3.png)

用 **Blender 5.3 建模 + Three.js / WebGL 实时渲染** 做的浏览器第一视角滨海高速驾驶体验。右侧是随波光起伏的实时海浪，左侧是松林山坡与对向车流，弯道与缓坡绵延向前；中置 V10 超跑支持前挡风 POV（带实时后视镜）、车尾追随与自由环绕视角，内置程序化 V10 换挡声浪，以及前后向碰撞与飞跃护栏物理效果。

## 运行

```bash
cd 落日下不限速的高速/web
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # 构建到 web/dist/
npm run preview  # http://127.0.0.1:4173
```

`web/dist/` 已包含可直接托管的构建产物（HTML/JS/CSS、11 个 GLB 模型与渲染图）。`web/node_modules/` 不入库。

## 驾驶操作

| 按键 | 功能 |
|---|---|
| `W` / `↑` | 加速 |
| `S` / `↓` | 刹车减速 |
| `A` / `D` | 转向变道 |
| `Space` | 紧急制动 |
| `C` | 切换视角（POV / 追随 / 环绕） |
| `M` | 开关 V10 声浪 |
| `1`–`4` | 切换天光时段（晴空 / 日出 / 暮色 / 晴夜） |
| `P` | 暂停 / 继续 |
| `R` | 回正车道 |

风挡 HUD 显示数字车速、限速标牌、挡位、转速、导航与三车道 ADAS 感知；支持触屏方向按钮。

## Studio 控制面板

按 `H` 展开，三个标签页：

- **驾驶与视角**：暂停/重置行程、6 种专属涂装（钛影灰、跃马红、深海蓝、珍珠白、赛道黄、曜石黑）、街道/赛道排气、POV/追随/环绕、镜头 FOV。
- **天光与 HUD**：晴空/日出/暮色/晴夜预设、太阳高度角、大气薄雾、实时投影、光学泛光、HUD 亮度、ADAS 开关。
- **Blender 联动**：检查 Blender 工程状态、查看 Cycles 渲染对比预览帧、重新导出 GLB。

## 工程结构

```text
落日下不限速的高速/
├── blender/          # Blender 5.3 场景生成、贴图脚本、.blend 源工程与渲染帧
│   ├── build_scene.py / environment.py / vehicles.py / scene_utils.py
│   ├── make_textures.py / textures/
│   ├── highway_pov.blend / highway_pov.blend1
│   └── renders/      # Cycles 对照帧
├── outputs/          # 横竖版封面与社交发布文案
└── web/              # Three.js 实时预览
    ├── index.html / vite.config.js / package.json
    ├── src/          # 主循环、公路路径、天空、海浪、车流、HUD、碰撞特效、引擎音
    ├── public/models/# 11 个 GLB：超跑、座舱、路面、松树立交、灯柱、车流等
    ├── public/renders/
    └── dist/         # 已构建静态站点
```

3D 几何由 Blender 脚本生成并导出为 GLB，贴图由 `make_textures.py` 程序化合成，声音由 `engineAudio.js` 实时合成；不依赖外部 CDN 素材。

[返回仓库主页](../README.md)
