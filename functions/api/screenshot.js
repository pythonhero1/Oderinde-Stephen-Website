// Website screenshot tool (/website-screenshot-generator/): captures a public webpage at desktop
// or mobile size through Cloudflare Browser Run and returns the PNG. Ported from the Snapshot
// Studio project. Needs two settings on the Pages project (Settings → Variables and Secrets):
// CF_ACCOUNT_ID and CF_BROWSER_RUN_TOKEN (an API token with Browser Run – Edit, stored as a
// secret). Without them the page keeps showing its sample previews.
const viewports = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844, isMobile: true, hasTouch: true },
};

// Cookie and consent banners are hidden in captures, three ways: the scripts of the common
// consent services are blocked, their known elements are hidden with CSS, and any other fixed
// or sticky box that talks about cookies or consent and offers accept/reject buttons is removed
// (with its backdrop and any scroll lock) as it appears.
const consentHosts = [
  'cookielaw\\.org',
  'onetrust\\.com',
  'cookiebot\\.com',
  'cookieyes\\.com',
  'usercentrics\\.eu',
  'privacy-mgmt\\.com',
  'didomi\\.io',
  'quantcast\\.mgr\\.consensu\\.org',
  'consensu\\.org',
  'trustarc\\.com',
  'truste\\.com',
  'iubenda\\.com',
  'termly\\.io',
  'osano\\.com',
  'cookie-script\\.com',
  'consentmanager\\.net',
  'cookiefirst\\.com',
  'cookiehub\\.(?:net|eu)',
  'clickiocmp\\.com',
];

const bannerSelectors = [
  '#consent-banner',
  '#consent-preferences',
  '#onetrust-consent-sdk',
  '#onetrust-banner-sdk',
  '.onetrust-pc-dark-filter',
  '#CybotCookiebotDialog',
  '#CybotCookiebotDialogBodyUnderlay',
  '#cookie-law-info-bar',
  '.cky-consent-container',
  '.cky-overlay',
  '.cli-modal-backdrop',
  '#cmplz-cookiebanner-container',
  '.cmplz-cookiebanner',
  '#moove_gdpr_cookie_info_bar',
  '#usercentrics-root',
  '#usercentrics-cmp-ui',
  '#didomi-host',
  '.qc-cmp2-container',
  '#truste-consent-track',
  '#consent_blackbar',
  '.iubenda-cs-container',
  '#iubenda-cs-banner',
  '.termly-styles-root',
  '.osano-cm-window',
  '.osano-cm-dialog',
  '#cookiescript_injected',
  '#cookie-notice',
  '#cookie-banner',
  '.cookie-banner',
  '#cookieBanner',
  '#cookie-consent',
  '.cookie-consent',
  '#gdpr-cookie-notice',
  '.cc-window',
  '.cc-revoke',
  '#hs-eu-cookie-confirmation',
  '#shopify-pc__banner',
  '.shopify-pc__banner',
  '[data-hook="consent-banner-root"]',
  '.fc-consent-root',
  '[id^="sp_message_container"]',
].join(',');

const bannerCss = `${bannerSelectors} { display: none !important; visibility: hidden !important; }`;

const bannerScript = `(() => {
  const known = ${JSON.stringify(bannerSelectors)};
  const frames = /consent|cookie|privacy|gdpr|\\bcmp\\b|sp_message/i;
  const words = /cookie|consent|gdpr|privacy (choices|settings|preferences)/i;
  const buttons = /accept|agree|allow|reject|decline|deny|got it|okay|^ok$|manage|preferences|settings|customi[sz]e|continue|close/i;
  let removed = false;
  const isBanner = (el) => {
    if (!el.isConnected || el.matches('header, nav, header *, nav *')) return false;
    const style = getComputedStyle(el);
    if (!['fixed', 'sticky'].includes(style.position) && !(el.tagName === 'DIALOG' && el.open)) return false;
    // Some services (Sourcepoint, TCF pop-ups) draw the banner inside a frame.
    if ([...el.querySelectorAll('iframe')].some((f) => frames.test([f.title, f.id, f.name, f.src].join(' ')))) return true;
    const text = el.innerText || '';
    if (text.length > 2500 || !words.test(text)) return false;
    return [...el.querySelectorAll('button, a, [role="button"], input[type="button"], input[type="submit"]')]
      .some((b) => buttons.test((b.innerText || b.value || b.getAttribute('aria-label') || '').trim()));
  };
  const sweep = () => {
    if (document.querySelector(known)) removed = true;
    for (const el of document.querySelectorAll('body *')) {
      if (isBanner(el)) { el.remove(); removed = true; }
    }
    if (!removed) return;
    for (const el of document.querySelectorAll('body *')) {
      if (el.isConnected && getComputedStyle(el).position === 'fixed' && el.children.length === 0 &&
          !(el.innerText || '').trim() && el.offsetWidth >= innerWidth * 0.9 &&
          el.offsetHeight >= innerHeight * 0.9) el.remove();
    }
    for (const el of [document.documentElement, document.body]) {
      el.style.setProperty('overflow-y', 'auto', 'important');
      if (getComputedStyle(el).position === 'fixed') el.style.setProperty('position', 'static', 'important');
    }
  };
  let queued = false;
  const queue = () => {
    if (queued) return;
    queued = true;
    setTimeout(() => { queued = false; sweep(); }, 150);
  };
  sweep();
  new MutationObserver(queue).observe(document.documentElement, { childList: true, subtree: true });
  let runs = 0;
  const timer = setInterval(() => { sweep(); if (++runs >= 12) clearInterval(timer); }, 500);
})();`;

// The consent services' own websites can still be captured: their domain is not blocked then.
// level 2: block, style and script; 1: block and style only (for sites whose security policy
// refuses injected scripts); 0: nothing.
const bannerHiding = (hostname, level) => ({
  ...(level >= 1 && {
    rejectRequestPattern: consentHosts
      .filter((host) => !new RegExp(`(^|\\.)${host}$`, 'i').test(hostname))
      .map((host) => `^https?://([^/]*\\.)?${host}/`),
    addStyleTag: [{ content: bannerCss }],
  }),
  ...(level >= 2 && { addScriptTag: [{ content: bannerScript }] }),
});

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
  const deadline = Date.now() + 45000;
  const send = (level) =>
    fetch(endpoint, {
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
        waitForTimeout: 1500,
        actionTimeout: 10000,
        ...bannerHiding(new URL(url).hostname, level),
      }),
      signal: AbortSignal.timeout(Math.max(1000, deadline - Date.now())),
    });
  try {
    let level = 2;
    let busyRetries = 0;
    let response;
    for (let attempt = 0; attempt < 4; attempt++) {
      response = await send(level);
      // If a capture with banner hiding fails (a site refusing the injected script, say), try
      // again with less of it rather than failing, while there is time.
      if (
        !response.ok &&
        ![401, 403, 429].includes(response.status) &&
        level > 0 &&
        deadline - Date.now() > 15000
      ) {
        await response.body?.cancel();
        level -= 1;
        continue;
      }
      // Busy: wait briefly and try once more here, so most visitors never see the message.
      const wait = (Number(response.headers.get('Retry-After')) || 3) * 1000;
      if (response.status !== 429 || busyRetries++ >= 1 || wait > 6000) break;
      if (Date.now() + wait + 15000 > deadline) break;
      await response.body?.cancel();
      await new Promise((resolve) => setTimeout(resolve, wait));
    }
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
