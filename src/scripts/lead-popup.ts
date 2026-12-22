// Page-aware enquiry pop-up. Loaded by effects.ts after the page is ready, so it never delays content.
// The heading, choices and message prompt follow the page the visitor is reading: its breadcrumb,
// path and article type. It shows once per visit, after half the page is read, 40 seconds, or the
// pointer leaving the window. Closing it hides it for 7 days; sending it hides it for good.
import css from '../styles/lead-popup.css?inline';
import contact from '../config/contact.json';
import site from '../config/site.json';

const path = location.pathname;
const skip =
  /^\/(contact|proposal|privacy|terms|cookies|accessibility|sitemap|tools|website-checklist|website-screenshot-generator|website-technology-detector|image-background-remover|qr-code-generator|pdf-merger|jpg-to-pdf-converter|image-compressor-resizer|404)(\/|$)/;
const store = (() => {
  try {
    return localStorage;
  } catch {
    return undefined;
  }
})();
const muted = () => {
  const until = Number(store?.getItem('lp-hide') || 0);
  return (
    store?.getItem('lp-sent') === '1' || until > Date.now() || sessionStorage.getItem('lp-seen')
  );
};

type Variant = {
  key: string;
  eyebrow: string;
  title: string;
  lead: string;
  ask: string;
  choices: string[];
  prompt: string;
  points: string[];
  agency?: boolean;
};

const crumbs = [...document.querySelectorAll('.tm-crumbs li')].map((li) => li.textContent!.trim());
const topic = crumbs.at(-1) || '';
const parent = crumbs.at(-2) || '';
const isArticle =
  document.querySelector('meta[property="og:type"]')?.getAttribute('content') === 'article';
const has = (pattern: RegExp) => pattern.test(`${path} ${topic}`.toLowerCase());
const points = [
  'A free, written proposal',
  'A personal reply by email',
  'No pressure, no obligation',
];

function pick(): Variant {
  const base = {
    eyebrow: isArticle ? 'From the guide' : topic && topic !== 'Home' ? topic : 'Website projects',
    lead: 'Tell me a little about it and I will reply personally with honest next steps.',
    ask: 'What do you need?',
    points,
  };
  if (has(/white-label/))
    return {
      ...base,
      key: 'agency',
      agency: true,
      eyebrow: 'White label for agencies',
      title: 'Need a developer your clients never see?',
      lead: 'Send the task you want to outsource. Each task is quoted by its type and workload.',
      ask: 'What kind of agency are you?',
      choices: [
        'SEO',
        'Branding & design',
        'Digital marketing',
        'Social media',
        'PPC',
        'Web design',
        'Development',
        'Other',
      ],
      prompt: 'Describe the task, the platform and your deadline.',
      points: [
        'Built under your brand',
        'Your client work stays private',
        'NDA welcome before we start',
      ],
    };
  if (has(/automation|n8n|zapier|make\.com|crm|ai agent|invoice|reporting/))
    return {
      ...base,
      key: 'automation',
      title: 'Which task should run on its own?',
      choices: [
        'Leads & CRM',
        'Email follow-up',
        'Invoices & documents',
        'Reports & data sync',
        'AI agent',
        'Not sure yet',
      ],
      prompt: 'Which tools do you use, and what do you do by hand today?',
    };
  if (has(/migration|wix-to|shopify-migration/))
    return {
      ...base,
      key: 'migration',
      title: 'Planning a platform move?',
      choices: ['Wix to WordPress', 'WooCommerce ↔ Shopify', 'Another platform', 'Not sure yet'],
      prompt: 'Which platform are you on now, and where do you want to go?',
    };
  if (has(/maintenance|performance|speed|\bcare\b/))
    return {
      ...base,
      key: 'care',
      title: 'Want your website looked after?',
      choices: ['Monthly maintenance', 'One-off fix', 'Speed & security', 'Not sure yet'],
      prompt: 'What platform is the site on, and what needs attention?',
    };
  if (has(/commerce|\bstores?\b|shop|b2b/))
    return {
      ...base,
      key: 'store',
      title: 'Ready to sell more online?',
      choices: ['New store', 'Store redesign', 'Move my store', 'Add features', 'Not sure yet'],
      prompt: 'What do you sell, and roughly how many products?',
    };
  if (has(/redesign/))
    return {
      ...base,
      key: 'redesign',
      title: 'Is your website ready for a refresh?',
      choices: ['Full redesign', 'New look, same content', 'Move platform too', 'Not sure yet'],
      prompt: 'Share your current site address and what is not working.',
    };
  if (path.startsWith('/platforms/'))
    return {
      ...base,
      key: 'platform',
      eyebrow: `${parent && parent !== 'Platforms' && parent !== 'Home' ? parent : topic} specialist`,
      title: `Need help with ${topic}?`,
      choices: ['New website', 'Redesign', 'Fix or maintain', 'Move platform', 'Not sure yet'],
      prompt: 'Share your site address, if you have one, and what you need.',
    };
  if (has(/^\/pricing/))
    return {
      ...base,
      key: 'pricing',
      eyebrow: 'Pricing',
      title: 'Get a price for your exact project',
      ask: 'Rough budget',
      choices: ['Under £1,000', '£1,000–£3,000', '£3,000–£7,500', '£7,500+', 'Not decided yet'],
      prompt: 'What are you planning to build?',
    };
  if (isArticle)
    return {
      ...base,
      key: 'article',
      eyebrow: 'From the guide',
      title: 'Want help putting this into practice?',
      choices: ['New website', 'Redesign', 'Online store', 'Automation', 'Not sure yet'],
      prompt: 'What are you working on, and where are you stuck?',
    };
  return {
    ...base,
    key: topic && topic !== 'Home' ? 'service' : 'general',
    title:
      topic && topic !== 'Home'
        ? `Get a free proposal for ${topic.toLowerCase()}`
        : 'Have a website project in mind?',
    choices: ['New website', 'Redesign', 'Online store', 'Automation', 'Not sure yet'],
    prompt: 'What are you planning, and when would you like to start?',
  };
}

