"""Read public GitHub activity for editorial review. No publishing or storage."""
import argparse
from datetime import datetime, timezone, timedelta
import json
from pathlib import Path
import re
import subprocess
import sys

CN = timezone(timedelta(hours=8))
FIELDS = """
  nameWithOwner visibility
  releases(first:12, orderBy:{field:CREATED_AT,direction:DESC}) {
    nodes { tagName publishedAt url isPrerelease }
  }
  pullRequests(first:25, orderBy:{field:UPDATED_AT,direction:DESC}) {
    nodes { title url createdAt mergedAt updatedAt state }
  }
  issues(first:25, orderBy:{field:UPDATED_AT,direction:DESC}) {
    nodes { title url createdAt updatedAt state }
  }
  defaultBranchRef { target { ... on Commit {
    history(first:25,since:$start,until:$end) {
      nodes { messageHeadline url committedDate }
    }
  } } }
"""


def stamp(value):
    dt = datetime.fromisoformat(value.replace("Z", "+00:00"))
    return dt if dt.tzinfo else dt.replace(tzinfo=CN)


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
                yield [stamp(row[field]).astimezone(CN).isoformat(), kind, title, row["url"]]
        if len(nodes) == 25 and (group == "commits" or stamp(nodes[-1]["updatedAt"]) >= start):
            print("Check additional pages:", data["nameWithOwner"], group, file=sys.stderr)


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


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--since", required=True, help="ISO date/time, default timezone UTC+8")
    parser.add_argument("--until", help="ISO date/time, default now")
    args = parser.parse_args()
    start, end = stamp(args.since), stamp(args.until) if args.until else datetime.now(CN)
    if start >= end:
        parser.error("end must follow start")
    sources = Path(__file__).resolve().parents[1] / "references/sources.md"
    repos = sorted({s for s in re.findall(r"https://github\.com/([\w.-]+/[\w.-]+)", sources.read_text(encoding="utf-8"))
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
    for row in sorted(rows, reverse=True):
        print(json.dumps(row, ensure_ascii=False))
    print(f"Requested {len(repos)} repositories. {len(rows)} candidate events.", file=sys.stderr)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
