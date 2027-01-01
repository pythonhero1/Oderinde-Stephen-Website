// Editorial cover art for the insight articles added in December 2026. Each cover matches the
// paper-craft look of the other insight covers (navy paper hills, cream and gold paper objects,
// warm light) and shows a laptop with an interface for the article's topic. Drawn in code, with
// no logos or figures, and written to src/assets/images/<slug>-editorial.webp at 1440 × 810.
// Run: node scripts/insight-scenes.mjs [slug ...]
import sharp from 'sharp';

const W = 1440;
const H = 810;
const c = {
  night: '#1e2b45',
  navy: '#26365a',
  slate: '#3a4d70',
  steel: '#5a7096',
  mist: '#9fb0cc',
  haze: '#c9d3e3',
  cream: '#f4eee2',
  paper: '#e9e0cf',
  shade: '#d2c6b0',
  dusk: '#b3a68e',
  gold: '#c9a35a',
  goldDark: '#9e7a38',
  ink: '#22304d',
  soft: '#7d8aa3',
};
const FONT = 'font-family="\'Helvetica Neue\', Helvetica, Arial, sans-serif"';

// ---------- primitives ----------
const r = (x, y, w, h, rx, fill, more = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${more}/>`;
const circle = (x, y, rad, fill, more = '') =>
  `<circle cx="${x}" cy="${y}" r="${rad}" fill="${fill}" ${more}/>`;
const t = (x, y, size, value, { fill = c.ink, weight = 600, anchor = 'start', ls = 0 } = {}) =>
  `<text x="${x}" y="${y}" ${FONT} font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${ls}">${value}</text>`;
const shadow = (body, f = 'sh') => `<g filter="url(#${f})">${body}</g>`;
const edge = 'stroke="rgba(255,255,255,0.45)" stroke-width="1.4"';
// Rows of grey "text" bars.
const bars = (x, y, w, n, { gap = 14, h = 7, fill = c.haze, last = 0.6 } = {}) =>
  Array.from({ length: n }, (_, i) =>
    r(x, y + i * gap, i === n - 1 ? w * last : w, h, h / 2, fill),
  ).join('');
const tick = (x, y, s = 1, color = c.gold, w = 3) =>
  `<path d="M${x - 6 * s} ${y} l${4.5 * s} ${4.5 * s} l${8 * s} ${-9 * s}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const star = (x, y, s, fill = c.gold) => {
  const p = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rad = i % 2 ? s * 0.45 : s;
    p.push(`${(x + Math.cos(a) * rad).toFixed(1)},${(y + Math.sin(a) * rad).toFixed(1)}`);
  }
  return `<polygon points="${p.join(' ')}" fill="${fill}"/>`;
};
const stars = (x, y, n = 5, s = 7) =>
  Array.from({ length: n }, (_, i) => star(x + i * s * 2.4, y, s)).join('');

// ---------- scene ----------
const defs = `<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2944"/><stop offset="1" stop-color="#34466a"/></linearGradient>
<linearGradient id="desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#55637e"/><stop offset="1" stop-color="#36425a"/></linearGradient>
<linearGradient id="creamG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#faf5ea"/><stop offset="1" stop-color="#e2d7c2"/></linearGradient>
<linearGradient id="goldG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2c27e"/><stop offset="1" stop-color="#a8823f"/></linearGradient>
<linearGradient id="navyG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3c5078"/><stop offset="1" stop-color="#22314f"/></linearGradient>
<linearGradient id="screenG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8f3e9"/><stop offset="1" stop-color="#eee6d6"/></linearGradient>
<linearGradient id="r1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34486e"/><stop offset="0.5" stop-color="#26365a"/></linearGradient>
<linearGradient id="r2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a6190"/><stop offset="0.5" stop-color="#33476d"/></linearGradient>
<linearGradient id="r3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6880ab"/><stop offset="0.5" stop-color="#465d86"/></linearGradient>
<linearGradient id="r4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#90a3c5"/><stop offset="0.45" stop-color="#5f77a0"/></linearGradient>
<radialGradient id="warm" cx="0.18" cy="0.08" r="0.8"><stop offset="0" stop-color="#ffe9bf" stop-opacity="0.35"/><stop offset="1" stop-color="#ffe9bf" stop-opacity="0"/></radialGradient>
<radialGradient id="vignette" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stop-color="#0b1222" stop-opacity="0"/><stop offset="1" stop-color="#0b1222" stop-opacity="0.45"/></radialGradient>
<radialGradient id="lens" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#ffffff" stop-opacity="0.75"/><stop offset="1" stop-color="#c7d3e6" stop-opacity="0.35"/></radialGradient>
<filter id="sh" x="-40%" y="-40%" width="180%" height="190%"><feGaussianBlur in="SourceAlpha" stdDeviation="12"/><feOffset dx="10" dy="18"/><feComponentTransfer><feFuncA type="linear" slope="0.55"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="sh2" x="-40%" y="-40%" width="180%" height="190%"><feGaussianBlur in="SourceAlpha" stdDeviation="4"/><feOffset dx="3" dy="6"/><feComponentTransfer><feFuncA type="linear" slope="0.32"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="7"/><feColorMatrix type="matrix" values="0 0 0 0 0.08  0 0 0 0 0.09  0 0 0 0 0.13  0 0 0 1.4 -0.55"/></filter>
<filter id="fibre" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.06" numOctaves="2" seed="11"/><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.9 -0.42"/></filter>
</defs>`;

// A wavy paper ridge from the left edge to the right edge.
const ridge = (y, amp, seed, fill) => {
  const pts = [];
  for (let i = 0; i <= 12; i++) {
    const x = (W / 12) * i;
    const off = Math.sin(i * 1.3 + seed) * amp + Math.sin(i * 0.55 + seed * 2) * amp * 0.6;
    pts.push([x, y + off]);
  }
  let d = `M-20 ${H} L-20 ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i - 1];
    const [x, y2] = pts[i];
    const mx = (px + x) / 2;
    d += ` C${mx} ${py} ${mx} ${y2} ${x} ${y2}`;
  }
  d += ` L${W + 20} ${pts.at(-1)[1]} L${W + 20} ${H} Z`;
  return shadow(`<path d="${d}" fill="${fill}" ${edge}/>`);
};

const paperCloud = (x, y, s) =>
  shadow(
    `<path d="M${x - 110 * s} ${y + 30 * s} q-6 -40 40 -44 q14 -46 70 -34 q40 -30 80 6 q50 -6 52 38 q20 34 -20 34 Z" transform="translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})" fill="#e7dcc6" opacity="0.92" ${edge}/>`,
    'sh2',
  );

const backdrop = (seed) => `${r(0, 0, W, H, 0, 'url(#sky)')}
${circle(1150, 150, 92, '#eadcc0', 'opacity="0.92"')}
${circle(1150, 150, 92, 'none', 'stroke="rgba(255,255,255,0.35)" stroke-width="2"')}
${paperCloud(260, 120, 1)}${paperCloud(760, 80, 0.7)}
${ridge(250, 36, seed, 'url(#r1)')}
${ridge(335, 30, seed + 2.1, 'url(#r2)')}
${ridge(420, 26, seed + 4.3, 'url(#r3)')}
${ridge(500, 20, seed + 1.4, 'url(#r4)')}
${shadow(`<path d="M-20 600 C360 585 1080 585 1460 600 L1460 ${H} L-20 ${H} Z" fill="url(#desk)"/>`)}
<path d="M-20 600 C360 585 1080 585 1460 600" fill="none" stroke="#7b88a3" stroke-width="2"/>
${r(0, 0, W, H, 0, 'url(#warm)')}`;

const finish = `${r(0, 0, W, H, 0, '#000', 'filter="url(#fibre)" opacity="0.07"')}
${r(0, 0, W, H, 0, '#000', 'filter="url(#grain)" opacity="0.28"')}
${r(0, 0, W, H, 0, 'url(#vignette)')}`;

// Laptop in the centre; content(x, y, w, h) draws the screen.
const S = { x: 352, y: 168, w: 736, h: 404 };
const laptop = (content) => `${shadow(`${r(330, 146, 780, 448, 24, 'url(#navyG)')}
<path d="M240 594 L1200 594 L1168 628 Q1160 636 1146 636 L294 636 Q280 636 272 628 Z" fill="url(#creamG)"/>
<path d="M272 628 Q280 636 294 636 L1146 636 Q1160 636 1168 628 L1166 632 Q1158 642 1144 642 L296 642 Q282 642 274 632 Z" fill="${c.dusk}"/>
${r(650, 594, 140, 10, 5, c.shade)}`)}
${circle(720, 157, 3.5, '#5d7097')}
<clipPath id="scr"><rect x="${S.x}" y="${S.y}" width="${S.w}" height="${S.h}" rx="8"/></clipPath>
<g clip-path="url(#scr)">${r(S.x, S.y, S.w, S.h, 8, 'url(#screenG)')}${content(S.x, S.y, S.w, S.h)}</g>`;

// Browser chrome inside the screen; returns the content origin.
const chrome = (x, y, w, label = '') => `${r(x, y, w, 34, 0, '#e3d9c6')}
${circle(x + 20, y + 17, 5, '#c98e7a')}${circle(x + 38, y + 17, 5, c.gold)}${circle(x + 56, y + 17, 5, '#8fa58a')}
${r(x + 90, y + 8, w - 180, 18, 9, c.cream)}${label ? t(x + 104, y + 21, 11, label, { fill: c.soft, weight: 500 }) : ''}`;

// ---------- props ----------
const plant = (x, y, s = 1) => {
  const leaf = (a, len, wid, fill) =>
    `<g transform="translate(${x} ${y - 70 * s}) rotate(${a})"><path d="M0 0 C${wid} ${-len * 0.3} ${wid} ${-len * 0.75} 0 ${-len} C${-wid} ${-len * 0.75} ${-wid} ${-len * 0.3} 0 0 Z" fill="${fill}" ${edge}/><path d="M0 -4 L0 ${-len + 8}" stroke="rgba(120,110,90,0.45)" stroke-width="1.5"/></g>`;
  const leaves = [
    [-58, 120, 22, '#d9cfb6'],
    [-34, 150, 24, '#ece3cf'],
    [-12, 175, 25, '#e2d8c2'],
    [10, 165, 24, '#efe7d5'],
    [32, 140, 23, '#d6cbb1'],
    [56, 118, 21, '#e7ddc8'],
    [-80, 95, 18, '#cfc4a9'],
    [78, 92, 18, '#dcd2bb'],
  ]
    .map(([a, l, w, f]) => leaf(a, l * s, w * s, f))
    .join('');
  return shadow(`${leaves}
<path d="M${x - 55 * s} ${y - 78 * s} Q${x - 62 * s} ${y - 20 * s} ${x - 40 * s} ${y} L${x + 40 * s} ${y} Q${x + 62 * s} ${y - 20 * s} ${x + 55 * s} ${y - 78 * s} Z" fill="url(#creamG)" ${edge}/>
<ellipse cx="${x}" cy="${y - 78 * s}" rx="${55 * s}" ry="${9 * s}" fill="${c.shade}"/>
<path d="M${x + 22 * s} ${y - 74 * s} Q${x + 40 * s} ${y - 30 * s} ${x + 26 * s} ${y - 4 * s}" stroke="rgba(150,135,110,0.35)" stroke-width="${6 * s}" fill="none" stroke-linecap="round"/>`);
};

const mug = (x, y) =>
  shadow(`<path d="M${x + 58} ${y - 66} q34 4 30 30 q-4 24 -32 22" fill="none" stroke="${c.paper}" stroke-width="12"/>
<path d="M${x - 40} ${y - 82} L${x + 60} ${y - 82} L${x + 54} ${y - 6} Q${x + 52} ${y} ${x + 44} ${y} L${x - 24} ${y} Q${x - 32} ${y} ${x - 34} ${y - 6} Z" fill="url(#creamG)" ${edge}/>
<ellipse cx="${x + 10}" cy="${y - 82}" rx="50" ry="9" fill="#6b5640"/><ellipse cx="${x + 10}" cy="${y - 82}" rx="50" ry="9" fill="none" stroke="${c.cream}" stroke-width="3"/>`);

const notepad = (x, y, w, h, rows = 3) => {
  const items = Array.from({ length: rows }, (_, i) => {
    const ry = y + 50 + i * ((h - 70) / rows);
    return `${r(x + 22, ry - 12, 24, 24, 5, 'none', `stroke="${c.slate}" stroke-width="2.5"`)}${tick(x + 34, ry, 1.1, c.navy, 3.2)}${r(x + 60, ry - 4, w - 90, 8, 4, '#cfc6b4')}`;
  }).join('');
  const rings = Array.from({ length: Math.floor((w - 30) / 26) }, (_, i) =>
    r(x + 22 + i * 26, y - 10, 7, 22, 3.5, c.mist, 'stroke="#56688c" stroke-width="1.5"'),
  ).join('');
  return shadow(
    `${r(x + 6, y + 6, w, h, 10, c.shade)}${r(x, y, w, h, 10, 'url(#creamG)', edge)}${items}${rings}`,
  );
};

const pen = (x, y, len = 190, a = -32) =>
  shadow(
    `<g transform="translate(${x} ${y}) rotate(${a})">${r(0, -7, len, 14, 7, c.navy)}${r(len - 46, -7, 8, 14, 0, c.gold)}<path d="M0 -7 L-26 0 L0 7 Z" fill="${c.paper}"/><path d="M-18 -2 L-26 0 L-18 2 Z" fill="${c.ink}"/></g>`,
    'sh2',
  );

const magnifier = (x, y, rad = 62, a = 40) =>
  shadow(`<g transform="translate(${x} ${y}) rotate(${a})">
${r(rad - 6, -12, 120, 24, 12, 'url(#creamG)', edge)}${r(rad - 10, -15, 26, 30, 6, 'url(#goldG)')}
${circle(0, 0, rad, 'url(#lens)')}${circle(0, 0, rad, 'none', `stroke="url(#goldG)" stroke-width="13"`)}
<path d="M${-rad * 0.5} ${-rad * 0.35} q${rad * 0.25} ${-rad * 0.35} ${rad * 0.6} ${-rad * 0.3}" stroke="rgba(255,255,255,0.8)" stroke-width="5" fill="none" stroke-linecap="round"/></g>`);

const shield = (x, y, s = 1, glyph = 'tick') => {
  const p = (k) =>
    `M${x} ${y - 95 * s * k} L${x + 78 * s * k} ${y - 66 * s * k} L${x + 72 * s * k} ${y + 10 * s * k} Q${x + 58 * s * k} ${y + 70 * s * k} ${x} ${y + 98 * s * k} Q${x - 58 * s * k} ${y + 70 * s * k} ${x - 72 * s * k} ${y + 10 * s * k} L${x - 78 * s * k} ${y - 66 * s * k} Z`;
  const g =
    glyph === 'tick'
      ? tick(x, y + 4 * s, 4 * s, c.cream, 9 * s)
      : `${r(x - 22 * s, y - 6 * s, 44 * s, 36 * s, 6 * s, c.cream)}<path d="M${x - 13 * s} ${y - 6 * s} v-12 a${13 * s} ${13 * s} 0 0 1 ${26 * s} 0 v12" fill="none" stroke="${c.cream}" stroke-width="${6 * s}"/>`;
  return shadow(
    `<path d="${p(1)}" fill="url(#creamG)" ${edge}/><path d="${p(0.8)}" fill="url(#navyG)"/>${g}`,
  );
};

const key = (x, y, s = 1, a = -20) =>
  shadow(`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">
${circle(0, 0, 44, 'url(#goldG)')}${circle(0, 0, 18, '#46587d')}
${r(36, -11, 150, 22, 6, 'url(#goldG)')}${r(140, 8, 16, 26, 3, c.goldDark)}${r(166, 8, 16, 34, 3, c.goldDark)}
<path d="M-30 -22 q12 -16 34 -16" stroke="rgba(255,255,255,0.6)" stroke-width="5" fill="none" stroke-linecap="round"/></g>`);

