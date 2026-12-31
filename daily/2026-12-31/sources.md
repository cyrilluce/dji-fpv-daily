# 12 月 31 日公开动态

2026-12-31 · 北京时间 00:00 至 14:35　｜　[技术详报](README.md) · [可复制速览](brief.txt)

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

### 15:45 补核的既有资料

本节记录补核时间，实测日期与当日事件分开。

- **HaloOS**　[内置模拟测试记录](https://halo.racecopter.io/analog.html)区分 G2 的 NTSC 实飞与 Integra 测试版的两种制式出图。[官网](https://halo.racecopter.io/)和[安装器](https://halo.racecopter.io/installer.html)加载后显示 0.9.200，未确认实飞所用构建号。
- **Visor**　[官方兼容说明](https://visor.technology/#wiki/getting-started/installing-visor)与[插件市场](https://visor.technology/#market)核对 G3 固件和 Analog VRX。[Oscar Liang 实飞](https://oscarliang.com/dji-goggles-3-visor-analog-review/)记录早期 DVR 表现，[12 月 29 日对照表](https://oscarliang.com/dji-goggles-mods/)另列 N3 开发线索。
