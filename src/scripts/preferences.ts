// Adapt inherited page surfaces once, while keeping original artwork intact.
const surfaces = document.querySelectorAll<HTMLElement>(
  '.site-header .page-section, .site-header .menu-block, .sub-menu, .mobile-menu, ' +
    '#site-main .page-section, #site-main .container, #site-main .column, ' +
    '#site-main .flex-group, #site-main .accordion, #site-main .copy-block, ' +
    '#site-main .heading-text, .site-article, .os-workspace, .os-workspace-list',
);
for (const element of surfaces) {
  const style = getComputedStyle(element);
  if (style.backgroundImage.includes('url(')) {
    element.dataset.themeArtwork = '';
    continue;
  }
  const channels = style.backgroundColor.match(/[\d.]+/g)?.map(Number) || [];
  const painted = channels.length >= 3 && (channels[3] ?? 1) > 0.05;
  if (!style.backgroundImage.includes('gradient(') && !painted) continue;
  element.dataset.themeSurface = element.classList.contains('page-section') ? 'section' : 'panel';
  if (painted && channels.slice(0, 3).every((channel) => channel > 190))
    element.dataset.themeOriginallyLight = '';
}

// The site is always light. Clear any dark choice saved by an older version.
try {
  localStorage.removeItem('site-theme');
} catch {}

const languageSelector = document.querySelector<HTMLSelectElement>('[data-language-select]');
let translator: Promise<typeof import('./translate')> | undefined;
function translateSelection(language: string) {
  translator ||= import('./translate');
  void translator
    .then((module) => module.changeLanguage(language))
    .catch(() => {
      translator = undefined;
      if (languageSelector) languageSelector.value = 'en';
      const status = document.querySelector<HTMLElement>('[data-translation-status]');
      if (status) {
        const message = 'Translation unavailable. Showing English. Please try again later.';
        status.hidden = false;
        status.textContent = message;
        window.setTimeout(() => {
          if (status.textContent === message) status.hidden = true;
        }, 6000);
      }
    });
}
languageSelector?.addEventListener('change', () => translateSelection(languageSelector.value));
try {
  const language = localStorage.getItem('site-language');
  if (languageSelector && language && ['de', 'it', 'es', 'fr'].includes(language)) {
    languageSelector.value = language;
    translateSelection(language);
  }
} catch {}
