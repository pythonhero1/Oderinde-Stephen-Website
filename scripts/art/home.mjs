// Homepage scenes: hero tabs (520 × 380), service tiles, audience tabs, globe, closing CTA and
// the video poster. Anything that looks like data is generic and has no figures.
import {
  at,
  avatar,
  badge,
  bars,
  browser,
  button,
  cards,
  chart,
  circ,
  col,
  cursor,
  dots,
  floor,
  g,
  glow,
  icon,
  iconFill,
  ink,
  iso,
  laptop,
  lines,
  note,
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
import { arcPath, graticule, landDots, projector } from './globe.mjs';

const pane = (x, y, w, h, title, body = '', { paint = 'f', d = 4, shadow = 's2' } = {}) =>
  slab(x, y, w, h, 12, { paint, d, shadow }) +
  (title
    ? text(x + 12, y + 20, 9, title, { w: 750, c: paint === 'n' ? '#8fa0c4' : soft, ls: '.08em' })
    : '') +
  body;
const mono = (x, y, mark, paint, s = 26) =>
  slab(x, y, s, s, s * 0.3, { paint, d: 2, shadow: '' }) +
  text(x + s / 2, y + s / 2 + 4, mark.length > 1 ? 9 : 12, mark, {
    w: 800,
    c: '#fff',
    a: 'middle',
  });

export const hero = {
  // Designing the page: canvas with a selected section, palette and type, and a review comment.
  design: () =>
    svg(
      'design',
      520,
      380,
      g('d1', dots(0, 0, 520, 380, 0) + glow(250, 190, 200)) +
        g(
          'd1 up',
          slab(28, 46, 46, 300, 14, { paint: 'n', d: 4 }) +
            ['pen', 'grid', 'layers', 'eye', 'gear']
              .map(
                (name, i) =>
                  (i === 0 ? rect(36, 58, 30, 30, 9, col.indigo) : '') +
                  icon(name, 42, 64 + i * 42, 18, i === 0 ? '#fff' : '#8fa0c4', 2),
              )
              .join(''),
        ) +
        g(
          'd1 up t1',
          slab(88, 28, 286, 330, 16, { paint: 'f', d: 5 }) +
            rect(108, 48, 14, 14, 4, url('g')) +
            text(128, 59, 9, 'Brightside', { w: 750 }) +
            rect(268, 52, 24, 5, 2.5, '#c3cde3') +
            rect(298, 52, 24, 5, 2.5, '#c3cde3') +
            rect(330, 47, 30, 15, 7.5, ink) +
            g('wp t2', rect(108, 84, 156, 14, 5, ink)) +
            g('wp t3', rect(108, 104, 112, 14, 5, url('b'))) +
            lines(108, 128, 140, 2, { gap: 10, h: 5 }) +
            button(108, 152, 82, 24, 'Book a visit', { size: 9 }) +
            rect(196, 152, 70, 24, 12, '#fff', 'stroke="#cfd8ec"') +
            text(231, 167.5, 9, 'Our work', { w: 700, c: ink, a: 'middle' }) +
            photo(276, 82, 84, 96, 'land') +
            `<rect x="102" y="196" width="264" height="74" stroke="${col.indigo}" stroke-width="1.6" stroke-dasharray="5 4" rx="4"/>` +
            cards(108, 204, 252, 3, { h: 58 }) +
            [
              [102, 196],
              [366, 196],
              [102, 270],
              [366, 270],
            ]
              .map(([x, y]) =>
                rect(x - 4, y - 4, 8, 8, 2, '#fff', `stroke="${col.indigo}" stroke-width="1.6"`),
              )
              .join('') +
            pill(102, 178, 'Services · 3 cards', { bg: col.indigo, c: '#fff', size: 8 }) +
            lines(108, 290, 252, 3, { gap: 12, h: 6 }) +
            rect(108, 330, 100, 10, 5, '#e3e9f6'),
        ) +
        g('d1', at(0, 0, cursor(330, 246))) +
        g(
          'd2',
          g(
            'fl2',
            g(
              'hv pp t3',
              pane(
                388,
                40,
                112,
                128,
                'PALETTE',
                [col.blue, col.violet, '#61e3ba', ink, '#f4f6fb', col.amber]
                  .map((c, i) =>
                    circ(
                      408 + (i % 3) * 34,
                      80 + Math.floor(i / 3) * 28,
                      11,
                      c,
                      c === '#f4f6fb' ? 'stroke="#d3dbee"' : '',
                    ),
                  )
                  .join('') +
                  circ(408, 80, 15, 'none', `stroke="${col.blue}" stroke-width="2"`) +
                  text(400, 152, 30, 'Aa', { w: 750 }) +
                  rect(450, 134, 38, 5, 2.5, '#c3cde3') +
                  rect(450, 145, 28, 5, 2.5, '#dde5f4'),
              ),
            ),
          ),
        ) +
        g(
          'd2',
          g(
            'fl',
            g(
              'hv pp t4',
              pane(
                388,
                184,
                112,
                74,
                'GRID',
                [0, 1, 2, 3]
                  .map((i) =>
                    rect(
                      400 + i * 23,
                      210,
                      19,
                      34,
                      4,
                      i === 1 ? col.indigo : '#dde5f4',
                      i === 1 ? 'opacity=".35"' : '',
                    ),
                  )
                  .join(''),
                { paint: 'f' },
              ),
            ),
          ),
        ) +
        g(
          'd3',
          g(
            'fl3',
            g(
              'hv pp t6',
              slab(380, 276, 128, 70, 14, { paint: 'f', d: 4 }) +
                avatar(400, 298, 11, 1) +
                text(418, 295, 9.5, 'Client', { w: 750 }) +
                text(418, 307, 8.5, 'Comment', { w: 500, c: soft }) +
                rect(392, 318, 104, 18, 9, '#eef3ff') +
                text(400, 330.5, 8.5, 'Love this layout', { w: 600, c: col.indigo }),
            ),
          ),
        ),
    ),

  // Building it: code on the left, the live preview and editable content on the right.
  build: () =>
    svg(
      'build',
      520,
      380,
      g('d1', dots(0, 0, 520, 380, 0) + glow(260, 200, 200)) +
        g(
          'd1 up',
          slab(26, 34, 230, 300, 16, { paint: 'n', d: 5 }) +
            circ(44, 52, 4, '#ff6b6b') +
            circ(57, 52, 4, '#ffc145') +
            circ(70, 52, 4, '#3ccf8e') +
            text(90, 55.5, 9, 'index.astro', { w: 600, c: '#8fa0c4' }) +
            [
              [0, ['#c792ea', 36], ['#82aaff', 50]],
              [1, ['#89ddff', 22], ['#c3e88d', 70], ['#89ddff', 14]],
              [2, ['#89ddff', 22], ['#ffcb6b', 44], ['#c3e88d', 52]],
              [2, ['#89ddff', 22], ['#ffcb6b', 34], ['#c3e88d', 64]],
              [1, ['#89ddff', 30]],
              [1, ['#89ddff', 22], ['#f78c6c', 60]],
              [2, ['#89ddff', 22], ['#c3e88d', 84]],
              [2, ['#8fa0c4', 104]],
              [1, ['#89ddff', 28]],
              [0, ['#c792ea', 30], ['#82aaff', 40]],
              [1, ['#89ddff', 22], ['#ffcb6b', 50], ['#c3e88d', 40]],
              [1, ['#89ddff', 26]],
            ]
              .map(([indent, ...parts], row) => {
                let x = 62 + indent * 14;
                const y = 78 + row * 19;
                return (
                  text(40, y + 6, 8, String(row + 1), { w: 500, c: '#4b5a85' }) +
                  g(
                    `wp t${(row % 6) + 1}`,
                    parts
                      .map(([c, w]) => {
                        const out = rect(x, y, w, 7, 3.5, c, 'opacity=".9"');
                        x += w + 6;
                        return out;
                      })
                      .join(''),
                  )
                );
              })
              .join('') +
            rect(62, 306, 1.8, 12, 1, '#fff', 'class="bk"'),
        ) +
        g(
          'd2 up t2',
          browser(232, 70, 262, 196, { url: 'preview.yourbusiness.com', d: 5 }) +
            site({ x: 232, y: 104, w: 262, h: 162 }),
        ) +
        g(
          'd3',
          g(
            'fl2',
            g(
              'hv pp t4',
              slab(280, 280, 214, 76, 14, { paint: 'f', d: 4 }) +
                text(296, 302, 10.5, 'Edit your content', { w: 750 }) +
                text(296, 324, 9.5, 'Opening hours', { w: 600, c: soft }) +
                toggle(452, 312, true) +
                text(296, 344, 9.5, 'Booking form', { w: 600, c: soft }) +
                toggle(452, 333, true, col.indigo),
            ),
          ),
        ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t5',
              at(
                392,
                22,
                slab(0, 0, 112, 34, 17, { paint: 'f', d: 3 }) +
                  mono(5, 4, 'W', 'b') +
                  mono(35, 4, 'S', 'm') +
                  mono(65, 4, 'F', 'v') +
                  text(98, 21.5, 9, '+8', { w: 750, c: soft, a: 'middle' }),
              ),
            ),
          ),
        ),
    ),

  // Launching: every check ticked, a speed gauge and the go-live switch.
  launch: () =>
    svg(
      'launch',
      520,
      380,
      g('d1', dots(0, 0, 520, 380, 0) + glow(260, 200, 200) + glow(400, 300, 120, 'hm')) +
        g(
          'd1 up',
          slab(30, 34, 226, 312, 18, { paint: 'f', d: 6 }) +
            tile(48, 52, 34, 'rocket', 'b', { d: 3, shadow: '' }) +
            text(92, 66, 13, 'Launch checks', { w: 750 }) +
            text(92, 81, 9.5, 'Tested before go-live', { w: 500, c: soft }) +
            [
              'Mobile layouts',
              'Page speed',
              'Forms deliver',
              'Tracking set up',
              'Search setup',
              'Redirects mapped',
            ]
              .map(
                (label, i) =>
                  rect(46, 102 + i * 38, 194, 30, 10, i % 2 ? '#fff' : '#f6f8fe') +
                  g(`pp t${i + 2}`, tickRow(56, 117 + i * 38, label, { size: 11 })),
              )
              .join(''),
        ) +
        g(
          'd2 up t2',
          slab(272, 34, 218, 150, 18, { paint: 'f', d: 5 }) +
            text(290, 58, 11, 'Speed check', { w: 750 }) +
            pill(420, 46, 'Passed', { bg: '#e9faf2', c: '#1d7a4c', size: 8.5, dot: col.mint }) +
            `<path d="M314 160a67 67 0 0 1 134 0" stroke="#e6ecf7" stroke-width="16" stroke-linecap="round"/>` +
            `<path class="dr t4" pathLength="1" d="M314 160a67 67 0 0 1 134 0" stroke="${url('m')}" stroke-width="16" stroke-linecap="round" style="stroke-dasharray:.86 1"/>` +
            g(
              '',
              `<path d="M378 160l52-36 3 4-50 38z" fill="${ink}"/>`,
              'style="transform-box:view-box;transform-origin:381px 161px" class="nd"',
            ) +
            circ(381, 161, 9, url('n')) +
            `<style>.ax-launch .nd{animation:ax-nd 2.2s .4s cubic-bezier(.2,.7,.2,1) both}@keyframes ax-nd{from{transform:rotate(-150deg)}}</style>`,
        ) +
        g(
          'd2',
          g(
            'fl3',
            g(
              'hv up t4',
              phone(
                278,
                196,
                86,
                168,
                (s) =>
                  rect(s.x, s.y, s.w, s.h, 0, '#f7f9ff') +
                  rect(s.x + 10, s.y + 30, 40, 7, 3.5, ink) +
                  rect(s.x + 10, s.y + 42, 54, 7, 3.5, url('b')) +
                  photo(s.x + 10, s.y + 58, s.w - 20, 44, 'land') +
                  button(s.x + 10, s.y + 110, 50, 16, '', {}),
              ),
            ),
          ),
        ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t6',
              slab(376, 214, 126, 112, 18, { paint: 'n', d: 5 }) +
                text(392, 238, 9, 'STATUS', { w: 750, c: '#8fa0c4', ls: '.1em' }) +
                circ(400, 266, 10, '#61e3ba', 'class="pl"') +
                circ(400, 266, 6, '#61e3ba') +
                text(418, 271, 17, 'Live', { w: 800, c: '#fff' }) +
                button(392, 288, 94, 24, 'Go live', { paint: 'm', size: 9.5 }),
            ),
          ),
        ),
    ),

  // Growing: found in search, cited in an AI answer, and enquiries arriving.
  grow: () =>
    svg(
      'grow',
      520,
      380,
      g('d1', dots(0, 0, 520, 380, 0) + glow(260, 190, 200)) +
        g(
          'd1 up',
          slab(26, 30, 280, 156, 16, { paint: 'f', d: 5 }) +
            rect(42, 46, 248, 30, 15, '#f3f6fd', 'stroke="#e1e7f3"') +
            icon('search', 54, 52, 18, soft, 2.2) +
            text(80, 65, 10.5, 'website designer near me', { w: 550, c: soft }) +
            g(
              'pp t2',
              rect(42, 88, 248, 84, 12, '#f5f9ff', `stroke="${col.indigo}" stroke-opacity=".35"`) +
                circ(60, 106, 9, url('g')) +
                text(76, 104, 9, 'yourbusiness.com', { w: 650, c: ink }) +
                text(76, 115, 8, 'yourbusiness.com › services', { w: 500, c: soft }) +
                text(54, 136, 12, 'Websites that bring enquiries', { w: 700, c: '#1f46d8' }) +
                lines(54, 146, 214, 2, { gap: 9, h: 4.5 }),
            ),
        ) +
        g(
          'd2 up t3',
          slab(220, 152, 274, 122, 16, { paint: 'n', d: 5 }) +
            rect(236, 168, 70, 20, 10, 'rgba(255,255,255,.1)') +
            icon('spark', 241, 171, 14, '#61e3ba', 2.4) +
            text(259, 181.5, 9, 'AI answer', { w: 750, c: '#fff' }) +
            lines(236, 200, 236, 3, { gap: 11, h: 5, c: '#33426d' }) +
            pill(236, 238, 'Source: yourbusiness.com', {
              bg: 'rgba(97,227,186,.16)',
              c: '#61e3ba',
              size: 8.5,
              dot: '#61e3ba',
            }),
        ) +
        g(
          'd1 up t4',
          slab(26, 204, 180, 146, 16, { paint: 'f', d: 5 }) +
            text(42, 226, 10.5, 'Enquiries', { w: 750 }) +
            chart(42, 248, 148, 80, [0.1, 0.2, 0.18, 0.4, 0.5, 0.48, 0.75, 0.9], { delay: 't5' }),
        ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t6',
              note(236, 296, 'New enquiry', 'From your contact page', { icon: 'mail', paint: 'b' }),
            ),
          ),
        ),
    ),
};

