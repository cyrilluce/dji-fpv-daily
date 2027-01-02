# DJI 眼镜与开放 FPV 进展总结

截至北京时间 2027-01-02 13:09，网页快照另标　·　[最新速览](README.md)　·　[全部日报](daily/README.md)　·　[本期证据](daily/2027-01-02/README.md)

## 按用途选择接收方案

| 想做什么 | 哪些组合已有证据 | 还缺什么 |
|---|---|---|
| 用 N3 飞模拟或练模拟器 | [0900 选 0.10.1](https://github.com/tinkerglass-org/tinkerglass-mod-analog/releases/tag/v0.10.1)，[1500 选 0.11.1](https://github.com/tinkerglass-org/tinkerglass-mod-analog/releases/tag/v0.11.1)。PC Display 和 Screencast 对应 1500 | [0900 启动已修](https://github.com/tinkerglass-org/tinkerglass/issues/398#issuecomment-8286893101)，[1500 同机位信号提升](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/108#issuecomment-8288974841)，仍缺弱信号实飞。[PC Display 视频层占用修复](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/9#issuecomment-8292306195)已测，等发包 |
| 用 fpvOS 收模拟 | [P1 HD VRX Nano 与 VR04 HD](https://github.com/gehee/kestrel-gnd/pull/64) 已有 [2027.1.beta1 测试包](https://github.com/gehee/fpvOS/releases/tag/2027.1.beta1)，默认关闭，无录像。早期分支直收 NTSC，分别连续 20 和 5 分钟 | [Nano 无风台架达 77 ℃](https://github.com/gehee/fpvOS/pull/81)，未测 PAL 和实飞，不能外推至标准版和 Pro |
| 用 PandoraOS 收模拟 | [普通版 VR04 HD 已实飞](https://www.reddit.com/r/fpv/comments/1yyaf4m/first_analog_flights_with_pandoraos_on_the/)，[P1 HD VRX Nano 有首飞报告](https://www.reddit.com/r/hackg3/comments/1yy21w0/analog_on_four_digital_fpv_receivers_and_hdzero/)，[标准版 P1](https://www.reddit.com/r/fpv/comments/1yxly5t/two_firsts_in_one_day_as_far_as_we_know_analog/)和 [Ascent Goggles](https://www.reddit.com/r/fpv/comments/1yxr009/analog_video_on_the_caddx_ascent_goggles_without/)有地测 | VR04 HD 测试版约 30 fps，延迟偏高，明暗转换时画质较差，未公开下载。[1 月 1 日 21:49 确认 Pro 未上机](https://www.reddit.com/r/fpv/comments/1yyaf4m/comment/19v06wmu2a79f/)。Nano 首飞表现未说明 |
| 用 Ascent VRX Pro 收 HDZero | [PandoraOS 台架](https://www.reddit.com/r/hackg3/comments/1yy21w0/analog_on_four_digital_fpv_receivers_and_hdzero/)平均 38 fps，最高 43 fps | 未公开下载或实飞。720p100 数字链路的延迟不适用于此项 |
| 用 DJI 眼镜收 HDZero | [OpenOFDM 0.2.4](https://github.com/OpenOFDM/openofdm/releases/tag/v0.2.4) 有 G3 1600 和 N3 0900 实验包 | 未见 N3 1500 对应包。丢图重锁和长时间使用仍需复测 |
| 用 DJI 眼镜收 fpvOS | [0.2.0 Beta 1](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/releases/tag/v0.2.0-beta.1) 已提供 N3 0900 和 G3 1600 包。[G3 + P1 AIO](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/blob/3a71f4c5/README.md) 早期有短飞，[N3 + P1](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/25) 有真机测试，[N3 + P1 AIO](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31#issuecomment-8258769499) 有作者本人实飞记录 | 两个下载包待复测，N3 的本地构建仍有重连延迟尖峰，缺独立复测。[G3 配 Nexus X5](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/26) 有黑屏反馈。[单路发射的功率实飞](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/51)不能证明原配置恢复 |
| 用 G3 收 Walksnail | [open-avatar + Moonlight](https://github.com/Rockthecasbahh/open-avatar/blob/887fce920cc814c0c82a885f0fa6f8390bf06368/README.md) 旧版近距离测试最长 19 分钟。[0.9.4 Alpha](https://github.com/Rockthecasbahh/open-avatar/releases/tag/v0.9.4) 在 20 MHz 台架测了 45 秒 | 路由器旁画面细节下降，未实飞。[N3 草案](https://github.com/Rockthecasbahh/open-avatar/pull/1)只有离线测试 |
| 用 N3 内置接收器收 OpenIPC | [0900 配 0.4.22](https://github.com/xixiha5230/tinkerglass-mod-openipc/blob/9982f1a9f07d1e3d326dab1e16037c170b153846/docs/bench-v0.4.22.zh-CN.md) 断电后重新上电能自动恢复，主动切频后的回放曾停 2.5 秒。两轮长测有驱动丢帧 | [0.4.24](https://github.com/xixiha5230/tinkerglass-mod-openipc/releases/tag/v0.4.24) 缩短内部排队，发布前普通构建能出图并返回 DJI。仅限静止台架，禁止飞行，先备份找飞机录像 |
| 用 Quest 2 收模拟 | [fpvDROID XR](https://github.com/Auburn/fpvDROID/pull/248) 有 NTSC、40 MS/s、120 Hz 实飞记录 | 网卡型号、时长和实际表现未明，未测 Quest 3、3S、PAL 或 HDZero |
| 用网卡替代专用接收器 | [RTL8812BU + fpvDROID](https://github.com/Auburn/fpvDROID) 有模拟与 HDZero 发布版 | [网卡直收 fpvOS](https://github.com/Auburn/fpvDROID/pull/220) 已关闭未合入，[仍在个人分支开发](https://github.com/Auburn/fpvDROID/pull/220#issuecomment-8296253223)。早期配对出图未证实具体 AIO |
| 复用老眼镜 | [FPV Goggles V2](https://github.com/neonlightzz/tinkerv2) 单机已收模拟。另一款眼镜 Goggles 2 有 [HaloOS 实飞记录](https://halo.racecopter.io/analog.html) | Goggles 2 的 [TinkerGlass 移植 #382](https://github.com/tinkerglass-org/tinkerglass/pull/382) 初版同步率为 0%，后续修订待复测。另有[电脑辅助方案](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/109)连续接收 NTSC 20 分钟，未实飞 |
| 用 G2 收 Ascent HD | [旧研究系统](https://github.com/abdukir/g2-ascent-research/blob/0cc965bf96ec0c05bd8f22f5ae58a91c5dfc3456/README.md)可用内置接收器出图 | 双向测试花屏、中断、自配对失败。公开源码不完整，禁止飞行 |
| 用内置 Wi-Fi 接收 | [三星 M21](https://github.com/bananafan2015/m21/blob/7f20a2476ba76f13132903bbd39068d0aaa15fab/README.md) 直收 NTSC 和 HDZero，[改装初代 Switch](https://github.com/r-u-t-r-A/nintenDONT-fly-with-this/blob/e21974c182f11780bb81705eea5c25066fdeb019/README.md) 直收 NTSC | 都是单机室内地测。M21 限指定系统及内核，Switch 只测数分钟 |
| 第三方遥控器控制 DJI | [RC Bridge 0.3.3](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/blob/v0.3.3/README.md) 作者报告 G3 配 Avata 2、O4 标准版和 Pro | [N3 0900](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/pull/2) 早期验证同版本原厂无线固件回写后，体感遥控器能操作 Neo 1。[另一实验版](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/blob/25835d22f1f10c9a179f9555431cb75ec21f22e9/n3/CUSTOM.md)用 TX15 控制 Neo 1，解锁前断联 4.77 秒，防休眠与失控保护待测。[G3 USB 静置超过六分钟未断开](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/pull/3#issuecomment-8299314716)，仅验证保活。[0.4.0 发布包](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/releases/tag/v0.4.0)仅列 G3 1600 |

**N3 0900 开发版。** [Analog 0.10.0 清装后仍无法启动](https://github.com/tinkerglass-org/tinkerglass/issues/398)，同机使用旧版 [e409c304 可启动](https://github.com/tinkerglass-org/tinkerglass/issues/398#issuecomment-8265758472)。[另一台 N3](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/107) 配 e3f042a0 也遇到启动失败，移入为 1500 调整路径的改动后暂时能启动。[0.10.1 的修复](https://github.com/tinkerglass-org/tinkerglass/issues/398#issuecomment-8286893101)已在同机出图并切回数字模式，独立复测待补。另有 [fpvOS 点击无响应](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/38)，本地修改仅验证了部分启动路径。两种插件的故障是否同因尚未确定。fpvOS 的启动路径和[双固件适配](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/37)已合入，0900 原环境仍待复测。

**N3 1500 的模拟接收。** [0.11.0 低功率破图](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/108)的记录保留。四路放大器恢复后，[测试版](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/108#issuecomment-8287286778)与[发布包](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/108#issuecomment-8288974841)分别做了地面对照，不能把信号读数换算成实飞距离。

**原生 fpvOS 接收端。** [首轮预发布](https://github.com/gehee/fpvOS/releases/tag/2026.12.beta2)加入 Nexus X5 和 GT Pro 4W，第二轮增加 [Draco A2 Pro Air](https://github.com/gehee/fpvOS/releases/tag/2027.1.beta1)。P1 Air 与 AIO 各有固件。自动带宽[修复待测](https://github.com/gehee/fpvOS/issues/45#issuecomment-8297876332)，不代表 N3 配 AIO 的重连尖峰已经消失。普通 VR04 HD 配 Meteor75 Pro P1 的[解锁断图](https://github.com/gehee/fpvOS/issues/85#issuecomment-8294141316)等两端同步升级后复测，未确认板型。

**N3 1500 配 fpvOS。** [开发版地面测试](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/46)在 40 MHz、11.7 Mbps 下接收 2,875 帧，切回 O4 成功。天空端未注明，不能归入 P1 AIO。Beta 1 不含这次适配，录卡待测。另有 [N3 1500 配 Ascent Lite+ 的本地版本实飞](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/54)，20 MHz 比较了前后半段丢失率，[40 MHz 补飞](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/54#issuecomment-8280044763)约 69 秒。画面表现未说明，不能归给公开包。

**N3 模拟延迟。** [慢动作对照](https://www.reddit.com/r/fpv/comments/1yy6bry/comment/19uz3f5eywajk/)报告 EV800D 为 11.2 ms、N3 为 27.6 ms，N3 在约 23–38 ms 间波动。插件、样本和测量端点不明，不用于版本排名。

**N3 模拟图传的历史实飞。** [0900 早期构建](https://github.com/tinkerglass-org/tinkerglass-mod-analog/blob/v0.8.1/README.md)有 10 MHz 连续接收 23 分钟和 20 MHz 数分钟的实飞记录。12 月 20 日其他飞手的反馈由项目转述。[白天和夜间的两段录像分析](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/40)与 [12 月 23 日双镜同场三次短飞](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/49)分开看，后者与[测试文档](https://github.com/tinkerglass-org/tinkerglass-mod-analog/blob/v0.10.0/FOLLOW.md#in-flight)为同组。N3 的历史阶段为初步可用，不能据此判断 0.10.1 或 0.11.1 下载包的实飞表现。

**N3 配 P1 AIO。** [早期实飞原帖](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31)已补列板型 ID `betafpv,p1-aio`，据此将矩阵中的 `dfc9c6e431` 从未分型更正为 P1 AIO。[接收日志中的 P1 Air](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/32) 本身不能区分板型。 [同一飞手补测](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31#issuecomment-8258769499)使用本地构建 `c382a9a9`、天空端 `6954d4e3`，1080p60，重连期间机内延迟下界达到 936.6 毫秒，不能当作常态端到端延迟。[低码率滞留未重现](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/30#issuecomment-8258768504)，触发条件与固件有变，尚不能确认修复。[已合入的低延迟模式调整](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/45)只针对 20 MHz 下的低码率滞留，5 MHz 重连延迟仍待单独复测。

1 月 1 日，[接收端重连清队列](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/36)和[固定功率修正](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/34)已合入，均晚于 Beta 1。[天空端积压、固定 60 Hz 面板跳帧](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31#issuecomment-8263354760)仍需处理，尚缺修改后的同条件实飞。

**其他 fpvOS 实测。** [G3 配 Lite+](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/58)在 40 MHz、MCS 10 下连续接收最长 44 秒，限短时地测。[P1 Air 配 P1 VRX](https://github.com/gehee/fpvOS/pull/79)分散刷新两飞中一次遇极弱信号冻结，板型未细分，不计作 P1 AIO。

**fpvOS 版本与温控。** 12 月 31 日 16:47 上游首次发布 N3 包，取代第 001 期初版“等待上游打包”的判断。[作者说明](https://github.com/tinkerglass-org/tinkerglass-mods/issues/66#issuecomment-8250767298)旧版 0.1.0 的温度读数不刷新，过热停发失效。作者称 Beta 已修复，但 [Beta 1 页面也显示 0.1.0](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/releases/tag/v0.2.0-beta.1)，需核对包名。另有 [G3 自编译版恢复出图](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/21#issuecomment-8250202414)与 [N3 人为降低保护阈值后停发](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/blob/9180540a44be2fa0d74e73fea59119367f01e00b/docs/n3.md#L19-L39)的记录。尚缺长航时、真实过热及冷却恢复测试。

## 哪些方案飞过，延迟测到了哪一步？

[看实飞记录](https://cyrilluce.github.io/dji-fpv-daily/matrix/?status=实飞记录) · [看已知异常和修复](https://cyrilluce.github.io/dji-fpv-daily/matrix/?stability=已知异常&stability=修复待复测) · [只看端到端延迟](https://cyrilluce.github.io/dji-fpv-daily/matrix/?timing=端到端)

矩阵按方案保留有证据支持的历史最高阶段，并单列各版本和每次实飞的表现。G3 1600 配 TinkerGlass 模拟图传按项目声明列为稳定可用，适用范围限该组合。

| 组合 | 稳定性证据 | 延迟怎么看 |
|---|---|---|
| G3 / N3 · TinkerGlass 模拟 | [项目将 G3 1600 列为稳定](https://github.com/tinkerglass-org/tinkerglass-mod-analog/blob/v0.11.0/README.md)，[PR #93 适配分支](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/93)仅用 NTSC 相机做了地面测试，不能替 0.11.0 下载包背书。N3 0900 的 23 分钟实飞不能代表 1500 | [早期 G3 构建](https://github.com/tinkerglass-org/tinkerglass-mod-analog/blob/v0.8.1/README.md)用 240 fps 测得约 27 ms，缺新构建同场复测 |
| N3 · OpenN3Display | [0.7.0 有飞行中冻结反馈](https://github.com/nitinbngowda/OpenN3Display/issues/81)。[0.7.1](https://github.com/nitinbngowda/OpenN3Display/releases/tag/v0.7.1)通过真机压力测试，仍缺自然飞行负载复测 | [4849ca3 测试构建](https://github.com/nitinbngowda/OpenN3Display/blob/v0.7.0/docs/ANALOG_LCD_TIMING.md#glass-to-glass)测 42 次闪光，端到端平均 29.6 ms，最慢 44.1 ms。0.7.1 人为中断后约 2 秒恢复，两个指标分开看 |
| G3 · Visor 模拟 | [早期测试版有独立试飞](https://oscarliang.com/dji-goggles-3-visor-analog-review/)，开 Visor 录像会影响实时画面 | [光源到屏幕](https://oscarliang.com/fpv-system-latency/)平均约 20 ms。弱信号下有波动体感，未给最差值 |
| G3 · open-avatar + Moonlight | [项目的真机测试记录](https://github.com/Rockthecasbahh/open-avatar/blob/887fce920cc814c0c82a885f0fa6f8390bf06368/README.md)最长 19 分钟未断链，未实飞 | 另一次 17 分钟测试中，1080p60 机内计时约 32 ms，最慢 77 ms，待外部拍摄核实 |
| Ascent VRX Pro + Lite+ · fpvOS 2026.10.beta4 | [用光电二极管测量端到端延迟](https://github.com/gehee/fpvOS/blob/2026.12.beta1/docs/LATENCY.md)，每档约 100 次 | 默认 864p120 端到端中位 29.8 ms。分屏模式的 24.6 ms 只看上半屏，下半屏再晚 8–10 ms |
| 网卡 + fpvDROID · Pixel 9a | [#240](https://github.com/Auburn/fpvDROID/pull/240) 短测没有断图，提案尚未合入。另有[部分手机 USB 冻结提醒](https://github.com/Auburn/fpvDROID/blob/v1.4.0/README.md) | 8 行分条从采样到绘制中位 2.2 ms、最差 14.6 ms。另一个[本地构建](https://github.com/Auburn/fpvDROID/pull/249)用摄像头拍屏，NTSC、关闭垂直同步，约 60% 亮度下 8 行三轮中位数为 18.5–19.0 ms，默认 32 行为 20.5–21.3 ms。部分读数异常偏低，不比较最小值。[全亮度排除误检后](https://github.com/Auburn/fpvDROID/pull/240#issuecomment-8276634092)为 12.3 和 13.5 ms，曝光条件不同，不跨轮比较提速 |

**电脑收模拟。** [fpvDROID 配 TP-Link AC1300](https://www.reddit.com/r/fpv/comments/1yyhqij/fpv_droid_on_computer_kept_a_steady_analog_feed/)在地下室能辨认室外画面，偶有破图和冻结。另有[电脑配 T3U Plus 的实飞报告](https://www.reddit.com/r/fpv/comments/1yxgxvo/fpv_droid_is_really_good/)，不能把两组记录当作同一套配置。

**手机收模拟的端到端实测。** [Oscar Liang 12 月 19 日评测](https://oscarliang.com/analog-android-phone-fpvdroid/)用 Archer T3U Plus 配一加 7 Pro 实飞。90 Hz 显示时为 12–20 ms，60 Hz 为 16–28 ms，未注明应用版号。不能将结果直接套用到 Pixel 9a 或 fpvDROID 1.4.0。

**网卡稳定性要看手机和 USB 连接。** [同一飞手用同一网卡对比](https://github.com/Auburn/fpvDROID/issues/225)，Galaxy S9+ 直连 OTG 在 40 MS/s 下 60 秒内每秒都有丢数，[换 S23 Ultra](https://github.com/Auburn/fpvDROID/issues/225#issuecomment-8192688913)则反馈很少丢数。报告只验证 USB 传输，未标明天空端，暂不据此评价某种图传的实飞表现。

[DJI O4 规格](https://www.dji.com/o4-air-unit/specs)给出开阔无干扰环境中的最低图传延迟，矩阵单列为「官方标称」。选设备时先看故障和恢复，再对照同一测法下的典型延迟与尖峰。

## G3 用 TinkerGlass 飞模拟，和 Visor 有多近？

**已有多方实飞。** [看 G3 模拟方案与版本](https://cyrilluce.github.io/dji-fpv-daily/matrix/?hardware=DJI+Goggles+3&air=5.8G+模拟)。各次实飞涉及不同版本。[PR #93](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/93) 的地面测试和 0.11.0 下载包已分列。

- **飞手录像**　[0.3.2 与 Steadyview 3.3 同场](https://www.reddit.com/r/fpv/comments/1yj763o/tinkerglass_analog_032_on_goggles_3_vs_steadyview/)、[夜飞 DVR](https://www.reddit.com/r/TinyWhoop/comments/1yl0zov/night_whoopin_tinkerglass_analog_mod_on_dji/)、[花式动作](https://www.reddit.com/r/TinyWhoop/comments/1yk7ds9/flying_analog_on_dji_goggles_3_is_so_good/)和[曝光反馈](https://www.reddit.com/r/fpv/comments/1ytpjpl/first_analog_flight/)提供了不同场景的证据。后三帖未能对应到确切发布包。录像不能量出目镜延迟。
- **项目实飞**　[四包电联调](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/27)未见射频重启。[另两次试飞](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/30)的接收进程持续 2 小时 53 分钟，有图像的只有前 32 分钟。[弱信号模式对照](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/49)有三次短飞，G3 在前两次启用新模式，清晰场比例一降一升。
- **同一测法下相差 0.98 ms**　[Bardwell 对照](https://www.fpvknowitall.com/visor-vs-tinkerglass-dji-goggles-3/)中，TinkerGlass 模拟 0.6.0 与 Visor 插件 0.3.127 的首像素均值为 12.67 和 11.69 ms。这个结论限于当次测试。
- **后续优化**　[0.7.0](https://github.com/tinkerglass-org/tinkerglass-mod-analog/releases/tag/v0.7.0)合入的 [#30](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/30) 把眼镜内部天线到面板的耗时从约 3.3 ms 降至 1.35 ms。不能据此换算整条链路的延迟。[0.10.0](https://github.com/tinkerglass-org/tinkerglass-mod-analog/releases/tag/v0.10.0)改进弱信号恢复，[0.11.0](https://github.com/tinkerglass-org/tinkerglass-mod-analog/releases/tag/v0.11.0)明确 G3 无新增改动。未核到作者在 X 发布的 0.11.0 与 Visor 0.3.130 同场重测，最新版是否持平仍待验证。

## HaloOS 和 Visor 能用在哪些眼镜上？

[按机型对比两套方案](https://cyrilluce.github.io/dji-fpv-daily/matrix/?software=HaloOS&software=Visor&view=grid)。12 月 31 日补录既有测试，以下结果与 TinkerGlass 的移植进度分开核对。

| 眼镜与方案 | 5.8 GHz 模拟直收 | 证据范围 |
|---|---|---|
| Goggles 2 · HaloOS | [项目组有 NTSC 实飞记录](https://halo.racecopter.io/analog.html) | R5、R8、F2 频道。实飞构建号未注明，[安装器](https://halo.racecopter.io/installer.html)1 月 2 日 15:07 显示 0.9.206，不能视为受测版 |
| Goggles Integra · HaloOS | [测试版真机收到 NTSC 和 PAL](https://halo.racecopter.io/analog.html) | 项目组确认出图与扫频，未确认实飞。需单独核对测试资格 |
| Goggles 3 · Visor | [Analog VRX 有独立实飞评测](https://oscarliang.com/dji-goggles-3-visor-analog-review/) | [官方清单](https://visor.technology/#wiki/getting-started/installing-visor)列原厂 01.00.1600。[插件单独付费](https://visor.technology/#market)，早期评测有录像卡顿 |
| Goggles N3 · Visor | [12 月 29 日对照表列为开发中](https://oscarliang.com/dji-goggles-mods/) | 官网未列该机型，未核到公开包或实飞记录 |

[HaloOS Core](https://github.com/shambler123/HaloOS-Core/blob/19090aade4eb398b41044f349bf59669f7816fce/README.md) 已公开 G2 v01.15、Integra v01.11 对应的核心源码，不含模拟射频镜像与配套客户端。安装器仍有访问码栏，未接设备核实资格。

**其他接收路径**　HaloOS 的 [Neo 实时画面](https://halo.racecopter.io/dji-neo.html)依赖 G2 的蓝牙和 Wi-Fi，Integra 不具备这条路径。[Walksnail 与 HDZero 的演示](https://halo.racecopter.io/hdmi-in.html)使用外部 HDMI 视频源和采集卡，不能据此判定眼镜可直接接收这两种无线图传。

### Visor 三个版本号怎么读？

[Visor 支持清单](https://visor.technology/#wiki/getting-started/installing-visor)里的 **01.00.1600** 是 G3 的 DJI 原厂固件。[Visor Core 和插件各自更新](https://visor.technology/#wiki/using-visor/updates)。12 月 28 日，[IntoFPV 转述 Analog VRX 0.3.130 转为稳定版](https://intofpv.com/t-dji-goggles-3-on-analog?pid=248320#pid248320)。此前[预览版说明](https://intofpv.com/t-dji-goggles-3-on-analog?pid=248227#pid248227)要求 Core 0.3.266 或以上。未从公开官网核到当前稳定版 Core 号，不能把预览版最低要求当作已安装版本。

[0.3.130 单人试飞](https://intofpv.com/t-dji-goggles-3-on-analog?pid=248321#pid248321)用 Fusion 模式在室内和室外测试，部分位置有多径干扰。飞手没有披露 Core 与原厂固件，矩阵将实飞和官网的固件要求分开记录。

[Joshua Bardwell 的同场试飞](https://www.fpvknowitall.com/visor-vs-tinkerglass-dji-goggles-3/)用的是 Visor Core **0.3.259** 和 Analog VRX **0.3.127**，首像素平均 11.69 ms。另一副 G3 运行 TinkerGlass 0.5.0 dev 和 Analog FPV 0.6.0，同一测法为 12.67 ms。遮挡下两者都有画面破碎。该测法和 Oscar Liang 的端到端测试分开看，不能把结果沿用到 0.3.130。

## 哪些结果值得优先复测

1. **画面中断与恢复。** [G3 12 月 29 日的一次试飞](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/blob/dfc9c6e43106c15359064210f0d78ef0e6fe4cbb/docs/status.md#L185-L186)在 33 秒内出现 6 次画面中断，均发生于 40 MHz，每次 47–63 ms。缺同场 20 MHz 对照。 [N3 旧移植版配 Ascent Lite+](https://github.com/apoorv1in/tinkerglass-mod-fpvos/pull/2#issuecomment-8183820832) 出现过丢图和花屏。[另一组自编版实飞](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/47#issuecomment-8274589602)在修改后满功率切换 7 次未再卡住，改前同条件 27 次中卡住 4 次。仍属实验阶段。[G3 配 Lite+ 的 1,571 帧测试](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/39#issuecomment-8270562179)限地面。后续比较要保留双方版本、带宽、机载型号、断链时长与复现次数。
2. **多协议切换。** [模拟直切 fpvOS](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/28)在 Beta 1 发包后才合入，仅验证 N3 配 Analog 0.9.0。 [两个插件可以共装](https://github.com/Rockthecasbahh/open-avatar/compare/v0.9.0...v0.9.1)，仍共用一套射频。重点看切换失败、原链路恢复和重启后的配对状态。
3. **真实延迟。** [fpvDROID 的分条绘制](https://github.com/Auburn/fpvDROID/pull/240)、眼镜内部计时、[高速相机同场对比](https://www.reddit.com/r/fpv/comments/1ys3k06/dji_goggles_n3_analog_with_openn3display_v063_mod/)测量范围不同，不能直接排名。

## 阅读说明

这里按用途维护当前判断。固件尾号 0900、1500、1600 分别指 01.00.0900、01.00.1500、01.00.1600。跨设备比较时同时核对机型、固件和插件版本。发布包只能证明有对应构建，真机能收到画面也无法保证实飞可靠。

[追踪清单与项目入口](skills/dji-fpv-daily/references/sources.md)
