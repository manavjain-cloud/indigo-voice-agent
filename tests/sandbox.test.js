// Live Mesa Sandbox contract checks. Reads and rejected requests only: nothing is changed.
import test from 'node:test';
import assert from 'node:assert/strict';

const token = process.env.MESA_SANDBOX_API_TOKEN;
const opts = { skip: !token && 'MESA_SANDBOX_API_TOKEN not set' };
async function call(path, body, auth = token) {
  const res = await fetch(`https://api-production-ace1b4c4.up.railway.app/v1/airline/${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${auth}`, 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(10000),
  });
  return [res.status, await res.json()];
}

test('get_booking: 200, 404, 422, 401', opts, async () => {
  const [ok, b] = await call('bookings?pnr=SB7K2P&last_name=Sharma');
  assert.equal(ok, 200);
  assert.equal(b.status, 'cancelled');
  assert.equal((await call('bookings?pnr=SB7K2P&last_name=Kumar'))[0], 404);
  assert.equal((await call('bookings?pnr=SB7K2P'))[0], 422);
  assert.equal((await call('bookings?pnr=SB7K2P&last_name=Sharma', null, 'wrong'))[0], 401);
});

test('alternatives: full option is flagged, unknown PNR is 404', opts, async () => {
  const [, a] = await call('alternatives?pnr=SB8M4Q');
  assert.equal(a.options.find((o) => o.option_id === 'OPT-1').seats_left, 0);
  assert.equal((await call('alternatives?pnr=SB0000'))[0], 404);
});

test('writes reject bad input without changing data', opts, async () => {
  assert.equal((await call('refund', {}))[0], 422);
  assert.equal((await call('rebook', { pnr: 'SB8M4Q', option_id: 'OPT-1' }))[0], 409);
  assert.equal((await call('rebook', { pnr: 'SB8M4Q', option_id: 'OPT-9' }))[0], 404);
});