const tagCard = (x, y, label, a = 10, w = 150) =>
  shadow(`<g transform="translate(${x} ${y}) rotate(${a})">
<path d="M-60 -70 Q-40 -110 0 -96" stroke="${c.paper}" stroke-width="4" fill="none"/>
<path d="M-26 -84 L${w - 26} -84 L${w - 26} 40 L-26 40 L-26 -50 Z" fill="url(#creamG)" ${edge}/>
${circle(0, -62, 9, '#46587d')}${circle(0, -62, 9, 'none', `stroke="${c.gold}" stroke-width="3"`)}
${t(w / 2 - 26, 0, 26, label, { fill: c.navy, weight: 700, anchor: 'middle' })}${r(-4, 14, w - 44, 6, 3, c.shade)}</g>`);

const bag = (x, y) =>
  shadow(`<path d="M${x - 38} ${y - 150} q38 -70 76 0" fill="none" stroke="${c.gold}" stroke-width="8"/>
<path d="M${x - 78} ${y - 150} L${x + 78} ${y - 150} L${x + 92} ${y} L${x - 92} ${y} Z" fill="url(#creamG)" ${edge}/>
<path d="M${x + 52} ${y - 150} L${x + 78} ${y - 150} L${x + 92} ${y} L${x + 62} ${y} Z" fill="${c.shade}"/>
${r(x - 78, y - 150, 130, 16, 0, c.shade)}${r(x - 56, y - 96, 86, 46, 6, c.navy)}${star(x - 13, y - 73, 13, c.gold)}`);

const cloud = (x, y, s = 1, fill = 'url(#creamG)') =>
  shadow(
    `<path d="M${x - 90 * s} ${y} a${42 * s} ${42 * s} 0 0 1 ${20 * s} ${-80 * s} a${56 * s} ${56 * s} 0 0 1 ${104 * s} ${-14 * s} a${44 * s} ${44 * s} 0 0 1 ${60 * s} ${94 * s} Z" fill="${fill}" ${edge}/>`,
  );

const padlock = (x, y, s = 1) =>
  shadow(`<path d="M${x - 34 * s} ${y - 60 * s} v-26 a${34 * s} ${34 * s} 0 0 1 ${68 * s} 0 v26" fill="none" stroke="url(#goldG)" stroke-width="${14 * s}"/>
${r(x - 56 * s, y - 64 * s, 112 * s, 92 * s, 14 * s, 'url(#creamG)', edge)}${circle(x, y - 26 * s, 11 * s, c.navy)}${r(x - 4 * s, y - 22 * s, 8 * s, 26 * s, 4 * s, c.navy)}`);

const clock = (x, y, rad = 60) =>
  shadow(`${circle(x, y, rad + 10, 'url(#goldG)')}${circle(x, y, rad, 'url(#creamG)')}
${Array.from({ length: 12 }, (_, i) => {
  const a = (Math.PI / 6) * i;
  return `<line x1="${x + Math.sin(a) * rad * 0.78}" y1="${y - Math.cos(a) * rad * 0.78}" x2="${x + Math.sin(a) * rad * 0.9}" y2="${y - Math.cos(a) * rad * 0.9}" stroke="${c.slate}" stroke-width="3" stroke-linecap="round"/>`;
}).join('')}
<line x1="${x}" y1="${y}" x2="${x + rad * 0.45}" y2="${y - rad * 0.3}" stroke="${c.navy}" stroke-width="6" stroke-linecap="round"/>
<line x1="${x}" y1="${y}" x2="${x - rad * 0.1}" y2="${y - rad * 0.68}" stroke="${c.navy}" stroke-width="4" stroke-linecap="round"/>
${circle(x, y, 6, c.gold)}${r(x - 10, y - rad - 26, 20, 16, 4, 'url(#goldG)')}`);

const chainLink = (x, y, a = -25) =>
  shadow(`<g transform="translate(${x} ${y}) rotate(${a})">
${r(-110, -32, 130, 64, 32, 'none', `stroke="url(#goldG)" stroke-width="16"`)}
${r(-10, -32, 130, 64, 32, 'none', `stroke="${c.paper}" stroke-width="16"`)}
${r(-10, -32, 130, 64, 32, 'none', `stroke="rgba(255,255,255,0.4)" stroke-width="2"`)}</g>`);

const books = (x, y) =>
  shadow(`${r(x - 110, y - 40, 220, 40, 6, c.slate)}${r(x - 104, y - 34, 6, 28, 2, c.gold)}
${r(x - 96, y - 78, 200, 38, 6, 'url(#creamG)', edge)}${r(x + 90, y - 74, 8, 30, 2, c.shade)}
${r(x - 120, y - 114, 210, 36, 6, '#4d6189')}${r(x - 60, y - 104, 70, 6, 3, c.gold)}`);

const megaphone = (x, y, s = 1) =>
  shadow(`<g transform="translate(${x} ${y}) rotate(-18) scale(${s})">
<path d="M-80 -26 L40 -80 L40 80 L-80 26 Z" fill="url(#creamG)" ${edge}/>
<ellipse cx="40" cy="0" rx="20" ry="80" fill="${c.shade}"/><ellipse cx="40" cy="0" rx="12" ry="62" fill="${c.dusk}"/>
${r(-104, -28, 30, 56, 8, 'url(#navyG)')}${r(-70, 20, 22, 60, 8, c.gold)}
<path d="M86 -50 q24 50 0 100 M110 -72 q36 72 0 144" fill="none" stroke="${c.cream}" stroke-width="7" stroke-linecap="round" opacity="0.85"/></g>`);

const envelope = (x, y, a = 8) =>
  shadow(`<g transform="translate(${x} ${y}) rotate(${a})">
${r(-90, -58, 180, 116, 10, 'url(#creamG)', edge)}<path d="M-90 -52 L0 14 L90 -52" fill="none" stroke="${c.shade}" stroke-width="5"/>
${circle(0, 14, 14, c.gold)}</g>`);

const target = (x, y, rad = 80) =>
  shadow(`${circle(x, y, rad, 'url(#creamG)', edge)}${circle(x, y, rad * 0.72, c.slate)}${circle(x, y, rad * 0.46, c.cream)}${circle(x, y, rad * 0.2, c.gold)}
<g transform="translate(${x} ${y}) rotate(-35)">${r(0, -4, rad * 1.6, 8, 4, c.navy)}<path d="M${rad * 1.6} -4 l30 -18 v44 l-30 -18 Z" fill="${c.gold}"/><path d="M-6 -10 L10 0 L-6 10 Z" fill="${c.navy}"/></g>`);

const trophy = (x, y) =>
  shadow(`<path d="M${x - 70} ${y - 190} q-50 0 -40 46 q10 34 50 34 M${x + 70} ${y - 190} q50 0 40 46 q-10 34 -50 34" fill="none" stroke="url(#goldG)" stroke-width="12"/>
<path d="M${x - 70} ${y - 200} L${x + 70} ${y - 200} Q${x + 70} ${y - 90} ${x} ${y - 80} Q${x - 70} ${y - 90} ${x - 70} ${y - 200} Z" fill="url(#goldG)"/>
${r(x - 14, y - 82, 28, 40, 4, c.goldDark)}${r(x - 60, y - 44, 120, 44, 8, 'url(#creamG)', edge)}${star(x, y - 150, 26, c.cream)}`);

const gear = (x, y, rad = 46, fill = 'url(#creamG)') => {
  const teeth = Array.from({ length: 8 }, (_, i) => {
    const a = (360 / 8) * i;
    return `<rect x="${x - 12}" y="${y - rad - 14}" width="24" height="28" rx="5" fill="${fill}" transform="rotate(${a} ${x} ${y})"/>`;
  }).join('');
  return shadow(`${teeth}${circle(x, y, rad, fill, edge)}${circle(x, y, rad * 0.38, c.slate)}`);
};

const wrench = (x, y, a = 35) =>
  shadow(`<g transform="translate(${x} ${y}) rotate(${a})">${r(0, -12, 170, 24, 12, c.slate)}
<path d="M-38 -34 a40 40 0 1 0 50 42 l-22 -10 l-4 -24 l20 -14 Z" fill="${c.slate}"/>${r(120, -6, 40, 12, 6, c.gold)}</g>`);

const swatches = (x, y) => {
  const cols = ['#26365a', '#4b628b', '#9fb0cc', '#c9a35a', '#e9e0cf'];
  return shadow(
    cols
      .map(
        (f, i) =>
          `<g transform="translate(${x} ${y}) rotate(${-40 + i * 16})">${r(-22, -190, 44, 190, 10, f, edge)}${circle(0, -22, 7, '#fff', 'opacity="0.7"')}</g>`,
      )
      .join(''),
  );
};

const vase = (x, y) =>
  shadow(`<path d="M${x - 24} ${y - 210} L${x + 24} ${y - 210} L${x + 20} ${y - 170} Q${x + 80} ${y - 120} ${x + 60} ${y - 30} Q${x + 50} ${y} ${x + 30} ${y} L${x - 30} ${y} Q${x - 50} ${y} ${x - 60} ${y - 30} Q${x - 80} ${y - 120} ${x - 20} ${y - 170} Z" fill="url(#creamG)" ${edge}/>
<path d="M${x + 30} ${y - 150} Q${x + 60} ${y - 90} ${x + 40} ${y - 26}" stroke="rgba(150,135,110,0.35)" stroke-width="10" fill="none" stroke-linecap="round"/>`);

const floatCard = (x, y, w, h, body, a = 0) =>
  shadow(
    `<g transform="rotate(${a} ${x + w / 2} ${y + h / 2})">${r(x, y, w, h, 16, 'url(#creamG)', edge)}${body}</g>`,
  );

