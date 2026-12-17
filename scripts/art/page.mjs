// Inner-page hero scenes (520 × 420), one per PageArt variant.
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
  clip,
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

const W = 520;
const H = 420;
const back = () =>
  g('d1', glow(270, 210, 210) + glow(420, 330, 120, 'hm') + dots(40, 30, 460, 360, 40));

export const page = {
  // A laptop and a phone showing the same website, an enquiry arriving and a pointer on the button.
  browser: () =>
    svg(
      'browser',
      W,
      H,
      back() +
        floor(235, 318, 210, 16) +
        floor(418, 372, 70, 10) +
        g(
          'd1 up',
          laptop(70, 92, 320, (s) => site(s)),
        ) +
        g(
          'd2',
          g(
            'up t2',
            phone(358, 158, 112, 214, (s) => site(s, { compact: true })),
          ),
        ) +
        g('d1', at(0, 0, cursor(150, 214))) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t3',
              note(24, 34, 'New enquiry', 'From your contact form', { icon: 'mail', paint: 'b' }),
            ),
          ),
        ) +
        g(
          'd3',
          g(
            'fl2',
            g(
              'hv pp t5',
              note(300, 70, 'Loads fast', 'Checked before launch', { icon: 'bolt', paint: 'a' }),
            ),
          ),
        ) +
        g(
          'd2',
          g(
            'fl3',
            g(
              'hv pp t6',
              note(30, 346, 'Works on every screen', '', { icon: 'phone', paint: 'm' }),
            ),
          ),
        ),
    ),

  // Product page with a pointer on "Add to basket", a payment card and an order confirmation.
  store: () =>
    svg(
      'store',
      W,
      H,
      back() +
        floor(220, 352, 190, 14) +
        g(
          'd1 up',
          browser(36, 60, 340, 282, { url: 'yourstore.com' }) +
            photo(54, 110, 150, 170, 'product') +
            pill(62, 118, 'New', { bg: '#fff', c: col.rose }) +
            text(222, 130, 15, 'Everyday bottle', { w: 750 }) +
            text(222, 152, 14, '£24.00', { w: 750, c: col.indigo }) +
            lines(222, 166, 132, 2, { gap: 10, h: 5 }) +
            text(222, 204, 9, 'COLOUR', { w: 700, c: soft, ls: '.1em' }) +
            circ(230, 220, 8, col.indigo, 'stroke="#fff" stroke-width="2.5"') +
            circ(230, 220, 10.5, 'none', `stroke="${col.indigo}" stroke-width="1.5"`) +
            circ(254, 220, 8, col.mint) +
            circ(276, 220, 8, '#f3a76a') +
            circ(298, 220, 8, ink) +
            button(222, 244, 136, 30, 'Add to basket', { size: 11 }) +
            rect(54, 294, 304, 32, 10, '#f5f8ff') +
            icon('truck', 64, 300, 20, col.mint, 2) +
            text(92, 314.5, 10.5, 'Free delivery and easy returns', { w: 600, c: soft }),
        ) +
        g('d1', cursor(346, 262)) +
        g(
          'd3',
          g(
            'fl2',
            g(
              'hv pp t3',
              at(
                348,
                92,
                g(
                  '',
                  slab(0, 0, 132, 84, 14, { paint: 'v', d: 4 }) +
                    rect(2, 2, 128, 36, 12, url('gl'), 'opacity=".35"') +
                    rect(14, 18, 22, 16, 4, '#ffd77e') +
                    `<path d="M14 26h22M25 18v16" stroke="#c48a1e" stroke-width="1"/>` +
                    icon('wifi', 100, 14, 18, '#fff', 2) +
                    text(14, 56, 10, '•••• •••• •••• 4242', { w: 700, c: '#fff', ls: '.04em' }) +
                    text(14, 72, 8, 'CARD HOLDER', { w: 600, c: '#fff', o: 0.7 }),
                  'transform="rotate(8 66 42)"',
                ),
              ),
            ),
          ),
        ) +
        g(
          'd2',
          g(
            'fl3',
            g(
              'hv pp t1',
              at(
                396,
                214,
                slab(0, 0, 62, 62, 18, { paint: 'f' }) +
                  icon('cart', 16, 15, 30, ink, 2.2) +
                  circ(54, 8, 11, url('r')) +
                  text(54, 12, 11, '2', { w: 800, c: '#fff', a: 'middle' }),
              ),
            ),
          ),
        ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t5',
              note(300, 330, 'Order confirmed', 'Receipt sent by email', {
                icon: 'check',
                paint: 'm',
              }),
            ),
          ),
        ),
    ),

  // An agency design file turned into a finished site under the agency's client brand.
  agency: () =>
    svg(
      'agency',
      W,
      H,
      back() +
        floor(150, 302, 130, 12) +
        floor(366, 362, 150, 12) +
        g(
          'd1 up',
          slab(28, 60, 230, 230, 18, { paint: 'n', d: 6 }) +
            rect(40, 72, 52, 206, 8, '#16224a') +
            [0, 1, 2, 3, 4]
              .map((i) =>
                rect(48, 84 + i * 18, 36 - (i % 2) * 8, 6, 3, i === 1 ? col.indigo : '#34426e'),
              )
              .join('') +
            rect(104, 84, 140, 170, 8, '#fff') +
            rect(116, 98, 50, 7, 3.5, ink) +
            rect(116, 112, 84, 9, 4, ink) +
            rect(116, 126, 64, 9, 4, url('v')) +
            photo(116, 146, 116, 58, 'land') +
            cards(116, 212, 116, 3, { h: 30 }) +
            `<rect x="112" y="141" width="124" height="68" stroke="${col.indigo}" stroke-width="1.5" stroke-dasharray="4 3"/>` +
            [
              [112, 141],
              [236, 141],
              [112, 209],
              [236, 209],
            ]
              .map(([x, y]) =>
                rect(
                  x - 3.5,
                  y - 3.5,
                  7,
                  7,
                  1.5,
                  '#fff',
                  `stroke="${col.indigo}" stroke-width="1.5"`,
                ),
              )
              .join('') +
            text(104, 271, 9.5, 'Design file from your team', { w: 600, c: '#9fb0d0' }),
        ) +
        g(
          'd2 up t2',
          browser(286, 120, 210, 230, { url: 'clientbrand.com' }) +
            rect(302, 170, 16, 16, 5, url('a')) +
            text(324, 182, 10, 'Client brand', { w: 750 }) +
            rect(302, 198, 150, 10, 4, ink) +
            rect(302, 213, 112, 10, 4, url('a')) +
            lines(302, 234, 170, 2, { gap: 9, h: 4.5 }) +
            button(302, 258, 76, 22, 'Get started', { paint: 'a', size: 8.5 }) +
            cards(302, 294, 178, 3, { h: 40 }),
        ) +
        g(
          'd2',
          `<path class="fw" d="M258 176C274 176 270 200 286 200" stroke="${col.indigo}" stroke-width="2.5" stroke-linecap="round"/>` +
            badge(272, 188, 15, 'code', 'b'),
        ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t4',
              note(316, 38, 'Built under your brand', 'No credit on the site', {
                icon: 'tag',
                paint: 'v',
              }),
            ),
          ),
        ) +
        g(
          'd3',
          g(
            'fl2',
            g(
              'hv pp t6',
              note(40, 330, 'Handover notes', 'Ready for your client', { icon: 'doc', paint: 'm' }),
            ),
          ),
        ),
    ),

  // The platforms around one hub, with data moving along the connections.
  systems: () => {
    const nodes = [
      ['WordPress', 'W', 'b', 64, 92],
      ['Shopify', 'S', 'm', 336, 70],
      ['Wix Studio', 'Wx', 'n', 372, 196],
      ['Framer', 'F', 'v', 346, 318],
      ['Squarespace', 'Sq', 'n', 40, 300],
      ['WooCommerce', 'Wc', 'v', 18, 196],
    ];
    const hub = [260, 214];
    const wires = nodes
      .map(([, , , x, y], i) => {
        const cx = x + 60;
        const cy = y + 22;
        const d = `M${cx} ${cy}Q${(cx + hub[0]) / 2} ${cy} ${hub[0]} ${hub[1]}`;
        return (
          `<path d="${d}" stroke="#c9d5f3" stroke-width="2"/>` +
          `<path class="fw" d="${d}" stroke="${col.indigo}" stroke-width="2.2" stroke-linecap="round" opacity=".7" style="animation-delay:-${i * 0.3}s"/>`
        );
      })
      .join('');
    return svg(
      'systems',
      W,
      H,
      back() +
        g('d1', wires) +
        floor(260, 290, 110, 16) +
        g(
          'd1 up',
          iso(260, 196, 92, 92, 18, '#f7f9ff', '#d3dcf2', '#bfcaea') +
            `<path d="M260 196l79.7 46-79.7 46-79.7-46z" fill="${url('p')}"/>` +
            circ(260, 242, 44, url('hb')),
        ) +
        g('d2 pp t1', g('fl', tile(226, 176, 68, 'grid', 'b', { d: 6, shadow: 'sh' }))) +
        nodes
          .map(([name, mark, paint, x, y], i) =>
            g(
              i % 2 ? 'd3' : 'd2',
              g(
                ['fl', 'fl2', 'fl3'][i % 3],
                g(
                  `hv pp t${i + 2}`,
                  slab(x, y, 58 + name.length * 6.9, 44, 14, { paint: 'f', d: 4 }) +
                    slab(x + 8, y + 8, 28, 28, 8, { paint, d: 2, shadow: '' }) +
                    text(x + 22, y + 26.5, mark.length > 1 ? 10 : 13, mark, {
                      w: 800,
                      c: '#fff',
                      a: 'middle',
                    }) +
                    text(x + 44, y + 26.5, 11.5, name, { w: 700 }),
                ),
              ),
            ),
          )
          .join('') +
        g(
          'd3',
          g(
            'fl2',
            g(
              'hv pp t8',
              note(178, 36, 'Chosen to fit how you work', '', { icon: 'check', paint: 'm' }),
            ),
          ),
        ),
    );
  },

  // A results dashboard: rising enquiries, a few totals and a new enquiry arriving.
  growth: () =>
    svg(
      'growth',
      W,
      H,
      back() +
        floor(250, 356, 210, 14) +
        g(
          'd1 up',
          browser(40, 54, 400, 296, { url: 'yourbusiness.com/dashboard' }) +
            rect(40, 88, 66, 262, 0, '#f6f8fe') +
            [0, 1, 2, 3]
              .map((i) =>
                tile(
                  58,
                  104 + i * 42,
                  30,
                  ['chart', 'users', 'mail', 'gear'][i],
                  i === 0 ? 'b' : 'p',
                  { d: 2, shadow: '' },
                ),
              )
              .join('') +
            [
              ['Enquiries', 'mail', 'b'],
              ['Calls', 'phone', 'v'],
              ['Bookings', 'cal', 'm'],
            ]
              .map(
                ([label, name, paint], i) =>
                  slab(122 + i * 104, 104, 94, 62, 12, { paint: 'f', d: 3, shadow: 's2' }) +
                  tile(132 + i * 104, 114, 22, name, paint, { d: 2, shadow: '' }) +
                  text(160 + i * 104, 129, 9.5, label, { w: 650, c: soft }) +
                  `<path d="M${134 + i * 104} 154l10-6 9 3 11-9 10 4 12-10" stroke="${col.mint}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="dr t${i + 2}" pathLength="1"/>` +
                  circ(200 + i * 104, 144, 3.5, col.mint),
              )
              .join('') +
            slab(122, 182, 302, 152, 12, { paint: 'f', d: 3, shadow: 's2' }) +
            text(136, 204, 11, 'Enquiries over time', { w: 700 }) +
            chart(138, 218, 270, 100, [0.15, 0.22, 0.2, 0.36, 0.34, 0.52, 0.6, 0.72, 0.86], {
              delay: 't3',
            }),
        ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t5',
              note(330, 30, 'New enquiry', 'Just now, from Google', { icon: 'bell', paint: 'b' }),
            ),
          ),
        ) +
        g(
          'd2',
          g(
            'fl2',
            g(
              'hv pp t7',
              at(
                430,
                250,
                slab(0, 0, 70, 84, 16, { paint: 'f', d: 4 }) +
                  bars(14, 16, 42, 50, [0.35, 0.55, 0.8], { paint: 'v' }),
              ),
            ),
          ),
        ),
    ),

  // Client feedback: review cards with people, quotes and a reaction.
  chat: () => {
    const review = (x, y, look, w, paint, quote = true) =>
      slab(x, y, w, 96, 18, { paint: 'f', d: 5 }) +
      avatar(x + 30, y + 30, 16, look) +
      rect(x + 56, y + 20, 70, 8, 4, ink) +
      rect(x + 56, y + 34, 46, 6, 3, '#c3cde3') +
      (quote ? text(x + w - 30, y + 44, 40, '“', { w: 800, c: paint, o: 0.35 }) : '') +
      lines(x + 18, y + 58, w - 40, 3, { gap: 10, h: 5 });
    return svg(
      'chat',
      W,
      H,
      back() +
        floor(260, 368, 200, 14) +
        g('d1 up t1', review(48, 52, 0, 270, col.indigo)) +
        g('d2', g('fl2', g('hv up t3', review(196, 164, 1, 290, col.mint)))) +
        g('d1 up t5', review(62, 268, 2, 260, col.violet)) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t6',
              at(
                372,
                54,
                slab(0, 0, 112, 84, 20, { paint: 'b', d: 5 }) +
                  `<path d="M24 84l-6 16 22-16" fill="${url('b')}"/>` +
                  iconFill('heart', 38, 18, 34, '#fff') +
                  rect(20, 64, 72, 6, 3, '#fff', 'opacity=".45"'),
              ),
            ),
          ),
        ) +
        g(
          'd3',
          g(
            'fl3',
            g(
              'hv pp t7',
              note(318, 300, 'Real client words', 'Shared with permission', {
                icon: 'chat',
                paint: 'v',
              }),
            ),
          ),
        ),
    );
  },

  // Services stacked as solid layers that lift apart on hover.
  layers: () => {
    const items = [
      ['Care & growth', 'm', '#43c98a', '#1d9e62', '#157a4b', 'refresh'],
      ['Search-ready', 'v', '#9c84ff', '#6a4ee0', '#5238bd', 'search'],
      ['Build', 's', '#5bc0f5', '#1d8fd6', '#156ea8', 'code'],
      ['Design', 'b', '#7d97ff', '#3355dd', '#2643b5', 'pen'],
    ];
    return svg(
      'layers',
      W,
      H,
      back() +
        floor(220, 352, 170, 22) +
        items
          .map(([name, paint, top, left, right, name2], i) => {
            const y = 250 - i * 58;
            return g(
              `d${i > 1 ? 2 : 1}`,
              g(
                ['fl3', 'fl2', 'fl', 'fl3'][i],
                g(
                  `hv up t${4 - i}`,
                  iso(220, y - 78, 116, 116, 22, top, left, right) +
                    `<path d="M220 ${y - 78}l100.5 58-100.5 58-100.5-58z" fill="#fff" opacity=".18"/>` +
                    `<path d="M220 ${y - 66}l86 49.6-86 49.6-86-49.6z" stroke="#fff" stroke-opacity=".5" stroke-dasharray="3 5"/>` +
                    g(
                      '',
                      icon(name2, -15, -15, 30, '#fff', 2.6),
                      `transform="matrix(.866 .5 -.866 .5 220 ${y - 20})"`,
                    ) +
                    `<path d="M320.5 ${y - 20}H372" stroke="#b9c6e6" stroke-width="1.5" stroke-dasharray="3 3"/>` +
                    circ(320.5, y - 20, 3.5, right) +
                    slab(372, y - 37, 124, 34, 12, { paint: 'f', d: 3, shadow: 's2' }) +
                    circ(390, y - 20, 6, right) +
                    text(402, y - 16, 11.5, name, { w: 700 }),
                ),
              ),
            );
          })
          .join(''),
    );
  },

  // Common questions: a solid question bubble, a search box and an open answer.
  questions: () =>
    svg(
      'questions',
      W,
      H,
      back() +
        floor(300, 370, 180, 14) +
        g(
          'd1 up t1',
          slab(190, 112, 300, 246, 20, { paint: 'f', d: 6 }) +
            rect(208, 130, 264, 34, 17, '#f3f6fd', 'stroke="#e1e7f3"') +
            icon('search', 220, 138, 18, soft, 2.2) +
            text(246, 151, 11, 'How long does a website take', { w: 550, c: soft }) +
            rect(426, 140, 1.6, 14, 1, ink, 'class="bk"') +
            [0, 1, 2]
              .map((i) => {
                const y = 180 + (i === 0 ? 0 : 70 + i * 40);
                return (
                  rect(
                    208,
                    y,
                    264,
                    i === 0 ? 102 : 32,
                    12,
                    i === 0 ? '#eef3ff' : '#fff',
                    'stroke="#e1e7f3"',
                  ) +
                  rect(222, y + 13, [150, 170, 130][i], 7, 3.5, ink) +
                  circ(452, y + 16, 9, i === 0 ? col.indigo : '#eef2ff') +
                  `<path d="M447.5 ${y + 16}h9${i === 0 ? '' : `M452 ${y + 11.5}v9`}" stroke="${i === 0 ? '#fff' : col.indigo}" stroke-width="2" stroke-linecap="round"/>` +
                  (i === 0
                    ? g('up t4', lines(222, y + 36, 220, 4, { gap: 13, h: 5.5, c: '#c4d1ef' }))
                    : '')
                );
              })
              .join(''),
        ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t2',
              at(
                30,
                58,
                `<path d="M20 6h120a20 20 0 0 1 20 20v78a20 20 0 0 1-20 20H62l-34 26 6-26H20A20 20 0 0 1 0 104V26A20 20 0 0 1 20 6z" fill="#1a2f94" transform="translate(0 8)"/>` +
                  `<path d="M20 6h120a20 20 0 0 1 20 20v78a20 20 0 0 1-20 20H62l-34 26 6-26H20A20 20 0 0 1 0 104V26A20 20 0 0 1 20 6z" fill="${url('b')}"/>` +
                  `<path d="M24 12h112a16 16 0 0 1 16 16v14H8V28a16 16 0 0 1 16-16z" fill="${url('gl')}" opacity=".45"/>` +
                  text(80, 98, 72, '?', { w: 800, c: '#fff', a: 'middle' }),
                '',
              ),
            ),
          ),
          `filter="${url('sh')}"`,
        ) +
        g(
          'd2',
          g(
            'fl3',
            g(
              'hv pp t6',
              note(22, 300, 'Plain answers', 'No jargon, no pressure', {
                icon: 'chat',
                paint: 'm',
              }),
            ),
          ),
        ),
    ),

  // Privacy, terms and accessibility: a solid shield, a checklist and cookie choices.
  shield: () => {
    const shield = (s) =>
      `M${0} ${-110 * s}L${92 * s} ${-74 * s}V${4 * s}C${92 * s} ${62 * s} ${50 * s} ${102 * s} 0 ${122 * s}C${-50 * s} ${102 * s} ${-92 * s} ${62 * s} ${-92 * s} ${4 * s}V${-74 * s}z`;
    return svg(
      'shield',
      W,
      H,
      back() +
        floor(150, 360, 120, 16) +
        g(
          'd2',
          g(
            'fl3',
            g(
              'up',
              at(
                150,
                214,
                `<path d="${shield(1)}" fill="#1a2f94" transform="translate(0 10)"/>` +
                  `<path d="${shield(1)}" fill="${url('b')}"/>` +
                  `<path d="${shield(0.8)}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>` +
                  `<path d="M0 -110L92 -74V4C92 30 82 52 66 70L0 -110z" fill="#fff" opacity=".08"/>` +
                  `<path d="M-60 -60L0 -88 60 -60" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>` +
                  circ(0, 8, 42, '#fff', 'opacity=".14"') +
                  `<path class="dr t2" pathLength="1" d="M-24 8l16 16 34-36" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
              ),
            ),
          ),
          `filter="${url('sh')}"`,
        ) +
        g(
          'd1 up t2',
          slab(272, 64, 214, 202, 18, { paint: 'f', d: 5 }) +
            tile(290, 82, 30, 'doc', 'b', { d: 2, shadow: '' }) +
            text(330, 96, 12, 'Your site, checked', { w: 750 }) +
            text(330, 110, 9.5, 'Before it goes live', { w: 500, c: soft }) +
            [
              'Privacy notice',
              'Cookie choices',
              'Secure (HTTPS)',
              'Accessible design',
              'Clear terms',
            ]
              .map((label, i) => g(`pp t${i + 3}`, tickRow(292, 140 + i * 25, label, { size: 11 })))
              .join(''),
        ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t6',
              slab(300, 284, 190, 98, 16, { paint: 'f', d: 4 }) +
                text(316, 306, 11, 'Cookie choices', { w: 750 }) +
                text(316, 330, 10, 'Essential', { w: 600, c: soft }) +
                toggle(444, 318, true) +
                text(316, 356, 10, 'Analytics', { w: 600, c: soft }) +
                toggle(444, 344, false),
            ),
          ),
        ) +
        g(
          'd3',
          g(
            'fl2',
            g('hv pp t4', at(36, 60, badge(28, 28, 26, 'lock', 'm', { d: 4, shadow: 'sh' }))),
          ),
        ),
    );
  },

  // PDF merger: three files in order flowing into one merged PDF, page groups colour-matched.
  merge: () => {
    const files = [
      ['Report.pdf', '3 pages', col.indigo, 'Pages 1–3'],
      ['Contract.pdf', '1 page', col.violet, 'Page 4'],
      ['Receipts.pdf', '3 pages', col.mint, 'Pages 5–7'],
    ];
    return svg(
      'merge',
      W,
      H,
      back() +
        floor(112, 336, 100, 10) +
        floor(388, 362, 112, 12) +
        g(
          'd1',
          files
            .map(([, , c], i) => {
              const y1 = 116 + i * 84;
              const y2 = 176 + i * 50;
              const d = `M198 ${y1}C248 ${y1} 252 ${y2} 300 ${y2}`;
              return (
                `<path d="${d}" stroke="#c9d5f3" stroke-width="2"/>` +
                `<path class="fw" d="${d}" stroke="${c}" stroke-width="2.4" stroke-linecap="round" style="animation-delay:-${i * 0.4}s"/>`
              );
            })
            .join(''),
        ) +
        files
          .map(([name, pages, c], i) =>
            g(
              'd2',
              g(
                ['fl', 'fl2', 'fl3'][i],
                g(
                  `hv up t${i + 1}`,
                  slab(28, 86 + i * 84, 170, 60, 14, { paint: 'f', d: 4 }) +
                    tile(40, 98 + i * 84, 36, 'doc', 'r', { d: 2, shadow: '' }) +
                    text(86, 114 + i * 84, 11.5, name, { w: 700 }) +
                    text(86, 130 + i * 84, 9.5, pages, { w: 500, c: soft }) +
                    circ(180, 116 + i * 84, 5, c),
                ),
              ),
            ),
          )
          .join('') +
        g(
          'd1 up t3',
          rect(306, 80, 176, 250, 16, '#dfe6f6') +
            rect(299, 86, 183, 250, 16, '#edf1fb') +
            slab(292, 92, 190, 250, 16, { paint: 'f', d: 5 }) +
            tile(306, 106, 30, 'doc', 'r', { d: 2, shadow: '' }) +
            text(344, 119, 12, 'Merged.pdf', { w: 750 }) +
            text(344, 134, 9.5, '7 pages, in your order', { w: 500, c: soft }) +
            files
              .map(([, , c, label], i) =>
                g(
                  `pp t${i + 4}`,
                  rect(306, 154 + i * 50, 162, 40, 9, '#f5f8ff', 'stroke="#e1e7f3"') +
                    rect(306, 154 + i * 50, 6, 40, 3, c) +
                    rect(
                      322,
                      162 + i * 50,
                      20,
                      24,
                      3,
                      '#fff',
                      `stroke="${c}" stroke-opacity=".5"`,
                    ) +
                    lines(326, 168 + i * 50, 12, 3, { gap: 5, h: 2.5, c: '#c8d3ee' }) +
                    text(352, 178 + i * 50, 10.5, label, { w: 650 }),
                ),
              )
              .join('') +
            button(306, 308, 162, 26, 'Download PDF', { size: 10.5 }),
        ) +
        g(
          'd3',
          g(
            'fl2',
            g(
              'hv pp t6',
              note(270, 22, 'Stays on your device', 'Nothing is uploaded', {
                icon: 'lock',
                paint: 'm',
              }),
            ),
          ),
        ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t7',
              note(28, 352, 'Put the files in order', '', { icon: 'layers', paint: 'v' }),
            ),
          ),
        ),
    );
  },

  // A public page checked for its technologies, with the evidence-backed report beside it.
  detect: () => {
    const found = [
      ['CMS', 'WordPress', col.indigo],
      ['Builder', 'Elementor', col.violet],
      ['Commerce', 'WooCommerce', col.mint],
      ['Network', 'Cloudflare', col.amber],
    ];
    return svg(
      'detect',
      W,
      H,
      back() +
        floor(160, 318, 140, 12) +
        floor(400, 352, 104, 11) +
        g(
          'd1 up',
          browser(22, 84, 262, 214) +
            clip(22, 118, 262, 180, 16, site({ x: 22, y: 118, w: 262, h: 180 }, { compact: true })),
        ) +
        g(
          'd1',
          found
            .map(([, , c], i) => {
              const y2 = 172 + i * 44;
              const d = `M288 ${150 + i * 34}C302 ${150 + i * 34} 302 ${y2} 318 ${y2}`;
              return (
                `<path d="${d}" stroke="#c9d5f3" stroke-width="2"/>` +
                `<path class="fw" d="${d}" stroke="${c}" stroke-width="2.4" stroke-linecap="round" style="animation-delay:-${i * 0.4}s"/>`
              );
            })
            .join(''),
        ) +
        g('d2', g('fl2', g('hv up t2', badge(252, 266, 22, 'search', 'b')))) +
        g(
          'd1 up t3',
          slab(306, 88, 192, 250, 16, { paint: 'f', d: 5 }) +
            tile(320, 102, 30, 'code', 'b', { d: 2, shadow: '' }) +
            text(358, 115, 12, 'Detection report', { w: 750 }) +
            text(358, 130, 9.5, '4 technologies found', { w: 500, c: soft }) +
            found
              .map(([category, name, c], i) =>
                g(
                  `pp t${i + 4}`,
                  rect(318, 152 + i * 44, 168, 36, 9, '#f5f8ff', 'stroke="#e1e7f3"') +
                    rect(318, 152 + i * 44, 6, 36, 3, c) +
                    text(334, 166 + i * 44, 8.5, category.toUpperCase(), {
                      w: 700,
                      c,
                      ls: 0.6,
                    }) +
                    text(334, 180 + i * 44, 11, name, { w: 700 }) +
                    circ(470, 170 + i * 44, 8, url('m')) +
                    `<path d="M466 ${170 + i * 44}l3 3 5-6" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
                ),
              )
              .join(''),
        ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t6',
              note(22, 24, 'Evidence for every match', '', { icon: 'eye', paint: 'v' }),
            ),
          ),
        ) +
        g(
          'd3',
          g(
            'fl3',
            g(
              'hv pp t7',
              note(30, 348, 'Public pages only', 'Nothing to install', {
                icon: 'lock',
                paint: 'm',
              }),
            ),
          ),
        ),
    );
  },

  // Moving from an old site to a new one with every address redirected.
  migrate: () =>
    svg(
      'migrate',
      W,
      H,
      back() +
        floor(130, 290, 100, 10) +
        floor(380, 290, 120, 12) +
        g(
          'd1 up',
          browser(30, 90, 190, 180, { url: 'old-site.com' }) +
            rect(46, 140, 80, 8, 4, '#b6bfd0') +
            rect(46, 154, 120, 6, 3, '#d5dbe6') +
            rect(46, 166, 100, 6, 3, '#d5dbe6') +
            rect(46, 184, 158, 64, 6, '#e8ecf3') +
            icon('refresh', 112, 202, 26, '#b6bfd0', 2),
        ) +
        g(
          'd2 up t2',
          browser(290, 70, 210, 210, { url: 'yourbusiness.com' }) +
            site({ x: 290, y: 104, w: 210, h: 176 }, { compact: false }),
        ) +
        g(
          'd2',
          `<path d="M222 176C250 140 262 140 288 170" stroke="#c9d5f3" stroke-width="3"/>` +
            `<path class="fw" d="M222 176C250 140 262 140 288 170" stroke="${col.indigo}" stroke-width="3" stroke-linecap="round"/>` +
            badge(255, 146, 16, 'arrow', 'b'),
        ) +
        g(
          'd3',
          g(
            'fl',
            g(
              'hv pp t4',
              slab(110, 300, 300, 92, 16, { paint: 'f', d: 4 }) +
                text(128, 322, 11, 'Redirect map', { w: 750 }) +
                pill(338, 310, 'All mapped', { bg: '#e9faf2', c: '#1d7a4c', size: 8.5 }) +
                ['/services.html', '/contact-us']
                  .map(
                    (from, i) =>
                      text(128, 346 + i * 22, 10.5, from, { w: 600, c: soft }) +
                      `<path d="M232 ${342 + i * 22}h40" stroke="${col.indigo}" stroke-width="2" stroke-linecap="round" class="fw"/>` +
                      icon('arrow', 268, 336 + i * 22, 12, col.indigo, 2.6) +
                      text(290, 346 + i * 22, 10.5, ['/services/', '/contact/'][i], {
                        w: 700,
                        c: ink,
                      }) +
                      pill(360, 335 + i * 22, '301', { bg: '#eef2ff', size: 8.5 }),
                  )
                  .join(''),
            ),
          ),
        ),
    ),
};
