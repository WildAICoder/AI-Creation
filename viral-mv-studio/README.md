# Viral MV Studio (v1.2.1)

![Viral MV Studio](./assets/logo.svg)

一条龙爆款短视频音乐 MV 创作插件，将 **Suno 洗脑音乐提示词 → 0.1 秒级精准卡点 Remotion 动态 MV（一句一幕、先静帧质检+网页预览再渲染）→ 高点击率 3:4 / 4:3 3D 混排封面图与发布文案** 打包为可一键启停的统一插件。

## v1.2.1 核心升级亮点

* **`suno-viral-prompt`**：
  * 固化 **120 BPM 男女戏精对唱洗脑模板**（兼容「戏精立 Flag 打脸流」与「职场冷幽默轻对话流」，支持 `7+7` 主歌、`5+7` 单字三连击与 `3+3+7` 品牌名连喊副歌）。
  * 新增 **反硬广说明书铁律 + 一句一场景画面法则**，并放开死板韵脚限制（自由选韵 + 起手句双押加分 + Outro 10–14 字防截断）。
  * 收录第 3 号实战黄金范本《克劳德拜拜，全员吉米乃》（`1:15`）。
* **`audio-to-remotion-mv`**：
  * `analyze_audio.py` 升级内置 **0.1 秒级低音 (`40–180Hz`) vs 人声 (`350–3200Hz`) 双能量时间轴**与 **`scipy` + Remotion 内置 `ffmpeg` 自动降级方案**，彻底解决 122–124 BPM 真实歌曲按整 4 秒排布产生的 `0.5–0.8s` 音画漂移与口播过早翻屏问题。
  * 新增 **官方品牌图标高还原规范**（还原官方标志造型与标志色 + 喜剧状态外挂徽章）与 **一句一幕 / 一句一句完整显示** 规范（整句歌词与对应画面同步完整呈现，重点词跳色高亮，告别生硬半句拆演）。
  * 固化 Remotion 排版防雷守则（`<AbsoluteFill>` 横向分屏显式 `flexDirection: 'row'`、四角大字 `top >= 156px` 避让右上角 HUD、预览前强制 4–5 张静帧视觉验收）。
* **`remotion-social-covers`**：
  * 生成无字 3D 主视觉 + Remotion `<Still>` 矢量流金排版（**3:4 竖版 `1200×1600`** + **4:3 横版 `1600×1200`** 无损 PNG），同步输出严格校验字数的 **<20 字标题、≤50 字简介、5 个话题**。

---

## 安装到其他机器

将本压缩包解压后，把整个 **`viral-mv-studio`** 文件夹放进目标机器的 Antigravity 全局插件目录即可（无需改配置文件，打开即自动识别生效）：

* **Windows**：
  ```powershell
  Expand-Archive -Path ".\viral-mv-studio-v1.2.1.zip" -DestinationPath "$env:USERPROFILE\.gemini\config\plugins" -Force
  ```
  *(最终目录结构应为：`C:\Users\<你的用户名>\.gemini\config\plugins\viral-mv-studio\plugin.json`)*

* **macOS / Linux**：
  ```bash
  mkdir -p ~/.gemini/config/plugins
  unzip -o viral-mv-studio-v1.2.1.zip -d ~/.gemini/config/plugins/
  ```
  *(最终目录结构应为：`~/.gemini/config/plugins/viral-mv-studio/plugin.json`)*

* **或者通过 Antigravity CLI 安装（如有 `agy` CLI）**：
  解压后运行 `agy plugin install ./viral-mv-studio`

## 目标机器环境依赖（仅 Remotion 视频渲染需要）

* **Node.js 18+**（运行 Remotion Studio 与渲染；Windows PowerShell 若拦截 `npm.ps1` 请使用 `npm.cmd` / `npx.cmd`）
* **FFmpeg / FFprobe**（若系统 PATH 未安装，可直接复用 Remotion 安装后自带的 `node_modules/@remotion/compositor-*/ffmpeg*`）
* **Python 3.9+** 及音频分析包（推荐安装完整包；若无 `librosa` 也可仅靠 `numpy + scipy` 降级运行）：
  ```bash
  pip install librosa numpy faster-whisper
  ```
* 本地已安装 **Chrome 或 Edge** 浏览器，以及中文字体（如 `Noto Sans SC` / `PingFang SC` / 微软雅黑）。
