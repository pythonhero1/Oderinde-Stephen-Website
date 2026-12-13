// Website screenshot tool (/website-screenshot-generator/): captures a public webpage at desktop
// or mobile size through Cloudflare Browser Run and returns the PNG. Ported from the Snapshot
// Studio project. Needs two settings on the Pages project (Settings → Variables and Secrets):
// CF_ACCOUNT_ID and CF_BROWSER_RUN_TOKEN (an API token with Browser Run – Edit, stored as a
// secret). Without them the page keeps showing its sample previews.
const viewports = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844, isMobile: true, hasTouch: true },
};

function error(message, status) {
  return Response.json({ message }, { status, headers: { 'Cache-Control': 'no-store' } });
}

// Only public http(s) addresses with a real domain name: no IPs, ports, logins or local names.
function publicUrl(value) {
  if (typeof value !== 'string' || value.length > 2048) return null;
  let url;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  const hostname = url.hostname.replace(/\.$/, '');
  const domain = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]*$/i;
  const reserved = /(?:^|\.)(?:localhost|local|internal|test|invalid|example|onion|home|arpa)$/i;
  if (
    !['http:', 'https:'].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.port ||
    !domain.test(hostname) ||
    reserved.test(hostname)
  )
    return null;
  return url.href;
}

export async function onRequestPost({ request, env }) {
  // Browsers always send Origin on a POST; requiring it keeps other sites and scripts from
  // spending the Browser Run quota through this endpoint.
  if (request.headers.get('Origin') !== new URL(request.url).origin) {
    return error('Open the screenshot generator on this website to capture a page.', 403);
  }
  if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/json') {
    return error('Send a JSON request.', 415);
  }

  let input;
  try {
    const body = await request.text();
    if (body.length > 4096) return error('The website address is too long.', 413);
    input = JSON.parse(body);
  } catch {
    return error('The capture request could not be read.', 400);
  }

  const url = publicUrl(input?.url);
  if (
    !url ||
    !Object.hasOwn(viewports, input?.device) ||
    !['viewport', 'full'].includes(input?.mode)
  ) {
    return error('Enter a public HTTP or HTTPS website address.', 400);
  }

  const { CF_ACCOUNT_ID, CF_BROWSER_RUN_TOKEN } = env;
  if (!/^[a-f0-9]{32}$/i.test(CF_ACCOUNT_ID ?? '') || !CF_BROWSER_RUN_TOKEN) {
    return error('Live capture is not switched on yet. The sample previews still work.', 503);
  }

  const endpoint = `https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/browser-run/screenshot`;
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${CF_BROWSER_RUN_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        url,
        viewport: viewports[input.device],
        screenshotOptions: { type: 'png', fullPage: input.mode === 'full' },
        gotoOptions: { waitUntil: 'domcontentloaded', timeout: 20000 },
        waitForTimeout: 500,
        actionTimeout: 10000,
      }),
      signal: AbortSignal.timeout(45000),
    });
    if (response.status === 429) {
      const seconds = Number(response.headers.get('Retry-After')) || 10;
      await response.body?.cancel();
      return Response.json(
        { message: 'The screenshot service is busy. Try again shortly.' },
        { status: 429, headers: { 'Retry-After': String(seconds), 'Cache-Control': 'no-store' } },
      );
    }
    if (!response.ok || response.headers.get('Content-Type')?.split(';')[0] !== 'image/png') {
      await response.body?.cancel();
      if ([401, 403].includes(response.status)) {
        return error('The screenshot service could not be authorised.', 503);
      }
      return error(
        'This webpage could not be captured. Check the address or try another site.',
        502,
      );
    }
    return new Response(response.body, {
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return error('The screenshot service timed out or could not be reached. Try again.', 502);
  }
}
