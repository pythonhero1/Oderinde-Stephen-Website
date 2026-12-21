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

test('reports evidence strength, matched text, versions and third-party tools', async () => {
  const { detect: run } = await import('../src/lib/tech-signals.js');
  const html =
    '<meta name="generator" content="WordPress 6.7.1"><script src="/wp-includes/js/jquery/jquery.min.js?ver=3.7.1"></script>' +
    '<script src="https://www.googletagmanager.com/gtag/js?id=G-TEST"></script><script src="https://js.stripe.com/v3"></script>' +
    '<div class="wpb_wrapper"></div>';
  const found = run(html, new Headers({ 'x-kinsta-cache': 'HIT' }));
  const by = (name) => found.find((f) => f.name === name);
  assert.equal(by('WordPress').version, '6.7.1');
  assert.equal(by('WordPress').confidence, 'strong');
  assert.equal(by('jQuery').version, '3.7.1');
  assert.equal(by('Google Analytics').category, 'Analytics');
  assert.equal(by('Stripe').category, 'Payments');
  assert.equal(by('Kinsta').category, 'Hosting');
  assert.equal(by('WPBakery').confidence, 'likely', 'one class name is only likely');
  assert.match(by('Stripe').excerpt, /js\.stripe\.com/);
});

test('page checks flag missing SEO basics and security headers', async () => {
  const { seoChecks, securityChecks, pageFacts } = await import('../src/lib/site-audit.js');
  const good =
    '<html lang="en"><head><title>A clear page title for search results</title>' +
    '<meta name="description" content="' +
    'A useful description of this page. '.repeat(4) +
    '">' +
    '<meta name="viewport" content="width=device-width"><link rel="canonical" href="https://example.org/">' +
    '<meta property="og:title" content="x"><meta property="og:description" content="x"><meta property="og:image" content="x">' +
    '<script type="application/ld+json">{"@type":"Organization"}</script></head><body><h1>Hello</h1><img src="a.png" alt=""></body></html>';
  const status = (list) => Object.fromEntries(list.map((c) => [c.id, c.status]));
  const passes = status(seoChecks(good, new Headers(), true, 'https://example.org/sitemap.xml'));
  for (const id of [
    'title',
    'description',
    'h1',
    'canonical',
    'index',
    'lang',
    'viewport',
    'social',
    'schema',
    'alt',
    'robots',
    'sitemap',
  ])
    assert.equal(passes[id], 'pass', id);
  const bad = status(
    seoChecks(
      '<html><body><h1>a</h1><h1>b</h1><img src="x"></body></html>',
      new Headers({ 'x-robots-tag': 'noindex' }),
      false,
      false,
    ),
  );
  assert.equal(bad.title, 'fail');
  assert.equal(bad.h1, 'warn');
  assert.equal(bad.index, 'fail');
  assert.equal(bad.alt, 'warn');
  const security = status(
    securityChecks(
      '<img src="http://cdn.example.org/a.png">',
      new Headers({ 'strict-transport-security': 'max-age=1' }),
      'https://example.org/',
      true,
    ),
  );
  assert.equal(security.hsts, 'pass');
  assert.equal(security.csp, 'warn');
  assert.equal(security.mixed, 'warn');
  const facts = pageFacts(
    '<script src="https://cdn.other.net/a.js"></script><a href="https://elsewhere.org/">x</a>',
    'https://example.org/',
  );
  assert.deepEqual(
    facts.thirdPartyHosts,
    ['cdn.other.net'],
    'links are not counted as loaded services',
  );
});

test('detects Showit from its hosting header', () => {
  const found = names(
    detect('<p>Hi</p>', new Headers({ 'x-showit': 'hosted', 'x-powered-by': 'WP Engine' })),
  );
  assert.ok(found.includes('CMS:Showit'));
  assert.ok(found.includes('Hosting:WP Engine'));
});
