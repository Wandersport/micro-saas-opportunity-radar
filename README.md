# Micro-SaaS Opportunity Radar

A standalone Node.js CLI for screening VS Code extensions, GitHub repositories, and Apify Store listings. It starts one Apify Actor at a time and exports the run metadata and dataset rows as JSON. It has no runtime dependencies.

## Use the CLI

Requires Node.js 22 or later. Run directly from the checkout or install locally with `npm install -g .` to use the shorter `opportunity-radar` command.

```sh
node bin/opportunity-radar.js --help
npm test
```

Set `APIFY_TOKEN` in your environment using your Apify API token. The CLI sends it in the Authorization header to the Apify API.

| Source | Starter input | Actor |
| --- | --- | --- |
| `vscode` | REST client, CSV, and Markdown searches. At least 10,000 installs and 365 days since the last update. | [VS Code Extension Opportunity Finder](https://apify.com/wandersport/vscode-extension-opportunity-finder) |
| `github` | Archived MIT-licensed repositories with 1,000–5,000 stars. Analyzes up to three search matches. | [GitHub Repository Commercial Analyzer](https://apify.com/wandersport/github-repo-commercial-analyzer) |
| `store` | Screens up to 30 scraper listings and keeps flagged opportunities with at least 500 total users. | [Apify Store Opportunity Finder](https://apify.com/wandersport/apify-store-opportunity-finder) |

```sh
node bin/opportunity-radar.js run vscode > vscode.json
node bin/opportunity-radar.js run github --input github-input.json --max-usd 0.015 > github.json
node bin/opportunity-radar.js run store > store.json
node bin/opportunity-radar.js read vscode YOUR_RUN_ID
```

Replace `YOUR_RUN_ID` with the ID printed to stderr. The `read` command retrieves that run and its dataset without starting a new run. It is also useful if you interrupted the CLI while the run was active.

An `--input` JSON object replaces the starter input. Use the Actor's input schema for available fields. This example screens one specific GitHub repository.

```json
{
  "queries": [],
  "repositories": ["serverless-nextjs/serverless-next.js"],
  "minStars": 1000,
  "checkFunding": false
}
```

## Run limits and output

Each `run` uses 256 MB, a 45-second timeout, and an Apify pay-per-event cap of $0.02. Use `--max-usd` to lower the cap. The CLI checks the Actor's published event pricing before starting a run. At $0.005 per row, the full cap covers up to four rows when only the analysis event is billed. Each command has its own cap. [Apify run API](https://docs.apify.com/api/v2/actors-runs-post)

Standard output contains an object with the Actor name, run and dataset IDs, status, timestamps, reported billing metadata, and the Actor's dataset rows. A failed run can still contain partial rows and exits with status 1. Check recent Apify runs before retrying an ambiguous start error.

On December 4, 2026, the live VS Code and GitHub builds rejected their published paid-event configuration. Store pricing metadata also disagreed with the event name documented by its deployed build. New runs require matching event configurations. Existing run records remain readable. [December 2026 report](REPORT-DEC-2026.md) · [Store build documentation and schema](https://api.apify.com/v2/acts/aZeNKknPEnmQp2FAk/builds/default)

## Offline tests

`npm test` exercises the executable, all three Actor mappings, pricing validation, capped requests, run polling, and dataset retrieval with simulated API responses. The tests require no credentials and make no network calls.

[MIT license](LICENSE)
