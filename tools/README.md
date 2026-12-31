# 网站与兼容矩阵维护

[网站](https://cyrilluce.github.io/dji-fpv-daily/) · [在线矩阵](https://cyrilluce.github.io/dji-fpv-daily/matrix/) · [日报索引](../daily/README.md)

## 数据模型

只维护一份[版本记录](../docs/compatibility.json)。每行的身份由下列前两层共同确定，不能用核对日期或数组下标标识版本。

| 层次 | 区分依据 | 合并规则 |
|---|---|---|
| 方案 | 地面硬件、软件平台、MOD、天空端、功能、接收方式 | 每个方案独立汇总版本、验证状态和修复证据 |
| 版本 | 地面固件或主机环境、平台版本、插件或应用版本、天空端固件或制式 | 其中一项不同就另建记录。筛选先作用于版本，随后对匹配结果分组 |
| 证据 | 主来源及补充报告、实测阶段、延迟 | 同版同配置补来源，保留反例。版号未知的实飞单列，不能挂在当前包上 |

[构建器](site.py) 中的 `SCHEME`、`VERSION` 定义这些字段。构建器把分组键、发布标记顺序和延迟口径传给页面。[matrix.js](../docs/assets/matrix.js) 根据当前筛选结果计算方案状态，数据文件只保存各版本的证据。

## 更新一条组合

浏览器用同一组数据生成筛选器、记录数、列表、交叉表和证据弹窗。无需手写网页或重新生成表格。更新日期仅代表该记录最近一次核查时间。

| 字段 | 内容 |
|---|---|
| hardware / software / firmware | 地面硬件、软件平台、固件或主机环境 |
| softwareVersion（选填） | 平台版本，例如 Visor Core。DJI 原厂固件只填 firmware，插件版本只填 build。版本未知不从其他评测推算 |
| mod / build | 插件与对应版本。独立应用的版本写在 build，无插件填 null |
| air / airFirmware | 天空端准确型号、固件或制式。未知写「未注明」 |
| feature | 功能，填「图传」或「遥控」。看到画面和能用遥控器控制飞机要分别举证 |
| reception | 视频接收方式。图传必填「眼镜直收」「独立接收器」或「网卡接收」。遥控固定填 JSON 的 `null` |
| release / status | 软件发布阶段与证据等级分别记录 |
| note / source / checked | 实测条件、限制或失败表现，公开 HTTPS 证据链接，核查日期 YYYY-MM-DD |
| fixSource（选填） | 仅填在「实测异常」行。修复说明明确针对这次故障时，填同方案内修复版记录的 source。必须能唯一匹配一条实机验证、作者验证或实飞记录。只发新版、合入代码或关闭工单都不足以填写 |
| reports（选填） | 补充来源列表。每条含 title 和 HTTPS source，标题指出它补充的证据。同一链接只收一次 |
| highlight（选填） | 代表记录的用途。同一方案内每种用途至多一条。新版本接替时移走旧标记，保留旧记录 |
| stability（选填） | 有更具体证据时填写实飞稳定性阶段，原始依据写在 note 和 source |
| latency（选填） | 测量口径 type、带单位的结果 result、测试细节 test。若延迟证据不同于主来源，另填 source |

按实际接收视频信号的设备填 `reception`。眼镜用内置射频接收算眼镜直收，外接 VRX 后通过 HDMI 看画面算独立接收器，手机或电脑用 USB 网卡接收算网卡接收。转显、录像和连接细节写进 `note`。同一硬件可有多种接收方式，不按型号或插件名称自动推断。新方式先核实，再更新 [RECEPTIONS](site.py) 和字段约定。

旧数据里的 `kind` 已拆为 `feature` 和 `reception`。原「网卡」归入图传，原「图传」按实际接收设备区分眼镜直收和独立接收器，原「遥控」独立保留。旧筛选链接自动转换，保留原来匹配的范围。

状态采用「官方支持」「项目支持」「作者验证」「实机验证」「实飞记录」「实测异常」「待验证」「已移除」。同一组合有新证据时修订该行。不同固件、插件版本、板型或天空端各建一行，必要时将旧版本标作历史。项目声称跨品牌互通时用「项目支持」，没有逐对实测的依据不得升级。未收录的组合留空，无法判断时不推断不兼容。

## 交叉表如何汇总版本

1. 底色取当前匹配版本中验证程度最高的一条。实飞优先，其次是官方支持、实机验证、作者验证、项目支持。实飞中优先展示实飞稳定、多方试飞、独立试飞等证据。缺少正向证据时，实测异常、已移除优先于待验证。
2. 版本行按 `highlight` 的「最新发布」「插件稳定版」「修复版」「同场对照」顺序选择。同级保持录入顺序。若最佳证据来自另一条记录，单独列出其验证结果和版号。新版仅在真机上收到画面时，保留方案的历史实飞底色，新版仍写「实机验证」。筛选到新版后只计算新版的证据。
3. 「最新发布」需有发布页依据。「插件稳定版」表示发布通道。选「同场对照」要有相应测量和明确的版本号。只有同一测法与场景的对照结果才进入跨版本摘要，始终附带版号。不同测法不选“最快”。悬停看摘要，点击展开各版本证据。
4. 旧故障与 `fixSource` 对应的修复版同时出现在筛选结果时，卡片收起该故障的红色提示。详情和列表仍保留原记录。只筛旧版、没有匹配的修复说明或另有异常时仍标红。修复版尚缺实飞复测时显示「修复待复测」。

## 如何判读稳定性和延迟

- 发布包、项目自称稳定、官方兼容都不足以判断实飞可靠性。「实机验证」指真机已收到画面，该版本和配置尚无实飞记录。默认将实机验证标为「暂无实飞」，实飞记录标为「单方试飞」，实测异常标为「已知异常」，已移除标为「不适用」，其余为「未评估」。无需给每行填默认值。
- 实机验证可细分为「连续运行」「修复待复测」。连续运行需注明时长和测试条件。实飞行可细分为「短飞验证」「独立试飞」「多方试飞」「实飞稳定」。记录谁测的、架次和时长、信号条件、掉帧、冻结、重锁、温度和录像影响。单个外部评测记独立试飞。多方试飞仍需核对配置和复现条件。
- 「实飞稳定」要求同一硬件、版本和链路有多方反复实飞，能核查连续运行和弱信号恢复，且没有未解决的严重断图、冻结或重启报告。写明适用条件和独立来源。出现相反证据要复核并降级，不用打分。修复包单列，复测前保留旧版异常。
- 延迟分「端到端」「首像素」「相对差值」「机内计时」「局部耗时」「官方标称」。端到端要求外部测量光源或场景变化到屏幕显示。每条选一个主要结果，其他档位放入 test。写清参照物、测量起止点、工具、信号及显示模式、样本和分布，区分均值、中位、分位、最差和最低。没有数据时省略 latency，恢复用时写在 note。
- [只看端到端](https://cyrilluce.github.io/dji-fpv-daily/matrix/?timing=端到端) · [查看实测异常及修复复测](https://cyrilluce.github.io/dji-fpv-daily/matrix/?stability=已知异常&stability=修复待复测)。延迟受相机、刷新率和设置影响，不作跨设备排行榜。

## 网站维护

首页速查、筛选选项和交叉表共用 [matrix.js](../docs/assets/matrix.js) 的硬件与天空端顺序。列表按硬件和天空端排列，DJI 原厂天空端与整机统一放在末组。新增型号无需手动排序也会显示。调整顺序时编辑 `hardwareOrder`、`airOrder` 和 `djiAir`，然后重新生成网站。

默认打开交叉表。选择列表后分享链接会带上 `view=list`，原有 `view=grid` 链接仍可用。八个下拉框均支持多选，栏内取并集，跨栏取交集。分享链接按表单规则重复参数名，[示例](https://cyrilluce.github.io/dji-fpv-daily/matrix/?hardware=DJI+Goggles+N3&hardware=DJI+Goggles+3&air=P1+AIO&air=Ascent+Lite%2B&view=grid)可对比两款眼镜和两款天空端。交叉表只按地面硬件分行、天空端分列。同格内按软件、MOD、功能和接收方式分别展示。仅有图传时省略角标。同格有图传和遥控时分别标注，单独分享遥控仍保留“遥控”。同格有多种接收方式时注明各自方式。

功能按钮可切到[图传](https://cyrilluce.github.io/dji-fpv-daily/matrix/?feature=图传)或[遥控](https://cyrilluce.github.io/dji-fpv-daily/matrix/?feature=遥控)。接收方式可多选，例如[网卡接收](https://cyrilluce.github.io/dji-fpv-daily/matrix/?reception=网卡接收)。切到遥控会清空接收方式，选择接收方式会从遥控切回图传。

[site.js](../docs/assets/site.js) 处理筛选、链接和弹窗。每次筛选后，[matrix.js](../docs/assets/matrix.js) 的 `summarize` 统一计算方案数、代表版本、验证状态和异常提示。网页和 [matrix-image.js](../docs/assets/matrix-image.js) 共用同一份交叉表数据，每行对应一种硬件，每格包含零张或多张方案卡片。修改卡片内容只需调整 `matrix.js`，网页和图片各自负责排版。

交叉表有结果时可点「复制矩阵图」。浏览器将完整筛选结果绘制成 PNG，保留主题、图例、核对日和网站地址。剪贴板不可用或权限被拒绝时改为下载。全表较大，群聊分享可先选几款硬件或天空端。

[theme.css](../docs/assets/theme.css) 集中定义配色，随系统主题实时切换。[site.css](../docs/assets/site.css) 使用语义变量，列表、交叉表、图例和详情共用一套状态样式。导出图片沿用页面的实际配色。

修改 CSS 或 JS 后运行 `python3 tools/site.py`，将生成的 HTML 一并提交。构建时按文件内容为每份样式表和脚本生成独立的 `?v=` 版本号。首页和矩阵页加载时会向服务器核对兼容数据是否更新。

## 编报与发布

运行环境需要 Python 3.9+ 和 Pandoc 3.x。先按 [Skill](../skills/dji-fpv-daily/SKILL.md) 更新源文件。在仓库根目录运行以下命令。

```sh
python3 skills/dji-fpv-daily/scripts/edition.py --repo cyrilluce/dji-fpv-daily
python3 tools/site.py
python3 skills/dji-fpv-daily/scripts/edition.py --repo cyrilluce/dji-fpv-daily --check
python3 tools/site.py --check
python3 -m http.server 8090 --directory docs --bind 127.0.0.1
```

用浏览器打开本地服务预览。直接双击 HTML 可能无法加载 JSON。Pages 从 main 分支的 docs 目录发布，保留 .nojekyll。网页和 RSS 从已审校的 Markdown 与群聊文字生成，公网只用静态文件。生成的 HTML 不手改。文章保留原始来源链接和当期兼容表，最新组合以 JSON 为准。

修改校验或采集脚本后运行 `python3 -m unittest discover -s tools`。修改矩阵规则后运行 `node --test tools/test-matrix.js`，仅需 Node.js（已用 Node 24 验证）。要检查筛选、主题和图片导出，在上述本地服务运行时用另一个终端执行 `node tools/check-matrix.cjs`，另需 Playwright 和 Chrome。

群聊版首行写日期和北京时间，空行分隔，消息用一句短标题加句号和正文，末行写当期网站的完整 URL。首页展示每条消息的首句，归档可按日期或消息内容检索。每日事件表按「时间、事件、来源」三列记录，同一事件多个来源放在同一行。RSS 提供最近 30 期。

设计参考 [AIHOT](https://github.com/KKKKhazix/AIHOT) 的同一事件合并与每日精选，以及 [NewsNow](https://github.com/newsnext/newsnow) 的多来源速览。此网站独立实现，按实际兼容性变化、可复现实测与故障影响选题。
