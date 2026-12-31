# DJI 眼镜与开放 FPV 进展总结

更新至 2026-12-31 14:35（北京时间）　·　[最新速览](README.md)　·　[全部日报](daily/README.md)　·　[本期证据](daily/2026-12-31/README.md)

## 按用途选择接收方案

| 想做什么 | 哪些组合已有证据 | 还缺什么 |
|---|---|---|
| 用 N3 飞模拟或练模拟器 | [0900 与 1500 都有模拟包](https://github.com/tinkerglass-org/tinkerglass-mod-analog/releases/tag/v0.11.0)。[PC Display](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/17) 和 [Screencast](https://github.com/tinkerglass-org/tinkerglass-mod-screencast/pull/13) 对应 1500 | 新版弱信号表现和同场延迟对照 |
| 用 DJI 眼镜收 HDZero | [OpenOFDM 0.2.4](https://github.com/OpenOFDM/openofdm/releases/tag/v0.2.4) 有 G3 1600 和 N3 0900 实验包 | 未见 N3 1500 对应包。丢图重锁和长时间使用仍需复测 |
| 用 DJI 眼镜收 fpvOS | [G3 + P1 AIO](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/blob/3a71f4c5/README.md) 有短飞记录。[N3 + P1](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/blob/eeca131c41504d483177d66078afa282aa2ef7df/docs/n3.md) 有台架画面 | N3 实测未注明具体 P1 板型。不能推定原厂机载固件兼容 |
| 用 G3 收 Walksnail | [open-avatar + Moonlight](https://github.com/Rockthecasbahh/open-avatar/blob/887fce920cc814c0c82a885f0fa6f8390bf06368/README.md) 近距离台架最长 19 分钟 | 需要独立实飞与其他天空端复现 |
| 用网卡替代专用接收器 | [RTL8812BU + fpvDROID](https://github.com/Auburn/fpvDROID) 有模拟与 HDZero 发布版 | [网卡直收 fpvOS](https://github.com/Auburn/fpvDROID/pull/220) 仍处提案阶段，未证实具体 AIO |
| 复用老眼镜 | [FPV Goggles V2](https://github.com/neonlightzz/tinkerv2) 单机已收模拟 | [Goggles 2 的 TinkerGlass 移植](https://github.com/tinkerglass-org/tinkerglass/pull/382) 还没出图，两者是不同机型 |
| 第三方遥控器控制 DJI | [RC Bridge 0.3.3](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/blob/v0.3.3/README.md) 作者报告 G3 配 Avata 2、O4 标准版和 Pro | N3 适配、失联保护、原厂遥控恢复和独立复现仍需跟进 |

## 哪些结果值得优先复测

1. **弱信号下的恢复能力。** [N3 旧移植版配 Ascent Lite+](https://github.com/apoorv1in/tinkerglass-mod-fpvos/pull/2#issuecomment-8183820832) 出现过丢图和花屏。后续比较要保留双方版本、带宽、机载型号、断链时长与复现次数。
2. **多协议切换。** [两个插件可以共装](https://github.com/Rockthecasbahh/open-avatar/compare/v0.9.0...v0.9.1)，仍共用一套射频。重点看切换失败、原链路恢复和重启后的配对状态。
3. **真实延迟。** [fpvDROID 的分条绘制](https://github.com/Auburn/fpvDROID/pull/240)、眼镜内部计时、[高速相机同场对比](https://www.reddit.com/r/fpv/comments/1ys3k06/dji_goggles_n3_analog_with_openn3display_v063_mod/)测量范围不同，不能直接排名。

## 阅读说明

这里按用途维护当前判断。固件尾号 0900、1500、1600 分别指 01.00.0900、01.00.1500、01.00.1600。跨设备比较时同时核对机型、固件和插件版本。发布包只能证明有对应构建，台架出图也无法保证实飞可靠。

[追踪清单与项目入口](skills/dji-fpv-daily/references/sources.md)
