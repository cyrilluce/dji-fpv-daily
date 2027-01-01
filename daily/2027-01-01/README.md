# DJI 眼镜与开放 FPV 日报 · 详报

第 002 期 · 2027 年 1 月 1 日 · 北京时间 2026 年 12 月 31 日 23:50 至 1 月 1 日 21:02

[群聊速览](brief.txt) · [今日事件与原始出处](sources.md) · [历期日报](../README.md) · [阶段总结](../../summary.md)

**1 月 1 日 22:30 补录**　全渠道截止仍为北京时间 21:02。仅 Reddit 补查至 22:15，截止后的回复另标。以下时间为公开发帖或回复时间，实际测试日期未必相同。

## 01　眼镜与插件

### N3 0900 更新开发版后，两个插件分别收到启动失败报告

HighTechNL 在[同一台 N3](https://github.com/tinkerglass-org/tinkerglass/issues/398#issuecomment-8265758472)（01.00.0900）上做了对照。TinkerGlass 0.5.0-dev-e409c304 配 Analog 0.9.0 和 0.10.0 都能启动。更新到 62f73b60 后，[界面连续尝试 20 次仍然失败](https://github.com/tinkerglass-org/tinkerglass/issues/398)。换成 b824d5ee 并清装 Analog 0.10.0，故障依旧，手动启动服务却能成功。

当天合入的 [#369](https://github.com/tinkerglass-org/tinkerglass/pull/369) 把程序改为分版本存放。首次从旧目录迁移会保留设置，但还没有上一版可供回退。HighTechNL 未测 1500。

12:55，[GaoZhenGit](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/107) 也在 N3 0900 上遇到 Analog 0.10.0 启动失败。用的是 TinkerGlass 0.5.0-dev-e3f042a0，和早间报告的开发版不同。自行移入一项原为 [1500 调整目录的改动](https://github.com/tinkerglass-org/tinkerglass-mod-analog/commit/8a7731abdab2776d1b1e30f587f58169c72f1438)后，报告者说暂时能用了。这条线索指向新版目录布局，尚不能确认两台眼镜的故障完全同因。也没有 0900 新安装包的出图或实飞对照。

fpvOS 这边，devil120442-creator 在 N3 0900 上调整查找路径后能启动接收程序。早间仍在评审的 [#37](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/37) 和 [#38](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/38) 已于 10:54 合入主分支。0900 原先出问题的整套环境还需要再测，1500 已有另一组真机结果，见下文。

Analog 还有一处统计偏差。TehGimp 的 N3 0900 配本地构建 965db8e0 与 Analog 0.10.0，服务重启两次，[10 秒汇总却显示为零](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/104)。[#105](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/105) 在主机上复现了漏计，拟修正计数，断流原因仍待查。

### PC Display 遮挡飞机画面，N3 上有了小样本复测

在 N3 1500 上，zoladkow 修改核心后，从 PC Display 0.9.0 等待页连接飞机，5 次均能出图。把界面不透明度设为 60% 后，原先的全屏画面仍会挡住飞机画面。再叠加桥接修改，单次测试约 0.22 秒关闭遮挡并出图。这是切换耗时，不能用来衡量图传延迟。[核心 #397](https://github.com/tinkerglass-org/tinkerglass/pull/397) 与[插件 #19](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/19) 记录的是同一批测试，均未合入。

Windows x64 默认全屏下[立体模式在连接前失败](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/issues/22)是另一个问题。[#23](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/23) 作者 gryffus 报告在 G3 1600、TinkerGlass 0.5.0-dev-e3f042a0 和 PC Display 0.9.0 上测过修改，未测 N3。

在 [N3 1500 的投屏测试](https://github.com/tinkerglass-org/tinkerglass-mod-screencast/pull/8#issuecomment-8270467997)中，zoladkow 已能用鼠标、手势和键盘操作眼镜菜单。这项功能还在开发，测试只涉及眼镜按键。G3 1600 通过 USB 连接 Windows 电脑时，有用户遇到启动游戏后采集退出。[两项改动一起测试](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/25)时，立体显示、头部跟踪和重启游戏均成功，单独触发故障的条件仍未查明。

[OpenN3Display](https://github.com/nitinbngowda/OpenN3Display/pull/94) 提出开机恢复上次模拟频道。作者在 12 月 31 日用一台 N3 测过早期分支，重启后约 30 秒出图，退出或按住返回键可回到 DJI。分支整理后尚未重测。另有一项 [G3 自动录像相关的修正](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/106)只在模拟器中复现了界面反复崩溃的现象，还没有真机结论。

### Goggles 2 借助电脑连续收图 20 分钟

LAP87 的 [Analog #109](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/109) 让 Goggles 2 的内置接收器收取模拟信号，启动仍需电脑上的 OpenDJI 工具辅助。眼镜固件为 01.15.0000（10.00.81.98），信号源为 ESP32-C5，5658 MHz、NTSC。60 秒和 1,200 秒两轮台架均通过，长测共 71,935 帧，约 59.94 fps，未报告画面错位或损坏。平均 15.09 ms 来自离线模型，尚无光学延迟实测。PAL、弱信号、录像和实飞也待测。

[本地分支能打包](https://github.com/tinkerglass-org/tinkerglass/pull/382#issuecomment-8281268158)，但[自动构建使用的旧版工具不识别 G2](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/109#issuecomment-8281282940)。这项提案尚未合入，不能据此认为 0.11.0 发布包、脱离电脑的眼镜或 Integra 已可用。[核心 #266](https://github.com/tinkerglass-org/tinkerglass/pull/266#issuecomment-8280913811) 和[兼容检查 #284](https://github.com/tinkerglass-org/tinkerglass/pull/284#issuecomment-8281051458) 已关闭，相关工作转向 [#382](https://github.com/tinkerglass-org/tinkerglass/pull/382)。#382 初版同步率为 0%，后续修订仍缺独立出图复测。

### N3 1500 有一例弱信号下更早破图的报告

18:40，[helmos](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/108) 报告从 0900 升到 1500，同时换用 12 月 31 日安装的开发版和 Analog 0.11.0。四天线合并（MRC）、20 MHz、A1（5865 MHz）下，距发射端约一米的读数从 −37 变为 −62 dB。近处仍能看清，发射端进入低功率 PIT 模式后却比以前更早破图。旧插件版本未明，多个条件同时改变，不能锁定原因或推算可飞距离。

另一个项目 [OpenN3Display #59](https://github.com/nitinbngowda/OpenN3Display/issues/59#issuecomment-8279547535) 中，AndriiShramko 提到飞近时白屏可能与增益回落慢或卡死有关，仍需看日志。作者明确说自己没有用 N3 飞过，这条分析不能解释上述个案。

### N3 与 EV800D 同场比较，延迟有波动

1 月 1 日 07:04，一名用户[用慢动作相机对照两副眼镜](https://www.reddit.com/r/fpv/comments/1yy6bry/comment/19uz3f5eywajk/)，报告 EV800D 为 11.2 ms、N3 为 27.6 ms，N3 的读数在约 23–38 ms 之间呈锯齿状波动。测量起止点、样本数、统计口径和插件版本未说明。用户猜测与 NTSC 和屏幕的时钟差有关，尚未验证。另一条评论[转述视频中的约 19 ms](https://www.reddit.com/r/fpv/comments/1yy6bry/comment/19uzhctmgpw85/)，未核原视频，不能把两组数字直接比较。

同一串讨论里，00:09 有人[询问 N3 能否收模拟](https://www.reddit.com/r/fpv/comments/1yy6bry/comment/19uykxbr4uezm/)，00:19 有人[回复已经飞过](https://www.reddit.com/r/fpv/comments/1yy6bry/comment/19uylcz9ug9r6/)。没有说明插件、固件或飞行中画面表现，不计入任何具体版本。另有一位 [N3 开发版用户](https://www.reddit.com/r/TinyWhoop/comments/1yxbs8z/dji_analog_is_here/)说自己从 1000 [退回 0900](https://www.reddit.com/r/TinyWhoop/comments/1yxbs8z/comment/19uwukbhd0xvp/)。同帖中[称已飞一周](https://www.reddit.com/r/TinyWhoop/comments/1yxbs8z/comment/19uwvd0rvoewx/)的是另一人，没说用哪款眼镜。

### N3 模拟图传的历史实飞补证

12 月 21 日，TamairNV 在[画面调节讨论](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/40)中分析了白天和夜间各一次飞行的录像，发现暗部偏亮。文中还提到 N3 0900、Air65 相机和 20 MHz 下的实时画面采样。两次飞行的插件版号未明，不能据此判断新版调节功能的实飞效果。

12 月 23 日，[G3 和 N3 同场接收](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/49)同一架飞机的 NTSC 信号，共三次短飞。第三次由 N3 开启新版弱信号恢复，弱信号段的清晰场比例为 89%，对照的 G3 为 77%。天线和位置不同，不能把差异全归给软件。[项目测试文档](https://github.com/tinkerglass-org/tinkerglass-mod-analog/blob/v0.10.0/FOLLOW.md#in-flight)记载的是同一组飞行。这些记录均早于本期。

### 遥控与安装

[RC Bridge #2](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/pull/2) 的作者 j4sper-FPV 在 N3 0900 上回写同版本原厂无线固件 48.00.07.47，恢复后能用 Motion Controller 操作 Neo 1。#2 于 16:54 合入 next。[17:00 发布的 RC Bridge 0.4.0](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/releases/tag/v0.4.0) 提到 N3 备份和恢复，但[下载包](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/releases/download/v0.4.0/tinkerglass-mod.zip)内 release.json 和[插件目录](https://api.tinkerglass.org/repos)都只列 G3 1600，没有 N3 可安装包的依据。

20:56，[尚未合入的 #3](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/pull/3) 给出第三方遥控地测结果。[实验记录](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/blob/25835d22f1f10c9a179f9555431cb75ec21f22e9/n3/CUSTOM.md)中，单台 N3 0900 使用 0.4.1-n3.1 和 RCBR/2.5-N3，通过 USB 接 RadioMaster TX15 控制 DJI Neo 1。解锁前眼镜休眠，遥控断联至重连间隔 **4.77 秒**。蓝牙未启动，0.4.1-n3.2 的防休眠改动尚未上机。没有实飞或失控保护验证。

**自定义无线固件会停用原厂遥控器。如果无线模块无法通信，可能无法在应用内恢复。** 这台眼镜回退后，体感遥控器恢复工作。回退方式与是否重新对频未披露，其他设备能否恢复仍不确定。

TinkerGlass 主线已合入[更新后清理旧版本](https://github.com/tinkerglass-org/tinkerglass/pull/378)和[栈耗尽时记录崩溃](https://github.com/tinkerglass-org/tinkerglass/pull/376)的改动。[状态查询干扰启动](https://github.com/tinkerglass-org/tinkerglass/pull/407)的修正仍在评审，尚不能认定它解决了 0900 插件启动问题。另有[多台眼镜同时连接 Linux 电脑的反馈](https://github.com/tinkerglass-org/tinkerglass/pull/405#issuecomment-8281378296)，设备序列号可能相同，识别时还可能漏掉 Goggles 2。

TinkerGlass 已[将插件拆出主仓](https://github.com/tinkerglass-org/tinkerglass/pull/180)，G3 1600 的 Network 功能归入核心。[跨 SDK 更新回滚的改动](https://github.com/tinkerglass-org/tinkerglass/pull/317)也已合入，真机日志提供了故障线索，修复效果仍待真机复核。[OpenN3Display #93](https://github.com/nitinbngowda/OpenN3Display/pull/93) 在 N3 0900 做了部分检查，模拟图传的异步 USB 连续测试还缺发射端。

## 02　数字图传与地面站

### N3 1500 配 Ascent Lite+ 已实飞，画面流畅度仍不清楚

18:02，devil120442-creator 公布了 [20 MHz 对照](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/54)。飞手使用自己的 fpvOS 移植版，N3 01.00.1500 配 Caddx Ascent Lite+，1536×864、120 帧。只统计解锁时段，分开看每个无线突发的前后两半。下表列出各次记录，发帖时间不代表飞行时间。

| 测试 | 前半丢失 | 后半丢失 | 条件 |
|---|---|---|---|
| 早期对照一 | 0.028% | 0.472% | 含 40 MHz 时段 |
| 早期对照二 | 0.102% | 0.476% | 含 40 MHz 时段 |
| 早期对照三 | 0.078% | 0.686% | 修改前 |
| 20 MHz 改前 | 13 / 20,177（0.064%） | 113 / 20,177（0.560%） | 同日同地第一飞 |
| 20 MHz 改后 | 71 / 24,575（0.289%） | 80 / 24,575（0.326%） | 第二飞信号更弱 |
| 40 MHz 改前 | 0 / 4,686 | 9 / 4,686（0.192%） | 约 20 秒 |
| 40 MHz 改后 | 1 / 16,567（0.006%） | 7 / 16,567（0.042%） | 全程约 69 秒 |

20 MHz 下，同一飞行中后半与前半的丢失率之比从 8.7 倍缩至 1.1 倍。两飞信号不同，不能据此说总丢失率下降。作者在 [18:28 更正](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/54#issuecomment-8278940231)了对 40 MHz 的解释，主要问题是合并信号所用的权重更新太慢。加快更新并调整功率计算后，[19:32 补充的实飞对照](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/54#issuecomment-8280044763)显示，40 MHz 主要使用 MCS 8，空中未见处理超时。MCS 10 在空中和地面各试一次，均不足一秒就退出。

40 MHz 改前时段可能与前面的飞行重合，不能把各行相加当作总架次。无线统计无法说明画面是否流畅。飞手的移植版仍属实验阶段，这组实飞不能用来证明 #54 或 [#55](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/55) 分支已通过实飞。公开 Beta 1 不支持 N3 1500，录卡仍待验证。

### 另一台 N3 1500 在地面收到画面并切回 O4

11:04 合入的 [适配记录](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/46) 和 [项目测试文档](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/blob/ec48720f9b2822856f3db5be968ee31f1a654564/docs/n3.md) 记载了同一组测试。apoorv1in 用 N3 01.00.1500（41539）搭配 TinkerGlass 0.5.0-dev-e3f042a0，菜单和自检通过，40 MHz、11.7 Mbps 下收到 2,875 帧，错误和漏帧计数均为零。画面上能显示飞行信息，结束后能切回 O4。记录没写天空端型号，不能据此判断 P1 AIO 的表现。现有 Beta 1 下载包也没有这次适配。

[分条显示时的信息叠加](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/48)已在 1500 真机恢复。[增强现实演示](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/50)仍在评审，缺少带定位和姿态数据的实飞验证。[录像加入天空端声音](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/49)的改动已合入，但 N3 配 Lite+ 的这次测试只确认能发出请求、收不到音频时能去掉空音轨。还没验证能否录到声音以及声画是否同步。

### N3 配 P1 AIO，接收端开始清理积压画面

03:36，OpenOFDM 的 fpvOS 眼镜插件合入 [#36](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/36)。重连时，接收端会清空重排、拼帧和解码队列，过滤采集时间戳没有前进的旧画面。插件还加快了 LEAD 更新，并记录画面提交、跳过和垂直同步间隔。

[apoorv1in 说明](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31#issuecomment-8263354760)了剩下的两道难题。天空端编码器或无线发送队列里积压的画面，时间戳仍可能依次递增，接收端会把它们当作新画面。另一方面，N3 固定 60 Hz 面板与相机的节奏还没有锁定。前者需要 kestrel-air 在发送前处理积压，后者还要验证相机与屏幕的同步。

上期 cyrilluce 用 N3 0900 和 BETAFPV P1 AIO（板型 ID 为 `betafpv,p1-aio`）测试 1080p60，[本地构建](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31#issuecomment-8258769499)在 5 MHz 链路恢复时记录到 936.6 ms 的机内延迟下界，不能当作常态端到端延迟。[早先日志](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31)约有 6.7% 跳帧。本轮没有修改后的实飞对照。[日志里的 P1 Air](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/32) 只标识天空端，不能单凭它区分板型。

03:02 合入的 [#34](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/34) 和 [#35](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/35) 还修正了固定 200 mW 被转为自动上限 150 mW、未连接或听到其他天空端时 Bind 按钮变灰的问题。主机单元检查通过，实际发射功率和重新绑定仍待测。12 月 31 日的 [v0.2.0-beta.1](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/releases/tag/v0.2.0-beta.1) 提供 G3 1600 和 N3 0900 两个包，均不含今晨这些修改。

09:58 提交的[低延迟模式方案](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/45)针对另一项问题。此前在 20 MHz 下，即使信号已恢复，传输速率仍可能在低位停留 80 秒。新方案尝试在链路连续 5 秒状况良好后，缩短再次提速前的等待时间。它通过了主机测试和交叉编译，15:02 已合入主线。5 MHz 下重连的延迟尖峰仍缺实飞复测。

### fpvOS 在 Nano 和 VR04 HD 上直接接收模拟视频

[henkwiedig](https://github.com/gehee/kestrel-gnd/pull/64) 在 P1 HD VRX Nano 和 BETAFPV VR04 HD 上切换高清与模拟接收，无需外接模拟模块。[模拟解码](https://github.com/abdukir/AnalogAscention/pull/25)、[接收菜单](https://github.com/gehee/kestrel-gnd/pull/64)和 [fpvOS 底层支持](https://github.com/gehee/fpvOS/pull/81)配套使用，后两项已于 16:02 合入 next。测试使用 NTSC、R1 频道，信号约 30 dB，两台设备均达到每秒 60 场。

| 设备 | 连续运行 | 每 10 秒约 3.6 万个无线帧中平均丢失 |
|---|---|---|
| P1 HD VRX Nano | 20 分钟 | 14 个 |
| VR04 HD | 5 分钟 | 11 个 |

表里统计的是无线传输帧，不能换算成画面丢帧数。Nano 最长停顿 24 ms，[无风台架温度达 77 ℃](https://github.com/gehee/fpvOS/pull/81)。模拟模式使用的 100 MHz 超出这张卡的 SDIO 规格，偶发读取停顿的原因仍未查明。模拟模式暂不能[录像或回放](https://github.com/gehee/kestrel-gnd/pull/64)，PAL、实飞、标准版 VRX 和 VR04 HD Pro 都未测试。VR04 HD 还做了[地下室弱信号步行测试](https://github.com/gehee/kestrel-gnd/pull/64)，作者称全程画面良好，测试时尚未加入新版 HUD。

### PandoraOS 在普通版 VR04 HD 上已有模拟实飞，延迟仍偏高

PandoraOS 基于 fpvOS，两套软件的测试分别记录。12 月 31 日 [19:36 的项目汇总](https://www.reddit.com/r/hackg3/comments/1yy21w0/analog_on_four_digital_fpv_receivers_and_hdzero/)还把 VR04 HD 列为待测。1 月 1 日 02:14，[作者转述实飞结果](https://www.reddit.com/r/fpv/comments/1yyaf4m/first_analog_flights_with_pandoraos_on_the/)，一名飞手用一台普通版 VR04 HD，接收一架 NTSC 小飞机的 R8 模拟图传。第二次测试切换模式后约 5 秒出图，这是等待画面的时间。飞手觉得延迟偏高，尚未测量镜头到屏幕的延迟。

测试版每秒显示约 30 帧，从亮处飞到暗处时画质较差。一次只用一根天线，开风扇时芯片最高约 55 ℃。模拟模式不能录像，尚未测试 PAL 和距离。这个版本没有公开下载，2.1 是发布计划。**截止后补充**　[21:49 作者确认](https://www.reddit.com/r/fpv/comments/1yyaf4m/comment/19v06wmu2a79f/)，VR04 HD Pro 连数字模式也还没有真机验证。

### PandoraOS 在 P1 和 Ascent 上分别测到了什么

以下为 [12 月 31 日项目汇总](https://www.reddit.com/r/hackg3/comments/1yy21w0/analog_on_four_digital_fpv_receivers_and_hdzero/)及更早的测试补证。同一测试只记一次。

| 接收设备 | 信号与结果 | 适用范围 |
|---|---|---|
| P1 HD VRX Nano | 作者称测试者完成了模拟首飞 | 飞行版本、距离和画面表现未说明。另有 PAL 接收确认，首飞制式未知 |
| P1 HD VRX 标准版 | [25 mW、R1 地测](https://www.reddit.com/r/fpv/comments/1yxly5t/two_firsts_in_one_day_as_far_as_we_know_analog/)有正常模拟噪点和轻微撕裂 | 帖中模拟视频为示意，未确认实飞 |
| Caddx Ascent Goggles | [NTSC、E2 近距台架](https://www.reddit.com/r/fpv/comments/1yxr009/analog_video_on_the_caddx_ascent_goggles_without/)有彩色画面和飞控信息，每秒约 30 帧 | 无需外接模块，不能录模拟视频，距离、延迟和实飞未测。另一次[数字观赛地测](https://www.reddit.com/r/fpv/comments/1yxly5t/two_firsts_in_one_day_as_far_as_we_know_analog/)中，主飞用 VRX Pro，眼镜在飞机换电后自动恢复画面，定向天线朝反时有干扰 |
| Ascent VRX Pro | 开发者用 Goku HM600 收到模拟画面。另测 HDZero，台架平均每秒 38 帧，最高 43 帧 | HDZero 功能尚未公开下载或实飞，不能外推到普通版 VRX |

[同帖提到的 26 ms 中位数](https://www.reddit.com/r/hackg3/comments/1yy21w0/comment/19uy90yyj1pc2/)来自 720p100 数字链路的镜头到屏幕测试，具体搭配未列明。模拟和 HDZero 都不能沿用这个数字。

### Ascent Lite+ 的旧飞行日志揭示关键帧排队

devil120442-creator 的 N3 配 Ascent Lite+ 本地版本在 1080p60 下，15 个超过 100 kB 的关键帧从编码完成到发出，[等待时间中位数为 241 ms](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/43)，最长 606 ms。这个数值只覆盖天空端排队。另在 20 MHz 整帧模式下，16 次先尝试帧内刷新的恢复都在 254–314 ms 完成。[另一组本地修改](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/39)后，[眼镜显示功率](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/40)从 26 变为 16 dBm，缺少功率计对照。日志的飞行日期和构建号未定，不能算作新 Beta 的实飞。

09:54，[#39](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/39)、[#40](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/40)、[#41](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/41) 和 [#44](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/44) 已合入。[earlynerd 用 G3 配 Ascent Lite+ 做地面测试](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/39#issuecomment-8270562179)，从 5 MHz 逐步切到 20、40 MHz，1,571 帧全部解出。眼镜上的功率读数由 19.5 变为 13.0 dBm，未用功率计核实。[自动换频](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/42)和[帧内刷新](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/43)还在讨论。

### N3 配 Ascent Lite+ 在空中切换带宽，修改后暂未再卡住

devil120442-creator 报告过[五次空中卡死](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/47)，都发生在 20 和 40 MHz 之间切换时。其中一次从 40 降到 20 MHz 后，约 9 秒没有画面。调整接收端停止工作的顺序后，改动于 14:06 合入。作者随后[补充自编译版实飞结果](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/47#issuecomment-8274589602)，天空端满功率时，7 次切入或切出 40 MHz 都没有卡住，改动前同条件的记录为 27 次中卡住 4 次。这里统计的是切换次数。样本仍少，不能认定故障已解决，G3 也未做相同的实飞复测。这两条切换报告均未注明眼镜固件，不归入 1500 的对照数据。

### G3 配 Nexus X5 复测功率，Lite+ 试用高速接收

Jm9798 用 G3 和 Ascent Nexus X5 做了[七档固定功率台架测试](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/51)，每档 6 秒。另在户外实飞时，临时改用单路发射（1TX）绕开[原有黑屏问题](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/26)，自动功率上限 200 mW。修改前 ef8b58d 在 200 mW 误报 28.0–32.2 dBm，反复出现功率不匹配和响应超时。修正后 22 dBm 档回报 22.00 dBm，这两种错误未再出现。17:55，#51 合入主线。画面表现未说明，旧黑屏仍需按原配置复测，不能外推 X5S。

[earlynerd 的 #58](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/58) 在更新到最新主线之前，用 G3 配 Ascent Lite+ 在 5839 MHz 连做两轮各 85 秒的真机测试。40 MHz、MCS 10 连续维持了 20 秒和 44 秒，错误计数分别为 0 / 9,556、0 / 20,842。提案仍在评审，未见这一整套改动的实飞或发布包。

[bkleiner 的 #55 草案](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/55)只有部分改动用 G3 飞过一次，六次升宽都没丢首个突发，天空端未注明。完整方案只用 G3 配 P1 做了强信号台架，板型不明，每轮 4 至 6 秒。20 升到 40 MHz 两次均未丢失，主线两次均有丢失。修订后的参数表、弱信号和 N3 待验证。

18:36 合入的 [#53](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/53)调整接收启动、发送顺序和等待视频画面的处理。G3 短时台架未重现原问题，不能确认修好，N3 未测。20:06 合入的 [#57](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/57)统一 G3 与 N3 的发射校准等处理，通过主机测试和仿真，真机效果待核。

### P1 Air 配 P1 VRX，两飞中一次在极弱信号下冻结

[fpvOS #79](https://github.com/gehee/fpvOS/pull/79) 与 [kestrel-air #12](https://github.com/gehee/kestrel-air/pull/12) 分别于 16:03、16:10 合入 next。henkwiedig 搭配 [kestrel-air #11](https://github.com/gehee/kestrel-air/pull/11) 试飞，两个帖子记录的是同一组两次飞行。把刷新区域分散到画面各处后，两次都没再看到移动的模糊带，也未报告解码错误。其中一次在极弱信号下冻结，另一次整体表现未说明。原文只称 P1 Air 和 P1 VRX，细分型号未核，不能算作 P1 AIO 实飞。

### N3 0900 的 OpenIPC 更新了断流回放

**[18:42 发布的 0.4.22](https://github.com/xixiha5230/tinkerglass-mod-openipc/releases/tag/v0.4.22) 仅供静止台架测试，禁止飞行。请先备份旧的“找飞机视频”。** 稳定出图两秒后，即使没有插卡、没有手动录像，原厂后台录像也可能覆盖旧片段。

发布前构建用切换频道模拟断流，两次分别成功回放 28 秒和 20 秒片段，切回 DJI 正常。新包还调整了数据积压处理和部分停滞后的自动恢复。发射端断电与正式下载包的表现未测。

13:24 发布的 [OpenIPC 0.4.20](https://github.com/xixiha5230/tinkerglass-mod-openipc/releases/tag/v0.4.20) 面向 N3 0900，通过眼镜内置接收器接收 WFB-ng 图传，无需外接网卡。作者明确限定为地面静态测试，勿用于飞行。默认使用 20 MHz，40 MHz 仍属实验功能。[插件目录申请](https://github.com/tinkerglass-org/tinkerglass-mods/issues/82)已通过自动检查，截至截稿尚未确认上架。

[14:21 作者报告](https://www.reddit.com/r/fpv/comments/1yynrl3/opensource_experiment_openipc_video_on_dji/)，用 N3 做过多次台架测试，已能稳定出图。实测构建未注明，0.4.20 通过的是构建、视频流和安装计划自动检查。[19:56 的转帖](https://www.reddit.com/r/hackg3/comments/1yystoh/opensource_experiment_openipc_video_on_dji/)来自同一份报告，不能据此认定 0.4.22 下载包已实测或可以飞行。

[此前的台架记录](https://github.com/xixiha5230/tinkerglass-mod-openipc/blob/9aab1c62c5c2ebf392107c7f8f3e519995290f71/README.md)显示，0.4.14 有画面，0.4.18 两端同步切换 20、40 MHz 后能恢复接收，短测中有掉帧。0.4.20 的冷启动、断线恢复及切回 DJI 仍待验证。这和 OpenN3Display 的外接网卡方案分开记录。

[Draco Lite Air 的 fpvOS 移植](https://github.com/gehee/fpvOS/pull/82)也有台架进展。作者验证了切换固件、摄像头视频、绑定键和恢复原厂，未注明与哪款接收器配对，尚无实飞结果。[Ascent VRX Pro 的风扇控制](https://github.com/gehee/fpvOS/pull/84)做过真机测试，高功率下的散热仍待确认。

[Ascent VRX Pro 的增强现实赛门原型](https://github.com/gehee/kestrel-gnd/pull/38)和[天空端配套提案](https://github.com/gehee/kestrel-air/pull/6)于 14:47 关闭，未合入。gehee 用 Ascent Lite、Betaflight 2026.6 和带罗盘的 M10 飞过早期原型，与录像参考相比，水平偏差约 0.8–1.0 米，高度偏差约 1.2–1.4 米。最终提交未飞。

## 03　网卡接收与实测

### fpvDROID 改善扫描丢块，持续观看的表现要分开看

Auburn 在 [LG G7+](https://github.com/Auburn/fpvDROID/pull/246) 上以 40 MS/s 测试，每版冷启动 3 至 4 次，每版共扫描 12 至 16 次。升级前、[升级后](https://github.com/Auburn/fpvDROID/pull/239)、修改后每轮丢块约为 940、1830、750，耗时分别为 4.5、4.9、4.6 秒。单轮波动较大，持续观看对照均未丢块。扫描修改和针对[开机标志、OSD](https://github.com/Auburn/fpvDROID/pull/243) 导致整段画面偏暗的修改均已合入，后者用录制素材等验证，尚未在手机上复测。08:44 的 [main-latest](https://github.com/Auburn/fpvDROID/releases/tag/main-latest) 是[基于 05a1d1d](https://github.com/Auburn/fpvDROID/commit/05a1d1d183d1d164701846600cc333d7eec569c4) 的滚动预发布。

HDZero 720p60 双天线回放另有[一项提案](https://github.com/Auburn/fpvDROID/pull/245)。开启 Hide 后，protocol113 的单条私有 50 秒素材里的突变块由 165 降到 86，两次都解出 2998 帧、报告丢 1 帧。这项指标反映画面局部变化，不能证明接收距离提升。

### Quest 2 有了实飞记录，Pixel 9a 测了画面分批显示的延迟

[0xz00n 用 Meta Quest 2 飞过模拟图传](https://github.com/Auburn/fpvDROID/pull/248)，测试 NTSC、40 MS/s 和 120 Hz，试了垂直同步与透视功能开关的四种组合。没有披露飞行时长、具体网卡或是否出现过卡顿。Quest 3、3S、PAL 和 HDZero 尚无这组真机验证。

[supagu 的 Pixel 9a 测试](https://github.com/Auburn/fpvDROID/pull/249)使用合并两项改动的本地版本，NTSC、关闭垂直同步。摄像头拍摄手机屏幕从黑到白的变化，计时到接收画面第一条显示出变化为止。每次显示 8 行时，三轮中位数为 18.5、19.0、18.5 ms，默认 32 行时为 21.3、20.5、20.9 ms。8 行设置的一个阶段约有 1.4% 的结果低得异常，未用最小值作比较。两项改动尚未合入，不能把这些数字套给早间下载包。[同组测试补充](https://github.com/Auburn/fpvDROID/pull/240#issuecomment-8273119073)

[旧三轮亮度约 60%](https://github.com/Auburn/fpvDROID/pull/240#issuecomment-8275880960)。换成全亮度并[修正部分误检](https://github.com/Auburn/fpvDROID/pull/240#issuecomment-8276634092)后，Pixel 9a 配 BETAFPV C03、NTSC、关闭垂直同步，每档测两次。8、16、32、64 行的中位数依次为 12.3、12.5、13.5、16.0 ms。2,929 次中仍有 1 次低于 4 ms，8 行档没有。8 行比默认 32 行早 1.2 ms。只测了一部手机，默认值未变。[屏幕亮度会影响相机曝光](https://github.com/Auburn/fpvDROID/pull/249#issuecomment-8276724416)，新旧数字的差距不能当作软件提速。

[安卓简体中文界面](https://github.com/Auburn/fpvDROID/pull/251)仍是提案。[多张网卡同时收多个频道](https://github.com/Auburn/fpvDROID/issues/250)目前只有用户问询。

### 电脑用原装 TP-Link AC1300 收模拟，隔墙偶有破图和冻结

[08:14 的接收报告](https://www.reddit.com/r/fpv/comments/1yyhqij/fpv_droid_on_computer_kept_a_steady_analog_feed/)中，电脑在地下室运行 fpvDROID，使用未改装的 TP-Link AC1300。室外画面有杂波，仍能辨认房屋和周围环境，偶有破图和冻结。[09:38 的补充](https://www.reddit.com/r/fpv/comments/1yyhqij/comment/19uzabyy4mla9/)提到 1.6 W 的 iFlight Blitz，另用 Air65 时到车库就开始破图。距离与延迟未量化，也未明确这次是否实飞。

另有[电脑看屏实飞](https://www.reddit.com/r/fpv/comments/1yxgxvo/fpv_droid_is_really_good/)使用 [TP-Link T3U Plus](https://www.reddit.com/r/fpv/comments/1yxgxvo/comment/19ux3niiokz6r/)，1 日补充为[原装天线](https://www.reddit.com/r/fpv/comments/1yxgxvo/comment/19uytwgb00jl1/)。这份报告不能用来判断 AC1300 那次测试是否飞过。[手机配 Air75](https://www.reddit.com/r/fpv/comments/1yxgxvo/comment/19uzzt2yxom5g/)同时换了网卡和飞机两端的天线，无法单独判断软件带来的改善。[外接 MT7921](https://www.reddit.com/r/hackg3/comments/1yyfkyp/comment/19v03wlt8enwj/)用的是个人改版，未试笔记本内置网卡，也不能据此认定上游版支持。

### Radxa 连续采样 21 分钟，解码在电脑上完成

[waybeam-sdr #139](https://github.com/snokvist/waybeam-sdr/pull/139) 已合入。snokvist 用单台 Radxa Zero 3W 的内置 AIC8800D80 在 5843 MHz 只收，20 MS/s 连续 21 分钟无缺口。40 MS/s 满负荷时，两轮 10 秒测试分别无缺口和缺失 0.05%。另录的 PAL 信号送到电脑由 fpvDROID 解码，约 98% 的行成功同步。板上实时解码和实飞仍待验证。

OpenIPC 的[另一份报告](https://github.com/OpenIPC/devourer/issues/701)中，两只 RTL8812AU 在信道 100、5 MHz 下[无法同步](https://github.com/OpenIPC/devourer/issues/701#issuecomment-8262776865)，同条件换成 10 MHz 可接收。根因未定，结论仅限这组设备。[OpenN3Display 作者](https://github.com/nitinbngowda/OpenN3Display/issues/92#issuecomment-8267717704)提到的外接 RTL8812AU 接收 OpenIPC/wfb-ng 仍是[早期提案](https://github.com/nitinbngowda/OpenN3Display/pull/47)，作者本人未测，不能推断 OpenHD 互通。

### 下期优先核对

跟进 N3 两个插件的启动路径、[P1 AIO](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31#issuecomment-8263354760) 在 5 MHz 恢复后的新日志，以及 [Nano](https://github.com/gehee/fpvOS/pull/81) 长时间发热和读取停顿。另查 N3 1500 的实飞画面与录卡、TX15 防休眠复测、G2 弱信号表现、Lite+ 切换带宽时能否持续出图、OpenIPC 新包在静态台架上的启动与恢复，以及 Quest 2 的网卡型号和连续接收表现。同步核对新发布包包含的改动。

本期扫描 52 个 GitHub 仓库，21:02 更新时回看到 12 月 31 日 14:46，检出 399 条候选，14:46 后的 88 条含重复提交和讨论活动，按原帖、版本和评论时间去重。Reddit 接口早先受限，后补查 22 帖，45 条节选不代表航次。[Walksnail 讨论](https://www.reddit.com/r/fpv/comments/1yxqbwh/walksnail_avatar_on_dji_g3_one_goggles_to_rule/)只读到 33 条评论中的 32 条，部分长串折叠，视频未核。IntoFPV、BETAFPV 商品和支持页面部分受限，晚间 AnalG3N 提案和普通评论接口不可用。未覆盖私群、全部分支和附件。以上实测均来自所列报告者。[官网快照、跨日补遗和采集缺口](sources.md)另列。
