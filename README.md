# DJI 眼镜与开放 FPV 日报

关注 DJI 眼镜、模拟与数字图传、网卡接收、开放硬件和遥控联动。每期区分软件发布、实机验证与实飞记录。

**[打开日报网站](https://cyrilluce.github.io/dji-fpv-daily/)　·　[在线兼容矩阵](https://cyrilluce.github.io/dji-fpv-daily/matrix/)　·　[订阅 RSS](https://cyrilluce.github.io/dji-fpv-daily/feed.xml)**

[阅读 2026-12-31 详报](daily/2026-12-31/README.md)**　·　[复制群聊速览](daily/2026-12-31/brief.txt)　·　[每日事件与来源](daily/2026-12-31/sources.md)

[阶段总结](summary.md)　·　[历期日报](daily/README.md)　·　[追踪清单](skills/dji-fpv-daily/references/sources.md)

## 最新速览

【DJI 眼镜与开放 FPV 速览】2026.12.31｜截至北京时间 19:37（19:16 后仅补⑦⑧）

① N3 首发 fpvOS 测试包。0.2.0 Beta 1 对应 N3 0900 和 G3 1600，插件页仍显示 0.1.0。旧包 0.1.0 过热停发失效。

② N3 配 P1。59 秒切换天线 7 次，未漏应答。另一轮有 3 次解码错误。P1 板型未知，发布包待复测。

③ G3 温度误报有复测。自编译后 P1 恢复出图。另有用户反馈，G3 配 Nexus X5 满格却黑屏。

④ N3 1500 支持双向投屏。模拟用 0.11.0。0900 用模拟 0.10.0，另有 HDZero 和 fpvOS 包。

⑤ G3 直收 Walksnail。Moonlight 近距离测试 19 分钟未断链，仍缺实飞。

⑥ 网卡收模拟。此前实测 fpvDROID 配一加 7 Pro，90 Hz 端到端延迟 12–20 ms，60 Hz 为 16–28 ms。应用版号未注明。

⑦ Mac 识别 N3。一位 1500 用户开启 OTG 电脑模式后，MacBook Air M1 恢复识别。G3 未测。

⑧ Draco 台架复测。切回原厂 B04 后用 Companion 重装 fpvOS 用了 26 秒，随后启动成功。PR 当时未合并，未实飞。

[查看完整兼容表、测试条件和原始出处 →](daily/2026-12-31/README.md)

## 如何使用

- [网站与数据维护说明](tools/README.md) · [兼容矩阵数据](docs/compatibility.json)
- 分享本页，读者始终看到最近一期。分享日期目录，读者会打开指定日期的内容。
- [阶段总结](summary.md)按用途整理当前结论。历史日报保留当期的版本范围和证据，后续更正注明日期。
- [日报 Skill](skills/dji-fpv-daily/SKILL.md) 包含检索、核对与编排流程。可在本仓库中让 Codex 读取该文件，或把整个 [dji-fpv-daily](skills/dji-fpv-daily/) 目录放到本地技能目录。安装技能本身不会创建定时任务或授权推送。

本项目是独立社区资料汇编，与 DJI 及各项目维护者无隶属关系。测试结论归原始来源，实验功能的可靠性请以对应机型和版本的验证为准。
