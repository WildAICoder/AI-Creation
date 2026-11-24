# 暴风雨中的海上灯塔

> 外面是末日，屋里是归处。

![外景全貌](./captures/exterior.png)

![室内暖光](./captures/interior.png)

基于 **Three.js + Blender + Vite** 的可交互实时 3D 电影场景。核心设计原则：室外极端暴风雨孤岛与室内守塔人小屋位于**同一套统一尺度的真实三维空间**中——透过 5 扇海景雨窗看到的是外面同一片实时巨浪与闪电，从室外也能透过凸窗看见屋内的扶手椅、提灯与炉火。自动导览沿石阶穿过真实敞开的木门入室，零瞬移、零穿墙、零假背景贴图。

## 快速开始

环境要求：Node.js 18+。依赖包不入库，首次运行需安装。

```bash
cd lighthouse-storm
npm install
npm run dev
```

浏览器访问 `http://127.0.0.1:5173/`。

生产构建：

```bash
npm run build     # 输出到 dist/
npm run preview   # http://127.0.0.1:4173/
```

## 体验内容

- **45 秒自动导览**：高空环绕灯塔 → 俯冲至石阶木廊 → 穿门入室 → 室内细节 → 回望风暴定格。可播放/暂停、拖动进度、切换机位。
- **纯鼠标自由视角**：左键拖拽 360° 旋转，右键拖拽平移，滚轮缩放，双击场景任意位置重新聚焦中心。
- **3D 物件互动**：点击木门、壁炉、茶几提灯、屋顶吊灯、复古收音机、黄铜望远镜，触发动画、光影或音效。
- **实时环境**：Gerstner 巨浪与岸礁白沫、斜向暴雨与分叉闪电、灯塔体积光柱、外冷内暖布光、窗口流动雨痕与炉火火星。
- **空间音频**：Web Audio API 程序化合成海浪、风雨、远雷与壁炉声；入室后低通滤波自动降低，风雨声自然变闷。
- **横竖屏与画质**：支持 16:9 / 9:16 重构图与高/中/低画质档位。

### 操作

| 操作 | 方式 |
|---|---|
| 播放 / 暂停 | `Space` 或底部按钮 |
| 隐藏 / 显示 UI | `H` 或右上角「隐藏 UI」 |
| 旋转 / 平移 / 缩放 | 左键拖拽 / 右键拖拽 / 滚轮 |
| 重新聚焦 | 双击 3D 场景任意位置 |
| 音效开关 | 底部 `🔇 声音`（浏览器要求首次手动点击解锁） |

URL 参数方便录屏与截图：`?preset=exterior|interior|stairs|window_outside|window_closeup|hearth` 直达机位，`?aspect=vertical` 竖屏，`?ui=0` 隐藏界面，`?lightning=1` 立即闪电，`?t=12.5` 跳转并暂停。

## 工程结构

```text
lighthouse-storm/
├── index.html / package.json / vite.config.js
├── blender/        # bpy 建模与贴图脚本、.blend 源工程
├── public/models/  # 礁石、灯塔、小屋、家具、栈道、木艇 GLB
├── public/textures/# 程序化 PBR 贴图
├── src/
│   ├── main.js     # 渲染循环、交互与后期处理
│   ├── scene/      # 海浪、风暴、光束、灯光、室内特效、世界加载
│   ├── animation/  # 导览样条与机位预设
│   ├── audio/      # 程序化环境音
│   ├── controls/   # 鼠标自由视角
│   └── ui/         # HUD 与控制面板
├── captures/       # 实机截图与俯视布局图
├── outputs/        # 发布文案与封面
└── dist/           # 已构建静态站点
```

## 素材与重新生成

- 3D 几何由 `blender/build_scene.py` 原创生成，PBR 贴图由 `blender/generate_textures.py` 程序化合成，环境音由 `src/audio/stormAudio.js` 实时合成；不依赖外部 CDN 或第三方音频素材。
- 如需重新导出模型：

```bash
python blender/generate_textures.py
"C:\Program Files (x86)\blender-5.3.0-windows-x64\blender.exe" --background --python blender/build_scene.py
```

## 已知限制

- 海面飞沫与体积光柱为实时着色器 + 分层粒子近似，而非离线流体/体素渲染。
- 超近距下布料与皮革细节不等同离线 Path Tracing。
- 浏览器自动播放策略要求用户手动点击一次声音按钮才能解锁音效。

更多资料：[俯视布局图](./captures/layout_plan.png) · [竖屏预览](./captures/vertical-preview.png) · [原始 AI 提示词](./00_完整AI提示词_ThreeJS+Blender.md) · [发布文案](./outputs/暴风雨海上灯塔-发布文案.md) · [返回仓库主页](../README.md)
