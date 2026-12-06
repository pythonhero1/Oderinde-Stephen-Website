// Drawing kit for the site's illustrations. Every helper returns SVG markup as a string.
// Light comes from the top left: faces get a soft top-to-bottom gradient, solid objects get a
// darker "side" underneath for thickness, and floating parts cast a soft shadow. Scenes are
// written to public/art/*.svg by scripts/build-art.mjs and inlined on the page by
// src/scripts/lottie.ts, so their classes animate, react to hover and follow the pointer.

let P = 'x';
let clipId = 0;
export const begin = (id) => {
  P = id.replace(/[^a-z0-9]/gi, '');
  clipId = 0;
};
export const url = (name) => `url(#${P}${name})`;

export const ink = '#0b1430';
export const soft = '#5b6780';
export const line = '#dbe3f3';
export const col = {
  blue: '#2f5bea',
  indigo: '#4d6bfe',
  violet: '#7a5cf0',
  mint: '#2fb36f',
  teal: '#12a89f',
  amber: '#f59e0b',
  rose: '#e5486a',
  sky: '#38bdf8',
};

const esc = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const n = (value) => +Number(value).toFixed(1);

// Gradients: [id, top/left colour, bottom/right colour, side colour for thickness].
export const paints = {
  f: ['#ffffff', '#eef2fb', '#cfd8ec'],
  b: ['#6d8dff', '#2848d0', '#1a2f94'],
  v: ['#a88fff', '#6646e0', '#4a2fb0'],
  m: ['#6fe8b8', '#1c9e66', '#137347'],
  t: ['#5fe0d6', '#0f8f87', '#0a6a64'],
  a: ['#ffd77e', '#f08c0a', '#b86400'],
  r: ['#ff9fb2', '#d93a5e', '#a5243f'],
  n: ['#26355f', '#0b1430', '#050a1a'],
  s: ['#7fd8ff', '#1d8fd6', '#136aa3'],
  p: ['#f6f8ff', '#e3e9fb', '#c2cdea'],
};
export const side = (key) => paints[key]?.[2] ?? '#c9d3ea';

export function defs(extra = '') {
  const grads = Object.entries(paints)
    .map(
      ([key, [a, b]]) =>
        `<linearGradient id="${P}${key}" x1="0" y1="0" x2=".35" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`,
    )
    .join('');
  return `<defs>${grads}
<linearGradient id="${P}g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#2556cc"/><stop offset=".55" stop-color="#8a7bff"/><stop offset="1" stop-color="#61e3ba"/></linearGradient>
<linearGradient id="${P}gl" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="${P}sv" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f4f6fb"/><stop offset=".55" stop-color="#cfd6e4"/><stop offset="1" stop-color="#9aa5bb"/></linearGradient>
<radialGradient id="${P}sd"><stop stop-color="#0b1430" stop-opacity=".32"/><stop offset="1" stop-color="#0b1430" stop-opacity="0"/></radialGradient>
<radialGradient id="${P}hb"><stop stop-color="#7c8cff" stop-opacity=".34"/><stop offset=".6" stop-color="#8a7bff" stop-opacity=".1"/><stop offset="1" stop-color="#8a7bff" stop-opacity="0"/></radialGradient>
<radialGradient id="${P}hm"><stop stop-color="#61e3ba" stop-opacity=".32"/><stop offset="1" stop-color="#61e3ba" stop-opacity="0"/></radialGradient>
<filter id="${P}sh" x="-30%" y="-40%" width="160%" height="300%"><feDropShadow dy="16" stdDeviation="14" flood-color="#1a2550" flood-opacity=".17"/><feDropShadow dy="2" stdDeviation="2" flood-color="#1a2550" flood-opacity=".08"/></filter>
<filter id="${P}s2" x="-30%" y="-40%" width="160%" height="220%"><feDropShadow dy="8" stdDeviation="7" flood-color="#1a2550" flood-opacity=".2"/></filter>
<pattern id="${P}dt" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#2556cc" fill-opacity=".13"/></pattern>
${extra}</defs>`;
}

