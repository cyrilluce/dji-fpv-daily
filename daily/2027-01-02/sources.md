# 1 月 2 日公开动态

2027-01-02 · 北京时间 2027 年 1 月 1 日 21:02 至 1 月 2 日 13:09　｜　[技术详报](README.md) · [可复制速览](brief.txt)

按发布、提交、讨论或编辑时间列出。仓库创建时间只说明公开线索，测试可能更早。同一测试在多处出现时合并列出。

## 1 月 1 日夜间

| 时间 | 公开事件 | 证据 |
|---|---|---|
| 1 月 1 日 21:03 | fpvDROID 接收 fpvOS 的提案关闭，未合入。次日 09:57 作者说明后续计划。 | [#220](https://github.com/Auburn/fpvDROID/pull/220) · [作者回复](https://github.com/Auburn/fpvDROID/pull/220#issuecomment-8296253223) |
| 1 月 1 日 21:42 | N3 0900，OpenIPC 0.4.22 两次实际断电、主动切频回放和两轮 30 分钟台架。 | [台架报告](https://github.com/xixiha5230/tinkerglass-mod-openipc/blob/9982f1a9f07d1e3d326dab1e16037c170b153846/docs/bench-v0.4.22.zh-CN.md) |
| 1 月 1 日 23:04 | OpenIPC 0.4.23 加入录像 OSD 和切频确认。 | [发布说明](https://github.com/xixiha5230/tinkerglass-mod-openipc/releases/tag/v0.4.23) |
| 1 月 1 日 23:29 | HaloOS Core 创建仓库，次日 02:03 的说明列明源码范围。 | [项目](https://github.com/shambler123/HaloOS-Core) · [对应说明](https://github.com/shambler123/HaloOS-Core/blob/19090aade4eb398b41044f349bf59669f7816fce/README.md) |
| 1 月 1 日 23:59 | Draco VRX 刷写支持合入 next，次日补查 Companion 和 B04 双槽回退。 | [固件](https://github.com/gehee/fpvOS/pull/78) · [工具](https://github.com/gehee/fpvOS_companion/pull/7) · [地测](https://github.com/gehee/fpvOS_companion/pull/7#issuecomment-8293610264) · [合入说明](https://github.com/gehee/fpvOS_companion/pull/7#issuecomment-8298036649) |

## 1 月 2 日

| 时间 | 公开事件 | 证据 |
|---|---|---|
| 00:22–03:22 | N3 1500 四路放大器修复，01:36 发布。三组读数的构建和机位分开。 | [旧故障](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/108) · [修复](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/110) · [zoladkow](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/108#issuecomment-8285503815) · [发布包](https://github.com/tinkerglass-org/tinkerglass-mod-analog/releases/tag/v0.11.1) · [helmos 测试版](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/108#issuecomment-8287286778) · [LAP87 发布包](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/108#issuecomment-8288974841) |
| 00:27–11:31 | VR04 HD 普通版配 Meteor75 Pro P1 解锁断图，08:22 编辑反馈，等待两端更新复测。 | [配置](https://github.com/gehee/fpvOS/issues/85) · [现象](https://github.com/gehee/fpvOS/issues/85#issuecomment-8294141316) · [上游回复](https://github.com/gehee/fpvOS/issues/85#issuecomment-8297883260) |
| 00:51–01:35 | N3 0900 修正启动路径，01:19 发包。两处回复为同次复测。 | [改动](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/111) · [发布包](https://github.com/tinkerglass-org/tinkerglass-mod-analog/releases/tag/v0.10.1) · [主仓](https://github.com/tinkerglass-org/tinkerglass/issues/398#issuecomment-8286893101) · [插件仓](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/107#issuecomment-8286892652) |
| 01:06–01:13 | fpvOS 两个预发布，增三款天空端和 AR 功能，P1 Air 与 AIO 分包。 | [2026.12.beta2](https://github.com/gehee/fpvOS/releases/tag/2026.12.beta2) · [2027.1.beta1](https://github.com/gehee/fpvOS/releases/tag/2027.1.beta1) · [P1 AIO](https://github.com/gehee/fpvOS/issues/36#issuecomment-8298067382) · [设备支持](https://github.com/gehee/fpvOS/issues/21#issuecomment-8298063615) |
| 01:35 | G3 启停声音插件 0.2.1 发布，实测未注明版本。 | [发布](https://github.com/gerdluthe/tinkerglass-mod-rotor-spool-up/releases/tag/v0.2.1) · [实测范围](https://github.com/gerdluthe/tinkerglass-mod-rotor-spool-up/blob/c1ec9b70941975e8572ad009c3ebd2a5da40293a/README.md) |
| 01:41–01:53 | G3 三项开发提案，另有第二个同频天空端的模拟干扰反馈。 | [构建](https://github.com/gehee/fpvOS/pull/86) · [界面](https://github.com/gehee/kestrel-gnd/pull/67) · [布局](https://github.com/gehee/fpvOS_companion/pull/10) · [模拟](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/59) |
| 02:19 | OpenIPC 0.4.24，录像帧率与缓冲调整。 | [发包和测试](https://github.com/xixiha5230/tinkerglass-mod-openipc/releases/tag/v0.4.24) |
| 02:33–05:55 | 初代 Switch 内置接收 NTSC，秒表估算约 20 ms。 | [测试范围](https://github.com/r-u-t-r-A/nintenDONT-fly-with-this/blob/e21974c182f11780bb81705eea5c25066fdeb019/README.md) · [共用原帖](https://www.reddit.com/r/fpv/comments/1yz4ds7/now_everything_is_a_analog_fpv_receiver/) · [计时](https://www.reddit.com/r/fpv/comments/1yz4ds7/comment/19v0slxry5p2d/) |
| 02:43–05:10 | P1 Nano VRX 插拔补丁及两款接收器的 USB 视频测试。 | [插拔](https://github.com/gehee/fpvOS/pull/87) · [视频](https://github.com/gehee/fpvOS/pull/80#issuecomment-8291019091) |
| 04:10–05:23 | N3 1500 仅离线播放草案；G3 open-avatar 0.9.4 有地测。 | [N3](https://github.com/Rockthecasbahh/open-avatar/pull/1) · [G3](https://github.com/Rockthecasbahh/open-avatar/releases/tag/v0.9.4) · [限制](https://github.com/Rockthecasbahh/open-avatar/blob/234f181db17df51622f63b30d0c200c6a4f7f9df/README.md) |
| 05:05–07:48 | Sky Canyon 演示帖及 Dogfight 0.1.0，未计实飞。 | [演示](https://www.reddit.com/r/fpv/comments/1yz4tri/arfpv_for_fpvos_sky_canyon_mod/) · [发布](https://github.com/abdukir/fpvOS_mod_ar_dogfight/releases/tag/v0.1.0) · [模拟检查](https://github.com/abdukir/fpvOS_mod_ar_dogfight/blob/c44a49ed981d727ac1a49b81e7f15d3107763b5f/README.md) |
| 05:57、11:42 | fpvOS 模拟适配声明覆盖多个型号，实际台架只确认 Nano 和普通 VR04 HD。 | [板型](https://github.com/gehee/fpvOS/issues/31#issuecomment-8291885844) · [上游说明](https://github.com/gehee/fpvOS/issues/31#issuecomment-8298065841) · [早期实测](https://github.com/gehee/fpvOS/pull/81) |
| 06:06、08:25 | G3 Portal 两版，登录控制与插件页的权限分开。 | [0.3.2](https://github.com/tinkerglass-org/tinkerglass-mod-portal/releases/tag/v0.3.2) · [0.3.3](https://github.com/tinkerglass-org/tinkerglass-mod-portal/releases/tag/v0.3.3) · [控制范围](https://github.com/tinkerglass-org/tinkerglass-mod-portal/blob/006e9fbd96cf97d95dd39923acc0a027ad3e8afd/README.md) |
| 06:15、06:51 | Radxa 发送 PAL，RTL8812BU 接收。 | [发射测试](https://github.com/snokvist/waybeam-sdr/pull/144) · [复测](https://github.com/snokvist/waybeam-sdr/pull/146) |
| 06:19–06:57 | PC Display 占用退出、启动断连两项合入。 | [真机](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/9#issuecomment-8292306195) · [#9](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/9) · [#5](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/5) · [待测](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/5#discussion_r5119365366) · [0.9.1 提案](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/27) |
| 06:36–11:11 | Galaxy M21 新仓，NTSC 与 HDZero 各有室内地测。 | [项目](https://github.com/bananafan2015/m21) · [实测](https://github.com/bananafan2015/m21/blob/7f20a2476ba76f13132903bbd39068d0aaa15fab/README.md) · [型号限制](https://www.reddit.com/r/fpv/comments/1yz4ds7/comment/19v0vzhs8ef50/) |
| 06:55 | fpvDROID HDZero 数据重放结果有得有失。另有测量口径与手机插接反馈。 | [#245](https://github.com/Auburn/fpvDROID/pull/245#issuecomment-8292965153) · [首像素](https://github.com/Auburn/fpvDROID/pull/249#issuecomment-8286481489) · [S24 FE](https://github.com/Auburn/fpvDROID/issues/218#issuecomment-8289466552) |
| 07:47 | G2 接收 Ascent HD 研究公开，实测来自旧完整系统。 | [项目](https://github.com/abdukir/g2-ascent-research) · [运行限制](https://github.com/abdukir/g2-ascent-research/blob/0cc965bf96ec0c05bd8f22f5ae58a91c5dfc3456/README.md) · [证据分类](https://github.com/abdukir/g2-ascent-research/blob/0cc965bf96ec0c05bd8f22f5ae58a91c5dfc3456/docs/README.md) |
| 08:18–08:48 | PC Display 立体调试流黑屏与拒绝立体模式的地测。 | [#23](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/23#issuecomment-8294493342) · [#28](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/28) |
| 08:40 | iFlyView 眼镜端仓库创建，iOS 经 USB 送画面。 | [项目](https://github.com/tfourj/tinkerglass-mod-iflyview) · [概念验证](https://github.com/tfourj/tinkerglass-mod-iflyview/blob/735b37d5f3b847524dac95c14bbc81a6ed6f7402/README.md) |
| 08:51–13:00 | G2 辅助接收分支的亮度与缩放调整，模拟器检查另列。 | [前版](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/109#issuecomment-8295110661) · [30 秒](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/109#issuecomment-8296940023) · [120 秒](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/109#issuecomment-8297605628) · [模拟器](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/109#issuecomment-8299347964) |
| 10:15–12:36 | Draco Lite 两种原厂版本安装回退，10:51、11:07 合入。Pro B04 两帖同一次重测。 | [Lite](https://github.com/gehee/fpvOS/pull/82#issuecomment-8296563269) · [配套测试](https://github.com/gehee/fpvOS_companion/pull/9#issuecomment-8296544248) · [固件合入](https://github.com/gehee/fpvOS/pull/82) · [工具合入](https://github.com/gehee/fpvOS_companion/pull/9) · [后续待测](https://github.com/gehee/fpvOS/pull/82#issuecomment-8298036092) · [Pro](https://github.com/gehee/fpvOS/pull/88#issuecomment-8298975777) · [工具](https://github.com/gehee/fpvOS_companion/pull/12#issuecomment-8298972907) |
| 10:37 | G3 USB SDR 项目文档仅列计划。 | [设计阶段](https://github.com/earlynerd/tinkerglass-mod-sdr/blob/094b9f5a524be901f9e13e2a6a6bba52bfc37e73/README.md) |
| 11:31 | P1 自动带宽、解码停顿及 VR04 HD Pro 等问题待复测。 | [5 MHz](https://github.com/gehee/fpvOS/issues/45#issuecomment-8297876332) · [解码停顿](https://github.com/gehee/fpvOS/issues/46#issuecomment-8297877203) · [黑屏](https://github.com/gehee/fpvOS/issues/29#issuecomment-8297871949) · [内存](https://github.com/gehee/fpvOS/issues/33#issuecomment-8297873682) · [HDMI](https://github.com/gehee/fpvOS/issues/67#issuecomment-8297882322) · [录像](https://github.com/gehee/fpvOS/issues/43#issuecomment-8297874553) · [Lite 安装](https://github.com/gehee/fpvOS/issues/32#issuecomment-8297872840) · [N3 历史实飞](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31#issuecomment-8258769499) |
| 11:43 | fpvOS 未解锁时的菜单操控和解锁启录分开。 | [摇杆](https://github.com/gehee/fpvOS/issues/39#issuecomment-8298069140) · [录像](https://github.com/gehee/fpvOS/issues/38#issuecomment-8298068295) |
| 12:15 | OpenN3Display 合入 dev，旧冻结问题仍待复飞。 | [合入](https://github.com/nitinbngowda/OpenN3Display/pull/93) · [旧反馈](https://github.com/nitinbngowda/OpenN3Display/issues/81) |
| 12:54–12:58 | RC Bridge 进入 next，G3 静置测试不外推至 N3。 | [#3](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/pull/3) · [G3 复测](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/pull/3#issuecomment-8299314716) |

## 截稿后网页快照

| 时间 | 公开页面所见 | 证据 |
|---|---|---|
| 快照 14:59 | Analog 0.10.1 对应 N3 0900，0.11.1 对应 N3 1500，另列 G3 1600。Portal 和 open-avatar 列 G3 1600。 | [目录](https://api.tinkerglass.org/repos) |
| 快照 15:06–15:07 | 正式站和开发站均有连接入口。HaloOS 安装器 0.9.206，页面有访问码栏，未接设备验证。 | [正式站](https://tinkerglass.org/app/) · [开发站](https://dev.tinkerglass.org/app/) · [安装器](https://halo.racecopter.io/installer.html) |
| 快照 15:06 | BETAFPV P1 AIO 原厂天空端 2.1.2，地面端 2.1.3，共包说明未含 Nano。 | [商品页](https://betafpv.com/products/matrix-1s-brushless-flight-controller-aio-p1-hd-vtx) · [地面固件](https://support.betafpv.com/hc/en-us/articles/62272625211289-Firmware-for-P1-Ground-Station) |
| 快照 15:07 | Visor 列 G3 1600，Core 和插件分别更新，新版号及 IntoFPV 专帖末页未核。 | [支持](https://visor.technology/#wiki/getting-started/installing-visor) · [市场](https://visor.technology/#market) · [更新](https://visor.technology/#wiki/using-visor/updates) · [讨论](https://intofpv.com/t-dji-goggles-3-on-analog) |
| 快照 15:10 | Analog 0.11.1 文档仍将 G3 1600 标为稳定。 | [适用范围](https://github.com/tinkerglass-org/tinkerglass-mod-analog/blob/v0.11.1/README.md) |

另核对 [2026.12.beta2 硬件表](https://github.com/gehee/fpvOS/blob/2026.12.beta2/docs/HARDWARE.md)与 [2027.1.beta1 硬件表](https://github.com/gehee/fpvOS/blob/2027.1.beta1/docs/HARDWARE.md)。后者的 Draco A2 Pro Air 栏仍称没有发布镜像。[发布附件列表](https://github.com/gehee/fpvOS/releases/tag/2027.1.beta1)已有 fpvos-draco-air-2027.1.beta1.fwu，上传于北京时间 01:11。仅核对文件记录。

## 采集边界

上期全渠道截止后已有 Reddit 与厂商页面补录，这些内容未按新事件重计。本次回看到 12 月 31 日 21:02。52 个清单仓库中首轮失败的 6 个已补查，另查 4 个相关仓库，两轮共 546 条候选，增量窗口 254 条，包含重复提交和讨论活动。24 个活跃仓库补查分页，未穷尽分支、评审、附件和编辑历史。

Reddit 分别搜帖和评论，核对 54 个候选串，40 个比对节点数，另 14 个按增量筛选。以下按“页面标注 / 读到节点”列示，不能据此补算评论或航次。

- [眼镜改装对照](https://www.reddit.com/r/fpv/comments/1yypzni/thought_you_guys_would_find_this_interesting/)　18 / 17
- [Walksnail 与 G3](https://www.reddit.com/r/fpv/comments/1yxqbwh/walksnail_avatar_on_dji_g3_one_goggles_to_rule/)　36 / 35
- [为模拟图传选购 DJI](https://www.reddit.com/r/fpv/comments/1ywflkm/buying_dji_for_analog_specifically/)　37 / 36
- [Visor 模拟测试视频](https://www.reddit.com/r/fpv/comments/1ybs0e0/dji_goggles_3_visor_analog_input_plugin_test_video/)　56 / 58

部分折叠、编辑记录及视频未核，未覆盖私群。X、YouTube、哔哩哔哩和大疆社区定向检索未确认能明确归入新版本的独立实飞。
