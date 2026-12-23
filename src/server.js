// Local operations console. Bound to 127.0.0.1: it can spend Bolna credits, so never deploy it.
import { createServer } from 'node:http';
import { readFileSync, writeFileSync } from 'node:fs';
import { bolna } from './bolna.js';
import { isE164, parseLog, toCsv } from './util.js';

const PAGE = new URL('../public/index.html', import.meta.url);
const LOG = new URL('../tests/test-log.csv', import.meta.url);
const env = process.env;

async function body(req) {
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 10000) throw new Error('Body too large');
  }
  return JSON.parse(raw);
}

async function route(req, url) {
  if (url.pathname === '/api/status') {
    let connection = 'Not configured';
    let gemini = 'Not configured';
    if (env.BOLNA_API_KEY && env.BOLNA_AGENT_ID) {
      try {
        const agent = JSON.stringify(await bolna(`/v2/agent/${env.BOLNA_AGENT_ID}`));
        connection = 'Connected';
        gemini = /gemini/i.test(agent) ? 'Selected on agent' : 'Agent uses another model';
      } catch { connection = 'Error'; }
    }
    return [200, {
      agent: env.BOLNA_AGENT_ID ? 'Configured' : 'Not configured',
      bolna: connection,
      mesa: env.MESA_SANDBOX_API_TOKEN ? 'Token set' : 'Not configured',
      gemini,
      notify: 'Not configured (no endpoint supplied)',
      webCallUrl: /^https:\/\//.test(env.BOLNA_WEB_CALL_URL || '') ? env.BOLNA_WEB_CALL_URL : null,
    }];
  }
  if (url.pathname === '/api/call' && req.method === 'POST') {
    const { phone, consent } = await body(req);
    if (consent !== true) return [400, { error: 'Confirm that the recipient has consented.' }];
    if (!isE164(phone)) return [400, { error: 'Use E.164 format, for example +919876543210.' }];
    if (!env.BOLNA_API_KEY || !env.BOLNA_AGENT_ID) return [503, { error: 'Set BOLNA_API_KEY and BOLNA_AGENT_ID in .env.local, then restart.' }];
    return [200, await bolna('/call', {
      method: 'POST',
      body: { agent_id: env.BOLNA_AGENT_ID, recipient_phone_number: phone, ...(env.BOLNA_FROM_NUMBER && { from_phone_number: env.BOLNA_FROM_NUMBER }) },
    })];
  }
  if (url.pathname === '/api/calls') {
    if (!env.BOLNA_API_KEY || !env.BOLNA_AGENT_ID) return [200, { data: [], note: 'Bolna not configured.' }];
    const to = new Date(), from = new Date(to - 6 * 864e5);
    const q = new URLSearchParams({ from: from.toISOString(), to: to.toISOString(), page_size: '30' });
    return [200, await bolna(`/v2/agent/${env.BOLNA_AGENT_ID}/executions?${q}`)];
  }
  if (url.pathname === '/api/tests') {
    const rows = parseLog(readFileSync(LOG, 'utf8'));
    if (req.method === 'POST') {
      const { id, result, notes } = await body(req);
      const row = rows.find((r) => r.id === id);
      if (!row || !['Pending', 'Pass', 'Fail'].includes(result)) return [400, { error: 'Bad test id or result.' }];
      Object.assign(row, { result, notes: String(notes ?? '').slice(0, 500), tested_at: new Date().toISOString() });
      writeFileSync(LOG, toCsv(rows));
    }
    return [200, rows];
  }
  return [404, { error: 'Not found' }];
}

createServer(async (req, res) => {
  const port = env.PORT || 3000;
  // Blocks DNS rebinding and cross-site form posts from other pages in the browser.
  const hostOk = [`localhost:${port}`, `127.0.0.1:${port}`].includes(req.headers.host);
  if (!hostOk || (req.method === 'POST' && req.headers['content-type'] !== 'application/json')) return res.writeHead(403).end();
  const url = new URL(req.url, 'http://localhost');
  try {
    if (url.pathname === '/') return res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(readFileSync(PAGE));
    const [status, data] = await route(req, url);
    res.writeHead(status, { 'Content-Type': 'application/json' }).end(JSON.stringify(data));
  } catch (e) {
    res.writeHead(502, { 'Content-Type': 'application/json' }).end(JSON.stringify({ error: e.message }));
  }
}).listen(env.PORT || 3000, '127.0.0.1', () => console.log(`Console: http://localhost:${env.PORT || 3000}`));
