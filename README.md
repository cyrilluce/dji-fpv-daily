# DJI 眼镜与开放 FPV 日报

关注 DJI 眼镜、模拟与数字图传、网卡接收、开放硬件和遥控联动。每期区分软件发布、实机验证与实飞记录。

**[打开日报网站](https://cyrilluce.github.io/dji-fpv-daily/)　·　[在线兼容矩阵](https://cyrilluce.github.io/dji-fpv-daily/matrix/)　·　[订阅 RSS](https://cyrilluce.github.io/dji-fpv-daily/feed.xml)**

[阅读 2026-12-31 详报](daily/2026-12-31/README.md)**　·　[复制群聊速览](daily/2026-12-31/brief.txt)　·　[每日事件与来源](daily/2026-12-31/sources.md)

[阶段总结](summary.md)　·　[历期日报](daily/README.md)　·　[追踪清单](skills/dji-fpv-daily/references/sources.md)

## 最新速览

【DJI 眼镜与开放 FPV 速览】2026.12.31｜截至北京时间 23:53（23:50 后仅补核两条评论）

① N3 配 P1 AIO 已有实飞。cyrilluce 用本地构建补飞，1080p60 重连时日志延迟下界达 936.6 毫秒。原因未定，仍缺独立复测。这个峰值不能代表常态端到端延迟。

② N3 早先两段实飞。显示端跳帧约 6.7%，20 MHz 下低码率持续 80 秒。补飞未重现低码率，条件有变，尚不能确认修复。

③ fpvOS 0.2.0 Beta 1 已提供 N3 0900 和 G3 1600 包。包内仍显示 0.1.0。上述实飞用的是其他构建，下载包待复测。

④ N3 1500 热更新后有一次相册卡死报告，重启恢复。另有用户开启 OTG 电脑模式后，MacBook Air M1 恢复识别。

⑤ G3 自编译后 P1 恢复出图。另有用户反馈，G3 配 Nexus X5 满格却黑屏。

⑥ Draco 台架复测。原厂 B04 用 Companion 重装 fpvOS 耗时 26 秒，两个方向换槽安装都首次启动成功。

[查看完整兼容表、测试条件和原始出处 →](daily/2026-12-31/README.md)

## 如何使用

- [网站与数据维护说明](tools/README.md) · [兼容矩阵数据](docs/compatibility.json)
- 分享本页，读者始终看到最近一期。分享日期目录，读者会打开指定日期的内容。
- [阶段总结](summary.md)按用途整理当前结论。历史日报保留当期的版本范围和证据，后续更正注明日期。
- [日报 Skill](skills/dji-fpv-daily/SKILL.md) 包含检索、核对与编排流程。可在本仓库中让 Codex 读取该文件，或把整个 [dji-fpv-daily](skills/dji-fpv-daily/) 目录放到本地技能目录。安装技能本身不会创建定时任务或授权推送。

本项目是独立社区资料汇编，与 DJI 及各项目维护者无隶属关系。测试结论归原始来源，实验功能的可靠性请以对应机型和版本的验证为准。
