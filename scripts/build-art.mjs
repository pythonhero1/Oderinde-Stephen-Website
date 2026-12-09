// Writes the site's illustrations to public/art/. Run with `npm run build:art` after changing
// anything in scripts/art/.
import { mkdir, writeFile } from 'node:fs/promises';
import { begin } from './art/lib.mjs';
import { page } from './art/page.mjs';
import { objects } from './art/objects.mjs';
import { audience, bento, hero, world } from './art/home.mjs';
import { landPoints } from './art/globe.mjs';

const groups = { page, obj: objects, hero, bento, aud: audience, home: world };
await mkdir('public/art', { recursive: true });
let count = 0;
for (const [prefix, scenes] of Object.entries(groups))
  for (const [name, draw] of Object.entries(scenes)) {
    begin(`${prefix}${name}`);
    await writeFile(`public/art/${prefix}-${name}.svg`, draw());
    count++;
  }
// Land dots for the turning globe (WorldReach.astro).
await writeFile('public/art/home-globe-land.json', JSON.stringify(landPoints()));
console.log(`Wrote ${count} illustrations to public/art/`);
