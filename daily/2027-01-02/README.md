# DJI 眼镜与开放 FPV 日报 · 详报

第 003 期 · 2027 年 1 月 2 日 · 北京时间 2027 年 1 月 1 日 21:02 至 1 月 2 日 13:09

[群聊速览](brief.txt) · [今日事件与原始出处](sources.md) · [历期日报](../README.md) · [阶段总结](../../summary.md)

**N3 模拟图传分固件修复，fpvOS 新增三款天空端**

向前回看一天，排除上一期已经补录的内容。下文把截稿后的网页快照单列。此次没有核实到能明确归属新版本的独立实飞。

## 01　眼镜与插件

### N3 两个固件该用哪个包

在 **01.00.1500** 上，[Analog v0.11.0 没有打开四路天线的外置放大器](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/110)。01:36 发布的 [v0.11.1](https://github.com/tinkerglass-org/tinkerglass-mod-analog/releases/tag/v0.11.1) 重新启用了它们。最有参考价值的是[同一机位更换 GitHub 发布包的对照](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/108#issuecomment-8288974841)。LAP87 用 TinkerGlass 0.5.0-dev-5eb96739、R1（5658 MHz）、20 MHz、四天线合并和 NTSC 测试，信号读数中位数从 −82 dB 升至 −59 dB。两次均未见接收模块重启、解码丢失或环形缓冲丢失。发射功率未记录，不能据此推算飞行距离。

另两份数据只作交叉印证。[zoladkow](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/108#issuecomment-8285503815) 报告原位读数约从 −58 升至 −34 dB。[helmos](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/108#issuecomment-8287286778) 在 5865 MHz、20 MHz 下测的是测试构建，中位数从 −70 升至 −41.5 dB。三组对照分别保留。[旧版低功率下的反例](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/108)仍有参考价值，新包还缺弱信号实飞。

**01.00.0900** 应选 01:19 发布的 [v0.10.1](https://github.com/tinkerglass-org/tinkerglass-mod-analog/releases/tag/v0.10.1)。作者在同一副眼镜上复现 v0.10.0 启动不出图，[修复后可以出图并切回数字模式](https://github.com/tinkerglass-org/tinkerglass/issues/398#issuecomment-8286893101)。[另一帖](https://github.com/tinkerglass-org/tinkerglass-mod-analog/issues/107#issuecomment-8286892652)记录的是同一次验证。过去装过测试 ZIP 或自编包的 0900 用户需在应用中手选一次 v0.10.1，不能只等自动更新。[这次修复](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/111)仅针对 Analog，不能扩大到 fpvOS。Goggles 3 1600 [没有新增功能](https://github.com/tinkerglass-org/tinkerglass-mod-analog/releases/tag/v0.11.1)，也未核实到本轮新包的实飞。

Goggles 2 的 Analog 移植仍在 [#109 分支](https://github.com/tinkerglass-org/tinkerglass-mod-analog/pull/109#issuecomment-8297605628)。bb89ed6 调整亮度缩放，真机连续测试 120 秒，约 59.87 场/秒，未见残缺场或失败。离线模型的 15.34–15.44 毫秒是估算值，相机到屏幕的延迟仍待实测。

### 眼镜系统、投屏与控制

[HaloOS Core](https://github.com/shambler123/HaloOS-Core) 公布了 Goggles 2 原厂 v01.15 与 Integra v01.11 对应的[核心源码](https://github.com/shambler123/HaloOS-Core/blob/19090aade4eb398b41044f349bf59669f7816fce/README.md)，未包含模拟射频镜像和配套客户端。安装器版本和访问条件见文末快照。

Portal [v0.3.2](https://github.com/tinkerglass-org/tinkerglass-mod-portal/releases/tag/v0.3.2)、[v0.3.3](https://github.com/tinkerglass-org/tinkerglass-mod-portal/releases/tag/v0.3.3) 先后发布。[控制登录后可以更改设置](https://github.com/tinkerglass-org/tinkerglass-mod-portal/blob/006e9fbd96cf97d95dd39923acc0a027ad3e8afd/README.md)，甚至在飞行中关机，需限制局域网访问。直播与录像要另装插件。[iFlyView](https://github.com/tfourj/tinkerglass-mod-iflyview/blob/735b37d5f3b847524dac95c14bbc81a6ed6f7402/README.md) 则把 iPhone 或 iPad 的画面送往眼镜，依赖 PC Display。作者称 N3 1500 可达 1080p60，G3 1600 最高 100 帧/秒，目前只有概念验证。

PC Display [#9](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/9) 在 [N3 1500 复测](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/9#issuecomment-8292306195)了视频层已被占用时无法正常退出的问题，修复后约一秒退出，另测 1080p60 持续 18 秒未掉帧。[#5](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/5) 处理启动时断连，真机插拔仍待测。两项已合入主线，[0.9.1](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/27) 仍在提案阶段。Linux 调试构建叠加 [#23](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/23#issuecomment-8294493342) 后普通流正常，立体模式曾黑屏 15 秒，[#28](https://github.com/tinkerglass-org/tinkerglass-mod-pcdisplay/pull/28) 相近构建能拒绝该模式并恢复普通流。问题范围限于上述构建。

[OpenN3Display #93](https://github.com/nitinbngowda/OpenN3Display/pull/93) 已合入 dev，N3 0900 做过真机检查。新增行为需主动开启，默认路径不变，[飞行冻结问题](https://github.com/nitinbngowda/OpenN3Display/issues/81)仍需单独复测。G3 的[启停声音插件](https://github.com/gerdluthe/tinkerglass-mod-rotor-spool-up/releases/tag/v0.2.1)另有发布，[USB SDR](https://github.com/earlynerd/tinkerglass-mod-sdr/blob/094b9f5a524be901f9e13e2a6a6bba52bfc37e73/README.md) 仅有计划。

## 02　数字图传与地面站

### fpvOS 两个测试版的变化

01:06 发布的 [2026.12.beta2](https://github.com/gehee/fpvOS/releases/tag/2026.12.beta2) 加入 Ascent Nexus X5（实验）和 GT Pro 4W，并在 Ascent VRX Pro 上引入 AR 游戏。01:13 的 [2027.1.beta1](https://github.com/gehee/fpvOS/releases/tag/2027.1.beta1) 增加 Draco A2 Pro Air 实验支持，修正 GT Pro 的运动数据来源，支持把 Lite+ 麦克风声音录进录像。VRX Pro 的 AR 游戏改成可单独管理的插件。[Dogfight](https://github.com/abdukir/fpvOS_mod_ar_dogfight/releases/tag/v0.1.0) 另有 ModKit 版本，目前核到[模拟对手检查](https://github.com/abdukir/fpvOS_mod_ar_dogfight/blob/c44a49ed981d727ac1a49b81e7f15d3107763b5f/README.md)。[Sky Canyon 演示视频](https://www.reddit.com/r/fpv/comments/1yz4tri/arfpv_for_fpvos_sky_canyon_mod/)未独立核实，不计为实飞。

两版都有分开的 [P1 AIO](https://github.com/gehee/fpvOS/issues/36#issuecomment-8298067382) 与 P1 Air 固件，不能互换板型。[Companion 按设备选择文件](https://github.com/gehee/fpvOS/releases/tag/2027.1.beta1)。仍在 2026.11 或更早版本的 P1 Air、P1 HD VRX、VR04 眼镜需要先回原厂。[Ascent Lite 和 Lite+](https://github.com/gehee/fpvOS/issues/32#issuecomment-8297872840) 支持从原厂 18.21.x 安装。VRX Pro 本次要重写 microSD 卡，会清空原有内容，之后才支持经 USB 更新。以上发布范围与 DJI 眼镜端插件分开。

**Draco 文件范围。** [同标签硬件表](https://github.com/gehee/fpvOS/blob/2027.1.beta1/docs/HARDWARE.md)仍写着尚无发布镜像，[发布页](https://github.com/gehee/fpvOS/releases/tag/2027.1.beta1)实际列有 Draco Air 的 .fwu 升级文件。不能据此认定另有完整刷机镜像，也不能推断已经实飞。

[P1 自动带宽卡在 5 MHz 的问题](https://github.com/gehee/fpvOS/issues/45#issuecomment-8297876332)，上游称新版已改为每次重连都设定带宽，仍请用户复测。[天空端重启后解码卡约 10 秒](https://github.com/gehee/fpvOS/issues/46#issuecomment-8297877203)是另一项待核问题。两者都不能替代 [N3 + P1 AIO 旧实飞中重连延迟约 937 毫秒尖峰](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/31#issuecomment-8258769499)的复飞验证。P1 AIO 保留原有实验结论。

另一名用户用[普通 VR04 HD（2026.11.beta1）](https://github.com/gehee/fpvOS/issues/85)搭配 [Meteor75 Pro P1](https://github.com/gehee/fpvOS/issues/85#issuecomment-8294141316)，未解锁时图像正常，近距离解锁后略加油门就反复卡顿、断图。未交代是否升空，也未确定天空端板型。[上游请他更新两端后复测](https://github.com/gehee/fpvOS/issues/85#issuecomment-8297883260)，根因仍不清楚。[VR04 HD Pro 的黑屏](https://github.com/gehee/fpvOS/issues/29#issuecomment-8297871949)另有 I²C 修复待验证，不能并为同一故障。

[内置模拟接收](https://github.com/gehee/fpvOS/issues/31#issuecomment-8298065841)在 P1 HD VRX 和 VR04 系列上仍属实验功能。默认关闭，目前不能录像，[发布说明](https://github.com/gehee/fpvOS/releases/tag/2027.1.beta1)仅确认 P1 HD VRX Nano 与普通 VR04 HD 台架，Nano 发热需通风。[其他型号的适配声明](https://github.com/gehee/fpvOS/issues/31#issuecomment-8291885844)不等于完成地测，[先前测试](https://github.com/gehee/fpvOS/pull/81)不重复计算。Ascent VRX Pro 另有模拟解码更新。

### DJI 眼镜直收数字图传

Goggles 3 1600 + Walksnail Moonlight 的 [open-avatar v0.9.4 Alpha](https://github.com/Rockthecasbahh/open-avatar/releases/tag/v0.9.4) 改进抗干扰和遮挡后重新锁定。20 MHz 下 45 秒测试有 99.1% 的图像数据块正确读出，没有超过 60 毫秒的画面停顿。另一组同速率 16-QAM 对照中，丢块率从 4.1% 降至 1.7%。[路由器旁多为 7–9 Mbps](https://github.com/Rockthecasbahh/open-avatar/blob/234f181db17df51622f63b30d0c200c6a4f7f9df/README.md)，保住画面时会损失细节。只做了地面测试。N3 1500 的 [#1 草案](https://github.com/Rockthecasbahh/open-avatar/pull/1)仍在离线播放阶段，早期视频层四组测试不能证明 Avatar GT 无线接收，当前提交也未上机。

[Goggles 2 接收 Ascent HD 的研究项目](https://github.com/abdukir/g2-ascent-research)公开了部分代码。研究者在取得系统权限的眼镜上用[旧完整系统](https://github.com/abdukir/g2-ascent-research/blob/0cc965bf96ec0c05bd8f22f5ae58a91c5dfc3456/README.md)收到了实时画面，屏幕显示 1080p60 并叠加 Kestrel 菜单。另一次双向测试持续约三小时，实际约 27 帧/秒、2.2 Mbps，延迟大且会花屏，每隔几分钟中断，两次自行配对失败。天空端子型号未确认。公开的精简代码无法组成完整接收系统，**项目明确禁止用于飞行**。此记录与 HaloOS 分开。

N3 0900 + OpenIPC 的 [v0.4.22 新增了与发布包哈希一致的台架记录](https://github.com/xixiha5230/tinkerglass-mod-openipc/blob/9982f1a9f07d1e3d326dab1e16037c170b153846/docs/bench-v0.4.22.zh-CN.md)。在 CH161、20 MHz、1080p60 HEVC 下，一次在发射端断电时播完了 27 秒的“找飞机”录像。另一次断电约 10 秒后重新上电，直播自动恢复，从帧计数停止到恢复约 33.5 秒，包含断电和发射端重启。7 次“找飞机”回放均能打开。主动切到无信号频道后，回放途中曾停约 2.5 秒。两轮 30 分钟测试的整段会话中，驱动丢帧计数分别增加 600 和 1080。

[v0.4.23](https://github.com/xixiha5230/tinkerglass-mod-openipc/releases/tag/v0.4.23) 加入录像 OSD 和切频确认，[v0.4.24](https://github.com/xixiha5230/tinkerglass-mod-openipc/releases/tag/v0.4.24) 调整缓冲并修正 60 帧录像回放变慢。诊断构建中，画面入队到提交解码的中位时间从 49.75 降至 36.50 毫秒，只反映眼镜内部这段流程。普通构建只核实到发布前出画与切回 DJI。**仅限静止台架，禁止飞行。** 先备份“找飞机”录像，稳定出画两秒后即使没插卡也可能覆盖上一段。

另有三项 G3 的 [fpvOS 实验构建](https://github.com/gehee/fpvOS/pull/86)、[Kestrel 界面和 AR](https://github.com/gehee/kestrel-gnd/pull/67)、[Companion 的 USB 布局](https://github.com/gehee/fpvOS_companion/pull/10)提案。当前压缩包未在眼镜上验证。[OpenOFDM #59](https://github.com/OpenOFDM/tinkerglass-mod-fpvos/issues/59) 只用人工信号模拟了同频第二天空端在特定条件下干扰回复的情形，暂不能据此判定实机故障。

### 独立接收机与联动

[P1 Nano VRX 的自编分支](https://github.com/gehee/fpvOS/pull/80#issuecomment-8291019091)已测试 USB 视频输出，另有 [#87 插拔补丁](https://github.com/gehee/fpvOS/pull/87)完成地测，Linux 9 次、安卓 1 次，另有 4 次在视频期间恢复至约 30 帧/秒。另一组 VRX Pro + P1 在电脑请求 1080p60 时只能收到约 30 帧/秒，机上录像仍有 60 帧/秒。天空端板型未定，补丁未合并。

[Draco VRX 六种原厂版本的刷写支持](https://github.com/gehee/fpvOS/pull/78)进入 next，[B04 做过双槽回退](https://github.com/gehee/fpvOS_companion/pull/7#issuecomment-8293610264)。Draco Lite B02、LITE+ B01 测过[分支安装和回退](https://github.com/gehee/fpvOS/pull/82#issuecomment-8296563269)，[合入后的追加修改](https://github.com/gehee/fpvOS/pull/82#issuecomment-8298036092)仍待复测。Pro B04 重基后刷写用时 19 秒，[固件](https://github.com/gehee/fpvOS/pull/88#issuecomment-8298975777)与[配套工具](https://github.com/gehee/fpvOS_companion/pull/12#issuecomment-8298972907)两条提案记录同一次测试。这些结果只证明安装或回退流程。

[RC Bridge 的 USB 防休眠改动](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/pull/3)进入 next。维护者在 [G3 1600 上连接 USB 摇杆](https://github.com/Jm9798/tinkerglass-mod-rc_bridge/pull/3#issuecomment-8299314716)，静置超过六分钟，未休眠或断开，退出时正常解除防休眠。N3 0900 上的这项改动还没实测，[上期 TX15 控 Neo 1 的结果和蓝牙问题](../2027-01-01/README.md)仍按原记录。fpvOS 另在接收端加入[未解锁时的摇杆菜单控制](https://github.com/gehee/fpvOS/releases/tag/2026.12.beta2)，默认关闭，[需两端同步升级](https://github.com/gehee/fpvOS/issues/39#issuecomment-8298069140)，不能据此推断新增飞控链路。

## 03　网卡接收与实测

### 用内置 Wi-Fi 或外接网卡收图

[Galaxy M21（SM-M215F）](https://github.com/bananafan2015/m21/blob/7f20a2476ba76f13132903bbd39068d0aaa15fab/README.md)要匹配指定的 Android 12 系统并更换内核。作者在室内用一台手机、两架飞机验证。NTSC 在 R3、25 mW 下运行 11 分钟，每秒 55–60 场。HDZero 在 R1、720p60 下每秒显示 58–59 帧，带飞控 OSD。自动切换约两秒。未测弱信号、飞行或重新打包的内核和模块。PAL 只测了生成信号。

另一项实验用[改装的初代 Nintendo Switch](https://github.com/r-u-t-r-A/nintenDONT-fly-with-this/blob/e21974c182f11780bb81705eea5c25066fdeb019/README.md) 在同一房间接收 25 mW NTSC 彩色画面，每秒约 60 场。[秒表同拍](https://www.reddit.com/r/fpv/comments/1yz4ds7/comment/19v0slxry5p2d/)估算相机到屏幕约 20 毫秒，样本数不详。只测了几分钟，没有真实 PAL 摄像头测试。两个项目均用内置 Wi-Fi，项目文档和[作者的转帖](https://www.reddit.com/r/fpv/comments/1yz4ds7/now_everything_is_a_analog_fpv_receiver/)按同源处理。

安卓手机外接网卡直收 fpvOS 的 [fpvDROID #220](https://github.com/Auburn/fpvDROID/pull/220) 已关闭，[作者称尚未就绪](https://github.com/Auburn/fpvDROID/pull/220#issuecomment-8296253223)，转到自己的分支继续。早期出图地测保留，未明确板型。另一个 HDZero 改动 [#245](https://github.com/Auburn/fpvDROID/pull/245#issuecomment-8292965153) 用实飞数据重放，720p60 双天线、40 毫秒短衰落的破块率从 2.03% 降到 0.49%，间歇弱信号下残留方块反从每帧 43 增至 56。没有新增实飞。[首像素测法](https://github.com/Auburn/fpvDROID/pull/249#issuecomment-8286481489)仍存争议，[Galaxy S24 FE 反向插接问题](https://github.com/Auburn/fpvDROID/issues/218#issuecomment-8289466552)未解。

[waybeam-sdr 的 Radxa Zero 3W](https://github.com/snokvist/waybeam-sdr/pull/144) 此次用内置 AIC8800D80 发射，RTL8812BU 接收。[5805 MHz 最低增益下两轮各 10 秒](https://github.com/snokvist/waybeam-sdr/pull/146)的 PAL 彩色画面未缺行，仍有彩点。Radxa 在这组测试中是发射端，接收能力沿用此前记录。

### 下期优先核对

留意 N3 1500 的低功率实飞、0900 的独立启动复测和 N3 配 P1 AIO 的 5 MHz 重连日志。另查 VR04 HD 解锁断图、N3 防休眠和两种内置 Wi-Fi 方案的弱信号表现。

### 截稿后快照与核查范围

按追踪清单扫描 52 个仓库，首轮解析失败的 6 个已补查，并追查相关仓库和分支，对 24 个活跃仓库补查分页。截稿后约 14:59–15:11 复核到的安装器、目录和厂商网页只作当时快照。

[HaloOS 安装器](https://halo.racecopter.io/installer.html)显示 0.9.206，注明从 0.9.203 起支持插件，页面仍有访问码栏。未接真机核实安装资格，过去的测试不能算作本版验证。[插件目录](https://api.tinkerglass.org/repos)列 Portal 对应 Goggles 3 1600。[Visor 新版号](https://visor.technology/#market)、[IntoFPV 专帖末页](https://intofpv.com/t-dji-goggles-3-on-analog)尚未核实。

Reddit 分别查帖和评论，[4 个讨论串](sources.md)显示总数与实际读取数量不符，编辑历史及折叠内容可能不全。公开论坛、分支、附件和视频没有全部覆盖。X、YouTube、哔哩哔哩及大疆社区定向检索未确认可归到具体新版本的独立实飞。
