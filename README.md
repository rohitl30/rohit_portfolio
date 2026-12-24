# Rohit Luniya — Portfolio Website

Static, zero-build engineering & AI/ML portfolio hosted on **GitHub Pages**:
**[https://rohitl30.github.io/rohit_portfolio/](https://rohitl30.github.io/rohit_portfolio/)**

## What It Showcases
- **5 CI-verified flagship projects** across Applied AI/RAG, Recommender Systems, Multi-Accelerator LLM Serving, and Physical AI (`VLA` & `NVIDIA Cosmos`), plus cleaned-up Data Engineering, Analytics, and Web repositories.
- **Role/discipline filter tabs** (`All`, `Featured`, `AI & RAG`, `ML & RecSys`, `ML Systems`, `Physical AI`, `Data Engineering`, `Analytics & BI`, `Web & Systems`), live keyword search, clickable skill filters, and `⌘K` / `Ctrl+K` quick jump.
- **Case-study modals** showing measured **KPIs & results**, **engineering highlights**, **`Limitations & Scope for Improvement`**, live **CI badges**, and repository update dates.

## Nightly Automated GitHub Sync (10:00 PM PST)
This repository includes a scheduled **GitHub Actions** workflow ([`.github/workflows/sync-portfolio.yml`](.github/workflows/sync-portfolio.yml)) running [`scripts/sync_github_repos.py`](scripts/sync_github_repos.py):
- **Schedule:** `cron: "0 6 * * *"` (`06:00 UTC` = **10:00 PM PST** / 11:00 PM PDT) + manual `workflow_dispatch` trigger.
- **What it checks:** Public non-archived repos under `rohitl30`, latest GitHub Actions CI status, descriptions, topics, stars, push timestamps, and README section flags (`Results` / `Limitations`).
- **What it updates:** Writes [`data/repos_feed.json`](data/repos_feed.json) and commits with `[skip ci]` **only when meaningful changes are detected** (new repos, metadata updates, pushes, or CI status changes). Curated flagship case-study copy in `data.js` is never overwritten automatically.
- **Auto-discovery:** Any brand-new public non-fork repo pushed to GitHub automatically appears as an `"Auto-Synced"` card on the live site until curated into `data.js`.

## Local Preview & Manual Sync
```powershell
# Refresh live GitHub feed locally
python scripts/sync_github_repos.py --username rohitl30 --output data/repos_feed.json --force

# Serve locally (fetch of data/repos_feed.json requires HTTP, not file://)
python -m http.server 8000
# Open http://localhost:8000
```

## Limitations & Scope for Improvement
- **Automated feed vs. curated case studies:** Nightly sync automatically updates repo counts, CI badges, timestamps, and surfaces new public repos, but writing tailored benchmark summaries and limitations for `data.js` remains a human-reviewed step (avoiding noisy/inaccurate auto-generated copy).
- **Daylight saving time shift:** `cron: "0 6 * * *"` runs at 10:00 PM PST in winter and 11:00 PM PDT in summer (GitHub Actions cron is strictly UTC).
- **No automated visual regression tests or build-time image optimization:** Static `HTML`/`CSS`/`JS` keeps hosting instant and dependency-free, though adding Lighthouse/Playwright checks and WebP portrait compression would further tighten performance.

## License
MIT — see [LICENSE](LICENSE).