// Animation and interaction rules, scoped to .ax so an inlined copy never touches the page.
// Entrance animations only define their start ("from"), so with motion turned off the art
// simply shows its finished state.
export const style = `<style>
.ax{font-family:Inter,'Inter Variable',system-ui,-apple-system,'Segoe UI',sans-serif;overflow:visible}
.ax :is(.pp,.wp,.gr,.pl,.rp,.sp,.sp2,.ck,.sw,.tk){transform-box:fill-box}
.ax .fl{animation:ax-fl 6s ease-in-out infinite}
.ax .fl2{animation:ax-fl 7s ease-in-out -3s infinite}
.ax .fl3{animation:ax-fl 5s ease-in-out -1.5s infinite}
@keyframes ax-fl{50%{transform:translateY(-7px)}}
.ax .pp{transform-origin:center;animation:ax-pp .7s cubic-bezier(.2,.8,.3,1.25) both}
@keyframes ax-pp{from{opacity:0;transform:scale(.55)}}
.ax .up{animation:ax-up .8s cubic-bezier(.2,.7,.2,1) both}
@keyframes ax-up{from{opacity:0;transform:translateY(18px)}}
.ax .wp{transform-origin:left center;animation:ax-wp 1s cubic-bezier(.2,.7,.2,1) both}
@keyframes ax-wp{from{transform:scaleX(0)}}
.ax .gr{transform-origin:center bottom;animation:ax-gr 1.1s cubic-bezier(.2,.7,.2,1) both}
@keyframes ax-gr{from{transform:scaleY(0)}}
.ax .dr{stroke-dasharray:1;animation:ax-dr 1.8s cubic-bezier(.4,0,.2,1) both}
@keyframes ax-dr{from{stroke-dashoffset:1}}
.ax .pl{transform-origin:center;animation:ax-pl 2.8s ease-in-out infinite}
@keyframes ax-pl{50%{transform:scale(1.14);opacity:.55}}
.ax .rp{transform-origin:center;animation:ax-rp 2.4s ease-out infinite}
@keyframes ax-rp{from{transform:scale(.4);opacity:.9}to{transform:scale(1.7);opacity:0}}
.ax .sp{transform-origin:center;animation:ax-sp 18s linear infinite}
.ax .sp2{transform-origin:center;animation:ax-sp 9s linear infinite reverse}
@keyframes ax-sp{to{transform:rotate(1turn)}}
.ax .bk{animation:ax-bk 1.1s steps(2) infinite}
@keyframes ax-bk{50%{opacity:0}}
.ax .fw{stroke-dasharray:4 7;animation:ax-fw 1.1s linear infinite}
@keyframes ax-fw{to{stroke-dashoffset:-22}}
.ax .mv{animation:ax-mv 3.2s cubic-bezier(.5,0,.5,1) infinite}
.ax .cu{animation:ax-cu 6s cubic-bezier(.5,0,.3,1) infinite}
@keyframes ax-cu{0%,12%{transform:translate(46px,34px)}40%,62%{transform:translate(0,0)}46%{transform:translate(0,0) scale(.86)}52%{transform:translate(0,0) scale(1)}90%,100%{transform:translate(46px,34px)}}
.ax .ck{transform-origin:center;opacity:0;animation:ax-ck 6s ease-out infinite}
@keyframes ax-ck{0%,44%{opacity:0;transform:scale(.3)}47%{opacity:.9}62%,100%{opacity:0;transform:scale(1.8)}}
.ax .sw{transform-origin:center;animation:ax-sw 4s ease-in-out infinite}
@keyframes ax-sw{50%{transform:rotate(-8deg)}}
.ax .tk{transform-origin:center;animation:ax-tk 2.4s cubic-bezier(.4,0,.2,1) infinite}
@keyframes ax-tk{0%,30%{transform:translateX(0)}50%,80%{transform:translateX(var(--tk,14px))}}
.ax .t1{animation-delay:.15s}.ax .t2{animation-delay:.3s}.ax .t3{animation-delay:.45s}.ax .t4{animation-delay:.6s}.ax .t5{animation-delay:.75s}.ax .t6{animation-delay:.9s}.ax .t7{animation-delay:1.05s}.ax .t8{animation-delay:1.2s}
.ax .d1,.ax .d2,.ax .d3{transition:transform .5s cubic-bezier(.2,.7,.2,1)}
.ax .d1{transform:translate(calc(var(--px,0)*-4px),calc(var(--py,0)*-3px))}
.ax .d2{transform:translate(calc(var(--px,0)*7px),calc(var(--py,0)*5px))}
.ax .d3{transform:translate(calc(var(--px,0)*13px),calc(var(--py,0)*9px))}
.ax .hv{transition:transform .35s cubic-bezier(.2,.7,.2,1);pointer-events:bounding-box}
.ax .hv:hover{transform:translateY(-6px)}
.ax .ho{opacity:0;transition:opacity .3s}
.ax:hover .ho,.is-hot .ax .ho{opacity:1}
.is-hot .ax .hv{transform:translateY(-3px)}
@media (prefers-reduced-motion:reduce){.ax *{animation:none!important;transition:none!important}}
html.motion-off .ax :is(.pp,.up,.wp,.gr,.dr){animation:none!important}
html.motion-off .ax *{animation-play-state:paused!important}
</style>`;

