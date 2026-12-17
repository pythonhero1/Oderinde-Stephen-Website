// Website technology detector API (POST /api/detect), for /website-technology-detector/.
// Fetches one public HTML page (following up to four redirects, each checked against public DNS)
// and matches it against the signatures in src/lib/tech-signals.js. Nothing is stored.
import ipaddr from 'ipaddr.js';
import { detect } from '../../src/lib/tech-signals.js';

class ScanError extends Error {}
const maxBytes = 1_000_000;

function parsePublicUrl(input) {
  if (typeof input !== 'string' || input.length > 2048)
    throw new ScanError('Enter a public website address.');
  let url;
  try {
    url = new URL(input);
  } catch {
    throw new ScanError('Enter a valid website address.');
  }
  const host = url.hostname;
  if (
    !['https:', 'http:'].includes(url.protocol) ||
    url.port ||
    url.username ||
    url.password ||
    !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]*$/i.test(host) ||
    /(?:^|\.)(?:localhost|local|internal|test|invalid|example|onion|home|arpa)$/i.test(host)
  ) {
    throw new ScanError('Use a public HTTP or HTTPS website address.');
  }
  url.hash = '';
  return url;
}

async function checkPublicDns(host, signal) {
  const responses = await Promise.all(
    ['A', 'AAAA'].map(async (type) => {
      const endpoint = new URL('https://cloudflare-dns.com/dns-query');
      endpoint.search = new URLSearchParams({ name: host, type });
      const answer = await fetch(endpoint, {
        headers: { Accept: 'application/dns-json' },
        signal,
      });
      if (!answer.ok) throw new ScanError('Public DNS lookup was unavailable. Try again.');
      const dns = await answer.json();
      if (dns.Status !== 0) throw new ScanError('That website address could not be found.');
      return (dns.Answer || [])
        .filter((record) => [1, 28].includes(record.type))
        .map((record) => record.data);
    }),
  );
  const addresses = responses.flat();
  if (
    !addresses.length ||
    addresses.some((value) => {
      if (!ipaddr.isValid(value)) return true;
      const address = ipaddr.process(value);
      return (
        address.range() !== 'unicast' ||
        (address.kind() === 'ipv6' && !address.match(ipaddr.parse('2000::'), 3))
      );
    })
  )
    throw new ScanError('The website must point only to public internet addresses.');
}

async function scan(url, signal) {
  for (let hop = 0; hop <= 4; hop++) {
    await checkPublicDns(url.hostname, signal);
    const response = await fetch(url, {
      redirect: 'manual',
      signal,
      headers: { Accept: 'text/html, application/xhtml+xml' },
    });
    const location = response.headers.get('location');
    if ([301, 302, 303, 307, 308].includes(response.status) && location) {
      await response.body?.cancel();
      url = parsePublicUrl(new URL(location, url).href);
      continue;
    }
    if (
      !response.ok ||
      !response.body ||
      !/^(text\/html|application\/xhtml\+xml)\b/i.test(response.headers.get('content-type') || '')
    ) {
      await response.body?.cancel();
      throw new ScanError(
        'The site did not return a readable public page. It may block automated checks.',
      );
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let html = '';
    let size = 0;
    let truncated = false;
    try {
      while (size < maxBytes) {
        const { done, value } = await reader.read();
        if (done) break;
        html += decoder.decode(value.subarray(0, maxBytes - size), { stream: true });
        size += value.length;
        truncated = size >= maxBytes;
      }
      html += decoder.decode();
    } finally {
      await reader.cancel();
    }
    return {
      url: url.origin + url.pathname,
      findings: detect(html, response.headers),
      truncated,
    };
  }
  throw new ScanError('The site redirected too many times.');
}

const json = (body, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function onRequestPost({ request }) {
  // Browsers always send Origin on a POST; requiring it keeps other sites and scripts from
  // using this endpoint to fetch pages.
  if (request.headers.get('Origin') !== new URL(request.url).origin) {
    return json(
      { error: 'Open the website technology detector on this website to run a check.' },
      403,
    );
  }
  if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/json') {
    return json({ error: 'Send a JSON request.' }, 415);
  }
  let input;
  try {
    const body = await request.text();
    if (body.length > 4096) return json({ error: 'The website address is too long.' }, 413);
    input = JSON.parse(body);
  } catch {
    return json({ error: 'The request could not be read.' }, 400);
  }
  try {
    return json(await scan(parsePublicUrl(input?.url), AbortSignal.timeout(10000)));
  } catch (error) {
    if (error instanceof ScanError) return json({ error: error.message }, 422);
    return json(
      {
        error:
          error?.name === 'TimeoutError'
            ? 'The website took too long to respond. Try again or check another page.'
            : 'The website could not be reached. Check the address or try another page.',
      },
      502,
    );
  }
}
