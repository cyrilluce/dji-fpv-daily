# DJI 眼镜与开放 FPV 日报 · 详报

第 002 期 · 2027 年 1 月 1 日 · 北京时间 2026 年 12 月 31 日 23:50 至 1 月 1 日 09:02

[群聊速览](brief.txt) · [今日事件与原始出处](sources.md) · [历期日报](../README.md) · [阶段总结](../../summary.md)

## 01　眼镜与插件

### N3 0900 更新开发版后，两个插件分别收到启动失败报告

HighTechNL 在[同一台 N3](https://github.com/tinkerglass-org/tinkerglass/issues/398#issuecomment-8265758472)（01.00.0900）上做了对照。TinkerGlass 0.5.0-dev-e409c304 配 Analog 0.9.0 和 0.10.0 都能启动。更新到 62f73b60 后，[界面连续尝试 20 次仍然失败](https://github.com/tinkerglass-org/tinkerglass/issues/398)。换成 b824d5ee 并清装 Analog 0.10.0，故障依旧，手动启动服务却能成功。

当天合入的 [#369](https://github.com/tinkerglass-org/tinkerglass/pull/369) 把程序改为分版本存放。首次从旧目录迁移会保留设置，但还没有上一版可供回退。报告者怀疑目录变化影响了启动，目前缺少能确认原因的对照，这位报告者未测 1500。

devil120442-creator 在 N3 0900 配 TinkerGlass 0.5.0-dev 时点击 FPVOS 无响应，本地调整查找路径后能启动 fpvos_view。相关的 [#38](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/38) 和尝试兼容 0900、1500 的 [#37](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/37) 都在评审中。作者尚未在 1500 上运行，整套服务也有待联调。两起报告涉及不同插件，暂时无法认定根因相同。

Analog 还有一处统计偏差。TehGimp 的 N3 0900 配本地构建 965db8e0 与 Analog 0.10.0，服务重启两次，[10 秒汇总却显示为零](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/104)。[#105](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/105) 在主机上复现了漏计，拟修正计数，断流原因仍待查。

### PC Display 遮挡飞机画面，N3 上有了小样本复测

在 N3 1500 上，zoladkow 修改核心后，从 PC Display 0.9.0 等待页连接飞机，5 次均能出图。把界面不透明度设为 60% 后，原先的全屏画面仍会挡住飞机画面。再叠加桥接修改，单次测试约 0.22 秒关闭遮挡并出图。这是切换耗时，不能用来衡量图传延迟。[核心 #397](https://github.com/tinkerglass-org/tinkerglass/pull/397) 与[插件 #19](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/19) 记录的是同一批测试，均未合入。

Windows x64 默认全屏下[立体模式在连接前失败](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/issues/22)是另一个问题。[#23](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/23) 作者 gryffus 报告在 G3 1600、TinkerGlass 0.5.0-dev-e3f042a0 和 PC Display 0.9.0 上测过修改，未测 N3。

### 遥控与安装

[RC Bridge #2](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/pull/2) 的作者 j4sper-FPV 在 N3 0900 上回写同版本原厂无线固件 48.00.07.47，恢复后能用 Motion Controller 操作 Neo 1。提案尚未合入，自定义固件安装仍禁用，第三方遥控接管、失控保护和实飞均无新验证。

TinkerGlass 已[将插件拆出主仓](https://github.com/tinkerglass-org/tinkerglass/pull/180)，G3 1600 的 Network 功能归入核心。[跨 SDK 更新回滚的改动](https://github.com/tinkerglass-org/tinkerglass/pull/317)也已合入，真机日志提供了故障线索，修复效果仍待真机复核。[OpenN3Display #93](https://github.com/nitinbngowda/OpenN3Display/pull/93) 在 N3 0900 做了部分检查，模拟图传的异步 USB 连续测试还缺发射端。

## 02　数字图传与地面站

### N3 配 P1 AIO，接收端开始清理积压画面

03:36，OpenOFDM 的 fpvOS 眼镜插件合入 [#36](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/36)。重连时，接收端会清空重排、拼帧和解码队列，过滤采集时间戳没有前进的旧画面。插件还加快了 LEAD 更新，并记录画面提交、跳过和垂直同步间隔。

[apoorv1in 说明](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31#issuecomment-8263354760)了剩下的两道难题。天空端编码器或无线发送队列里积压的画面，时间戳仍可能依次递增，接收端会把它们当作新画面。另一方面，N3 固定 60 Hz 面板与相机的节奏还没有锁定。前者需要 kestrel-air 在发送前处理积压，后者还要验证相机与屏幕的同步。

上期 cyrilluce 用 N3 0900 和 BETAFPV P1 AIO（板型 ID 为 `betafpv,p1-aio`）测试 1080p60，[本地构建](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31#issuecomment-8258769499)在 5 MHz 链路恢复时记录到 936.6 ms 的机内延迟下界，不能当作常态端到端延迟。[早先日志](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31)约有 6.7% 跳帧。本轮没有修改后的实飞对照。[日志里的 P1 Air](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/32) 只标识天空端，不能单凭它区分板型。

03:02 合入的 [#34](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/34) 和 [#35](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/35) 还修正了固定 200 mW 被转为自动上限 150 mW、未连接或听到其他天空端时 Bind 按钮变灰的问题。主机单元检查通过，实际发射功率和重新绑定仍待测。12 月 31 日的 [v0.2.0-beta.1](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/releases/tag/v0.2.0-beta.1) 提供 G3 1600 和 N3 0900 两个包，均不含今晨这些修改。

### Nano 和 VR04 HD 用内置射频直收模拟视频

[henkwiedig](https://github.com/gehee/kestrel-gnd/pull/64) 在 P1 HD VRX Nano 和 BETAFPV VR04 HD 上切换高清与模拟接收，无需外接模拟模块。[模拟解码](https://github.com/abdukir/AnalogAscention/pull/25)、[接收菜单](https://github.com/gehee/kestrel-gnd/pull/64)和 [fpvOS 底层支持](https://github.com/gehee/fpvOS/pull/81)三项改动仍在评审中。测试使用 NTSC、R1 频道，信号约 30 dB，两台设备均达到每秒 60 场。

| 设备 | 连续运行 | 每 10 秒约 3.6 万个无线帧中平均丢失 |
|---|---|---|
| P1 HD VRX Nano | 20 分钟 | 14 个 |
| VR04 HD | 5 分钟 | 11 个 |

表里统计的是无线传输帧，不能换算成画面丢帧数。Nano 最长停顿 24 ms，[无风台架温度达 77 ℃](https://github.com/gehee/fpvOS/pull/81)。模拟模式使用的 100 MHz 超出这张卡的 SDIO 规格，偶发读取停顿的原因仍未查明。模拟模式暂不能[录像或回放](https://github.com/gehee/kestrel-gnd/pull/64)，PAL、实飞、标准版 VRX 和 VR04 HD Pro 都未测试。VR04 HD 还做了[地下室弱信号步行测试](https://github.com/gehee/kestrel-gnd/pull/64)，作者称全程画面良好，测试时尚未加入新版 HUD。

### Ascent Lite+ 的旧飞行日志揭示关键帧排队

devil120442-creator 的 N3 配 Ascent Lite+ 本地版本在 1080p60 下，15 个超过 100 kB 的关键帧从编码完成到发出，[等待时间中位数为 241 ms](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/43)，最长 606 ms。这个数值只覆盖天空端排队。另在 20 MHz 整帧模式下，16 次先尝试帧内刷新的恢复都在 254–314 ms 完成。[另一组本地修改](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/39)后，[眼镜显示功率](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/40)从 26 变为 16 dBm，缺少功率计对照。相关提案尚未合入，日志的飞行日期和构建号未定，不能算作新 Beta 的实飞。

## 03　网卡接收与实测

### fpvDROID 改善扫描丢块，持续观看的表现要分开看

Auburn 在 [LG G7+](https://github.com/Auburn/fpvDROID/pull/246) 上以 40 MS/s 测试，每版冷启动 3 至 4 次，每版共扫描 12 至 16 次。升级前、[升级后](https://github.com/Auburn/fpvDROID/pull/239)、修改后每轮丢块约为 940、1830、750，耗时分别为 4.5、4.9、4.6 秒。单轮波动较大，持续观看对照均未丢块。扫描修改和针对[开机标志、OSD](https://github.com/Auburn/fpvDROID/pull/243) 导致整段画面偏暗的修改均已合入，后者用录制素材等验证，尚未在手机上复测。08:44 的 [main-latest](https://github.com/Auburn/fpvDROID/releases/tag/main-latest) 是[基于 05a1d1d](https://github.com/Auburn/fpvDROID/commit/05a1d1d183d1d164701846600cc333d7eec569c4) 的滚动预发布。

HDZero 720p60 双天线回放另有[一项提案](https://github.com/Auburn/fpvDROID/pull/245)。开启 Hide 后，protocol113 的单条私有 50 秒素材里的突变块由 165 降到 86，两次都解出 2998 帧、报告丢 1 帧。这项指标反映画面局部变化，不能证明接收距离提升。

### Radxa 连续采样 21 分钟，解码在电脑上完成

[waybeam-sdr #139](https://github.com/snokvist/waybeam-sdr/pull/139) 已合入。snokvist 用单台 Radxa Zero 3W 的内置 AIC8800D80 在 5843 MHz 只收，20 MS/s 连续 21 分钟无缺口。40 MS/s 满负荷时，两轮 10 秒测试分别无缺口和缺失 0.05%。另录的 PAL 信号送到电脑由 fpvDROID 解码，约 98% 的行成功同步。板上实时解码和实飞仍待验证。

OpenIPC 的[另一份报告](https://github.com/OpenIPC/devourer/issues/701)中，两只 RTL8812AU 在信道 100、5 MHz 下[无法同步](https://github.com/OpenIPC/devourer/issues/701#issuecomment-8262776865)，同条件换成 10 MHz 可接收。根因未定，结论仅限这组设备。[OpenN3Display 作者](https://github.com/nitinbngowda/OpenN3Display/issues/92#issuecomment-8267717704)提到的外接 RTL8812AU 接收 OpenIPC/wfb-ng 仍是[早期提案](https://github.com/nitinbngowda/OpenN3Display/pull/47)，作者本人未测，不能推断 OpenHD 互通。

### 下期优先核对

跟进 N3 两个插件的启动路径、[P1 AIO](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31#issuecomment-8263354760) 在 5 MHz 恢复后的新日志，以及 [Nano](https://github.com/gehee/fpvOS/pull/81) 长时间发热和读取停顿。同步核对新发布包究竟包含哪些合并。

本期扫描 52 个 GitHub 仓库，向前回看一天，按原帖、版本和评论时间去重。Reddit、IntoFPV、BETAFPV 商品和支持页面部分受限，AnalG3N 普通评论接口不可用。未覆盖私群、全部分支和附件。以上实测均来自所列报告者。[官网快照、跨日补遗和采集缺口](sources.md)另列。
