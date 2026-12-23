// Progressive enhancements: page content and enquiry submission work without JavaScript.
import './preferences';

const siteHeader = document.querySelector<HTMLElement>('[data-site-header]');
if (siteHeader) {
  const updateHeader = () => siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

// Mobile menu links, copied from the desktop menu so each link is in the page HTML only once
// (the drawer only opens with JavaScript anyway). Built at load, before the translation script
// (loaded on demand) collects the page text, so the drawer is translated with the rest.
const drawerBody = document.querySelector('[data-drawer-body]');
if (drawerBody) {
  const make = (tag: string, text: string, className?: string) => {
    const element = document.createElement(tag);
    element.textContent = text.trim();
    if (className) element.className = className;
    return element;
  };
  const copy = (source: Element, text: string, className?: string) => {
    const anchor = make('a', text, className);
    anchor.setAttribute('href', source.getAttribute('href')!);
    if (source.hasAttribute('aria-current')) anchor.setAttribute('aria-current', 'page');
    return anchor;
  };
  for (const item of document.querySelectorAll('.nx-nav > ul > li')) {
    const top = item.firstElementChild!;
    const name = top.getAttribute('aria-label') ?? top.textContent!.trim();
    const panel = item.querySelector('.nx-mega-body');
    if (!panel) {
      drawerBody.append(copy(top, name, 'nx-drawer-link'));
      continue;
    }
    const details = document.createElement('details');
    const inner = document.createElement('div');
    let chips: HTMLElement | undefined;
    details.append(make('summary', name), inner);
    inner.append(copy(top, `View all ${name.toLowerCase()} →`, 'nx-drawer-all'));
    // Column titles and links in page order, then the specialist chips (each listed once; the
    // marquee's repeated copy is aria-hidden). A link's label is its text before any <small> note.
    for (const element of panel.querySelectorAll(
      '.nx-panel-title, .nx-panel-columns a, .nx-mega-chips li:not([aria-hidden]) a',
    ))
      if (element.matches('p')) inner.append(make('p', element.textContent!));
      else if (element.closest('.nx-mega-chips'))
        (chips ??= inner.appendChild(make('span', '', 'nx-drawer-chips'))).append(
          copy(element, element.textContent!),
        );
      else
        inner.append(
          copy(
            element,
            element.querySelector('span')?.firstChild?.textContent ?? element.textContent!,
          ),
        );
    drawerBody.append(details);
  }
}

// Mobile off-canvas menu
const menuToggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const drawer = document.querySelector<HTMLElement>('#mobile-menu');
const setMenu = (open: boolean) => {
  if (!menuToggle || !drawer) return;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.documentElement.classList.toggle('menu-open', open);
  if (open) drawer.querySelector<HTMLElement>('.nx-drawer-close')?.focus();
  else if (drawer.contains(document.activeElement)) menuToggle.focus();
};
menuToggle?.addEventListener('click', () =>
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'),
);
for (const close of document.querySelectorAll('[data-menu-close]'))
  close.addEventListener('click', () => setMenu(false));
drawer?.addEventListener('click', (event) => {
  if ((event.target as Element).closest('a')) setMenu(false);
});
matchMedia('(min-width: 1241px)').addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});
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

// The process flywheel's play button opens its video in a pop-up player, loaded on first click.
document.querySelector('.fw-play')?.addEventListener('click', (event) => {
  event.preventDefault();
  void import('./video-pop');
});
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

const chatLauncher = document.querySelector<HTMLButtonElement>('[data-chat-launch]');
if (
  chatLauncher &&
  typeof HTMLDialogElement !== 'undefined' &&
  HTMLDialogElement.prototype.showModal
) {
  chatLauncher.addEventListener('click', () => {
    import('./project-chat')
      .then(({ openProjectChat }) => openProjectChat())
      .catch(() => location.assign('/contact/'));
  });
  chatLauncher.hidden = false;
}
