# 网站与兼容矩阵维护

[网站](https://cyrilluce.github.io/dji-fpv-daily/) · [在线矩阵](https://cyrilluce.github.io/dji-fpv-daily/matrix/) · [日报索引](../daily/README.md)

## 更新一条组合

只需编辑 [docs/compatibility.json](../docs/compatibility.json)。每项记录对应一个明确组合，浏览器用同一组数据生成筛选器、记录数、列表、交叉表和证据弹窗。无需手写网页或重新生成表格。更新日期仅代表该记录最近一次核查时间。

| 字段 | 内容 |
|---|---|
| hardware / software / firmware | 地面硬件、软件平台、固件或主机环境 |
| mod / build | 插件与对应版本。独立应用的版本写在 build，无插件填 null |
| air / airFirmware | 天空端准确型号、固件或制式。未知写「未注明」 |
| kind | 图传、网卡、遥控。桥接遥控和视频接收分别核实 |
| release / status | 软件发布阶段与证据等级分别记录 |
| note / source / checked | 实测条件、限制或失败表现，公开 HTTPS 证据链接，核查日期 YYYY-MM-DD |

状态采用「官方支持」「项目支持」「作者验证」「台架出图」「实飞记录」「实测异常」「待验证」「已移除」。同一组合有新证据时修订该行。不同固件、插件版本、板型或天空端各建一行，必要时将旧版本标作历史。项目声称跨品牌互通时用「项目支持」，没有逐对实测的依据不得升级。未收录的组合留空，无法判断时不推断不兼容。

## 网站维护

首页速查、筛选选项和交叉表共用 [site.js](../docs/assets/site.js) 的硬件与天空端顺序。列表按硬件和天空端排列，DJI 原厂天空端与整机统一放在末组。新增型号无需手动排序也会显示。调整顺序时编辑 `hardwareOrder`、`airOrder` 和 `djiAir`，然后重新生成网站。

五栏均支持多选，栏内取并集，跨栏取交集。分享链接按表单规则重复参数名，[示例](https://cyrilluce.github.io/dji-fpv-daily/matrix/?hardware=DJI+Goggles+N3&hardware=DJI+Goggles+3&air=P1+AIO&air=Ascent+Lite%2B&view=grid)可对比两款眼镜和两款天空端。交叉表只按地面硬件分行、天空端分列。同格内每条记录独立显示接收路径、软件、MOD 和已知版本，按验证状态着色。点击任一色块即可查看该条证据。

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

修改筛选或主题后，可在上述本地服务运行时用另一个终端执行 `node tools/check-matrix.cjs`。这项可选检查需要 Node.js、Playwright 和 Chrome。

群聊版首行写日期和北京时间，空行分隔，消息用一句短标题加句号和正文，末行写当期网站的完整 URL。首页展示每条消息的首句，归档可按日期或消息内容检索。每日事件表按「时间、事件、来源」三列记录，同一事件多个来源放在同一行。RSS 提供最近 30 期。

设计参考 [AIHOT](https://github.com/KKKKhazix/AIHOT) 的同一事件合并与每日精选，以及 [NewsNow](https://github.com/newsnext/newsnow) 的多来源速览。此网站独立实现，按实际兼容性变化、可复现实测与故障影响选题。