export const bento = {
  // 01 · Websites (340 × 170)
  websites: () =>
    svg(
      'websites',
      340,
      170,
      floor(150, 160, 120, 8) +
        g(
          'd1 up',
          laptop(60, 14, 186, (s) => site(s, { compact: false })),
        ) +
        g(
          'd2',
          g(
            'fl2',
            g(
              'up t2',
              phone(242, 52, 58, 110, (s) => site(s, { compact: true })),
            ),
          ),
        ) +
        g(
          'd3',
          g('fl', g('hv pp t4', note(188, 4, 'New enquiry', '', { icon: 'mail', paint: 'b' }))),
        ),
    ),

  // 02 · E-commerce (300 × 170), shown on a dark tile.
  store: () =>
    svg(
      'store',
      300,
      170,
      g(
        'd1 up',
        slab(30, 14, 140, 146, 16, { paint: 'f', d: 5 }) +
          photo(42, 26, 116, 72, 'product') +
          rect(42, 106, 70, 7, 3.5, ink) +
          text(42, 128, 11, '£24.00', { w: 800, c: col.indigo }) +
          button(42, 136, 116, 18, 'Add to basket', { size: 8 }),
      ) +
        g('d1', cursor(140, 144, { click: true })) +
        g(
          'd2',
          g(
            'fl2',
            g(
              'hv pp t3',
              at(
                176,
                26,
                g(
                  '',
                  slab(0, 0, 112, 70, 12, { paint: 'v', d: 4 }) +
                    rect(2, 2, 108, 30, 10, url('gl'), 'opacity=".35"') +
                    rect(12, 14, 18, 13, 3, '#ffd77e') +
                    icon('wifi', 86, 12, 14, '#fff', 2) +
                    text(12, 48, 8.5, '•••• •••• 4242', { w: 700, c: '#fff' }) +
                    text(12, 61, 7, 'CARD HOLDER', { w: 600, c: '#fff', o: 0.7 }),
                  'transform="rotate(6 56 35)"',
                ),
              ),
            ),
          ),
        ) +
        g(
          'd3',
          g('fl', g('hv pp t5', note(158, 112, 'Order paid', '', { icon: 'check', paint: 'm' }))),
        ),
    ),

  // 03 · Redesign (260 × 130)
  redesign: () =>
    svg(
      'redesign',
      260,
      130,
      g(
        'd1 up',
        slab(14, 22, 100, 86, 12, { paint: 'p', d: 4 }) +
          rect(26, 36, 50, 7, 3.5, '#b6bfd0') +
          lines(26, 50, 76, 2, { gap: 9, c: '#d5dbe6' }) +
          rect(26, 72, 76, 26, 5, '#e3e7ef'),
      ) +
        g(
          'd2',
          `<path d="M118 66h20" stroke="${col.indigo}" stroke-width="3" class="fw" stroke-linecap="round"/>` +
            badge(128, 66, 12, 'arrow', 'b'),
        ) +
        g(
          'd2 up t2',
          slab(144, 10, 104, 110, 14, { paint: 'f', d: 5 }) +
            rect(156, 22, 10, 10, 3, url('g')) +
            rect(156, 40, 64, 8, 4, ink) +
            rect(156, 52, 48, 8, 4, url('v')) +
            photo(156, 68, 80, 30, 'land') +
            button(156, 102, 44, 12, '', { size: 6 }),
        ) +
        g('d3', g('fl', g('pp t4', badge(240, 14, 11, 'spark', 'v')))),
    ),

  // 04 · Automation (260 × 130)
  systems: () => {
    const apps = [
      ['cal', 'r', 22, 14],
      ['users', 'v', 22, 78],
      ['mail', 'm', 200, 14],
      ['card', 'a', 200, 78],
    ];
    return svg(
      'systems',
      260,
      130,
      g(
        'd1',
        apps
          .map(([, , x, y], i) => {
            const d = `M${x + 19} ${y + 19}C${x < 100 ? 90 : 170} ${y + 19} ${x < 100 ? 100 : 160} 65 130 65`;
            return `<path d="${d}" stroke="#d3ddf5" stroke-width="3"/><path class="fw" d="${d}" stroke="${col.indigo}" stroke-width="2.5" stroke-linecap="round" style="animation-delay:-${i * 0.25}s"/>`;
          })
          .join(''),
      ) +
        apps
          .map(([name, paint, x, y], i) =>
            g(
              'd2',
              g(['fl', 'fl2', 'fl3', 'fl'][i], g(`hv pp t${i + 1}`, tile(x, y, 38, name, paint))),
            ),
          )
          .join('') +
        g(
          'd1 pp',
          g(
            '',
            circ(130, 70, 30, '#c2cdea') +
              circ(130, 65, 30, url('b')) +
              `<ellipse cx="130" cy="52" rx="18" ry="9" fill="#fff" opacity=".25"/>` +
              icon('bolt', 116, 51, 28, '#fff', 2.4),
            `filter="${url('sh')}"`,
          ),
        ),
    );
  },

  // 05 · White label (260 × 130)
  whitelabel: () =>
    svg(
      'whitelabel',
      260,
      130,
      g(
        'd1 up',
        slab(14, 14, 128, 100, 14, { paint: 'n', d: 5 }) +
          rect(26, 28, 34, 6, 3, '#61e3ba') +
          rect(26, 42, 92, 6, 3, '#34426e') +
          rect(26, 54, 74, 6, 3, '#34426e') +
          rect(26, 70, 104, 30, 6, '#16224a') +
          `<rect x="24" y="68" width="108" height="34" rx="7" stroke="${col.indigo}" stroke-dasharray="4 3"/>`,
      ) +
        g(
          'd2 up t2',
          slab(110, 34, 136, 84, 14, { paint: 'f', d: 5 }) +
            rect(122, 46, 14, 14, 4, url('a')) +
            text(142, 57, 9, 'YOUR BRAND', { w: 800, ls: '.06em' }) +
            rect(122, 70, 96, 7, 3.5, ink) +
            lines(122, 84, 100, 2, { gap: 9, h: 4.5 }) +
            button(122, 100, 48, 12, '', { paint: 'a' }),
        ) +
        g('d3', g('fl', g('pp t4', badge(232, 28, 12, 'tag', 'v')))),
    ),

  // 06 · Platforms (200 × 200): one hub and the platforms around it.
  platforms: () => {
    const marks = [
      ['W', 'b'],
      ['S', 'm'],
      ['Wx', 'n'],
      ['F', 'v'],
      ['Sq', 'n'],
      ['Wc', 'v'],
    ];
    return svg(
      'platforms',
      200,
      200,
      glow(100, 100, 90) +
        circ(100, 100, 78, 'none', 'stroke="#c9d5f3" stroke-dasharray="3 6"') +
        circ(100, 100, 50, 'none', 'stroke="#dfe6fb"') +
        floor(100, 160, 46, 8) +
        g(
          'sp',
          marks
            .map(([mark, paint], i) => {
              const a = (i / marks.length) * Math.PI * 2 - Math.PI / 2;
              const x = 100 + Math.cos(a) * 78 - 15;
              const y = 100 + Math.sin(a) * 78 - 15;
              return g(
                '',
                slab(x, y, 30, 30, 9, { paint, d: 3, shadow: 's2' }) +
                  text(x + 15, y + 19.5, mark.length > 1 ? 10 : 13, mark, {
                    w: 800,
                    c: '#fff',
                    a: 'middle',
                  }),
              );
            })
            .join(''),
          'style="animation-duration:40s"',
        ) +
        g('d2 pp', iso(100, 86, 38, 38, 14, '#9cb2ff', '#3355dd', '#2643b5')) +
        g('d3', g('fl', g('pp t2', badge(100, 84, 16, 'check', 'm')))),
    );
  },

  // 07 · Care (200 × 200): a health ring that keeps going, with a shield.
  care: () =>
    svg(
      'care',
      200,
      200,
      glow(100, 100, 90, 'hm') +
        floor(100, 178, 60, 8) +
        g(
          'd1',
          `<circle cx="100" cy="100" r="70" stroke="#e3e9f6" stroke-width="14"/>` +
            `<circle class="dr" pathLength="1" cx="100" cy="100" r="70" stroke="${url('m')}" stroke-width="14" stroke-linecap="round" transform="rotate(-90 100 100)" style="stroke-dasharray:.9 1"/>` +
            circ(100, 30, 7, '#fff', `stroke="${col.mint}" stroke-width="4" class="pl"`),
        ) +
        g(
          'd2 pp t1',
          g(
            '',
            `<path d="M100 54l34 14v26c0 22-14 38-34 46-20-8-34-24-34-46V68z" fill="#137347" transform="translate(0 6)"/>` +
              `<path d="M100 54l34 14v26c0 22-14 38-34 46-20-8-34-24-34-46V68z" fill="${url('m')}"/>` +
              `<path d="M100 54l34 14v26c0 10-3 19-8 26L100 54z" fill="#fff" opacity=".12"/>` +
              `<path class="dr t3" pathLength="1" d="M86 98l10 10 20-22" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
            `filter="${url('sh')}"`,
          ),
        ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t4',
              at(
                132,
                22,
                slab(0, 0, 60, 26, 13, { paint: 'f', d: 3 }) +
                  circ(14, 13, 5, col.mint, 'class="pl"') +
                  text(24, 17, 9, 'Online', { w: 750 }),
              ),
            ),
          ),
        ) +
        g('d3', g('fl2', g('pp t5', badge(36, 150, 14, 'refresh', 'b')))),
    ),

  // 08 · Search and AI answers (420 × 220)
  search: () =>
    svg(
      'search',
      420,
      220,
      g('d1', glow(210, 110, 150)) +
        floor(200, 208, 170, 10) +
        g(
          'd1 up',
          slab(20, 18, 236, 176, 16, { paint: 'f', d: 5 }) +
            rect(34, 32, 208, 26, 13, '#f3f6fd', 'stroke="#e1e7f3"') +
            icon('search', 44, 37, 16, soft, 2.2) +
            rect(66, 42, 90, 6, 3, '#c3cde3') +
            g(
              'pp t2',
              rect(34, 70, 208, 56, 10, '#f5f9ff', `stroke="${col.indigo}" stroke-opacity=".35"`) +
                circ(48, 84, 7, url('g')) +
                rect(60, 81, 70, 6, 3, '#c3cde3') +
                rect(46, 98, 150, 8, 4, '#1f46d8') +
                rect(46, 112, 120, 5, 2.5, '#d5def2'),
            ) +
            rect(34, 136, 208, 44, 10, '#fff', 'stroke="#eef2f9"') +
            rect(46, 148, 130, 7, 3.5, '#9fb3e8') +
            rect(46, 162, 100, 5, 2.5, '#e1e7f3'),
        ) +
        g(
          'd2 up t3',
          slab(214, 66, 186, 120, 16, { paint: 'n', d: 5 }) +
            icon('spark', 228, 80, 14, '#61e3ba', 2.4) +
            text(248, 91, 9, 'AI ANSWER', { w: 800, c: '#fff', ls: '.08em' }) +
            lines(228, 106, 156, 3, { gap: 11, h: 5, c: '#33426d' }) +
            pill(228, 146, 'Cites yourbusiness.com', {
              bg: 'rgba(97,227,186,.16)',
              c: '#61e3ba',
              size: 8.5,
              dot: '#61e3ba',
            }),
        ) +
        g(
          'd1',
          `<path class="fw" d="M200 100C214 100 210 128 230 150" stroke="${col.mint}" stroke-width="2.2" stroke-linecap="round"/>`,
        ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t5',
              slab(296, 6, 112, 46, 12, { paint: 'f', d: 3 }) +
                text(308, 24, 8.5, '{ "@type":', { w: 700, c: col.violet }) +
                text(308, 38, 8.5, '"LocalBusiness" }', { w: 700, c: col.mint }),
            ),
          ),
        ),
    ),
};

export const audience = {
  // Business owners: a service site bringing in enquiries and bookings.
  owners: () =>
    svg(
      'owners',
      360,
      300,
      g('d1', glow(180, 150, 150)) +
        floor(160, 262, 140, 10) +
        g(
          'd1 up',
          browser(20, 26, 250, 210, { url: 'yourbusiness.com' }) +
            site({ x: 20, y: 60, w: 250, h: 176 }),
        ) +
        g(
          'd2',
          g(
            'fl',
            g(
              'hv pp t3',
              note(168, 170, 'New booking', 'Tuesday, 10:00', { icon: 'cal', paint: 'r' }),
            ),
          ),
        ) +
        g(
          'd3',
          g(
            'fl2',
            g(
              'hv pp t5',
              note(150, 232, 'Quote request', 'From your service page', {
                icon: 'mail',
                paint: 'b',
              }),
            ),
          ),
        ),
    ),

  // Individuals and creators: a personal site with their photo, work and a sign-up.
  creators: () =>
    svg(
      'creators',
      360,
      300,
      g('d1', glow(180, 150, 150)) +
        floor(150, 268, 120, 10) +
        g(
          'd1 up',
          slab(24, 22, 230, 236, 18, { paint: 'f', d: 6 }) +
            avatar(70, 72, 30, 2) +
            rect(112, 56, 100, 10, 5, ink) +
            rect(112, 72, 72, 8, 4, url('v')) +
            lines(112, 88, 120, 1, { h: 5 }) +
            [0, 1, 2]
              .map((i) => photo(40 + i * 66, 116, 58, 58, ['land', 'product', 'person'][i]))
              .join('') +
            rect(40, 188, 128, 24, 12, '#f3f6fd', 'stroke="#e1e7f3"') +
            text(52, 203.5, 9, 'you@email.com', { w: 550, c: soft }) +
            button(174, 188, 64, 24, 'Join', { paint: 'v', size: 9.5 }) +
            lines(40, 228, 190, 2, { gap: 10, h: 5 }),
        ) +
        g(
          'd2',
          g(
            'fl',
            g(
              'hv pp t3',
              at(
                232,
                34,
                slab(0, 0, 108, 46, 14, { paint: 'f', d: 4 }) +
                  iconFill('heart', 12, 12, 22, col.rose) +
                  rect(42, 14, 50, 7, 3.5, ink) +
                  rect(42, 27, 34, 6, 3, '#c3cde3'),
              ),
            ),
          ),
        ) +
        g(
          'd3',
          g(
            'fl2',
            g(
              'hv pp t5',
              note(180, 210, 'New subscriber', 'Joined your list', { icon: 'user', paint: 'v' }),
            ),
          ),
        ),
    ),

  // Agencies: several client sites delivered under the agency's name.
  agencies: () =>
    svg(
      'agencies',
      360,
      300,
      g('d1', glow(180, 150, 150)) +
        floor(180, 270, 150, 12) +
        [0, 1, 2]
          .map((i) =>
            g(
              `d${i + 1} up t${i + 1}`,
              slab(30 + i * 52, 30 + i * 46, 200, 150, 16, { paint: 'f', d: 5 }) +
                rect(44 + i * 52, 44 + i * 46, 14, 14, 4, url(['a', 'm', 'b'][i])) +
                rect(64 + i * 52, 48 + i * 46, 50, 7, 3.5, ink) +
                rect(44 + i * 52, 72 + i * 46, 120, 9, 4.5, ink) +
                rect(44 + i * 52, 86 + i * 46, 84, 9, 4.5, url(['a', 'm', 'b'][i])) +
                photo(44 + i * 52, 104 + i * 46, 172, 62, ['land', 'product', 'land'][i]),
            ),
          )
          .join('') +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t4',
              note(16, 228, 'Delivered on time', 'Under your agency name', {
                icon: 'tag',
                paint: 'v',
              }),
            ),
          ),
        ),
    ),
};

// A globe drawn from real coastlines, centred on Europe. London is home; arcs fly to countries
// the owner has confirmed client work in (December 2026). Add a country only when the owner
// confirms it. The parts marked data-gl are redrawn each frame by WorldReach.astro so the globe
// turns like the Earth, with each flag appearing as its country comes round; this drawing is the
// still frame shown first and whenever motion is off.
const view = projector({ cx: 200, cy: 200, r: 140, lon0: 6, lat0: 34 });
const home = [-0.13, 51.51];
export const clientPlaces = [
  ['de', 11.6, 48.6],
  ['se', 16, 62.5],
  ['us', -98, 39],
  ['ca', -106, 57],
  ['au', 134, -25],
  ['it', 15.5, 40.4],
];
const star = (x, y, r, points = 5) =>
  `<path d="${Array.from({ length: points * 2 }, (_, i) => {
    const a = (Math.PI * i) / points - Math.PI / 2;
    const k = i % 2 ? r * 0.45 : r;
    return `${i ? 'L' : 'M'}${(x + k * Math.cos(a)).toFixed(2)} ${(y + k * Math.sin(a)).toFixed(2)}`;
  }).join('')}Z" fill="#fff"/>`;
const unionJack =
  '<rect x="-9" y="-9" width="18" height="18" fill="#012169"/>' +
  '<path d="M-9-9L9 9M9-9L-9 9" stroke="#fff" stroke-width="3.6"/>' +
  '<path d="M-9-9L9 9M9-9L-9 9" stroke="#c8102e" stroke-width="1.2"/>' +
  '<path d="M0-9V9M-9 0H9" stroke="#fff" stroke-width="5"/>' +
  '<path d="M0-9V9M-9 0H9" stroke="#c8102e" stroke-width="2.8"/>';
// Simplified flags, drawn in an 18 × 18 box and shown inside a circle.
const flags = {
  gb: unionJack,
  de:
    '<rect x="-9" y="-9" width="18" height="6" fill="#000"/>' +
    '<rect x="-9" y="-3" width="18" height="6" fill="#dd0000"/>' +
    '<rect x="-9" y="3" width="18" height="6" fill="#ffce00"/>',
  se:
    '<rect x="-9" y="-9" width="18" height="18" fill="#006aa7"/>' +
    '<rect x="-4.6" y="-9" width="3.2" height="18" fill="#fecc02"/>' +
    '<rect x="-9" y="-1.6" width="18" height="3.2" fill="#fecc02"/>',
  us:
    '<rect x="-9" y="-9" width="18" height="18" fill="#fff"/>' +
    Array.from(
      { length: 7 },
      (_, i) =>
        `<rect x="-9" y="${(-9 + i * 2 * (18 / 13)).toFixed(2)}" width="18" height="${(18 / 13).toFixed(2)}" fill="#b22234"/>`,
    ).join('') +
    '<rect x="-9" y="-9" width="9.6" height="9.7" fill="#3c3b6e"/>' +
    [-6.6, -4.2, -1.8]
      .flatMap((x) =>
        [-6.8, -4.4, -2].map((y) => `<circle cx="${x}" cy="${y}" r=".55" fill="#fff"/>`),
      )
      .join(''),
  ca:
    '<rect x="-9" y="-9" width="18" height="18" fill="#d52b1e"/>' +
    '<rect x="-4.6" y="-9" width="9.2" height="18" fill="#fff"/>' +
    '<path d="M0-4.6l.9 1.9 1.5-.6-.5 2.3 1.8-.7-.6 1.7.9.5-3 1 .3 1.5-1-.7V4.4h-.6V2.3l-1 .7.3-1.5-3-1 .9-.5-.6-1.7 1.8.7-.5-2.3 1.5.6z" fill="#d52b1e"/>',
  it:
    '<rect x="-9" y="-9" width="6" height="18" fill="#009246"/>' +
    '<rect x="-3" y="-9" width="6" height="18" fill="#fff"/>' +
    '<rect x="3" y="-9" width="6" height="18" fill="#ce2b37"/>',
  au:
    '<rect x="-9" y="-9" width="18" height="18" fill="#012169"/>' +
    `<g transform="translate(-4.5 -4.5) scale(.5)">${unionJack}</g>` +
    star(-4.5, 4.6, 1.8, 7) +
    star(4.6, -5, 0.95, 7) +
    star(2.2, -1.2, 0.95, 7) +
    star(6.6, -0.4, 0.95, 7) +
    star(4.6, 5.2, 0.95, 7) +
    star(5.8, 2, 0.5),
};
const flagBadge = (code) =>
  `<clipPath id="hgflag${code}"><circle r="9"/></clipPath>` +
  circ(0, 0, 11, '#fff') +
  `<g clip-path="url(#hgflag${code})">${flags[code]}</g>` +
  circ(0, 0, 9, 'none', 'stroke="#0b1430" stroke-opacity=".12"');
// Flags grow in as their country turns towards you and fade as it turns away.
const placeAt = ({ x, y, face }, size) => {
  const shown = Math.max(0, Math.min(1, (face - 0.05) * 6));
  return `data-size="${size}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(size * (0.55 + 0.45 * shown)).toFixed(2)})" style="opacity:${shown.toFixed(2)}"`;
};
export const world = {
  globe: () => {
    const [near, mid, far] = landDots(view, 1.75);
    const arcs = clientPlaces.map(
      ([, lon, lat], i) =>
        `<path class="fw" data-gl="arc" data-to="${lon} ${lat}" d="${arcPath(view, home, [lon, lat])}" stroke="#fff" stroke-opacity=".85" stroke-width="1.6" stroke-linecap="round" style="animation-delay:-${(i * 0.3).toFixed(1)}s"/>`,
    );
    const flagPins = clientPlaces.map(
      ([code, lon, lat]) =>
        `<g data-gl="flag" data-at="${lon} ${lat}" ${placeAt(view(lon, lat), 0.72)}>${flagBadge(code)}</g>`,
    );
    const dotsOf = (d, width, opacity) =>
      `<path data-gl="land" d="${d}" stroke="url(#hglobeld)" stroke-width="${width}" stroke-linecap="round" opacity="${opacity}"/>`;
    return svg(
      'globe',
      400,
      400,
      g(
        'd1',
        glow(200, 200, 190) +
          circ(200, 200, 176, 'none', 'stroke="#c9d5f3" stroke-dasharray="2 8" class="sp"'),
      ) +
        floor(200, 362, 120, 14) +
        `<radialGradient id="hglobeoc" cx=".38" cy=".32" r=".78"><stop stop-color="#3d6cf2"/><stop offset=".6" stop-color="#1c3cae"/><stop offset="1" stop-color="#0d1c5c"/></radialGradient>` +
        `<linearGradient id="hglobeld" x1="80" y1="60" x2="320" y2="340" gradientUnits="userSpaceOnUse"><stop stop-color="#b8ffe0"/><stop offset=".55" stop-color="#5ee0a6"/><stop offset="1" stop-color="#2fb36f"/></linearGradient>` +
        `<radialGradient id="hglobesh" cx=".68" cy=".7" r=".72"><stop offset=".5" stop-color="#050a1a" stop-opacity="0"/><stop offset="1" stop-color="#050a1a" stop-opacity=".5"/></radialGradient>` +
        `<radialGradient id="hglobehi" cx=".32" cy=".26" r=".42"><stop stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>` +
        `<radialGradient id="hglobeat" cx=".5" cy=".5" r=".5"><stop offset=".86" stop-color="#8fb0ff" stop-opacity="0"/><stop offset=".93" stop-color="#8fb0ff" stop-opacity=".45"/><stop offset="1" stop-color="#8fb0ff" stop-opacity="0"/></radialGradient>` +
        g(
          'd2',
          circ(200, 200, 162, 'url(#hglobeat)') +
            circ(200, 200, 140, 'url(#hglobeoc)') +
            `<path data-gl="grid" d="${graticule(view)}" stroke="#fff" stroke-opacity=".1" stroke-width=".8"/>` +
            dotsOf(far, 1.7, 0.5) +
            dotsOf(mid, 2.2, 0.8) +
            dotsOf(near, 2.6, 1) +
            circ(200, 200, 140, 'url(#hglobesh)') +
            circ(200, 200, 140, 'url(#hglobehi)') +
            circ(200, 200, 140, 'none', 'stroke="#fff" stroke-opacity=".18"') +
            arcs.join('') +
            flagPins.join('') +
            `<g data-gl="home" ${placeAt(view(...home), 0.85)}>` +
            circ(0, 0, 14, col.amber, 'class="rp"') +
            flagBadge('gb') +
            '</g>',
          `filter="${url('sh')}"`,
        ),
    );
  },

  // Closing CTA (400 × 320): your current site is reviewed and a written proposal comes back.
  cta: () =>
    svg(
      'cta',
      400,
      320,
      g('d1', glow(200, 160, 170) + glow(320, 260, 90, 'hm')) +
        floor(210, 300, 170, 12) +
        g(
          'd1 up',
          browser(16, 34, 200, 158, { url: 'yoursite.com' }) +
            site({ x: 16, y: 68, w: 200, h: 124 }, { compact: false }),
        ) +
        g(
          'd2',
          g(
            'fl3',
            g(
              'pp t2',
              `<path d="M188 150l24 24" stroke="${ink}" stroke-width="10" stroke-linecap="round"/>` +
                circ(168, 128, 30, '#c2cdea') +
                circ(166, 124, 30, url('f')) +
                circ(166, 124, 22, '#bfe3ff', 'opacity=".55"') +
                circ(166, 124, 22, 'none', `stroke="${ink}" stroke-width="5"`) +
                `<path d="M152 112a16 16 0 0 1 14-6" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
            ),
          ),
          `filter="${url('s2')}"`,
        ) +
        g(
          'd2 up t3',
          g(
            '',
            slab(214, 70, 166, 222, 16, { paint: 'f', d: 6 }) +
              tile(230, 86, 30, 'doc', 'b', { d: 2, shadow: '' }) +
              text(268, 100, 12, 'Your proposal', { w: 750 }) +
              text(268, 113, 9, 'Written for your site', { w: 500, c: soft }) +
              [
                ['What to keep', 'm'],
                ['What to change', 'b'],
                ['Fixed price', 'v'],
                ['Schedule', 'a'],
              ]
                .map(([label], i) =>
                  g(`pp t${i + 4}`, tickRow(230, 140 + i * 26, label, { size: 10.5 })),
                )
                .join('') +
              rect(230, 248, 134, 28, 10, '#eef3ff') +
              `<path class="dr t7" pathLength="1" d="M240 266c8-10 12 4 20-4s8 6 16-2 10 4 16 0" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>`,
            'transform="rotate(2 297 181)"',
          ),
        ) +
        g(
          'd3',
          g(
            'fl',
            g('hv pp t8', at(292, 16, badge(30, 30, 24, 'send', 'm', { d: 4, shadow: 'sh' }))),
          ),
        ),
    ),

  // Video poster (640 × 400, dark): a screen recording of a project being walked through.
  video: () =>
    svg(
      'video',
      640,
      400,
      g('d1', glow(320, 200, 260) + glow(520, 320, 140, 'hm')) +
        g(
          'd1 up',
          g(
            '',
            browser(110, 50, 420, 290, { url: 'preview.yourbusiness.com', d: 6 }) +
              site({ x: 110, y: 84, w: 420, h: 256 }),
            'opacity=".92"',
          ),
        ) +
        g(
          'd2',
          g(
            'fl2',
            g('pp t3', note(40, 70, 'Brief agreed', '', { icon: 'doc', paint: 'b', dark: true })),
          ),
        ) +
        g(
          'd2',
          g(
            'fl',
            g(
              'pp t4',
              note(424, 96, 'Design approved', '', { icon: 'pen', paint: 'v', dark: true }),
            ),
          ),
        ) +
        g(
          'd3',
          g(
            'fl3',
            g(
              'pp t5',
              note(54, 300, 'Built and tested', '', { icon: 'code', paint: 's', dark: true }),
            ),
          ),
        ) +
        g(
          'd3',
          g(
            'fl2',
            g('pp t6', note(470, 290, 'Live', '', { icon: 'rocket', paint: 'm', dark: true })),
          ),
        ) +
        g('d1', at(0, 0, cursor(250, 230))),
    ),
};
