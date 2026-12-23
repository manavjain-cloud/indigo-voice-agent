// Creates the Bolna agent, or updates it when BOLNA_AGENT_ID is set.
import { readFileSync, writeFileSync } from 'node:fs';
import { buildAgent, TOOLS } from './agent.js';
import { bolna } from './bolna.js';

const env = process.env;
const missing = ['BOLNA_API_KEY', 'MESA_SANDBOX_API_TOKEN'].filter((k) => !env[k]);
if (missing.length) {
  console.error(`Not configured: ${missing.join(', ')}. Add to .env.local (see .env.example).`);
  process.exit(1);
}
if (!env.HUMAN_TRANSFER_NUMBER) console.warn('WARNING: HUMAN_TRANSFER_NUMBER not set, agent has NO transfer tool.');

const id = env.BOLNA_AGENT_ID;
const res = await bolna(id ? `/v2/agent/${id}` : '/v2/agent', { method: id ? 'PUT' : 'POST', body: buildAgent(env) });
const agentId = id || res.agent_id;
console.log(`Agent ${id ? 'updated' : 'created'}. BOLNA_AGENT_ID=${agentId}`);

// Read back: confirm Bolna really stored the tools.
try {
  const saved = JSON.stringify(await bolna(`/v2/agent/${agentId}`));
  const lost = TOOLS.filter((t) => !saved.includes(t));
  console.log(lost.length ? `CHECK: tools not found on the agent: ${lost.join(', ')}. Paste them by hand (README).` : 'All 4 API tools are on the agent.');
} catch (e) {
  console.warn(`Could not read the agent back (${e.message}). Check the Tools tab in Bolna.`);
}

// Public web-call key for the shareable call page (web/).
const hasKey = readFileSync(new URL("../web/config.js", import.meta.url), "utf8").includes("pk_");
if (env.WEB_CALL_DOMAIN && !hasKey) {
  try {
    const { key } = await bolna('/web-call/public-keys', {
      method: 'POST',
      body: { name: 'indigo-demo', allowed_domains: [env.WEB_CALL_DOMAIN, 'localhost'], max_concurrent_calls: 2, per_day_limit: 60, max_call_seconds: 420 },
    });
    writeFileSync(new URL('../web/config.js', import.meta.url), `window.BOLNA = ${JSON.stringify({ agentId, publicKey: key })};\n`);
    console.log('web/config.js written (public pk_ key, safe to publish).');
  } catch (e) {
    console.warn(`Web-call key not created: ${e.message}`);
  }
}
