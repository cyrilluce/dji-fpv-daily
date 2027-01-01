# DJI 眼镜与开放 FPV 日报

关注 DJI 眼镜、模拟与数字图传、网卡接收、开放硬件和遥控联动。每期区分软件发布、实机验证与实飞记录。

**[打开日报网站](https://cyrilluce.github.io/dji-fpv-daily/)　·　[在线兼容矩阵](https://cyrilluce.github.io/dji-fpv-daily/matrix/)　·　[订阅 RSS](https://cyrilluce.github.io/dji-fpv-daily/feed.xml)**

[阅读 2027-01-01 详报](daily/2027-01-01/README.md)**　·　[复制群聊速览](daily/2027-01-01/brief.txt)　·　[每日事件与来源](daily/2027-01-01/sources.md)

[阶段总结](summary.md)　·　[历期日报](daily/README.md)　·　[追踪清单](skills/dji-fpv-daily/references/sources.md)

## 最新速览

【DJI 眼镜与开放 FPV 速览】2027.01.01｜截至北京时间 09:02

① N3 0900 启动异常。一台眼镜更新 TinkerGlass 开发版后，Analog 清装仍启动失败，手动能起。另有 FPVOS 点击无响应的报告，两者原因是否相同还不清楚。

② P1 AIO 重连。眼镜插件已合入清队列和过滤旧画面的改动。天空端仍可能积压，5 MHz 恢复延迟待实飞复测。昨天的 Beta 1 不含这些改动。

③ 固定功率与绑定。主分支已修正固定 200 mW 变为自动上限 150 mW、Bind 按钮变灰的问题，尚缺功率计和重新绑定实测。

④ 内置射频收模拟。P1 HD VRX Nano 和 VR04 HD 分别连续跑了 20 和 5 分钟，NTSC 每秒 60 场。Nano 无风台架达 77 ℃，未实飞，改动还在评审。

⑤ PC Display 遮挡。N3 1500 修改核心后从等待页连机，5 次都出图。半透明界面还需要额外修改，目前只有一次成功记录。

⑥ 开放接收。Radxa Zero 3W 内置网卡以 20 MS/s 连续采样 21 分钟无缺口，PAL 解码在电脑完成。

[查看完整兼容表、测试条件和原始出处 →](daily/2027-01-01/README.md)

## 如何使用

- [网站与数据维护说明](tools/README.md) · [兼容矩阵数据](docs/compatibility.json)
- 分享本页，读者始终看到最近一期。分享日期目录，读者会打开指定日期的内容。
- [阶段总结](summary.md)按用途整理当前结论。历史日报保留当期的版本范围和证据，后续更正注明日期。
- [日报 Skill](skills/dji-fpv-daily/SKILL.md) 包含检索、核对与编排流程。可在本仓库中让 Codex 读取该文件，或把整个 [dji-fpv-daily](skills/dji-fpv-daily/) 目录放到本地技能目录。安装技能本身不会创建定时任务或授权推送。

本项目是独立社区资料汇编，与 DJI 及各项目维护者无隶属关系。测试结论归原始来源，实验功能的可靠性请以对应机型和版本的验证为准。
