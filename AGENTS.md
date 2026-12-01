# Sword of the Depths — 仓库指南

> 这份文件是 **AGENTS.md**，`CLAUDE.md` 是指向它的符号链接。
> tim.lu 用 **Codex**（读 `AGENTS.md`），我们用 **Claude Code**（读 `CLAUDE.md`）——
> 两边读的是同一份字节，改这一份就好，**不要另外新建一份**，否则两个 AI 会拿到互相矛盾的指南。
>
> **这份指南两边共同拥有，谁都可以直接改，不需要先问过对方**——包括写着别人负责的那些游戏的段落。
> 唯一的要求是 commit message 里说清楚改了什么、为什么（理由见下面「协作约定」）。

一个仓库承载**三个独立的游戏**，一次推送同时部署全部三个。

**授权：专有，保留所有权利**（见根目录 `LICENSE`）。仓库公开只是因为 GitHub Pages 要托管游戏，
不等于授予任何许可——他人可以玩、可以看代码，但不得复制、修改、再分发或另作他用。

## 线上地址
| 路径 | 内容 |
|---|---|
| https://xxli807.github.io/Game/ | 启动页（三选一） |
| `/Game/v1/` | game1 — 原版横冲survivor（**tim.lu 维护**） |
| `/Game/v2/` | game2 — 《深渊之剑》剧情下潜版（全中文） |
| `/Game/v3/` | game3 — 《鼎革：王朝崛起》中国朝代文字选择游戏（**tim.lu 创建**） |

URL 大小写不敏感：`/game/v2`、`/Game/V2`、`/GAME/game2` 都能到达
（仓库内 `404.html` 处理版本段；仓库名段由 `xxli807/xxli807.github.io` 用户站点的 404 转发）。

## 目录结构
```
src/game1/   原版（自带 index.html + main.tsx + App.tsx + game/ + components/ + styles.css）
src/game2/   剧情版（结构同上，另有 game/story.ts 剧情、game/audio.ts 程序化音效）
src/game3/   朝代文字游戏
             ├ App.tsx     界面 + 流程 + tim.lu 手写的 authoredEvents / CHALLENGES
             ├ rules.ts    机制层：君王被动、朝堂加成、军需、资源危机、挑战修正、结局判定
             ├ meta.ts     跨局存档：君王解锁（localStorage `dingge:v3:meta`）
             └ events.ts   90 个手写事件（分五幕）
public/arts/ 三者共用的贴图
Plan/        设计文档：plan.md（v2 总体规划）、game3-improvements.md（v3 诊断与计划）
```
每个游戏**各自拥有全套模块**，互不 import → 改一个不会影响另一个。

## 构建与部署
```bash
npm run build     # 一次构建全部三个 → dist/v1 dist/v2 dist/v3 + 启动页 + 404
npm run dev       # 默认 game1
npm run dev:v2    # 调试 v2
npm run dev:v3    # 调试 v3
```
- `vite.config.ts` 由 `--mode game1|game2|game3` 或 `TARGET` 选择目标，`base` 为相对路径。
- **推送到 `main` 即自动部署**（`.github/workflows/deploy.yml` → GitHub Pages），无需本地构建。
- ⚠️ `npm run build` 先跑 `tsc --noEmit`，**覆盖整个 `src/`**：任一游戏有类型错误，三个都发不出去。

## 协作约定（重要）
两边都在用 AI 改这个仓库，所以约定的重点是**减少冲突面**，而不是划禁区。

- **tim.lu (tim.lu@highlimitstudio.com)** 主要做 `src/game1/` 与 `src/game3/` 的内容创作；
  我们的主线是 `src/game2/`。
- **可以改对方的文件**，但优先考虑「能不能放进新文件」：
  例如 v3 的机制没有塞进 `App.tsx`，而是拆成 `rules.ts` / `meta.ts` / `events.ts`，
  `App.tsx` 只留少数几行接入点——这样两边同时开工也很少真正撞车。
- **开工前先 `git pull --rebase origin main`**，冲突时 rebase 而非覆盖。
- 改动别人负责的部分时，在 commit message 里写清楚**改了什么、为什么**，方便对方回溯。
- **这份 `AGENTS.md` 本身也是两边共有的**：tim.lu 与我们对它有同等权限，
  任何一段（包括写着对方游戏的段落）都可以直接改，不需要先征得同意。
  它是两个 AI 唯一的共同指南，谁发现哪里过时了，谁就顺手改掉——
  过期的指南比没有指南更容易把人带偏。

