"""Build the latest brief and reverse-chronological archive in a report repository."""
import argparse
from datetime import date
from pathlib import Path
import re
from urllib.parse import unquote, urlparse


def build(root, repo, check):
    owner, project = repo.split("/")
    site = f"https://{owner}.github.io/{project}/"
    folder = root / "daily"
    dates = sorted((d.name for d in folder.iterdir() if d.is_dir() and
                    re.fullmatch(r"\d{4}-\d{2}-\d{2}", d.name)), reverse=True)
    if not dates:
        raise ValueError("No dated editions")
    rows = []
    docs = [root / "summary.md"]
    for day in dates:
        date.fromisoformat(day)
        p = folder / day
        brief = (p / "brief.txt").read_text(encoding="utf-8").strip()
        link = f"https://github.com/{repo}/tree/main/daily/{day}"
        grouped = brief.startswith("本期速览｜")
        footer = f"技术详报 {site}daily/{day}/#details\n兼容性矩阵 {site}matrix/"
        endings = (footer,) if grouped else (link, f"{site}daily/{day}/")
        if not brief.endswith(endings) or day.replace("-", ".") not in brief.splitlines()[0]:
            raise ValueError(f"{day}: check date and final URL in brief.txt")
        if day == dates[0]:
            latest = brief.rsplit("\n", 2 if grouped else 1)[0].rstrip()
            if "```" in latest:
                raise ValueError("Brief must be plain text")
            if grouped:
                latest = re.sub(r"^(?!本期速览)(.+｜.+)$", r"**\1**<br>", latest, flags=re.M)
                latest = re.sub(r"^([🥽📡📺📱🎮] .+)$", r"### \1", latest, flags=re.M)
                latest = latest.replace("\n", "<br>\n", 1)
                latest += f"\n\n[技术详报]({site}daily/{day}/#details) · [兼容性矩阵]({site}matrix/)"
        for name in ("README.md", "sources.md", "brief.txt"):
            doc = p / name
            if not doc.read_text(encoding="utf-8").strip():
                raise ValueError(f"Empty {doc}")
            docs.append(doc)
        rows.append(f"| [{day}]({day}/README.md) | [速览]({day}/brief.txt) | [来源]({day}/sources.md) |")

    day = dates[0]
    archive = """# 历期日报

[返回首页](../README.md) · [阶段总结](../summary.md)

| 日期与详报 | 群聊文字 | 每日事件 |
|---|---|---|
""" + "\n".join(rows) + "\n"
    home = f"""# DJI 眼镜与开放 FPV 日报

关注 DJI 眼镜、模拟与数字图传、网卡接收、开放硬件和遥控联动。每期区分软件发布、实机验证与实飞记录。

**[打开日报网站]({site})　·　[在线兼容矩阵]({site}matrix/)　·　[订阅 RSS]({site}feed.xml)**

[阅读 {day} 详报](daily/{day}/README.md)**　·　[复制群聊速览](daily/{day}/brief.txt)　·　[每日事件与来源](daily/{day}/sources.md)

[阶段总结](summary.md)　·　[历期日报](daily/README.md)　·　[追踪清单](skills/dji-fpv-daily/references/sources.md)

## 最新速览

{latest}

[查看完整兼容表、测试条件和原始出处 →](daily/{day}/README.md)

## 如何使用

- [网站与数据维护说明](tools/README.md) · [兼容矩阵数据](docs/compatibility.json)
- 分享本页，读者始终看到最近一期。分享日期目录，读者会打开指定日期的内容。
- [阶段总结](summary.md)按用途整理当前结论。历史日报保留当期的版本范围和证据，后续更正注明日期。
- [日报 Skill](skills/dji-fpv-daily/SKILL.md) 包含检索、核对与编排流程。可在本仓库中让 Codex 读取该文件，或把整个 [dji-fpv-daily](skills/dji-fpv-daily/) 目录放到本地技能目录。安装技能本身不会创建定时任务或授权推送。

本项目是独立社区资料汇编，与 DJI 及各项目维护者无隶属关系。测试结论归原始来源，实验功能的可靠性请以对应机型和版本的验证为准。
"""
    generated = {folder / "README.md": archive, root / "README.md": home}
    for doc in [*docs, *generated]:
        s = generated[doc] if doc in generated else doc.read_text(encoding="utf-8")
        for href in re.findall(r"\]\(([^)]+)\)", s):
            u = urlparse(href)
            if u.scheme == "https" and u.hostname and not u.username:
                continue
            target = (doc.parent / unquote(u.path)).resolve()
            if u.scheme or u.netloc or not target.is_relative_to(root) or not (target.exists() or target in generated):
                raise ValueError(f"Broken or unsafe local link in {doc}: {href}")
    for doc, content in generated.items():
        if check:
            if doc.read_text(encoding="utf-8") != content:
                raise ValueError(f"Regenerate {doc}")
        else:
            doc.write_text(content, encoding="utf-8")
    print(f"{len(dates)} edition(s), latest {day}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", required=True, help="GitHub owner/repository")
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    if not re.fullmatch(r"[\w.-]+/[\w.-]+", args.repo):
        parser.error("expected owner/repository")
    build(Path.cwd().resolve(), args.repo, args.check)
