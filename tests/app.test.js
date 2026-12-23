import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildAgent, TOOLS } from '../src/agent.js';
import { isE164, parseLog, toCsv } from '../src/util.js';

test('agent body has 4 tools, auth, and transfer only with a number', () => {
  const t = buildAgent({ MESA_SANDBOX_API_TOKEN: 'x', HUMAN_TRANSFER_NUMBER: '+919999999999' }).agent_config.tasks[0].tools_config.api_tools;
  assert.deepEqual(t.tools.map((x) => x.name), [...TOOLS, 'transfer_call']);
  for (const n of TOOLS) assert.equal(t.tools_params[n].api_token, 'Bearer x');
  assert.equal(t.tools_params.rebook_flight.method, 'POST');
  assert.equal(buildAgent({ MESA_SANDBOX_API_TOKEN: 'x' }).agent_config.tasks[0].tools_config.api_tools.tools.length, 4);
});

test('repo tool JSON holds no real token', () => {
  for (const n of TOOLS) assert.match(readFileSync(`bolna/tools/${n}.json`, 'utf8'), /Bearer <MESA_SANDBOX_API_TOKEN>/);
});

test('phone validation', () => {
  assert.ok(isE164('+919876543210'));
  for (const bad of ['9876543210', '+0123456789', '+91 98765', '', null]) assert.ok(!isE164(bad));
});

test('test log round-trips commas, quotes and empties', () => {
  const rows = [{ id: '1', notes: 'said "no", twice', result: '' }];
  assert.deepEqual(parseLog(toCsv(rows)), rows);
  assert.equal(parseLog(readFileSync('tests/test-log.csv', 'utf8')).length, 14);
});
