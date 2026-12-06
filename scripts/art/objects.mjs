// Object scenes (200 × 200). Each shows one solid, easy-to-read object for a service, with one
// or two floating badges. They replace the old Lottie animations and keep the same names.
import {
  at,
  avatar,
  badge,
  bars,
  browser,
  button,
  circ,
  col,
  cursor,
  floor,
  g,
  glow,
  icon,
  ink,
  iso,
  lines,
  phone,
  photo,
  pill,
  rect,
  site,
  slab,
  soft,
  svg,
  text,
  tickRow,
  tile,
  toggle,
  url,
} from './lib.mjs';

const scene = (name, body) =>
  svg(
    name,
    200,
    200,
    g('d1', glow(100, 100, 96) + glow(150, 150, 50, 'hm')) + floor(100, 176, 66, 9) + body,
  );
const chip = (x, y, name, paint = 'm', cls = 'fl', r = 15, t = 't4') =>
  g('d3', g(cls, g(`hv pp ${t}`, badge(x, y, r, name, paint))));

const gear = (cx, cy, R, r, teeth) => {
  let d = '';
  for (let i = 0; i < teeth * 2; i++) {
    const a1 = (i / (teeth * 2)) * Math.PI * 2;
    const a2 = ((i + 1) / (teeth * 2)) * Math.PI * 2;
    const rad = i % 2 ? r : R;
    d += `${i ? 'L' : 'M'}${(cx + rad * Math.cos(a1 + 0.06)).toFixed(1)} ${(cy + rad * Math.sin(a1 + 0.06)).toFixed(1)}L${(cx + rad * Math.cos(a2 - 0.06)).toFixed(1)} ${(cy + rad * Math.sin(a2 - 0.06)).toFixed(1)}`;
  }
  return d + 'Z';
};
const solidGear = (cx, cy, R, paint, cls) =>
  g(
    cls,
    `<path d="${gear(cx, cy + 4, R, R * 0.8, 9)}" fill="${{ b: '#1a2f94', v: '#4a2fb0', m: '#137347' }[paint]}"/>` +
      `<path d="${gear(cx, cy, R, R * 0.8, 9)}" fill="${url(paint)}"/>` +
      circ(cx, cy, R * 0.42, '#fff') +
      circ(cx, cy, R * 0.42, 'none', 'stroke="#000" stroke-opacity=".08" stroke-width="3"') +
      circ(cx, cy, R * 0.2, url(paint)),
  );

const window = (x, y, w, h, body = '') =>
  slab(x, y, w, h, 12, { paint: 'f', d: 5 }) +
  rect(x, y, w, 20, 0, 'none') +
  `<path d="M${x + 12} ${y}h${w - 24}a12 12 0 0 1 12 12v8H${x}v-8a12 12 0 0 1 12-12z" fill="#f2f5fc"/>` +
  circ(x + 11, y + 10, 3, '#ff6b6b') +
  circ(x + 20, y + 10, 3, '#ffc145') +
  circ(x + 29, y + 10, 3, '#3ccf8e') +
  rect(x + 40, y + 6, Math.min(w - 52, 80), 8, 4, '#fff', 'stroke="#e1e7f3"') +
  body;

