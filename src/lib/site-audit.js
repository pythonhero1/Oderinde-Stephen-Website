// Page checks for the website technology detector (/api/detect): search and AI readiness, security
// headers and page facts, read from the one HTML page and response headers already fetched. Each
// check reports pass, warn, fail or info with a plain-language detail. Nothing is scored or stored.

const attr = (tag, name) =>
  tag
    .match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'))
    ?.slice(1)
    .find((v) => v !== undefined);

const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, 'gi')) || [];

const decode = (text = '') =>
  text
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/\s+/g, ' ')
    .trim();

const meta = (html, key) => {
  const tag = tags(html, 'meta').find((t) => {
    const name = (attr(t, 'name') || attr(t, 'property') || '').toLowerCase();
    return name === key;
  });
  return tag ? decode(attr(tag, 'content') || '') : undefined;
};

const link = (html, rel) =>
  tags(html, 'link').find((t) => (attr(t, 'rel') || '').toLowerCase().split(/\s+/).includes(rel));

const clip = (text, size = 90) => (text.length > size ? `${text.slice(0, size - 1)}…` : text);

const check = (id, label, status, detail) => ({ id, label, status, detail });

export function seoChecks(html, headers, robots, sitemap) {
  const head = html.slice(0, 200_000);
  const checks = [];
  const title = decode(head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '');
  checks.push(
    !title
      ? check(
          'title',
          'Page title',
          'fail',
          'No title tag. Search results and browser tabs have nothing to show.',
        )
      : title.length < 20 || title.length > 65
        ? check(
            'title',
            'Page title',
            'warn',
            `${title.length} characters: “${clip(title)}”. Around 30–60 characters shows in full in most search results.`,
          )
        : check('title', 'Page title', 'pass', `${title.length} characters: “${clip(title)}”`),
  );
  const description = meta(head, 'description');
  checks.push(
    !description
      ? check(
          'description',
          'Meta description',
          'warn',
          'None set. Search engines will pick their own snippet from the page.',
        )
      : description.length < 70 || description.length > 165
        ? check(
            'description',
            'Meta description',
            'warn',
            `${description.length} characters. Around 120–160 characters is a good length for a search snippet.`,
          )
        : check(
            'description',
            'Meta description',
            'pass',
            `${description.length} characters: “${clip(description)}”`,
          ),
  );
  const h1s = (html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) || []).map((h) =>
    decode(h.replace(/<[^>]+>/g, ' ')),
  );
  checks.push(
    !h1s.length
      ? check(
          'h1',
          'Main heading (H1)',
          'fail',
          'No H1 heading in the HTML. It may be added by JavaScript, or missing.',
        )
      : h1s.length > 1
        ? check(
            'h1',
            'Main heading (H1)',
            'warn',
            `${h1s.length} H1 headings. One clear main heading is easier for people and search engines to read.`,
          )
        : check('h1', 'Main heading (H1)', 'pass', `“${clip(h1s[0] || '(empty)')}”`),
  );
  const canonical = link(head, 'canonical');
  checks.push(
    canonical
      ? check('canonical', 'Canonical URL', 'pass', clip(attr(canonical, 'href') || ''))
      : check(
          'canonical',
          'Canonical URL',
          'warn',
          'No canonical link. It tells search engines which address is the main one.',
        ),
  );
  const robotsMeta = `${meta(head, 'robots') || ''} ${headers.get('x-robots-tag') || ''}`;
  checks.push(
    /noindex/i.test(robotsMeta)
      ? check(
          'index',
          'Search indexing',
          'fail',
          'The page asks search engines not to index it (noindex).',
        )
      : check('index', 'Search indexing', 'pass', 'Indexing is allowed: no noindex tag or header.'),
  );
  const lang = attr(head.match(/<html\b[^>]*>/i)?.[0] || '', 'lang');
  checks.push(
    lang
      ? check('lang', 'Page language', 'pass', `lang="${clip(lang, 20)}"`)
      : check(
          'lang',
          'Page language',
          'warn',
          'No lang attribute on the html tag. Screen readers and translators use it.',
        ),
  );
  checks.push(
    meta(head, 'viewport')
      ? check('viewport', 'Mobile viewport', 'pass', 'A viewport tag is set for phones.')
      : check(
          'viewport',
          'Mobile viewport',
          'fail',
          'No viewport tag. The page may show zoomed out on phones.',
        ),
  );
  const og = ['og:title', 'og:description', 'og:image'].filter((key) => meta(head, key));
  checks.push(
    og.length === 3
      ? check(
          'social',
          'Social sharing tags',
          'pass',
          'Open Graph title, description and image are set.',
        )
      : check(
          'social',
          'Social sharing tags',
          'warn',
          og.length
            ? `Only ${og.join(', ')} set. Links shared on social media may look bare.`
            : 'No Open Graph tags. Links shared on social media may look bare.',
        ),
  );
  const types = new Set();
  for (const block of html.matchAll(
    /<script\b[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi,
  ))
    for (const match of block[1].matchAll(/"@type"\s*:\s*(\[[^\]]*\]|"[^"]+")/g))
      for (const type of match[1].matchAll(/"([^"]+)"/g)) types.add(type[1]);
  checks.push(
    types.size
      ? check(
          'schema',
          'Structured data',
          'pass',
          [...types].slice(0, 8).join(', ') + (types.size > 8 ? ` and ${types.size - 8} more` : ''),
        )
      : check(
          'schema',
          'Structured data',
          'warn',
          'No JSON-LD structured data. It helps search engines and AI answers understand the page.',
        ),
  );
  const images = tags(html, 'img');
  const noAlt = images.filter((img) => attr(img, 'alt') === undefined).length;
  checks.push(
    !images.length
      ? check('alt', 'Image alt text', 'info', 'No img tags in the HTML.')
      : noAlt
        ? check(
            'alt',
            'Image alt text',
            'warn',
            `${noAlt} of ${images.length} images have no alt attribute.`,
          )
        : check(
            'alt',
            'Image alt text',
            'pass',
            `All ${images.length} images have an alt attribute.`,
          ),
  );
  checks.push(
    robots === true
      ? check('robots', 'robots.txt', 'pass', 'Found at /robots.txt.')
      : robots === false
        ? check('robots', 'robots.txt', 'warn', 'No robots.txt file was found.')
        : check('robots', 'robots.txt', 'info', 'Could not be checked.'),
  );
  checks.push(
    sitemap
      ? check('sitemap', 'XML sitemap', 'pass', `Found: ${clip(sitemap)}`)
      : sitemap === false
        ? check(
            'sitemap',
            'XML sitemap',
            'warn',
            'No sitemap listed in robots.txt or at /sitemap.xml.',
          )
        : check('sitemap', 'XML sitemap', 'info', 'Could not be checked.'),
  );
  const hreflang = tags(head, 'link').filter((t) => attr(t, 'hreflang')).length;
  if (hreflang)
    checks.push(
      check(
        'hreflang',
        'Language versions',
        'info',
        `${hreflang} hreflang links to other language versions.`,
      ),
    );
  checks.push(
    link(head, 'icon') || link(head, 'apple-touch-icon')
      ? check('favicon', 'Favicon', 'pass', 'A site icon is set.')
      : check(
          'favicon',
          'Favicon',
          'info',
          'No icon link in the HTML; browsers will try /favicon.ico.',
        ),
  );
  return checks;
}

export function securityChecks(html, headers, finalUrl, httpsRedirect) {
  const https = finalUrl.startsWith('https:');
  const h = (name) => headers.get(name) || '';
  const csp = h('content-security-policy');
  const mixed = https
    ? (
        html.match(/\b(?:src|href)=["']http:\/\/[^"']+\.(?:js|css|png|jpe?g|gif|webp|svg)\b/gi) ||
        []
      ).length
    : 0;
  return [
    https
      ? check('https', 'HTTPS', 'pass', 'The page loads over a secure connection.')
      : check('https', 'HTTPS', 'fail', 'The page loads over plain HTTP.'),
    httpsRedirect === true
      ? check(
          'redirect',
          'HTTP to HTTPS redirect',
          'pass',
          'The http:// address redirects to https://.',
        )
      : httpsRedirect === false
        ? check(
            'redirect',
            'HTTP to HTTPS redirect',
            'warn',
            'The http:// address does not redirect to https://.',
          )
        : check('redirect', 'HTTP to HTTPS redirect', 'info', 'Could not be checked.'),
    h('strict-transport-security')
      ? check(
          'hsts',
          'HSTS',
          'pass',
          'Strict-Transport-Security tells browsers to always use HTTPS.',
        )
      : check('hsts', 'HSTS', 'warn', 'No Strict-Transport-Security header.'),
    csp
      ? check(
          'csp',
          'Content Security Policy',
          'pass',
          'A Content-Security-Policy header limits where scripts can load from.',
        )
      : check('csp', 'Content Security Policy', 'warn', 'No Content-Security-Policy header.'),
    h('x-frame-options') || /frame-ancestors/i.test(csp)
      ? check(
          'frames',
          'Clickjacking protection',
          'pass',
          'X-Frame-Options or frame-ancestors is set.',
        )
      : check(
          'frames',
          'Clickjacking protection',
          'warn',
          'Neither X-Frame-Options nor a frame-ancestors policy is set.',
        ),
    /nosniff/i.test(h('x-content-type-options'))
      ? check('nosniff', 'X-Content-Type-Options', 'pass', 'nosniff is set.')
      : check('nosniff', 'X-Content-Type-Options', 'warn', 'Not set to nosniff.'),
    h('referrer-policy')
      ? check('referrer', 'Referrer-Policy', 'pass', clip(h('referrer-policy'), 60))
      : check('referrer', 'Referrer-Policy', 'warn', 'No Referrer-Policy header.'),
    h('permissions-policy')
      ? check(
          'permissions',
          'Permissions-Policy',
          'pass',
          'Limits browser features such as camera and location.',
        )
      : check('permissions', 'Permissions-Policy', 'info', 'No Permissions-Policy header.'),
    ...(https
      ? [
          mixed
            ? check(
                'mixed',
                'Mixed content',
                'warn',
                `${mixed} files load over http:// on an https page.`,
              )
            : check('mixed', 'Mixed content', 'pass', 'No http:// files found on the page.'),
        ]
      : []),
  ];
}

export function pageFacts(html, finalUrl) {
  const host = new URL(finalUrl).hostname.replace(/^www\./, '');
  // Files the page loads (scripts, styles, images, frames), not ordinary links to other sites.
  const sources = [
    ...html.matchAll(
      /<(?:script|img|iframe|source|link|video|audio)\b[^>]*?\b(?:src|href)=["'](?:https?:)?\/\/([a-z0-9.-]+)/gi,
    ),
  ].map((m) => m[1].toLowerCase());
  const third = [...new Set(sources.filter((s) => !s.replace(/^www\./, '').endsWith(host)))];
  return {
    htmlBytes: new TextEncoder().encode(html).length,
    scripts: tags(html, 'script').filter((t) => attr(t, 'src')).length,
    inlineScripts: tags(html, 'script').filter((t) => !attr(t, 'src') && !/ld\+json/i.test(t))
      .length,
    stylesheets: tags(html, 'link').filter((t) => /stylesheet/i.test(attr(t, 'rel') || '')).length,
    images: tags(html, 'img').length,
    iframes: tags(html, 'iframe').length,
    thirdParty: third.length,
    thirdPartyHosts: third.slice(0, 15),
  };
}
