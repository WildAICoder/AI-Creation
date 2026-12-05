# 原木奶油风双人电竞书房

![竖版封面](./outputs/双人电竞书房-竖版3比4.png)

![横版封面](./outputs/双人电竞书房-横版4比3.png)

把网友的 3.15×3.25m 小房间 **1:1 做成可 360° 逛的 3D 网页**。Blender 5.3 建模 + Three.js 实时渲染：3.25m 悬浮榉木双人桌、通顶暖白吊柜与手办格、飘窗 3D 打印工作站、原木洞洞板墙、1.58m 奶油沙发与极窄黑框长虹玻璃移门。看向某一面时对应外墙会自动隐藏，不挡视线。

## 运行

```bash
cd 原木风/web
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # 构建到 web/dist/
npm run preview
```

`web/dist/` 已包含构建产物；`web/node_modules/` 不入库。

## 交互

- **左键拖拽**旋转，**滚轮**缩放，**右键拖拽**平移。
- 点击**长虹玻璃移门**可开关。
- `C` 剖切外墙，`H` 显示 / 隐藏控制栏。
- 九个预设视角：全景总览、双人桌面、3m 正视图、右桌装备、3D 打印飘窗、洞洞板墙、长虹移门、外部鸟瞰、平面俯视。
- 灯光模式：日光 / 落日 / 开黑；可切换尺寸标注、细节热点与剖切外墙。

## 工程结构

```text
原木风/
├── blender/           # Blender 源工程与程序化建模脚本
│   ├── build_room.py / parts/    # 建筑、桌面、窗与右侧、材质等模块
│   ├── generate_textures.py / textures/
│   ├── render_social_covers.py / compose_social_covers.py
│   ├── gaming_room.blend / gaming_room.blend1
│   └── qa_renders/    # 多视角检查图
├── 图/                 # 23 张原始参考图（保留网友提供的长文件名）
├── outputs/           # 横竖版封面与发布文案
└── web/               # Three.js 网页展厅
    ├── index.html / src/main.js / src/style.css
    ├── public/models/gaming_room.glb
    ├── dist/          # 已构建静态站点
    └── package.json / vite.config.js
```

贴图由 `blender/generate_textures.py` 程序化合成并打包进 `.blend` 与 GLB，不依赖外部 CDN。

[返回仓库主页](../README.md)
