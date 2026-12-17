// Website technology detector: signature matching and request checks (no network needed).
import test from 'node:test';
import assert from 'node:assert/strict';
import { detect } from '../src/lib/tech-signals.js';
import { onCloudflare, onRequestPost } from '../functions/api/detect.js';

const names = (findings) => findings.map(({ category, name }) => `${category}:${name}`);

test('detects platforms, builders, themes, plugins and the network edge', () => {
  const html =
    '<link href="/wp-content/themes/astra/style.css"><script src="/wp-content/plugins/elementor/x.js"></script>' +
    '<script src="/wp-content/plugins/woocommerce/a.js"></script><div data-elementor-id="5"></div>';
  const found = names(detect(html, new Headers({ 'x-vercel-id': 'abc' })));
  for (const expected of [
    'CMS:WordPress',
    'Commerce:WooCommerce',
    'Builder:Elementor',
    'Theme asset:astra',
    'Plugin asset:elementor',
    'Network:Vercel',
  ])
    assert.ok(found.includes(expected), expected);
  assert.equal(new Set(found).size, found.length, 'no duplicate findings');
});

test('Cloudflare comes from the IP addresses, not headers Cloudflare rewrites', () => {
  const headers = new Headers({ 'cf-ray': 'abc', server: 'cloudflare' });
  assert.ok(!names(detect('<p>Hi</p>', headers)).includes('Network:Cloudflare'));
  assert.ok(onCloudflare(['104.21.3.4']));
  assert.ok(onCloudflare(['2606:4700:3030::6815:1']));
  assert.ok(!onCloudflare(['151.101.0.81', '2a04:4e42::81']));
});

test('reports nothing for a page with no known traces', () => {
  assert.deepEqual(detect('<html><body><h1>Hello</h1></body></html>'), []);
});

const request = (body, headers = {}) =>
  new Request('https://oderindestephen.com/api/detect', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: 'https://oderindestephen.com',
      ...headers,
    },
    body: JSON.stringify(body),
  });

test('refuses requests from other sites', async () => {
  const response = await onRequestPost({
    request: request({ url: 'https://example.org/' }, { Origin: 'https://other.example' }),
  });
  assert.equal(response.status, 403);
});

test('refuses local, private and non-web addresses before fetching', async () => {
  for (const url of [
    'http://localhost/',
    'https://intranet.local/',
    'ftp://files.example.org/',
    'https://example.org:8443/',
    'http://127.0.0.1/',
  ]) {
    const response = await onRequestPost({ request: request({ url }) });
    assert.equal(response.status, 422, url);
  }
});
