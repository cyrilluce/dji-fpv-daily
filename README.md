# DJI 眼镜与开放 FPV 日报

关注 DJI 眼镜、模拟与数字图传、网卡接收、开放硬件和遥控联动。每期区分软件发布、实机验证与实飞记录。

**[打开日报网站](https://cyrilluce.github.io/dji-fpv-daily/)　·　[在线兼容矩阵](https://cyrilluce.github.io/dji-fpv-daily/matrix/)　·　[订阅 RSS](https://cyrilluce.github.io/dji-fpv-daily/feed.xml)**

[阅读 2027-01-01 详报](daily/2027-01-01/README.md)**　·　[复制群聊速览](daily/2027-01-01/brief.txt)　·　[每日事件与来源](daily/2027-01-01/sources.md)

[阶段总结](summary.md)　·　[历期日报](daily/README.md)　·　[追踪清单](skills/dji-fpv-daily/references/sources.md)

## 最新速览

本期速览｜2027.01.01<br>
截至北京时间 09:02

### 🥽 DJI 眼镜与插件

**N3 · TinkerGlass｜兼容性调整中**<br>
近期开发版出现模拟图传和 fpvOS 插件无法启动的问题，开发者正在排查，尚未完全解决。

### 📡 数字图传

**N3 + P1 AIO · fpvOS｜已有实飞，持续优化**<br>
目前主要问题是画面卡顿和断线重连后的高延迟。开发者已针对重连、功率设置和对频进行改进，等待实飞复测。

### 📺 模拟图传

**P1 HD VRX Nano、BETAFPV VR04 HD｜已完成初步地面测试**<br>
两款设备均已实现直接接收模拟图传，无需外接模拟模块，实际飞行中的稳定性还有待验证。

### 📱 网卡接收

**安卓手机 · fpvDROID｜持续优化**<br>
改善了搜索图传信号时的数据丢失问题，同时修复了部分画面偏暗的问题。

**Radxa Zero 3W · waybeam-sdr｜初步验证**<br>
这款小型电脑已能利用自带 Wi-Fi 网卡接收图传信号，暂时还不能独立实时显示画面。

[技术详报](https://cyrilluce.github.io/dji-fpv-daily/daily/2027-01-01/#details) · [兼容性矩阵](https://cyrilluce.github.io/dji-fpv-daily/matrix/)

[查看完整兼容表、测试条件和原始出处 →](daily/2027-01-01/README.md)

## 如何使用

- [网站与数据维护说明](tools/README.md) · [兼容矩阵数据](docs/compatibility.json)
- 分享本页，读者始终看到最近一期。分享日期目录，读者会打开指定日期的内容。
- [阶段总结](summary.md)按用途整理当前结论。历史日报保留当期的版本范围和证据，后续更正注明日期。
- [日报 Skill](skills/dji-fpv-daily/SKILL.md) 包含检索、核对与编排流程。可在本仓库中让 Codex 读取该文件，或把整个 [dji-fpv-daily](skills/dji-fpv-daily/) 目录放到本地技能目录。安装技能本身不会创建定时任务或授权推送。

本项目是独立社区资料汇编，与 DJI 及各项目维护者无隶属关系。测试结论归原始来源，实验功能的可靠性请以对应机型和版本的验证为准。
