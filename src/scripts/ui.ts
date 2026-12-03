// Progressive enhancements: page content and enquiry submission work without JavaScript.
import './preferences';

const homePage = document.querySelector('.home-page');
const siteHeader = document.querySelector<HTMLElement>('[data-site-header]');
if (siteHeader) {
  const updateHeader = () => siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

if (homePage && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion-ready');

  for (const section of homePage.querySelectorAll<HTMLElement>('.os-motion-reveal')) {
    for (const [index, item] of [
      ...section.querySelectorAll<HTMLElement>('.os-motion-lift'),
    ].entries()) {
      item.style.setProperty('--motion-delay', `${Math.min(index % 4, 3) * 70}ms`);
    }
  }

  requestAnimationFrame(() => document.documentElement.classList.add('motion-mounted'));

  const revealSections = homePage.querySelectorAll<HTMLElement>('.os-motion-reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
    );
    for (const section of revealSections) revealObserver.observe(section);
  } else {
    for (const section of revealSections) section.classList.add('is-visible');
  }
}

for (const toggle of document.querySelectorAll<HTMLButtonElement>('[data-menu-toggle]')) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
}
const panelToggles = document.querySelectorAll<HTMLButtonElement>('[data-panel-toggle]');
const closePanels = (except?: HTMLButtonElement) => {
  for (const button of panelToggles) {
    if (button === except) continue;
    button.setAttribute('aria-expanded', 'false');
    button.parentElement?.classList.remove('is-open');
  }
};
for (const button of panelToggles) {
  const item = button.parentElement!;
  button.addEventListener('click', () => {
    closePanels(button);
    item.classList.remove('is-closed-now');
    button.setAttribute('aria-expanded', String(item.classList.toggle('is-open')));
  });
  item.addEventListener('pointerleave', () => item.classList.remove('is-closed-now'));
  item.addEventListener('focusout', (event) => {
    if (!item.contains(event.relatedTarget as Node)) closePanels();
  });
}
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  for (const button of panelToggles) {
    const item = button.parentElement!;
    if (item.contains(document.activeElement)) button.focus();
    if (item.matches(':hover')) item.classList.add('is-closed-now');
  }
  closePanels();
  const menu = document.querySelector<HTMLButtonElement>(
    '[data-menu-toggle][aria-expanded="true"]',
  );
  menu?.click();
  menu?.focus();
});
document.addEventListener('click', (event) => {
  if (!(event.target as Element).closest('.nx-nav')) closePanels();
});

// Visual effects and search are loaded after the page is ready, so content is never delayed.
const loadEffects = () => void import('./effects');
if (document.readyState === 'complete') loadEffects();
else window.addEventListener('load', loadEffects, { once: true });

for (const accordion of document.querySelectorAll<HTMLElement>('[data-accordion]')) {
  const button = accordion.querySelector<HTMLButtonElement>('.accordion-trigger');
  const content = accordion.querySelector<HTMLElement>('.accordion-content');
  if (!button || !content) continue;
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    content.hidden = !open;
    accordion.classList.toggle('is-open', open);
    accordion.classList.toggle('is-closed', !open);
  });
}

// The workspace illustration is an interactive demo, not a customer account portal.
const workspaceItems = document.querySelectorAll<HTMLElement>('.os-nav-item, .os-workspace-item');
const panels = ['overview', 'milestones', 'files', 'invoices', 'support'];
const selectPanel = (panel: string) => {
  for (const item of workspaceItems) item.classList.toggle('active', item.dataset.panel === panel);
};
for (const item of workspaceItems)
  item.addEventListener('click', () => selectPanel(item.dataset.panel || 'overview'));
const autoButton = document.querySelector<HTMLButtonElement>('#osAutoScroll');
let timer: ReturnType<typeof setInterval> | undefined;
let panelIndex = 2;
autoButton?.addEventListener('click', () => {
  if (timer) {
    clearInterval(timer);
    timer = undefined;
    autoButton.textContent = 'AUTO SCROLL ↑';
  } else {
    autoButton.textContent = 'STOP AUTO SCROLL';
    timer = setInterval(
      () => selectPanel(panels[(panelIndex = (panelIndex + 1) % panels.length)]),
      1800,
    );
  }
});
const reviewButton = document.querySelector<HTMLButtonElement>('.os-review-button');
reviewButton?.addEventListener('click', () => {
  reviewButton.textContent = 'REVIEW READY ✓';
});