export const objects = {
  website: () =>
    scene(
      'website',
      g(
        'd1 up',
        window(
          26,
          42,
          148,
          120,
          rect(38, 72, 10, 10, 3, url('g')) +
            rect(128, 74, 34, 7, 3.5, ink) +
            rect(38, 92, 60, 8, 4, ink) +
            rect(38, 104, 46, 8, 4, url('b')) +
            lines(38, 119, 56, 2, { gap: 8, h: 4 }) +
            button(38, 136, 52, 16, '', { size: 7 }) +
            photo(104, 90, 58, 58, 'land'),
        ),
      ) +
        chip(160, 46, 'check', 'm') +
        g('d2', at(0, 0, cursor(80, 144))),
    ),

  redesign: () =>
    scene(
      'redesign',
      g(
        'd1 up',
        g(
          '',
          window(
            18,
            52,
            110,
            92,
            rect(30, 82, 50, 6, 3, '#c3cbdb') +
              lines(30, 96, 80, 3, { gap: 9, c: '#dde2ec' }) +
              rect(30, 124, 86, 12, 4, '#e6eaf1'),
          ),
          'transform="rotate(-6 70 100)" opacity=".85"',
        ),
      ) +
        g(
          'd2 up t2',
          window(
            72,
            66,
            112,
            96,
            rect(84, 96, 60, 8, 4, ink) +
              rect(84, 108, 44, 8, 4, url('v')) +
              photo(84, 124, 88, 28, 'land'),
          ),
        ) +
        chip(172, 60, 'spark', 'v'),
    ),

  store: () =>
    scene(
      'store',
      g(
        'd1 up',
        `<path d="M76 74c0-18 10-28 24-28s24 10 24 28" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>` +
          `<path d="M146 70l16 10 4 76-16 6z" fill="#1a2f94"/>` +
          `<path d="M54 70h92l4 92H50z" fill="${url('b')}"/>` +
          `<path d="M54 70h92l1 14H53z" fill="#fff" opacity=".18"/>` +
          `<path d="M80 74c0-14 8-22 20-22s20 8 20 22" stroke="#0f1a3a" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/>` +
          circ(80, 84, 4, '#0f1a3a', 'opacity=".4"') +
          circ(120, 84, 4, '#0f1a3a', 'opacity=".4"') +
          icon('heart', 86, 104, 28, '#fff', 2.6),
      ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t3',
              at(
                118,
                118,
                slab(0, 0, 58, 30, 10, { paint: 'a', d: 3 }) +
                  text(29, 20, 12, '£24', { w: 800, c: '#fff', a: 'middle' }),
              ),
            ),
          ),
        ) +
        chip(46, 56, 'cart', 'm', 'fl2'),
    ),

  landing: () =>
    scene(
      'landing',
      g(
        'd1 up',
        slab(52, 26, 96, 140, 14, { paint: 'f', d: 5 }) +
          rect(64, 40, 40, 6, 3, ink) +
          rect(64, 54, 72, 9, 4, ink) +
          rect(64, 67, 54, 9, 4, url('b')) +
          lines(64, 84, 70, 2, { gap: 8, h: 4 }) +
          button(64, 106, 72, 22, 'Book now', { size: 8.5 }) +
          lines(64, 140, 70, 2, { gap: 8, h: 4 }),
      ) +
        g('d2', cursor(132, 120)) +
        chip(150, 52, 'target', 'r', 'fl2'),
    ),

  maintenance: () =>
    scene(
      'maintenance',
      g('d1 up', solidGear(96, 102, 52, 'b', 'sp')) +
        g(
          'd2',
          g(
            '',
            `<path d="M40 64a66 66 0 0 1 112-14" stroke="${col.mint}" stroke-width="5" stroke-linecap="round" class="dr t2" pathLength="1"/><path d="M146 38l8 13-15 2" stroke="${col.mint}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
          ),
        ) +
        chip(150, 140, 'check', 'm'),
    ),

  speed: () =>
    scene(
      'speed',
      g(
        'd1 up',
        `<path d="M34 132a66 66 0 0 1 132 0" stroke="#d6def0" stroke-width="22" transform="translate(0 5)"/>` +
          `<path d="M34 132a66 66 0 0 1 22-49" stroke="#ff8a8a" stroke-width="18"/>` +
          `<path d="M58 81a66 66 0 0 1 84 0" stroke="#ffc145" stroke-width="18"/>` +
          `<path d="M144 83a66 66 0 0 1 22 49" stroke="${col.mint}" stroke-width="18"/>` +
          `<path d="M34 132a66 66 0 0 1 132 0" stroke="#fff" stroke-opacity=".35" stroke-width="2" transform="translate(0 -8) scale(1)"/>` +
          g(
            '',
            `<path d="M97 132L146 100l4 6-48 32z" fill="${ink}"/>`,
            'style="transform-box:view-box;transform-origin:100px 134px" class="nd"',
          ) +
          circ(100, 134, 12, url('n')) +
          circ(100, 130, 4, '#fff', 'opacity=".35"'),
      ) +
        `<style>.ax-speed .nd{animation:ax-nd 3.6s cubic-bezier(.4,0,.2,1) infinite}@keyframes ax-nd{0%{transform:rotate(-70deg)}45%,80%{transform:rotate(0)}}</style>` +
        chip(160, 52, 'bolt', 'a'),
    ),

  migration: () =>
    scene(
      'migration',
      g(
        'd1 up',
        iso(56, 92, 36, 36, 30, '#eef1f7', '#cdd4e2', '#b7c0d2') +
          rect(36, 116, 26, 4, 2, '#9aa5bb'),
      ) +
        g(
          'd1 up t2',
          iso(146, 82, 40, 40, 38, '#9cb2ff', url('b'), '#1a2f94') +
            circ(132, 120, 3, '#61e3ba', 'class="pl"'),
        ) +
        `<path d="M76 104C96 70 114 70 128 92" stroke="#c9d5f3" stroke-width="3"/>` +
        `<path d="M76 104C96 70 114 70 128 92" stroke="${col.indigo}" stroke-width="3" class="fw" stroke-linecap="round"/>` +
        g(
          'd2',
          g(
            'mv',
            at(
              92,
              66,
              slab(0, 0, 22, 18, 4, { paint: 'a', d: 3, shadow: 's2' }) +
                `<path d="M11 0v18M0 7h22" stroke="#b86400" stroke-opacity=".5"/>`,
            ),
          ),
        ) +
        `<style>.ax-migration .mv{animation:ax-mmv 3s ease-in-out infinite}@keyframes ax-mmv{0%{transform:translate(-18px,18px);opacity:0}20%,80%{opacity:1}100%{transform:translate(22px,10px);opacity:0}}</style>` +
        chip(100, 152, 'link', 'm', 'fl2', 13),
    ),

  leads: () =>
    scene(
      'leads',
      g(
        'd1 up',
        [0, 1, 2]
          .map((i) => {
            const y = 70 + i * 30;
            const w = 120 - i * 32;
            const paint = ['b', 'v', 'm'][i];
            return (
              `<path d="M${100 - w / 2} ${y}h${w}l-${10} 26h-${w - 20}z" fill="${url(paint)}"/>` +
              `<ellipse cx="100" cy="${y}" rx="${w / 2}" ry="6" fill="#fff" opacity=".45"/>`
            );
          })
          .join('') + rect(90, 148, 20, 14, 4, url('m')),
      ) +
        g('d2', g('fl', g('pp t2', avatar(66, 46, 11, 0)))) +
        g('d2', g('fl2', g('pp t3', avatar(100, 38, 11, 1)))) +
        g('d2', g('fl3', g('pp t4', avatar(134, 46, 11, 2)))) +
        chip(150, 150, 'mail', 'b', 'fl2', 14),
    ),

  booking: () =>
    scene(
      'booking',
      g(
        'd1 up',
        slab(40, 50, 120, 112, 16, { paint: 'f', d: 6 }) +
          `<path d="M56 50h88a16 16 0 0 1 16 16v14H40V66a16 16 0 0 1 16-16z" fill="${url('r')}"/>` +
          rect(64, 40, 8, 20, 4, ink) +
          rect(128, 40, 8, 20, 4, ink) +
          Array.from({ length: 8 }, (_, i) =>
            i === 5
              ? g(
                  'pp t3',
                  slab(52 + (i % 4) * 26, 90 + Math.floor(i / 4) * 30, 20, 22, 6, {
                    paint: 'b',
                    d: 2,
                    shadow: '',
                  }) + icon('check', 54 + (i % 4) * 26, 93 + Math.floor(i / 4) * 30, 16, '#fff', 3),
                )
              : rect(52 + (i % 4) * 26, 90 + Math.floor(i / 4) * 30, 20, 22, 6, '#eef2fb'),
          ).join(''),
      ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t4',
              at(
                130,
                120,
                circ(22, 26, 22, '#b86400') +
                  circ(22, 22, 22, url('a')) +
                  circ(22, 22, 16, '#fff') +
                  `<path d="M22 12v10l7 5" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`,
              ),
            ),
          ),
        ),
    ),

  membership: () =>
    scene(
      'membership',
      g(
        'd1 up',
        g(
          '',
          slab(32, 54, 136, 92, 16, { paint: 'f', d: 6 }) +
            `<path d="M48 54h104a16 16 0 0 1 16 16v8H32v-8a16 16 0 0 1 16-16z" fill="${url('v')}"/>` +
            avatar(64, 104, 18, 2) +
            rect(92, 92, 56, 8, 4, ink) +
            rect(92, 106, 40, 6, 3, '#c3cde3') +
            pill(92, 120, 'MEMBER', { size: 7.5, bg: '#efe9ff', c: col.violet }),
          'transform="rotate(-4 100 100)"',
        ),
      ) +
        chip(156, 50, 'lock', 'm') +
        chip(44, 152, 'star', 'a', 'fl2', 13),
    ),

  learning: () =>
    scene(
      'learning',
      g(
        'd1 up',
        `<path d="M100 66C84 56 60 54 36 58v86c24-4 48-2 64 8z" fill="${url('f')}" stroke="#d3dbee"/>` +
          `<path d="M100 66c16-10 40-12 64-8v86c-24-4-48-2-64 8z" fill="${url('p')}" stroke="#d3dbee"/>` +
          `<path d="M36 144c24-4 48-2 64 8 16-10 40-12 64-8v6c-24-4-48-2-64 8-16-10-40-12-64-8z" fill="#b9c4e2"/>` +
          lines(48, 76, 40, 4, { gap: 10, h: 4 }) +
          circ(132, 100, 18, url('b')) +
          `<path d="M127 91v18l14-9z" fill="#fff"/>`,
      ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t3',
              at(
                58,
                22,
                `<path d="M0 18L34 4l34 14-34 14z" fill="${ink}"/><path d="M14 24v14c12 8 28 8 40 0V24l-20 8z" fill="#26355f"/><path d="M62 20v16" stroke="${col.amber}" stroke-width="3"/>${circ(62, 38, 4, col.amber)}`,
              ),
            ),
          ),
        ),
    ),

  portal: () =>
    scene(
      'portal',
      g(
        'd1 up',
        window(24, 40, 152, 120) +
          rect(24, 60, 38, 100, 0, '#f6f8fe') +
          avatar(43, 78, 10, 3) +
          [0, 1, 2]
            .map((i) => rect(32, 98 + i * 14, 22, 6, 3, i ? '#d5def2' : col.indigo))
            .join('') +
          slab(72, 70, 92, 34, 8, { paint: 'p', d: 2, shadow: '' }) +
          rect(80, 80, 40, 6, 3, ink) +
          rect(80, 90, 60, 5, 2.5, '#c3cde3') +
          bars(74, 112, 86, 40, [0.4, 0.6, 0.5, 0.85]),
      ) + chip(164, 46, 'lock', 'm'),
    ),

  crm: () =>
    scene(
      'crm',
      g(
        'd1',
        `<path d="M60 70L100 104 146 66M100 104l-6 46" stroke="#c9d5f3" stroke-width="3"/><path class="fw" d="M60 70L100 104 146 66M100 104l-6 46" stroke="${col.indigo}" stroke-width="2.5" stroke-linecap="round"/>`,
      ) +
        g('d2 pp', g('fl', avatar(58, 64, 20, 0))) +
        g('d2 pp t2', g('fl2', avatar(148, 60, 20, 1))) +
        g('d2 pp t3', g('fl3', avatar(92, 150, 18, 3))) +
        g('d1 pp t1', tile(80, 84, 40, 'users', 'b', { d: 4, shadow: 'sh' })),
    ),

  analytics: () =>
    scene(
      'analytics',
      g(
        'd1 up',
        slab(26, 46, 112, 112, 16, { paint: 'f', d: 5 }) +
          rect(40, 60, 46, 7, 3.5, ink) +
          bars(40, 82, 84, 62, [0.35, 0.55, 0.45, 0.75, 0.95], { paint: 'b' }),
      ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t4',
              at(
                112,
                92,
                circ(36, 40, 34, '#c2cdea') +
                  circ(36, 36, 34, '#fff') +
                  `<circle cx="36" cy="36" r="24" stroke="#e3e9fb" stroke-width="12"/>` +
                  `<circle cx="36" cy="36" r="24" stroke="${url('v')}" stroke-width="12" pathLength="100" stroke-dasharray="62 100" transform="rotate(-90 36 36)"/>` +
                  `<circle cx="36" cy="36" r="24" stroke="${col.mint}" stroke-width="12" pathLength="100" stroke-dasharray="20 100" stroke-dashoffset="-62" transform="rotate(-90 36 36)"/>`,
              ),
            ),
          ),
          `filter="${url('s2')}"`,
        ),
    ),

  automation: () =>
    scene(
      'automation',
      g('d1 up', solidGear(78, 92, 44, 'b', 'sp')) +
        g('d2 up t2', solidGear(136, 136, 30, 'v', 'sp2')) +
        chip(146, 52, 'bolt', 'a'),
    ),

  builder: () =>
    scene(
      'builder',
      g(
        'd1 up',
        iso(100, 112, 40, 40, 24, '#9cb2ff', '#3355dd', '#2643b5') +
          iso(65.4, 92, 40, 40, 24, '#8ff0c8', '#1d9e62', '#157a4b') +
          iso(134.6, 92, 40, 40, 24, '#c2b3ff', '#6a4ee0', '#5238bd'),
      ) +
        g('d3', g('fl', g('pp t3', iso(100, 36, 40, 40, 24, '#ffe1a0', '#f08c0a', '#b86400')))) +
        g('d2', cursor(124, 54, { click: false })),
    ),

  chat: () =>
    scene(
      'chat',
      g(
        'd1 up',
        slab(22, 44, 120, 64, 22, { paint: 'f', d: 5 }) +
          `<path d="M42 104l-8 22 26-18" fill="#fff"/>` +
          avatar(46, 70, 12, 0) +
          lines(66, 64, 60, 2, { gap: 11, h: 6 }),
      ) +
        g(
          'd2 up t2',
          slab(66, 108, 116, 50, 22, { paint: 'b', d: 5 }) +
            `<path d="M162 154l10 18-26-14" fill="${url('b')}"/>` +
            [0, 1, 2]
              .map((i) =>
                circ(
                  102 + i * 16,
                  133,
                  5,
                  '#fff',
                  `class="pl" style="animation-delay:${i * 0.2}s;animation-duration:1.2s"`,
                ),
              )
              .join(''),
        ),
    ),

  connector: () =>
    scene(
      'connector',
      g(
        'd1',
        `<path d="M58 100C86 100 86 76 100 76s14 24 42 24" stroke="#c9d5f3" stroke-width="5"/><path class="fw" d="M58 100C86 100 86 76 100 76s14 24 42 24" stroke="${col.indigo}" stroke-width="4" stroke-linecap="round"/>`,
      ) +
        g('d2 up', tile(16, 76, 48, 'cart', 'm', { d: 5, shadow: 'sh' })) +
        g('d2 up t2', tile(136, 76, 48, 'users', 'v', { d: 5, shadow: 'sh' })) +
        g('d3', g('fl', g('pp t3', badge(100, 76, 16, 'link', 'b')))) +
        chip(100, 140, 'check', 'm', 'fl2', 13),
    ),

  convert: () =>
    scene(
      'convert',
      g(
        'd1 up',
        slab(30, 56, 140, 96, 16, { paint: 'f', d: 5 }) +
          rect(46, 72, 70, 8, 4, ink) +
          rect(46, 90, 108, 18, 6, '#f3f6fd', 'stroke="#e1e7f3"') +
          text(54, 102.5, 8.5, 'you@email.com', { w: 550, c: soft }) +
          button(46, 116, 108, 22, 'Send enquiry', { paint: 'm', size: 9 }),
      ) +
        g('d2', cursor(146, 130)) +
        chip(158, 52, 'send', 'b'),
    ),

  design: () =>
    scene(
      'design',
      g(
        'd1 up',
        slab(26, 40, 148, 120, 16, { paint: 'f', d: 5 }) +
          `<path class="dr t1" pathLength="1" d="M46 130C70 70 120 150 154 68" stroke="${url('g')}" stroke-width="5" stroke-linecap="round"/>` +
          `<path d="M46 130L70 92M154 68L128 104" stroke="${col.indigo}" stroke-width="1.5"/>` +
          rect(42, 126, 8, 8, 2, '#fff', `stroke="${col.indigo}" stroke-width="2"`) +
          rect(150, 64, 8, 8, 2, '#fff', `stroke="${col.indigo}" stroke-width="2"`) +
          circ(70, 92, 4, col.indigo) +
          circ(128, 104, 4, col.indigo),
      ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t3',
              at(
                118,
                128,
                slab(0, 0, 66, 30, 12, { paint: 'f', d: 3 }) +
                  [col.indigo, col.violet, col.mint, col.amber]
                    .map((c, i) => circ(14 + i * 13, 15, 5.5, c))
                    .join(''),
              ),
            ),
          ),
        ) +
        g(
          'd3',
          g(
            'fl2',
            g(
              'pp t2',
              at(
                30,
                28,
                `<path d="M4 34l6-14 14-14 8 8-14 14z" fill="${url('a')}"/><path d="M4 34l6-14 8 8z" fill="#f4d3a0"/><path d="M4 34l2.6-6 3.4 3.4z" fill="${ink}"/>`,
              ),
            ),
          ),
        ),
    ),

  discover: () =>
    scene(
      'discover',
      g(
        'd1 up',
        slab(34, 44, 112, 120, 14, { paint: 'f', d: 5 }) +
          rect(48, 60, 50, 7, 3.5, ink) +
          lines(48, 76, 82, 3, { gap: 10, h: 5 }) +
          rect(48, 110, 84, 36, 8, '#eef3ff'),
      ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'pp t2',
              `<path d="M140 130l26 26" stroke="${ink}" stroke-width="12" stroke-linecap="round"/>` +
                circ(118, 108, 32, '#c2cdea') +
                circ(116, 104, 32, url('f')) +
                circ(116, 104, 24, '#bfe3ff', 'opacity=".55"') +
                `<path d="M100 92a18 18 0 0 1 16-8" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` +
                circ(116, 104, 24, 'none', `stroke="${ink}" stroke-width="5"`),
            ),
          ),
          `filter="${url('s2')}"`,
        ),
    ),

  launch: () => objects.rocket('launch'),

  rocket: (name = 'rocket') =>
    scene(
      name,
      g(
        'd1',
        `<path d="M30 150c10-14 30-14 40 0 6-8 22-8 28 2H22c0-2 2-2 8-2z" fill="#fff" opacity=".9"/><path d="M118 160c8-12 26-12 34 0 6-6 18-6 22 2h-60z" fill="#fff" opacity=".9"/>`,
      ) +
        g(
          'd2',
          g(
            'fl',
            g(
              'up',
              `<path d="M88 124h24l-12 40z" fill="${url('a')}" class="fm"/>` +
                `<path d="M94 124h12l-6 20z" fill="#fff6c8"/>` +
                `<path d="M76 102L56 130l22-4z" fill="${url('v')}"/>` +
                `<path d="M124 102l20 28-22-4z" fill="#4a2fb0"/>` +
                `<path d="M100 24C124 42 130 78 124 124H76C70 78 76 42 100 24z" fill="${url('f')}" stroke="#d3dbee"/>` +
                `<path d="M100 24C124 42 130 78 124 124H100z" fill="#0b1430" opacity=".08"/>` +
                `<path d="M100 24C110 32 116 42 119 52H81C84 42 90 32 100 24z" fill="${url('r')}"/>` +
                circ(100, 78, 15, '#26355f') +
                circ(100, 78, 11, url('s')) +
                `<path d="M94 72a8 8 0 0 1 8-3" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>` +
                rect(84, 116, 32, 8, 3, '#c2cdea'),
              '',
            ),
          ),
          `filter="${url('sh')}"`,
        ) +
        `<style>.ax-${name} .fm{transform-box:fill-box;transform-origin:center top;animation:ax-fm .25s ease-in-out infinite alternate}@keyframes ax-fm{to{transform:scaleY(1.25)}}</style>` +
        chip(152, 54, 'check', 'm'),
    ),

  plan: () =>
    scene(
      'plan',
      g(
        'd1 up',
        slab(42, 38, 116, 132, 14, { paint: 'f', d: 5 }) +
          rect(76, 30, 48, 18, 6, url('n')) +
          circ(100, 34, 3, '#fff', 'opacity=".5"') +
          ['', '', '', '']
            .map((_, i) =>
              g(
                `pp t${i + 2}`,
                tickRow(56, 70 + i * 24, '', { on: i < 3, w: [64, 52, 70, 48][i] }),
              ),
            )
            .join(''),
      ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'pp t3',
              at(
                136,
                110,
                `<path d="M6 54L0 60l2-10L36 16l8 8z" fill="${url('a')}"/><path d="M36 16l6-6 8 8-6 6z" fill="${url('r')}"/>`,
              ),
            ),
          ),
        ),
    ),

  platform: () =>
    scene(
      'platform',
      g(
        'd1',
        [2, 1, 0]
          .map((i) => {
            const [top, left, right] = [
              ['#9cb2ff', '#3355dd', '#2643b5'],
              ['#c2b3ff', '#6a4ee0', '#5238bd'],
              ['#8ff0c8', '#1d9e62', '#157a4b'],
            ][i];
            return g(
              ['fl', 'fl2', 'fl3'][i],
              g(`up t${3 - i}`, iso(100, 44 + i * 30, 66, 66, 14, top, left, right)),
            );
          })
          .join(''),
      ) + chip(160, 60, 'grid', 'b'),
    ),

  proposal: () =>
    scene(
      'proposal',
      g(
        'd1 up',
        g(
          '',
          slab(46, 30, 108, 138, 12, { paint: 'f', d: 5 }) +
            rect(60, 46, 46, 8, 4, ink) +
            lines(60, 64, 80, 4, { gap: 10, h: 5 }) +
            rect(60, 110, 80, 22, 6, '#eef3ff') +
            rect(66, 118, 36, 6, 3, col.indigo) +
            `<path d="M62 152c8-10 12 4 20-4s8 6 16-2" stroke="${ink}" stroke-width="2" stroke-linecap="round" class="dr t3" pathLength="1"/>`,
          'transform="rotate(-3 100 100)"',
        ),
      ) + chip(150, 140, 'check', 'm', 'fl', 17),
    ),

  search: () =>
    scene(
      'search',
      g(
        'd1 up',
        slab(22, 46, 156, 34, 17, { paint: 'f', d: 4 }) +
          icon('search', 34, 54, 18, soft, 2.4) +
          rect(60, 59, 70, 7, 3.5, '#c3cde3') +
          rect(134, 56, 1.6, 13, 1, ink, 'class="bk"') +
          slab(22, 94, 156, 70, 14, { paint: 'f', d: 4 }) +
          rect(34, 106, 50, 5, 2.5, col.mint) +
          rect(34, 116, 104, 8, 4, col.indigo) +
          lines(34, 132, 128, 2, { gap: 10, h: 5 }),
      ) + chip(168, 100, 'star', 'a', 'fl', 14),
    ),
};
