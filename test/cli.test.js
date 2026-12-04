import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { actors } from '../lib/actors.js';
import { main } from '../lib/cli.js';

const runId = 'exampleRun';
const datasetId = 'exampleDataset';
const fixture = fileURLToPath(new URL('./fixtures/input.json', import.meta.url));

function context(fetchImpl) {
  let output = '';
  let diagnostics = '';
  return {
    env: { APIFY_TOKEN: 'offline-test-token' },
    stdout: { write: (chunk) => { output += chunk; } },
    stderr: { write: (chunk) => { diagnostics += chunk; } },
    fetchImpl,
    get output() { return output; },
    get diagnostics() { return diagnostics; },
  };
}

function mockApi(steps) {
  let index = 0;
  return {
    async fetch(url, request) {
      // Defer request assertions until the test calls verify so fetch rejections
      // do not hide failed assertions behind the client's network error.
      const step = steps[index++];
      const actual = { url, request };
      if (!step) return Response.json({}, { status: 500 });
      step.actual = actual;
      return Response.json(step.response, { status: step.status ?? 200 });
    },
    verify() {
      assert.equal(index, steps.length);
      for (const { path, method = 'GET', query = {}, body, actual } of steps) {
        const { url, request } = actual;
        assert.equal(url.origin, 'https://api.apify.com');
        assert.equal(url.pathname, `/v2/${path}`);
        assert.deepEqual(Object.fromEntries(url.searchParams), query);
        assert.equal(request.method, method);
        assert.equal(request.headers.Authorization, 'Bearer offline-test-token');
        assert.equal(request.redirect, 'error');
        assert.equal(request.body, body === undefined ? undefined : JSON.stringify(body));
      }
    },
  };
}

function pricing(actor, extraEvents = {}) {
  return { data: { pricingInfos: [{
    pricingModel: 'PAY_PER_EVENT',
    startedAt: '2020-01-01T00:00:00Z',
    pricingPerEvent: { actorChargeEvents: {
      [actor.event]: { eventPriceUsd: 0.005 },
      'apify-actor-start': { eventPriceUsd: 0.00005 },
      ...extraEvents,
    } },
  }] } };
}

const datasetStep = {
  path: `datasets/${datasetId}/items`,
  query: { format: 'json', limit: '1000', offset: '0' },
};

for (const [source, actor] of Object.entries(actors)) {
  test(`run wires ${source} to its Actor, polls by ID and retrieves results`, async () => {
    const run = { id: runId, actId: actor.id, defaultDatasetId: datasetId };
    const custom = source === 'github';
    const rows = [{ opportunityScore: 60, name: 'Example' }];
    const cap = custom ? '0.015' : '0.02';
    const api = mockApi([
      { path: `acts/${actor.id}`, response: pricing(actor) },
      {
        path: `acts/${actor.id}/runs`, method: 'POST',
        query: { maxTotalChargeUsd: cap, memory: '256', timeout: '45' },
        body: custom ? { queries: [], repositories: ['example/repo'], checkFunding: false } : actor.input,
        response: { data: { ...run, status: 'READY' } },
      },
      {
        path: `actor-runs/${runId}`, query: { waitForFinish: '15' },
        response: { data: { ...run, status: 'SUCCEEDED', options: { maxTotalChargeUsd: Number(cap) } } },
      },
      { ...datasetStep, response: rows },
    ]);

    const io = context(api.fetch);
    const args = custom ? ['run', source, '--input', fixture, '--max-usd', cap] : ['run', source];
    assert.equal(await main(args, io), 0);
    api.verify();
    const result = JSON.parse(io.output);
    assert.equal(result.actor, actor.name);
    assert.equal(result.runId, runId);
    assert.equal(result.maxTotalChargeUsd, Number(cap));
    assert.deepEqual(result.rows, rows);
    assert.match(io.diagnostics, /exampleRun/);
  });
}

test('read uses only GET and preserves partial results on failure', async () => {
  const page = Array.from({ length: 1000 }, (_, index) => ({ index }));
  const api = mockApi([
    {
      path: `actor-runs/${runId}`, query: { waitForFinish: '15' },
      response: { data: { id: runId, actId: actors.vscode.id, defaultDatasetId: datasetId, status: 'FAILED' } },
    },
    { ...datasetStep, response: page },
    { ...datasetStep, query: { ...datasetStep.query, offset: '1000' }, response: [{ index: 1000 }] },
  ]);
  const io = context(api.fetch);
  assert.equal(await main(['read', 'vscode', runId], io), 1);
  api.verify();
  assert.equal(JSON.parse(io.output).rows.length, 1001);
  assert.match(io.diagnostics, /FAILED/);
});

test('read rejects runs belonging to another Actor', async () => {
  const api = mockApi([{
    path: `actor-runs/${runId}`, query: { waitForFinish: '15' },
    response: { data: { id: runId, actId: actors.store.id, status: 'SUCCEEDED' } },
  }]);
  await assert.rejects(main(['read', 'vscode', runId], context(api.fetch)), /selected Actor/);
  api.verify();
});

test('unsupported pricing prevents a POST', async () => {
  const api = mockApi([{
    path: `acts/${actors.store.id}`, response: { data: { currentPricingInfo: { pricingModel: 'PRICE_PER_DATASET_ITEM' } } },
  }]);
  await assert.rejects(main(['run', 'store'], context(api.fetch)), /spend cap/);
  api.verify();
});

test('extra paid events prevent a POST', async () => {
  const actor = actors.vscode;
  const api = mockApi([{
    path: `acts/${actor.id}`,
    response: pricing(actor, { 'apify-default-dataset-item': { eventPriceUsd: 0.00001 } }),
  }]);
  await assert.rejects(main(['run', 'vscode'], context(api.fetch)), /pricing differs/);
  api.verify();
});

test('ambiguous POST failure never retries or exposes response body', async () => {
  const actor = actors.store;
  const api = mockApi([
    { path: `acts/${actor.id}`, response: pricing(actor) },
    {
      path: `acts/${actor.id}/runs`, method: 'POST', status: 500,
      query: { maxTotalChargeUsd: '0.02', memory: '256', timeout: '45' },
      body: actor.input, response: { error: { message: 'private@example.test' } },
    },
  ]);
  const io = context(api.fetch);
  await assert.rejects(main(['run', 'store'], io), {
    message: 'Apify POST request returned HTTP 500. Check recent Apify runs before retrying.',
  });
  assert.equal(io.output, '');
  api.verify();
});

test('invalid caps and missing credentials fail before contacting Apify', async () => {
  const api = mockApi([]);
  const io = context(api.fetch);
  for (const cap of ['0', '-1', 'Infinity', '0.021', 'abc']) {
    await assert.rejects(main(['run', 'store', `--max-usd=${cap}`], io), /at most 0.02/);
  }
  await assert.rejects(main(['run', 'store'], { ...io, env: {} }), /APIFY_TOKEN/);
  api.verify();
});

test('public executable shows help without credentials', () => {
  const executable = fileURLToPath(new URL('../bin/opportunity-radar.js', import.meta.url));
  const result = execFileSync(process.execPath, [executable, '--help'], { encoding: 'utf8', env: {} });
  assert.match(result, /run <vscode\|github\|store>/);
});
