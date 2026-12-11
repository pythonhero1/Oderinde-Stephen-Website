const measurementId = 'G-156SESNMF0';
const preferenceKey = 'oderinde-analytics-consent';
const panel = document.querySelector('#analytics-consent');
const settings = document.querySelector('[data-analytics-settings]');

if (panel && window.location.origin === 'https://oderindestephen.com') {
  const analyticsWindow = window;
  const disableKey = `ga-disable-${measurementId}`;
  let choice = null;
  let loaded = false;

  try {
    choice = localStorage.getItem(preferenceKey);
  } catch {
    // Keep analytics off until the visitor opts in on this page.
  }

  // Keep campaign tags (utm_*, gclid) so visits from ads and links are attributed, and drop
  // any other query values, which could carry personal details typed into forms.
  function campaignLocation() {
    const url = new URL(window.location.href);
    const kept = new URLSearchParams();
    for (const [key, value] of url.searchParams) {
      if (key.startsWith('utm_') || key === 'gclid') kept.set(key, value);
    }
    const query = kept.toString();
    return url.origin + url.pathname + (query ? `?${query}` : '');
  }

  function enableAnalytics() {
    if (loaded) return;
    loaded = true;
    analyticsWindow[disableKey] = false;
    const dataLayer = [];
    analyticsWindow.dataLayer = dataLayer;

    function gtag() {
      dataLayer.push(arguments);
    }

    analyticsWindow.gtag = gtag;
    gtag('js', new Date());
    gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: window.location.hostname,
      page_location: campaignLocation(),
      page_referrer: document.referrer ? new URL(document.referrer).origin : '',
    });

    const tag = document.createElement('script');
    tag.async = true;
    tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.append(tag);
  }

  function declineAnalytics() {
    analyticsWindow[disableKey] = true;
    for (const name of ['_ga', `_ga_${measurementId.slice(2)}`]) {
      document.cookie = `${name}=; Max-Age=0; Path=/; Secure`;
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${window.location.hostname}; Secure`;
    }
  }

  panel.hidden = choice === 'allow' || choice === 'decline';
  if (choice === 'allow') enableAnalytics();

  if (settings) {
    settings.hidden = false;
    settings.addEventListener('click', () => {
      panel.hidden = false;
      panel.querySelector('button')?.focus();
    });
  }

  for (const button of panel.querySelectorAll('[data-analytics-choice]')) {
    button.addEventListener('click', () => {
      choice = button.dataset.analyticsChoice ?? 'decline';
      try {
        localStorage.setItem(preferenceKey, choice);
      } catch {
        // Apply the choice to this page even when storage is unavailable.
      }
      if (choice === 'allow') enableAnalytics();
      else declineAnalytics();
      panel.hidden = true;
      settings?.focus();
    });
  }
}
