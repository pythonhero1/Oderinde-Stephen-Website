// Tells IndexNow search engines (Bing, which ChatGPT search and Copilot use, plus Yandex, Seznam
// and others) which pages are new or changed in this deploy. It compares the live sitemap,
// fetched before the deploy, with the newly built one: a page is sent when its address is new
// or its <lastmod> date changed. Run after the deploy, so the pages are live when they are read.
//   node scripts/indexnow.mjs <old-sitemap.xml> [dist/sitemap.xml] [--dry-run]
import { readFile, readdir } from 'node:fs/promises';

const dryRun = process.argv.includes('--dry-run');
const [oldFile, newFile = 'dist/sitemap.xml'] = process.argv
  .slice(2)
  .filter((arg) => arg !== '--dry-run');
const host = 'oderindestephen.com';
const entries = (xml) =>
  new Map(
    [...xml.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)].map((m) => [
      m[1],
      m[2] ?? '',
    ]),
  );

const key = (await readdir('public'))
  .find((file) => /^[0-9a-f]{32}\.txt$/.test(file))
  ?.slice(0, -4);
if (!key) throw new Error('No IndexNow key file (32 hex characters + .txt) in public/.');
const before = entries(await readFile(oldFile, 'utf8').catch(() => ''));
const after = entries(await readFile(newFile, 'utf8'));
if (!before.size) {
  console.log('No earlier sitemap to compare with; nothing sent.');
  process.exit(0);
}
const changed = [...after].filter(([url, date]) => before.get(url) !== date).map(([url]) => url);
if (!changed.length) {
  console.log('No new or updated pages to send to IndexNow.');
  process.exit(0);
}
if (dryRun) {
  console.log(`Dry run: would send ${changed.length} page(s).`);
  for (const url of changed) console.log(`  ${url}`);
  process.exit(0);
}
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host,
    key,
    keyLocation: `https://${host}/${key}.txt`,
    urlList: changed.slice(0, 10000),
  }),
});
console.log(`IndexNow: sent ${changed.length} page(s), HTTP ${response.status}.`);
for (const url of changed) console.log(`  ${url}`);
