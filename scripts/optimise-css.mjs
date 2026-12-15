// After the build, before prune-assets: gives each page template one render-blocking stylesheet.
//
// SiteLayout marks its global stylesheets with data-css-group (article, service, home, location or
// page). For each group this script joins those files, in their original order, into one file that
// keeps only the rules the group's pages can use, then points the group's pages at it. Pages of a
// group share one cached file, the browser makes one request instead of four, and because the kept
// rules stay in their original order the cascade is unchanged.
//
// A rule is kept when at least one of its selectors could match: every class and id that selector
// requires appears in one of the group's pages, in an inline script on it, or as a word anywhere in
// the site's JavaScript, which is how menus, consent, chat and translation add classes at run time.
// Selectors without classes or ids (elements, :root, attributes) are always kept, as are rules whose
// state classes match the safelist below.
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import postcss from 'postcss';
import * as csstree from 'css-tree';

const output = path.resolve('dist');
const assets = path.join(output, '_astro');
// Classes a script may build from parts (`is-${state}`) rather than spell out.
const safelist = /^(is|has)-/;

async function filesIn(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await filesIn(file)));
    else files.push(file);
  }
  return files;
}

const wordsIn = (text, into) => {
  for (const word of text.match(/[A-Za-z_][\w-]*/g) || []) into.add(word);
};

const allFiles = await filesIn(output);
const scriptWords = new Set();
for (const file of allFiles.filter((file) => file.endsWith('.js')))
  wordsIn(await readFile(file, 'utf8'), scriptWords);

// Group the pages and collect the classes and ids each group uses.
const linkPattern = /<link rel="stylesheet" href="([^"]+)" data-css-group="([a-z-]+)">/g;
const groups = new Map();
const pages = [];
for (const file of allFiles.filter((file) => file.endsWith('.html'))) {
  const html = await readFile(file, 'utf8');
  const links = [...html.matchAll(linkPattern)];
  if (!links.length) continue;
  const name = links[0][2];
  const hrefs = links.map((link) => link[1]);
  if (links.some((link) => link[2] !== name)) throw new Error(`${file} mixes stylesheet groups.`);
  const run = links.map((link) => link[0]).join('');
  if (!html.includes(run)) throw new Error(`${file}: grouped stylesheets must be adjacent.`);
  if (!groups.has(name)) groups.set(name, { hrefs, names: new Set() });
  const group = groups.get(name);
  if (group.hrefs.join() !== hrefs.join())
    throw new Error(`${file} loads different stylesheets from the rest of the ${name} group.`);
  for (const match of html.matchAll(/\sclass="([^"]*)"/g))
    for (const token of match[1].split(/\s+/)) if (token) group.names.add(token);
  for (const match of html.matchAll(/\sid="([^"]*)"/g)) group.names.add(match[1]);
  for (const match of html.matchAll(
    /<script(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g,
  ))
    wordsIn(match[1], group.names);
  pages.push({ file, html, run, name });
}
if (!pages.length) throw new Error('No page marks its stylesheets with data-css-group.');

// The classes and ids a selector needs. Alternatives inside :is(), :where() and :has(), and
// anything inside :not(), are optional, so they are not required.
function requiredNames(selector) {
  const names = [];
  csstree.walk(selector, {
    enter(node) {
      if (node.type === 'PseudoClassSelector' && /^(not|is|where|has|matches)$/i.test(node.name))
        return this.skip;
      if (node.type === 'ClassSelector' || node.type === 'IdSelector') names.push(node.name);
    },
  });
  return names;
}

const sources = new Map();
async function parsedStylesheet(href) {
  if (!sources.has(href))
    sources.set(href, postcss.parse(await readFile(path.join(output, href), 'utf8')));
  return sources.get(href);
}

const animationNames = (root) => {
  const used = new Set();
  root.walkDecls(/^animation(-name)?$/i, (decl) => wordsIn(decl.value, used));
  return used;
};

function pruneEmpty(root) {
  let removed;
  do {
    removed = false;
    root.walkAtRules((rule) => {
      if (rule.nodes && rule.nodes.length === 0) {
        rule.remove();
        removed = true;
      }
    });
  } while (removed);
}

const written = {};
for (const [name, group] of groups) {
  const present = (token) =>
    group.names.has(token) || scriptWords.has(token) || safelist.test(token);
  const parts = [];
  for (const href of group.hrefs) {
    const copy = (await parsedStylesheet(href)).clone();
    copy.walkRules((rule) => {
      if (rule.parent?.type === 'atrule' && /keyframes$/i.test(rule.parent.name)) return;
      const list = csstree.parse(rule.selector, { context: 'selectorList' });
      const possible = list.children
        .toArray()
        .some((selector) => requiredNames(selector).every(present));
      if (!possible) rule.remove();
    });
    parts.push(copy);
  }
  // Keep the keyframes that remaining rules or scripts still name.
  const animations = new Set();
  for (const part of parts) for (const used of animationNames(part)) animations.add(used);
  for (const part of parts) {
    part.walkAtRules(/keyframes$/i, (rule) => {
      if (!animations.has(rule.params) && !scriptWords.has(rule.params)) rule.remove();
    });
    pruneEmpty(part);
  }
  const css = parts.map((part) => part.toString()).join('\n');
  const hash = createHash('sha256').update(css).digest('base64url').slice(0, 8);
  const href = `/_astro/site-${name}.${hash}.css`;
  await writeFile(path.join(assets, path.basename(href)), css);
  group.href = href;
  written[name] = { pages: 0, bytes: Buffer.byteLength(css) };
}

for (const page of pages) {
  const group = groups.get(page.name);
  await writeFile(
    page.file,
    page.html.replace(page.run, `<link rel="stylesheet" href="${group.href}">`),
  );
  written[page.name].pages++;
}
console.log('Grouped stylesheets:', JSON.stringify(written));
