# DJI 眼镜与开放 FPV 日报

关注 DJI 眼镜、模拟与数字图传、网卡接收、开放硬件和遥控联动。每期区分软件发布、实机验证与实飞记录。

**[打开日报网站](https://cyrilluce.github.io/dji-fpv-daily/)　·　[在线兼容矩阵](https://cyrilluce.github.io/dji-fpv-daily/matrix/)　·　[订阅 RSS](https://cyrilluce.github.io/dji-fpv-daily/feed.xml)**

[阅读 2027-01-01 详报](daily/2027-01-01/README.md)**　·　[复制群聊速览](daily/2027-01-01/brief.txt)　·　[每日事件与来源](daily/2027-01-01/sources.md)

[阶段总结](summary.md)　·　[历期日报](daily/README.md)　·　[追踪清单](skills/dji-fpv-daily/references/sources.md)

## 最新速览

本期速览｜2027.01.01<br>
截至北京时间 14:46

### 🥽 DJI 眼镜与插件

**N3 · TinkerGlass｜部分插件仍有启动问题**<br>
部分开发版上，0900 固件的模拟图传和 fpvOS 插件可能打不开。已有用户自行修改后恢复启动，官方安装包还需要复测。

### 📡 数字图传

**N3 1500 · fpvOS｜地面测试已出图**<br>
开发版已经能接收画面，也能切回 DJI 图传。公开测试包还不支持这款固件，实飞表现待验证。

**N3 + P1 AIO · fpvOS｜已有实飞，重连仍待复测**<br>
开发者正在处理卡顿和重连后延迟过高的问题。功率设置和对频也有改进，还需要在同一套设备上复测。

**N3 + Ascent Lite+ · fpvOS｜已有实飞，切换带宽仍在复测**<br>
此前切换带宽时曾断图。飞手修改后又在空中切换了 7 次，这次没再卡住，还需要更多验证。

**N3 0900 · OpenIPC｜已发布地面测试包**<br>
早期版本已用眼镜内置接收器收到画面。新包只供地面静态测试，作者明确提醒不要用它飞行。

### 📺 模拟图传

**P1 HD VRX Nano、BETAFPV VR04 HD｜初步地面测试通过**<br>
两款设备都能直接接收模拟图传，无需外接模拟模块。实飞稳定性还待验证。

### 📱 网卡接收

**安卓手机 · fpvDROID｜搜台和显示有改进**<br>
搜台时丢失的数据减少了，部分画面偏暗的问题也有改进。Pixel 9a 上还测到了更低的显示延迟，相关改动仍在测试。

**Meta Quest 2 · fpvDROID XR｜已有实飞**<br>
有飞手用 Quest 2 接收模拟图传完成了飞行。暂未公布飞行时长和稳定性表现。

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
