// Website technology detector: signature matching and request checks (no network needed).
import test from 'node:test';
import assert from 'node:assert/strict';
import { detect } from '../src/lib/tech-signals.js';
import { onRequestPost } from '../functions/api/detect.js';

const names = (findings) => findings.map(({ category, name }) => `${category}:${name}`);

test('detects platforms, builders, themes, plugins and the network edge', () => {
  const html =
    '<link href="/wp-content/themes/astra/style.css"><script src="/wp-content/plugins/elementor/x.js"></script>' +
    '<script src="/wp-content/plugins/woocommerce/a.js"></script><div data-elementor-id="5"></div>';
  const found = names(detect(html, new Headers({ 'cf-ray': 'abc', server: 'cloudflare' })));
  for (const expected of [
    'CMS:WordPress',
    'Commerce:WooCommerce',
    'Builder:Elementor',
    'Theme asset:astra',
    'Plugin asset:elementor',
    'Network:Cloudflare',
  ])
    assert.ok(found.includes(expected), expected);
  assert.equal(new Set(found).size, found.length, 'no duplicate findings');
});

test('a cf-ray header alone does not report Cloudflare', () => {
  const found = names(detect('<p>Hi</p>', new Headers({ 'cf-ray': 'abc', server: 'nginx' })));
  assert.ok(!found.includes('Network:Cloudflare'));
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