// ---------- screens ----------
const screens = {
  'elementor-pro': (x, y, w, h) => {
    const tiles = Array.from({ length: 12 }, (_, i) => {
      const tx = x + 18 + (i % 3) * 62;
      const ty = y + 104 + Math.floor(i / 3) * 66;
      const glyphs = [
        `${r(tx + 16, ty + 14, 22, 4, 2, c.mist)}${r(tx + 16, ty + 22, 16, 4, 2, c.mist)}`,
        `${r(tx + 15, ty + 12, 24, 18, 3, 'none', `stroke="${c.mist}" stroke-width="2.5"`)}`,
        `${r(tx + 13, ty + 15, 28, 12, 6, c.gold)}`,
        `${circle(tx + 27, ty + 21, 9, 'none', `stroke="${c.mist}" stroke-width="2.5"`)}`,
      ];
      return `${r(tx, ty, 54, 56, 8, '#33456a')}${glyphs[i % 4]}${r(tx + 12, ty + 40, 30, 4, 2, '#6c7fa3')}`;
    }).join('');
    return `${r(x, y, 212, h, 0, '#24324f')}
${r(x, y, 212, 40, 0, '#1c2842')}${t(x + 18, y + 26, 13, 'Widgets', { fill: c.cream, weight: 700 })}${r(x + 152, y + 12, 44, 18, 9, c.gold)}${t(x + 174, y + 25, 10, 'PRO', { fill: c.night, weight: 800, anchor: 'middle', ls: 1 })}
${r(x + 18, y + 56, 176, 30, 8, '#33456a')}${circle(x + 36, y + 71, 6, 'none', `stroke="${c.mist}" stroke-width="2"`)}${r(x + 50, y + 68, 80, 6, 3, '#6c7fa3')}
${tiles}
${r(x + 212, y, w - 212, 40, 0, '#ece4d4')}${r(x + w - 120, y + 9, 100, 22, 11, c.navy)}${t(x + w - 70, y + 24, 11, 'Update', { fill: c.cream, weight: 700, anchor: 'middle' })}
${r(x + w - 220, y + 9, 86, 22, 11, 'none', `stroke="${c.steel}" stroke-width="1.5"`)}${t(x + w - 177, y + 24, 11, 'Staging', { fill: c.slate, weight: 600, anchor: 'middle' })}
${r(x + 240, y + 62, w - 268, 170, 10, '#3b4f77')}${r(x + 270, y + 96, 210, 16, 8, c.cream)}${r(x + 270, y + 122, 160, 16, 8, c.cream)}${bars(x + 270, y + 154, 200, 2, { fill: '#8597ba' })}${r(x + 270, y + 192, 110, 26, 13, c.gold)}
${r(x + 520, y + 82, 170, 130, 10, '#56709a')}<path d="M${x + 530} ${y + 200} l40 -50 l30 30 l24 -22 l56 42 Z" fill="#8ea3c5"/>${circle(x + 655, y + 112, 12, c.gold)}
${r(x + 236, y + 58, w - 260, 178, 12, 'none', `stroke="${c.gold}" stroke-width="2.5" stroke-dasharray="7 5"`)}${r(x + 236 + (w - 260) / 2 - 36, y + 46, 72, 22, 6, c.gold)}${t(x + 236 + (w - 260) / 2, y + 61, 10, 'SECTION', { fill: c.night, weight: 800, anchor: 'middle', ls: 1 })}
${[0, 1, 2]
  .map(
    (i) =>
      `${r(x + 240 + i * ((w - 268 - 32) / 3 + 16), y + 256, (w - 268 - 32) / 3, 130, 10, c.cream, `stroke="#e0d6c3"`)}${circle(x + 270 + i * ((w - 268 - 32) / 3 + 16), y + 286, 14, i === 1 ? c.gold : c.mist)}${bars(x + 256 + i * ((w - 268 - 32) / 3 + 16), y + 316, (w - 268 - 32) / 3 - 34, 3)}`,
  )
  .join('')}`;
  },

  'free-shopify-themes': (x, y, w, h) => {
    const cw = (w - 40 - 2 * 18) / 3;
    const cards = Array.from({ length: 6 }, (_, i) => {
      const cx = x + 20 + (i % 3) * (cw + 18);
      const cy = y + 112 + Math.floor(i / 3) * 140;
      const tint = ['#c9d3e3', '#e3d6bd', '#b7c4da', '#dccfb4', '#a9b8d1', '#e8dcc6'][i];
      const prod =
        i % 2
          ? `<path d="M${cx + cw / 2 - 18} ${cy + 22} l-20 10 l8 16 l8 -4 v34 h44 v-34 l8 4 l8 -16 l-20 -10 q-18 10 -36 0 Z" fill="${c.cream}"/>`
          : `${circle(cx + cw / 2, cy + 52, 22, c.cream)}${r(cx + cw / 2 - 30, cy + 74, 60, 8, 4, c.cream)}`;
      return `${r(cx, cy, cw, 124, 10, c.cream, `stroke="#e1d7c4"`)}${r(cx + 8, cy + 8, cw - 16, 86, 6, tint)}${prod}
${r(cx + 10, cy + 104, cw * 0.45, 8, 4, '#c9bfa9')}${i !== 4 ? `${r(cx + cw - 56, cy + 99, 46, 18, 9, c.navy)}${t(cx + cw - 33, cy + 112, 10, 'Free', { fill: c.cream, weight: 700, anchor: 'middle' })}` : `${r(cx + cw - 64, cy + 99, 54, 18, 9, c.gold)}${t(cx + cw - 37, cy + 112, 10, 'Paid', { fill: c.night, weight: 700, anchor: 'middle' })}`}`;
    }).join('');
    return `${chrome(x, y, w, 'Theme Store')}
${t(x + 20, y + 74, 22, 'Free themes', { weight: 800 })}${r(x + 20, y + 84, 140, 6, 3, c.gold)}
${r(x + w - 250, y + 54, 230, 30, 15, '#ece4d4')}${circle(x + w - 230, y + 69, 6, 'none', `stroke="${c.soft}" stroke-width="2"`)}${r(x + w - 214, y + 66, 110, 6, 3, '#cfc6b4')}
${cards}`;
  },

  'free-wordpress-themes-and-plugins': (x, y, w, h) => {
    const rows = [0, 1, 2]
      .map((i) => {
        const ry = y + 104 + i * 96;
        const ic = [c.navy, c.gold, c.steel][i];
        return `${r(x + 20, ry, 440, 84, 10, c.cream, `stroke="#e1d7c4"`)}${r(x + 34, ry + 14, 56, 56, 10, ic)}${i === 0 ? shieldGlyph(x + 62, ry + 42) : i === 1 ? `${circle(x + 62, ry + 42, 14, 'none', `stroke="${c.cream}" stroke-width="4"`)}` : `${r(x + 48, ry + 30, 28, 24, 4, c.cream)}`}
${r(x + 104, ry + 18, 150, 10, 5, '#5b6986')}${bars(x + 104, ry + 38, 200, 1, { last: 1 })}${stars(x + 110, ry + 64, 5, 6)}${t(x + 186, ry + 69, 10, 'Updated recently', { fill: c.soft, weight: 500 })}
${r(x + 360, ry + 26, 84, 30, 15, i === 0 ? c.navy : '#ece4d4')}${t(x + 402, ry + 46, 11, i === 0 ? 'Active' : 'Install', { fill: i === 0 ? c.cream : c.slate, weight: 700, anchor: 'middle' })}`;
      })
      .join('');
    const thumbs = [0, 1, 2, 3]
      .map((i) => {
        const tx = x + 482 + (i % 2) * 120;
        const ty = y + 104 + Math.floor(i / 2) * 146;
        return `${r(tx, ty, 108, 134, 10, c.cream, `stroke="#e1d7c4"`)}${r(tx + 8, ty + 8, 92, 80, 6, ['#c9d3e3', '#e3d6bd', '#dccfb4', '#b7c4da'][i])}${r(tx + 20, ty + 26, 50, 8, 4, c.cream)}${r(tx + 20, ty + 40, 34, 8, 4, c.cream)}${r(tx + 10, ty + 100, 60, 7, 3, '#c9bfa9')}${r(tx + 10, ty + 114, 40, 7, 3, '#ddd3c0')}`;
      })
      .join('');
    return `${chrome(x, y, w, 'Plugin directory')}
${t(x + 20, y + 76, 22, 'Plugins', { weight: 800 })}${t(x + 482, y + 76, 22, 'Themes', { weight: 800 })}${r(x + 20, y + 86, 90, 6, 3, c.gold)}
${rows}${thumbs}`;
  },

  'top-1-divi-5-new-features-for-wordpress-designer-2025': (x, y, w, h) => {
    const mods = [0, 1, 2, 3]
      .map((i) => {
        const mx = x + 30 + (i % 2) * 230;
        const my = y + 170 + Math.floor(i / 2) * 110;
        return `${r(mx, my, 214, 96, 10, c.cream, `stroke="${i === 1 ? c.gold : '#e1d7c4'}" stroke-width="${i === 1 ? 2.5 : 1}"`)}${r(mx + 14, my + 14, 40, 40, 8, i === 1 ? c.gold : c.mist)}${bars(mx + 66, my + 18, 130, 3)}${r(mx + 14, my + 68, 70, 14, 7, '#ece4d4')}`;
      })
      .join('');
    const presets = [c.navy, c.steel, c.mist, c.gold, '#e9e0cf']
      .map((f, i) => circle(x + w - 186 + i * 34, y + 132, 12, f, `stroke="#fff" stroke-width="2"`))
      .join('');
    const toggles = [0, 1, 2]
      .map(
        (i) =>
          `${r(x + w - 204, y + 168 + i * 44, 110, 8, 4, '#cfc6b4')}${r(x + w - 78, y + 162 + i * 44, 40, 20, 10, i === 2 ? '#d8cfbd' : c.navy)}${circle(x + w - (i === 2 ? 68 : 48), y + 172 + i * 44, 7, c.cream)}`,
      )
      .join('');
    return `${r(x, y, w, 42, 0, '#24324f')}${r(x + 18, y + 12, 18, 18, 4, c.gold)}${t(x + 46, y + 26, 13, 'Visual Builder', { fill: c.cream, weight: 700 })}
${[0, 1, 2].map((i) => r(x + w / 2 - 50 + i * 36, y + 13, i === 0 ? 24 : i === 1 ? 18 : 12, 16, 3, 'none', `stroke="${i === 0 ? c.gold : c.mist}" stroke-width="2"`)).join('')}
${r(x + w - 110, y + 10, 92, 22, 11, c.gold)}${t(x + w - 64, y + 25, 11, 'Save', { fill: c.night, weight: 800, anchor: 'middle' })}
${r(x + 30, y + 64, 444, 86, 10, '#3b4f77')}${r(x + 56, y + 88, 200, 14, 7, c.cream)}${r(x + 56, y + 112, 140, 10, 5, '#8597ba')}${r(x + 340, y + 90, 110, 26, 13, c.gold)}
${mods}
${shadow(`${r(x + w - 226, y + 64, 206, 312, 14, c.cream, `stroke="#e1d7c4"`)}`, 'sh2')}${t(x + w - 206, y + 98, 15, 'Presets', { weight: 800 })}${r(x + w - 206, y + 108, 44, 4, 2, c.gold)}
${presets}${toggles}${r(x + w - 206, y + 310, 166, 44, 10, '#ece4d4')}${t(x + w - 123, y + 338, 12, 'Apply to all', { fill: c.slate, weight: 700, anchor: 'middle' })}`;
  },

  'wordpress-google-drive': (x, y, w, h) => {
    const folders = Array.from({ length: 8 }, (_, i) => {
      const fx = x + 28 + (i % 4) * 172;
      const fy = y + 100 + Math.floor(i / 4) * 130;
      return `<path d="M${fx} ${fy + 14} q0 -10 10 -10 h44 l12 12 h70 q10 0 10 10 v62 q0 10 -10 10 h-126 q-10 0 -10 -10 Z" fill="${i === 1 ? c.gold : ['#a9b8d1', '#c9d3e3', '#b7c4da'][i % 3]}"/>${r(fx, fy + 106, 90, 8, 4, '#cfc6b4')}`;
    }).join('');
    return `${chrome(x, y, w, 'Shared files')}
${t(x + 28, y + 76, 20, 'Client files', { weight: 800 })}${r(x + w - 150, y + 56, 124, 30, 15, c.navy)}${t(x + w - 88, y + 76, 12, '+ Upload', { fill: c.cream, weight: 700, anchor: 'middle' })}
${folders}
${r(x, y, w, h, 0, '#1e2b45', 'opacity="0.28"')}
${shadow(`${r(x + w / 2 - 210, y + 96, 420, 250, 16, c.cream)}`, 'sh2')}
${t(x + w / 2 - 182, y + 136, 18, 'Share link', { weight: 800 })}${circle(x + w / 2 + 176, y + 130, 11, '#ece4d4')}
${r(x + w / 2 - 182, y + 156, 364, 40, 10, '#ece4d4')}${lockGlyph(x + w / 2 - 160, y + 176)}${r(x + w / 2 - 140, y + 172, 200, 8, 4, '#bcb19c')}${r(x + w / 2 + 102, y + 162, 70, 28, 8, c.navy)}${t(x + w / 2 + 137, y + 181, 11, 'Copy', { fill: c.cream, weight: 700, anchor: 'middle' })}
${circle(x + w / 2 - 166, y + 230, 13, 'none', `stroke="${c.goldDark}" stroke-width="3"`)}<path d="M${x + w / 2 - 166} ${y + 222} v8 l6 4" stroke="${c.goldDark}" stroke-width="3" fill="none" stroke-linecap="round"/>
${t(x + w / 2 - 142, y + 235, 14, 'Link expires in 7 days', { weight: 700 })}${r(x + w / 2 + 132, y + 220, 46, 24, 12, c.navy)}${circle(x + w / 2 + 166, y + 232, 8, c.cream)}
${r(x + w / 2 - 182, y + 262, 364, 1.5, 0, '#ddd3c0')}${r(x + w / 2 - 182, y + 284, 150, 8, 4, '#cfc6b4')}${r(x + w / 2 + 62, y + 274, 120, 32, 16, c.gold)}${t(x + w / 2 + 122, y + 295, 12, 'Done', { fill: c.night, weight: 800, anchor: 'middle' })}`;
  },

  'ultimate-guide-build-domain-authority-fast': (x, y, w, h) => {
    const results = [0, 1, 2, 3]
      .map((i) => {
        const ry = y + 118 + i * 70;
        return `${i === 0 ? r(x + 26, ry - 8, 6, 56, 3, c.gold) : ''}${circle(x + 52, ry + 6, 9, i === 0 ? c.navy : c.mist)}${r(x + 68, ry + 2, 110, 7, 3, '#b8ae99')}${r(x + 44, ry + 20, i === 0 ? 300 : 260, 12, 6, i === 0 ? c.navy : c.steel)}${bars(x + 44, ry + 40, 340, 1, { last: 1 })}`;
      })
      .join('');
    const nodes = [
      [560, 200, 30, c.navy],
      [470, 140, 16, c.mist],
      [660, 130, 18, c.gold],
      [690, 250, 16, c.steel],
      [610, 320, 18, c.mist],
      [490, 290, 14, c.gold],
    ];
    const links = nodes
      .slice(1)
      .map(
        ([nx, ny]) =>
          `<line x1="${x + 560}" y1="${y + 200}" x2="${x + nx}" y2="${y + ny}" stroke="${c.steel}" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>`,
      )
      .join('');
    return `${chrome(x, y, w)}
${r(x + 26, y + 54, 400, 38, 19, c.cream, `stroke="#ddd3c0" stroke-width="1.5"`)}${circle(x + 50, y + 73, 7, 'none', `stroke="${c.soft}" stroke-width="2.5"`)}${r(x + 68, y + 69, 160, 8, 4, '#bcb19c')}
${results}
${r(x + 440, y + 60, w - 460, h - 80, 14, '#ece4d4')}${t(x + 462, y + 92, 13, 'Links to your site', { fill: c.slate, weight: 700 })}
${links}${nodes.map(([nx, ny, nr, f]) => `${circle(x + nx, y + ny, nr, f, 'stroke="#fff" stroke-width="3"')}`).join('')}${tick(x + 560, y + 202, 1.4, c.cream, 4)}`;
  },

  'wordpress-marketing-strategy': (x, y, w, h) => {
    const stages = [
      ['Attract', 300, c.mist],
      ['Convert', 230, c.steel],
      ['Follow up', 160, c.navy],
    ];
    const funnel = stages
      .map(([label, fw, f], i) => {
        const fy = y + 88 + i * 92;
        const cx = x + 190;
        const nw = stages[i + 1] ? stages[i + 1][1] : fw - 70;
        return `<path d="M${cx - fw / 2} ${fy} L${cx + fw / 2} ${fy} L${cx + nw / 2} ${fy + 80} L${cx - nw / 2} ${fy + 80} Z" fill="${f}"/>${t(cx, fy + 47, 15, label, { fill: c.cream, weight: 800, anchor: 'middle' })}`;
      })
      .join('');
    return `${chrome(x, y, w, 'Marketing plan')}
${funnel}
${r(x + 380, y + 64, w - 404, 140, 14, c.cream, `stroke="#e1d7c4"`)}${t(x + 402, y + 96, 14, 'Enquiry form', { weight: 800 })}${r(x + 402, y + 112, 300, 28, 8, '#ece4d4')}${r(x + 402, y + 148, 300, 28, 8, '#ece4d4')}${r(x + w - 150, y + 150, 104, 30, 15, c.gold)}${t(x + w - 98, y + 170, 11, 'Send', { fill: c.night, weight: 800, anchor: 'middle' })}
${r(x + 380, y + 222, w - 404, 160, 14, c.cream, `stroke="#e1d7c4"`)}${t(x + 402, y + 254, 14, 'Follow-up emails', { weight: 800 })}
${[0, 1, 2].map((i) => `${circle(x + 414, y + 284 + i * 32, 10, i < 2 ? c.navy : '#d8cfbd')}${i < 2 ? tick(x + 414, y + 285 + i * 32, 0.7, c.cream, 2.5) : ''}${r(x + 434, y + 280 + i * 32, 200 - i * 30, 8, 4, '#cfc6b4')}${t(x + w - 46, y + 289 + i * 32, 11, ['Day 0', 'Day 2', 'Day 7'][i], { fill: c.soft, weight: 600, anchor: 'end' })}`).join('')}`;
  },

  'wordpress-conversion-rate-optimisation': (x, y, w, h) => {
    const variant = (vx, label, ctaFill, win) =>
      `${r(vx, y + 64, 330, h - 84, 14, c.cream, `stroke="${win ? c.gold : '#e1d7c4'}" stroke-width="${win ? 3 : 1}"`)}
${r(vx + 16, y + 78, 40, 26, 8, win ? c.gold : '#ece4d4')}${t(vx + 36, y + 96, 14, label, { fill: win ? c.night : c.slate, weight: 800, anchor: 'middle' })}
${r(vx + 16, y + 118, 298, 110, 10, win ? '#3b4f77' : '#a9b8d1')}${r(vx + 36, y + 142, 170, 12, 6, c.cream)}${r(vx + 36, y + 164, 120, 9, 4, win ? '#8597ba' : '#e2e7f0')}
${r(vx + 36, y + 188, 110, 26, 13, ctaFill)}
${bars(vx + 16, y + 248, 280, 3)}
${r(vx + 16, y + 300, 298, 50, 10, '#ece4d4')}${[0, 1, 2].map((i) => `${tick(vx + 40 + i * 96, y + 326, 0.8, c.navy, 2.5)}${r(vx + 54 + i * 96, y + 322, 50, 7, 3, '#bcb19c')}`).join('')}`;
    const heat = [
      [0, 0, 26, 0.35],
      [8, -4, 16, 0.5],
      [-14, 6, 12, 0.45],
    ]
      .map(([dx, dy, rr, o]) =>
        circle(x + 404 + 55 + dx, y + 201 + dy, rr, '#e0a35a', `opacity="${o}"`),
      )
      .join('');
    return `${chrome(x, y, w, 'A/B test')}
${variant(x + 24, 'A', c.steel, false)}${variant(x + 382, 'B', c.gold, true)}${heat}
<path d="M${x + 486} ${y + 206} l0 30 l8 -8 l7 15 l6 -3 l-7 -14 l11 -1 Z" fill="${c.night}" stroke="#fff" stroke-width="2"/>`;
  },

  'wordpress-success-stories': (x, y, w, h) => `${chrome(x, y, w)}
${r(x, y + 34, w, 46, 0, c.cream)}${r(x + 24, y + 48, 26, 18, 5, c.navy)}${r(x + 58, y + 52, 70, 10, 5, c.ink)}
${[0, 1, 2, 3].map((i) => r(x + w - 330 + i * 70, y + 53, 50, 8, 4, '#bcb19c')).join('')}${r(x + w - 120, y + 46, 96, 24, 12, c.gold)}
${r(x, y + 80, w, 190, 0, '#3b4f77')}<path d="M${x + 360} ${y + 270} l120 -110 l70 60 l60 -40 l130 90 Z" fill="#56709a"/><path d="M${x + 470} ${y + 270} l110 -80 l120 80 Z" fill="#6f87ad"/>${circle(x + 640, y + 120, 20, '#eadcc0')}
${r(x + 40, y + 118, 250, 18, 9, c.cream)}${r(x + 40, y + 146, 190, 18, 9, c.cream)}${bars(x + 40, y + 182, 230, 2, { fill: '#8597ba' })}${r(x + 40, y + 218, 120, 30, 15, c.gold)}
${[0, 1, 2].map((i) => `${r(x + 24 + i * 238, y + 290, 222, 100, 12, c.cream, `stroke="#e1d7c4"`)}${circle(x + 54 + i * 238, y + 320, 14, [c.navy, c.gold, c.steel][i])}${bars(x + 78 + i * 238, y + 314, 150, 1, { last: 1 })}${bars(x + 40 + i * 238, y + 346, 186, 2)}`).join('')}`,

  'wordpress-tips-and-tricks': (x, y, w, h) => {
    const menu = Array.from(
      { length: 8 },
      (_, i) =>
        `${r(x + 18, y + 70 + i * 38, 16, 16, 4, i === 1 ? c.gold : '#5d7097')}${r(x + 44, y + 74 + i * 38, 90 - (i % 3) * 14, 8, 4, i === 1 ? c.cream : '#7d8fb1')}`,
    ).join('');
    const gaugeArc = (rad, from, to, color, sw) => {
      const a0 = Math.PI * (1 - from);
      const a1 = Math.PI * (1 - to);
      const gx = x + 340;
      const gy = y + 196;
      return `<path d="M${gx + Math.cos(a0) * rad} ${gy - Math.sin(a0) * rad} A${rad} ${rad} 0 0 1 ${gx + Math.cos(a1) * rad} ${gy - Math.sin(a1) * rad}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"/>`;
    };
    return `${r(x, y, 168, h, 0, '#24324f')}${r(x + 18, y + 22, 26, 26, 13, c.cream)}${r(x + 52, y + 30, 80, 10, 5, c.cream)}${menu}
${t(x + 196, y + 46, 20, 'Dashboard', { weight: 800 })}
${r(x + 196, y + 66, 290, 170, 14, c.cream, `stroke="#e1d7c4"`)}${t(x + 216, y + 94, 13, 'Site speed', { weight: 800 })}
${gaugeArc(70, 0, 1, '#e2d8c4', 16)}${gaugeArc(70, 0, 0.78, c.navy, 16)}<line x1="${x + 340}" y1="${y + 196}" x2="${x + 340 + Math.cos(Math.PI * 0.22) * 54}" y2="${y + 196 - Math.sin(Math.PI * 0.22) * 54}" stroke="${c.gold}" stroke-width="6" stroke-linecap="round"/>${circle(x + 340, y + 196, 8, c.gold)}
${r(x + 504, y + 66, w - 524, 170, 14, c.cream, `stroke="#e1d7c4"`)}${t(x + 524, y + 94, 13, 'Updates', { weight: 800 })}
${[0, 1, 2].map((i) => `${circle(x + 534, y + 124 + i * 36, 11, c.navy)}${tick(x + 534, y + 125 + i * 36, 0.75, c.cream, 2.5)}${r(x + 556, y + 120 + i * 36, 120 - i * 20, 8, 4, '#cfc6b4')}`).join('')}
${r(x + 196, y + 254, w - 216, 130, 14, c.cream, `stroke="#e1d7c4"`)}${t(x + 216, y + 282, 13, 'Backups', { weight: 800 })}
${[0, 1, 2, 3, 4, 5, 6].map((i) => `${r(x + 216 + i * 70, y + 300, 54, 64, 8, i === 6 ? c.gold : '#ece4d4')}${i === 6 ? tick(x + 243 + i * 70, y + 332, 1.1, c.night, 3) : tick(x + 243 + i * 70, y + 332, 0.9, c.steel, 2.5)}`).join('')}`;
  },
};

