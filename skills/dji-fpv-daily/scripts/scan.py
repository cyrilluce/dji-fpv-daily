"""Read public GitHub activity for editorial review. No publishing or storage."""
import argparse
from datetime import datetime, timezone, timedelta
import json
from pathlib import Path
import re
import subprocess
import sys
from urllib.parse import urlencode

CN = timezone(timedelta(hours=8))
SIGNALS = {
    "稳定性": re.compile(r"实飞|试飞|台架|实机验证|真机测试|连续运行|稳定|黑屏|冻[结屏]|花屏|卡顿|掉帧|丢图|断链|重连|恢复|重锁|过热|回归|"
                       r"\b(?:unstable|stable|stability|bench|flights?|flew|flown|freez\w*|froze\w*|"
                       r"stutter\w*|black ?screen|dropouts?|dropped frames?|signal loss|relock\w*|"
                       r"reconnect\w*|overheat\w*|regressions?)\b", re.I),
    "延迟": re.compile(r"延[迟时]|时延|毫秒|抖动|\b(?:latenc\w*|jitter|glass.to.glass|end.to.end|"
                      r"p9[059]|photodiode)\b|\d\s*ms\b(?!/)", re.I),
}
FIELDS = """
  nameWithOwner visibility
  releases(first:12, orderBy:{field:CREATED_AT,direction:DESC}) {
    nodes { tagName publishedAt url isPrerelease description }
  }
  pullRequests(first:25, orderBy:{field:UPDATED_AT,direction:DESC}) {
    nodes { title url createdAt mergedAt updatedAt state body }
  }
  issues(first:25, orderBy:{field:UPDATED_AT,direction:DESC}) {
    nodes { title url createdAt updatedAt state body }
  }
  defaultBranchRef { target { ... on Commit {
    history(first:25,since:$start,until:$end) {
      nodes { messageHeadline messageBody url committedDate }
    }
  } } }
"""


def stamp(value):
    dt = datetime.fromisoformat(value.replace("Z", "+00:00"))
    return dt if dt.tzinfo else dt.replace(tzinfo=CN)


def signals(text):
    # Only leads for human review. A match may be a negative result or an old baseline.
    text = " ".join(text.split())
    return {label: text[max(0, m.start()-55):m.end()+95]
            for label, pattern in SIGNALS.items() if (m := pattern.search(text))}


def candidate(when, kind, title, url, hints):
    return [when.astimezone(CN).isoformat(), kind, title, url, hints]


def events(data, start, end):
    for group in ("releases", "pullRequests", "issues", "commits"):
        if group == "commits":
            branch = data.get("defaultBranchRef")
            if not branch:
                continue
            page = branch["target"]["history"]
        else:
            page = data[group]
        nodes = page["nodes"]
        for row in nodes:
            if group == "releases":
                field, kind = "publishedAt", "prerelease" if row["isPrerelease"] else "release"
            elif group == "commits":
                field, kind = "committedDate", "commit"
            elif row.get("mergedAt") and start <= stamp(row["mergedAt"]) <= end:
                field, kind = "mergedAt", "merged"
            else:
                field = "createdAt" if start <= stamp(row["createdAt"]) <= end else "updatedAt"
                kind = group + ("-new" if field == "createdAt" else "-activity")
            if row.get(field) and start <= stamp(row[field]) <= end:
                title = row.get("title") or row.get("tagName") or row.get("messageHeadline")
                body = row.get("description") or row.get("messageBody") or row.get("body") or ""
                yield candidate(stamp(row[field]), kind, title, row["url"], signals(title+" "+body))
        if group == "releases":
            if len(nodes) == 12 and (not nodes[-1]["publishedAt"] or stamp(nodes[-1]["publishedAt"]) >= start):
                print("Check additional pages:", data["nameWithOwner"], group, file=sys.stderr)
        elif len(nodes) == 25 and (group == "commits" or stamp(nodes[-1]["updatedAt"]) >= start):
            print("Check additional pages:", data["nameWithOwner"], group, file=sys.stderr)


def github(endpoint, **params):
    result = subprocess.run(["gh", "api", endpoint+"?"+urlencode(params)],
                            capture_output=True, text=True, timeout=30, check=True)
    return json.loads(result.stdout)


