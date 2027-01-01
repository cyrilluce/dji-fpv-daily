# DJI 眼镜与开放 FPV 接收生态

**信息源与追踪清单 · 2026 年 12 月 31 日建立**

清单列出待追踪的型号与项目，具体组合的兼容性需单独验证。优先收录开源项目，原厂与商业方案单独用作对照。未做设备实测。

## 一、追踪大纲

| 方向 | 每次要回答的问题 |
|---|---|
| 01　眼镜平台 | 哪一代眼镜、哪个原厂固件能用？稳定站、开发站和插件包是否一致？升级、卸载、恢复原厂有何变化？ |
| 02　模拟图传 | 弱信号下还能否看清障碍？丢图多久恢复？有没有同场对照、延迟和录像证据？ |
| 03　数字图传 | 哪个天空端能直连哪台眼镜？是否要更换机载固件？单向收图、配对和双向控制各到了哪一步？ |
| 04　网卡接收 | 哪款芯片和硬件修订可以接收哪种图传？手机、电脑、单板机、头显的支持程度各如何？ |
| 05　接收机与开放硬件 | 有没有新板卡、整镜或开源硬件？同一固件能否跨品牌移植，厂商能否按公开规范加入？ |
| 06　遥控与联动 | 哪种遥控器能控制哪款飞行器？是否只支持换频、录像或模拟器？断连、重连、失控保护和回退是否验证？ |
| 07　显示与插件 | 画面往哪个方向传？OSD、录像、投屏、头追和多人观赛有哪些新用途？插件能否共存？ |
| 08　实测与风险 | 新增的可复现实飞、故障、撤包、回归和维护变动，哪些会改变现有判断？ |

## 二、已知目标清单

### 01　DJI 眼镜平台与固件