## v2 现状要点
- 剧情：凯尔（附在武器中的挚友）叙事，四层下潜（沉没要塞→腐林→冰封典藏→熔心），
  每层一位层主（罗德林/玛伦/伊尔/空蚀之王），击败必得该层遗物；第 12 关通关。
- 每关是**击杀指标**而非固定刷怪数，怪物持续涌来；宝箱给一次额外技能选择。
- 「最后的余烬」营地：余烬货币 + 六项永久升级，存档键 `sword-of-the-depths:v2:meta`。
- 音效为 Web Audio 程序化合成（无音频文件，离线可用），营地有「🔊 音效试听」面板。
- **全中文**。注意：UI 逻辑不要拿显示文字做判断，用 `HudState.classId` 这类稳定字段
  （之前就因为比较英文职业名而踩过坑）。

## v2 边玩边学（2026-10-31）
- 大厅有两个入口：原来的「▼ 下潜」照旧，新增「📚 边玩边学」。同一局游戏、同一套数值与存档，
  只是额外穿插二年级奥数 / 英语选择题——`learnMode` 这个布尔值是两者唯一的区别。
- 出发前必答一题，之后**每 3 分钟**一题（`QUIZ_INTERVAL`）。题目优先于剧情：开场白会等答完题再播，
  被盖住期间 `Dialogue` 会卸载，计时器跟着停，答完从这段第一句重放。
- **层主关（第 3/6/9/12 关）开打前连考 3 道**（`BOSS_QUIZ_COUNT`），同一关只拦一次。
- 题库与出题逻辑都在 `src/game2/game/quiz.ts`，**纯数据 + 纯逻辑，不 import React 与引擎**，
  所以能脱离浏览器直接回归。101 题 / 6 档（入门→奥赛·难），数学 57 + 英语 44。
  数学题中文题面配英文对照，英语题英文题面配中文提示。
- **两科都是竞赛题型，不是课本练习**：数学走找规律 / 鸡兔同笼 / 植树 / 盈亏 / 年龄 / 周期 /
  排列 / 页码 / 还原；英语走字母重排 / 藏词 / 词链 / 构词 / 逻辑推理 / odd-one-out / 谜语。
  第 1 档也是「○△○△○ 接什么」而不是「5 + 3 = ?」——加新题请照这个口径。
- 难度自适应：答对升一档，连错两题降一档；一局之内不重复出题，出完一轮才重来。
- 奖励只给正向：答对回 15% 生命 + 3 秒护盾 + 20 金币（`engine.ts` 的 `studyBoon`），
  **答错只讲解、不扣任何东西**——罚钱会让孩子怕答题。
- 改题库、改间隔、改中断规则后必须跑 `node .claude/skills/verify/v2-learn.mjs`：
  它校验每题四选项不重复、答案下标合法、每档中英都够量，再用真实界面跑一遍开场答题流程。
- ⚠️ 答题框是 `position: fixed`：`.game-frame` 有 `overflow: hidden`，手机上不这样会被裁掉大半。
  给 `.game-frame` 加 transform / filter 会让它重新被裁。

## v3 连续世界（2026-09-12）
- 大厅保留两种入口（2026-09-13）：「进入天下」开始原文字抉择模式；「Start Playing」进入 `src/game3/action/World.tsx`。两者共享君王选择与解锁，每局由所点按钮确定玩法。`GameModes.tsx` 是入口组件。
- 3D 模式在同一张地图巡视、听取事件、执行选项，包含统兵、护送、配送、交涉、颁诏；没有 v2 式大首领结尾。
- **三维村庄（2026-09-13）**：`render3d.ts` 用 three.js 渲染（依赖已进 `package.json`，只打进 v3），第三人称镜头可转可缩放，建筑实心；无 WebGL2 时退回 2D `render.ts`。
  村民与「政令遗迹」在 `village.ts`：四柱决定摊位/巡卒/天气，每个政令结果在村里留下永久建筑，村民可交谈。道路与碰撞在 `layout.ts`。
  改布局后务必跑 `world.mjs`：它会检查车队不穿建筑、县衙实心等。详见 `Plan/game3-continuous-world.md` 末节。