export const svg = (id, w, h, body, extraDefs = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" class="ax ax-${id}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" fill="none">${style}${defs(extraDefs)}${body}</svg>`;

// ── Basic marks ─────────────────────────────────────────────────────────────

export const rect = (x, y, w, h, r, fill, more = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(r)}" fill="${fill}"${more ? ' ' + more : ''}/>`;
export const circ = (x, y, r, fill, more = '') =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}"${more ? ' ' + more : ''}/>`;
export const text = (x, y, size, value, { w = 650, c = ink, a, ls, o } = {}) =>
  `<text x="${n(x)}" y="${n(y)}" font-size="${size}" font-weight="${w}" fill="${c}"${a ? ` text-anchor="${a}"` : ''}${ls ? ` letter-spacing="${ls}"` : ''}${o ? ` opacity="${o}"` : ''}>${esc(value)}</text>`;
export const g = (cls, body, more = '') =>
  `<g${cls ? ` class="${cls}"` : ''}${more ? ' ' + more : ''}>${body}</g>`;
export const at = (x, y, body, cls = '') =>
  g(cls, g('', body, `transform="translate(${n(x)} ${n(y)})"`));
export const textWidth = (value, size, weight = 650) =>
  String(value).length * size * (weight >= 650 ? 0.58 : 0.54);

// Soft shadow on the floor under an object.
export const floor = (x, y, rx, ry = rx * 0.18, o = 1) =>
  `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${url('sd')}" opacity="${o}"/>`;
// Coloured light behind a scene.
export const glow = (x, y, r, kind = 'hb') => circ(x, y, r, url(kind));
export const dots = (x, y, w, h, r = 24) => rect(x, y, w, h, r, url('dt'));

// Text placeholder lines with natural ragged ends.
export function lines(x, y, w, count, { gap = 11, h = 6, c = '#d5def2', last = 0.6 } = {}) {
  let out = '';
  for (let i = 0; i < count; i++) {
    const width = i === count - 1 ? w * last : w * (0.86 + ((i * 37) % 14) / 100);
    out += rect(x, y + i * gap, Math.min(width, w), h, h / 2, c);
  }
  return out;
}

// ── Icons (24 unit grid, drawn as strokes) ──────────────────────────────────

