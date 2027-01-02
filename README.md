# DJI 眼镜与开放 FPV 日报

关注 DJI 眼镜、模拟与数字图传、网卡接收、开放硬件和遥控联动。每期区分软件发布、实机验证与实飞记录。

**[打开日报网站](https://cyrilluce.github.io/dji-fpv-daily/)　·　[在线兼容矩阵](https://cyrilluce.github.io/dji-fpv-daily/matrix/)　·　[订阅 RSS](https://cyrilluce.github.io/dji-fpv-daily/feed.xml)**

[阅读 2027-01-02 详报](daily/2027-01-02/README.md)**　·　[复制群聊速览](daily/2027-01-02/brief.txt)　·　[每日事件与来源](daily/2027-01-02/sources.md)

[阶段总结](summary.md)　·　[历期日报](daily/README.md)　·　[追踪清单](skills/dji-fpv-daily/references/sources.md)

## 最新速览

本期速览｜2027.01.02<br>
截至北京时间 13:09

### 🥽 DJI 眼镜与插件

**Goggles 2、Integra · HaloOS｜核心源码已公开**<br>
这次公开了眼镜端核心代码。模拟接收所需的射频镜像和配套客户端仍未包含在内。

**Goggles 3 · Portal｜已发布**<br>
同一局域网内可以用浏览器打开插件页面，登录后还能调整设置。直播和录像仍需另装插件。

**iPhone、iPad → N3、Goggles 3 · iFlyView｜概念验证**<br>
苹果设备可通过 USB 把视频或屏幕画面送进眼镜。需要搭配 PC Display，尚未核实到正式安装包。

**N3 · PC Display｜修复已合入**<br>
视频通道被占用时，插件现在能及时退出，避免一直占着资源。修复已在真机上测过，仍待发版。

### 📡 数字图传

**P1 AIO、P1 Air · fpvOS｜测试版已发布**<br>
两款天空端各有独立固件。上游称已修正自动带宽卡在窄频的问题，N3 搭配 P1 AIO 断线重连后的卡顿仍待复飞。

**VR04 HD + Meteor75 Pro P1 · fpvOS｜收到故障反馈**<br>
一名用户在近距离解锁、稍加油门后反复断图。上游请他更新两端再测，原因尚未确定。

**Ascent Nexus X5、GT Pro 4W、Draco A2 Pro Air · fpvOS｜测试版已发布**<br>
两轮更新加入了三款天空端，其中 Nexus X5 和 Draco A2 Pro Air 仍属实验支持。

**Ascent VRX Pro · fpvOS｜测试版已发布**<br>
现在可以单独安装、更新和移除 AR 游戏。升级到这版仍需重写存储卡，先备份录像。

**Goggles 3 + Walksnail Moonlight · open-avatar｜地面测试**<br>
新版本在干扰下丢失的画面数据更少，遮挡后也能更快恢复。靠近路由器时画面细节仍会下降，尚未实飞。

**Goggles 2 + Caddx Ascent HD｜实验阶段**<br>
研究者用眼镜内置接收器看到了实时画面，但仍有花屏和中断。公开代码不完整，项目明确禁止用于飞行。

**N3 + OpenIPC｜仅限静止台架**<br>
新版调整了画面缓冲，修正了录像回放变慢的问题。禁止飞行，测试前先备份可能被覆盖的“找飞机”录像。

### 📺 模拟图传

**N3（1500 固件）· Analog｜已发布并复测**<br>
新版重新启用了天线放大器，同一机位测得的信号明显增强。弱信号下的实飞表现仍待验证。

**N3（0900 固件）· Analog｜已发布**<br>
这个固件有单独的修复包。作者在同一副眼镜上复测，模拟画面能正常启动，也能切回数字图传。

**Goggles 2 · Analog｜地面测试**<br>
开发分支改进了画面缩放，真机连续收图两分钟，期间未发现残缺画面。尚未发布安装包。

**P1 HD VRX Nano、VR04 HD · fpvOS｜地面测试**<br>
测试版可以用内置接收器看模拟图传，默认关闭且不能录像。现有台架记录只确认了 Nano 和普通版 VR04 HD，Nano 需要散热。

### 📱 网卡接收

**三星 Galaxy M21 · 内置 Wi-Fi｜地面测试**<br>
手机能直接接收模拟和 HDZero 画面，还能自动切换。只测过一台指定系统的手机，需要更换内核。

**初代 Nintendo Switch · 内置 Wi-Fi｜地面测试**<br>
改装后的主机在室内收到了彩色模拟画面。只测了几分钟，弱信号表现和接收距离还不清楚。

**安卓手机 + 外接网卡 · fpvDROID｜开发中**<br>
网卡直收 fpvOS 图传的提案已关闭，未合入主线。作者会在自己的分支继续开发。

### 🎮 遥控与联动

**Goggles 3 + USB 摇杆 · RC Bridge｜地面测试**<br>
摇杆静置超过六分钟，眼镜没有休眠，USB 也没有断开。N3 上的防休眠效果仍待实机验证。

**Ascent VRX Pro 等接收端 + 遥控器 · fpvOS｜测试版已发布**<br>
飞行器未解锁时，可以用摇杆操作接收端菜单。功能默认关闭，需要同步更新天空端和地面端。

[技术详报](https://cyrilluce.github.io/dji-fpv-daily/daily/2027-01-02/#details) · [兼容性矩阵](https://cyrilluce.github.io/dji-fpv-daily/matrix/)

[查看完整兼容表、测试条件和原始出处 →](daily/2027-01-02/README.md)

## 如何使用

- [网站与数据维护说明](tools/README.md) · [兼容矩阵数据](docs/compatibility.json)
- 分享本页，读者始终看到最近一期。分享日期目录，读者会打开指定日期的内容。
- [阶段总结](summary.md)按用途整理当前结论。历史日报保留当期的版本范围和证据，后续更正注明日期。
- [日报 Skill](skills/dji-fpv-daily/SKILL.md) 包含检索、核对与编排流程。可在本仓库中让 Codex 读取该文件，或把整个 [dji-fpv-daily](skills/dji-fpv-daily/) 目录放到本地技能目录。安装技能本身不会创建定时任务或授权推送。

本项目是独立社区资料汇编，与 DJI 及各项目维护者无隶属关系。测试结论归原始来源，实验功能的可靠性请以对应机型和版本的验证为准。
