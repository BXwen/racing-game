# 霓虹夜环 / Neon Night Loop

[![make.fun · best-racing-game-20261202-2000](https://make.fun/badge/best-racing-game-20261202-2000.svg)](https://make.fun/bounty/best-racing-game-20261202-2000?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)
[![rank](https://make.fun/badge/best-racing-game-20261202-2000/BXwen/racing-game/rank.svg)](https://make.fun/bounty/best-racing-game-20261202-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)
[![reward](https://make.fun/badge/best-racing-game-20261202-2000/BXwen/racing-game/reward.svg)](https://make.fun/bounty/best-racing-game-20261202-2000?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)

原创 Canvas 2D 雨夜城市赛车。玩家驾驶青色赛车，在发夹弯、S 弯和长直道组成的闭合环道上，与三位不同驾驶风格的对手竞速三圈。图形由本地代码绘制，声音由 WebAudio 合成，没有字体、图片、音频或脚本网络依赖。

## 启动

在 build 目录执行 `python3 -m http.server 8000`，然后用桌面 Chrome 打开 `http://localhost:8000/game/`。点击开始或按任意驾驶键，等待 3、2、1、GO 倒计时。入弯前减速，弯心再加油，可以获得出弯推力。

## 操作

| 按键 | 功能 |
| --- | --- |
| W / ↑ | 油门 |
| A、D / ←、→ | 左右转向 |
| 空格、S / ↓ | 刹车 |
| P | 暂停 / 继续 |
| M | 静音 / 恢复声音 |
| R | 重开比赛 |

## 文件职责

- `game/index.html`：画布、HUD、标题与完赛 DOM。
- `game/style.css`：高对比 HUD、标题、结算卡片与自适应布局。
- `game/src/config.js`：赛道节点、规则、车辆与配色参数。
- `game/src/track.js`：赛道采样与最近点检测。
- `game/src/cars.js`：玩家物理、AI、超车与路外惩罚。
- `game/src/input.js`：键盘状态与一次性动作。
- `game/src/hud.js`：圈数、名次、速度、进度及结果显示。
- `game/src/audio.js`：程序化引擎及比赛事件音效。
- `game/src/render.js`：雨夜城市、赛道与车辆绘制。
- `game/src/game.js`：固定步长比赛状态与主循环。
- `game/src/shots.js`：确定性截图自动驾驶与冻结。
- `shots.json`：四个正式截图入口，封面优先。

## 可复现截图

在 `/game/` 后添加 `?shot=grid-start&seed=1`、`?shot=night-drift&seed=1`、`?shot=final-straight&seed=1` 或 `?shot=race-finish&seed=1`。场景从固定种子出发，以 1/60 秒步长自动驾驶，到指定阶段冻结；页面的 `window.__shotReady` 会在首帧绘制后变为 true。正式截图由协调员另行拍摄。