export const icons = {
  check: 'M5 12.5l4.5 4.5L19 7.5',
  lock: 'M6 11h12v9.5H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  cart: 'M3 4h2.5l2.2 10.5h10.6L20.5 7H7M9.5 19.6h.1M17 19.6h.1',
  star: 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z',
  bell: 'M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0',
  cal: 'M4 6h16v14H4zM4 10.5h16M8.5 3.5v4M15.5 3.5v4',
  mail: 'M3.5 6h17v12h-17zM4 7l8 6 8-6',
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5L20 20',
  bolt: 'M13 3L5 13.5h6l-1 7.5 8-10.5h-6z',
  chart: 'M4 20V4M4 20h16M8.5 16v-4M12.5 16V8M16.5 16v-6',
  shield: 'M12 3l7 3v5.5c0 4.5-3 8-7 9.5-4-1.5-7-5-7-9.5V6z',
  globe:
    'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.5 3.5 6 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-6-3.5-9s1-6.5 3.5-9z',
  chat: 'M4 5h16v11H9.5L5 20v-4H4z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5a7.5 7.5 0 0 1 15 0',
  users:
    'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6.5 6.5 0 0 1 3.5 6',
  gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1',
  doc: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4',
  card: 'M3 6h18v12H3zM3 10h18M7 14.5h4',
  pin: 'M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  clock: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 7.5V12l3 2',
  code: 'M8.5 7l-5 5 5 5M15.5 7l5 5-5 5M13.5 5l-3 14',
  layers: 'M12 3.5L21 8l-9 4.5L3 8zM3 12.5l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5',
  refresh: 'M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4.5v4h-4',
  eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  heart: 'M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z',
  tag: 'M3.5 12.5V4h8.5l8.5 8.5-8 8zM8 8.5h.1',
  send: 'M21 3.5l-17.5 7 7 3 3 7zM10.5 13.5L21 3.5',
  spark: 'M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8-1.8 5.2-1.8-5.2L5 10.5l5.2-1.8z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  upload: 'M12 16V4M7 9l5-5 5 5M4 16v4h16v-4',
  db: 'M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3zM5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3',
  plug: 'M9 3v5M15 3v5M6.5 8h11v3.5a5.5 5.5 0 0 1-11 0zM12 17v4',
  book: 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 21H20',
  cap: 'M2.5 9L12 4.5 21.5 9 12 13.5zM6.5 11v5c3 2.5 8 2.5 11 0v-5',
  home: 'M3.5 11L12 4l8.5 7M6 9.5V20h12V9.5',
  phone: 'M7 3h10v18H7zM11 18h2',
  truck: 'M3 6h11v10H3zM14 9h4l3 3v4h-7M7 18.6h.1M17 18.6h.1',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  rocket:
    'M12 2.5c3.5 2 5 6 4.5 10.5L14 16h-4l-2.5-3C7 8.5 8.5 4.5 12 2.5zM12 9.5h.1M10 16l-2 4M14 16l2 4',
  pen: 'M4 20l4-1 11-11-3-3L5 16zM14 7l3 3',
  money: 'M3 6.5h18v11H3zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM6.5 9.5h.1M17.5 14.5h.1',
  play: 'M8 5.5v13l10.5-6.5z',
  map: 'M3.5 6.5l5.5-2.5 6 2.5 5.5-2.5v13.5l-5.5 2.5-6-2.5-5.5 2.5zM9 4v13.5M15 6.5V20',
  flag: 'M5 21V4M5 4h12l-2.5 4 2.5 4H5',
  wifi: 'M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.1',
  cloud: 'M7 18.5a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5 3.8 3.8 0 0 1-.5 7.5z',
  target:
    'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12 11.5h.1',
};
export const icon = (name, x, y, size = 24, c = '#fff', w = 2.2) =>
  `<path d="${icons[name]}" transform="translate(${n(x)} ${n(y)}) scale(${n(size / 24)})" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
export const iconFill = (name, x, y, size = 24, c = '#fff') =>
  `<path d="${icons[name]}" transform="translate(${n(x)} ${n(y)}) scale(${n(size / 24)})" fill="${c}"/>`;

// ── Solid surfaces ──────────────────────────────────────────────────────────

// A card with thickness: a darker side underneath, a gradient face and a bright top edge.
export function slab(
  x,
  y,
  w,
  h,
  r,
  { paint = 'f', d = 5, shadow = 'sh', fill, stroke = true } = {},
) {
  const face = fill ?? url(paint);
  return g(
    '',
    rect(x, y + d, w, h, r, side(paint)) +
      rect(x, y, w, h, r, face, stroke ? 'stroke="#0f1a3a" stroke-opacity=".06"' : '') +
      `<path d="M${n(x + r)} ${n(y + 1)}H${n(x + w - r)}" stroke="#fff" stroke-opacity="${paint === 'f' || paint === 'p' ? 1 : 0.45}" stroke-width="1.4" stroke-linecap="round"/>`,
    shadow ? `filter="${url(shadow)}"` : '',
  );
}

// Glossy app-style icon tile: gradient square with thickness and a white symbol.
export function tile(x, y, s, name, paint = 'b', { d = 4, shadow = 's2', r = s * 0.28 } = {}) {
  return (
    slab(x, y, s, s, r, { paint, d, shadow }) +
    rect(x + 2, y + 2, s - 4, s * 0.45, r * 0.8, url('gl'), 'opacity=".55"') +
    icon(name, x + s * 0.22, y + s * 0.22, s * 0.56, '#fff', 2.3)
  );
}

// Round badge with a symbol.
export function badge(x, y, r, name, paint = 'm', { d = 3, shadow = 's2' } = {}) {
  return g(
    '',
    circ(x, y + d, r, side(paint)) +
      circ(x, y, r, url(paint)) +
      `<ellipse cx="${n(x)}" cy="${n(y - r * 0.45)}" rx="${n(r * 0.62)}" ry="${n(r * 0.36)}" fill="#fff" opacity=".28"/>` +
      icon(name, x - r * 0.58, y - r * 0.58, r * 1.16, '#fff', 2.6),
    shadow ? `filter="${url(shadow)}"` : '',
  );
}

// Pill button with depth and a label.
export function button(x, y, w, h, label, { paint = 'b', size = 11, c = '#fff' } = {}) {
  return (
    slab(x, y, w, h, h / 2, { paint, d: 3, shadow: 's2' }) +
    rect(x + 3, y + 2, w - 6, h * 0.42, h / 3, url('gl'), 'opacity=".5"') +
    (label ? text(x + w / 2, y + h / 2 + size * 0.36, size, label, { w: 700, c, a: 'middle' }) : '')
  );
}

// Floating note: white card with an icon badge, a title and a smaller line.
export function note(
  x,
  y,
  title,
  sub,
  { icon: name = 'check', paint = 'm', w, dark = false } = {},
) {
  const width = w ?? Math.max(textWidth(title, 12.5), sub ? textWidth(sub, 10.5, 500) : 0) + 66;
  const h = sub ? 52 : 40;
  return (
    slab(x, y, width, h, 14, { paint: dark ? 'n' : 'f', d: 4 }) +
    badge(x + 25, y + h / 2 - 1, 13, name, paint, { d: 2, shadow: '' }) +
    text(x + 46, y + (sub ? 22 : 24.5), 12.5, title, { w: 700, c: dark ? '#fff' : ink }) +
    (sub ? text(x + 46, y + 38, 10.5, sub, { w: 500, c: dark ? '#9fb0d0' : soft }) : '')
  );
}

// Small pill label.
export function pill(x, y, label, { bg = '#eef2ff', c = col.indigo, size = 10, dot } = {}) {
  const w = textWidth(label, size, 700) + (dot ? 26 : 18);
  return (
    rect(x, y, w, size + 10, (size + 10) / 2, bg) +
    (dot ? circ(x + 11, y + (size + 10) / 2, 3.5, dot) : '') +
    text(x + (dot ? 20 : 9), y + size + 3.4, size, label, { w: 700, c })
  );
}

// ── Devices and windows ─────────────────────────────────────────────────────

// Browser window. Returns the markup; the content area starts at y + 34.
export function browser(
  x,
  y,
  w,
  h,
  { url: address = 'yourbusiness.com', shadow = 'sh', d = 6 } = {},
) {
  const id = `${P}k${clipId++}`;
  return (
    `<clipPath id="${id}"><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="16"/></clipPath>` +
    slab(x, y, w, h, 16, { paint: 'f', d, shadow }) +
    `<g clip-path="url(#${id})">` +
    rect(x, y, w, 34, 0, '#f2f5fc') +
    `<path d="M${n(x)} ${n(y + 34)}H${n(x + w)}" stroke="#e3e9f5"/>` +
    circ(x + 17, y + 17, 4.5, '#ff6b6b') +
    circ(x + 31, y + 17, 4.5, '#ffc145') +
    circ(x + 45, y + 17, 4.5, '#3ccf8e') +
    rect(x + 62, y + 8.5, Math.min(w - 80, 230), 17, 8.5, '#fff', 'stroke="#e1e7f3"') +
    icon('lock', x + 70, y + 12, 10, '#2fb36f', 2.6) +
    text(x + 84, y + 20.5, 9.5, address, { w: 550, c: soft }) +
    '</g>'
  );
}

export const clip = (x, y, w, h, r, body) => {
  const id = `${P}k${clipId++}`;
  return `<clipPath id="${id}"><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(r)}"/></clipPath><g clip-path="url(#${id})">${body}</g>`;
};