- **Goggles 3（G3，zv902）与 Goggles N3（N3，zv300）**　[TinkerGlass 主仓](https://github.com/tinkerglass-org/tinkerglass) · [正式站](https://tinkerglass.org/app/) · [开发站](https://dev.tinkerglass.org/app/) · [插件目录](https://api.tinkerglass.org/repos) · [插件审核](https://github.com/tinkerglass-org/tinkerglass-mods) · [OpenDJI](https://github.com/LAP87/OpenDJI)。核对每个包声明的机型、固件、依赖和实机验证，记录可用的旧版本。
- **Goggles 2（G2，zv900）与 Integra**　[TinkerGlass G2 移植 #382](https://github.com/tinkerglass-org/tinkerglass/pull/382) · [Integra 讨论 #248](https://github.com/tinkerglass-org/tinkerglass/issues/248) · [GxVRX](https://github.com/Twotoz/GxVRX)。分别跟踪原型、测试名额、公开包和完整源码。HaloOS 另见下方每日核对项。
- **DJI FPV Goggles V1 / V2**　[Tinker V2](https://github.com/neonlightzz/tinkerv2) · [fpv.wtf](https://github.com/fpv-wtf) · [WTFOS](https://github.com/fpv-wtf/wtfos) · [MSP-OSD](https://github.com/fpv-wtf/msp-osd) · [DigiView](https://github.com/fpvout/DigiView-Android)。跟进老天空端、Vista、Link、视频输出与 OSD。V2 和 Goggles 2 分开建表。[板砖等小型化改装](https://www.bilibili.com/video/BV1iz4y1J7r1/)按实际 V1 / V2 主板和模拟接收模块核实，与原机内置射频接收分开记录。
- **原厂基线**　[DJI 下载中心](https://www.dji.com/downloads) · [DJI 机型兼容说明](https://support.dji.com/help/content?customId=01700010143&spaceId=17) · [O4 Air Unit FAQ](https://www.dji.com/o4-air-unit/faq)。按设备查发布说明、官方配对范围和升级影响。早期 Goggles / Racing Edition、新机型有相关项目时纳入。

### 02　模拟 5.8 GHz

- **主线与独立实现**　[Analog FPV](https://github.com/tinkerglass-org/tinkerglass-mod-analog/releases) · [Raven](https://github.com/raven-analog/raven) / [Raven 插件](https://github.com/raven-analog/tinkerglass-mod-raven) · [OpenN3Display](https://github.com/nitinbngowda/OpenN3Display) · [OpenGoggles](https://github.com/morrob955/OpenGoggles) · [Shramko Analog FPV Link](https://github.com/AndriiShramko/shramko-analog-fpv-link)。跟踪独立版、插件版与不同机型的分支。
- **历史与对照**　[AnalG3N](https://github.com/0x796935/AnalG3N) · [analog-n3](https://github.com/TamairNV/analog-n3) 已转向上游。另看 RapidFire、VR04 模拟版、传统模拟眼镜的同场表现。
- **重点**　NTSC / PAL 锁定、同步丢失与恢复、天线分集或合并、室内多径、穿透、拖影与撕裂、OSD 可读性、端到端延迟、DVR 录速、音频、切回 O4。记录天线、摆位、带宽、发射功率，区分屏幕实拍和录像文件。

#### 每日核对的独立平台与商业方案

- **Halo / HaloOS**　[平台与发布说明](https://halo.racecopter.io/) · [当前版本](https://halo.racecopter.io/installer.html) · [内置模拟](https://halo.racecopter.io/analog.html) · [HDMI 输入](https://halo.racecopter.io/hdmi-in.html) · [Neo](https://halo.racecopter.io/dji-neo.html)。分别查 G2 和 Integra 的开放范围、原厂固件和测试版本。区分内置接收与外接采集卡，测试记录需注明制式。
- **Visor**　[官方支持清单](https://visor.technology/#wiki/getting-started/installing-visor) · [插件市场](https://visor.technology/#market) · [Core 和插件更新指南](https://visor.technology/#wiki/using-visor/updates) · [IntoFPV 版本讨论](https://intofpv.com/t-dji-goggles-3-on-analog) · [G3 同场实测](https://www.fpvknowitall.com/visor-vs-tinkerglass-dji-goggles-3/) · [Analog VRX 实飞](https://oscarliang.com/dji-goggles-3-visor-analog-review/) · [跨机型对照](https://oscarliang.com/dji-goggles-mods/)。逐项查 G3 与 N3 的机型和固件、Core 与插件版本、授权及 DVR 表现。付费插件、同名社区项目和开发预告分开记录。

### 03　数字图传与跨品牌兼容

- **P1 / Ascent / Draco**　[fpvOS](https://github.com/gehee/fpvOS/releases) · [硬件表](https://github.com/gehee/fpvOS/blob/main/docs/HARDWARE.md) · [Companion](https://github.com/gehee/fpvOS_companion) · [Open8030](https://github.com/mh1412/Open8030) · [DJI 接收插件](https://github.com/OpenOFDM/tinkerglass-mod-fpvos) · [N3 实测文档](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/blob/main/docs/n3.md)。分别核对天空端、无线固件、原生地面站、DJI 插件和网卡接收。跟进首刷是否依赖原厂地面端、板型识别、恢复原厂与重新配对。
- **HDZero**　[OpenOFDM](https://github.com/OpenOFDM/openofdm) · [发布包](https://github.com/OpenOFDM/openofdm/releases) · [N3 记录](https://github.com/OpenOFDM/openofdm/blob/main/docs/N3.md)。按 VTX、相机、分辨率与帧率跟踪延迟、花屏、冻结、重锁和录像。对照原生 HDZero 眼镜及网卡方案。
- **Walksnail Avatar**　[open-avatar](https://github.com/Rockthecasbahh/open-avatar) · [早期讨论](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/14)。区分离线样本、实时无线接收、不同 VTX、配对和实飞。与 Ascent、DJI Avata 飞行器分开记录。
- **原厂对照**　[BETAFPV P1 AIO](https://betafpv.com/products/matrix-1s-brushless-flight-controller-aio-p1-hd-vtx) · [P1 地面端](https://support.betafpv.com/hc/en-us/articles/62272625211289-Firmware-for-P1-Ground-Station) · [Caddx Ascent 兼容表](https://wiki.caddxfpv.com/en/Ascent-HD-Series/compatible)。新协议或兼容层有公开代码、设备说明或实测时增列。

### 04　网卡、手机、电脑与单板机

| 分支 | 已知目标与核对重点 |
|---|---|
| USB 网卡作为软件无线电接收 | [fpvDROID](https://github.com/Auburn/fpvDROID) / [发布包](https://github.com/Auburn/fpvDROID/releases)、[Kepyur](https://github.com/gilankpam/kepyur)、[PlayRX](https://github.com/scerstt/PlayRX)、[SkyTune-FPV](https://github.com/m8n6/SkyTune-FPV)。逐项查模拟、HDZero、fpvOS 的实际支持。 |
| 芯片和驱动 | [waybeam-sdr](https://github.com/snokvist/waybeam-sdr)、[devourer](https://github.com/OpenIPC/devourer)、[MT7921AU 适配讨论](https://github.com/Auburn/fpvDROID/issues/227)。先核对 RTL8812BU、MT7921AU，再查其他型号。相似商品名、AU / BU / EU 后缀不能互推。 |
| 网卡接 fpvOS | [需求 #73](https://github.com/Auburn/fpvDROID/issues/73) · [实现 #220](https://github.com/Auburn/fpvDROID/pull/220) · [作者分支](https://github.com/apoorv1in/fpvDROID)。查是否要专用 VRX、何种天空端能握手、连续出图与恢复，关注录像、带宽、授权和合并进度。 |
| 网络广播图传 | [WFB-ng](https://github.com/svpcom/wfb-ng) · [OpenIPC FPV](https://github.com/OpenIPC/fpv) · [PixelPilot](https://github.com/OpenIPC/PixelPilot) · [PixelPilot RK](https://github.com/OpenIPC/PixelPilot_rk) · [OpenHD](https://github.com/OpenHD/OpenHD)。按各自空口与接收软件建表，单独验证互通。 |
| 主机与显示 | Android、Windows、Linux、macOS、Orange Pi / Rockchip、Quest、PICO、AR 眼镜。[Orange Pi 5 + XREAL 实例](https://www.reddit.com/r/fpv/comments/1ys9ydg/i_built_a_120_hdzero_analog_vrx_using_an_orange/) · [Kepyur → Mac → G3](https://github.com/juliensnz/goggles3-analog) · [PICO 移植](https://github.com/udprock/kepyur_pico)。记录转接和显示增加的延迟。 |
| 新硬件与中文分支 | [手机内置无线芯片实验](https://github.com/abdukir/mi9-wifi-fpv) · [fpvDROID-CN](https://github.com/iicefly/fpvDROID-CN) · [Windows 移植](https://github.com/YanpengGuo/fpvDROID-windows)。关注上游同步、独有功能与源码出处。 |

每条记录写清 **天空端 → 接收芯片和网卡修订 → USB / OTG 与供电 → 主机和软件版本 → 显示设备**。额外关注掉帧、发热降频、续航、双天线或多网卡、整套成本。能识别某种信号的频谱，不代表可以解码图像。

### 05　独立 VRX、开放硬件与多厂商板型

- **原生地面端**　BETAFPV VR04 HD / HD Pro、P1 HD VRX 标准版 / Nano，Caddx Ascent Goggles / VRX / VRX Pro，Skyzone SteadyDigital、HGLRC Draco VRX。对照 P1 Air / AIO、Ascent Lite / Lite+ / GT Pro、Draco A2 Pro Air。逐对查原厂、fpvOS 与其他替代固件，关注 [PandoraOS 社区报告](https://www.reddit.com/r/fpv/comments/1yws737/analog_now_works_on_the_betafpv_p1_vrx_with/) 的公开程度。
- **开放平台**　[OpenVRX](https://github.com/LAP87/OpenVRX) · [C5VRX](https://github.com/Twotoz/C5VRX) · [OpenIPC 地面站](https://github.com/OpenIPC/sbc-groundstations) · [fpvOS 板型](https://github.com/gehee/fpvOS/tree/main/br-external/board)。跟踪 FPGA、ESP32、单板机和整镜。查原理图、PCB、物料清单、许可证、统一板型接口、独立厂商提交和可复现构建。给一副眼镜扩展功能与多厂商共用硬件规范分别评价。

### 06　遥控、飞控和跨设备联动

- [RC Bridge](https://github.com/Jm9798/tinkerglass-mod-rc_bridge) · [EdgeTX](https://manual.edgetx.org/) · [ExpressLRS](https://www.expresslrs.org/) · [ELRS Backpack 插件](https://github.com/FLORIANSV35/tinkerglass-mod-backpack) · [ELRS Joystick](https://github.com/guerradr/tinkerglass-mod-elrs_joy)。
- 按 **遥控器型号 → USB / BLE / 其他输入 → 眼镜 → 飞行器或天空端 → 飞控** 记录。分别查 Avata 2、Neo、O3、O4 标准版与 Pro。区分操纵飞机、遥控器直连飞控、换频联动、录像触发与模拟器输入。重点查通道、延迟、失控保护、原厂遥控共存和恢复。

### 07　显示、观赛和插件生态

- **输入眼镜**　[PC Display](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay) · [AirPlay](https://github.com/tinkerglass-org/tinkerglass-mod-airplay) · [OpenTrack](https://github.com/tinkerglass-org/tinkerglass-mod-opentrack)。查模拟器、外部视频、头追与端到端延迟。
- **输出与观赛**　[Screencast](https://github.com/tinkerglass-org/tinkerglass-mod-screencast) · [DigiView](https://github.com/fpvout/DigiView-Android)。查 USB、局域网、手机、PC、观众模式、OSD 是否随画面输出。
- **功能与开发**　[插件文档](https://github.com/tinkerglass-org/tinkerglass/blob/main/docs/mods.md) · [Lua](https://github.com/tinkerglass-org/tinkerglass-mod-lua) · [WhoopGates](https://github.com/Quintin-Online/tinkerglass-mod-whoopgates)。同步发现 HUD、字体、找机、录像、声音、竞速训练、辅助功能与新插件接口。

### 08　性能、可靠性与项目状态

- **每日核查实测文档**　[Analog FPV](https://github.com/tinkerglass-org/tinkerglass-mod-analog/blob/main/README.md) · [OpenN3Display](https://github.com/nitinbngowda/OpenN3Display/blob/main/docs/ANALOG_LCD_TIMING.md) · [OpenOFDM N3](https://github.com/OpenOFDM/openofdm/blob/main/docs/N3.md) · [open-avatar](https://github.com/Rockthecasbahh/open-avatar/blob/main/README.md) · [fpvDROID](https://github.com/Auburn/fpvDROID/blob/main/README.md)。本节的 GitHub 主分支 Markdown 链接供脚本查变动，核对新增段落的实际测试日期和设备。
- **故障与复测**　对照 [N3 飞行冻结反馈](https://github.com/nitinbngowda/OpenN3Display/issues/81) 和 [0.7.1 修复说明](https://github.com/nitinbngowda/OpenN3Display/releases/tag/v0.7.1)，追实际飞行负载下的复现。区分真机测试中强制中断后的恢复时间、弱信号重锁和正常画面延迟。
- **G3 模拟实飞与延迟**　[Reddit 实飞对照](https://www.reddit.com/r/fpv/comments/1yj763o/tinkerglass_analog_032_on_goggles_3_vs_steadyview/) · [TinyWhoop 夜飞](https://www.reddit.com/r/TinyWhoop/comments/1yl0zov/night_whoopin_tinkerglass_analog_mod_on_dji/) · [插件 #30](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/30) · [弱信号 #49](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/49)。在 Reddit 和 X 搜索 TinkerGlass、Visor、Analog FPV 搭配具体版本、flight、packs、DVR、first pixel 和 glass-to-glass。原作者、转载、同一段视频去重。核对连续接收时长中有画面的部分，链路局部改善不能直接换算成全链路数值。
- **外部对照**　[高速相机测法](https://oscarliang.com/fpv-system-latency/) · [DJI O4 规格](https://www.dji.com/o4-air-unit/specs)。搜索机型与版本加「连续实飞、卡死、花屏、掉帧、重锁、端到端、延迟抖动」或 flight test、freeze、dropout、relock、glass-to-glass、P95。重点找普通飞手复测和反例。
- 同一台天空端同场对照，区分镜头到屏幕、软件处理耗时和录像回放。记录测试方法、样本数、典型值和最差表现。参考 [fpvOS 延迟测量](https://github.com/gehee/fpvOS/blob/main/docs/LATENCY.md)、[N3 与 VR04 同步拍摄](https://www.reddit.com/r/fpv/comments/1ys3k06/dji_goggles_n3_analog_with_openn3display_v063_mod/)。
- 追踪黑屏、重启、失锁、过热、链路干扰、遥控失联、切回原厂、回滚失败、旧版本失效。关注仓库迁移、维护暂停、许可证变化、发布撤回、问题重开。保留失败样本及受影响的具体版号。

## 三、首期核查样例（2026 年 12 月 31 日快照）

| 公开线索 | 当时证据与待核项 |
|---|---|
| [N3 固件适配](https://github.com/tinkerglass-org/tinkerglass/pull/358) · [模拟 0.10.0](https://github.com/tinkerglass-org/tinkerglass-mod-analog/releases/tag/v0.10.0) · [0.11.0](https://github.com/tinkerglass-org/tinkerglass-mod-analog/releases/tag/v0.11.0) | 两个模拟版本分别对应 N3 原厂 01.00.0900 和 01.00.1500。核对其他插件有没有同步适配。 |
| [fpvOS 眼镜端发布页](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/releases) · [过热保护 #19](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/19) · [切换异常 #22](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/22) | 上游 v0.1.0 只发了 G3 包。N3 的保护代码已合入，仍缺真机触发证据。跟进 N3 包、模式切换与明确天空端的实飞。对照[旧移植版 Ascent Lite+ 试飞异常](https://github.com/apoorv1in/tinkerglass-mod-fpvos/pull/2#issuecomment-8183820832)，核查后续版本是否复现。 |
| [fpvDROID #220](https://github.com/Auburn/fpvDROID/pull/220) | 作者报告手机接网卡与 fpvOS 天空端配对出图，改动尚未合并。未写明实测板型，不能据此给 P1 AIO 或 Ascent AIO 标为通过。 |
| [OpenOFDM v0.2.4](https://github.com/OpenOFDM/openofdm/releases/tag/v0.2.4) · [open-avatar 实测](https://github.com/Rockthecasbahh/open-avatar/blob/887fce920cc814c0c82a885f0fa6f8390bf06368/README.md) | 前者发布 N3 实验包并提到弱信号恢复。后者报告 G3 在近距离测试中收到了两台 Moonlight 天空端的画面。分别追独立实飞与其他机型。 |
| [Goggles 2 移植](https://github.com/tinkerglass-org/tinkerglass/pull/382) · [Integra 讨论](https://github.com/tinkerglass-org/tinkerglass/issues/248) | G2 提案尚未实现有效同步，等待真实出图。Integra 按独立机型核查。 |

## 四、信息源与发现方式

1. **一手变更**　逐仓看 Releases 与附件、预发布、主分支、PR、Issue 和评论、版本文档、测试日志、关联分支。交叉检查 [TinkerGlass 组织](https://github.com/tinkerglass-org)、[插件主题](https://github.com/topics/tinkerglass-mod)、[OpenOFDM 组织](https://github.com/OpenOFDM)、[OpenIPC](https://github.com/OpenIPC) 和 [Codeberg 镜像](https://codeberg.org/tinkerglass)。更名或合并到上游后沿新仓追踪。
2. **开发者与社区**　[Reddit HackG3](https://www.reddit.com/r/hackg3/) · [FPV](https://www.reddit.com/r/fpv/) · [TinyWhoop](https://www.reddit.com/r/TinyWhoop/) · [HDZero](https://www.reddit.com/r/HDZero/) · [IntoFPV](https://intofpv.com/) · [FPV-Community](https://fpv-community.de/)。Discord 入口包括 [TinkerGlass](https://discord.gg/VDQUHDF6An)、[fpvOS](https://discord.gg/CXhNKYFF2v)、[OpenOFDM](https://discord.gg/6zQ3ApQqKN)。仅在有权限时查阅，公开分享优先回链到公开证据。
3. **独立实测与中文线索**　[Oscar Liang](https://oscarliang.com/dji-goggles-mods/) · [Mads Tech Wiki](https://fpvwiki.co.uk/dji-goggles-3-hacks-mods) · [YouTube](https://www.youtube.com/) · [哔哩哔哩](https://www.bilibili.com/) · [大疆社区](https://bbs.dji.com/)。优先同场、能看到版本、原始录像和测试条件的材料。转发同一录像只算一份证据。
4. **发现新项目**　用机型或芯片名搭配「图传、网卡、接收、弱信号、丢图恢复、实飞、开源眼镜」及 analog、VRX、SDR、latency、dropout、flight test、port、fork 轮换检索。留意新作者、硬件板型、替代实现、停更和接手公告。

## 五、兼容表的记录口径

每次先列影响最大的变化和退步，再列兼容表有变化的行。图传和遥控各写一行。图传按实际接收设备区分眼镜直收、独立接收器和网卡接收，另注明经电脑或手机转显的情况。原厂、开源、源码可见但授权待核、闭源对照分别标注。

| 地面端及版本 | 功能 | 接收方式 | 天空端及固件 | 发布状态 | 实测阶段 | 限制与证据 |
|---|---|---|---|---|---|---|
| 手机 + 网卡，芯片待核 | 图传 | 网卡接收 | fpvOS，板型未注明 | PR 未合并 | 作者报告配对出图 | [#220](https://github.com/Auburn/fpvDROID/pull/220)，未证实特定 AIO |

- **发布状态**　提案、开发分支、已合并、可下载测试包、正式发布、撤回或停更。
- **验证程度**　证据不足、理论支持、地面测试、个人实飞、多方实飞或长期实飞。单人多次按个人实飞记录。对照[矩阵规则](../../../tools/README.md)对每个版本核实成功范围、类型与问题，分开公开包、分支与本地构建。按同一方案跨版本保留有据可查的历史最高阶段，优先核实上游对具体搭配的稳定性声明。
- **实飞表现**　逐次列飞手、范围、条件、现象及原文。只有汇总时写明范围。未见异常须有明确证据；没提故障不等于无异常。保留同版所有反例。
- **建议频率**　每日查关键项目和故障，每周扩展新仓与跨平台实测。无实质变化不重复推送。来源不可访问时标为未核对。
