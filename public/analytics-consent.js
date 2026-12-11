// Cookie consent for oderindestephen.com. Google Analytics loads only after a visitor opts in,
// and only on the live domain. The choice is kept for 12 months (in a first-party cookie, with
// localStorage as a copy), then the visitor is asked again. Bump VERSION when the uses change.
const measurementId = 'G-156SESNMF0';
const VERSION = 2;
const KEY = 'oderinde-consent';
const MAX_AGE = 60 * 60 * 24 * 365;
const live = location.hostname === 'oderindestephen.com';

const banner = document.querySelector('#consent-banner');
const dialog = document.querySelector('#consent-preferences');
const toggle = document.querySelector('#consent-analytics');
const gpc = navigator.globalPrivacyControl === true;

const style = document.createElement('style');
style.textContent = `
.cc{position:fixed;z-index:1001;bottom:max(16px,env(safe-area-inset-bottom));left:max(16px,env(safe-area-inset-left));box-sizing:border-box;width:min(440px,calc(100% - 32px));padding:18px 20px;border:1px solid var(--pm-line,#e2e8f4);border-radius:20px;background:var(--pm-surface,#fff);box-shadow:0 24px 60px -24px rgb(11 20 48/45%);color:var(--pm-soft,#44536c);font-size:14px;line-height:1.5}
.cc p,.cc-dialog p{margin:0}
.cc a,.cc-dialog a{color:var(--pm-ink,#0b1430);text-decoration:underline}
.cc-title{margin-bottom:6px!important;color:var(--pm-ink,#0b1430);font-size:16px;font-weight:750}
.cc-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.cc-btn,[data-consent-open]{flex:1 1 0;min-height:44px;padding:0 14px;border:1px solid #3d5ce6;border-radius:12px;background:#3d5ce6;color:#fff;font:inherit;font-weight:700;cursor:pointer;white-space:nowrap}
.cc-link{flex-basis:100%;min-height:36px;border:0;background:none;color:var(--pm-ink,#0b1430);font:inherit;font-weight:650;text-decoration:underline;cursor:pointer}
.cc-dialog{box-sizing:border-box;width:min(520px,calc(100% - 24px));max-height:calc(100% - 24px);padding:22px;border:1px solid var(--pm-line,#e2e8f4);border-radius:20px;background:var(--pm-surface,#fff);color:var(--pm-soft,#44536c);font-size:14px;line-height:1.5}
.cc-dialog::backdrop{background:rgb(11 20 48/45%)}
.cc-dialog form>p{margin-bottom:12px}
.cc-cat{margin-bottom:10px;padding:12px 14px;border:1px solid var(--pm-line,#e2e8f4);border-radius:14px}
.cc-cat__head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:4px;color:var(--pm-ink,#0b1430)}
.cc-always{color:#24784e;font-size:13px;font-weight:700}
.cc-switch{width:44px;height:24px;margin:0;accent-color:#3d5ce6;cursor:pointer}
.cc-gpc{padding:10px 12px;border-radius:12px;background:#eef2ff;color:#253b93}
[data-consent-open]{flex:none;min-height:0;padding:0;border:0;background:none;color:inherit;font-weight:inherit;text-decoration:underline}
@media (max-width:640px){.cc{right:12px;left:12px;bottom:max(12px,env(safe-area-inset-bottom));width:auto}}`;
document.head.append(style);

function read() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(KEY) || 'null');
  } catch {}
  if (!saved) {
    const match = document.cookie.match(/(?:^|; )oderinde_consent=(\d+)\.([01])\.(\d+)/);
    if (match) saved = { v: +match[1], analytics: match[2] === '1', at: +match[3] };
  }
  if (!saved) {
    // Choices made with the earlier banner still count until they expire.
    try {
      const old = localStorage.getItem('oderinde-analytics-consent');
      if (old) saved = { v: VERSION, analytics: old === 'allow', at: Date.now() };
    } catch {}
  }
  if (!saved || saved.v !== VERSION || Date.now() - saved.at > MAX_AGE * 1000) return null;
  return saved;
}

function write(analytics) {
  const record = { v: VERSION, analytics, at: Date.now() };
  try {
    localStorage.setItem(KEY, JSON.stringify(record));
    localStorage.removeItem('oderinde-analytics-consent');
  } catch {}
  document.cookie = `oderinde_consent=${VERSION}.${analytics ? 1 : 0}.${record.at}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
  return record;
}

let loaded = false;
function gtag() {
  window.dataLayer.push(arguments);
}
function startAnalytics() {
  window[`ga-disable-${measurementId}`] = false;
  if (!live) return;
  if (loaded) {
    gtag('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = gtag;
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  gtag('js', new Date());
  gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: campaignLocation(),
    page_referrer: document.referrer ? new URL(document.referrer).origin : '',
  });
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(tag);
}

function stopAnalytics() {
  window[`ga-disable-${measurementId}`] = true;
  if (loaded) gtag('consent', 'update', { analytics_storage: 'denied' });
  const root = location.hostname.replace(/^www\./, '');
  for (const pair of document.cookie.split('; ')) {
    const name = pair.split('=')[0];
    if (!name.startsWith('_ga')) continue;
    for (const domain of ['', `; Domain=${root}`, `; Domain=.${root}`])
      document.cookie = `${name}=; Max-Age=0; Path=/${domain}`;
  }
}

// Keep campaign tags (utm_*, gclid) so visits from ads and links are attributed, and drop any
// other query values, which could carry personal details typed into forms.
function campaignLocation() {
  const url = new URL(location.href);
  const kept = new URLSearchParams();
  for (const [key, value] of url.searchParams)
    if (key.startsWith('utm_') || key === 'gclid') kept.set(key, value);
  const query = kept.toString();
  return url.origin + url.pathname + (query ? `?${query}` : '');
}

function apply(analytics) {
  const previous = read();
  write(analytics);
  if (banner) banner.hidden = true;
  if (dialog?.open) dialog.close();
  if (analytics) startAnalytics();
  else {
    stopAnalytics();
    // A page that already ran Google Analytics is reloaded so nothing keeps measuring.
    if (previous?.analytics && loaded) location.reload();
  }
}

function openPreferences() {
  if (!dialog) return;
  const saved = read();
  if (toggle) toggle.checked = saved ? saved.analytics : false;
  const note = dialog.querySelector('.cc-gpc');
  if (note) note.hidden = !gpc;
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
}

// One listener for every consent control, so buttons work wherever they appear on the page.
document.addEventListener('click', (event) => {
  const target = event.target instanceof Element ? event.target : null;
  const control = target?.closest('[data-consent], [data-consent-open]');
  if (!control) return;
  event.preventDefault();
  const action = control.getAttribute('data-consent');
  if (action === 'accept') apply(true);
  else if (action === 'reject') apply(false);
  else if (action === 'save') apply(Boolean(toggle?.checked));
  else openPreferences();
});

for (const opener of document.querySelectorAll('[data-consent-open]')) opener.hidden = false;

const saved = read();
if (saved) {
  // An explicit opt-in made here takes priority over a Global Privacy Control signal.
  if (saved.analytics) startAnalytics();
} else if (banner) {
  banner.hidden = false;
}