// Phone with a dark frame, side buttons, notch and a light screen. Content callback gets the
// screen box.
export function phone(x, y, w, h, content = () => '', { shadow = 'sh' } = {}) {
  const s = { x: x + 7, y: y + 7, w: w - 14, h: h - 14 };
  const R = Math.min(26, w * 0.22);
  return g(
    '',
    rect(x - 2, y + 54, 3, 22, 1.5, '#1a2444') +
      rect(x + w - 1, y + 70, 3, 34, 1.5, '#1a2444') +
      rect(x, y + 5, w, h, R, '#050a1a') +
      rect(x, y, w, h, R, url('n')) +
      `<rect x="${n(x + 1)}" y="${n(y + 1)}" width="${n(w - 2)}" height="${n(h - 2)}" rx="${n(R - 1)}" stroke="#fff" stroke-opacity=".14"/>` +
      clip(s.x, s.y, s.w, s.h, R - 6, rect(s.x, s.y, s.w, s.h, 0, '#fff') + content(s)) +
      rect(x + w / 2 - 18, y + 12, 36, 9, 4.5, '#050a1a') +
      rect(x + w / 2 - 16, s.y + s.h - 8, 32, 3, 1.5, ink, 'opacity=".25"'),
    shadow ? `filter="${url(shadow)}"` : '',
  );
}

// Laptop: dark bezel, screen, silver base with a lip. Content callback gets the screen box.
export function laptop(x, y, w, content = () => '') {
  const h = w * 0.62;
  const s = { x: x + 12, y: y + 12, w: w - 24, h: h - 22 };
  const lip = 22;
  return g(
    '',
    rect(x, y, w, h, 14, url('n')) +
      `<rect x="${n(x + 0.8)}" y="${n(y + 0.8)}" width="${n(w - 1.6)}" height="${n(h - 1.6)}" rx="13.5" stroke="#fff" stroke-opacity=".12"/>` +
      circ(x + w / 2, y + 6.5, 1.8, '#3a4770') +
      clip(s.x, s.y, s.w, s.h, 4, rect(s.x, s.y, s.w, s.h, 0, '#fff') + content(s)) +
      `<path d="M${n(x - lip)} ${n(y + h)}H${n(x + w + lip)}l-8 13H${n(x - lip + 8)}z" fill="${url('sv')}"/>` +
      `<path d="M${n(x - lip)} ${n(y + h)}H${n(x + w + lip)}" stroke="#fff" stroke-width="1.5"/>` +
      rect(x + w / 2 - 30, y + h, 60, 5, 2.5, '#aab3c5'),
    `filter="${url('sh')}"`,
  );
}

