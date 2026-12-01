# 打工人的一天

![示意图：拖动透镜看见同一天的另一面](./preview.svg)

由 **SuperMataFly** 制作的交互式像素艺术。拖动一枚水晶透镜，在「现实 Reality」与「透镜 Lens」之间切换，看见同一天 07:00–23:30 的另一面：从赖床、早地铁到加班、归家热饭，11 个时间切片组成一段打工人的一天。

> 上图是概念示意图，实际画面请直接打开 HTML 文件。

## 打开方式

单文件作品，零依赖，无需安装：

```bash
# 直接双击 workday-switch-supermatafly.html
# 或在目录内启动一个静态服务：
python -m http.server 8000
# 浏览器访问 http://localhost:8000/workday-switch-supermatafly.html
```

## 交互

- **拖动透镜**：左右移动，在同一场景的现实与另一面之间切换
- **滚轮 / 方向键**：切换时间场景
- **空格**：自动播放整天；可开启循环播放
- **声音开关**：切换程序化环境音效

## 11 个场景

| 时间 | 场景 |
|---|---|
| 07:00 | 赖床 Wake up |
| 07:35 | 早餐 Toast |
| 08:15 | 早地铁 AM Ride |
| 09:30 | 开工 Focus |
| 12:00 | 干饭 Lunch |
| 12:45 | 午休 Nap |
| 13:30 | 冲刺 Overtime |
| 18:30 | 晚地铁 PM Ride |
| 20:30 | 归家 Home |
| 21:15 | 热饭 Dinner |
| 22:45 | 入梦 Dream |

## 文件

```text
打工人的一天/
├── workday-switch-supermatafly.html  # 全部 HTML/CSS/JS 与像素场景
├── preview.svg                        # 本页示意图
└── README.md
```

[返回仓库主页](../README.md)
