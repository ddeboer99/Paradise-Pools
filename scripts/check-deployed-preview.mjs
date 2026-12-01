import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { setTimeout as delay } from 'node:timers/promises';
import { routePaths, indexablePaths } from '../src/data/routes.js';
import { legacyShortlinks } from '../src/data/legacy-shortlinks.js';
import legacyMedia from '../src/data/legacy-media.json' with { type: 'json' };

// Read-only deployment checks: never submit forms or contact the live domain.
const base = new URL(process.argv[2]);
assert.equal(base.protocol, 'https:');
assert.match(base.hostname, /^(?:[a-z0-9-]+\.)?paradise-pools-dan-preview\.pages\.dev$/);
assert.equal(base.pathname, '/');
assert.equal(base.search + base.hash + base.username + base.password + base.port, '');

async function get(path) {
  // A new Pages hostname can briefly return 522 while deployment propagates.
  // Retry transport/5xx failures only; content, redirect and noindex checks stay strict.
  for (let attempt = 1; attempt <= 6; attempt++) {
    try {
      const response = await fetch(new URL(path, base), { redirect: 'manual', signal: AbortSignal.timeout(30_000) });
      if (response.status < 500 || attempt === 6) return response;
      await response.body?.cancel();
      console.log(`${path}: transient HTTP ${response.status}; retrying (${attempt}/6).`);
    } catch (error) {
      if (attempt === 6) throw error;
      console.log(`${path}: connection not ready; retrying (${attempt}/6).`);
    }
    await delay(5_000);
  }
}
function noindex(response, path) {
  assert.match(response.headers.get('x-robots-tag') || '', /\bnoindex\b/, `${path}: noindex response header`);
}

for (const path of Object.values(routePaths)) {
  const response = await get(path);
  assert.equal(response.status, 200, path);
  noindex(response, path);
  const html = await response.text();
  assert.match(html, /name="robots" content="noindex, nofollow"/, `${path}: noindex meta`);
  if (indexablePaths.includes(path)) assert.ok(html.includes(`rel="canonical" href="https://thinkparadisepools.com${path}"`), `${path}: retained canonical`);
  else assert.ok(!html.includes('rel="canonical"'), `${path}: retained noindex information page`);
  assert.match(html, /rel="icon"[^>]+href="\/assets\/favicon.png"/);
  assert.match(html, /rel="apple-touch-icon"[^>]+href="\/assets\/apple-touch-icon.png"/);
  assert.match(html, /property="og:image" content="https:\/\/paradise-pools-dan-preview\.pages\.dev\/assets\//);
}
for (const [id, destination] of Object.entries(legacyShortlinks)) {
  const response = await get(`/?p=${id}&utm_source=deployment-check`);
  assert.equal(response.status, 301, `/?p=${id}`);
  noindex(response, `/?p=${id}`);
  const target = new URL(response.headers.get('location'), base);
  assert.equal(target.origin, base.origin);
  assert.equal(target.pathname, destination);
  assert.equal(target.search, '?utm_source=deployment-check');
}
for (const path of ['/sitemap_index.xml', '/page-sitemap.xml']) {
  const response = await get(path);
  assert.equal(response.status, 301, path);
  assert.equal(new URL(response.headers.get('location'), base).href, new URL('/sitemap.xml', base).href);
}
for (const [path, destination] of [
  ['/gallery', '/photo-gallery/'], ['/pool-supplies-and-products', '/pool-chemicals/'],
]) {
  const response = await get(`${path}?utm_source=deployment-check`);
  assert.equal(response.status, 301, path);
  assert.equal(new URL(response.headers.get('location'), base).href,
    new URL(`${destination}?utm_source=deployment-check`, base).href);
}
for (const path of ['/api/contact', '/api/feedback']) {
  const response = await get(path); // GET verifies the handler without sending email.
  assert.equal(response.status, 405, `${path}: Functions deployed`);
  noindex(response, path);
}
const missing = await get('/deployment-check-missing-page/');
assert.equal(missing.status, 404);
noindex(missing, 'missing page');
const robots = await get('/robots.txt');
assert.equal(robots.status, 200);
assert.doesNotMatch(await robots.text(), /Sitemap:/i);
for (const asset of [legacyMedia.assets[0], ...legacyMedia.assets.filter(asset => asset.path.endsWith('.pdf'))]) {
  const media = await get(asset.path);
  assert.equal(media.status, 200, asset.path);
  assert.equal(createHash('sha256').update(Buffer.from(await media.arrayBuffer())).digest('hex'), asset.sha256);
}
for (const [path, type] of [['/assets/favicon.png', 'image/png'], ['/assets/apple-touch-icon.png', 'image/png'], ['/assets/images/0236-Latham-26-01-corinthian-14-main-SRGB-Medium-7ca06ef0bd2622cc-1024.jpg', 'image/jpeg']]) {
  const asset = await get(path);
  assert.equal(asset.status, 200, path);
  assert.equal(asset.headers.get('content-type'), type, path);
  await asset.body?.cancel();
}
console.log(`Verified ${base.origin}: all ${Object.keys(routePaths).length} pages noindex, retained canonicals, legacy redirects, both Functions, real 404, robots, icons/share image, and original media/PDFs.`);