function shieldGlyph(cx, cy) {
  return `<path d="M${cx} ${cy - 16} l14 5 v9 q0 12 -14 18 q-14 -6 -14 -18 v-9 Z" fill="${c.cream}"/>`;
}
function lockGlyph(cx, cy) {
  return `${r(cx - 8, cy - 4, 16, 13, 3, c.slate)}<path d="M${cx - 5} ${cy - 4} v-4 a5 5 0 0 1 10 0 v4" fill="none" stroke="${c.slate}" stroke-width="2.5"/>`;
}

// ---------- compositions ----------
const covers = {
  'elementor-pro': {
    seed: 0.4,
    alt: 'Paper-craft illustration of a laptop running a WordPress page builder with a widget panel, a Pro badge and a staging button, beside a gold licence key and a security shield',
    back: () => `${plant(170, 600, 1.05)}${shield(1290, 470, 0.95)}`,
    front: () => `${key(1060, 712, 0.95, -12)}${notepad(70, 640, 230, 150, 3)}${pen(330, 760)}`,
  },
  'free-shopify-themes': {
    seed: 1.2,
    alt: 'Paper-craft illustration of a laptop showing an online theme store with free and paid storefront themes, beside a paper shopping bag and a price tag',
    back: () => `${plant(160, 600, 1)}${bag(1300, 600)}`,
    front: () => `${tagCard(1140, 720, 'Free', 12)}${magnifier(150, 700, 54, 30)}`,
  },
  'free-wordpress-themes-and-plugins': {
    seed: 2.3,
    alt: 'Paper-craft illustration of a laptop showing a WordPress plugin and theme directory with star ratings and recent updates, beside a security shield and a magnifying glass',
    back: () => `${vase(170, 600)}${shield(1290, 470, 0.95)}`,
    front: () => `${magnifier(1120, 700, 62, 35)}${books(200, 760)}`,
  },
  'top-1-divi-5-new-features-for-wordpress-designer-2025': {
    seed: 3.1,
    alt: 'Paper-craft illustration of a laptop running a visual WordPress builder with modules and a presets panel of colour swatches and toggles, beside a fan of colour swatches',
    back: () => `${plant(170, 600, 1)}${swatches(1290, 600)}`,
    front: () => `${notepad(1080, 650, 240, 140, 3)}${pen(150, 760, 200, -18)}`,
  },
  'wordpress-google-drive': {
    seed: 4.2,
    alt: 'Paper-craft illustration of a laptop showing shared client folders and a share-link window set to expire in seven days, beside a paper cloud, a padlock and a clock',
    back: () => `${cloud(1300, 330, 1)}${plant(170, 600, 1)}${clock(1290, 520, 60)}`,
    front: () => `${padlock(1110, 760, 0.9)}${notepad(70, 650, 220, 140, 3)}`,
  },
  'ultimate-guide-build-domain-authority-fast': {
    seed: 5.4,
    alt: 'Paper-craft illustration of a laptop showing search results with the top result highlighted beside a map of links pointing to a website, with a gold chain link, books and a magnifying glass',
    back: () => `${books(180, 600)}${vase(1290, 600)}`,
    front: () => `${chainLink(1110, 724, -18)}${magnifier(200, 710, 56, 25)}`,
  },
  'wordpress-marketing-strategy': {
    seed: 0.9,
    alt: 'Paper-craft illustration of a laptop showing a marketing funnel from attract to convert to follow up, with an enquiry form and a follow-up email schedule, beside a megaphone and an envelope',
    back: () => `${plant(160, 600, 1)}${megaphone(1290, 470, 0.95)}`,
    front: () => `${envelope(1100, 730, 8)}${mug(190, 760)}`,
  },
  'wordpress-conversion-rate-optimisation': {
    seed: 2.0,
    alt: 'Paper-craft illustration of a laptop comparing two versions of a landing page in an A/B test, with clicks gathering on the winning call-to-action button, beside a target and a checklist',
    back: () => `${vase(170, 600)}${target(1290, 470, 82)}`,
    front: () => `${notepad(1060, 650, 250, 140, 3)}${pen(130, 762, 200, -22)}`,
  },
  'wordpress-success-stories': {
    seed: 3.6,
    alt: 'Paper-craft illustration of a laptop showing a polished business website homepage, beside a gold trophy, a potted plant and a coffee mug',
    back: () => `${plant(170, 600, 1.05)}${trophy(1290, 600)}`,
    front: () => `${mug(1120, 760)}${notepad(80, 650, 220, 140, 3)}`,
  },
  'wordpress-tips-and-tricks': {
    seed: 4.8,
    alt: 'Paper-craft illustration of a laptop showing a WordPress dashboard with a site speed gauge, completed updates and daily backups, beside gears, a wrench and a coffee mug',
    back: () => `${gear(1250, 440, 52)}${gear(1350, 520, 34, 'url(#goldG)')}${plant(170, 600, 1)}`,
    front: () => `${wrench(1080, 730, -20)}${mug(200, 760)}`,
  },
};

// ---------- December 13 additions ----------
const box = (x, y, w = 170, h = 120, label = '') =>
  shadow(`<path d="M${x} ${y - h} L${x + w} ${y - h} L${x + w} ${y} L${x} ${y} Z" fill="#d8c3a0" ${edge}/>
<path d="M${x + w} ${y - h} L${x + w + 34} ${y - h - 24} L${x + w + 34} ${y - 24} L${x + w} ${y} Z" fill="#b99f78"/>
<path d="M${x} ${y - h} L${x + 34} ${y - h - 24} L${x + w + 34} ${y - h - 24} L${x + w} ${y - h} Z" fill="#e6d4b4"/>
${r(x + w / 2 - 16, y - h, 32, h, 0, '#c9ad80')}<path d="M${x + w / 2 - 16} ${y - h} L${x + w / 2 + 18} ${y - h - 24} L${x + w / 2 + 50} ${y - h - 24} L${x + w / 2 + 16} ${y - h} Z" fill="#d3b98e"/>
${label ? `${r(x + 16, y - h + 26, 56, 34, 4, c.cream)}${r(x + 24, y - h + 36, 40, 5, 2, c.dusk)}${r(x + 24, y - h + 46, 28, 5, 2, c.dusk)}` : ''}`);

const calendar = (x, y) =>
  shadow(`${r(x, y, 190, 170, 14, 'url(#creamG)', edge)}${r(x, y, 190, 44, 14, c.navy)}${r(x, y + 30, 190, 14, 0, c.navy)}
${r(x + 40, y - 14, 12, 32, 6, c.gold)}${r(x + 138, y - 14, 12, 32, 6, c.gold)}
${Array.from({ length: 12 }, (_, i) => {
  const cx = x + 22 + (i % 4) * 42;
  const cy = y + 62 + Math.floor(i / 4) * 34;
  return i === 6
    ? `${circle(cx + 12, cy + 10, 15, c.gold)}${tick(cx + 12, cy + 11, 0.8, c.night, 2.5)}`
    : r(cx, cy, 26, 20, 4, i % 5 === 0 ? c.haze : '#e2d8c4');
}).join('')}`);

const wateringCan = (x, y) =>
  shadow(`<path d="M${x + 40} ${y - 50} L${x + 150} ${y - 150} L${x + 162} ${y - 136} L${x + 60} ${y - 22} Z" fill="#33476d"/>
<ellipse cx="${x + 160}" cy="${y - 148}" rx="26" ry="14" transform="rotate(-42 ${x + 160} ${y - 148})" fill="url(#goldG)"/>
<path d="M${x - 70} ${y - 96} Q${x - 70} ${y - 120} ${x - 40} ${y - 120} L${x + 40} ${y - 120} Q${x + 70} ${y - 120} ${x + 70} ${y - 96} L${x + 70} ${y - 10} Q${x + 70} ${y} ${x + 58} ${y} L${x - 58} ${y} Q${x - 70} ${y} ${x - 70} ${y - 10} Z" fill="url(#navyG)" ${edge}/>
<path d="M${x - 70} ${y - 100} q-56 0 -56 46 q0 40 56 40" fill="none" stroke="#33476d" stroke-width="14"/>
<path d="M${x - 40} ${y - 120} q40 -64 80 0" fill="none" stroke="${c.gold}" stroke-width="12"/>${r(x - 56, y - 74, 112, 12, 6, c.gold)}`);

screens['wordpress-to-wix-migration'] = (x, y, w, h) => {
  const col = (cx, title, fill, items, done) =>
    `${r(cx, y + 70, 250, 300, 14, c.cream, 'stroke="#e1d7c4"')}${r(cx, y + 70, 250, 50, 14, fill)}${r(cx, y + 106, 250, 14, 0, fill)}${t(cx + 125, y + 102, 16, title, { fill: c.cream, weight: 800, anchor: 'middle' })}
${items.map((it, i) => `${r(cx + 18, y + 140 + i * 54, 214, 42, 10, '#ece4d4')}${t(cx + 34, y + 167 + i * 54, 13, it, { weight: 700 })}${done ? `${circle(cx + 210, y + 161 + i * 54, 11, c.navy)}${tick(cx + 210, y + 162 + i * 54, 0.7, c.cream, 2.5)}` : ''}`).join('')}`;
  const items = ['Pages', 'Blog posts', 'Images', 'Redirects'];
  return `${chrome(x, y, w, 'Migration plan')}
${col(x + 40, 'WordPress', c.steel, items, false)}${col(x + w - 290, 'Wix', c.navy, items, true)}
${[0, 1, 2, 3].map((i) => `<path d="M${x + 306} ${y + 161 + i * 54} L${x + w - 312} ${y + 161 + i * 54}" stroke="${c.gold}" stroke-width="4" stroke-dasharray="3 8" stroke-linecap="round"/><path d="M${x + w - 318} ${y + 153 + i * 54} l12 8 l-12 8 Z" fill="${c.gold}"/>`).join('')}`;
};

screens['wix-website-maintenance-checklist'] = (x, y, w, h) => {
  const groups = [
    ['Forms &amp; bookings', 3, 3],
    ['Content', 3, 2],
    ['Links &amp; SEO', 3, 1],
  ];
  return `${chrome(x, y, w, 'Monthly checklist')}
${t(x + 30, y + 78, 22, 'Website care', { weight: 800 })}${r(x + 30, y + 88, 120, 6, 3, c.gold)}
${r(x + w - 210, y + 56, 180, 34, 17, c.navy)}${t(x + w - 120, y + 78, 12, 'This month', { fill: c.cream, weight: 700, anchor: 'middle' })}
${groups
  .map(([title, n, done], gi) => {
    const gx = x + 30 + gi * 230;
    return `${r(gx, y + 112, 214, 260, 14, c.cream, 'stroke="#e1d7c4"')}${t(gx + 18, y + 142, 14, title, { weight: 800 })}
${Array.from({ length: n }, (_, i) => `${r(gx + 18, y + 162 + i * 64, 178, 50, 10, '#ece4d4')}${i < done ? `${circle(gx + 40, y + 187 + i * 64, 12, c.navy)}${tick(gx + 40, y + 188 + i * 64, 0.75, c.cream, 2.5)}` : circle(gx + 40, y + 187 + i * 64, 11, 'none', `stroke="${c.steel}" stroke-width="2.5"`)}${r(gx + 62, y + 178 + i * 64, 110 - i * 14, 8, 4, '#cfc6b4')}${r(gx + 62, y + 192 + i * 64, 70, 6, 3, '#ddd3c0')}`).join('')}`;
  })
  .join('')}`;
};

screens['migrate-online-store-to-woocommerce'] = (x, y, w, h) => {
  const cards = [
    ['Products', 0.9, c.navy],
    ['Customers', 0.7, c.steel],
    ['Orders', 0.5, c.gold],
  ];
  return `${chrome(x, y, w, 'Store migration')}
${cards
  .map(([label, p, f], i) => {
    const cy = y + 70 + i * 100;
    return `${r(x + 30, cy, 330, 84, 14, c.cream, 'stroke="#e1d7c4"')}${r(x + 48, cy + 18, 48, 48, 10, f)}${t(x + 112, cy + 38, 15, label, { weight: 800 })}${r(x + 112, cy + 52, 220, 10, 5, '#e2d8c4')}${r(x + 112, cy + 52, 220 * p, 10, 5, f)}
<path d="M${x + 372} ${cy + 42} C${x + 420} ${cy + 42} ${x + 410} ${y + 220} ${x + 452} ${y + 220}" fill="none" stroke="${c.gold}" stroke-width="4" stroke-dasharray="3 8" stroke-linecap="round"/>`;
  })
  .join('')}
${r(x + 460, y + 92, w - 490, 280, 16, c.cream, 'stroke="#e1d7c4"')}${r(x + 460, y + 92, w - 490, 54, 16, '#3b4f77')}${r(x + 460, y + 130, w - 490, 16, 0, '#3b4f77')}${t(x + 480, y + 126, 15, 'New store', { fill: c.cream, weight: 800 })}
${[0, 1, 2, 3].map((i) => `${r(x + 480 + (i % 2) * 118, y + 164 + Math.floor(i / 2) * 100, 104, 86, 10, ['#c9d3e3', '#e3d6bd', '#dccfb4', '#b7c4da'][i])}${r(x + 492 + (i % 2) * 118, y + 230 + Math.floor(i / 2) * 100, 56, 7, 3, c.cream)}`).join('')}`;
};