- 底层目前是 **军事 / 政治 / 经济 / 天命四柱**；下面六资源段落属于历史设计，请勿据此修改当前机制。
- App 保留君王、事件推进、朝堂与结局；action 引擎只负责地图与实际操作。新模式以活动表现结算军情/挑战/人才；不在成功后再掷随机猝败。
- 文字模式现在是正式入口，无需 URL 参数；历史 `?mode=chronicle` 地址仍可使用大厅的文字按钮，平衡脚本的 `.start-btn` 保持对应文字入口。四柱文字模式最新 45 局实测：13 胜 32 败（29%，2026-11-01，随机选择、不用君王专属、沿用存档），107 个标题、零幕次错配、零模板残留、零控制台报错。此前 2026-10-03 为 9 胜 36 败（20%）；随机样本波动不可当作难度改善的证明。早期四柱记录为 5 胜 40 败（11%，2026-09-12）；下述 47% 是六资源历史基准，不能比较。随机基线仍偏难，不代表真人或 3D 通关率。
- **可玩性调整（2026-10-03）**：交涉由 `action/diplomacy.ts` 按事件、国势与政令决定支持，最多两项拨款，每项内部经济扣 4，成功与失败都在结果修正后结算。配送一次领取全部物资、任选顺序，受助村民即时回应并记住援助。`ChronicleGuide.tsx` 显示与结局共用的立国清单及有来源的制度旁注。
- **乡里人情（2026-10-04）**：`action/stories.ts` 记录主活动结果，下一道政务时解锁沈桥 / 许安 / 林晚的委托。分支需亲自配送、护送或战斗；结果留在村庄、人物对白与暂停日志。每人每局一个分支，可推迟，失败也有记忆；不会再次结算或推进正在等候的主事件。人物在 `Village` 中常驻，不随普通人群缩减而消失。验收：`verify/v3-stories.mjs`、`verify/v3-story-ui.mjs`（实际路径均在 `.claude/skills/` 下）及 `world.mjs`。当前仍不保存中途进度。
- **两军交锋（2026-10-04）**：世界 HUD 与主对话的「出城迎战」可直接进入战斗；统兵活动也使用 10 名友军对 12 名敌军。`action/army.ts` 驱动友军步弓作战，敌军会攻击友军；1/2/3 或触屏按钮下达进攻/跟随/坚守。独立出战每道主政务限一次，收兵不结算等待中的事件；胜负留在村中。`verify/v3-army.mjs` 验证真实交战、军令、胜败与返回流程。图像为现有风格化 3D 模型，新增阵营旗、盾甲、箭囊及倒地动画。
- **手动近战与军阵美术（2026-10-05）**：J /「挥刀」三连击，有起手、命中、收招；第三击破盾。K /「招架」消耗体力，正面迎击瞬间架开可反击，背后攻击绕过招架；闪避取消待命中攻击。`warriors3d.ts` 新建比例更自然、膝肘可动的原创军人模型，长枪盾阵、重兵长柄刃、弓箭与片甲；`battleDust.ts` 用一个实例化绘制呈现低尘。武具为跨朝代美术化设计，不宣称精确历史复原。`verify/v3-melee.mjs` 验证手动攻击与招架边界；旧自动攻击假设已从 world/army 脚本移除。文字数值未改。
- 文字变故首次先损天命并示警；恢复 ≥56 清除警讯，未解警讯再遇变故才可能覆亡；天命归零立即失败。天命仍稳健的轻微变故不显示危局。挑战取消统一 ×0.72 惩罚，保留国势与朝堂修正；文字挑战也可用君王专属。`node .claude/skills/verify/v3-rules.mjs` 检查这些规则。
- 新模式验收：`node .claude/skills/verify/world.mjs`；全仓 smoke 检查 v3 文字选项推进及 3D 世界移动与暂停。
- **3D 整局难度（2026-10-21 首次实测）**：`node .claude/skills/verify/v3-campaign.mjs 1,0.9,0.8 10`
  按「活动成功率 p」跑完整局并统计胜率。当前基准 **p=1 → 90%、0.9 → 70%、0.8 → 50%、0.7 → 0%**。
  改动前是 89% / 50% / 20% / 0%——失手两次就必败，且 80% 档有一半败在时限。
  成因与修法见 `Plan/game3-playability.md` 末节：失败惩罚改成 `rules.ts` 的 `activityFailure`（随国势递减，
  不再是固定 -6/-6/-4），危机的时间代价 25 → 12。**改结算、失败惩罚、时限或危机代价后必须重跑这个脚本。**
  文字模式不受影响（失败分支由 `outcome === false` 把守），45 局仍为 9 胜 36 败（20%）。