// A tiny website drawn inside a screen box: nav, headline, photo, button and cards.
export function site(
  s,
  { photo: kind = 'land', accent = 'b', cta = 'Get a quote', compact = false } = {},
) {
  const { x, y, w, h } = s;
  const pad = w * 0.06;
  const navY = y + (compact ? 30 : 12);
  let out =
    rect(x, y, w, h, 0, '#fbfcff') +
    rect(x + pad, navY - 4, 14, 14, 4, url('g')) +
    (w >= 80 ? text(x + pad + 19, navY + 6.5, 8.5, 'Brightside', { w: 750 }) : '');
  if (!compact) {
    const items = w >= 300 ? 3 : w >= 230 ? 1 : 0;
    for (let i = 0; i < items; i++)
      out += rect(x + w - pad - 64 - i * 28, navY, 22, 5, 2.5, '#c3cde3');
    out += rect(x + w - pad - 34, navY - 5, 34, 15, 7.5, ink);
  }
  const top = navY + 24;
  const textW = compact ? w - pad * 2 : w * 0.46;
  out +=
    rect(x + pad, top, textW * 0.92, compact ? 9 : 11, 4, ink) +
    rect(x + pad, top + (compact ? 13 : 16), textW * 0.7, compact ? 9 : 11, 4, url(accent)) +
    lines(x + pad, top + (compact ? 30 : 36), textW, 2, { gap: 9, h: 4.5 }) +
    button(x + pad, top + (compact ? 50 : 60), compact ? 64 : 74, compact ? 18 : 21, cta, {
      paint: accent,
      size: compact ? 7.5 : 8.5,
    });
  if (compact) {
    out += photo(x + pad, top + 78, w - pad * 2, h * 0.3, kind);
    out += cards(x + pad, top + 84 + h * 0.3, w - pad * 2, 2);
  } else {
    out += photo(x + w * 0.56, top - 2, w * 0.38, h * 0.48, kind);
    out += cards(x + pad, top + 96, w - pad * 2, 3);
  }
  return out;
}

export function cards(x, y, w, count, { h = 34 } = {}) {
  const gap = 7;
  const cw = (w - gap * (count - 1)) / count;
  const tints = [
    ['#eef3ff', col.indigo],
    ['#e9faf2', col.mint],
    ['#f3efff', col.violet],
  ];
  let out = '';
  for (let i = 0; i < count; i++) {
    const [bg, c] = tints[i % 3];
    out +=
      rect(x + i * (cw + gap), y, cw, h, 7, bg) +
      circ(x + i * (cw + gap) + 11, y + 11, 5, c) +
      rect(x + i * (cw + gap) + 8, y + 21, cw * 0.62, 4, 2, '#c8d3ea');
  }
  return out;
}

// A photograph-like picture: sky, sun and hills; a product on a backdrop; or a person.
export function photo(x, y, w, h, kind = 'land') {
  const id = `${P}k${clipId++}`;
  let body = '';
  if (kind === 'land') {
    body =
      `<linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7fb2ff"/><stop offset="1" stop-color="#d9e8ff"/></linearGradient>` +
      rect(x, y, w, h, 0, `url(#${id}s)`) +
      circ(x + w * 0.72, y + h * 0.32, h * 0.13, '#fff4c4') +
      `<path d="M${n(x)} ${n(y + h * 0.78)}Q${n(x + w * 0.3)} ${n(y + h * 0.42)} ${n(x + w * 0.62)} ${n(y + h * 0.72)}T${n(x + w)} ${n(y + h * 0.6)}V${n(y + h)}H${n(x)}z" fill="#5fcf9a"/>` +
      `<path d="M${n(x)} ${n(y + h * 0.9)}Q${n(x + w * 0.45)} ${n(y + h * 0.66)} ${n(x + w)} ${n(y + h * 0.86)}V${n(y + h)}H${n(x)}z" fill="#2fa36f"/>`;
  } else if (kind === 'product') {
    const cx = x + w / 2;
    const bh = h * 0.62;
    const bw = Math.min(w * 0.26, bh * 0.5);
    body =
      `<linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe9d6"/><stop offset="1" stop-color="#ffc9a8"/></linearGradient>` +
      `<linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#3f63f0"/><stop offset=".45" stop-color="#6d8dff"/><stop offset="1" stop-color="#2140b8"/></linearGradient>` +
      rect(x, y, w, h, 0, `url(#${id}s)`) +
      `<ellipse cx="${n(cx)}" cy="${n(y + h * 0.86)}" rx="${n(bw * 0.9)}" ry="${n(h * 0.05)}" fill="#c07a55" opacity=".35"/>` +
      rect(cx - bw * 0.2, y + h * 0.84 - bh - bh * 0.14, bw * 0.4, bh * 0.16, 2, '#1d2b55') +
      rect(cx - bw / 2, y + h * 0.84 - bh, bw, bh, bw * 0.22, `url(#${id}b)`) +
      rect(cx - bw / 2 + 3, y + h * 0.84 - bh * 0.62, bw - 6, bh * 0.3, 3, '#fff', 'opacity=".9"') +
      rect(
        cx - bw / 2 + bw * 0.16,
        y + h * 0.84 - bh + 4,
        bw * 0.14,
        bh * 0.75,
        bw * 0.07,
        '#fff',
        'opacity=".35"',
      );
  } else {
    body =
      `<linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#dfe7ff"/><stop offset="1" stop-color="#f3efff"/></linearGradient>` +
      rect(x, y, w, h, 0, `url(#${id}s)`) +
      person(x + w * 0.5, y + h * 0.42, h * 0.62, {
        skin: '#c98b62',
        hair: '#2b1d16',
        shirt: col.indigo,
      });
  }
  return `<clipPath id="${id}"><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="7"/></clipPath><g clip-path="url(#${id})">${body}</g>`;
}

