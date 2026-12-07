// Pre-translates the site's text so visitors switch language instantly instead of waiting for a
// live AI call. It sends the strings found by the last build (.generated/translation-strings.json)
// through the site's own /api/translate function on Cloudflare (Workers AI) and stores the results
// in src/i18n/<language>.json, which the build turns into small per-page files.
//
// Only strings that are not translated yet are sent, so it is safe to stop and re-run at any time;
// progress is saved after every batch. If Cloudflare's free daily AI allowance runs out, the script
// stops after a few failed batches and can be resumed the next day.
//
//   npm run build && node scripts/pretranslate.mjs              all languages, preview site
//   node scripts/pretranslate.mjs --lang de --site https://oderindestephen.com
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { languages } from '../src/lib/translation.mjs';

const args = Object.fromEntries(
  process.argv
    .slice(2)
    .join(' ')
    .split('--')
    .filter(Boolean)
    .map((part) => part.trim().split(/\s+/)),
);
const site = args.site ?? 'https://oderinde-stephen-preview.pages.dev';
const targets = args.lang ? [args.lang] : Object.keys(languages);
const workers = Number(args.workers ?? 2);
const BATCH = 24;
const strings = JSON.parse(await readFile('.generated/translation-strings.json', 'utf8'));
const pause = (ms) => new Promise((done) => setTimeout(done, ms));

await mkdir('src/i18n', { recursive: true });
for (const language of targets) {
  if (!Object.hasOwn(languages, language)) throw new Error(`Unknown language: ${language}`);
  const file = `src/i18n/${language}.json`;
  const done = JSON.parse(await readFile(file, 'utf8').catch(() => '{}'));
  const todo = Object.keys(strings).filter((key) => !done[key]);
  console.log(`${language}: ${Object.keys(done).length} done, ${todo.length} to translate`);
  let failures = 0;
  let saved = Promise.resolve();
  const save = () =>
    (saved = saved.then(() =>
      writeFile(
        file,
        JSON.stringify(Object.fromEntries(Object.entries(done).sort()), null, 0) + '\n',
      ),
    ));

  async function worker() {
    while (todo.length && failures < 6) {
      const keys = todo.splice(0, BATCH);
      let ok = false;
      for (let attempt = 1; attempt <= 4 && !ok; attempt++) {
        try {
          const response = await fetch(`${site}/api/translate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Origin: site },
            body: JSON.stringify({ language, keys }),
          });
          if (!response.ok) throw new Error(String(response.status));
          const { translations } = await response.json();
          Object.assign(done, translations);
          ok = true;
          failures = 0;
        } catch (error) {
          // Keys missing from the deployed site (a newer local build) are skipped, not retried.
          if (String(error.message) === '400') break;
          await pause(attempt * 4000);
        }
      }
      if (!ok) {
        failures += 1;
        todo.push(...keys);
      }
      await save();
      process.stdout.write(
        `\r${language}: ${Object.keys(done).length}/${Object.keys(strings).length}`,
      );
    }
  }
  await Promise.all(Array.from({ length: workers }, worker));
  await saved;
  console.log('');
  if (failures >= 6) {
    console.log(
      `${language}: stopped after repeated failures (daily AI allowance?). Re-run later.`,
    );
    process.exitCode = 1;
    break;
  }
}