- 玩法范围、验证、素材见 `Plan/game3-continuous-world.md`、`Plan/game3-ui-art.md` 与 `Plan/game3-playability.md`。

- **2026-11-01 发布验收补记**：清除失败活动的配偶 / 人才 / 军制奖励，保留原事件代价。整局模拟各 10 局：p=1 为 7 胜、p=0.9 为 6 胜、p=0.8 为 1 胜；30 局均抵达结局且零浏览器错误。小样本、非固定随机种子，p=0.8 仍偏难；不是实际玩家成功率。

## v3 逐鹿：三路推塔对战（2026-11-15）
- 大厅第三个入口「逐鹿开战」（`GameModes.tsx` 的 `arena`）。5v5：玩家操控一位君王，四名 AI 友军对五名 AI 敌将，
  三路兵线、防御塔、野怪，击毁敌方大鼎获胜，约十分钟一局。可单人，也可和一位好友联机（见下面「好友联机」）。
- 全部代码在 `src/game3/arena/`，不 import 王朝流程，只借用 `action/` 的骨骼角色。`App.tsx` 只多了 `arena` 状态、
  `finishArena` 和一行提前返回。逐鹿里十二位君王全部可选；胜利会解锁下一位君王，战绩另存 `dingge:v3:arena`。
- **`arena/sim.ts` 是纯逻辑**（无 DOM、无 three.js、固定种子即确定性），整局规则、塔、兵线、技能与英雄 AI 都在里面；
  `render.ts` 只读它来画，`game.ts` 负责输入与 HUD 快照。新增机制先写进 `sim.ts`，这样 node 里就能回归。
- 只取 MOBA 品类通则（兵线 / 塔 / 三技能加大招 / 回城 / 推荐装备），**君王技能、名称、数值、装备与界面全部原创**；
  不得照搬任何现有游戏的角色、技能名、图标或版式。
- 改 `arena/data.ts` 或 `sim.ts` 的任何数值、规则后必须跑 `node .claude/skills/verify/v3-arena.mjs`：
  数据自检、规则断言（含 36 个技能逐个生效）、16 局固定种子整局、真实浏览器操作。当前基准
  **蓝 9 : 红 7、平均 9.0 分钟、场均 29 次击杀**（2026-11-16，含天命卷）；同样的托管打法 新兵 7/8 胜、名将 4/8 胜。
  英雄之间同职业互为零和，改一个数会让别的胜率大幅摆动——别对着单次结果微调。
- 特效在 `arena/vfx.ts`（全部实例化 / 点云批量绘制）。**判断流畅度必须用真实 GPU**：默认无头 Chromium 是 SwiftShader 软渲染（约 8 fps），
  请加 `--use-angle=metal --enable-gpu`。2026-11-15 在 M3 上实测：日常 60 fps 零长帧，十人同时放 30 个技能 60 fps。
  修好的四个卡顿及原因见 `Plan/game3-arena.md`「手感与流畅度」：**模拟按真实帧时长推进（不要改回固定 60 Hz 步进，会顿挫）**、
  镜头锁定英雄、开局预热音频引擎与全部着色器、自适应分辨率。手机未实测。
- **天命卷（2026-11-16）**：开局与每次升级三选一——技能精进（三阶觉醒改形态）、自动出手的武学（八门，最多三门）、心法。
  敌我 AI 同样抽卡。卡池与觉醒在 `arena/growth.ts`（纯函数），武学结算在 `sim.ts` 的 `runAutos`。改动后跑 `v3-arena.mjs` 的「天命卷」一节。