const escape = (text: string) =>
  text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

function build(v: Variant) {
  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);
  const dialog = document.createElement('dialog');
  dialog.className = 'lp';
  dialog.tabIndex = -1;
  dialog.setAttribute('aria-labelledby', 'lp-title');
  const icon = (d: string) =>
    `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  dialog.innerHTML = `
<button class="lp-close" type="button" aria-label="Close" data-lp-close>${icon('M6 6l12 12M18 6 6 18')}</button>
<div class="lp-art">
  <span class="lp-orb" aria-hidden="true"></span><span class="lp-glass" aria-hidden="true"></span><span class="lp-bar" aria-hidden="true"></span>
  <p class="lp-eyebrow"><i></i>${escape(v.eyebrow)}</p>
  <p class="lp-title" id="lp-title">${escape(v.title)}</p>
  <p class="lp-lead">${escape(v.lead)}</p>
  <ul class="lp-points">${v.points.map((p) => `<li>${icon('M5 12.5l4.2 4L19 7')}${escape(p)}</li>`).join('')}</ul>
</div>
<form class="lp-form" action="${contact.endpoint}" method="post" novalidate>
  <input type="hidden" name="_subject" value="Pop-up enquiry: ${escape(topic && topic !== 'Home' ? topic : v.eyebrow)}">
  <input type="hidden" name="page" value="${escape(path)}">
  <input type="hidden" name="popup" value="${v.key}">
  <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" class="lp-trap" aria-hidden="true">
  <fieldset class="lp-choices"><legend>${escape(v.ask)}</legend>
    ${v.choices.map((c, i) => `<label><input type="radio" name="${v.agency ? 'agency_type' : 'need'}" value="${escape(c)}"${i ? '' : ' required'}><span>${escape(c)}</span></label>`).join('')}
  </fieldset>
  <div class="lp-row">
    <label class="lp-field"><span>Name</span><input name="name" autocomplete="name" required></label>
    <label class="lp-field"><span>${v.agency ? 'Work email' : 'Email'}</span><input name="email" type="email" autocomplete="email" required></label>
  </div>
  <label class="lp-field"><span>${v.agency ? 'Agency website' : 'Website'} <em>optional</em></span><input name="website" type="url" inputmode="url" placeholder="https://"></label>
  <label class="lp-field"><span>Message</span><textarea name="message" rows="3" required placeholder="${escape(v.prompt)}"></textarea></label>
  <p class="lp-status" role="status" aria-live="polite"></p>
  <div class="lp-actions">
    <button class="lp-send" type="submit">Send my enquiry ${icon('M5 12h14M13 6l6 6-6 6')}</button>
    <a class="lp-call" href="${site.booking}" target="_blank" rel="noopener">Or book a free call</a>
  </div>
