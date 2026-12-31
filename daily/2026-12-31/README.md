# DJI 眼镜与开放 FPV 日报 · 详报

第 001 期 · 2026 年 12 月 31 日 · 北京时间 00:00 至 23:53（全面扫描至 23:50，随后补核两条评论）

[群聊速览](brief.txt) · [今日事件与原始出处](sources.md) · [历期日报](../README.md) · [阶段总结](../../summary.md)

> **19:16 更新**　[fpvOS 0.2.0 Beta 1](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/releases/tag/v0.2.0-beta.1) 已提供 N3 0900 和 G3 1600 两个包。14:35 初版提到的“上游尚未发 N3 包”已过时。当时下载包仍待实机复测，N3 的 P1 测试也未注明板型。

> **19:37 补充**　这次仅跟进 N3 连接 Mac 和 Draco 重装 fpvOS 两条反馈。

> **23:53 更新**　[N3 配 P1 AIO 已有实飞记录](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31#issuecomment-8258769499)。cyrilluce 使用本地构建补飞，重连时仍出现延迟尖峰。还缺独立复测，Beta 1 下载包也需单独验证。

## 01　眼镜与插件

### N3 与 G3 插件速查

**怎么选**　需要连接电脑玩模拟器或向电脑投屏，1500 已有对应插件。需要直收 HDZero 或 fpvOS，已核到的 N3 包均对应 0900。两版都能收模拟图传。

凌晨 02:46，[TinkerGlass 合入 N3 新固件适配](https://github.com/tinkerglass-org/tinkerglass/pull/358)。截至截稿，新固件仍需[开发站](https://dev.tinkerglass.org/app/)。下表对照[插件目录](https://api.tinkerglass.org/repos)和上游发布页。“未列”表示未找到匹配包。fpvOS 的预发布包在 GitHub 单列，目录仍只列 G3 0.1.0。

| 插件 / 功能 | N3 · 01.00.0900 | N3 · 01.00.1500 | G3 · 01.00.1600 |
|---|---|---|---|
| [Analog FPV](https://github.com/tinkerglass-org/tinkerglass-mod-analog/releases) · 模拟 | 0.10.0 | 0.11.0 | 0.11.0 |
| [PC Display](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/releases/tag/v0.9.0) · 电脑 → 眼镜 | 未列 | 0.9.0 | 0.9.0 |
| [Screencast](https://github.com/tinkerglass-org/tinkerglass-mod-screencast/releases/tag/v0.8.0) · 眼镜 → 电脑 | 未列 | 0.8.0 | 0.8.0 |
| [OpenOFDM](https://github.com/OpenOFDM/openofdm/releases/tag/v0.2.4) · HDZero | 0.2.4 | 未列 | 0.2.4 |
| [Whoop Gates](https://github.com/Quintin-Online/tinkerglass-mod-whoopgates/pull/8) · 虚拟竞速门 | 1.0.0 | 未列 | 1.0.0 |
| [fpvOS](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/releases/tag/v0.2.0-beta.1) · 数字接收 | 0.2.0 Beta 1 | 未列 | 0.2.0 Beta 1 |
| [open-avatar](https://github.com/Rockthecasbahh/open-avatar/releases/tag/v0.9.1) · Walksnail | 未列 | 未列 | 0.9.1 |
| [RC Bridge](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/releases/tag/v0.3.3) · 遥控桥接 | 未列 | 未列 | 0.3.3 |

**模拟飞手**　[0.10.0](https://github.com/tinkerglass-org/tinkerglass-mod-analog/releases/tag/v0.10.0) 改进弱信号恢复，修复部分 PAL 相机锁定慢和 N3 录像慢放。[0.11.0](https://github.com/tinkerglass-org/tinkerglass-mod-analog/releases/tag/v0.11.0) 调整了 1500 的屏幕刷新时序。开发者用 NTSC 相机在真机上测试了画面接收、录像和切回 O4，[这轮没测 PAL 或实飞](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/93)。

**模拟器与观赛**　开发者在 N3 上用 [PC Display](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/17) 接收电脑测试视频，另用 [Screencast](https://github.com/tinkerglass-org/tinkerglass-mod-screencast/pull/13) 向电脑输出 1080p60。今天发布的 Whoop Gates 1.0.0 则把模拟和数字镜头的校准分开保存，旧校准需要重做。

**19:18 · Mac 无法识别 N3。** [一位 N3 用户报告](https://github.com/tinkerglass-org/tinkerglass/issues/394)，固件 01.00.1500 下用 USB-C 连接 MacBook Air M1（macOS 27.3.1），开启眼镜「设置 → 关于 → OTG 有线连接」的电脑模式后，Mac 恢复识别。[用户在 19:22 补充了系统版本，G3 未测](https://github.com/tinkerglass-org/tinkerglass/issues/394#issuecomment-8252576371)。

**20:25–22:31 · 插件送审。** [DVR Audio 0.5.3](https://github.com/tinkerglass-org/tinkerglass-mods/issues/77)、[Thermal Camera 0.4.6](https://github.com/tinkerglass-org/tinkerglass-mods/issues/78) 和 [Wallpaper Commander 0.2.1](https://github.com/tinkerglass-org/tinkerglass-mods/issues/79) 先后提交审核。最后一项面向 N3 1500，标为 Alpha。

**21:13 · N3 相册卡死。** [一位用户报告](https://github.com/tinkerglass-org/tinkerglass/issues/395)，N3 1500 在 TinkerGlass 主线 `225afd69` 热更新约十分钟后，打开相册无法播放或退出。重启眼镜后同一文件恢复播放。仅出现一次，未定位到具体插件。

**遥控桥接 · 既有支持**　[RC Bridge 作者](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/blob/v0.3.3/README.md)在 G3 上验证过 Avata 2、O4 标准版和 Pro，O3 与 Neo 仍待测。未见 N3 发布包。

### 两款名字相近的老眼镜，进展差在哪？

- **FPV Goggles V2 已有画面。** [Tinker V2](https://github.com/neonlightzz/tinkerv2/blob/ce412f2165f22112d221c5f83512b9082b19fc9b/README.md) 首次公开，依托 WTFOS，在一副 01.00.0607 眼镜上用内置射频接收模拟图传。项目报告 PAL 约 20–23 帧/秒，NTSC 约 26–28 帧/秒。仍是早期单机测试。
- **Goggles 2 的移植仍在测试。** 12:42 提交的 [TinkerGlass #382](https://github.com/tinkerglass-org/tinkerglass/pull/382) 初版报告近距离同步率为 0%。下午又更新了设备启动和错误提示，尚未核到持续接收画面的新测试。此结论只针对该提案。

**15:45 补充核对 · 既有方案**　[HaloOS 项目组](https://halo.racecopter.io/analog.html)在 Goggles 2 上有 NTSC 模拟实飞记录，在 Integra 测试版上已收到 NTSC 和 PAL 画面。Goggles 3 的付费插件 Visor Analog VRX 已有[独立实飞评测](https://oscarliang.com/dji-goggles-3-visor-analog-review/)，[Visor 支持清单](https://visor.technology/#wiki/getting-started/installing-visor)列出原厂 01.00.1600。[查看分机型对照](https://cyrilluce.github.io/dji-fpv-daily/matrix/?software=HaloOS&software=Visor&view=grid)。

**G3 模拟实飞补录**　[12 月 28 日，一名飞手报告](https://intofpv.com/t-dji-goggles-3-on-analog?pid=248321#pid248321)使用 Visor Analog VRX 0.3.130 的 Fusion 模式在室内和室外实飞，部分位置仍有多径干扰。未披露 Core、原厂固件、架次与时长。[两款插件此前的同场对照](https://www.fpvknowitall.com/visor-vs-tinkerglass-dji-goggles-3/)比较的是 TinkerGlass Analog 0.6.0 和 Visor Analog VRX 0.3.127，首像素均值相差 0.98 ms。未查到 0.11.0 与 0.3.130 的同场重测。

**18:02–18:03 · 插件管理界面提案**　TinkerGlass 提交了[选择版本](https://github.com/tinkerglass-org/tinkerglass/pull/388)、[提示依赖与冲突](https://github.com/tinkerglass-org/tinkerglass/pull/389)和[跳过出错插件后重试](https://github.com/tinkerglass-org/tinkerglass/pull/392)等草案，截稿时尚未合入。

---

## 02　数字图传与地面站

### fpvOS 首次同时发布 N3 和 G3 测试包

16:47 发布的 [0.2.0 Beta 1](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/releases/tag/v0.2.0-beta.1) 要求 TinkerGlass 高于 0.4.0。截稿时[正式站](https://tinkerglass.org/app/)仍为 0.4.0，[开发站](https://dev.tinkerglass.org/app/)显示 0.5.0-dev-225afd69。N3 包对应 01.00.0900，G3 包对应 01.00.1600。

**旧版温控提醒**　[作者在 17:59 说明](https://github.com/tinkerglass-org/tinkerglass-mods/issues/66#issuecomment-8250767298)，旧版 0.1.0 的温度读数不刷新，导致过热停发功能失效。作者称 0.2.0 Beta 已修复。下面分开列出温度误报、保护动作和实际飞行的证据。

**为什么下了 0.2.0 还看到 0.1.0？** 16:47 的 Beta 1 来自 `9180540`，[包对应的版本字段](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/blob/9180540a44be2fa0d74e73fea59119367f01e00b/mod.json)仍是 0.1.0。17:29 才[在主分支改成 0.2.0](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/29)。核对时请看下载文件名和发布标签。

### N3 配 P1 实飞时，录像流畅为何眼镜仍卡顿？

22:25，cyrilluce 就同组两段实飞提交三帖。设备为 N3 0900、TinkerGlass `0.5.0-dev-138cd30`、fpvOS 插件 [`dfc9c6e431`](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/compare/9180540a44...dfc9c6e431)，比 Beta 1 多 7 个提交，使用 1080p60、CH15。日志里的 BETAFPV P1 Air 是天空端上报的名称，单凭它无法区分独立板与 AIO。

- **画面与重连。** [日志](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31)显示，5 MHz 重连恢复期间延迟下界峰值为 930.7 毫秒。显示端跳过 1,715 帧，占收到的 25,730 帧约 6.7%。SD 录像在解码显示队列之前取流，回放更顺也可能看不到眼镜端的跳帧。
- **低码率。** [20 MHz 链路](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/30)连续 80 秒处于低码率，中位 603 kbps，28,230 块中没有坏块。
- **功率设置。** [选择固定 200 mW](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/32) 时，日志曾记录请求值 151，表示自动上限 150 mW。未实测射频输出功率。

**23:53 · 同一作者补飞。** [明确使用 N3 + P1 AIO](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31#issuecomment-8258769499)，1080p60，眼镜本地构建 `c382a9a9`，天空端 `6954d4e3`。在 `low_power=0`、`strips=4` 时，链路从 20 MHz 回落到 5 MHz 再恢复，日志延迟下界仍达到 936.6 毫秒，原因未定。两次峰值都只反映恢复阶段的机内计时，不能代表常态或光学端到端延迟。[补飞没有重现 80 秒低码率](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/30#issuecomment-8258768504)，但此前反复探测速率失败的条件也没有重现，天空端固件又有变化，尚不能判定修复。

### 哪些已经测过

- **N3 + P1 的链路。** [12 月 31 日真机测试](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/25)使用一副 N3，测试者在距眼镜 2–3 米处移动 P1，59 秒切换天线 7 次，未漏应答。另一轮双天线高功率测试同样持续 59 秒，最高 78 °C，3,582 帧中有 3 次解码错误。两轮分开记录。自动选天线与自动功率同时启用仍缺真机复测，P1 未注明板型。
- **N3 过热时会不会停发？** [测试记录](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/blob/9180540a44be2fa0d74e73fea59119367f01e00b/docs/n3.md#L19-L39)显示，人为降低保护阈值后约 15 秒停止发射，再过约 1 秒画面停止。正常阈值没有触发，冷却后恢复画面的时长也未给出。
- **G3 + Air65 II HD P1。** [原报告人在 17:32 回报](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/21#issuecomment-8250202414)，G3 1600 自编译 `eeca131` 后传感器读数恢复正常，fpvOS 画面恢复。只确认该用户这套设备，没给出架次或连续时长。
- **G3 + Caddx Nexus X5。** [16:22 的新故障报告](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/26)使用眼镜插件 `eeca131` 和天空端 fpvOS 2026.12.beta2。信号满格，配对未完成，无视频。该反馈只适用于这套配置，Ascent GT Pro 仍需单独测试。
- **模拟切换。** [17:11 合入的修复](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/28)允许从 Analog 切到 fpvOS，省去先切 O4 的步骤。只在 N3 搭配 Analog 0.9.0 上验证。[维护者说明](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/22#issuecomment-8249659235)会在下一版 Beta 提供。另据 [N3 测试文档](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/blob/dfc9c6e43106c15359064210f0d78ef0e6fe4cbb/docs/n3.md#L41-L49)，N3 已复测解锁自动录像，菜单内 OSD 重复显示的问题也已修复。

**旧实飞记录提醒。** [12 月 29 日 G3 试飞](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/blob/dfc9c6e43106c15359064210f0d78ef0e6fe4cbb/docs/status.md#L185-L186)在 33 秒内出现 6 次画面中断，每次 47–63 ms，都发生在 40 MHz。缺同条件 20 MHz 对照。这是中断时长，不能当作端到端延迟。新包仍默认最高 20 MHz，[发布说明](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/releases/tag/v0.2.0-beta.1)也保留了画面冻结和分条模式曾导致眼镜重启的警告。

### G3 直收 Walksnail，近距离测试 19 分钟未断链

今天 [open-avatar 连发三个版本](https://github.com/Rockthecasbahh/open-avatar/compare/v0.8.1...v0.9.1)。05:11 发布的 0.8.8 改进断链重连，08:06 的 0.9.0 加入眼镜与天空端录像、无线芯片温度监测，09:28 的 0.9.1 允许和 fpvOS 共装。**两种插件共用一套射频，同一时间只能运行一种。**

| G3 + Moonlight | 视频与链路 | 结果与限制 |
|---|---|---|
| 1080p60 · 17 分钟 | 47 Mbps，全帧显示 | 眼镜内部计时约 32 ms，最慢单帧 77 ms |
| 1080p · 干扰环境 19 分钟 | 46 Mbps，换频 8 次 | 期间未断链，天空端温度达到 78 °C |

两次测试的数据均来自[作者的真机测试记录](https://github.com/Rockthecasbahh/open-avatar/blob/887fce920cc814c0c82a885f0fa6f8390bf06368/README.md)。相距数米，尚无外部相机复测或实飞记录。文档记录了两台 Moonlight，[作者今天另提到用过三台](https://www.reddit.com/r/fpv/comments/1yxqbwh/walksnail_avatar_on_dji_g3_one_goggles_to_rule/)，没有列出其他板型。另一个 [g3-walksnail](https://github.com/wdunn001/g3-walksnail/blob/0a3dd5aaa4ef/README.md) 尚未实现实时画面。

### P1 与 Ascent 到哪一步了？

**P1 AIO 目前哪套有实飞记录？** G3 有几次短飞，N3 有作者本人补飞记录，重连仍有异常。表中机载端均运行 fpvOS，不能据此判断原厂天空端的兼容性。

| 地面端 | 天空端 | 证据与边界 |
|---|---|---|
| G3 · TinkerGlass 插件 | P1 AIO | [作者完成几次短飞](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/blob/3a71f4c5/README.md)，长航时和距离待测 |
| N3 · 0900 开发版实测 | P1，具体板型未注明 | [已有实时画面](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/blob/eeca131c41504d483177d66078afa282aa2ef7df/docs/n3.md)，这份早期记录未注明板型 |
| N3 · 本地构建 `c382a9a9` | P1 AIO · `6954d4e3` | [本人实飞](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31#issuecomment-8258769499)，出现延迟尖峰，待独立复测 |
| N3 · 旧移植版 0.1.02-beta | Ascent Lite+ | [两次试飞异常](https://github.com/apoorv1in/tinkerglass-mod-fpvos/pull/2#issuecomment-8183820832)，20 MHz 丢图，40 MHz 严重花屏 |
| P1 Nano VRX · 测试版 | P1 Air | [今日合入修复](https://github.com/gehee/fpvOS/pull/77)，切到 720p60 后，1080p 屏幕上的黑色竖条消失 |
| Ascent VRX Pro · 测试版 | Ascent Lite+ | [今日提案](https://github.com/gehee/fpvOS/pull/80) 支持 HDMI 同时输出 USB 视频，已在安卓平板出图，延迟未测 |

### 其他项目进展

- **09:16–09:17 · DJI 眼镜端 fpvOS 插件**　[温度校准](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/23)和 [40 MHz 高速档](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/24)先后合入。[本轮预发布](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/releases/tag/v0.2.0-beta.1)已收录两项修改，高速档仅向均衡和画质模式开放。
- **10:08 · HDZero**　[OpenOFDM #37](https://github.com/OpenOFDM/openofdm/pull/37) 进入开发分支。构建与测试通过，作者明确说还没用实机复测，暂时无法判断丢图或延迟是否改善。
- **14:05 · P1 恢复工具**　[Companion #6](https://github.com/gehee/fpvOS_companion/pull/6) 修复通过部分 USB 集线器识别失败的问题。P1 Air 验证了上传和校验，VRX Nano 越过原报错。未覆盖 P1 AIO。
- **14:40–14:47 · HGLRC Draco。** [fpvOS #78](https://github.com/gehee/fpvOS/pull/78#issuecomment-8246682593)的安装器修改待真机验证，维护者请 [Companion #7](https://github.com/gehee/fpvOS_companion/pull/7#issuecomment-8246818049) 暂缓。不能据此标为六种原厂版本都已验证。
- **19:28 · Draco 台架复测。** [测试者](https://github.com/gehee/fpvOS/pull/78#issuecomment-8252688670)通过 Companion 安装 fpvOS，切回原厂 B04 后再次安装耗时 26 秒，随后成功启动。测试时 PR 尚未合并，这次复测不涉及实飞。
- **19:55 · Draco 双向换槽。** [同一测试者补充](https://github.com/gehee/fpvOS/pull/78#issuecomment-8253264133)，B04 在 A 槽时装到 B 槽、在 B 槽时装到 A 槽，均首次安装即成功启动 fpvOS。仅验证这台设备的台架安装。
- **新增关注对象。** [G3 Fusion](https://github.com/perico85/g3-fusion/blob/7cbab6dae9a2/README.md) 是独立整合项目，其 fpvOS 插件标为 G3、0.1.1，和今天上游的双机型包分开追踪。

---

## 03　网卡接收与实测

### fpvDROID 在一台手机上省下了 2 毫秒

今天 08:49，[fpvDROID #240](https://github.com/Auburn/fpvDROID/pull/240) 提议让用户调整模拟画面每次绘制的行数。Pixel 9a 上，从默认的 32 行改到 8 行，**中位耗时从 4.2 ms 降到 2.2 ms**。计时从网卡采到这组画面的第一行开始，到手机绘制这组画面为止。

| 每次绘制 | 中位耗时 | 第 99 百分位 | 最慢一次 |
|---|---:|---:|---:|
| 8 行 | 2.2 ms | 4.9 ms | 14.6 ms |
| 16 行 | 2.9 ms | 5.9 ms | 12.5 ms |
| 32 行（默认） | 4.2 ms | 7.0 ms | 17.1 ms |
| 64 行 | 7.2 ms | 9.4 ms | 16.1 ms |

测试条件为 Android 17、NTSC、20 MS/s、120 Hz，关闭垂直同步。第 99 百分位表示约 99% 的样本耗时不超过该值。数据只覆盖接收和绘制的一段，不能拿来和镜头到屏幕的总延迟排名。

**8 行不一定适合所有手机。** 作者发现约四分之一的情况下要合并绘制，较慢的手机未必能省下同样的时间。提案尚未合并，默认值保留 32 行。

**补录 12 月 19 日发布的手机实飞评测。** [Oscar Liang](https://oscarliang.com/analog-android-phone-fpvdroid/)使用 TP-Link Archer T3U Plus、USB 3 OTG、一加 7 Pro 和 Android 12 收 5.8 GHz 模拟，有室内飞行体验。端到端延迟在屏幕 90 Hz 时为 **12–20 ms**，60 Hz 时为 **16–28 ms**。应用版本、样本数和分位值未注明。

- **17:06 · 网卡驱动。** [waybeam-sdr #137](https://github.com/snokvist/waybeam-sdr/pull/137)合入 RTL8812BU 的 USB 端口复位识别，新增 Buffalo WI-U3-866DHP 与 ASUS USB-AC58 设备识别。已有网卡的连续 6 次快速复位测试中记录到 2 次丢数。新加的两款与手机都还没做这轮测试。
- **18:31 · 启动耗时。** [devourer #698](https://github.com/OpenIPC/devourer/pull/698) 报告一块 RTL8822B 的启动时间从 1.50 秒降到 1.23 秒。改动于 21:41 合入，数字只描述设备启动。

### 网卡与独立接收器能收到哪些图传？

**手机接网卡能直接收 P1 AIO 吗？** 公开测试只写了 fpvOS 天空端，尚未指明 P1 AIO。下表把已发布功能和开发分支分开列。

| 硬件与软件 | 接收目标 | 截稿状态 |
|---|---|---|
| RTL8812BU + [fpvDROID](https://github.com/Auburn/fpvDROID/releases/tag/v1.4.0) | 模拟、HDZero | 已有发布版。上面的分条测试仅针对模拟 |
| 手机 + 网卡 · [fpvDROID #220](https://github.com/Auburn/fpvDROID/pull/220) | fpvOS 天空端 | 作者报告配对出图，未合并。具体板型未注明，40 MHz 和录像仍缺 |
| MT7921AU + [fpvDROID](https://github.com/Auburn/fpvDROID/issues/227) | 模拟 | [旧分支](https://github.com/Auburn/fpvDROID/pull/204)报告过实机出图，主项目适配仍在跟进 |
| ESP32-C5 + [C5VRX](https://github.com/Twotoz/C5VRX/pull/330) | 独立模拟接收器 | [今日发布测试构建](https://github.com/Twotoz/C5VRX/releases/tag/c5vrx5-pr-330)，涉及 4 MB 闪存布局及自动增益 |

### 三组容易误读的数字

- **G3 收 HDZero 只要 3 ms？** 补录[开发者光电二极管测试](https://www.reddit.com/r/fpv/comments/1yufxo0/openofdm_on_goggles_3_3314_ms_glasstoglass/)，720p60，正文给出首次亮度变化 3.249 ms、半亮 7.69 ms、90% 亮度 12.42 ms。标题数字与正文有差异。低延迟实验代码未完整发布，数字只对应实验版本及各自亮度阈值。不能直接套用到 [0.2.4](https://github.com/OpenOFDM/openofdm/releases/tag/v0.2.4)。

- **N3 比 VR04 慢 32.3 ms？** [此前的同场对照](https://www.reddit.com/r/fpv/comments/1ys3k06/dji_goggles_n3_analog_with_openn3display_v063_mod/)用 240 fps 拍摄两副眼镜，309 对样本，50% 阈值下差值为 32.3 ± 6.1 ms。测试用的是 OpenN3Display 0.6.3，不能套到今天的 TinkerGlass。
- **HDZero 平均快了 0.84 ms？** [今天的模拟结果](https://github.com/OpenOFDM/openofdm/issues/9#issuecomment-8245506448)中，传输块从 32 缩至 8 个符号，平均等待缩短，第 99.9 百分位却从 5.8 升至 8.7 ms。还需要真机对照。

**OpenN3Display 0.7.1**　[修复版](https://github.com/nitinbngowda/OpenN3Display/releases/tag/v0.7.1)仍缺明确版号的自然飞行复测。另一条[弱信号黑屏反馈](https://github.com/nitinbngowda/OpenN3Display/issues/81#issuecomment-8217668701)未写版号，无法确认是否属于新版复发。

### 下期优先核对

1. 核对 Beta 1 下载包在两款眼镜上的实机复测，另请独立飞手复测 N3 配 P1 AIO 的重连尖峰、低码率滞留与显示跳帧。
2. 看下一版是否包含模拟直切、修正的版本号，以及 G3 的复测结果。跟进 Nexus X5 的黑屏报告。
3. 查同条件下 20 与 40 MHz 的画面中断次数、持续时间，再看新版本延迟。补查其他 Walksnail 天空端和网卡新型号。

本期检查了 52 个 GitHub 仓库，补查高活跃项目的评论、插件目录、官网、论坛和 Reddit，全面扫描至北京时间 23:50，23:53 仅补核上述两条实飞评论。本轮 BETAFPV 产品页与支持页、IntoFPV 和 Reddit 数据接口访问受限，YouTube 重定向未完成。未核到 X 上新版本同场延迟测试的原文。未读取私有群组，未自行实测设备。旧资料按原日期单独标注。