- **自动锁定**：技能轻点自动瞄准敌将（含提前量），按住 / 拖动才手动瞄准；普攻键敌将优先、不追进无兵线敌塔。见 `sim.ts` 的 `bestTarget` / `autoAim`。
- **好友联机（2026-11-16）**：房间号开房 / 加入，「同队合作」两人同在蓝方，「对战」房主蓝方、好友红方，其余位置由 AI 补齐。
  `arena/net.ts` 用 PeerJS 公共服务牵线、WebRTC 直连（依赖已进 `package.json`，开房时才加载）；**房主权威**：
  房主跑唯一的 `ArenaSim`，20 Hz 发快照，好友端 `arena/sync.ts` 写进同种子的镜像对局再插值，好友只上传输入与指令。
  不做双端同步模拟（各设备浮点函数可能不同）。好友断线由 AI 接管其英雄。只有两人、无 TURN 中继、未用两台真实设备试过。
  改 `net.ts` / `sync.ts` / `sim.ts` 的座位与事件 / `game.ts` 的联机分支后跑 `node --import ./.claude/skills/verify/gpu.mjs .claude/skills/verify/v3-arena-online.mjs`
  （`?net=local` 走同一浏览器的 BroadcastChannel，不碰外部服务）。
- **手机适配（2026-11-17）**：触屏横屏有独立的紧凑布局（`arena.css` 末尾的 phones 一节，只在 `pointer: coarse` 下生效，桌面不变）；
  竖屏先提示横过来，可选继续竖屏。改 HUD 后跑 `v3-arena.mjs`：它在五种屏幕尺寸下断言 HUD 互不遮挡、按键 ≥34px。
- **全屏（2026-11-24）**：iPhone Safari 不允许网页全屏，只能添加到主屏幕（`public/arts/v3-app/` 的清单与图标）或「aA → 隐藏工具栏」。
  「⛶ 全屏游玩」按钮（`arena/Fullscreen.tsx`）能全屏就直接全屏，iPhone 上改为弹出这两条说明。注意 `(display-mode: fullscreen)` 在普通全屏时也成立。
- 设计、平衡口径与已知限制见 `Plan/game3-arena.md`。

## v3 战斗角色更新（2026-10-07）
- `animatedHumans.ts` 加载 CC0 Quaternius 骨骼角色与动作，`humanEquipment.ts` 提供原创中式甲胄、兵器与统帅披风。`warriors3d.ts` 保留下载失败时的程序化角色。素材来源、授权声明与打包脚本见 `public/arts/v3-models/ASSETS.md`；原始下载不提交。
- 战斗默认近身第三人称镜头，V 切回俯瞰；鼠标左键挥刀、右键招架，J/K 与触屏按钮仍可使用。仍是十名友军对十二名敌军，不是 v2 首领战。
- 修改角色或动作后运行 `node .claude/skills/verify/v3-animation.mjs`；镜头/操作改动还需 `v3-battle-ui.mjs`、`v3-melee.mjs`、`v3-army.mjs`。美术是风格化历史演绎，并非照片级画质。

## v3 历史现状要点（六资源时期）
- 12 位君王各有**被动 + 每局一次的专属抉择**；初始解锁 4 位，每通关一次解锁下一位。
- 六种资源全部参与判定；**军需**让军队每回合吃粮，粮草是真约束。
- **朝堂加成**：人才 / 军制 / 配偶各带常驻效果（`TALENT_BOONS` 等），侧栏会列出生效条目。
  新增人才名字必须同时在 `rules.ts` 里补加成，否则又会变成没用的收集物。
- 事件共 107 个（tim.lu 手写 17 + `events.ts` 手写 90），**按幕抽牌**：
  每个抉择位置只从当幕（蛰伏/立足/逐鹿/问鼎/建国）的事件里抽。
- 立国要求**三根柱子里立住两根**（兵力 75 / 民心 70 / 威望 60）+ 稳定 ≥35 + 粮草 >0；
  七种结局：万世之基 / 马上得天下 / 民心所归 / 万邦来朝 / 乱世吞没了你 / 天命未成 / 中道崩殂。
