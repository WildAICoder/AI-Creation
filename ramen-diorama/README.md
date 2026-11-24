# 宵雨小巷

以参考图为依据的雨夜街角微缩场景。西侧与后侧四间町屋组成 L 形围合，双坡瓦顶、山墙与侧面木窗覆盖完整建筑进深；顺着街角走入后巷，能看到自行车、后门雨篷、送货箱、长凳与壁灯。人物为固定姿态的风格化模型。

![街角成图](./renders/yoi-ame.png)

![拆顶室内](./renders/interior.png)

## 打开方式

- **Blender**：打开 `blender/yoi-ame.blend`。模型、灯光、相机与打包材质均包含在文件内，场景按底座、店铺、屋顶、吧台与厨房、人物、街巷道具、樱树分组。隐藏 `03 ROOF` 可查看室内。
- **网页预览**：双击 `preview.cmd` 启动本地服务（需 Node.js），浏览器访问 `http://127.0.0.1:4175/`；也可在目录内运行 `node serve.mjs`。
- **GLB**：`web/assets/yoi-ame.glb` 含模型分组与基础材质，可导入 Blender 或其他 glTF 2.0 工具，网页内也可直接下载。
- **渲染图**：`renders/yoi-ame.png` 为街角成图，`renders/rear.png` 为后巷视角，`renders/interior.png` 为拆顶细节图；`outputs/` 为社交媒体横竖版封面。

## 网页交互

拖拽旋转 · 滚轮缩放 · 屋顶显隐 · 降雨开关 · 复位视角 · 街角 / 店内 / 后巷三个预设机位 · 下载 GLB。

## 场景内容

| 分组 | 内容 |
|---|---|
| `PLINTH` | 木底座、铜带、石缝、排水沟、井盖与高低错落的石地面 |
| `SHOP` | 侧背墙、榫接立柱、门窗、席位平台与构造完整的斜屋面山墙 |
| `ROOF` | 檩梁、曲面铺瓦、滴水圆瓦、脊瓦、匾额与檐下灯组，可独立显隐 |
| `KITCHEN` | L 形木吧台、操作台、汤锅、挂件、瓷碗、筷筒、配料与货架 |
| `PATRONS` | 一位厨师与四位客人，固定姿态，按支承高度定位 |
| `ALLEY` | 四间町屋、后巷与西侧便道、三辆自行车、送货箱、壁灯与长凳 |
| `SAKURA` | 分叉树干、立体花瓣、花蕊、枝头花簇与散落花瓣 |

材质细节：瓦面保留窄缝与釉色差，木料有纵纹、端面、板缝与倒角，石板带边缘磨耗；碗、盆、汤锅、瓶口与花槽使用真实凹腔。

## 工程结构

```text
ramen-diorama/
├── blender/    # bpy 生成脚本、贴图、.blend 源工程
├── web/        # index.html / style.css / viewer.js、GLB 与本地 three.js
├── renders/    # 成图、后巷、拆顶渲染
├── outputs/    # 横版 4:3 与竖版 3:4 封面
├── qa/         # 场景设计、几何检查、网页与视角截图
├── preview.cmd # Windows 一键预览
└── serve.mjs   # 零依赖本地静态服务
```

## 重新生成与检查

在 Windows 项目根目录运行（使用随项目提供的贴图与字库，需 PATH 中有 Blender）：

```powershell
blender -b --python-exit-code 1 -P ./blender/build_scene.py -- --size 1440 --samples 47
```

`qa/geometry.json` 记录场景统计与关键装配检查：1774 个网格对象、1,447,742 个三角面、`invalid_geometry` 为空；覆盖邻铺进深、屋顶净空、樱枝与檐口、衣物与台面、碗具支承、车轮落地等。渲染与网页复核截图在 `qa/`。

详细设计见 [qa/scene-spec.md](./qa/scene-spec.md) · [返回仓库主页](../README.md)
