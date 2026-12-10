# Top 25: stale high-install VS Code extensions and commercial GitHub signals (December 2026)

Two paid Apify runs returned 35 extension listings and 20 repositories on December 4 UTC (December 5 in Madrid). The shortlist below ranks this sample, not the entire market.

## Three leads worth investigating

- Python for VSCode: 6,779,587 installs, a 1.90/5 rating and 3,939 days since the last Marketplace update. Before building a replacement, ask where these users migrated.
- CSV to JSON Converter: 67,860 installs, 2.90/5 and 2,328 days since update. Test its handling of a real messy CSV before assuming the listing needs a successor.
- stablyai/orca: 156,435 stars, MIT license, and a push on the day of the snapshot. This is a signal to investigate integrations, not an abandoned project.

## What we checked after publication (December 10)

**Python for VSCode: don’t build a replacement on the install count alone.** The 14.6M-install Python Extension Pack in this sample [lists `ms-python.python` in its manifest](https://github.com/DonJayamanne/python-extension-pack/blob/master/package.json), not the `tht13.python` extension ranked first here. That rules out a direct dependency in version 1.7.0 of this particular pack; it does not tell us how other packs or past releases contributed installs. An [October 2026 issue](https://github.com/tht13/Python-vscode/issues/100) reports a missing run option, but the [extension’s documented scope](https://github.com/tht13/Python-vscode#readme) is snippets and linting. That report is evidence of user friction, not a budget for a successor.

**CSV to JSON Converter: a real file-handling bug, not a confirmed buyer.** We ran the [upstream command](https://github.com/Chukwuamaka/csvtojson-converter/blob/9534a056f7122ef7b1ece9b0f609c35fd27e4824/src/extension.js) on macOS with the three-line CSV from [issue #1](https://github.com/Chukwuamaka/csvtojson-converter/issues/1). It reported success, but wrote a file named `\translations.json` in the working directory, not `translations.json` beside the input. It also kept the CSV quotation marks as part of the JSON keys and values. This was a real filesystem test with simulated editor callbacks, not a test of the packaged VS Code UI or a reproduction of the [separate M1 report](https://github.com/Chukwuamaka/csvtojson-converter/issues/15).

For comparison, Python’s built-in `csv.DictReader` and `json` modules converted the same file correctly. We reopened the output and verified both rows and all six values. We would not build a paid generic converter on this evidence: the data conversion already has a free solution, and neither issue offers payment for an integrated workflow.

## How the list was built

[VS Code run](https://console.apify.com/view/runs/tfn58oizRgOMWBmME) · [35 source rows](https://api.apify.com/v2/datasets/IJEfyltDHmqhbOs7P/items?clean=true): python, ai, csv; 12 per query; at least 10,000 installs. [GitHub run](https://console.apify.com/view/runs/NcI8lvgCqBhq6BU7j) · [20 source rows](https://api.apify.com/v2/datasets/aZBffvy9rqTVVhd5u/items?clean=true): mcp, automation; 12 per query; at least 500 stars.

Exclude STANDARD rows; sort by the source Actor’s score descending, then days since update/push descending, then source URL ascending. Scores are screening heuristics, not valuations. Counts are cumulative, not active users or buyers; stale releases do not prove abandonment. Repository licenses are the SPDX labels reported by GitHub, not legal clearance.

| Rank | Listing | Score / 100 | Installs or stars | Marketplace rating or GitHub license | Days since release update or push |
| ---: | --- | ---: | ---: | --- | ---: |
| 1 | [Python for VSCode](https://marketplace.visualstudio.com/items?itemName=tht13.python) | 100 | 6,779,587 installs | 1.90/5 (39 ratings) | 3,939 |
| 2 | [CSV to JSON Converter](https://marketplace.visualstudio.com/items?itemName=Chukwuamaka.csvtojson-converter) | 100 | 67,860 installs | 2.90/5 (10 ratings) | 2,328 |
| 3 | [paperclipai/paperclip](https://github.com/paperclipai/paperclip) | 100 | 119,511 stars | MIT | 0 |
| 4 | [stablyai/orca](https://github.com/stablyai/orca) | 100 | 156,435 stars | MIT | 0 |
| 5 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | 80 | 316,584 stars | MIT | 3 |
| 6 | [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | 80 | 157,104 stars | Apache-2.0 | 1 |
| 7 | [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 80 | 117,195 stars | MIT | 0 |
| 8 | [morluto/rea](https://github.com/morluto/rea) | 80 | 489,572 stars | MIT | 0 |
| 9 | [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) | 80 | 80,674 stars | MIT | 0 |
| 10 | [Python Extended](https://marketplace.visualstudio.com/items?itemName=tushortz.python-extended-snippets) | 75 | 2,210,106 installs | 4.00/5 (4 ratings) | 3,935 |
| 11 | [Python Preview](https://marketplace.visualstudio.com/items?itemName=dongli.python-preview) | 75 | 3,214,417 installs | 4.30/5 (27 ratings) | 2,992 |
| 12 | [Simple CSV editor](https://marketplace.visualstudio.com/items?itemName=estivo.csv-editor) | 75 | 91,981 installs | 5.00/5 (1 ratings) | 2,553 |
| 13 | [CSV to Markdown Table Converter](https://marketplace.visualstudio.com/items?itemName=Marchiore.csvtomarkdown) | 75 | 35,127 installs | 5.00/5 (4 ratings) | 2,480 |
| 14 | [Python Extension Pack](https://marketplace.visualstudio.com/items?itemName=donjayamanne.python-extension-pack) | 75 | 14,590,146 installs | 4.45/5 (20 ratings) | 1,852 |
| 15 | [autoDocstring - Python Docstring Generator](https://marketplace.visualstudio.com/items?itemName=njpwerner.autodocstring) | 75 | 18,022,461 installs | 4.91/5 (68 ratings) | 1,753 |
| 16 | [CSV to Markdown Table](https://marketplace.visualstudio.com/items?itemName=phoihos.csv-to-md-table) | 75 | 34,469 installs | 5.00/5 (3 ratings) | 1,621 |
| 17 | [Python Path](https://marketplace.visualstudio.com/items?itemName=mgesbert.python-path) | 75 | 2,062,952 installs | 4.33/5 (6 ratings) | 1,577 |
| 18 | [AI](https://marketplace.visualstudio.com/items?itemName=Kush572.aiExample) | 75 | 14,461 installs | Unrated | 958 |
| 19 | [ChatGPT - Genie AI](https://marketplace.visualstudio.com/items?itemName=genieai.chatgpt-vscode) | 75 | 1,101,646 installs | 4.38/5 (149 ratings) | 810 |
| 20 | [CSV to Table](https://marketplace.visualstudio.com/items?itemName=phplasma.csv-to-table) | 75 | 835,744 installs | 4.91/5 (11 ratings) | 748 |
| 21 | [AREPL for python](https://marketplace.visualstudio.com/items?itemName=almenon.arepl) | 75 | 2,213,578 installs | 4.89/5 (110 ratings) | 745 |
| 22 | [Python Environment Manager (deprecated)](https://marketplace.visualstudio.com/items?itemName=donjayamanne.python-environment-manager) | 75 | 14,847,176 installs | 3.95/5 (38 ratings) | 697 |
| 23 | [Python Indent](https://marketplace.visualstudio.com/items?itemName=KevinRose.vsc-python-indent) | 75 | 19,266,635 installs | 4.14/5 (65 ratings) | 646 |
| 24 | [CSV Viewer](https://marketplace.visualstudio.com/items?itemName=mefisto04.csv-viewer) | 75 | 47,317 installs | 5.00/5 (2 ratings) | 595 |
| 25 | [CodeGeeX: AI Coding Assistant](https://marketplace.visualstudio.com/items?itemName=aminer.codegeex) | 75 | 1,406,006 installs | 4.11/5 (98 ratings) | 459 |

## Live Apify tools

- [website-redesign-lead-scorer](https://apify.com/wandersport/website-redesign-lead-scorer)
- [vscode-extension-opportunity-finder](https://apify.com/wandersport/vscode-extension-opportunity-finder)
- [github-repo-commercial-analyzer](https://apify.com/wandersport/github-repo-commercial-analyzer)
- [apify-store-opportunity-finder](https://apify.com/wandersport/apify-store-opportunity-finder)
- [eu-remote-tech-jobs-monitor](https://apify.com/wandersport/eu-remote-tech-jobs-monitor)
