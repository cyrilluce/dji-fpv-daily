# 1 月 1 日公开动态

2027-01-01 · 北京时间 2026 年 12 月 31 日 23:50 至 1 月 1 日 14:46　｜　[技术详报](README.md) · [可复制速览](brief.txt)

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
| 02:26 | P1 HD VRX Nano、VR04 HD 实机直收 NTSC，持续 20 和 5 分钟。三项配套提案为同一批测试。 | [解码器](https://github.com/abdukir/AnalogAscention/pull/25) · [丢帧统计](https://github.com/gehee/kestrel-gnd/pull/64) · [温度与总线](https://github.com/gehee/fpvOS/pull/81) |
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
| 09:58 | P1 AIO 的 20 MHz 低码率滞留有修正提案，未合入，5 MHz 重连仍待测。 | [原帖](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/30) · [提案](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/45) |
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

## 跨日补遗与历史对照

| 时间 | 公开事件 | 证据 |
|---|---|---|
| 12 月 21 日 01:24 | TamairNV 发布日夜两次飞行录像的画面分析，实际飞行日期和构建未注明。 | [画面分析](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/40) |
| 12 月 23 日 | G3、N3 同场三次短飞，第三次 N3 启用弱信号恢复。两处来源记录同组实测。 | [原帖](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/49) · [对照表](https://github.com/tinkerglass-org/tinkerglass-mod-analog/blob/v0.10.0/FOLLOW.md#in-flight) |
| 12 月 31 日 10:50、11:12 | L1cardo 报告华为设备在 40 MS/s 下不稳，影响 HDZero。随后发布 fpvMONITOR 鸿蒙 1.4.0 未签名 HAP，尚未证实该问题解决。 | [作者反馈](https://github.com/Auburn/fpvDROID/issues/238#issuecomment-8242260077) · [发布附件](https://github.com/L1cardo/fpvMONITOR/releases/tag/v1.4.0) |
| 12 月 31 日 16:22、16:47 | G3 配 Nexus X5 黑屏仍待复测。随后发布的眼镜插件 Beta 1 同时提供 N3 0900 和 G3 1600 包，未含今晨改动。 | [黑屏](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/26) · [两个包](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/releases/tag/v0.2.0-beta.1) |
| 12 月 31 日 23:17 | fpvDROID 网卡直收 fpvOS 的评审提出误回应其他天空端及许可证风险，评审者没有天空端实测。 | [评审](https://github.com/Auburn/fpvDROID/pull/220#issuecomment-8257870044) |
| 12 月 31 日 23:53 | 上期已补录同一人同次飞行。有关码率、跳帧与功率的三份原帖已列板型 ID betafpv,p1-aio，本期据此将矩阵中 dfc9c6e431 的旧记录从未分型改为 P1 AIO。 | [码率](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/30) · [跳帧](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31) · [功率](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/32) · [码率补测](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/30#issuecomment-8258768504) · [重连补测](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31#issuecomment-8258769499) |

## 1 月 1 日官网核对

以下为网页核查时的状态，不据此推定首次发布时间。

- [TinkerGlass 正式站](https://tinkerglass.org/app/)和[开发站](https://dev.tinkerglass.org/app/)均可打开。开发站提示 G3 原厂 01.00.1700 暂不支持，提示首发时间未核定。[插件目录](https://api.tinkerglass.org/repos)中 Analog 0.10.0 对应 N3 0900，0.11.0 对应 1500，均含 G3 1600。PC Display 0.9.0、Screencast 0.8.0 均列 N3 1500 和 G3 1600。bkleiner 的 fpvOS 0.1.0 与 Jm9798 的 RC Bridge 0.3.3 仅列 G3 1600，另见 [OpenOFDM 的预发布包](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/releases/tag/v0.2.0-beta.1)。
- [HaloOS 安装器](https://halo.racecopter.io/installer.html)显示 G2 0.9.200，需访问码。[内置模拟页面](https://halo.racecopter.io/analog.html)列 G2 和 Integra，安装器版本不能代表此前实飞版本。
- [Visor 官方清单](https://visor.technology/#wiki/getting-started/installing-visor)列 G3 原厂 01.00.1600，未列 N3。[Analog VRX](https://visor.technology/#market)按眼镜授权，[Core 与插件分别更新](https://visor.technology/#wiki/using-visor/updates)。本轮无法确认两者当前稳定版号。[机型对照](https://oscarliang.com/dji-goggles-mods/)与[同场评测](https://www.fpvknowitall.com/visor-vs-tinkerglass-dji-goggles-3/)按旧版证据保留。

## 采集缺口

早间扫描 52 个 GitHub 仓库，回看至 12 月 30 日 23:50。下午按同一清单回看至 12 月 31 日 09:02，并对 24 个活跃或相关仓库分页补查提交、发布包、分支、普通评论与行内审查。AnalG3N 未启用 Issues，普通评论接口返回 404。[IntoFPV 专帖](https://intofpv.com/t-dji-goggles-3-on-analog)、[BETAFPV 支持页](https://support.betafpv.com/hc/en-us/articles/62272625211289-Firmware-for-P1-Ground-Station)与 Reddit 的 r/fpv、r/TinyWhoop、r/hackg3、r/HDZero 数据接口返回 403，[P1 AIO 产品页](https://betafpv.com/products/matrix-1s-brushless-flight-controller-aio-p1-hd-vtx)返回 429。补查公开搜索未核到 G3 新版同场延迟、X 作者原帖或中英文视频的独立复测。未读私群，未穷尽所有分支和附件，未自行实测。