// Head and shoulders. (cx, cy) is the centre of the head; size is the overall height.
export function person(
  cx,
  cy,
  size,
  { skin = '#f1c7a5', hair = '#2b1d16', shirt = col.indigo, style = 0 } = {},
) {
  const r = size * 0.2;
  const sw = size * 0.46;
  const by = cy + r * 1.1;
  return (
    `<path d="M${n(cx - sw)} ${n(cy + size * 0.9)}Q${n(cx - sw)} ${n(by + r * 0.5)} ${n(cx)} ${n(by + r * 0.35)}Q${n(cx + sw)} ${n(by + r * 0.5)} ${n(cx + sw)} ${n(cy + size * 0.9)}z" fill="${shirt}"/>` +
    rect(cx - r * 0.36, cy + r * 0.6, r * 0.72, r * 0.8, r * 0.3, skin) +
    `<path d="M${n(cx - r * 0.36)} ${n(cy + r * 1.05)}Q${n(cx)} ${n(cy + r * 1.35)} ${n(cx + r * 0.36)} ${n(cy + r * 1.05)}" stroke="#000" stroke-opacity=".12" stroke-width="${n(r * 0.18)}"/>` +
    circ(cx, cy, r, skin) +
    (style === 1
      ? `<path d="M${n(cx - r * 1.08)} ${n(cy + r * 0.9)}C${n(cx - r * 1.35)} ${n(cy - r * 1.4)} ${n(cx + r * 1.35)} ${n(cy - r * 1.4)} ${n(cx + r * 1.08)} ${n(cy + r * 0.9)}C${n(cx + r * 0.9)} ${n(cy - r * 0.2)} ${n(cx - r * 0.9)} ${n(cy - r * 0.2)} ${n(cx - r * 1.08)} ${n(cy + r * 0.9)}z" fill="${hair}"/>`
      : `<path d="M${n(cx - r * 1.02)} ${n(cy + r * 0.05)}C${n(cx - r * 1.1)} ${n(cy - r * 1.25)} ${n(cx + r * 1.1)} ${n(cy - r * 1.25)} ${n(cx + r * 1.02)} ${n(cy + r * 0.05)}C${n(cx + r * 0.6)} ${n(cy - r * 0.55)} ${n(cx - r * 0.5)} ${n(cy - r * 0.5)} ${n(cx - r * 1.02)} ${n(cy + r * 0.05)}z" fill="${hair}"/>`) +
    circ(cx - r * 0.36, cy + r * 0.1, r * 0.09, '#1b1b1b') +
    circ(cx + r * 0.36, cy + r * 0.1, r * 0.09, '#1b1b1b') +
    `<path d="M${n(cx - r * 0.3)} ${n(cy + r * 0.48)}Q${n(cx)} ${n(cy + r * 0.72)} ${n(cx + r * 0.3)} ${n(cy + r * 0.48)}" stroke="#7a3b2b" stroke-width="${n(r * 0.11)}" stroke-linecap="round"/>`
  );
}

// Round avatar with a person inside.
export function avatar(x, y, r, look = 0) {
  const looks = [
    { skin: '#f1c7a5', hair: '#4a2f1f', shirt: col.indigo, bg: '#e3e9ff' },
    { skin: '#8d5a3b', hair: '#111', shirt: col.mint, bg: '#e2f7ee', style: 0 },
    { skin: '#c98b62', hair: '#2b1d16', shirt: col.violet, bg: '#efe9ff', style: 1 },
    { skin: '#f5d3b8', hair: '#c4822e', shirt: col.amber, bg: '#fff1dc', style: 1 },
  ][look % 4];
  const id = `${P}k${clipId++}`;
  return (
    `<clipPath id="${id}"><circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/></clipPath>` +
    circ(x, y, r + 2, '#fff') +
    `<g clip-path="url(#${id})">${circ(x, y, r, looks.bg)}${person(x, y - r * 0.12, r * 1.75, looks)}</g>`
  );
}

