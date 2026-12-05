# AI-Creation

个人 AI 创作项目合集。每个项目一个中文目录，下面是当前作品。

## 暴风雨中的海上灯塔

![暴风雨中的海上灯塔 · 外景](./暴风雨中的海上灯塔/captures/exterior.png)

外面是末日，屋里是归处。用 Three.js + Blender 构建的可交互实时 3D 电影场景：雷暴孤岛、灯塔与守塔人小屋位于同一空间，穿过木门即可从狂暴外景进入炉火温暖的室内，而窗外翻涌的仍是同一片海。

- **技术**：Three.js · Blender · Vite
- **运行**：`cd 暴风雨中的海上灯塔 && npm install && npm run dev`
- **详细**：[项目 README](./暴风雨中的海上灯塔/README.md)

## 宵雨小巷

![宵雨小巷 · 街角](./宵雨小巷/renders/yoi-ame.png)

雨夜街角拉面店微缩场景。四间町屋组成 L 形围合，双坡瓦顶、后巷自行车与樱树构成完整街景；拆掉屋顶可看到吧台、厨房和固定姿态的人物。网页支持拖拽环绕、缩放、雨效与预设视角。

- **技术**：Blender · Three.js
- **运行**：双击 `宵雨小巷/preview.cmd`，浏览器访问 `http://127.0.0.1:4175/`
- **详细**：[项目 README](./宵雨小巷/README.md) · [场景设计](./宵雨小巷/qa/scene-spec.md)

## 黄金狂掉

![黄金狂掉 · 竖版封面](./黄金狂掉/out/cover-3x4.png)

用 Remotion + React 全代码生成的动态歌词 MV。126 BPM、1 分 52 秒，画面随音频频谱与节拍脉冲变化，逐句歌词字幕、场景皮肤和 HUD 指标都由代码驱动，主题是黄金价格暴跌与风险提示。

- **技术**：Remotion · React · TypeScript
- **运行**：`cd 黄金狂掉 && npm install && npm run dev`
- **详细**：[项目 README](./黄金狂掉/README.md)

## 克劳德拜拜全员吉米乃

![克劳德拜拜全员吉米乃 · 主视觉](./克劳德拜拜全员吉米乃/public/hero-3x4.jpg)

123 BPM 戏精对唱 MV：吐槽 Claude 秒封号、换节点改时区，最后全员搬家投奔 Gemini。吉祥物角色、高亮字幕与频谱全部由代码生成，约 1 分 15 秒。

- **技术**：Remotion · React · TypeScript
- **运行**：`cd 克劳德拜拜全员吉米乃 && npm install && npm run studio`
- **详细**：[项目 README](./克劳德拜拜全员吉米乃/README.md)

## 2027国考上岸好运曲

![国考上岸好运曲 · 竖版封面](./2027国考上岸好运曲/out/cover-3x4.png)

120 BPM 红金喜庆祝福 MV：鸿运当头、神笔加持、逢考必过，把考试焦虑做成一段可转发的上岸好运仪式，约 1 分 30 秒。

- **技术**：Remotion · React · TypeScript
- **运行**：`cd 2027国考上岸好运曲 && npm install && npm run studio`
- **详细**：[项目 README](./2027国考上岸好运曲/README.md)

## 英伟达逼空大阳线

![英伟达逼空大阳线 · K 线静帧](./英伟达逼空大阳线/out/prev_candle.png)

123 BPM 股市戏精对唱 MV：从 $125 做空到 $165 垂直大阳线，十一天翻脸、大空头彻底栽，把盘面做成洗脑短视频，约 1 分 30 秒。

- **技术**：Remotion · React · TypeScript
- **运行**：`cd 英伟达逼空大阳线 && npm install && npm run studio`
- **详细**：[项目 README](./英伟达逼空大阳线/README.md)

## 爆款短视频创作插件

![爆款短视频创作插件](./爆款短视频创作插件/assets/logo.svg)

爆款短视频 MV 创作插件：把 Suno 洗脑提示词、0.1 秒级卡点 Remotion MV、3:4 / 4:3 封面图与发布文案打包成一条流水线。仓库内保留了解压后的插件源码与原始 zip 安装包。

- **技术**：Agent Skills · Python · Remotion
- **安装**：解压 zip 后放入 `~/.gemini/config/plugins/`（详见插件 README）
- **详细**：[插件 README](./爆款短视频创作插件/README.md) · [下载 v1.2.1](./viral-mv-studio-v1.2.1.zip)

