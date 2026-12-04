import { readFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { actors } from './actors.js';
import { createClient, runLimits } from './apify.js';

const help = `Micro-SaaS Opportunity Radar

Usage
  opportunity-radar run <vscode|github|store> [--input FILE] [--max-usd USD]
  opportunity-radar read <vscode|github|store> <run-id>
  opportunity-radar --help

Set APIFY_TOKEN in the environment. Input files are JSON objects and replace
the selected Actor's starter input. Runs use 256 MB, a 45-second timeout and
a pay-per-event cap of $0.02 by default. --max-usd can lower that cap.
Results are JSON on stdout. Run IDs and diagnostics go to stderr.
`;

export async function main(args, {
  env = process.env,
  stdout = process.stdout,
  stderr = process.stderr,
  fetchImpl,
} = {}) {
  let parsed;
  try {
    parsed = parseArgs({
      args,
      allowPositionals: true,
      options: {
        help: { type: 'boolean', short: 'h' },
        input: { type: 'string' },
        'max-usd': { type: 'string' },
      },
    });
  } catch {
    throw new Error('Invalid options. See --help for usage.');
  }
  const { positionals, values } = parsed;

  if (args.length === 0 || values.help) {
    stdout.write(help);
    return 0;
  }

  const [command, source, runId, ...extra] = positionals;
  const isStart = command === 'run' && positionals.length === 2;
  const isRead = command === 'read' && Boolean(runId) && extra.length === 0
    && values.input === undefined && values['max-usd'] === undefined;
  if ((!isStart && !isRead) || !Object.hasOwn(actors, source)) {
    throw new Error('Invalid command. See --help for usage.');
  }

  const actor = actors[source];
  const token = env.APIFY_TOKEN?.trim();
  if (!token) throw new Error('Set APIFY_TOKEN in the environment.');
  const client = createClient(token, fetchImpl);
  let run;
  if (isStart) {
    const maxUsd = values['max-usd'];
    const cap = maxUsd === undefined ? runLimits.maxTotalChargeUsd : Number(maxUsd);
    if (!Number.isFinite(cap) || cap <= 0 || cap > runLimits.maxTotalChargeUsd) {
      throw new Error('--max-usd must be greater than zero and at most 0.02.');
    }

    let input = actor.input;
    if (values.input !== undefined) {
      try {
        input = JSON.parse(await readFile(values.input, 'utf8'));
      } catch {
        throw new Error('Could not read the input file as JSON.');
      }
      if (!input || typeof input !== 'object' || Array.isArray(input)) {
        throw new Error('The input file must contain a JSON object.');
      }
    }

    const started = await client.start(actor, input, cap);
    stderr.write(`Started ${actor.name} run ${started.id}\n`);
    run = await client.wait(actor, started.id, started);
  } else {
    run = await client.wait(actor, runId);
  }

  const rows = await client.dataset(run);
  const output = {
    actor: actor.name,
    runId: run.id,
    status: run.status,
    startedAt: run.startedAt ?? null,
    finishedAt: run.finishedAt ?? null,
    datasetId: run.defaultDatasetId,
    buildNumber: run.buildNumber ?? null,
    maxTotalChargeUsd: run.options?.maxTotalChargeUsd ?? null,
    chargedEventCounts: run.chargedEventCounts ?? null,
    usageTotalUsd: run.usageTotalUsd ?? null,
    rows,
  };
  stdout.write(`${JSON.stringify(output, null, 2)}\n`);
  if (run.status === 'SUCCEEDED') return 0;
  stderr.write(`Run ${run.id} ended with status ${run.status}. Rows may be partial.\n`);
  return 1;
}