covers['wordpress-to-wix-migration'] = {
  seed: 1.7,
  alt: 'Paper-craft illustration of a laptop showing a WordPress to Wix migration plan with pages, posts and redirects checked off, beside a moving box and a checklist',
  back: () => `${plant(170, 600, 1)}${box(1200, 600, 180, 130, 'label')}`,
  front: () => `${notepad(1060, 650, 240, 140, 3)}${pen(150, 760, 200, -20)}`,
};
covers['wix-website-maintenance-checklist'] = {
  seed: 2.8,
  alt: 'Paper-craft illustration of a laptop showing a Wix website maintenance checklist with forms, bookings and SEO checks ticked, beside a calendar and a watering can',
  back: () => `${plant(170, 600, 1)}${calendar(1180, 400)}`,
  front: () => `${wateringCan(1150, 770)}${mug(210, 760)}`,
};
covers['migrate-online-store-to-woocommerce'] = {
  seed: 4.0,
  alt: 'Paper-craft illustration of a laptop showing products, customers and orders moving into a WooCommerce store, beside shipping boxes and a price tag',
  back: () => `${box(1190, 600, 170, 120, 'label')}${box(1210, 480, 130, 100)}${vase(170, 600)}`,
  front: () => `${tagCard(1130, 720, 'Sale', 10)}${box(90, 780, 150, 100)}`,
};

// ---------- December 17 additions ----------
screens['how-much-does-a-woocommerce-store-cost'] = (x, y, w, h) => {
  const rows = [
    ['WooCommerce plugin', 0, 'Free'],
    ['Hosting and domain', 0.34, ''],
    ['Theme and extensions', 0.5, ''],
    ['Payment fees', 0.26, ''],
    ['Design and build', 0.78, ''],
  ];
  return `${chrome(x, y, w, 'Store budget')}
${t(x + 30, y + 78, 22, 'Year one costs', { weight: 800 })}${r(x + 30, y + 88, 150, 6, 3, c.gold)}
${r(x + w - 230, y + 56, 200, 34, 17, c.navy)}${t(x + w - 130, y + 78, 12, 'One-off and yearly', { fill: c.cream, weight: 700, anchor: 'middle' })}
${rows
  .map(([label, p, tag], i) => {
    const ry = y + 112 + i * 54;
    return `${r(x + 30, ry, w - 60, 44, 10, i % 2 ? '#ece4d4' : c.cream, 'stroke="#e1d7c4"')}${circle(x + 54, ry + 22, 9, i === 4 ? c.gold : c.steel)}${t(x + 74, ry + 27, 14, label, { weight: 700 })}
${tag ? `${r(x + w - 140, ry + 11, 90, 22, 11, '#8fa58a')}${t(x + w - 95, ry + 26, 12, tag, { fill: c.cream, weight: 800, anchor: 'middle' })}` : `${r(x + 330, ry + 17, w - 400, 10, 5, '#e2d8c4')}${r(x + 330, ry + 17, (w - 400) * p, 10, 5, i === 4 ? c.gold : c.navy)}`}`;
  })
  .join('')}`;
};

screens['add-woocommerce-to-existing-wordpress-site'] = (x, y, w, h) => {
  const steps = [
    'Back up the site',
    'Copy to staging',
    'Install WooCommerce',
    'Test a real order',
    'Go live',
  ];
  const pages = ['Home', 'Services', 'Blog', 'Contact'];
  return `${chrome(x, y, w, 'staging.yoursite')}
${t(x + 30, y + 78, 22, 'Add a shop safely', { weight: 800 })}${r(x + 30, y + 88, 170, 6, 3, c.gold)}
${steps
  .map((label, i) => {
    const sy = y + 112 + i * 54;
    const done = i < 4;
    return `${r(x + 30, sy, 360, 44, 10, c.cream, 'stroke="#e1d7c4"')}${done ? `${circle(x + 56, sy + 22, 12, c.navy)}${tick(x + 56, sy + 23, 0.75, c.cream, 2.5)}` : circle(x + 56, sy + 22, 11, 'none', `stroke="${c.steel}" stroke-width="2.5"`)}${t(x + 80, sy + 27, 14, label, { weight: 700 })}`;
  })
  .join('')}
${r(x + 420, y + 112, w - 450, 262, 16, c.cream, 'stroke="#e1d7c4"')}${r(x + 420, y + 112, w - 450, 48, 16, '#3b4f77')}${r(x + 420, y + 144, w - 450, 16, 0, '#3b4f77')}${t(x + 440, y + 142, 14, 'Your website', { fill: c.cream, weight: 800 })}
${pages.map((label, i) => `${r(x + 440, y + 176 + i * 34, w - 490, 26, 8, '#ece4d4')}${t(x + 456, y + 194 + i * 34, 12, label, { weight: 700 })}`).join('')}
${r(x + 440, y + 312, w - 490, 44, 10, c.gold)}${t(x + 456, y + 339, 14, 'Shop', { fill: c.night, weight: 800 })}${r(x + w - 120, y + 323, 60, 22, 11, c.night)}${t(x + w - 90, y + 338, 11, 'New', { fill: c.cream, weight: 800, anchor: 'middle' })}`;
};

covers['how-much-does-a-woocommerce-store-cost'] = {
  seed: 3.3,
  alt: 'Paper-craft illustration of a laptop showing a WooCommerce store budget with the free plugin, hosting, extensions, payment fees and build costs, beside a price tag and shipping boxes',
  back: () => `${plant(170, 600, 1)}${box(1190, 600, 170, 120, 'label')}`,
  front: () =>
    `${tagCard(1120, 720, 'Budget', 10, 170)}${notepad(70, 640, 230, 150, 3)}${pen(330, 760)}`,
};
covers['add-woocommerce-to-existing-wordpress-site'] = {
  seed: 5.1,
  alt: 'Paper-craft illustration of a laptop showing a staging checklist for adding a shop to an existing WordPress website, with a new Shop page beside Home, Services, Blog and Contact, next to a shopping bag and a security shield',
  back: () => `${vase(170, 600)}${shield(1290, 470, 0.95)}`,
  front: () => `${bag(1160, 760)}${mug(210, 760)}`,
};

// ---------- December 18 additions ----------
screens['how-to-choose-a-website-developer-for-your-small-business'] = (x, y, w, h) => {
  const rows = ['Live work', 'Written quote', 'Accounts in your name', 'Support after launch'];
  const colX = [x + w - 250, x + w - 130];
  return `${chrome(x, y, w, 'Developer comparison')}
${t(x + 30, y + 78, 22, 'Choose a developer', { weight: 800 })}${r(x + 30, y + 88, 190, 6, 3, c.gold)}
${['Developer A', 'Developer B'].map((label, i) => `${r(colX[i] - 50, y + 104, 100, 30, 15, i ? c.gold : c.navy)}${t(colX[i], y + 124, 12, label, { fill: i ? c.night : c.cream, weight: 800, anchor: 'middle' })}`).join('')}
${rows
  .map((label, i) => {
    const ry = y + 148 + i * 56;
    const a = i !== 2;
    return `${r(x + 30, ry, w - 60, 46, 10, i % 2 ? '#ece4d4' : c.cream, 'stroke="#e1d7c4"')}${t(x + 52, ry + 29, 14, label, { weight: 700 })}
${a ? `${circle(colX[0], ry + 23, 12, c.navy)}${tick(colX[0], ry + 24, 0.75, c.cream, 2.5)}` : circle(colX[0], ry + 23, 11, 'none', `stroke="${c.steel}" stroke-width="2.5"`)}${circle(colX[1], ry + 23, 12, c.navy)}${tick(colX[1], ry + 24, 0.75, c.cream, 2.5)}`;
  })
  .join('')}`;
};
covers['how-to-choose-a-website-developer-for-your-small-business'] = {
  seed: 6.2,
  alt: 'Paper-craft illustration of a laptop comparing two website developers against a checklist of live work, written quote, account ownership and support, beside a magnifying glass and a notepad',
  back: () => `${plant(170, 600, 1)}${shield(1290, 470, 0.95)}`,
  front: () => `${magnifier(1120, 700, 62, 35)}${notepad(70, 640, 230, 150, 3)}${pen(330, 760)}`,
};

screens['how-much-does-a-website-redesign-cost'] = (x, y, w, h) => {
  const rows = [
    ['Up to 5 pages', 0.42, 'From £400'],
    ['Extra pages', 0.3, ''],
    ['Content rewriting', 0.36, ''],
    ['Redirects and SEO checks', 0.24, ''],
    ['New features', 0.6, ''],
  ];
  return `${chrome(x, y, w, 'Redesign quote')}
${t(x + 30, y + 78, 22, 'Redesign budget', { weight: 800 })}${r(x + 30, y + 88, 170, 6, 3, c.gold)}
${r(x + w - 230, y + 56, 200, 34, 17, c.navy)}${t(x + w - 130, y + 78, 12, 'Fixed in writing', { fill: c.cream, weight: 700, anchor: 'middle' })}
${rows
  .map(([label, p, tag], i) => {
    const ry = y + 112 + i * 54;
    return `${r(x + 30, ry, w - 60, 44, 10, i % 2 ? '#ece4d4' : c.cream, 'stroke="#e1d7c4"')}${circle(x + 54, ry + 22, 9, i === 0 ? c.gold : c.steel)}${t(x + 74, ry + 27, 14, label, { weight: 700 })}
${tag ? `${r(x + w - 150, ry + 11, 100, 22, 11, '#8fa58a')}${t(x + w - 100, ry + 26, 12, tag, { fill: c.cream, weight: 800, anchor: 'middle' })}` : `${r(x + 330, ry + 17, w - 400, 10, 5, '#e2d8c4')}${r(x + 330, ry + 17, (w - 400) * p, 10, 5, i === 4 ? c.gold : c.navy)}`}`;
  })
  .join('')}`;
};
covers['how-much-does-a-website-redesign-cost'] = {
  seed: 7.4,
  alt: 'Paper-craft illustration of a laptop showing a website redesign budget with the base price for 5 pages, extra pages, content rewriting, redirects and new features, beside a price tag, a wrench and a notepad',
  back: () => `${plant(170, 600, 1)}${wrench(1250, 560)}`,
  front: () =>
    `${tagCard(1120, 720, 'Budget', 10, 170)}${notepad(70, 640, 230, 150, 3)}${pen(330, 760)}`,
};

screens['how-much-does-an-ecommerce-website-cost'] = (x, y, w, h) => {
  const rows = [
    ['Store build', 0.42, 'From £250'],
    ['Extra products', 0.34, ''],
    ['Platform plan', 0.28, ''],
    ['Payment fees', 0.22, ''],
    ['Paid apps', 0.5, ''],
  ];
  return `${chrome(x, y, w, 'Store quote')}
${t(x + 30, y + 78, 22, 'Store budget', { weight: 800 })}${r(x + 30, y + 88, 150, 6, 3, c.gold)}
${r(x + w - 230, y + 56, 200, 34, 17, c.navy)}${t(x + w - 130, y + 78, 12, 'Fixed in writing', { fill: c.cream, weight: 700, anchor: 'middle' })}
${rows
  .map(([label, p, tag], i) => {
    const ry = y + 112 + i * 54;
    return `${r(x + 30, ry, w - 60, 44, 10, i % 2 ? '#ece4d4' : c.cream, 'stroke="#e1d7c4"')}${circle(x + 54, ry + 22, 9, i === 0 ? c.gold : c.steel)}${t(x + 74, ry + 27, 14, label, { weight: 700 })}
${tag ? `${r(x + w - 150, ry + 11, 100, 22, 11, '#8fa58a')}${t(x + w - 100, ry + 26, 12, tag, { fill: c.cream, weight: 800, anchor: 'middle' })}` : `${r(x + 330, ry + 17, w - 400, 10, 5, '#e2d8c4')}${r(x + 330, ry + 17, (w - 400) * p, 10, 5, i === 4 ? c.gold : c.navy)}`}`;
  })
  .join('')}`;
};
covers['how-much-does-an-ecommerce-website-cost'] = {
  seed: 8.1,
  alt: 'Paper-craft illustration of a laptop showing an online store budget with the store build, extra products, platform plan, payment fees and apps, beside a price tag, a shipping box and a notepad',
  back: () => `${plant(170, 600, 1)}${box(1190, 600, 170, 120, 'label')}`,
  front: () =>
    `${tagCard(1120, 720, 'Budget', 10, 170)}${notepad(70, 640, 230, 150, 3)}${pen(330, 760)}`,
};

screens['landing-page-seo'] = (x, y, w, h) => {
  const rows = [
    ['One main topic', true],
    ['Title tag and URL', true],
    ['Useful content', true],
    ['Fast on mobile', false],
    ['Indexing checked', false],
  ];
  return `${chrome(x, y, w, 'Landing page SEO')}
${t(x + 30, y + 78, 22, 'SEO checklist', { weight: 800 })}${r(x + 30, y + 88, 160, 6, 3, c.gold)}
${r(x + w - 230, y + 56, 200, 34, 17, c.navy)}${t(x + w - 130, y + 78, 12, 'Search or ad-only?', { fill: c.cream, weight: 700, anchor: 'middle' })}
${rows
  .map(([label, done], i) => {
    const ry = y + 112 + i * 54;
    return `${r(x + 30, ry, w - 60, 44, 10, i % 2 ? '#ece4d4' : c.cream, 'stroke="#e1d7c4"')}${circle(x + 54, ry + 22, 9, done ? '#8fa58a' : c.steel)}${t(x + 74, ry + 27, 14, label, { weight: 700 })}
${done ? `${r(x + w - 150, ry + 11, 100, 22, 11, '#8fa58a')}${t(x + w - 100, ry + 26, 12, 'Done', { fill: c.cream, weight: 800, anchor: 'middle' })}` : `${r(x + 330, ry + 17, w - 400, 10, 5, '#e2d8c4')}${r(x + 330, ry + 17, (w - 400) * 0.45, 10, 5, c.gold)}`}`;
  })
  .join('')}`;
};
covers['landing-page-seo'] = {
  seed: 9.2,
  alt: 'Paper-craft illustration of a laptop showing a landing page SEO checklist with one topic, title tag, useful content, mobile speed and indexing, beside a magnifying glass and a notepad',
  back: () => `${plant(170, 600, 1)}${shield(1290, 470, 0.95)}`,
  front: () => `${magnifier(1120, 700, 62, 35)}${notepad(70, 640, 230, 150, 3)}${pen(330, 760)}`,
};

