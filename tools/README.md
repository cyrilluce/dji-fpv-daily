# 网站与兼容矩阵维护

[网站](https://cyrilluce.github.io/dji-fpv-daily/) · [在线矩阵](https://cyrilluce.github.io/dji-fpv-daily/matrix/) · [日报索引](../daily/README.md)

## 数据模型

只维护一份[版本记录](../docs/compatibility.json)。每行的身份由下列前两层共同确定，不能用核对日期或数组下标标识版本。

| 层次 | 区分依据 | 合并规则 |
|---|---|---|
| 方案 | 地面硬件、软件平台、MOD、天空端、接收路径 | 交叉表每个方案显示一个色块。遥控和图传分开 |
| 版本 | 地面固件或主机环境、平台版本、插件或应用版本、天空端固件或制式 | 其中一项不同就另建记录。筛选先作用于版本，随后对匹配结果分组 |
| 证据 | 主来源及补充报告、实测阶段、延迟 | 同版同配置补来源，保留反例。版号未知的实飞单列，不能挂在当前包上 |

[构建器](site.py) 中的 `SCHEME`、`VERSION` 定义这些字段。分组键、展示优先级和延迟口径由构建器传给页面，避免在两端维护两套定义。

## 更新一条组合

浏览器用同一组数据生成筛选器、记录数、列表、交叉表和证据弹窗。无需手写网页或重新生成表格。更新日期仅代表该记录最近一次核查时间。

| 字段 | 内容 |
|---|---|
| hardware / software / firmware | 地面硬件、软件平台、固件或主机环境 |
| softwareVersion（选填） | 平台版本，例如 Visor Core。DJI 原厂固件只填 firmware，插件版本只填 build。版本未知不从其他评测推算 |
| mod / build | 插件与对应版本。独立应用的版本写在 build，无插件填 null |
| air / airFirmware | 天空端准确型号、固件或制式。未知写「未注明」 |
| kind | 图传、网卡、遥控。桥接遥控和视频接收分别核实 |
| release / status | 软件发布阶段与证据等级分别记录 |
| note / source / checked | 实测条件、限制或失败表现，公开 HTTPS 证据链接，核查日期 YYYY-MM-DD |
| reports（选填） | 补充来源列表。每条含 title 和 HTTPS source，标题指出它补充的证据。同一链接只收一次 |
| highlight（选填） | 代表记录的用途。同一方案内每种用途至多一条。新版本接替时移走旧标记，保留旧记录 |
| stability（选填） | 有更具体证据时填写实飞稳定性阶段，原始依据写在 note 和 source |
| latency（选填） | 测量口径 type、带单位的结果 result、测试细节 test。若延迟证据不同于主来源，另填 source |

状态采用「官方支持」「项目支持」「作者验证」「台架出图」「实飞记录」「实测异常」「待验证」「已移除」。同一组合有新证据时修订该行。不同固件、插件版本、板型或天空端各建一行，必要时将旧版本标作历史。项目声称跨品牌互通时用「项目支持」，没有逐对实测的依据不得升级。未收录的组合留空，无法判断时不推断不兼容。

## 交叉表如何选代表版本

1. 先选有「实飞稳定」证据的版本，再按 `highlight` 的「最新发布」「插件稳定版」「修复版」「同场对照」顺序选择。没有标记时保持录入顺序。不会把分支名、核对日或版本号当成发布时间。
2. 「最新发布」需有发布页依据。「插件稳定版」表示发布通道。选「同场对照」要有相应测量和明确的版本号。只有同一测法与场景的对照结果才进入跨版本摘要，始终附带版号。不同测法不选“最快”。
3. 色块主状态来自代表记录，历史实飞和异常单独提示。悬停看摘要，点击看各版本并展开原始证据。列表保留每一行。

## 如何判读稳定性和延迟

- 发布包、项目自称稳定、官方兼容都不足以判断实飞可靠性。默认将台架出图标为「仅台架」，实飞记录标为「单方试飞」，实测异常标为「已知异常」，已移除标为「不适用」，其余为「未评估」。无需给每行填默认值。
- 台架行可细分为「连续台架」「修复待复测」。实飞行可细分为「短飞验证」「独立试飞」「多方试飞」「实飞稳定」。记录谁测的、架次和时长、信号条件、掉帧、冻结、重锁、温度和录像影响。单个外部评测记独立试飞。多方试飞仍需核对配置和复现条件。
- 「实飞稳定」要求同一硬件、版本和链路有多方反复实飞，能核查连续运行和弱信号恢复，且没有未解决的严重断图、冻结或重启报告。写明适用条件和独立来源。出现相反证据要复核并降级，不用打分。修复包单列，复测前保留旧版异常。
- 延迟分「端到端」「首像素」「相对差值」「机内计时」「局部耗时」「官方标称」。端到端要求外部测量光源或场景变化到屏幕显示。每条选一个主要结果，其他档位放入 test。写清参照物、测量起止点、工具、信号及显示模式、样本和分布，区分均值、中位、分位、最差和最低。没有数据时省略 latency，恢复用时写在 note。
- [只看端到端](https://cyrilluce.github.io/dji-fpv-daily/matrix/?timing=端到端) · [查看实测异常及修复复测](https://cyrilluce.github.io/dji-fpv-daily/matrix/?stability=已知异常&stability=修复待复测)。延迟受相机、刷新率和设置影响，不作跨设备排行榜。

## 网站维护

首页速查、筛选选项和交叉表共用 [site.js](../docs/assets/site.js) 的硬件与天空端顺序。列表按硬件和天空端排列，DJI 原厂天空端与整机统一放在末组。新增型号无需手动排序也会显示。调整顺序时编辑 `hardwareOrder`、`airOrder` 和 `djiAir`，然后重新生成网站。

默认打开交叉表。选择列表后分享链接会带上 `view=list`，原有 `view=grid` 链接仍可用。七栏均支持多选，栏内取并集，跨栏取交集。分享链接按表单规则重复参数名，[示例](https://cyrilluce.github.io/dji-fpv-daily/matrix/?hardware=DJI+Goggles+N3&hardware=DJI+Goggles+3&air=P1+AIO&air=Ascent+Lite%2B&view=grid)可对比两款眼镜和两款天空端。交叉表只按地面硬件分行、天空端分列。同格内按软件、MOD 和接收路径分别展示。

[theme.css](../docs/assets/theme.css) 集中定义配色，随系统主题实时切换。[site.css](../docs/assets/site.css) 使用语义变量，列表、交叉表、图例和详情共用一套状态样式。页面与脚本只传递状态名称。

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

修改校验或采集脚本后运行 `python3 -m unittest discover -s tools`。修改筛选或主题后，可在上述本地服务运行时用另一个终端执行 `node tools/check-matrix.cjs`。这项可选检查需要 Node.js、Playwright 和 Chrome。

群聊版首行写日期和北京时间，空行分隔，消息用一句短标题加句号和正文，末行写当期网站的完整 URL。首页展示每条消息的首句，归档可按日期或消息内容检索。每日事件表按「时间、事件、来源」三列记录，同一事件多个来源放在同一行。RSS 提供最近 30 期。

设计参考 [AIHOT](https://github.com/KKKKhazix/AIHOT) 的同一事件合并与每日精选，以及 [NewsNow](https://github.com/newsnext/newsnow) 的多来源速览。此网站独立实现，按实际兼容性变化、可复现实测与故障影响选题。
