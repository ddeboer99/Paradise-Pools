import { setTimeout as delay } from 'node:timers/promises';

// Newly uploaded Pages URLs can briefly return 404 before their assets or
// Functions are available. Callers still assert the final status and content.
export async function deploymentRequest(url, {
  expectedStatus,
  request = fetch,
  wait = delay,
  log = console.log,
} = {}) {
  for (let attempt = 1; attempt <= 6; attempt++) {
    try {
      const response = await request(url, { redirect: 'manual', signal: AbortSignal.timeout(30_000) });
      const pendingResource = response.status === 404 && expectedStatus !== undefined && expectedStatus !== 404;
      if ((!pendingResource && response.status < 500) || attempt === 6) return response;
      await response.body?.cancel();
      log(`${url.pathname}: HTTP ${response.status}; waiting for deployment (${attempt}/6).`);
    } catch (error) {
      if (attempt === 6) throw error;
      log(`${url.pathname}: connection not ready; retrying (${attempt}/6).`);
    }
    await wait(5_000);
  }
}
