// After the build: lists every translatable string (for the /api/translate function) and writes a
// small ready-made translation file per page and language, dist/i18n/<lang>/<page>.json, from the
// pre-translated dictionaries in src/i18n/ (see scripts/pretranslate.mjs). Switching language then
// needs one small cached request instead of live AI calls.
import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import { parse } from 'parse5';
import { languages, normalize, textKey, skipTranslation } from '../src/lib/translation.mjs';
import { translatedLabel } from '../src/lib/translation-labels.mjs';

const strings = {};
const pages = {};
let current;
function remember(raw) {
  const text = normalize(raw);
  if (!/[a-zA-Z]/.test(text) || skipTranslation.test(text) || text.length > 1800) return;
  const key = textKey(text);
  if (strings[key] && strings[key] !== text) throw new Error('Translation key collision');
  strings[key] = text;
  current.add(key);
}
function walk(node) {
  if (['script', 'style', 'svg', 'code', 'pre', 'noscript'].includes(node.tagName)) return;
  if (
    node.attrs?.some(
      ({ name, value }) => name === 'data-no-translate' || (name === 'translate' && value === 'no'),
    )
  )
    return;
  if (node.nodeName === '#text') remember(node.value);
  for (const attr of node.attrs || [])
    if (['placeholder', 'alt'].includes(attr.name)) remember(attr.value);
  if (node.tagName === 'textarea') return;
  for (const child of node.childNodes || []) walk(child);
}
async function scan(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = `${dir}/${entry.name}`;
    if (entry.isDirectory()) await scan(path);
    else if (path.endsWith('.html')) {
      // The page address as the browser sees it: dist/pricing/index.html -> /pricing/
      const url = path.slice(4).replace(/index\.html$/, '');
      current = pages[url] = new Set();
      walk(parse(await readFile(path, 'utf8')));
    }
  }
}
await scan('dist');
await mkdir('.generated', { recursive: true });
await writeFile('.generated/translation-strings.json', JSON.stringify(strings));

let files = 0;
for (const language of Object.keys(languages)) {
  const dictionary = JSON.parse(
    await readFile(`src/i18n/${language}.json`, 'utf8').catch(() => '{}'),
  );
  await mkdir(`dist/i18n/${language}`, { recursive: true });
  for (const [url, keys] of Object.entries(pages)) {
    const out = {};
    for (const key of keys) {
      const text = translatedLabel(strings[key], language) ?? dictionary[key];
      if (text) out[key] = text;
    }
    await writeFile(`dist/i18n/${language}/${textKey(url)}.json`, JSON.stringify(out));
    files += 1;
  }
}
console.log(
  `Prepared ${Object.keys(strings).length} public translation strings and ${files} page files`,
);
