# DJI 眼镜与开放 FPV 日报

关注 DJI 眼镜、模拟与数字图传、网卡接收、开放硬件和遥控联动。每期区分软件发布、实机验证与实飞记录。

**[打开日报网站](https://cyrilluce.github.io/dji-fpv-daily/)　·　[在线兼容矩阵](https://cyrilluce.github.io/dji-fpv-daily/matrix/)　·　[订阅 RSS](https://cyrilluce.github.io/dji-fpv-daily/feed.xml)**

[阅读 2027-01-01 详报](daily/2027-01-01/README.md)**　·　[复制群聊速览](daily/2027-01-01/brief.txt)　·　[每日事件与来源](daily/2027-01-01/sources.md)

[阶段总结](summary.md)　·　[历期日报](daily/README.md)　·　[追踪清单](skills/dji-fpv-daily/references/sources.md)

## 最新速览

本期速览｜2027.01.01<br>
截至北京时间 21:02

### 🥽 DJI 眼镜与插件

**N3 0900 · TinkerGlass｜部分插件仍有启动问题**<br>
部分开发版上，模拟图传和 fpvOS 插件可能打不开。已有用户自行修改后恢复启动，官方安装包仍待复测。

### 📡 数字图传

**N3 1500 + Ascent Lite+ · fpvOS｜本地移植版已有实飞**<br>
飞手用自己修改的版本在两种带宽下做了飞行对比，尚未说明画面是否流畅。公开测试包还不支持 N3 1500。

**N3 + P1 AIO · fpvOS｜已有实飞，重连仍待复测**<br>
开发者已合入一项改动，避免信号良好时传输速率迟迟升不上去。重连后延迟过高的问题还要用同一套设备复测。

**G3 + Ascent Nexus X5 · fpvOS｜实飞复测了功率调节**<br>
飞手临时改用单路发射。修正功率读数后，这次户外测试没再出现功率不匹配或响应超时。

**G3 + Ascent Lite+ · fpvOS｜高速接收通过短时地测**<br>
两轮真机测试中，高速接收最长连续维持了 44 秒。改动还在评审，实飞表现待验证。

**P1 Air + P1 VRX · fpvOS｜已有实飞，弱信号下仍会卡画面**<br>
两次实飞都没再看到画面上移动的模糊带。其中一次信号很弱时，画面仍会冻住。

**N3 0900 · OpenIPC｜已发布地面测试包**<br>
新包改进了断流后的回放，仅供静止台架测试，禁止飞行。即使没插卡也可能覆盖旧的“找飞机视频”，测试前请先备份。

**Ascent VRX Pro + HDZero · PandoraOS｜地面测试已出图**<br>
开发者在台架上测到平均每秒 38 帧。这项功能还没有公开测试包，也没有实飞结果。

### 📺 模拟图传

**Goggles 2 + 电脑 · TinkerGlass Analog｜地面测试已出图**<br>
借助电脑，眼镜连续接收了 20 分钟模拟画面，未报告画面错位或损坏。还没验证脱离电脑使用或实飞。

**N3 1500 · TinkerGlass Analog｜有用户报告弱信号下更早破图**<br>
一位用户同时更新了固件和插件，近距离仍能看清画面，调低发射功率后比以前更早破图。具体原因还不清楚。

**P1 HD VRX Nano、BETAFPV VR04 HD · fpvOS｜地面测试通过**<br>
两款设备都能直接接收模拟图传，无需外接模拟模块。相关改动已合入开发分支，这套方案的实飞表现待验证。

**BETAFPV VR04 HD · PandoraOS｜测试版已有实飞**<br>
作者转述，一名飞手用普通版眼镜飞了模拟小飞机。画面目前只有每秒 30 帧，飞手觉得延迟偏高，模拟功能还没开放下载。

**P1 HD VRX Nano · PandoraOS｜已有实飞报告**<br>
作者称测试者已用它接收模拟图传完成飞行，尚未说明飞行距离和画面表现。

**Caddx Ascent Goggles · PandoraOS｜近距离地测已出图**<br>
测试者用眼镜内置接收器看到了彩色画面和飞控信息。暂未测试距离和实飞表现。

**N3 · 模拟图传｜有用户测到延迟波动**<br>
一名用户用慢动作相机对比发现，N3 的画面比 EV800D 慢，延迟也有波动。对方没说明插件版本，结果仅供参考。

### 📱 网卡接收

**安卓手机 · fpvDROID｜搜台和显示有改进**<br>
搜台时丢失的数据减少了，部分画面偏暗的问题也有改善。修正测量误差后，Pixel 9a 每次刷新 8 行画面仍比默认的 32 行快一点。

**电脑 + TP-Link AC1300 · fpvDROID｜已有接收测试**<br>
用户在地下室用原装网卡接收室外的模拟图传，画面仍能辨认，偶有破图和冻结。距离和延迟还没有量化。

**Meta Quest 2 · fpvDROID XR｜已有实飞**<br>
有飞手用 Quest 2 接收模拟图传完成了飞行。暂未公布飞行时长和稳定性表现。

**Radxa Zero 3W · waybeam-sdr｜初步验证**<br>
这款小型电脑已能利用自带 Wi-Fi 网卡接收图传信号，暂时还不能独立实时显示画面。

### 🎮 遥控与联动

**N3 0900 + TX15 + DJI Neo 1 · RC Bridge｜地面控制成功，曾断联**<br>
测试者通过 USB 控制了 Neo 1，解锁前眼镜休眠导致遥控断联，约 4.8 秒后重连。防休眠改动还没上机验证。

[技术详报](https://cyrilluce.github.io/dji-fpv-daily/daily/2027-01-01/#details) · [兼容性矩阵](https://cyrilluce.github.io/dji-fpv-daily/matrix/)

[查看完整兼容表、测试条件和原始出处 →](daily/2027-01-01/README.md)

## 如何使用

- [网站与数据维护说明](tools/README.md) · [兼容矩阵数据](docs/compatibility.json)
- 分享本页，读者始终看到最近一期。分享日期目录，读者会打开指定日期的内容。
- [阶段总结](summary.md)按用途整理当前结论。历史日报保留当期的版本范围和证据，后续更正注明日期。
- [日报 Skill](skills/dji-fpv-daily/SKILL.md) 包含检索、核对与编排流程。可在本仓库中让 Codex 读取该文件，或把整个 [dji-fpv-daily](skills/dji-fpv-daily/) 目录放到本地技能目录。安装技能本身不会创建定时任务或授权推送。

本项目是独立社区资料汇编，与 DJI 及各项目维护者无隶属关系。测试结论归原始来源，实验功能的可靠性请以对应机型和版本的验证为准。
