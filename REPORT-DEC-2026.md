# Micro-SaaS Opportunity Radar · December 2026

## December 4 follow-up: no verified Top 25

At 17:18 UTC we started one capped run per source. Both Store listings returned HTTP 200 without authentication, but neither dataset contained a row. There are no new install counts, licenses, stars, or stale-day measurements to rank. The historical examples below are separate.

| Public source | Exact search | Charge cap | Result |
|---|---|---:|---|
| [VS Code Extension Opportunity Finder](https://apify.com/wandersport/vscode-extension-opportunity-finder) | python, ai, csv; 15 per query; at least 10,000 installs | $0.30 | [FAILED](https://console.apify.com/view/runs/16VFbhkbmvfq2RCg8), 0 rows |
| [GitHub Repo Commercial Analyzer](https://apify.com/wandersport/github-repo-commercial-analyzer) | mcp, automation; 12 per query; at least 500 stars | $0.20 | [FAILED](https://console.apify.com/view/runs/tq1XSnfwiKaeKQT6f), 0 rows |

Both run records show one start event and zero analysis or dataset-item events. The active configuration included a paid start, a paid default dataset item and the primary analysis event. The deployed builds require the analysis event to be the only paid event. No retry was made.

## Earlier December 4 attempt

**Sprint17 · December 4, 2026 · 0 of 25 opportunities supported by the run data.** The two targeted Apify runs failed at billing validation. Their datasets contained zero rows, leaving no install, staleness, or commercial-gap figures to publish.

## The three measured figures

| Measure | Observed value |
| --- | ---: |
| Qualifying opportunities supported by the datasets | 0 of 25 |
| VS Code run usage reported by Apify | $0.00008147 |
| GitHub run usage reported by Apify | $0.00007307 |

Total reported run usage was **$0.00015454**. Each run had a **$0.02** pay-per-event cap, **256 MB** of RAM, and a **45-second** timeout. The combined caps were **$0.04**, below the $0.05 Sprint17 ceiling. Both runs recorded one start event and zero analysis or dataset-item events.

## Source runs

| Source | Started (UTC) | Build | Status | Dataset | Run |
| --- | --- | --- | --- | --- | --- |
| VS Code Marketplace | 2026-12-04 17:00:35.490 | 1.0.3 | FAILED | `iBZhVcBrtrW8xNBxx` · 0 rows | [ab6jm8LVhwQIzTkQ6](https://console.apify.com/view/runs/ab6jm8LVhwQIzTkQ6) |
| GitHub | 2026-12-04 17:00:35.532 | 1.0.3 | FAILED | `agNE2grDbCe7LIBAW` · 0 rows | [IEj8lV0aYG6Rawiet](https://console.apify.com/view/runs/IEj8lV0aYG6Rawiet) |

The preceding run records showed VS Code CI smoke inputs for Python and CSV and a GitHub CI smoke input for MCP servers. The targeted report used one new run per source. The Store Actor was outside this report sample. [VS Code CI smoke](https://console.apify.com/view/runs/KAwRqHlMUdomkHkYT) · [GitHub CI smoke](https://console.apify.com/view/runs/MLbxKnpnP39e6x3Ce)

## Screening and limitations

- **VS Code Marketplace.** Searched for REST client, CSV, and Markdown extensions with a limit of 15 raw matches per query. The screen required 10,000 installs, at least 365 days since the last update, and an opportunity score of at least 60. A stale Marketplace listing would still require checking repository activity, native replacements, and current user friction. [Actor methodology](https://apify.com/wandersport/vscode-extension-opportunity-finder)
- **GitHub.** Submitted `serverless-nextjs/serverless-next.js`, `pantsel/konga`, and `apiaryio/dredd` with a 1,000-star minimum, search disabled, and funding checks disabled. The intended screen was for a permissive license, a stale push, and a substantial unresolved backlog. Stars indicate interest, and GitHub's open-issues count includes open pull requests. A commercial gap would require evidence of recurring user needs and willingness to pay. [Actor methodology](https://apify.com/wandersport/github-repo-commercial-analyzer)
- **Billing failure.** Each log required its $0.005 analysis event to be the only paid event. Both run pricing records listed an additional $0.00005 Actor-start event and $0.00001 per default dataset item. Both builds exited before delivering a row. At those listed prices, each cap would have covered at most three fully billed rows even after resolving the validation issue. This budget supports a small sample, and the empty datasets leave the 25-entry target unfilled. [VS Code run log](https://console.apify.com/view/runs/ab6jm8LVhwQIzTkQ6#log) · [GitHub run log](https://console.apify.com/view/runs/IEj8lV0aYG6Rawiet#log)

## What earlier December datasets actually showed

These are historical candidates, not results from the two failed December 4 runs. They are starting points for interviews, not proof of abandonment, acquisition availability, or paid demand.

| Candidate | Observed signal | Model score | What to investigate |
|---|---|---:|---|
| [Python for VSCode](https://marketplace.visualstudio.com/items?itemName=tht13.python) | 6,776,834 installs; 1.90/5; 3,935 days since update | 100 | Check whether users have already migrated to Microsoft’s maintained Python tooling. |
| [Python Environment Manager (deprecated)](https://marketplace.visualstudio.com/items?itemName=donjayamanne.python-environment-manager) | 14,834,324 installs; 3.95/5; 694 days since update | 75 | The listing explicitly says deprecated. Look for an unmet migration need before building a replacement. |
| [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) | 98,769 stars; classified as an enterprise pain signal | 70 | Test whether teams need help evaluating this catalogue. Stars and open issues do not establish willingness to pay. |

Sources: [December 1 VS Code run](https://console.apify.com/view/runs/KAwRqHlMUdomkHkYT) and [December 3 GitHub run](https://console.apify.com/view/runs/MLbxKnpnP39e6x3Ce). Counts reflect those snapshots, not current users.
