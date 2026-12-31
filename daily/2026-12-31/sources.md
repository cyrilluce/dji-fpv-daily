# 12 月 31 日公开动态

2026-12-31 · 北京时间 00:00 至 23:53（全面扫描至 23:50，随后补核两条评论）　｜　[技术详报](README.md) · [可复制速览](brief.txt)

时间按公开提交、合并、发布或评论记录，实验本身可能更早完成。仅列影响兼容性或验证结论的事件。不同时间发布的版本分别记录。

| 时间 | 公开事件 | 证据 |
|---|---|---|
| 02:34 | Tinker V2 在 FPV Goggles V2 上尝试内置模拟接收 | [初始提交](https://github.com/neonlightzz/tinkerv2/commit/5e60e6e021d55d369bf4e7f0723fd468c9f302de) |
| 02:46 | TinkerGlass 合入 N3 01.00.1500 适配 | [合并记录 #358](https://github.com/tinkerglass-org/tinkerglass/pull/358) |
| 03:06 | Analog FPV 0.10.0 修复部分 PAL 锁定和 N3 录速问题 | [发布说明](https://github.com/tinkerglass-org/tinkerglass-mod-analog/releases/tag/v0.10.0) |
| 03:45 | Whoop Gates 1.0.0 分开存储模拟和数字镜头校准 | [发布](https://github.com/Quintin-Online/tinkerglass-mod-whoopgates/releases/tag/v1.0.0) · [验证范围](https://github.com/Quintin-Online/tinkerglass-mod-whoopgates/pull/8) |
| 03:48 / 03:59 | Screencast 0.8.0 和 PC Display 0.9.0 适配 N3 新固件 | [眼镜输出](https://github.com/tinkerglass-org/tinkerglass-mod-screencast/releases/tag/v0.8.0) · [眼镜输入](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/releases/tag/v0.9.0) |
| 04:46 | Analog FPV 0.11.0 对应 N3 1500，0900 仍用上一版 | [发布说明](https://github.com/tinkerglass-org/tinkerglass-mod-analog/releases/tag/v0.11.0) |
| 05:11 / 08:06 / 09:28 | open-avatar 三次发布，涉及重连、录像和与 fpvOS 共装 | [版本列表](https://github.com/Rockthecasbahh/open-avatar/releases) · [变更对比](https://github.com/Rockthecasbahh/open-avatar/compare/v0.8.1...v0.9.1) |
| 05:22 | C5VRX 发出 4 MB 闪存布局与增益控制的测试构建 | [预发布](https://github.com/Twotoz/C5VRX/releases/tag/c5vrx5-pr-330) |
| 06:51 | fpvOS 的 Ascent VRX Pro USB 视频输出提案，有安卓平板测试 | [PR #80](https://github.com/gehee/fpvOS/pull/80) |
| 08:49 | fpvDROID 提交不同绘制行数的模拟图传耗时对比 | [PR #240](https://github.com/Auburn/fpvDROID/pull/240) |
| 09:16 / 09:17 | DJI 眼镜端 fpvOS 插件合入温度校准和高速档改动 | [#23](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/23) · [#24](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/24) |
| 10:08 | OpenOFDM 更新开发分支，实机复测待补 | [PR #37](https://github.com/OpenOFDM/openofdm/pull/37) |
| 12:42 | Goggles 2 适配提案报告同步率仍为 0% | [PR #382](https://github.com/tinkerglass-org/tinkerglass/pull/382) |
| 13:39 | OpenOFDM 补充传输块大小对平均与尾部延迟的模拟结果 | [讨论 #9](https://github.com/OpenOFDM/openofdm/issues/9#issuecomment-8245506448) |
| 14:04 / 14:05 | P1 地面端显示修复和 Companion 恢复工具修复先后合入 | [显示 #77](https://github.com/gehee/fpvOS/pull/77) · [恢复 #6](https://github.com/gehee/fpvOS_companion/pull/6) |
| 14:40 / 14:47 | Draco 安装器等待真机复测，Companion 暂缓合入 | [固件](https://github.com/gehee/fpvOS/pull/78#issuecomment-8246682593) · [工具](https://github.com/gehee/fpvOS_companion/pull/7#issuecomment-8246818049) |
| 16:22 | G3 与 Nexus X5 有信号却黑屏，测试构建为 eeca131 | [故障报告](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/26) |
| 16:26 | N3 自动选天线合入，公开 P1 应答、温度和解码记录 | [PR #25](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/25) · [温控测试](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/blob/9180540a44be2fa0d74e73fea59119367f01e00b/docs/n3.md#L19-L39) |
| 16:47 | fpvOS 首次同时提供 N3 0900 和 G3 1600 的预发布包 | [0.2.0 Beta 1](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/releases/tag/v0.2.0-beta.1) · [版本字段](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/blob/9180540a44be2fa0d74e73fea59119367f01e00b/mod.json) |
| 17:06 | waybeam-sdr 改进 USB 复位识别，新增两个网卡型号 | [PR #137](https://github.com/snokvist/waybeam-sdr/pull/137) |
| 17:11 | 模拟直切 fpvOS 合入，维护者说明随下一版提供 | [PR #28](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/28) · [版本说明](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/22#issuecomment-8249659235) |
| 17:29 | fpvOS 主分支更正版本号，补充 N3 录像和 OSD 复测 | [PR #29](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/pull/29) |
| 17:32 | 原报告人自编译后，G3 配 Air65 II HD P1 恢复出图 | [复测](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/21#issuecomment-8250202414) |
| 17:59 | 作者说明 fpvOS 旧版 0.1.0 过热停发功能失效 | [作者回复](https://github.com/tinkerglass-org/tinkerglass-mods/issues/66#issuecomment-8250767298) |
| 18:03 | TinkerGlass 提交插件版本选择、依赖提示和失败重试草案 | [版本](https://github.com/tinkerglass-org/tinkerglass/pull/388) · [依赖](https://github.com/tinkerglass-org/tinkerglass/pull/389) · [重试](https://github.com/tinkerglass-org/tinkerglass/pull/392) |
| 18:31 | devourer 提交网卡启动提速方案，21:41 合入 | [PR #698](https://github.com/OpenIPC/devourer/pull/698) |
| 19:18 / 19:22 | N3 1500 开启 OTG 电脑模式后，MacBook Air M1 恢复识别，G3 未测 | [timteichrib 报告](https://github.com/tinkerglass-org/tinkerglass/issues/394) · [系统版本与范围](https://github.com/tinkerglass-org/tinkerglass/issues/394#issuecomment-8252576371) |
| 19:28 | Draco 台架切回原厂 B04 后用 Companion 重装 fpvOS，耗时 26 秒，随后启动成功，PR 当时未合并 | [The-Real-MasterCG 复测](https://github.com/gehee/fpvOS/pull/78#issuecomment-8252688670) |
| 19:55 | Draco B04 两个方向换槽安装均首试启动成功 | [台架补测](https://github.com/gehee/fpvOS/pull/78#issuecomment-8253264133) |
| 20:25 / 21:04 | DVR Audio 0.5.3、Thermal Camera 0.4.6 送审 | [录音](https://github.com/tinkerglass-org/tinkerglass-mods/issues/77) · [热成像](https://github.com/tinkerglass-org/tinkerglass-mods/issues/78) |
| 21:13 | N3 1500 热更新后相册卡死一次，重启恢复 | [TinkerGlass #395](https://github.com/tinkerglass-org/tinkerglass/issues/395) |
| 22:25 | cyrilluce 同组两段 N3 实飞，插件 dfc9c6e431 | [低码率](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/30) · [重连与跳帧](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31) · [功率](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/32) · [与 Beta 1 对比](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/compare/9180540a44...dfc9c6e431) |
| 22:31 | Wallpaper Commander 0.2.1 Alpha 送审 | [N3 1500](https://github.com/tinkerglass-org/tinkerglass-mods/issues/79) |
| 23:53 | 同一作者补飞明确 N3 配 P1 AIO，延迟尖峰再现，低码率滞留未重现 | [延迟日志](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31#issuecomment-8258769499) · [码率与条件](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/30#issuecomment-8258768504) |

### 补核的社区资料

以下按原始记录区分发布时间与测试版本。

- **HaloOS**　[内置模拟测试记录](https://halo.racecopter.io/analog.html)区分 G2 的 NTSC 实飞与 Integra 测试版的两种制式出图。[官网](https://halo.racecopter.io/)和[安装器](https://halo.racecopter.io/installer.html)加载后显示 0.9.200，未确认实飞所用构建号。
- **Visor**　[官方兼容说明](https://visor.technology/#wiki/getting-started/installing-visor)与[插件市场](https://visor.technology/#market)核对 G3 固件和 Analog VRX。[Oscar Liang 实飞](https://oscarliang.com/dji-goggles-3-visor-analog-review/)记录早期 DVR 表现，[12 月 29 日对照表](https://oscarliang.com/dji-goggles-mods/)另列 N3 开发线索。
- **Visor 飞手报告**　[12 月 28 日 Fusion 模式试飞](https://intofpv.com/t-dji-goggles-3-on-analog?pid=248321#pid248321)未注明 Core 版本。
- **fpvDROID**　[12 月 19 日一加 7 Pro 实飞和端到端测量](https://oscarliang.com/analog-android-phone-fpvdroid/)未注明应用版本。
- **Walksnail**　[open-avatar 作者在 Reddit 补充 Moonlight 样本数](https://www.reddit.com/r/fpv/comments/1yxqbwh/walksnail_avatar_on_dji_g3_one_goggles_to_rule/)，仍需其他型号验证。
- **OpenOFDM**　[低延迟实验版光电测量](https://www.reddit.com/r/fpv/comments/1yufxo0/openofdm_on_goggles_3_3314_ms_glasstoglass/)按屏幕亮度阈值分列。
