import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deploymentRequest } from '../scripts/deployment-request.mjs';

const url = new URL('https://preview.example/?p=5569');
function scenario(statuses, expectedStatus) {
  const calls = [];
  const waits = [];
  const result = deploymentRequest(url, {
    expectedStatus,
    request: async (_url, options) => {
      calls.push(options);
      const status = statuses[Math.min(calls.length - 1, statuses.length - 1)];
      if (status instanceof Error) throw status;
      return new Response(null, { status });
    },
    wait: async ms => { waits.push(ms); },
    log: () => {},
  });
  return { result, calls, waits };
}

test('waits for a newly deployed redirect without following it', async () => {
  const run = scenario([404, 301], 301);
  assert.equal((await run.result).status, 301);
  assert.deepEqual(run.waits, [5000]);
  assert.ok(run.calls.every(call => call.redirect === 'manual'));
});

test('a persistently missing required page remains a failure after bounded retries', async () => {
  const run = scenario([404], 200);
  const response = await run.result;
  assert.equal(run.calls.length, 6);
  assert.equal(run.waits.length, 5);
  assert.throws(() => assert.equal(response.status, 200));
});

test('the intentional missing-page check does not retry its expected 404', async () => {
  const run = scenario([404], 404);
  assert.equal((await run.result).status, 404);
  assert.equal(run.calls.length, 1);
  assert.deepEqual(run.waits, []);
});

test('404 retry requires an explicit expected existing resource', async () => {
  const run = scenario([404]);
  assert.equal((await run.result).status, 404);
  assert.equal(run.calls.length, 1);
});

test('wrong redirects, authentication failures and other client errors stay immediate', async () => {
  for (const status of [200, 302, 400, 401, 403, 429]) {
    const run = scenario([status, 301], 301);
    assert.equal((await run.result).status, status);
    assert.equal(run.calls.length, 1);
    assert.deepEqual(run.waits, []);
  }
});

test('temporary server and transport failures recover within the same limit', async () => {
  const run = scenario([new Error('connection not ready'), 522, 200], 200);
  assert.equal((await run.result).status, 200);
  assert.deepEqual(run.waits, [5000, 5000]);
});

test('persistent transport errors are thrown after the retry limit', async () => {
  const run = scenario([new Error('connection unavailable')], 200);
  await assert.rejects(run.result, /connection unavailable/);
  assert.equal(run.calls.length, 6);
  assert.equal(run.waits.length, 5);
});