screens['how-much-does-website-maintenance-cost'] = (x, y, w, h) => {
  const rows = [
    ['Care plan', 0.42, 'From £60/mo'],
    ['Updates', 0.46, ''],
    ['Backups', 0.32, ''],
    ['Security checks', 0.26, ''],
    ['Content edits', 0.5, ''],
  ];
  return `${chrome(x, y, w, 'Monthly care')}
${t(x + 30, y + 78, 22, 'Maintenance budget', { weight: 800 })}${r(x + 30, y + 88, 200, 6, 3, c.gold)}
${r(x + w - 230, y + 56, 200, 34, 17, c.navy)}${t(x + w - 130, y + 78, 12, 'Agreed in writing', { fill: c.cream, weight: 700, anchor: 'middle' })}
${rows
  .map(([label, p, tag], i) => {
    const ry = y + 112 + i * 54;
    return `${r(x + 30, ry, w - 60, 44, 10, i % 2 ? '#ece4d4' : c.cream, 'stroke="#e1d7c4"')}${circle(x + 54, ry + 22, 9, i === 0 ? c.gold : c.steel)}${t(x + 74, ry + 27, 14, label, { weight: 700 })}
${tag ? `${r(x + w - 170, ry + 11, 120, 22, 11, '#8fa58a')}${t(x + w - 110, ry + 26, 12, tag, { fill: c.cream, weight: 800, anchor: 'middle' })}` : `${r(x + 330, ry + 17, w - 400, 10, 5, '#e2d8c4')}${r(x + 330, ry + 17, (w - 400) * p, 10, 5, i === 4 ? c.gold : c.navy)}`}`;
  })
  .join('')}`;
};
covers['how-much-does-website-maintenance-cost'] = {
  seed: 10.3,
  alt: 'Paper-craft illustration of a laptop showing a monthly website maintenance budget with updates, backups, security checks and content edits, beside a calendar, a wrench and a shield',
  back: () => `${shield(200, 470, 0.95)}${calendar(1180, 400)}`,
  front: () => `${wrench(1130, 720, 35)}${notepad(70, 660, 230, 150, 3)}${pen(330, 780)}`,
};

const checkRows = (x, y, w, rows) =>
  rows
    .map(([label, done], i) => {
      const ry = y + 112 + i * 54;
      return `${r(x + 30, ry, w - 60, 44, 10, i % 2 ? '#ece4d4' : c.cream, 'stroke="#e1d7c4"')}${circle(x + 54, ry + 22, 9, done ? '#8fa58a' : c.steel)}${t(x + 74, ry + 27, 14, label, { weight: 700 })}
${done ? `${r(x + w - 150, ry + 11, 100, 22, 11, '#8fa58a')}${t(x + w - 100, ry + 26, 12, 'Yes', { fill: c.cream, weight: 800, anchor: 'middle' })}` : `${r(x + w - 150, ry + 11, 100, 22, 11, '#e2d8c4')}${t(x + w - 100, ry + 26, 12, 'Ask', { fill: c.navy, weight: 800, anchor: 'middle' })}`}`;
    })
    .join('');
screens['how-to-choose-a-white-label-web-development-partner'] = (x, y, w, h) =>
  `${chrome(x, y, w, 'Partner scorecard')}
${t(x + 30, y + 78, 22, 'White label partner', { weight: 800 })}${r(x + 30, y + 88, 210, 6, 3, c.gold)}
${r(x + w - 230, y + 56, 200, 34, 17, c.navy)}${t(x + w - 130, y + 78, 12, 'Your brand only', { fill: c.cream, weight: 700, anchor: 'middle' })}
${checkRows(x, y, w, [
  ['NDA signed', true],
  ['Staging you control', true],
  ['No client contact', true],
  ['Handover notes', true],
  ['Deadline fits', false],
])}`;
covers['how-to-choose-a-white-label-web-development-partner'] = {
  seed: 11.4,
  alt: 'Paper-craft illustration of a laptop showing a white label partner scorecard with NDA signed, staging you control, no client contact and handover notes, beside a padlock, an envelope and a notepad',
  back: () => `${plant(170, 600, 1)}${envelope(1200, 470, 8)}`,
  front: () => `${padlock(1110, 760, 0.9)}${notepad(70, 650, 220, 140, 3)}${pen(320, 770)}`,
};
screens['nda-for-white-label-web-development'] = (x, y, w, h) =>
  `${chrome(x, y, w, 'Agency NDA')}
${t(x + 30, y + 78, 22, 'NDA checklist', { weight: 800 })}${r(x + 30, y + 88, 160, 6, 3, c.gold)}
${r(x + w - 230, y + 56, 200, 34, 17, c.navy)}${t(x + w - 130, y + 78, 12, 'Sign before files', { fill: c.cream, weight: 700, anchor: 'middle' })}
${checkRows(x, y, w, [
  ['Confidential information', true],
  ['No portfolio use', true],
  ['No client contact', true],
  ['Deleted after project', true],
  ['Governing law', false],
])}`;
covers['nda-for-white-label-web-development'] = {
  seed: 12.6,
  alt: 'Paper-craft illustration of a laptop showing an NDA checklist for white label web development with confidential information, no portfolio use, no client contact and deletion after the project, beside a padlock, a pen and a notepad',
  back: () => `${shield(200, 470, 0.95, 'lock')}${key(1230, 520, 0.95, -12)}`,
  front: () => `${padlock(1110, 760, 0.9)}${notepad(70, 650, 220, 140, 3)}${pen(320, 770)}`,
};

screens['how-to-find-out-what-cms-a-website-uses'] = (x, y, w, h) =>
  `${chrome(x, y, w, 'CMS detector')}
${t(x + 30, y + 78, 22, 'Built with WordPress', { weight: 800 })}${r(x + 30, y + 88, 230, 6, 3, c.gold)}
${r(x + w - 230, y + 56, 200, 34, 17, c.navy)}${t(x + w - 130, y + 78, 12, '5 technologies', { fill: c.cream, weight: 700, anchor: 'middle' })}
${[
  ['WordPress', 'CMS'],
  ['WooCommerce', 'Store'],
  ['Elementor', 'Builder'],
  ['Cloudflare', 'CDN'],
  ['Google Analytics', 'Analytics'],
]
  .map(([label, kind], i) => {
    const ry = y + 112 + i * 54;
    return `${r(x + 30, ry, w - 60, 44, 10, i % 2 ? '#ece4d4' : c.cream, 'stroke="#e1d7c4"')}${circle(x + 54, ry + 22, 9, '#8fa58a')}${t(x + 74, ry + 27, 14, label, { weight: 700 })}${r(x + w - 150, ry + 11, 100, 22, 11, '#8fa58a')}${t(x + w - 100, ry + 26, 12, kind, { fill: c.cream, weight: 800, anchor: 'middle' })}`;
  })
  .join('')}`;
covers['how-to-find-out-what-cms-a-website-uses'] = {
  seed: 13.2,
  alt: 'Paper-craft illustration of a laptop showing a CMS detection report that lists WordPress, WooCommerce, Elementor and Cloudflare as detected, beside a magnifying glass, a notepad and a pen',
  back: () => `${plant(170, 600, 1)}${mug(1230, 560)}`,
  front: () => `${magnifier(1120, 720, 62, 35)}${notepad(70, 650, 220, 140, 3)}${pen(320, 770)}`,
};

// ---------- December 24: platform hub guides ----------
const budgetScreen = (label, heading, under, badge, rows) => (x, y, w) =>
  `${chrome(x, y, w, label)}
${t(x + 30, y + 78, 22, heading, { weight: 800 })}${r(x + 30, y + 88, under, 6, 3, c.gold)}
${r(x + w - 230, y + 56, 200, 34, 17, c.navy)}${t(x + w - 130, y + 78, 12, badge, { fill: c.cream, weight: 700, anchor: 'middle' })}
${rows
  .map(([row, p, tag], i) => {
    const ry = y + 112 + i * 54;
    return `${r(x + 30, ry, w - 60, 44, 10, i % 2 ? '#ece4d4' : c.cream, 'stroke="#e1d7c4"')}${circle(x + 54, ry + 22, 9, i === 0 ? c.gold : c.steel)}${t(x + 74, ry + 27, 14, row, { weight: 700 })}
${tag ? `${r(x + w - 170, ry + 11, 120, 22, 11, '#8fa58a')}${t(x + w - 110, ry + 26, 12, tag, { fill: c.cream, weight: 800, anchor: 'middle' })}` : `${r(x + 330, ry + 17, w - 400, 10, 5, '#e2d8c4')}${r(x + 330, ry + 17, (w - 400) * p, 10, 5, i === 4 ? c.gold : c.navy)}`}`;
  })
  .join('')}`;
// Two or three platform columns ticked against a list of rows.
const versusScreen = (label, heading, under, names, rows) => (x, y, w) => {
  const step = names.length === 3 ? 110 : 130;
  const colX = names.map((_, i) => x + w - 70 - (names.length - 1 - i) * step);
  return `${chrome(x, y, w, label)}
${t(x + 30, y + 78, 22, heading, { weight: 800 })}${r(x + 30, y + 88, under, 6, 3, c.gold)}
${names.map((name, i) => `${r(colX[i] - 50, y + 104, 100, 30, 15, i % 2 ? c.gold : c.navy)}${t(colX[i], y + 124, 12, name, { fill: i % 2 ? c.night : c.cream, weight: 800, anchor: 'middle' })}`).join('')}
${rows
  .map(([row, marks], i) => {
    const ry = y + 148 + i * 56;
    return `${r(x + 30, ry, w - 60, 46, 10, i % 2 ? '#ece4d4' : c.cream, 'stroke="#e1d7c4"')}${t(x + 52, ry + 29, 14, row, { weight: 700 })}
${marks
  .map((on, j) =>
    on
      ? `${circle(colX[j], ry + 23, 12, c.navy)}${tick(colX[j], ry + 24, 0.75, c.cream, 2.5)}`
      : circle(colX[j], ry + 23, 11, 'none', `stroke="${c.steel}" stroke-width="2.5"`),
  )
  .join('')}`;
  })
  .join('')}`;
};

screens['is-shopify-worth-it'] = (x, y, w) =>
  `${chrome(x, y, w, 'Is Shopify worth it?')}
${t(x + 30, y + 78, 22, 'Shopify check', { weight: 800 })}${r(x + 30, y + 88, 160, 6, 3, c.gold)}
${r(x + w - 230, y + 56, 200, 34, 17, c.navy)}${t(x + w - 130, y + 78, 12, 'Legit and secure', { fill: c.cream, weight: 700, anchor: 'middle' })}
${checkRows(x, y, w, [
  ['Hosting managed', true],
  ['Secure checkout', true],
  ['Large app store', true],
  ['Monthly plan cost', false],
  ['App costs add up', false],
])}`;
covers['is-shopify-worth-it'] = {
  seed: 14.1,
  alt: 'Paper-craft illustration of a laptop weighing up Shopify with checks for managed hosting, secure checkout and app store against the monthly plan and app costs, beside a shopping bag and a price tag',
  back: () => `${plant(170, 600, 1)}${bag(1300, 600)}`,
  front: () => `${tagCard(1120, 720, 'Worth it?', 10, 170)}${shield(200, 690, 0.8)}`,
};

screens['how-much-does-a-shopify-website-cost'] = budgetScreen(
  'Shopify quote',
  'Shopify budget',
  170,
  'Fixed in writing',
  [
    ['Store build', 0.42, 'From £250'],
    ['Shopify plan', 0.3, ''],
    ['Theme', 0.2, ''],
    ['Payment fees', 0.26, ''],
    ['Paid apps', 0.5, ''],
  ],
);
covers['how-much-does-a-shopify-website-cost'] = {
  seed: 14.8,
  alt: 'Paper-craft illustration of a laptop showing a Shopify store budget with the build, Shopify plan, apps, theme and payment fees, beside a shopping bag, a price tag and a notepad',
  back: () => `${plant(170, 600, 1)}${bag(1300, 600)}`,
  front: () =>
    `${tagCard(1120, 720, 'Budget', 10, 170)}${notepad(70, 640, 230, 150, 3)}${pen(330, 760)}`,
};

screens['magento-vs-shopify'] = versusScreen(
  'Platform comparison',
  'Magento vs Shopify',
  220,
  ['Magento', 'Shopify'],
  [
    ['Hosting included', [false, true]],
    ['Full code control', [true, false]],
    ['Security handled', [false, true]],
    ['Launch in weeks', [false, true]],
  ],
);
covers['magento-vs-shopify'] = {
  seed: 15.3,
  alt: 'Paper-craft illustration of a laptop comparing Magento and Shopify side by side on hosting, cost, flexibility and upkeep, beside a shipping box and a magnifying glass',
  back: () => `${plant(170, 600, 1)}${box(1190, 600, 170, 120, 'label')}`,
  front: () => `${magnifier(1120, 710, 62, 35)}${notepad(70, 650, 220, 140, 3)}${pen(320, 770)}`,
};

screens['how-much-does-a-wix-website-cost'] = budgetScreen(
  'Wix quote',
  'Wix budget',
  130,
  'Fixed in writing',
  [
    ['Up to 5 pages', 0.42, 'From £400'],
    ['Free plan', 0.12, ''],
    ['Premium plan', 0.3, ''],
    ['Domain', 0.18, ''],
    ['Paid apps', 0.44, ''],
  ],
);
covers['how-much-does-a-wix-website-cost'] = {
  seed: 16.2,
  alt: 'Paper-craft illustration of a laptop showing a Wix website budget with the free plan, premium plan, domain, design and build, beside a calendar, a price tag and a pen',
  back: () => `${plant(170, 600, 1)}${calendar(1180, 400)}`,
  front: () =>
    `${tagCard(1120, 720, 'Budget', 10, 170)}${notepad(70, 650, 230, 150, 3)}${pen(330, 770)}`,
};

screens['wix-vs-squarespace'] = versusScreen(
  'Builder comparison',
  'Wix vs Squarespace',
  220,
  ['Wix', 'Squarespace'],
  [
    ['Many built-in apps', [true, false]],
    ['Polished defaults', [false, true]],
    ['Free plan', [true, false]],
    ['SEO basics covered', [true, true]],
  ],
);
covers['wix-vs-squarespace'] = {
  seed: 16.9,
  alt: 'Paper-craft illustration of a laptop comparing Wix and Squarespace side by side on design, apps, SEO, stores and price, beside a fan of colour swatches and a potted plant',
  back: () => `${plant(170, 600, 1)}${swatches(1290, 600)}`,
  front: () => `${notepad(1080, 650, 240, 140, 3)}${pen(150, 760, 200, -18)}`,
};

screens['is-wix-good-for-seo'] = (x, y, w) =>
  `${chrome(x, y, w, 'Wix SEO settings')}
${t(x + 30, y + 78, 22, 'Wix SEO checklist', { weight: 800 })}${r(x + 30, y + 88, 200, 6, 3, c.gold)}
${r(x + w - 230, y + 56, 200, 34, 17, c.navy)}${t(x + w - 130, y + 78, 12, 'Keyword in place', { fill: c.cream, weight: 700, anchor: 'middle' })}
${checkRows(x, y, w, [
  ['SEO title', true],
  ['URL slug', true],
  ['One H1 heading', true],
  ['Image alt text', false],
  ['301 redirects', false],
])}`;
covers['is-wix-good-for-seo'] = {
  seed: 17.5,
  alt: 'Paper-craft illustration of a laptop showing a Wix SEO checklist with page titles, URL slugs, headings, alt text and redirects, beside a magnifying glass and a notepad',
  back: () => `${plant(170, 600, 1)}${target(1290, 470, 82)}`,
  front: () => `${magnifier(1120, 700, 62, 35)}${notepad(70, 640, 230, 150, 3)}${pen(330, 760)}`,
};

screens['is-squarespace-good'] = (x, y, w) =>
  `${chrome(x, y, w, 'Squarespace review')}
${t(x + 30, y + 78, 22, 'Review scorecard', { weight: 800 })}${r(x + 30, y + 88, 190, 6, 3, c.gold)}
${r(x + w - 230, y + 56, 200, 34, 17, c.navy)}${t(x + w - 130, y + 78, 12, 'Honest verdict', { fill: c.cream, weight: 700, anchor: 'middle' })}
${[
  ['Design', 5],
  ['Ease of editing', 5],
  ['SEO basics', 4],
  ['Online store', 3],
  ['Apps', 2],
]
  .map(([row, n], i) => {
    const ry = y + 112 + i * 54;
    return `${r(x + 30, ry, w - 60, 44, 10, i % 2 ? '#ece4d4' : c.cream, 'stroke="#e1d7c4"')}${circle(x + 54, ry + 22, 9, i === 0 ? c.gold : c.steel)}${t(x + 74, ry + 27, 14, row, { weight: 700 })}${stars(x + w - 190, ry + 22, n, 8)}`;
  })
  .join('')}`;
