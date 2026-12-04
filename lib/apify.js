const API_URL = 'https://api.apify.com/v2/';
const activeStatuses = new Set(['READY', 'RUNNING', 'TIMING-OUT', 'ABORTING']);
const pageSize = 1000;

export const runLimits = {
  maxTotalChargeUsd: 0.02,
  memory: 256,
  timeout: 45,
};

export function createClient(token, fetchImpl = globalThis.fetch) {
  async function request(path, { query = {}, body } = {}) {
    const url = new URL(path, API_URL);
    url.search = new URLSearchParams(query);
    const headers = { Authorization: `Bearer ${token}` };
    const method = body === undefined ? 'GET' : 'POST';
    if (method === 'POST') headers['Content-Type'] = 'application/json';

    let response;
    try {
      response = await fetchImpl(url, {
        method,
        headers,
        body: JSON.stringify(body),
        redirect: 'error',
        signal: AbortSignal.timeout(25_000),
      });
    } catch {
      const advice = method === 'POST' ? ' Check recent Apify runs before retrying.' : '';
      throw new Error(`Apify ${method} request failed or timed out.${advice}`);
    }

    if (!response.ok) {
      const advice = method === 'POST' ? ' Check recent Apify runs before retrying.' : '';
      throw new Error(`Apify ${method} request returned HTTP ${response.status}.${advice}`);
    }

    try {
      return await response.json();
    } catch {
      const advice = method === 'POST' ? ' Check recent Apify runs before retrying.' : '';
      throw new Error(`Apify returned invalid JSON.${advice}`);
    }
  }

  return {
    async start(actor, input, cap = runLimits.maxTotalChargeUsd) {
      const { data } = await request(`acts/${actor.id}`);
      const pricing = data?.pricingInfos?.filter(
        (entry) => Date.parse(entry.startedAt) <= Date.now(),
      ).sort((a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt));
      const currentPricing = data?.currentPricingInfo ?? pricing?.[0];
      if (currentPricing?.pricingModel !== 'PAY_PER_EVENT'
          || currentPricing.minimalMaxTotalChargeUsd > cap) {
        throw new Error('Apify pricing metadata does not support the requested spend cap.');
      }
      const events = currentPricing.pricingPerEvent?.actorChargeEvents ?? {};
      if (events[actor.event]?.eventPriceUsd !== 0.005
          || Object.entries(events).some(([name, event]) => name !== actor.event && event.eventPriceUsd !== 0
            && !(name === 'apify-actor-start' && event.eventPriceUsd === 0.00005))) {
        throw new Error(`${actor.name} pricing differs from the documented start and analysis events.`);
      }
      const { data: run } = await request(`acts/${actor.id}/runs`, {
        query: { ...runLimits, maxTotalChargeUsd: cap },
        body: input,
      });
      if (!run?.id) throw new Error('Apify did not return a run ID. Check recent Apify runs before retrying.');
      return run;
    },

    async wait(actor, runId, initialRun) {
      if (!/^[a-zA-Z0-9]+$/.test(runId)) throw new Error('Invalid run ID.');
      let run = initialRun;
      const deadline = Date.now() + 120_000;
      do {
        if (!run || activeStatuses.has(run.status)) {
          ({ data: run } = await request(`actor-runs/${runId}`, {
            query: { waitForFinish: 15 },
          }));
        }
        if (run?.actId !== actor.id || run.id !== runId) {
          throw new Error('Run does not belong to the selected Actor.');
        }
        if (!activeStatuses.has(run.status)) return run;
      } while (Date.now() < deadline);
      throw new Error(`Run ${runId} is still active. Use the read command with this run ID.`);
    },

    async dataset(run) {
      const { defaultDatasetId: id } = run;
      if (!id || !/^[a-zA-Z0-9]+$/.test(id)) throw new Error('Run has no readable dataset ID.');
      const rows = [];
      for (let offset = 0; ; offset += pageSize) {
        const page = await request(`datasets/${id}/items`, {
          query: { format: 'json', limit: pageSize, offset },
        });
        if (!Array.isArray(page)) throw new Error('Apify returned an invalid dataset page.');
        for (const row of page) rows.push(row);
        if (page.length < pageSize) return rows;
      }
    },
  };
}
