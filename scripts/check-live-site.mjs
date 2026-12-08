import assert from 'node:assert/strict';
import tls from 'node:tls';
import { setTimeout as delay } from 'node:timers/promises';
import { routePaths } from '../src/data/routes.js';

// Read-only health check for the live business domain. It never submits forms.
// Run by .github/workflows/site-health.yml on a schedule; a failure emails the
// person who last edited that schedule.
const origin = 'https://thinkparadisepools.com';
const slowMs = 4000; // A page slower than this, three tries in a row, is a failure.
const problems = [];
const timings = [];

async function timed(url, options = {}) {
  const started = performance.now();
  const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(20_000), ...options });
  const body = await response.text();
  return { response, body, ms: Math.round(performance.now() - started) };
}

// Retry so one network blip does not send a false alarm.
async function check(label, run) {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try { return await run(); } catch (error) { lastError = error; }
    if (attempt < 3) await delay(10_000);
  }
  problems.push(`${label}: ${lastError.message}`);
}

for (const path of Object.values(routePaths)) {
  await check(path, async () => {
    const { response, body, ms } = await timed(new URL(path, origin));
    assert.equal(response.status, 200, `HTTP ${response.status}`);
    assert.equal((body.match(/<h1(?:\s|>)/g) || []).length, 1, 'page content is missing');
    assert.ok(ms < slowMs, `slow response (${ms} ms)`);
    timings.push({ path, ms });
  });
}

await check('homepage is indexable', async () => {
  const { response, body } = await timed(new URL('/', origin));
  assert.doesNotMatch(response.headers.get('x-robots-tag') || '', /noindex/i, 'noindex header on the business domain');
  assert.doesNotMatch(body, /name="robots" content="[^"]*noindex/, 'noindex tag on the homepage');
});
await check('sitemap', async () => {
  const { response, body } = await timed(new URL('/sitemap.xml', origin));
  assert.equal(response.status, 200, `HTTP ${response.status}`);
  assert.ok((body.match(/<loc>/g) || []).length >= 10, 'sitemap lists too few pages');
});
await check('contact form handler', async () => {
  // GET confirms the form's server code is deployed without sending an email.
  const { response } = await timed(new URL('/api/contact', origin));
  assert.equal(response.status, 405, `HTTP ${response.status}`);
});
await check('www redirect', async () => {
  const { response } = await timed('https://www.thinkparadisepools.com/contact/');
  assert.equal(response.status, 301, `HTTP ${response.status}`);
  assert.equal(response.headers.get('location'), `${origin}/contact/`);
});
await check('old link redirect', async () => {
  const { response } = await timed(new URL('/gallery', origin));
  assert.equal(response.status, 301, `HTTP ${response.status}`);
  assert.equal(new URL(response.headers.get('location'), origin).pathname, '/photo-gallery/');
});
await check('security certificate', () => new Promise((resolve, reject) => {
  const socket = tls.connect({ host: 'thinkparadisepools.com', port: 443, servername: 'thinkparadisepools.com', timeout: 20_000 }, () => {
    const days = Math.floor((new Date(socket.getPeerCertificate().valid_to) - Date.now()) / 86_400_000);
    socket.end();
    days >= 14 ? resolve() : reject(new Error(`certificate expires in ${days} days`));
  });
  socket.on('timeout', () => { socket.destroy(); reject(new Error('connection timed out')); });
  socket.on('error', reject);
}));

if (timings.length) {
  const sorted = [...timings].sort((a, b) => a.ms - b.ms);
  const slowest = sorted.at(-1);
  console.log(`Response times: fastest ${sorted[0].ms} ms, typical ${sorted[Math.floor(sorted.length / 2)].ms} ms, slowest ${slowest.ms} ms (${slowest.path}).`);
}
if (problems.length) {
  console.error(`Site health check FAILED for ${origin}:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`Healthy: ${timings.length} pages, sitemap, form handler, redirects and certificate on ${origin}.`);