covers['is-squarespace-good'] = {
  seed: 18.2,
  alt: 'Paper-craft illustration of a laptop showing a Squarespace review scorecard rating design, ease of editing, SEO, stores and apps, beside a gold trophy and a potted plant',
  back: () => `${plant(170, 600, 1.05)}${trophy(1290, 600)}`,
  front: () => `${mug(1120, 760)}${notepad(80, 650, 220, 140, 3)}`,
};

screens['what-is-squarespace'] = (x, y, w) =>
  `${chrome(x, y, w, 'New Squarespace site')}
${t(x + 30, y + 78, 22, 'Build from a template', { weight: 800 })}${r(x + 30, y + 88, 240, 6, 3, c.gold)}
${r(x + w - 230, y + 56, 200, 34, 17, c.navy)}${t(x + w - 130, y + 78, 12, '14-day free trial', { fill: c.cream, weight: 700, anchor: 'middle' })}
${checkRows(x, y, w, [
  ['Choose a template', true],
  ['Edit with Fluid Engine', true],
  ['Set Site Styles', true],
  ['Add store or bookings', false],
  ['Connect domain', false],
])}`;
covers['what-is-squarespace'] = {
  seed: 18.9,
  alt: 'Paper-craft illustration of a laptop showing a Squarespace site being built from a template with pages, a gallery, a store and a booking calendar, beside a fan of colour swatches and a mug',
  back: () => `${swatches(200, 600)}${plant(1290, 600, 1)}`,
  front: () => `${mug(1120, 760)}${notepad(70, 650, 220, 140, 3)}${pen(320, 770)}`,
};

screens['framer-vs-wix-vs-squarespace-portfolio'] = versusScreen(
  'Portfolio platforms',
  'Best for a portfolio',
  230,
  ['Framer', 'Wix', 'Squarespace'],
  [
    ['Motion and custom layouts', [true, false, false]],
    ['Bookings and selling', [false, true, true]],
    ['Image-led galleries', [true, true, true]],
    ['Hardest to break', [false, false, true]],
  ],
);
covers['framer-vs-wix-vs-squarespace-portfolio'] = {
  seed: 19.6,
  alt: 'Paper-craft illustration of a laptop comparing Framer, Wix and Squarespace for a creative portfolio on motion, galleries, editing and cost, beside a fan of colour swatches and a vase',
  back: () => `${vase(170, 600)}${swatches(1290, 600)}`,
  front: () => `${notepad(1080, 650, 240, 140, 3)}${pen(150, 760, 200, -18)}`,
};

// Example-gallery covers: four site tiles in a grid.
const galleryScreen = (label, heading, under, badge, tiles) => (x, y, w) =>
  `${chrome(x, y, w, label)}
${t(x + 30, y + 78, 22, heading, { weight: 800 })}${r(x + 30, y + 88, under, 6, 3, c.gold)}
${r(x + w - 230, y + 56, 200, 34, 17, c.navy)}${t(x + w - 130, y + 78, 12, badge, { fill: c.cream, weight: 700, anchor: 'middle' })}
${tiles
  .map((name, i) => {
    const tw = (w - 90) / 2;
    const tx = x + 30 + (i % 2) * (tw + 30);
    const ty = y + 112 + Math.floor(i / 2) * 134;
    return `${r(tx, ty, tw, 120, 12, i % 2 ? '#ece4d4' : c.cream, 'stroke="#e1d7c4"')}${r(tx + 14, ty + 14, tw - 28, 58, 8, i % 3 ? c.navy : c.steel)}${r(tx + 26, ty + 30, (tw - 52) * 0.5, 8, 4, c.cream)}${r(tx + 26, ty + 46, (tw - 52) * 0.3, 6, 3, c.gold)}${t(tx + 16, ty + 98, 14, name, { weight: 700 })}`;
  })
  .join('')}`;
screens['shopify-store-examples'] = galleryScreen(
  'Shopify examples',
  'Store examples',
  170,
  'What they get right',
  ['Single product', 'Large catalogue', 'Brand store', 'International'],
);
covers['shopify-store-examples'] = {
  seed: 20.3,
  alt: 'Paper-craft illustration of a laptop showing a gallery of Shopify store examples for a single-product shop, a large catalogue, a brand store and an international store, beside a shopping bag and a magnifying glass',
  back: () => `${plant(170, 600, 1)}${bag(1300, 600)}`,
  front: () => `${magnifier(1120, 710, 62, 35)}${notepad(70, 650, 220, 140, 3)}${pen(320, 770)}`,
};
screens['wix-website-examples'] = galleryScreen(
  'Wix examples',
  'Real Wix sites',
  170,
  'Client work',
  ['Product store', 'Beauty salon', 'Skin clinic', 'Plant gifts'],
);
covers['wix-website-examples'] = {
  seed: 20.9,
  alt: 'Paper-craft illustration of a laptop showing a gallery of Wix website examples for a children’s product store, a beauty salon, a skin clinic and a plant gift shop, beside a potted plant and a calendar',
  back: () => `${plant(170, 600, 1)}${calendar(1180, 400)}`,
  front: () => `${mug(1120, 760)}${notepad(70, 650, 220, 140, 3)}`,
};
screens['squarespace-website-examples'] = galleryScreen(
  'Squarespace examples',
  'Website ideas',
  160,
  'By type',
  ['Photographer', 'Author', 'Restaurant', 'Wedding'],
);
covers['squarespace-website-examples'] = {
  seed: 21.6,
  alt: 'Paper-craft illustration of a laptop showing a gallery of Squarespace website examples for a photographer, an author, a restaurant and a wedding, beside a fan of colour swatches and a vase',
  back: () => `${vase(170, 600)}${swatches(1290, 600)}`,
  front: () => `${notepad(1080, 650, 240, 140, 3)}${pen(150, 760, 200, -18)}`,
};

