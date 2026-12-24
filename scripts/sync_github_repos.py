"""Nightly GitHub repository sync for rohit_portfolio.

Fetches public repositories for `rohitl30` via the GitHub REST API (stdlib only),
checks the latest GitHub Actions CI conclusion per repo, extracts concise README
metadata (no fabricated metrics), and writes `data/repos_feed.json`.

Only reports `changed=true` when meaningful repository changes occur:
new repo, removed/archived repo, description/topic/language change, new push,
or CI status change.
"""

from __future__ import annotations

import argparse
import base64
import json
import os
import re
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

DEFAULT_USERNAME = "rohitl30"
EXCLUDED_REPOS = {"rohit_portfolio"}  # Portfolio repo itself doesn't need a project card
API_BASE = "https://api.github.com"


def _headers() -> dict[str, str]:
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "rohit-portfolio-sync/1.0",
        "X-GitHub-Api-Version": "2022-11-28",
    }
    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if token:
        headers["Authorization"] = f"Bearer {token}"
    return headers


def api_get(path: str) -> dict | list | None:
    url = f"{API_BASE}{path}"
    req = urllib.request.Request(url, headers=_headers(), method="GET")
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        if exc.code in (403, 404):
            return None
        raise
    except Exception:
        return None


def fetch_public_repos(username: str) -> list[dict]:
    repos: list[dict] = []
    page = 1
    while page <= 5:
        data = api_get(f"/users/{username}/repos?type=public&sort=pushed&per_page=100&page={page}")
        if not isinstance(data, list) or not data:
            break
        repos.extend(data)
        if len(data) < 100:
            break
        page += 1
    return [r for r in repos if not r.get("private") and not r.get("archived")]


def fetch_latest_ci(full_name: str) -> dict[str, str | None]:
    data = api_get(f"/repos/{full_name}/actions/runs?per_page=5")
    if not isinstance(data, dict):
        return {"status": None, "conclusion": None, "url": None}
    runs = data.get("workflow_runs") or []
    for run in runs:
        if run.get("status") == "completed" and run.get("conclusion"):
            return {
                "status": "completed",
                "conclusion": run["conclusion"],
                "url": run.get("html_url"),
            }
    if runs:
        return {
            "status": runs[0].get("status"),
            "conclusion": runs[0].get("conclusion"),
            "url": runs[0].get("html_url"),
        }
    return {"status": None, "conclusion": None, "url": None}


def extract_readme_flags(full_name: str) -> dict[str, object]:
    """Detect whether README has KPIs/Results and Limitations sections + first summary sentence."""
    data = api_get(f"/repos/{full_name}/readme")
    if not isinstance(data, dict) or "content" not in data:
        return {"hasResults": False, "hasLimitations": False, "excerpt": None}
    try:
        text = base64.b64decode(data["content"]).decode("utf-8", errors="replace")
    except Exception:
        return {"hasResults": False, "hasLimitations": False, "excerpt": None}

    has_results = bool(re.search(r"^#{1,3}\s+.*(result|benchmark|finding|kpi)", text, re.I | re.M))
    has_limitations = bool(re.search(r"^#{1,3}\s+.*limitation", text, re.I | re.M))

    excerpt = None
    for line in text.splitlines():
        s = line.strip()
        if not s or s.startswith(("#", "!", "[", "<", ">", "---", "|", "```")):
            continue
        cleaned = re.sub(r"\*\*([^*]+)\*\*", r"\1", s)
        cleaned = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", cleaned)
        if len(cleaned) >= 40:
            excerpt = cleaned[:220] + ("…" if len(cleaned) > 220 else "")
            break

    return {
        "hasResults": has_results,
        "hasLimitations": has_limitations,
        "excerpt": excerpt,
    }


def _repo_fingerprint(item: dict) -> dict:
    return {
        "name": item["name"],
        "description": item["description"],
        "topics": sorted(item.get("topics") or []),
        "language": item["language"],
        "stars": item["stars"],
        "pushedAt": item["pushedAt"],
        "ciConclusion": item["ci"]["conclusion"],
        "isFork": item["isFork"],
    }


