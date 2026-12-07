import { normalize, textKey, skipTranslation } from '../lib/translation.mjs';
const selector = document.querySelector<HTMLSelectElement>('[data-language-select]')!;
const status = document.querySelector<HTMLElement>('[data-translation-status]')!;
const excluded = 'script,style,svg,code,pre,noscript,textarea,[data-no-translate],[translate="no"]';
const entries: { node: Text | Element; attribute?: string; original: string; key: string }[] = [];
function add(node: Text | Element, original: string, attribute?: string) {
  const text = normalize(original);
  if (/[a-zA-Z]/.test(text) && !skipTranslation.test(text) && text.length <= 1800)
    entries.push({ node, attribute, original, key: textKey(text) });
}
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode as Text;
  if (!node.parentElement?.closest(excluded)) add(node, node.data);
}
for (const element of document.querySelectorAll('[placeholder],[alt]')) {
  if (element.closest(excluded.replace('textarea,', ''))) continue;
  for (const attr of ['placeholder', 'alt'])
    if (element.hasAttribute(attr)) add(element, element.getAttribute(attr)!, attr);
}
let current: AbortController | undefined;
const cache: Record<string, Record<string, string>> = {};
let statusTimer: number | undefined;

function showStatus(message: string) {
  if (statusTimer) window.clearTimeout(statusTimer);
  statusTimer = undefined;
  status.textContent = message;
  status.hidden = false;
}

function dismissStatus(delay = 0) {
  if (statusTimer) window.clearTimeout(statusTimer);
  statusTimer = window.setTimeout(() => {
    status.hidden = true;
    statusTimer = undefined;
  }, delay);
}

function translationsFor(language: string) {
  if (cache[language]) return cache[language];
  try {
    const stored = sessionStorage.getItem(`site-translations-v2-${language}`);
    const parsed = stored ? JSON.parse(stored) : {};
    cache[language] = parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    cache[language] = {};
  }
  return cache[language];
}

function rememberTranslations(language: string, translations: Record<string, string>) {
  try {
    sessionStorage.setItem(`site-translations-v2-${language}`, JSON.stringify(translations));
  } catch {}
}

function apply(translations: Record<string, string> = {}) {
  for (const entry of entries) {
    const translated = translations[entry.key];
    const value = translated
      ? entry.original.replace(/\S[\s\S]*\S|\S/, translated)
      : entry.original;
    if (entry.attribute) (entry.node as Element).setAttribute(entry.attribute, value);
    else (entry.node as Text).data = value;
  }
}
export async function changeLanguage(language: string) {
  current?.abort();
  const controller = new AbortController();
  current = controller;
  apply();
  document.documentElement.lang = 'en';
  if (language === 'en') {
    dismissStatus();
    try {
      localStorage.removeItem('site-language');
    } catch {}
    return;
  }
  showStatus('Translating…');
  const translations = translationsFor(language);
  // 1. The page's ready-made translations: one small cached file, applied straight away.
  try {
    let path = location.pathname;
    if (!path.endsWith('/') && !path.includes('.')) path += '/';
    const response = await fetch(`/i18n/${language}/${textKey(path)}.json`, {
      signal: controller.signal,
    });
    if (response.ok) Object.assign(translations, await response.json());
  } catch {}
  if (controller.signal.aborted) return;
  apply(translations);
  rememberTranslations(language, translations);
  // 2. Anything not translated ahead of time (new copy) goes to the live translator.
  const keys = [...new Set(entries.map((entry) => entry.key))].filter((key) => !translations[key]);
  try {
    // Three bounded workers reduce round trips while the server limits model concurrency.
    let offset = 0;
    let completed = 0;
    async function batch() {
      while (offset < keys.length) {
        const selection = keys.slice(offset, (offset += 24));
        const response = await fetch('/api/translate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ language, keys: selection }),
          signal: controller.signal,
        });
        if (!response.ok) throw new Error('Translation unavailable');
        const result = await response.json();
        if (controller.signal.aborted) return;
        Object.assign(translations, result.translations);
        completed += selection.length;
        apply(translations);
        rememberTranslations(language, translations);
        showStatus(`Translating… ${Math.round((completed / keys.length) * 100)}%`);
      }
    }
    await Promise.all(
      Array.from({ length: Math.min(3, Math.ceil(keys.length / 24)) }, () => batch()),
    );
    if (controller.signal.aborted) return;
    apply(translations);
    document.documentElement.lang = language;
    try {
      localStorage.setItem('site-language', language);
    } catch {}
    showStatus('Automatically translated · English is the original');
    dismissStatus(2500);
  } catch {
    if (controller.signal.aborted) return;
    controller.abort();
    // Keep what is already translated; only reset to English if nothing could be translated.
    if (Object.keys(translations).length) {
      apply(translations);
      document.documentElement.lang = language;
      showStatus('Translated · a few new lines are still in English');
      dismissStatus(4000);
      return;
    }
    apply();
    selector.value = 'en';
    showStatus('Translation unavailable. Showing English. Please try again later.');
    dismissStatus(6000);
  }
}
