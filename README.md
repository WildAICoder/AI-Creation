# AI-Creation · 暴风雨中的海上灯塔

> **外面是末日，屋里是归处。**

一个可交互的电影级 3D 场景工程：用 **Three.js + Blender + Vite** 把暴风雨中的海上孤岛、灯塔与守塔人小屋建在**同一套真实三维空间**里。室外是雷暴、巨浪、闪电与旋转的灯塔光束；穿过木门进入屋内，是壁炉、热茶、格纹毛毯与被雨痕覆盖的观海窗——窗外翻涌的仍是同一片实时海面。

| 外景全貌 | 室内暖光 |
|:---:|:---:|
| ![外景](./lighthouse-storm/captures/exterior.png) | ![室内](./lighthouse-storm/captures/interior.png) |

支持 16:9 横屏与 9:16 竖屏重构图，既适合浏览器直接体验，也适合录屏发布。

---

## 快速开始

环境要求：**Node.js 18+**。依赖包不入库，首次运行需安装。

```bash
cd lighthouse-storm
npm install
npm run dev
```

浏览器打开 `http://127.0.0.1:5173/`。

生产构建与本地预览：

```bash
npm run build     # 输出到 lighthouse-storm/dist/
npm run preview   # 预览地址 http://127.0.0.1:4173/
```

`dist/` 目录已包含可直接托管的静态产物（HTML、JS、CSS、GLB 模型与 PBR 贴图）。

---

## 核心特性

- **统一三维空间**：岩礁、灯塔、守塔人小屋、5 扇海景凸窗、石阶栈道与系泊木艇共享同一坐标系；室内外不是两张贴图或两段独立场景。
- **45 秒情绪导览**：从风暴上空环绕灯塔 → 俯冲沿石阶落至前廊 → 穿过真实敞开的木门 → 室内细节漫游 → 回望暴风雨定格，可播放、暂停、拖动进度。
- **纯鼠标自由视角**：左键拖拽 360° 旋转，右键拖拽平移，滚轮缩放，双击场景任意位置重新聚焦旋转中心；随时在「自动导览」和「自由视角」间切换。
- **3D 物件直接互动**：点击木门开关、壁炉添柴、茶几提灯与屋顶吊灯、复古收音机、黄铜望远镜，均有实时动画、光影或音效反馈。
- **实时环境系统**：Gerstner 巨浪与岸礁白沫、斜向暴雨与分叉闪电、灯塔体积光柱、外冷内暖的多光源布光、窗口流动雨痕与炉火火星。
- **声音随空间变化**：Web Audio API 程序化合成海浪、雨声、远雷与壁炉声；进入屋内后低通滤波自动降低截止频率，风雨声自然变闷。
- **横竖屏与画质档位**：顶部按钮切换 16:9 / 9:16 构图与高/中/低画质，适配录屏与不同性能设备。

---

## 操作速查

| 操作 | 方式 |
|---|---|
| 播放 / 暂停 | `Space` 或底部播放按钮 |
| 隐藏 / 显示 UI | `H` 或右上角「隐藏 UI」 |
| 自由旋转 / 平移 / 缩放 | 左键拖拽 / 右键拖拽 / 滚轮 |
| 重新聚焦旋转中心 | 双击 3D 场景任意位置 |
| 场景互动 | 悬停出现提示后直接点击门 / 壁炉 / 提灯 / 吊灯 / 收音机 / 望远镜 |
| 音效开关 | 底部 `🔇 声音` 按钮（浏览器策略要求首次手动点击解锁） |

URL 参数便于直接录制与截图：

| 参数 | 作用 |
|---|---|
| `?preset=exterior\|interior\|stairs\|window_outside\|window_closeup\|hearth` | 直达预设机位 |
| `?aspect=vertical` | 以 9:16 竖屏模式打开 |
| `?ui=0` | 隐藏全部 HUD，纯净画面 |
| `?lightning=1` | 加载后立即触发一次远处闪电 |
| `?t=12.5` | 跳转到导览的指定秒数并暂停 |

---

## 目录结构

```text
.
├── README.md                     # 本文件：仓库门面
└── lighthouse-storm/
    ├── README.md                 # 完整技术文档（空间坐标、导览节奏、验证记录）
    ├── 00_完整AI提示词_ThreeJS+Blender.md  # 原始创作需求与美术设定
    ├── 01/02_*.png               # 两张指定参考图
    ├── index.html                # 页面与 HUD 结构
    ├── package.json              # 依赖与脚本（three + vite）
    ├── vite.config.js
    ├── blender/                  # bpy 建模脚本、贴图生成脚本、.blend 源工程
    ├── public/models/            # 6 个 GLB：礁石、灯塔、小屋、家具、栈道、木艇
    ├── public/textures/          # 程序化 PBR 贴图
    ├── src/                      # 渲染循环、海浪/风暴/灯光/室内特效、导览、音频、UI
    ├── captures/                 # 实机截图与俯视布局图
    ├── outputs/                  # 发布文案与封面素材
    ├── dist/                     # 已构建静态站点
    └── cover-render.html         # 封面渲染页面
```

依赖包 `node_modules/` 不入库，克隆后通过 `npm install` 安装即可。

---

## 素材与版权

- **3D 几何**：`.blend` / `.glb` 全部由 `blender/build_scene.py` 原创生成。
- **PBR 贴图**：全部由 `blender/generate_textures.py` 程序化合成，已打包进模型，不依赖任何外部 CDN。
- **环境音效**：全部由 `src/audio/stormAudio.js` 通过浏览器原生 Web Audio API 实时合成，无第三方版权音频素材。

如需修改模型参数并重新导出：

```bash
cd lighthouse-storm
python blender/generate_textures.py
# 按本机 Blender 安装路径执行，例如：
"C:\Program Files (x86)\blender-5.3.0-windows-x64\blender.exe" --background --python blender/build_scene.py
```

---

## 更多资料

- [完整技术说明与空间布局](./lighthouse-storm/README.md)
- [俯视布局图](./lighthouse-storm/captures/layout_plan.png)
- [竖屏预览](./lighthouse-storm/captures/vertical-preview.png)
- [原始 AI 提示词](./lighthouse-storm/00_完整AI提示词_ThreeJS+Blender.md)
- [社交媒体发布文案与封面](./lighthouse-storm/outputs/暴风雨海上灯塔-发布文案.md)
