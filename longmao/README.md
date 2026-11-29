# 雨夜前川站 · 龙猫

![竖版封面](./outputs/龙猫雨夜站台-竖版3比4.png)

![横版封面](./outputs/龙猫雨夜站台-横版4比3.png)

用 **Three.js + TypeScript + Vite** 构建的吉卜力风雨夜公交站微缩场景：龙猫撑伞站在前川站牌下陪小梅等车，弯曲路灯洒下暖金光，雨水沿伞骨滑落、在地上打出涟漪，萤火虫在林间漂浮，公交会真的进站、开门、发车。几何、贴图与着色器全部由代码生成，无外部模型或图片素材。

## 快速开始

```bash
cd longmao
npm install
npm run dev      # http://localhost:5173
npm run build    # 类型检查 + 构建到 dist/
npm run preview  # http://localhost:4173
```

`dist/` 已包含可直接托管的构建产物。

## 场景与交互

- **视角**：默认跨公路电影机位（V1），内置 `V1`–`V6` 六个 QA 预设视角，并支持鼠标拖拽环绕、滚轮缩放的 `OrbitControls` 自由视角。
- **点击互动**：路灯开关、站牌摇摆、雨伞换成荷叶、摇伞甩水、龙猫咧嘴蹦跳、地面水滴涟漪。
- **公交进站**：右下角「进站」按钮触发完整的进站 → 开门/上客 → 发车流程，配到站提示音、刹车、开门与龙猫脚步声。
- **雨夜氛围**：`RainSystem` 处理伞面雨珠与水花，`wetGroundShader` 做湿地面反射，`volumetricLampShader` 做灯光体积感，`FireflySystem` 做萤火虫粒子。
- **画面风格**：`ghibliToonMaterial` 卡通材质、`inkOutline` 描边、`UnrealBloomPass` 辉光与暖调电影暗角后期，追求治愈系绘本感而非写实渲染。
- **音频**：`AmbientAudio` 用 Web Audio API 程序化合成雨声、路灯开关、公交到站/刹车/开门、脚步与小龙猫叫声。

## 场景规格

统一尺度 1 unit = 1 米，地面与站台基准 `Y = 0`。公路为穿过森林的东西向微弯乡间柏油路，站台、龙猫、小梅、路灯、苔丘与左右树木的位置在 `src/config/sceneSpec.ts` 中集中定义，色板为深靛暮夜 + 暖金路灯。QA 接口 `window.__TOTORO_QA__` 可切换视角、触发公交/路灯/站牌并执行静帧检查。

## 工程结构

```text
longmao/
├── index.html / package.json / tsconfig.json / vite.config.ts
├── src/
│   ├── main.ts                 # 渲染循环、后期、交互与 QA 钩子
│   ├── config/sceneSpec.ts     # 坐标、色板、镜头规范
│   ├── builders/               # 龙猫、小梅、公交站、雨伞、路灯、森林、地面、公交
│   ├── animation/              # 场景动画与公交进站状态机
│   ├── effects/                # 雨、萤火虫、环境音
│   ├── shaders/                # 卡通材质、描边、雨、体积光、湿地
│   ├── textures/               # 程序化绘本贴图
│   └── ui/OverlayHUD.ts        # 极简「进站」按钮
├── outputs/                    # 横竖版封面
└── dist/                       # 已构建静态站点
```

[返回仓库主页](../README.md)