// ---------- January 2027 batch ----------
const greenTick = (x, y) => tick(x, y, 1.1, '#6f8f67', 3.2);
Object.assign(screens, {
  'how-to-hire-a-wordpress-developer': (x, y, w, h) => {
    const rows = [0, 1, 2]
      .map((i) => {
        const ry = y + 150 + i * 74;
        return `${r(x + 24, ry, w - 300, 62, 10, c.cream, `stroke="#e1d7c4"`)}${circle(x + 56, ry + 31, 20, i === 0 ? c.gold : c.mist)}${r(x + 86, ry + 16, 150, 10, 5, '#5b6986')}${bars(x + 86, ry + 36, 220, 1, { last: 1 })}${stars(x + 86, ry + 52, 5, 6)}${r(x + w - 394, ry + 20, 74, 24, 12, i === 0 ? c.navy : '#ece4d4')}${t(x + w - 357, ry + 37, 11, i === 0 ? 'Hire' : 'View', { fill: i === 0 ? c.cream : c.slate, weight: 700, anchor: 'middle' })}`;
      })
      .join('');
    return `${chrome(x, y, w, 'Hire a WordPress developer')}
${t(x + 24, y + 78, 22, 'WordPress developers', { weight: 800 })}${r(x + 24, y + 88, 150, 6, 3, c.gold)}
${r(x + w - 250, y + 58, 226, 30, 15, '#ece4d4')}${circle(x + w - 230, y + 73, 6, 'none', `stroke="${c.soft}" stroke-width="2"`)}${r(x + w - 214, y + 70, 120, 6, 3, '#cfc6b4')}
${rows}
${shadow(`${r(x + w - 250, y + 150, 226, 210, 12, c.cream, `stroke="#e1d7c4"`)}`, 'sh2')}${r(x + w - 250, y + 150, 226, 40, 12, c.navy)}${t(x + w - 137, y + 175, 13, 'Shortlist', { fill: c.cream, weight: 700, anchor: 'middle' })}${[0, 1, 2].map((i) => `${greenTick(x + w - 222, y + 216 + i * 34)}${r(x + w - 204, y + 210 + i * 34, 150, 8, 4, '#cfc6b4')}`).join('')}${r(x + w - 226, y + 318, 178, 30, 15, c.gold)}${t(x + w - 137, y + 338, 12, 'Send brief', { fill: c.night, weight: 800, anchor: 'middle' })}`;
  },
  'how-to-build-a-shopify-website': (x, y, w, h) => {
    const steps = [0, 1, 2, 3]
      .map((i) => {
        const sy = y + 118 + i * 62;
        return `${circle(x + 44, sy + 14, 15, i < 2 ? c.gold : c.mist)}${i < 2 ? greenTick(x + 44, sy + 16) : t(x + 44, sy + 19, 13, String(i + 1), { fill: c.cream, weight: 800, anchor: 'middle' })}${r(x + 72, sy + 2, 220, 11, 5, i < 2 ? c.navy : c.steel)}${bars(x + 72, sy + 22, 200, 1, { last: 1 })}`;
      })
      .join('');
    return `${chrome(x, y, w, 'Shopify admin')}
${r(x, y + 34, 200, h - 34, 0, '#1f3a34')}${t(x + 20, y + 70, 14, 'Set up store', { fill: c.cream, weight: 700 })}${r(x + 20, y + 80, 90, 4, 2, c.gold)}
${steps}
${r(x + 226, y + 58, w - 252, 150, 12, '#3b4f77')}${r(x + 252, y + 86, 170, 16, 8, c.cream)}${r(x + 252, y + 112, 120, 10, 5, '#8597ba')}${r(x + 252, y + 150, 120, 30, 15, c.gold)}${t(x + 312, y + 170, 12, 'Add product', { fill: c.night, weight: 800, anchor: 'middle' })}${circle(x + w - 90, y + 130, 42, '#56709a')}<path d="M${x + w - 110} ${y + 150} l20 -26 l14 16 l10 -8 l20 26 Z" fill="#8ea3c5"/>
${[0, 1, 2].map((i) => `${r(x + 226 + i * ((w - 252) / 3 + 14), y + 226, (w - 252) / 3 - 14, 132, 10, c.cream, `stroke="#e0d6c3"`)}${r(x + 242 + i * ((w - 252) / 3 + 14), y + 242, (w - 252) / 3 - 46, 64, 6, ['#c9d3e3', '#e3d6bd', '#b7c4da'][i])}${r(x + 242 + i * ((w - 252) / 3 + 14), y + 318, 70, 8, 4, '#c9bfa9')}${r(x + 242 + i * ((w - 252) / 3 + 14), y + 334, 44, 8, 4, c.gold)}`).join('')}`;
  },
  'how-much-does-shopify-cost-per-month': (x, y, w, h) => {
    const plans = [
      ['Basic', '$19', c.mist],
      ['Grow', '$54', c.gold],
      ['Advanced', '$299', c.mist],
    ];
    const cw = (w - 48 - 2 * 18) / 3;
    const cards = plans
      .map(([name, price, tint], i) => {
        const cx = x + 24 + i * (cw + 18);
        const cy = y + 108;
        const feat = [0, 1, 2, 3]
          .map(
            (j) =>
              `${greenTick(cx + 24, cy + 150 + j * 30)}${r(cx + 40, cy + 144 + j * 30, cw - 64, 7, 3, '#cfc6b4')}`,
          )
          .join('');
        return `${shadow(`${r(cx, cy, cw, 272, 14, c.cream, `stroke="${i === 1 ? c.gold : '#e1d7c4'}" stroke-width="${i === 1 ? 2.5 : 1}"`)}`)}${i === 1 ? `${r(cx + cw / 2 - 34, cy - 14, 68, 24, 12, c.gold)}${t(cx + cw / 2, cy + 2, 10, 'POPULAR', { fill: c.night, weight: 800, anchor: 'middle', ls: 1 })}` : ''}${t(cx + 24, cy + 44, 16, name, { weight: 800 })}${t(cx + 24, cy + 92, 34, price, { weight: 800, fill: c.navy })}${t(cx + 24 + price.length * 20, cy + 92, 12, '/mo', { fill: c.soft, weight: 600 })}${r(cx + 24, cy + 110, cw - 48, 1.5, 0, '#e0d6c3')}${feat}`;
      })
      .join('');
    return `${chrome(x, y, w, 'Shopify pricing')}
${t(x + 24, y + 78, 22, 'Plans per month', { weight: 800 })}${r(x + 24, y + 88, 150, 6, 3, c.gold)}
${cards}`;
  },
  'is-squarespace-free': (x, y, w, h) => {
    return `${chrome(x, y, w, 'squarespace.com/pricing')}
${t(x + 24, y + 80, 24, 'Start with a free trial', { weight: 800 })}${r(x + 24, y + 92, 180, 6, 3, c.gold)}
${r(x + 24, y + 116, w - 48, 72, 12, '#3b4f77')}${t(x + 48, y + 150, 16, '14-day free trial', { fill: c.cream, weight: 800 })}${t(x + 48, y + 174, 12, 'Build your site, no card needed', { fill: '#b8c4da', weight: 500 })}${r(x + w - 190, y + 134, 150, 36, 18, c.gold)}${t(x + w - 115, y + 157, 12, 'Start free trial', { fill: c.night, weight: 800, anchor: 'middle' })}
${[
  ['Basic', '$12'],
  ['Core', '$17'],
  ['Advanced', '$25'],
]
  .map(([n, p], i) => {
    const cx = x + 24 + i * ((w - 48) / 3 + 0);
    const cw = (w - 48) / 3 - 16;
    const cy = y + 210;
    return `${r(cx, cy, cw, 150, 12, c.cream, `stroke="#e1d7c4"`)}${t(cx + 20, cy + 38, 15, n, { weight: 800 })}${t(cx + 20, cy + 78, 26, p, { weight: 800, fill: c.navy })}${t(cx + 20 + p.length * 15, cy + 78, 11, '/mo', { fill: c.soft, weight: 600 })}${[0, 1].map((j) => `${greenTick(cx + 30, cy + 108 + j * 26)}${r(cx + 44, cy + 102 + j * 26, cw - 64, 7, 3, '#cfc6b4')}`).join('')}`;
  })
  .join('')}`;
  },
  'is-squarespace-bad-for-seo': (x, y, w, h) => {
    const checks = [
      ['Clean page titles', true],
      ['Meta descriptions', true],
      ['Fast on mobile', true],
      ['Custom URLs', false],
      ['Full control of code', false],
    ];
    const rows = checks
      .map(([label, ok], i) => {
        const ry = y + 150 + i * 44;
        return `${ok ? greenTick(x + 40, ry) : `<path d="M${x + 34} ${ry - 6} l12 12 m0 -12 l-12 12" stroke="#b07a6a" stroke-width="3" stroke-linecap="round"/>`}${t(x + 62, ry + 5, 13, label, { fill: c.ink, weight: 600 })}${r(x + 300, ry - 5, 150, 10, 5, ok ? '#c7d3c2' : '#e2cfc8')}`;
      })
      .join('');
    return `${chrome(x, y, w, 'Squarespace SEO')}
${t(x + 24, y + 80, 22, 'Is it bad for SEO?', { weight: 800 })}${r(x + 24, y + 90, 150, 6, 3, c.gold)}
${rows}
${shadow(`${r(x + w - 258, y + 130, 234, 230, 14, c.cream, `stroke="#e1d7c4"`)}`, 'sh2')}${r(x + w - 258, y + 130, 234, 44, 14, c.navy)}${t(x + w - 141, y + 158, 13, 'Search result', { fill: c.cream, weight: 700, anchor: 'middle' })}${r(x + w - 236, y + 196, 120, 8, 4, '#6f8f67')}${r(x + w - 236, y + 214, 190, 12, 6, c.navy)}${r(x + w - 236, y + 238, 200, 8, 4, '#bcb19c')}${r(x + w - 236, y + 256, 160, 8, 4, '#bcb19c')}${r(x + w - 236, y + 292, 90, 26, 13, c.gold)}${t(x + w - 191, y + 309, 11, 'Rank check', { fill: c.night, weight: 700, anchor: 'middle' })}`;
  },
  'how-to-improve-seo-on-wordpress': (x, y, w, h) => {
    const checks = [
      ['Focus keyword set', '#6f8f67'],
      ['Title and meta length', '#6f8f67'],
      ['Internal links added', '#6f8f67'],
      ['Image alt text', c.gold],
    ];
    const rows = checks
      .map(([label, col], i) => {
        const ry = y + 150 + i * 48;
        const done = col !== c.gold;
        return `${circle(x + 212, ry, 11, col)}${done ? tick(x + 212, ry + 2, 1, c.cream, 2.6) : ''}${t(x + 232, ry + 5, 13, label, { fill: c.ink, weight: 600 })}${r(x + 232, ry + 16, 230, 8, 4, '#ece4d4')}${r(x + 232, ry + 16, done ? 230 : 150, 8, 4, col)}`;
      })
      .join('');
    return `${chrome(x, y, w, 'WordPress · SEO')}
${r(x, y + 34, 178, h - 34, 0, '#24324f')}${t(x + 18, y + 66, 13, 'Dashboard', { fill: c.cream, weight: 700 })}${[0, 1, 2, 3].map((i) => `${r(x + 18, y + 90 + i * 34, 14, 14, 3, i === 1 ? c.gold : '#45597f')}${r(x + 40, y + 94 + i * 34, 110, 7, 3, '#6c7fa3')}`).join('')}
${t(x + 200, y + 80, 20, 'SEO analysis', { weight: 800 })}${r(x + 200, y + 90, 120, 6, 3, c.gold)}
${rows}
${shadow(`${r(x + w - 204, y + 124, 180, 236, 14, c.cream, `stroke="#e1d7c4"`)}`, 'sh2')}${t(x + w - 114, y + 158, 14, 'SEO score', { weight: 800, anchor: 'middle' })}<path d="M${x + w - 114} ${y + 292} a54 54 0 1 1 52 -68" fill="none" stroke="#6f8f67" stroke-width="13" stroke-linecap="round"/>${t(x + w - 114, y + 256, 34, '82', { weight: 800, fill: c.navy, anchor: 'middle' })}${t(x + w - 114, y + 330, 11, 'Good', { fill: '#6f8f67', weight: 700, anchor: 'middle' })}`;
  },
  'how-to-secure-a-wordpress-site': (x, y, w, h) => {
    const items = [
      ['Two-factor sign-in', 'On'],
      ['Firewall', 'On'],
      ['Core updated', 'Done'],
      ['Strong passwords', 'Check'],
    ];
    const rows = items
      .map(([label, state], i) => {
        const ry = y + 150 + i * 56;
        const on = state !== 'Check';
        return `${r(x + 24, ry, w - 300, 46, 10, c.cream, `stroke="#e1d7c4"`)}${on ? greenTick(x + 52, ry + 23) : `${circle(x + 52, ry + 23, 11, 'none', `stroke="${c.gold}" stroke-width="3"`)}`}${t(x + 78, ry + 28, 13, label, { fill: c.ink, weight: 600 })}${r(x + w - 388, ry + 12, 64, 22, 11, on ? '#d7e2d2' : c.gold)}${t(x + w - 356, ry + 27, 10, state, { fill: on ? '#486a42' : c.night, weight: 800, anchor: 'middle' })}`;
      })
      .join('');
    return `${chrome(x, y, w, 'Security')}
${t(x + 24, y + 80, 22, 'Site security', { weight: 800 })}${r(x + 24, y + 90, 130, 6, 3, c.gold)}
${rows}
${shadow(`${r(x + w - 250, y + 140, 226, 220, 14, '#24324f')}`, 'sh2')}${`<path d="M${x + w - 137} ${y + 178} l40 14 v36 q0 44 -40 62 q-40 -18 -40 -62 v-36 Z" fill="url(#goldG)"/>`}${tick(x + w - 137, y + 238, 2.4, c.night, 6)}${t(x + w - 137, y + 318, 13, 'Protected', { fill: c.cream, weight: 800, anchor: 'middle' })}${r(x + w - 196, y + 334, 118, 6, 3, '#45597f')}`;
  },
  'how-to-back-up-a-wordpress-site': (x, y, w, h) => {
    const list = [
      ['Daily full backup', 'Today 03:00'],
      ['Off-site copy', 'Stored'],
      ['Database', 'Today 03:00'],
      ['Restore test', 'Passed'],
    ];
    const rows = list
      .map(([label, when], i) => {
        const ry = y + 150 + i * 52;
        return `${greenTick(x + 44, ry)}${t(x + 66, ry + 5, 13, label, { fill: c.ink, weight: 600 })}${t(x + w - 300, ry + 5, 11, when, { fill: c.soft, weight: 600 })}`;
      })
      .join('');
    return `${chrome(x, y, w, 'Backups')}
${t(x + 24, y + 80, 22, 'Backup schedule', { weight: 800 })}${r(x + 24, y + 90, 150, 6, 3, c.gold)}
${rows}
${shadow(`${r(x + w - 250, y + 136, 226, 224, 14, c.cream, `stroke="#e1d7c4"`)}`, 'sh2')}${r(x + w - 250, y + 136, 226, 42, 14, c.navy)}${t(x + w - 137, y + 163, 13, 'Restore point', { fill: c.cream, weight: 700, anchor: 'middle' })}${[0, 1, 2].map((i) => `${circle(x + w - 222, y + 212 + i * 42, 8, i === 0 ? c.gold : c.mist)}${r(x + w - 204, y + 206 + i * 42, 150, 8, 4, '#cfc6b4')}${r(x + w - 204, y + 220 + i * 42, 90, 6, 3, '#ddd3c0')}`).join('')}${r(x + w - 226, y + 332, 178, 0, 0, 'none')}${r(x + w - 210, y + 322, 146, 28, 14, c.gold)}${t(x + w - 137, y + 341, 11, 'Restore', { fill: c.night, weight: 800, anchor: 'middle' })}`;
  },
  'how-to-automate-email-with-ai': (x, y, w, h) => {
    const nodeY = y + 150;
    const node = (nx, label, fill, glyph) =>
      `${shadow(`${r(nx, nodeY, 150, 96, 14, c.cream, `stroke="#e1d7c4"`)}`)}${r(nx, nodeY, 150, 34, 14, fill)}${t(nx + 75, nodeY + 22, 11, label, { fill: c.cream, weight: 700, anchor: 'middle' })}${glyph(nx + 75, nodeY + 66)}`;
    const arrow = (ax) =>
      `<path d="M${ax} ${nodeY + 48} h34 m-10 -7 l10 7 l-10 7" stroke="${c.goldDark}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    return `${chrome(x, y, w, 'Automation · AI email')}
${t(x + 24, y + 80, 22, 'Email automation', { weight: 800 })}${r(x + 24, y + 90, 160, 6, 3, c.gold)}
${node(x + 40, 'Trigger', c.slate, (gx, gy) => `${circle(gx, gy, 16, 'none', `stroke="${c.slate}" stroke-width="3"`)}<path d="M${gx} ${gy - 16} v16 l10 6" stroke="${c.slate}" stroke-width="3" fill="none" stroke-linecap="round"/>`)}
${arrow(x + 190)}
${node(x + 224, 'AI writes', c.gold, (gx, gy) => `${star(gx, gy, 16, c.goldDark)}`)}
${arrow(x + 374)}
${node(x + 408, 'Send email', c.navy, (gx, gy) => `${r(gx - 22, gy - 14, 44, 28, 4, 'none', `stroke="${c.navy}" stroke-width="3"`)}<path d="M${gx - 22} ${gy - 12} l22 16 l22 -16" fill="none" stroke="${c.navy}" stroke-width="3"/>`)}
${r(x + 40, y + 282, w - 80, 80, 12, '#3b4f77')}${t(x + 64, y + 312, 13, 'Draft', { fill: c.cream, weight: 700 })}${r(x + 64, y + 326, 300, 8, 4, '#8597ba')}${r(x + 64, y + 342, 240, 8, 4, '#8597ba')}${r(x + w - 168, y + 308, 110, 30, 15, c.gold)}${t(x + w - 113, y + 328, 11, 'Approve', { fill: c.night, weight: 800, anchor: 'middle' })}`;
  },
  'how-to-use-shopify-flow-to-build-ai-workflows': (x, y, w, h) => {
    const card = (cx, cardY, label, fill) =>
      `${shadow(`${r(cx, cardY, 168, 74, 12, c.cream, `stroke="#e1d7c4"`)}`)}${r(cx, cardY, 10, 74, 5, fill)}${t(cx + 26, cardY + 30, 12, label, { fill: c.ink, weight: 700 })}${bars(cx + 26, cardY + 46, 110, 2, { gap: 11 })}`;
    const down = (dx, dy) =>
      `<path d="M${dx} ${dy} v22 m-7 -9 l7 9 l7 -9" stroke="${c.goldDark}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    const colX = x + 56;
    const topY = y + 120;
    const midY = y + 216;
    return `${chrome(x, y, w, 'Shopify Flow')}
${t(x + 24, y + 80, 20, 'Workflow builder', { weight: 800 })}${r(x + 24, y + 90, 150, 6, 3, c.gold)}${r(x + w - 152, y + 58, 128, 28, 14, c.gold)}${t(x + w - 88, y + 77, 11, '+ Add step', { fill: c.night, weight: 800, anchor: 'middle' })}
${card(colX, topY, 'Order placed', c.slate)}${down(colX + 84, topY + 74)}
${card(colX, midY, 'AI: risk check', c.gold)}${down(colX + 84, midY + 74)}
${card(colX, y + 312, 'Tag + email', c.navy)}
${card(colX + 220, topY, 'Condition', c.steel)}
<path d="M${colX + 220} ${topY + 37} h-20 v${midY + 37 - (topY + 37)} h20" fill="none" stroke="${c.goldDark}" stroke-width="3" stroke-dasharray="6 5"/>
${card(colX + 220, midY, 'Notify team', c.steel)}
${shadow(`${r(x + w - 210, y + 120, 186, 240, 14, c.cream, `stroke="#e1d7c4"`)}`, 'sh2')}${r(x + w - 210, y + 120, 186, 40, 14, '#1f3a34')}${t(x + w - 117, y + 145, 12, 'Run history', { fill: c.cream, weight: 700, anchor: 'middle' })}${[0, 1, 2, 3].map((i) => `${greenTick(x + w - 192, y + 192 + i * 38)}${r(x + w - 174, y + 186 + i * 38, 110, 8, 4, '#cfc6b4')}${r(x + w - 174, y + 200 + i * 38, 70, 6, 3, '#ddd3c0')}`).join('')}`;
  },
});

Object.assign(covers, {
  'how-to-hire-a-wordpress-developer': {
    seed: 6.1,
    alt: 'Paper-craft illustration of a laptop showing a shortlist of WordPress developers with star ratings and a send-brief button, beside a potted plant, a notepad and a pen',
    back: () => `${plant(170, 600, 1.05)}${tagCard(1300, 480, 'Hire', 12)}`,
    front: () => `${notepad(70, 640, 230, 150, 3)}${pen(330, 760)}`,
  },
  'how-to-build-a-shopify-website': {
    seed: 7.3,
    alt: 'Paper-craft illustration of a laptop showing the Shopify admin with store set-up steps and a storefront preview, beside a paper shopping bag, a potted plant and a coffee mug',
    back: () => `${plant(160, 600, 1)}${bag(1300, 600)}`,
    front: () => `${mug(1120, 760)}${magnifier(160, 700, 54, 28)}`,
  },
  'how-much-does-shopify-cost-per-month': {
    seed: 8.2,
    alt: 'Paper-craft illustration of a laptop showing three Shopify monthly pricing plans with the popular plan highlighted, beside a paper shopping bag and a price tag',
    back: () => `${vase(170, 600)}${bag(1300, 600)}`,
    front: () => `${tagCard(1140, 720, '$', 12)}${notepad(70, 650, 220, 140, 3)}`,
  },
  'is-squarespace-free': {
    seed: 9.4,
    alt: 'Paper-craft illustration of a laptop showing a Squarespace pricing page with a free trial and three paid plans, beside a vase of paper flowers and a price tag',
    back: () => `${plant(170, 600, 1)}${vase(1290, 600)}`,
    front: () => `${tagCard(1130, 720, 'Free', 10)}${pen(160, 760, 200, -18)}`,
  },
  'is-squarespace-bad-for-seo': {
    seed: 10.6,
    alt: 'Paper-craft illustration of a laptop showing a Squarespace SEO checklist and a search result preview, beside books, a vase and a magnifying glass',
    back: () => `${books(180, 600)}${vase(1290, 600)}`,
    front: () => `${magnifier(1110, 710, 58, 30)}${mug(200, 762)}`,
  },
  'how-to-improve-seo-on-wordpress': {
    seed: 11.3,
    alt: 'Paper-craft illustration of a laptop showing a WordPress dashboard with an SEO analysis checklist and an 82 out of 100 score gauge, beside books and a magnifying glass',
    back: () => `${vase(170, 600)}${books(1290, 600)}`,
    front: () => `${magnifier(1120, 700, 60, 32)}${notepad(70, 650, 220, 140, 3)}`,
  },
  'how-to-secure-a-wordpress-site': {
    seed: 12.5,
    alt: 'Paper-craft illustration of a laptop showing a WordPress security dashboard with two-factor sign-in, a firewall and a protected shield, beside a gold padlock, a key and a potted plant',
    back: () => `${plant(170, 600, 1)}${padlock(1300, 460, 1.05)}`,
    front: () => `${key(1080, 720, 0.95, -12)}${mug(200, 762)}`,
  },
  'how-to-back-up-a-wordpress-site': {
    seed: 13.7,
    alt: 'Paper-craft illustration of a laptop showing a WordPress backup schedule with restore points and a passed restore test, beside a paper cloud, a clock and a padlock',
    back: () => `${cloud(1300, 330, 1)}${plant(170, 600, 1)}${clock(1290, 520, 58)}`,
    front: () => `${padlock(1110, 760, 0.88)}${notepad(70, 650, 220, 140, 3)}`,
  },
  'how-to-automate-email-with-ai': {
    seed: 14.2,
    alt: 'Paper-craft illustration of a laptop showing an email automation flow from a trigger to an AI writing step to a sent email, beside a megaphone, an envelope and a coffee mug',
    back: () => `${plant(160, 600, 1)}${megaphone(1290, 470, 0.95)}`,
    front: () => `${envelope(1100, 730, 8)}${mug(190, 760)}`,
  },
  'how-to-use-shopify-flow-to-build-ai-workflows': {
    seed: 15.8,
    alt: 'Paper-craft illustration of a laptop showing a Shopify Flow workflow builder with connected steps and a run history, beside gears, a paper shopping bag and a coffee mug',
    back: () => `${gear(1250, 440, 52)}${gear(1350, 520, 34, 'url(#goldG)')}${bag(180, 600)}`,
    front: () => `${mug(1120, 760)}${notepad(70, 650, 210, 140, 3)}`,
  },
});

const only = process.argv.slice(2);
for (const [slug, cover] of Object.entries(covers)) {
  if (only.length && !only.includes(slug)) continue;
  const body = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}
${backdrop(cover.seed)}${cover.back()}${laptop(screens[slug])}${cover.front()}${finish}</svg>`;
  await sharp(Buffer.from(body))
    .webp({ quality: 84 })
    .toFile(`src/assets/images/${slug}-editorial.webp`);
  console.log(`src/assets/images/${slug}-editorial.webp`);
}

export const coverAlt = Object.fromEntries(Object.entries(covers).map(([k, v]) => [k, v.alt]));