</form>
<div class="lp-done" tabindex="-1" hidden>
  <span class="lp-done__tick">${icon('M5 12.5l4.2 4L19 7')}</span>
  <p class="lp-title">Thank you, message received.</p>
  <p class="lp-lead">I read every message personally and will reply by email.</p>
  <button class="lp-send" type="button" data-lp-close>Close</button>
</div>`;
  document.body.append(dialog);

  const form = dialog.querySelector('form')!;
  const status = dialog.querySelector<HTMLElement>('.lp-status')!;
  const close = () => {
    if (!form.hidden) store?.setItem('lp-hide', String(Date.now() + 7 * 864e5));
    dialog.close();
  };
  for (const b of dialog.querySelectorAll('[data-lp-close]')) b.addEventListener('click', close);
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) close();
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const bad = form.querySelector<HTMLInputElement>('input:invalid, textarea:invalid');
    if (bad) {
      status.className = 'lp-status is-error';
      status.textContent =
        bad.type === 'radio'
          ? 'Please choose an option.'
          : 'Please complete the highlighted field.';
      form.classList.add('is-checked');
      (bad.type === 'radio'
        ? form.querySelector<HTMLInputElement>('.lp-choices input')
        : bad)!.focus();
      return;
    }
    const send = form.querySelector<HTMLButtonElement>('.lp-send')!;
    send.disabled = true;
    status.className = 'lp-status';
    status.textContent = 'Sending…';
    try {
      const data = new FormData(form);
      // The Formspree form requires name, email, message and service on every submission.
      data.set(
        'service',
        String(data.get('need') ?? data.get('agency_type') ?? '') || 'Pop-up enquiry',
      );
      const response = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error(String(response.status));
      store?.setItem('lp-sent', '1');
      form.hidden = true;
      const done = dialog.querySelector<HTMLElement>('.lp-done')!;
      done.hidden = false;
      dialog.classList.add('is-sent');
      done.focus();
    } catch {
      status.className = 'lp-status is-error';
      status.textContent =
        'Sorry, the message did not send. Please try again or email Contact@oderindestephen.com.';
      send.disabled = false;
    }
  });
  return dialog;
}

if (!skip.test(path) && typeof HTMLDialogElement === 'function' && !muted()) {
  let shown = false;
  const start = Date.now();
  const show = () => {
    if (shown || muted()) return;
    // Wait while the cookie banner, the project chat or another dialog is on screen.
    if (document.querySelector('#consent-banner:not([hidden]), dialog[open]'))
      return void setTimeout(show, 4000);
    shown = true;
    sessionStorage.setItem('lp-seen', '1');
    removeEventListener('scroll', onScroll);
    document.documentElement.removeEventListener('mouseleave', onLeave);
    const dialog = build(pick());
    dialog.showModal();
    dialog.focus();
  };
  const onScroll = () => {
    const doc = document.documentElement;
    if (scrollY + innerHeight > doc.scrollHeight * 0.5 && Date.now() - start > 8000) show();
  };
  const onLeave = (e: MouseEvent) => {
    if (e.clientY <= 0 && Date.now() - start > 8000) show();
  };
  addEventListener('scroll', onScroll, { passive: true });
  if (matchMedia('(hover: hover) and (pointer: fine)').matches)
    document.documentElement.addEventListener('mouseleave', onLeave);
  setTimeout(show, 40000);
}