- ⚠️ **改事件数值必须重跑平衡测试**：`events.ts` 的数值尺度远大于最初的模板事件，
  当初直接换上去后随机胜率从 50% 飙到 77%，是靠抬高立国门槛拉回来的。
  当前基准：`node .claude/skills/v3-balance/balance.mjs 45` →
  **21 胜 19 败 5 崩殂 = 47% 胜率**（2026-08-09 实测于 823123e）。
  更早记录的 38%（`Plan/game3-improvements.md`）出自另一个已经删掉的一次性脚本；
  n=45 时一个标准差就有约 7 个百分点，两者统计上区分不开，**此后请对照 47% 这一行**。

## 验证方式
```bash
npx tsc --noEmit && npm run build
(python3 -m http.server 8080 --directory dist &)
node .claude/skills/verify/smoke.mjs           # 三个游戏各开一局，断言控制台零报错
node .claude/skills/verify/v2-learn.mjs        # v2 边玩边学：题库自检 + 开场答题流程
node .claude/skills/v3-balance/balance.mjs 45  # v3 数值改动必跑：随机乱选 45 局看胜率
node .claude/skills/verify/v3-arena.mjs        # v3 逐鹿对战：规则断言 + 固定种子整局 + 真实界面
node .claude/skills/verify/v3-arena-online.mjs # v3 逐鹿联机：两个标签页，同队 / 对战 / 断线
```
⚠️ **v3 的 3D 世界与逐鹿在 CPU 渲染下会超时**（2026-11-16 实测：3D 世界首帧在 SwiftShader 上要 77 秒以上，
smoke 的 30 秒超时必失败；同一份代码在真实 GPU 上 5 秒就绪、全部通过）。在 Mac 上请加 GPU 预载再跑：
```bash
node --import ./.claude/skills/verify/gpu.mjs .claude/skills/verify/smoke.mjs   # 任何验收脚本都可这样跑
```
这两个脚本是**提交进仓库的常备工具**，不依赖任何 AI 工具，`node` 直接跑就行。
Playwright **故意不写进 `package.json`**——它是本地验收工具，进了依赖会让 CI 的 `npm ci` 挂掉。
副作用：任何 `npm install <包>` 都会把它当多余包删掉，届时 `npm i --no-save playwright && npx playwright install chromium`。

一次性的调试脚本仍然放**仓库根目录**并命名 `_*.mjs`（已 gitignore）。
音效可通过包装 `AudioContext` 计数验证。

v3 的平衡测试统计胜/负/崩殂、结局种类、幕次是否错配、模板残留。
数值一改就看胜率漂移，比肉眼看代码可靠得多。

## `.claude/` 里有什么
Claude Code 的技能（skill）目录。**每个都是普通 Markdown，Codex 也能直接读**，
里面的脚本两边都能跑：

| 技能 | 内容 |
|---|---|
| `verify` / `ship` | 验收流程；发布流程（拉取变基 → 验收 → 提交 → 推 main → 盯部署） |
| `v3-balance` | v3 平衡回归，含 `balance.mjs` 与基准数字 |
| `build-targets` | 三合一构建：TARGET 机制、dist 布局、Pages 与大小写转发 |
| `react` / `color-palette` / `a11y-review` | 引擎与 React 的边界；三套独立配色；可访问性检查（含对比度脚本） |
| `real-work` / `pr` | 计划文档写法（落到 `Plan/`）；开 PR 的规矩 |

`.claude/settings.json` 只放权限白名单（构建、类型检查、读 git），
`git push` 一律仍需确认——**推 main 等于发布**。

## 已知注意事项
- macOS 文件系统大小写不敏感：不要用 `dist/v1` 与 `dist/V1` 这类同名不同例的目录。
- 大图不要提交进 `public/arts/`（会拖垮推送）；原始素材放 `art-source/`（已 gitignore）。
- `tsconfig.json` 开了 `noUnusedLocals`：删掉一处引用后，原来的常量可能立刻变成编译错误。

## 美術方向（v3）
- v3 可參考《A Game of Thrones: The Card Game》與《A Game of Thrones: The Board Game》的整體氛圍：封建權力鬥爭、凜冽史詩感、羊皮紙與家族紋章式的視覺語言；實作時須轉化為符合中國王朝題材的原創美術。
- 只取其高層次的美術方向；不得複製、重繪或使用任何受版權保護的角色、家徽、卡牌版式、插圖或其他可識別素材。