// Mouse pointer with a click ring; animate it with the "cu" class on a wrapper.
export function cursor(x, y, { click = true } = {}) {
  return (
    (click
      ? circ(x + 2, y + 2, 12, 'none', `stroke="${col.indigo}" stroke-width="2.5" class="ck"`)
      : '') +
    g(
      'cu',
      `<path d="M${n(x)} ${n(y)}l0 19 5-4.6 3.4 7.4 3.4-1.6-3.3-7.2 6.9-.4z" fill="${ink}" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/>`,
      `filter="${url('s2')}"`,
    )
  );
}

// Area chart with grid lines. points are 0..1 heights, left to right.
export function chart(
  x,
  y,
  w,
  h,
  points,
  { c = col.indigo, fillId = 'g', grid = 3, delay = '' } = {},
) {
  const step = w / (points.length - 1);
  const xy = points.map((p, i) => [x + i * step, y + h - p * h]);
  let path = `M${xy[0][0]} ${xy[0][1]}`;
  for (let i = 1; i < xy.length; i++) {
    const [px, py] = xy[i - 1];
    const [qx, qy] = xy[i];
    const mx = (px + qx) / 2;
    path += `C${n(mx)} ${n(py)} ${n(mx)} ${n(qy)} ${n(qx)} ${n(qy)}`;
  }
  let out = '';
  for (let i = 0; i <= grid; i++)
    out += `<path d="M${n(x)} ${n(y + (h / grid) * i)}H${n(x + w)}" stroke="#e6ecf7" stroke-dasharray="3 4"/>`;
  const id = `${P}k${clipId++}`;
  out +=
    `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${c}" stop-opacity=".32"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>` +
    g(
      `up ${delay}`,
      `<path d="${path}L${n(x + w)} ${n(y + h)}L${n(x)} ${n(y + h)}z" fill="url(#${id})"/>`,
    ) +
    `<path class="dr ${delay}" pathLength="1" d="${path}" stroke="${fillId === 'g' ? url('g') : c}" stroke-width="3" stroke-linecap="round"/>`;
  const [lx, ly] = xy[xy.length - 1];
  out +=
    circ(lx, ly, 9, c, 'opacity=".2" class="pl"') +
    circ(lx, ly, 4.5, '#fff', `stroke="${c}" stroke-width="3"`);
  return out;
}

// Bars that grow from the base.
export function bars(x, y, w, h, values, { paint = 'b', gap = 0.4 } = {}) {
  const bw = w / (values.length + (values.length - 1) * gap);
  return values
    .map((v, i) =>
      g(
        `gr t${i + 1}`,
        rect(
          x + i * bw * (1 + gap),
          y + h - v * h,
          bw,
          v * h,
          Math.min(5, bw / 3),
          url(i === values.length - 1 ? 'm' : paint),
        ) +
          rect(
            x + i * bw * (1 + gap) + 2,
            y + h - v * h + 2,
            bw * 0.35,
            v * h - 4,
            2,
            '#fff',
            'opacity=".25"',
          ),
      ),
    )
    .join('');
}

// Toggle switch.
export const toggle = (x, y, on = true, c = col.mint) =>
  rect(x, y, 30, 17, 8.5, on ? c : '#d3dbec') +
  circ(on ? x + 21.5 : x + 8.5, y + 8.5, 6.5, '#fff', `filter="${url('s2')}"`);

// Checkbox row: tick badge plus a line of text.
export const tickRow = (x, y, label, { on = true, size = 11, w } = {}) =>
  (on
    ? circ(x + 8, y, 8, url('m')) + icon('check', x + 3, y - 5, 10, '#fff', 3.4)
    : circ(x + 8, y, 7, '#fff', 'stroke="#c9d3ea" stroke-width="1.6"')) +
  (label
    ? text(x + 22, y + size * 0.36, size, label, { w: 600, c: on ? ink : soft })
    : rect(x + 22, y - 3, w ?? 80, 6, 3, '#d5def2'));

// Isometric block: top face at (x, y) with width a (to the right-down) and depth b (left-down).
export function iso(x, y, a, b, h, top, left, right) {
  const p = (dx, dy) => `${n(x + dx)} ${n(y + dy)}`;
  const ax = a * 0.866;
  const ay = a * 0.5;
  const bx = b * 0.866;
  const by = b * 0.5;
  return (
    `<path d="M${p(-bx, by)}L${p(ax - bx, ay + by)}V${n(y + ay + by + h)}L${p(-bx, by + h)}z" fill="${left}"/>` +
    `<path d="M${p(ax - bx, ay + by)}L${p(ax, ay)}V${n(y + ay + h)}L${p(ax - bx, ay + by + h)}z" fill="${right}"/>` +
    `<path d="M${p(0, 0)}L${p(ax, ay)}L${p(ax - bx, ay + by)}L${p(-bx, by)}z" fill="${top}"/>`
  );
}