## 龙猫雨夜站台

![龙猫雨夜站台 · 竖版封面](./龙猫雨夜站台/outputs/龙猫雨夜站台-竖版3比4.png)

吉卜力风 Three.js 雨夜公交站微缩场景：龙猫撑伞陪小梅等车，路灯暖光、伞沿雨珠、水洼涟漪、萤火虫与公交进站动画全部实时生成，支持自由视角与物件点击互动。

- **技术**：Three.js · TypeScript · Vite
- **运行**：`cd 龙猫雨夜站台 && npm install && npm run dev`
- **详细**：[项目 README](./龙猫雨夜站台/README.md)

## 你注定是公务员

![你注定是公务员 · 竖版封面](./你注定是公务员/out/cover-3x4.png)

123 BPM 国考上岸祝福对唱 MV：考完先别对答案、行测涂卡申论冒烟、查分红榜、上岸编制，最后一句「你注定是公务员」。约 1 分 15 秒，`out/` 里已含成片 MP4。

- **技术**：Remotion · React · TypeScript
- **运行**：`cd 你注定是公务员 && npm install && npm run studio`
- **详细**：[项目 README](./你注定是公务员/README.md)

## 打工人的一天

![打工人的一天 · 示意图](./打工人的一天/preview.svg)

SuperMataFly 交互式像素艺术：拖动水晶透镜，在同一天 07:00–23:30 的「现实」与「另一面」之间切换，11 个时间切片串起打工人的一天。单文件 HTML，零依赖，双击即可打开。

- **技术**：单文件 HTML · CSS · JavaScript
- **运行**：双击 `打工人的一天/workday-switch-supermatafly.html`
- **详细**：[项目 README](./打工人的一天/README.md)

## 普通人的一生

![普通人的一生 · 示意图](./普通人的一生/preview.svg)

SuperMataFly 交互式像素艺术：拖动水晶透镜，走过普通人从 0 岁到 80 岁的 14 个人生阶段，同一段人生，两种看法。单文件 HTML，零依赖，双击即可打开。

- **技术**：单文件 HTML · CSS · JavaScript
- **运行**：双击 `普通人的一生/life-switch-supermatafly.html`
- **详细**：[项目 README](./普通人的一生/README.md)

## 落日下不限速的高速

![落日下不限速的高速 · 竖版封面](./落日下不限速的高速/outputs/滨海高速超跑-竖版3比4.png)

Blender 5.3 + Three.js 实时第一视角滨海超跑驾驶：右侧是波光海浪，左侧是松林与对向车流，支持 POV / 追随 / 环绕视角、程序化 V10 声浪、碰撞与飞跃护栏物理，以及天光 / 涂装 / HUD 实时调节。

- **技术**：Three.js · Blender · Vite
- **运行**：`cd 落日下不限速的高速/web && npm install && npm run dev`
- **详细**：[项目 README](./落日下不限速的高速/README.md)

## 北欧极光夜

![北欧极光夜 · 竖版封面](./北欧风光/outputs/北欧极光夜-竖版3比4.png)

0 实拍、0 视频的电影级 3D 场景：Blender 程序化生成罗弗敦峡湾雪村，Three.js + GLSL 实时算出极光、水面倒影与飘雪，BGM 也由代码合成。五段电影运镜与自由漫游可切换。

- **技术**：Three.js · Blender · GLSL · Vite
- **运行**：`cd 北欧风光 && npm install && npm run dev`
- **详细**：[项目 README](./北欧风光/README.md)

## 原木奶油风双人电竞书房

![原木奶油风双人电竞书房 · 竖版封面](./原木风/outputs/双人电竞书房-竖版3比4.png)

把网友 3.15×3.25m 的小房间 1:1 做成可 360° 逛的 3D 网页：悬浮榉木双人桌、3D 打印飘窗、洞洞板墙与长虹玻璃移门，支持日光/落日/开黑灯光、尺寸标注、剖切外墙和九个预设视角。

- **技术**：Three.js · Blender · Vite
- **运行**：`cd 原木风/web && npm install && npm run dev`
- **详细**：[项目 README](./原木风/README.md)

---

新增项目时，在根目录新建中文名文件夹，并在本页按同样格式加一段：标题、示意图、简介、运行方式、详细链接。