def comments(data, start, end):
    # The repository endpoint includes replies on old issues and PRs.
    threads = [r for group in ("issues", "pullRequests") for r in data[group]["nodes"]]
    if not any(stamp(r["updatedAt"]) >= start for r in threads):
        return
    repo = data["nameWithOwner"]
    titles = {r["url"]: r["title"] for r in threads}
    page = 1
    while True:
        items = github(f"repos/{repo}/issues/comments", since=start.astimezone(timezone.utc).isoformat(),
                       sort="updated", direction="desc", per_page=100, page=page)
        for item in items:
            when = stamp(item["updated_at"])
            if start <= when <= end and (hints := signals(item["body"] or "")):
                url = item["html_url"]
                kind = "comment" if stamp(item["created_at"]) == when else "comment-edit"
                yield candidate(when, kind, titles.get(url.split("#")[0], repo), url, hints)
        if len(items) < 100:
            break
        page += 1


def scan(repos, start, end):
    query = "query($start:GitTimestamp!, $end:GitTimestamp!) {" + "".join(
        f'r{i}:repository(owner:"{name.split("/")[0]}", name:"{name.split("/")[1]}")'
        + "{" + FIELDS + "}" for i, name in enumerate(repos)) + "}"
    out = subprocess.run(["gh", "api", "graphql", "-f", "query=" + query,
                          "-f", "start=" + start.astimezone(timezone.utc).isoformat(),
                          "-f", "end=" + end.astimezone(timezone.utc).isoformat()],
                         capture_output=True, text=True, timeout=60)
    data = json.loads(out.stdout)
    if data.get("errors"):
        print("GraphQL returned incomplete data. Check individual repositories.", file=sys.stderr)
    for i, repo in enumerate(repos):
        d = (data.get("data") or {}).get(f"r{i}")
        if not d or d["visibility"] != "PUBLIC":
            print("Skipped or unavailable:", repo, file=sys.stderr)
            continue
        yield from events(d, start, end)
        try:
            yield from comments(d, start, end)
        except (ValueError, OSError, subprocess.SubprocessError) as exc:
            print("Check comments manually:", repo, type(exc).__name__, file=sys.stderr)


def documents(sources, start, end):
    # Follow the live measurement documents in section 08, ignoring pinned history.
    section = sources.partition("### 08　")[2].split("\n## ", 1)[0]
    for repo, path in sorted(set(re.findall(r"https://github\.com/([\w.-]+/[\w.-]+)/blob/main/([\w./-]+\.md)", section))):
        try:
            changes = github(f"repos/{repo}/commits", sha="main", path=path, per_page=1,
                             since=start.astimezone(timezone.utc).isoformat(),
                             until=end.astimezone(timezone.utc).isoformat())
        except (ValueError, OSError, subprocess.SubprocessError) as exc:
            print("Check document manually:", repo, path, type(exc).__name__, file=sys.stderr)
            continue
        for change in changes:
            when = stamp(change["commit"]["committer"]["date"])
            url = f'https://github.com/{repo}/blob/{change["sha"]}/{path}'
            yield candidate(when, "test-doc", path, url, {})


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--since", required=True, help="ISO date/time, default timezone UTC+8")
    parser.add_argument("--until", help="ISO date/time, default now")
    args = parser.parse_args()
    start, end = stamp(args.since), stamp(args.until) if args.until else datetime.now(CN)
    if start >= end:
        parser.error("end must follow start")
    sources = (Path(__file__).resolve().parents[1] / "references/sources.md").read_text(encoding="utf-8")
    repos = sorted({s for s in re.findall(r"https://github\.com/([\w.-]+/[\w.-]+)", sources)
                    if not s.startswith(("topics/", "orgs/"))})
    rows = []
    failed = False
    for i in range(0, len(repos), 6):
        batch = repos[i:i+6]
        try:
            rows.extend(scan(batch, start, end))
        except (ValueError, OSError, subprocess.TimeoutExpired, KeyError, TypeError) as exc:
            print("Batch failed:", batch, type(exc).__name__, file=sys.stderr)
            failed = True
    rows.extend(documents(sources, start, end))
    for row in sorted(rows, key=lambda row: row[:4], reverse=True):
        print(json.dumps(row, ensure_ascii=False))
    print(f"Requested {len(repos)} repositories. {len(rows)} candidate events.", file=sys.stderr)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