def build_feed(username: str, include_readme_meta: bool = True) -> dict:
    raw_repos = fetch_public_repos(username)
    entries: list[dict] = []
    for r in raw_repos:
        name = r["name"]
        if name in EXCLUDED_REPOS:
            continue
        full_name = r["full_name"]
        ci = fetch_latest_ci(full_name)
        readme_meta = (
            extract_readme_flags(full_name)
            if include_readme_meta
            else {"hasResults": False, "hasLimitations": False, "excerpt": None}
        )
        entries.append(
            {
                "name": name,
                "fullName": full_name,
                "url": r["html_url"],
                "description": r.get("description") or "",
                "topics": sorted(r.get("topics") or []),
                "language": r.get("language") or "Other",
                "stars": int(r.get("stargazers_count") or 0),
                "isFork": bool(r.get("fork")),
                "createdAt": r.get("created_at"),
                "pushedAt": r.get("pushed_at"),
                "ci": ci,
                "readme": readme_meta,
            }
        )

    entries.sort(key=lambda x: x.get("pushedAt") or "", reverse=True)
    passing_ci = sum(1 for e in entries if e["ci"]["conclusion"] == "success")
    original_count = sum(1 for e in entries if not e["isFork"])

    return {
        "username": username,
        "schedule": "Daily at ~10:17 PM PST (cron: 17 6 * * * UTC)",
        "lastSyncedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "stats": {
            "publicRepos": len(entries),
            "originalRepos": original_count,
            "passingCi": passing_ci,
            "totalPublicInclPortfolio": len(raw_repos),
        },
        "repos": entries,
    }


def diff_feeds(old: dict | None, new: dict) -> list[str]:
    if not old:
        return [f"Initial sync captured {len(new['repos'])} public repositories."]
    old_map = {r["name"]: _repo_fingerprint(r) for r in old.get("repos", [])}
    new_map = {r["name"]: _repo_fingerprint(r) for r in new["repos"]}

    changes: list[str] = []
    for name in sorted(set(new_map) - set(old_map)):
        changes.append(f"New public repo discovered: `{name}`")
    for name in sorted(set(old_map) - set(new_map)):
        changes.append(f"Repo removed or archived: `{name}`")
    for name in sorted(set(old_map) & set(new_map)):
        a, b = old_map[name], new_map[name]
        if a["description"] != b["description"]:
            changes.append(f"Description updated: `{name}`")
        if a["topics"] != b["topics"]:
            changes.append(f"Topics updated: `{name}`")
        if a["pushedAt"] != b["pushedAt"]:
            changes.append(f"New commits pushed: `{name}` ({b['pushedAt']})")
        if a["ciConclusion"] != b["ciConclusion"]:
            changes.append(f"CI status changed: `{name}` ({a['ciConclusion']} -> {b['ciConclusion']})")
        if a["stars"] != b["stars"]:
            changes.append(f"Stars updated: `{name}` ({a['stars']} -> {b['stars']})")
    return changes


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync public GitHub repos to data/repos_feed.json")
    parser.add_argument("--username", default=DEFAULT_USERNAME)
    parser.add_argument("--output", default="data/repos_feed.json")
    parser.add_argument("--force", action="store_true", help="Write output even if no repo diff detected")
    parser.add_argument("--skip-readme", action="store_true", help="Skip README API metadata fetches")
    args = parser.parse_args()

    out_path = Path(args.output)
    old_feed = None
    if out_path.is_file():
        try:
            old_feed = json.loads(out_path.read_text(encoding="utf-8"))
        except Exception:
            old_feed = None

    new_feed = build_feed(args.username, include_readme_meta=not args.skip_readme)
    changes = diff_feeds(old_feed, new_feed)

    summary_lines = [
        f"## Portfolio GitHub Sync (`{args.username}`)",
        f"- Public repos tracked (excl. portfolio site): **{new_feed['stats']['publicRepos']}**",
        f"- Original (non-fork) repos: **{new_feed['stats']['originalRepos']}**",
        f"- Repos with passing CI: **{new_feed['stats']['passingCi']}**",
        "",
    ]
    if changes:
        summary_lines.append("### Changes Detected")
        summary_lines.extend(f"- {c}" for c in changes)
    else:
        summary_lines.append("No meaningful repository changes detected since last sync.")

    summary_text = "\n".join(summary_lines)
    print(summary_text)

    step_summary = os.environ.get("GITHUB_STEP_SUMMARY")
    if step_summary:
        with open(step_summary, "a", encoding="utf-8") as fh:
            fh.write(summary_text + "\n")

    if changes or args.force:
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(json.dumps(new_feed, indent=2) + "\n", encoding="utf-8")
        print(f"Wrote {out_path} ({len(changes)} change(s)).")
        changed_flag = "true"
    else:
        changed_flag = "false"

    gh_out = os.environ.get("GITHUB_OUTPUT")
    if gh_out:
        with open(gh_out, "a", encoding="utf-8") as fh:
            fh.write(f"changed={changed_flag}\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
