# 1 月 1 日公开动态

2027-01-01 · 北京时间 2026 年 12 月 31 日 23:50 至 1 月 1 日 21:02　｜　[技术详报](README.md) · [可复制速览](brief.txt)

## 1 月 1 日

时间按公开发帖、编辑、合并和发布记录。实测可能更早完成，同一组实验只计一次。

| 时间 | 公开事件 | 证据 |
|---|---|---|
| 00:10 | N3 配 Lite+ 本地飞行约 285 秒记下 18 次动作，至少两次误把撞机当动作。新判定未飞，PR 未合。 | [动作识别](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/33) |
| 00:21 | fpvDROID 合入依赖更新，README 更新项目名和链接。 | [依赖](https://github.com/Auburn/fpvDROID/pull/239) |
| 00:49 | TinkerGlass 合入 N3 0900 分版本安装，首次覆盖旧布局无上一版可回退。 | [迁移与验证范围](https://github.com/tinkerglass-org/tinkerglass/pull/369) |
| 01:01、02:53 | 两只 RTL8812AU 在信道 100、5 MHz 未同步，10 MHz 可接收。 | [报告](https://github.com/OpenIPC/devourer/issues/701) · [诊断](https://github.com/OpenIPC/devourer/issues/701#issuecomment-8262776865) |
| 02:18 | N3 1500 配 PC Display 0.9.0 可能遮挡飞机画面。核心与桥接分支同机复测，均未合。 | [核心](https://github.com/tinkerglass-org/tinkerglass/pull/397) · [桥接](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/19) |
| 02:24 | Linux 上 Radeon 780M 编码 1080p100 H.264、20 Mbit/s，三对交替试验，单帧编码耗时中位数由 4.6–5.0 降到 2.4–2.8 ms，非端到端。 | [编码提案](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/21) |
| 02:26 | fpvOS 的 P1 HD VRX Nano、VR04 HD 实机直收 NTSC，持续 20 和 5 分钟。三项配套提案为同一批测试。 | [解码器](https://github.com/abdukir/AnalogAscention/pull/25) · [丢帧统计](https://github.com/gehee/kestrel-gnd/pull/64) · [温度与总线](https://github.com/gehee/fpvOS/pull/81) |
| 03:02 | 眼镜端 fpvOS 合入固定功率和 Bind 按钮修正。固定功率原帖已关，功率计与重新绑定复测仍缺。 | [P1 AIO 原帖](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/32) · [功率](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/34) · [绑定](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/35) |
| 03:20、03:36 | 作者说明部分重连问题仍需天空端处理，随后接收端清理旧帧的修改合入 main。 | [待办](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31#issuecomment-8263354760) · [合并](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/36) |
| 03:35 | RC Bridge 向 next 提案，N3 0900 回写原厂无线固件后，原厂体感遥控器能控制 Neo 1。 | [测试范围](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/pull/2) |
| 03:45 | TinkerGlass 拆分插件仓库，G3 1600 的 Network 移入核心。 | [合并](https://github.com/tinkerglass-org/tinkerglass/pull/180) |
| 04:04 | fpvDROID 双天线 HDZero 720p60 开启 Hide，50 秒录制回放局部突变块减少，丢帧数未变。 | [回放提案](https://github.com/Auburn/fpvDROID/pull/245) |
| 04:45、05:00 | fpvOS 提出兼容 N3 1500，当时尚未上机。另有 0900 点击无响应的路径修正提案。 | [双固件](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/37) · [启动路径](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/38) |
| 04:50 | LeoArs06建议在遥控端调节头追，模拟频段映射归 Backpack 处理。 | [头追](https://github.com/FLORIANSV35/tinkerglass-mod-backpack/issues/11#issuecomment-8265127334) · [频道](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/91#issuecomment-8265127730) |
| 04:54、05:23 | N3 0900 更新开发版后模拟启动失败，同机旧构建可启动两个模拟版本。 | [故障](https://github.com/tinkerglass-org/tinkerglass/issues/398) · [对照](https://github.com/tinkerglass-org/tinkerglass/issues/398#issuecomment-8265758472) |
| 05:01–05:30 | N3 配 Ascent Lite+ 的旧日志支持功率与丢图恢复提案。干扰下自动换频未真机触发，当时尚未上机测量 DSP 优化。 | [强信号](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/39) · [功率读数](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/40) · [换频](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/42) · [帧内刷新](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/43) · [指令数](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/44) |
| 05:28、05:30 | Analog 0.10.0 的 10 秒汇总漏记服务重启，修正提案只改统计。 | [故障](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/104) · [计数](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/105) |
| 05:48 | fpvDROID 合入扫描修正，LG G7+ 每扫丢块约从 1830 降至 750。 | [扫描对照](https://github.com/Auburn/fpvDROID/pull/246) |
| 05:57 | OpenN3Display 向 dev 提案，N3 0900 部分真机检查，仍需发射端做连续测试。 | [覆盖范围](https://github.com/nitinbngowda/OpenN3Display/pull/93) |
| 06:22 | G3 模拟器在自动录像开启且有信号时复现界面反复崩溃。未在真机验证。 | [录像修正](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/106) |
| 07:04 | TinkerGlass 跨 SDK 更新回滚处理合入，G3 1600 的问题来自日志，改动尚未上机。 | [更新流程](https://github.com/tinkerglass-org/tinkerglass/pull/317) |
| 07:15 | OpenN3Display 作者编辑回复，外接 RTL8812AU 接收 OpenIPC 仍是旧分支提案。 | [答复](https://github.com/nitinbngowda/OpenN3Display/issues/92#issuecomment-8267717704) · [旧提案](https://github.com/nitinbngowda/OpenN3Display/pull/47) |
| 07:43 | waybeam-sdr 合入 Radxa Zero 3W 内置网卡接收。12 月 31 日单板采样，另在电脑离线解码 PAL。 | [采样与解码](https://github.com/snokvist/waybeam-sdr/pull/139) |
| 08:39、08:44 | fpvDROID 合入自动亮度修正，滚动预发布指向 05a1d1d，含 Android、Linux、macOS 和 Windows 附件。 | [验证](https://github.com/Auburn/fpvDROID/pull/243) · [固定提交](https://github.com/Auburn/fpvDROID/commit/05a1d1d183d1d164701846600cc333d7eec569c4) · [滚动包](https://github.com/Auburn/fpvDROID/releases/tag/main-latest) |
| 08:41 | PC Display 默认全屏下立体模式连接前失败，修改在 G3 1600 测过，未测 N3。 | [故障](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/issues/22) · [提案](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/23) |
| 09:48 | Screencast 草案在 N3 1500 复测鼠标、手势与键盘操作，范围限眼镜菜单。 | [按键测试](https://github.com/tinkerglass-org/tinkerglass-mod-screencast/pull/8#issuecomment-8270467997) |
| 09:54 | 功率与 DSP 四项合入。G3 配 Lite+ 同次台架 1,571 帧全解出，解锁前功率读数变为 13.0 dBm。 | [强信号](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/39) · [读数](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/40) · [请求值](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/41) · [DSP](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/44) · [联合测试](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/39#issuecomment-8270562179) · [功率显示](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/40#issuecomment-8270562488) · [解码统计](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/44#issuecomment-8270563066) |
| 09:58 | P1 AIO 的 20 MHz 低码率滞留有修正提案，15:02 合入，5 MHz 重连仍待测。 | [原帖](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/30) · [提案](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/45) |
| 10:10–10:12 | Draco Lite Air 移植完成摄像头、绑定键及恢复原厂的台架验证。三项提案涉及同一板型。 | [板型](https://github.com/gehee/fpvOS/pull/82) · [安装器](https://github.com/gehee/fpvOS_companion/pull/9) · [天空端](https://github.com/gehee/kestrel-air/pull/13) |
| 10:20、10:21 | G3 1600 连接 Windows，启动游戏时采集退出。两项修改联测恢复立体显示和头追。 | [故障](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/issues/24) · [立体模式](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/23) · [联测](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/25) |
| 10:54、11:04 | N3 启动路径和双固件适配先后合入。1500 实机收图 2,875 帧后切回 O4，未注明天空端。 | [路径](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/38) · [双固件](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/37) · [复测](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/46) · [同组文档](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/blob/ec48720f9b2822856f3db5be968ee31f1a654564/docs/n3.md) |
| 11:15 | fpvDROID XR 提案，Quest 2 在 120 Hz 下实飞 NTSC，网卡型号与时长未注明。 | [实飞](https://github.com/Auburn/fpvDROID/pull/248) |
| 11:53 | OpenN3Display 提议开机恢复上次模拟频道。12 月 31 日测的是整理前分支。 | [N3 测试](https://github.com/nitinbngowda/OpenN3Display/pull/94) |
| 12:25、12:33 | Pixel 9a 关闭垂直同步后测模拟图传，8 行分条三轮中位数为 18.5–19.0 ms。 | [方法与结果](https://github.com/Auburn/fpvDROID/pull/249) · [同组补充](https://github.com/Auburn/fpvDROID/pull/240#issuecomment-8273119073) |
| 12:55 | N3 0900 在 e3f042a0 上启动 Analog 0.10.0 失败，移入此前的路径调整后报告暂时可用。 | [新反馈](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/107) · [原为 1500 调整](https://github.com/tinkerglass-org/tinkerglass-mod-analog/commit/8a7731abdab2776d1b1e30f587f58169c72f1438) |
| 12:59 | Ascent VRX Pro 智能风扇模式已有真机测试，高功率下表现待测。 | [温度与条件](https://github.com/gehee/fpvOS/pull/84) |
| 13:13、14:06、14:09 | N3 配 Lite+ 切换带宽卡死。修改合入后，作者补充自编版满功率 7 次切换未卡住，仍待复测。 | [故障及修改](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/47) · [实飞补充](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/47#issuecomment-8274589602) |
| 13:24–13:30、14:17 | N3 0900 的 OpenIPC 0.4.20 发布，仅限地面静态测试。目录申请通过自动检查，14:17 的文档保留了早期版本的收图与掉帧记录。 | [发布](https://github.com/xixiha5230/tinkerglass-mod-openipc/releases/tag/v0.4.20) · [目录申请](https://github.com/tinkerglass-org/tinkerglass-mods/issues/82) · [自动检查](https://github.com/tinkerglass-org/tinkerglass-mods/issues/82#issuecomment-8273987753) · [旧版台架](https://github.com/xixiha5230/tinkerglass-mod-openipc/blob/9aab1c62c5c2ebf392107c7f8f3e519995290f71/README.md) |
| 13:43、14:13 | N3 1500 分条显示下的动态信息叠加修正合入。增强现实演示仍待实飞。 | [动态显示](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/48) · [演示](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/50) |
| 14:35 | fpvOS 眼镜插件合入录像音轨支持，N3 配 Lite+ 尚未录到实声。 | [录音验证](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/49) · [天空端配套](https://github.com/gehee/kestrel-air/pull/8) |
| 14:47 | Ascent Lite 配 VRX Pro 的增强现实赛门原型两项关闭，未合入。此前原型飞过，最终提交未飞。 | [地面端](https://github.com/gehee/kestrel-gnd/pull/38) · [天空端](https://github.com/gehee/kestrel-air/pull/6) |
| 15:02 | fpvOS 眼镜端合入信号良好时的再次提速调整，未验证 5 MHz 重连延迟。 | [速率调整](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/45) |
| 15:13、15:20 | TinkerGlass 启动冲突修正待审，旧版清理和崩溃记录已合入。 | [启动](https://github.com/tinkerglass-org/tinkerglass/pull/407) · [清理](https://github.com/tinkerglass-org/tinkerglass/pull/378) · [崩溃](https://github.com/tinkerglass-org/tinkerglass/pull/376) |
| 15:27、16:06、16:12 | Pixel 9a 全亮度拍屏，修正误检后 8 行中位数较默认早 1.2 ms。 | [亮度](https://github.com/Auburn/fpvDROID/pull/240#issuecomment-8275880960) · [纠误](https://github.com/Auburn/fpvDROID/pull/240#issuecomment-8276634092) · [分段测量](https://github.com/Auburn/fpvDROID/pull/249#issuecomment-8276724416) |
| 15:28、16:54、17:00 | RC Bridge 合入冲突检查与 N3 原厂回写支持，0.4.0 下载包仅列 G3 1600。 | [冲突检查](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/pull/1) · [回写](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/pull/2) · [发布](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/releases/tag/v0.4.0) · [ZIP 内清单](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/releases/download/v0.4.0/tinkerglass-mod.zip) · [目录](https://api.tinkerglass.org/repos) |
| 16:01、17:55 | G3 配 Nexus X5 的功率读数修正提出后合入，单路发射配置下有户外复测。 | [七档台架及实飞](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/51) · [旧黑屏](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/26) |
| 16:02 | fpvOS 的 Nano 和 VR04 HD 的模拟接收菜单及底层支持合入 next。 | [菜单](https://github.com/gehee/kestrel-gnd/pull/64) · [底层](https://github.com/gehee/fpvOS/pull/81) |
| 16:03、16:10 | 分散刷新两项合入 next。P1 Air 与 P1 VRX 两飞中一次极弱信号冻结。 | [编码](https://github.com/gehee/fpvOS/pull/79) · [天空端](https://github.com/gehee/kestrel-air/pull/12) · [同测改动](https://github.com/gehee/kestrel-air/pull/11) |
| 17:06、18:36 | fpvOS 眼镜端合入主机仿真和接收回路测试。 | [仿真](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/52) · [接收](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/56) |
| 17:22、19:21 | fpvDROID 多网卡接收为问询，简体中文界面为提案。 | [问询](https://github.com/Auburn/fpvDROID/issues/250) · [翻译](https://github.com/Auburn/fpvDROID/pull/251) |
| 18:02、18:28、19:32 | N3 1500 配 Lite+ 的本地实飞对照。作者更正 40 MHz 原因，随后补充飞行数据。 | [20 MHz](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/54) · [更正](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/54#issuecomment-8278940231) · [40 MHz](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/54#issuecomment-8280044763) |
| 18:26 | G3 上已实飞部分改动，完整方案配 P1 仅短时强信号台架。 | [宽带接收草案](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/55) |
| 18:36、20:06 | 接收启动、发送顺序等修改及 G3/N3 发射校准改动合入，N3 仍需真机验证。 | [接收](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/53) · [校准](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/57) |
| 18:40 | N3 1500 开发版配 Analog 0.11.0 有 PIT 模式更早破图反馈。 | [用户对照](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/108) |
| 18:42 | OpenIPC 0.4.22 发布，N3 0900 仅限静止台架，注意旧录像覆盖风险。 | [警告和发布前回放测试](https://github.com/xixiha5230/tinkerglass-mod-openipc/releases/tag/v0.4.22) |
| 19:06 | OpenN3Display 白屏讨论补充增益分析，未实飞。 | [回复](https://github.com/nitinbngowda/OpenN3Display/issues/59#issuecomment-8279547535) |
| 20:13 | G3 配 Lite+ 在同步最新主线前做了两轮 40 MHz 高速接收地测。 | [实测](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/58) |
| 20:22–20:45 | G2 借电脑辅助接收 NTSC，两轮台架出图，旧工具构建失败。 | [提案](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/109) · [分工](https://github.com/tinkerglass-org/tinkerglass/pull/382#issuecomment-8281268158) · [构建](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/109#issuecomment-8281282940) · [移植关闭](https://github.com/tinkerglass-org/tinkerglass/pull/266#issuecomment-8280913811) · [兼容检查关闭](https://github.com/tinkerglass-org/tinkerglass/pull/284#issuecomment-8281051458) |
| 20:50 | Linux 多台眼镜同连时，G2 可能被漏识别。 | [选设备](https://github.com/tinkerglass-org/tinkerglass/pull/405#issuecomment-8281378296) |
| 20:51 | Shramko Analog FPV Link 提交 NTSC 录制样本离线解码提案。 | [样本](https://github.com/AndriiShramko/shramko-analog-fpv-link/pull/417) |
| 20:56 | N3 0900 实验版用 TX15 控制 Neo 1，解锁前休眠导致断联 4.77 秒。 | [提案](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/pull/3) · [固定版本实验记录](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/blob/25835d22f1f10c9a179f9555431cb75ec21f22e9/n3/CUSTOM.md) |

## 跨日补遗与历史对照

| 时间 | 公开事件 | 证据 |
|---|---|---|
| 12 月 21 日 01:24 | TamairNV 发布日夜两次飞行录像的画面分析，实际飞行日期和构建未注明。 | [画面分析](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/40) |
| 12 月 23 日 | G3、N3 同场三次短飞，第三次 N3 启用弱信号恢复。两处来源记录同组实测。 | [原帖](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/49) · [对照表](https://github.com/tinkerglass-org/tinkerglass-mod-analog/blob/v0.10.0/FOLLOW.md#in-flight) |
| 12 月 31 日 10:50、11:12 | L1cardo 报告华为设备在 40 MS/s 下不稳，影响 HDZero。随后发布 fpvMONITOR 鸿蒙 1.4.0 未签名 HAP，尚未证实该问题解决。 | [作者反馈](https://github.com/Auburn/fpvDROID/issues/238#issuecomment-8242260077) · [发布附件](https://github.com/L1cardo/fpvMONITOR/releases/tag/v1.4.0) |
| 12 月 31 日 16:22、16:47 | G3 配 Nexus X5 黑屏仍待复测。随后发布的眼镜插件 Beta 1 同时提供 N3 0900 和 G3 1600 包，未含今晨改动。 | [黑屏](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/26) · [两个包](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/releases/tag/v0.2.0-beta.1) |
| 12 月 31 日 23:17 | fpvDROID 网卡直收 fpvOS 的评审提出误回应其他天空端及许可证风险，评审者没有天空端实测。 | [评审](https://github.com/Auburn/fpvDROID/pull/220#issuecomment-8257870044) |
| 12 月 31 日 23:53 | 上期已补录同一人同次飞行。有关码率、跳帧与功率的三份原帖已列板型 ID betafpv,p1-aio，本期据此将矩阵中 dfc9c6e431 的旧记录从未分型改为 P1 AIO。 | [码率](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/30) · [跳帧](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31) · [功率](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/32) · [码率补测](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/30#issuecomment-8258768504) · [重连补测](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31#issuecomment-8258769499) |

## Reddit 补查与历史补证

1 月 1 日 22:30 补录。北京时间 12 月 31 日 14:46 起回看，**全渠道截止 1 月 1 日 21:02**，仅 Reddit 补查至 22:15。按发帖和回复时间列出，实际航次日期未明。早于回看时段的材料仅补证历史。

| 北京时间 | 事件与证据范围 | 公开原帖与评论 |
|---|---|---|
| 12 月 30 日 22:39 至 31 日 01:09 | N3 开发版用户从 1000 回退至 0900。同帖另一人称飞了一周，未明机型。 | [原帖](https://www.reddit.com/r/TinyWhoop/comments/1yxbs8z/dji_analog_is_here/) · [回退](https://www.reddit.com/r/TinyWhoop/comments/1yxbs8z/comment/19uwukbhd0xvp/) · [另一人回复](https://www.reddit.com/r/TinyWhoop/comments/1yxbs8z/comment/19uwvd0rvoewx/) |
| 12 月 31 日 02:06、04:14，1 月 1 日 03:30 | fpvDROID 用电脑显示器实飞，补充网卡和原装天线。 | [实飞](https://www.reddit.com/r/fpv/comments/1yxgxvo/fpv_droid_is_really_good/) · [设备](https://www.reddit.com/r/fpv/comments/1yxgxvo/comment/19ux3niiokz6r/) · [天线](https://www.reddit.com/r/fpv/comments/1yxgxvo/comment/19uytwgb00jl1/) |
| 12 月 31 日 05:29、09:12 | PandoraOS 标准 P1 HD VRX 模拟地测、Ascent Goggles 数字观赛和模拟接收分别验证。 | [P1 与观赛](https://www.reddit.com/r/fpv/comments/1yxly5t/two_firsts_in_one_day_as_far_as_we_know_analog/) · [眼镜 NTSC](https://www.reddit.com/r/fpv/comments/1yxr009/analog_video_on_the_caddx_ascent_goggles_without/) |
| 12 月 31 日 08:40–09:34 | open-avatar 作者称用过三台 Moonlight，支持 OSD、调参、自适应码率和换频。[项目文档](https://github.com/Rockthecasbahh/open-avatar/blob/887fce920cc814c0c82a885f0fa6f8390bf06368/README.md)记录两台台架设备，数量不相加，没有新实飞结论。 | [原帖](https://www.reddit.com/r/fpv/comments/1yxqbwh/walksnail_avatar_on_dji_g3_one_goggles_to_rule/) · [转帖](https://www.reddit.com/r/hackg3/comments/1yxqelt/walksnail_avatar_on_dji_g3_one_goggles_to_rule/) · [功能回复](https://www.reddit.com/r/fpv/comments/1yxqbwh/comment/19uxhxbud8fc2/) |
| 12 月 31 日 08:56、22:31 | V2 模拟画面反馈未明确软件或构建，不归入具体项目。 | [初报](https://www.reddit.com/r/fpv/comments/1yxqbwh/comment/19uxg77l0q942/) · [回复](https://www.reddit.com/r/fpv/comments/1yxqbwh/comment/19uygk8ye7d7m/) |
| 12 月 31 日 14:46、19:36、19:42 | PandoraOS 当时 VR04 HD 待测。P1 Nano 首飞为转述，Ascent VRX Pro 的 HDZero 台架与 720p100 数字延迟测量分开。 | [待测回复](https://www.reddit.com/r/fpv/comments/1yxly5t/comment/19uxvt6ybtqsj/) · [汇总](https://www.reddit.com/r/hackg3/comments/1yy21w0/analog_on_four_digital_fpv_receivers_and_hdzero/) · [数字延迟](https://www.reddit.com/r/hackg3/comments/1yy21w0/comment/19uy90yyj1pc2/) |
| 1 月 1 日 00:09–00:19、07:04、12:16 | N3 模拟飞行反馈及慢动作对照均未列版本。约 19 ms 是视频转述。 | [上文](https://www.reddit.com/r/fpv/comments/1yy6bry/comment/19uykxbr4uezm/) · [称已飞](https://www.reddit.com/r/fpv/comments/1yy6bry/comment/19uylcz9ug9r6/) · [对照](https://www.reddit.com/r/fpv/comments/1yy6bry/comment/19uz3f5eywajk/) · [视频说法](https://www.reddit.com/r/fpv/comments/1yy6bry/comment/19uzhctmgpw85/) |
| 02:14、02:16 | PandoraOS 普通版 VR04 HD 实飞有明显局限。另帖所说的 Ascent 眼镜 SD 卡槽支持还在开发。 | [飞行汇总](https://www.reddit.com/r/fpv/comments/1yyaf4m/first_analog_flights_with_pandoraos_on_the/) · [SD 卡槽](https://www.reddit.com/r/fpv/comments/1yxr009/comment/19uyqlp5joha8/) |
| 02:26–02:27 | 模拟 AR 游戏题名宣称 TinkerGlass 和 Visor 可免二维码，未核演示或具体构建。 | [题名](https://www.reddit.com/r/TinyWhoop/comments/1yyap2i/just_wanted_to_share_the_good_news_about_ar/) · [转帖](https://www.reddit.com/r/diydrones/comments/1yyap9g/just_wanted_to_share_the_good_news_about_ar/) |
| 04:16–07:34 | 电脑看屏实飞回复重复，仅保留一条，软件未明，不与前帖加总。G3 的画质对比为主观评价。 | [看屏飞行](https://www.reddit.com/r/fpv/comments/1yy6bry/comment/19uyvy9dggsbl/) · [G3](https://www.reddit.com/r/HDZero/comments/1yy1lfr/comment/19uyw8w0a9sgz/) · [电脑对照](https://www.reddit.com/r/fpv/comments/1yy6bry/comment/19uz4raqh565f/) |
| 08:14、09:38 | fpvDROID 电脑端配原装 TP-Link AC1300，偶有破图和冻结。 | [环境](https://www.reddit.com/r/fpv/comments/1yyhqij/fpv_droid_on_computer_kept_a_steady_analog_feed/) · [发射端](https://www.reddit.com/r/fpv/comments/1yyhqij/comment/19uzabyy4mla9/) |
| 09:22 | N3 1500 的 TinkerGlass 开发版跑通了替代 5D 按键的控制工具，未验证图传。 | [项目用途](https://www.reddit.com/r/hackg3/comments/1ywpzcp/broken_5d_button/) · [作者回复](https://www.reddit.com/r/hackg3/comments/1ywpzcp/comment/19uz9lf4fv0rk/) |
| 14:21、19:56 | N3 内置接收 OpenIPC，多次台架出图，构建不明。转帖不算复测。 | [原帖](https://www.reddit.com/r/fpv/comments/1yynrl3/opensource_experiment_openipc_video_on_dji/) · [转帖](https://www.reddit.com/r/hackg3/comments/1yystoh/opensource_experiment_openipc_video_on_dji/) |
| 19:10、20:42、20:57 | 手机与 Air75 同时换天线。外接 MT7921 为个人改版。另有 T3U Plus 画质评价，未量化。 | [手机](https://www.reddit.com/r/fpv/comments/1yxgxvo/comment/19uzzt2yxom5g/) · [个人改版](https://www.reddit.com/r/hackg3/comments/1yyfkyp/comment/19v03wlt8enwj/) · [网卡对比](https://www.reddit.com/r/fpv/comments/1yxgxvo/comment/19v04m06c3km8/) |
| **截止后 21:49** | 作者确认 PandoraOS 普通版 VR04 HD 模拟仍在测试，Pro 尚无真机验证。 | [楼主回复](https://www.reddit.com/r/fpv/comments/1yyaf4m/comment/19v06wmu2a79f/) |

## 1 月 1 日官网核对

以下为网页核查时的状态，不据此推定首次发布时间。

- [TinkerGlass 正式站](https://tinkerglass.org/app/)和[开发站](https://dev.tinkerglass.org/app/)均可打开。开发站提示 G3 原厂 01.00.1700 暂不支持，提示首发时间未核定。[插件目录](https://api.tinkerglass.org/repos)中 Analog 0.10.0 对应 N3 0900，0.11.0 对应 1500，均含 G3 1600。PC Display 0.9.0、Screencast 0.8.0 均列 N3 1500 和 G3 1600。bkleiner 的 fpvOS 0.1.0 与 Jm9798 的 RC Bridge 0.4.0 仅列 G3 1600，另见 [OpenOFDM 的预发布包](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/releases/tag/v0.2.0-beta.1)。
- [HaloOS 安装器](https://halo.racecopter.io/installer.html)显示 G2 0.9.200，需访问码。[内置模拟页面](https://halo.racecopter.io/analog.html)列 G2 和 Integra，安装器版本不能代表此前实飞版本。
- [Visor 官方清单](https://visor.technology/#wiki/getting-started/installing-visor)列 G3 原厂 01.00.1600，未列 N3。[Analog VRX](https://visor.technology/#market)按眼镜授权，[Core 与插件分别更新](https://visor.technology/#wiki/using-visor/updates)。指南列有 0.3.246 更新记录，本轮无法确认两者当前稳定版号。[机型对照](https://oscarliang.com/dji-goggles-mods/)与[同场评测](https://www.fpvknowitall.com/visor-vs-tinkerglass-dji-goggles-3/)按旧版证据保留。

## 采集缺口

早间扫描 52 个 GitHub 仓库，回看至 12 月 30 日 23:50。下午按同一清单回看至 12 月 31 日 09:02，并对 24 个活跃或相关仓库分页补查提交、发布包、分支、普通评论与行内审查。AnalG3N 未启用 Issues，普通评论接口返回 404。[IntoFPV 专帖](https://intofpv.com/t-dji-goggles-3-on-analog)、[BETAFPV 支持页](https://support.betafpv.com/hc/en-us/articles/62272625211289-Firmware-for-P1-Ground-Station)与 Reddit 的 r/fpv、r/TinyWhoop、r/hackg3、r/HDZero 数据接口返回 403，[P1 AIO 产品页](https://betafpv.com/products/matrix-1s-brushless-flight-controller-aio-p1-hd-vtx)返回 429。补查公开搜索未核到 G3 新版同场延迟、X 作者原帖或中英文视频的独立复测。未读私群，未穷尽所有分支和附件，未自行实测。晚间从 14:46 查至 21:02，回看到 12 月 31 日 14:46。52 仓共 399 条候选，其中增量 88 条含重复，按原链、版本和评论时间去重。补查 24 仓的分页、分支、行内评论等，另核对 kestrel-air。晚间 IntoFPV 专帖和 BETAFPV 支持页仍为 403，商品页 429，AnalG3N 提案及普通评论接口 404，Reddit 四个社区静态页面只有空壳。搜索结果无法代替完整讨论串。

随后补查 Reddit 公开网页，共核对 22 帖，选取 45 条节选，含历史补证、转帖和评论，不等于 45 次飞行。[Walksnail 帖](https://www.reddit.com/r/fpv/comments/1yxqbwh/walksnail_avatar_on_dji_g3_one_goggles_to_rule/)显示 33 条评论，能读到 32 条。部分长串折叠或缺永久链接，未穷尽分页，未核视频及全部编辑历史。补查没有改变其他渠道的截止时间。
