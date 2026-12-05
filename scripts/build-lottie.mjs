// Builds the original Lottie files in public/lottie. Run: npm run build:lottie
import { mkdir, writeFile } from 'node:fs/promises';

const C = {
  blue: '#2563eb',
  sky: '#60a5fa',
  pale: '#dbeafe',
  mist: '#eff6ff',
  cyan: '#22d3ee',
  green: '#10b981',
  mint: '#d1fae5',
  amber: '#f59e0b',
  sand: '#fef3c7',
  violet: '#8b5cf6',
  lilac: '#ede9fe',
  navy: '#0f2a5f',
  white: '#ffffff',
  grey: '#cbd5e1',
};
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).concat(1);

// A value is fixed (5 or [1, 2]) or animated: K([frame, value], ...).
const K = (...frames) => ({ frames });
const many = (value) => (Array.isArray(value) ? value : [value]);
function prop(value, position = false) {
  if (!value?.frames) return { a: 0, k: value };
  return {
    a: 1,
    k: value.frames.map(([t, v], index, all) => {
      const s = many(v);
      if (index === all.length - 1) return { t, s };
      const dims = position ? null : s.length;
      const ease = (x, y) => (dims ? { x: Array(dims).fill(x), y: Array(dims).fill(y) } : { x, y });
      return { t, s, i: ease(0.3, 1), o: ease(0.6, 0) };
    }),
  };
}
const tr = () => ({
  ty: 'tr',
  p: prop([0, 0]),
  a: prop([0, 0]),
  s: prop([100, 100]),
  r: prop(0),
  o: prop(100),
  sk: prop(0),
  sa: prop(0),
});
const paint = ({ fill, stroke, width = 5, dash }) => [
  ...(stroke
    ? [
        {
          ty: 'st',
          c: prop(rgb(stroke)),
          o: prop(100),
          w: prop(width),
          lc: 2,
          lj: 2,
          ...(dash
            ? {
                d: [
                  { n: 'd', nm: 'dash', v: prop(dash[0]) },
                  { n: 'g', nm: 'gap', v: prop(dash[1]) },
                  { n: 'o', nm: 'offset', v: prop(dash[2] ?? 0) },
                ],
              }
            : {}),
        },
      ]
    : []),
  ...(fill ? [{ ty: 'fl', c: prop(rgb(fill)), o: prop(100), r: 1 }] : []),
];
const group = (shape, style, extra = []) => ({
  ty: 'gr',
  it: [shape, ...extra, ...paint(style), tr()],
});
// Shapes: position is the centre.
const rect = (x, y, w, h, r, style) =>
  group({ ty: 'rc', d: 1, p: prop([x, y]), s: prop([w, h]), r: prop(r) }, style);
const dot = (x, y, d, style) => group({ ty: 'el', d: 1, p: prop([x, y]), s: prop([d, d]) }, style);
const path = (points, style, { closed = false, trim, curves } = {}) =>
  group(
    {
      ty: 'sh',
      d: 1,
      ks: prop({
        v: points,
        i: curves?.i || points.map(() => [0, 0]),
        o: curves?.o || points.map(() => [0, 0]),
        c: closed,
      }),
    },
    style,
    trim ? [{ ty: 'tm', s: prop(0), e: prop(trim), o: prop(0), m: 1 }] : [],
  );
const arc = (x, y, d, style, trim, from = 0) =>
  group({ ty: 'el', d: 1, p: prop([x, y]), s: prop([d, d]) }, style, [
    { ty: 'tm', s: prop(from), e: prop(trim), o: prop(0), m: 1 },
  ]);
// Layers are listed from back to front.
const layer = (shapes, { p = [0, 0], a = [0, 0], s = [100, 100], r = 0, o = 100 } = {}) => ({
  shapes,
  ks: { p: prop(p, true), a: prop(a), s: prop(s), r: prop(r), o: prop(o) },
});
const around = (x, y, rest = {}) => ({ p: [x, y], a: [x, y], ...rest });
const pop = (x, y, at, end = 110) =>
  around(x, y, {
    s: K(
      [at, [0, 0]],
      [at + 10, [112, 112]],
      [at + 16, [100, 100]],
      [end, [100, 100]],
      [end + 8, [0, 0]],
    ),
  });
const bob = (shapes, size = 6, shift = 0) =>
  layer(shapes, { p: K([0, [0, shift]], [60, [0, shift - size]], [120, [0, shift]]) });
const halo = (color) =>
  layer(
    [dot(100, 100, 170, { fill: color })],
    around(100, 100, { s: K([0, [96, 96]], [60, [102, 102]], [120, [96, 96]]) }),
  );
const check = (x, y, at, end = 110, d = 34) => [
  layer([dot(x, y, d, { fill: C.green })], pop(x, y, at, end)),
  layer(
    [
      path(
        [
          [x - d * 0.22, y],
          [x - d * 0.05, y + d * 0.18],
          [x + d * 0.25, y - d * 0.17],
        ],
        { stroke: C.white, width: d / 8 },
        { trim: K([at + 8, 0], [at + 20, 100]) },
      ),
    ],
    { o: K([at + 7, 0], [at + 8, 100], [end, 100], [end + 4, 0]) },
  ),
];
const bar = (x, base, w, h, at, fill) =>
  layer([rect(x, base - h / 2, w, h, 5, { fill })], {
    p: [x, base],
    a: [x, base],
    s: K(
      [0, [100, 18]],
      [at, [100, 18]],
      [at + 22, [100, 106]],
      [at + 30, [100, 100]],
      [104, [100, 100]],
      [120, [100, 18]],
    ),
  });
const wipe = (x, y, w, at, fill, h = 8) =>
  layer([rect(x + w / 2, y, w, h, h / 2, { fill })], {
    p: [x, y],
    a: [x, y],
    s: K([0, [0, 100]], [at, [0, 100]], [at + 16, [100, 100]], [106, [100, 100]], [118, [0, 100]]),
  });
const screen = (x, y, w, h) => [
  layer([rect(x, y + 5, w, h, 14, { fill: C.grey })], { o: 35 }),
  layer([rect(x, y, w, h, 14, { fill: C.white, stroke: C.pale, width: 3 })]),
  layer([
    dot(x - w / 2 + 14, y - h / 2 + 13, 6, { fill: '#f87171' }),
    dot(x - w / 2 + 25, y - h / 2 + 13, 6, { fill: C.amber }),
    dot(x - w / 2 + 36, y - h / 2 + 13, 6, { fill: C.green }),
  ]),
  layer([
    path(
      [
        [x - w / 2, y - h / 2 + 25],
        [x + w / 2, y - h / 2 + 25],
      ],
      { stroke: C.pale, width: 2 },
    ),
  ]),
];

const art = {
  website: [
    halo(C.mist),
    ...screen(100, 100, 150, 116),
    wipe(38, 82, 60, 8, C.navy, 10),
    wipe(38, 98, 46, 16, C.grey),
    wipe(38, 110, 52, 22, C.grey),
    layer([rect(58, 131, 40, 16, 8, { fill: C.blue })], pop(58, 131, 34)),
    layer([rect(138, 108, 56, 58, 10, { fill: C.pale })], pop(138, 108, 26)),
    layer(
      [
        path(
          [
            [116, 130],
            [130, 108],
            [142, 122],
            [150, 112],
            [162, 130],
          ],
          { fill: C.sky },
          { closed: true },
        ),
      ],
      pop(138, 120, 40),
    ),
    layer(
      [
        path(
          [
            [0, 0],
            [0, 22],
            [6, 17],
            [10, 26],
            [14, 24],
            [10, 15],
            [18, 15],
          ],
          { fill: C.navy, stroke: C.white, width: 2 },
          { closed: true },
        ),
      ],
      {
        p: K(
          [0, [165, 168]],
          [40, [165, 168]],
          [60, [62, 132]],
          [66, [62, 135]],
          [72, [62, 132]],
          [100, [165, 168]],
          [120, [165, 168]],
        ),
      },
    ),
  ],
  redesign: [
    halo(C.lilac),
    ...screen(100, 100, 150, 116),
    layer([rect(62, 112, 58, 64, 8, { fill: C.grey })], {
      o: K([0, 100], [35, 100], [50, 0], [105, 0], [120, 100]),
    }),
    layer([rect(62, 112, 58, 64, 8, { fill: C.blue })], {
      o: K([0, 0], [35, 0], [50, 100], [105, 100], [120, 0]),
    }),
    wipe(104, 92, 56, 44, C.violet, 10),
    wipe(104, 110, 48, 50, C.grey),
    wipe(104, 124, 52, 56, C.grey),
    layer(
      [
        path(
          [
            [100, 48],
            [100, 152],
          ],
          { stroke: C.violet, width: 4 },
        ),
        dot(100, 100, 24, { fill: C.violet }),
      ],
      { p: K([0, [-58, 0]], [50, [58, 0]], [70, [58, 0]], [120, [-58, 0]]) },
    ),
  ],
  store: [
    halo(C.sand),
    layer([rect(82, 52, 26, 26, 6, { fill: C.violet })], {
      p: K([0, [0, -50]], [24, [0, 34]], [110, [0, 34]], [120, [0, 34]]),
      o: K([0, 0], [8, 100], [108, 100], [118, 0]),
    }),
    layer([dot(118, 52, 28, { fill: C.cyan })], {
      p: K([20, [0, -50]], [44, [0, 34]], [120, [0, 34]]),
      o: K([20, 0], [28, 100], [108, 100], [118, 0]),
    }),
    bob(
      [
        path(
          [
            [38, 66],
            [56, 66],
            [70, 128],
            [146, 128],
            [160, 82],
            [62, 82],
          ],
          { stroke: C.blue, width: 9 },
        ),
        dot(82, 150, 18, { fill: C.navy }),
        dot(136, 150, 18, { fill: C.navy }),
      ],
      3,
    ),
    ...check(158, 64, 56),
  ],
  landing: [
    halo(C.mist),
    layer([rect(100, 102, 96, 130, 14, { fill: C.white, stroke: C.pale, width: 3 })]),
    wipe(66, 58, 68, 4, C.navy, 10),
    wipe(66, 74, 54, 12, C.grey),
    layer([rect(100, 102, 68, 30, 8, { fill: C.pale })], pop(100, 102, 22)),
    layer(
      [rect(100, 142, 68, 22, 11, { fill: C.blue })],
      around(100, 142, {
        s: K(
          [0, [100, 100]],
          [50, [100, 100]],
          [58, [90, 90]],
          [68, [108, 108]],
          [76, [100, 100]],
          [120, [100, 100]],
        ),
      }),
    ),
    layer(
      [dot(100, 142, 60, { stroke: C.cyan, width: 4 })],
      around(100, 142, {
        s: K([58, [30, 30]], [86, [170, 170]], [120, [170, 170]]),
        o: K([57, 0], [60, 90], [86, 0], [120, 0]),
      }),
    ),
  ],
  maintenance: [
    halo(C.mint),
    layer(
      [
        path(
          [
            [100, 38],
            [148, 56],
            [148, 98],
            [100, 160],
            [52, 98],
            [52, 56],
          ],
          { fill: C.white, stroke: C.green, width: 7 },
          { closed: true },
        ),
      ],
      around(100, 100, { s: K([0, [98, 98]], [60, [103, 103]], [120, [98, 98]]) }),
    ),
    layer(
      [arc(100, 92, 54, { stroke: C.blue, width: 7 }, 72)],
      around(100, 92, { r: K([0, 0], [120, 360]) }),
    ),
    ...check(100, 92, 30, 104, 36),
  ],
  speed: [
    halo(C.mist),
    layer([arc(100, 110, 120, { stroke: C.pale, width: 14 }, 75)], around(100, 110, { r: 225 })),
    layer(
      [
        arc(
          100,
          110,
          120,
          { stroke: C.green, width: 14 },
          K([0, 6], [55, 68], [70, 64], [100, 64], [120, 6]),
        ),
      ],
      around(100, 110, { r: 225 }),
    ),
    layer(
      [
        path(
          [
            [100, 110],
            [100, 66],
          ],
          { stroke: C.navy, width: 7 },
        ),
        dot(100, 110, 20, { fill: C.navy }),
      ],
      around(100, 110, { r: K([0, -118], [55, 96], [70, 88], [100, 88], [120, -118]) }),
    ),
    wipe(80, 152, 40, 50, C.green, 9),
  ],
  migration: [
    halo(C.mist),
    layer([
      rect(48, 100, 54, 78, 12, { fill: C.white, stroke: C.grey, width: 4 }),
      rect(48, 82, 32, 8, 4, { fill: C.grey }),
      rect(48, 98, 32, 8, 4, { fill: C.grey }),
      rect(48, 114, 32, 8, 4, { fill: C.grey }),
    ]),
    layer([rect(152, 100, 54, 78, 12, { fill: C.white, stroke: C.blue, width: 4 })]),
    layer([
      path(
        [
          [80, 100],
          [120, 100],
        ],
        { stroke: C.sky, width: 3, dash: [5, 7] },
      ),
    ]),
    ...[0, 26, 52].map((t, i) =>
      layer([rect(0, 0, 18, 14, 4, { fill: [C.blue, C.violet, C.cyan][i] })], {
        p: K(
          [t, [64, 100]],
          [t + 28, [152, 82 + i * 18]],
          [112, [152, 82 + i * 18]],
          [120, [152, 82 + i * 18]],
        ),
        o: K([t, 0], [t + 5, 100], [112, 100], [119, 0]),
      }),
    ),
    ...check(172, 62, 84, 110, 28),
  ],
  leads: [
    halo(C.mist),
    ...[0, 1, 2, 3].map((i) =>
      layer([dot(0, 0, 14, { fill: [C.blue, C.violet, C.cyan, C.amber][i] })], {
        p: K(
          [i * 14, [56 + i * 30, 28]],
          [i * 14 + 34, [86 + i * 9, 92]],
          [i * 14 + 52, [100, 168]],
          [120, [100, 168]],
        ),
        o: K([i * 14, 0], [i * 14 + 6, 100], [i * 14 + 46, 100], [i * 14 + 54, 0], [120, 0]),
      }),
    ),
    layer([
      path(
        [
          [42, 58],
          [158, 58],
          [140, 88],
          [60, 88],
        ],
        { fill: C.blue },
        { closed: true },
      ),
    ]),
    layer([
      path(
        [
          [64, 94],
          [136, 94],
          [122, 120],
          [78, 120],
        ],
        { fill: C.sky },
        { closed: true },
      ),
    ]),
    layer([
      path(
        [
          [82, 126],
          [118, 126],
          [110, 150],
          [90, 150],
        ],
        { fill: C.green },
        { closed: true },
      ),
    ]),
    ...check(146, 150, 76, 110, 30),
  ],
  booking: [
    halo(C.lilac),
    layer([rect(100, 106, 120, 112, 16, { fill: C.white, stroke: C.pale, width: 3 })]),
    layer([
      rect(100, 64, 120, 28, 14, { fill: C.violet }),
      rect(68, 48, 8, 22, 4, { fill: C.navy }),
      rect(132, 48, 8, 22, 4, { fill: C.navy }),
    ]),
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) =>
      layer([rect(62 + (i % 4) * 25, 100 + Math.floor(i / 4) * 28, 17, 17, 5, { fill: C.pale })]),
    ),
    layer([rect(112, 128, 24, 24, 7, { fill: C.blue })], pop(112, 128, 24)),
    ...check(112, 128, 44, 110, 20),
    layer(
      [
        path(
          [
            [150, 124],
            [150, 138],
            [160, 144],
          ],
          { stroke: C.navy, width: 4 },
        ),
        dot(150, 138, 40, { fill: C.sand, stroke: C.amber, width: 4 }),
      ].reverse(),
      pop(150, 138, 58),
    ),
  ],
  membership: [
    halo(C.sand),
    layer(
      [rect(100, 102, 138, 90, 14, { fill: C.navy })],
      around(100, 102, { r: K([0, -6], [60, -2], [120, -6]) }),
    ),
    layer(
      [rect(100, 102, 138, 90, 14, { fill: C.blue })],
      around(100, 102, { r: K([0, 2], [60, 5], [120, 2]) }),
    ),
    layer(
      [
        dot(64, 94, 30, { fill: C.pale }),
        rect(112, 86, 46, 9, 4, { fill: C.white }),
        rect(104, 104, 30, 8, 4, { fill: C.sky }),
      ],
      around(100, 102, { r: K([0, 2], [60, 5], [120, 2]) }),
    ),
    layer(
      [
        path(
          [
            [0, -16],
            [5, -5],
            [16, -4],
            [8, 4],
            [10, 16],
            [0, 10],
            [-10, 16],
            [-8, 4],
            [-16, -4],
            [-5, -5],
          ],
          { fill: C.amber },
          { closed: true },
        ),
      ],
      {
        p: [150, 130],
        s: K([20, [0, 0]], [34, [120, 120]], [42, [100, 100]], [108, [100, 100]], [116, [0, 0]]),
        r: K([20, -60], [42, 0], [120, 0]),
      },
    ),
  ],
  learning: [
    halo(C.mist),
    ...screen(100, 92, 144, 100),
    layer(
      [dot(100, 92, 46, { fill: C.blue })],
      around(100, 92, {
        s: K([0, [100, 100]], [15, [112, 112]], [30, [100, 100]], [120, [100, 100]]),
      }),
    ),
    layer([
      path(
        [
          [93, 80],
          [93, 104],
          [113, 92],
        ],
        { fill: C.white },
        { closed: true },
      ),
    ]),
    layer([rect(100, 128, 110, 6, 3, { fill: C.pale })]),
    wipe(45, 128, 108, 8, C.green, 6),
    ...check(156, 150, 70, 108, 34),
  ],
  portal: [
    halo(C.mist),
    layer([rect(100, 100, 118, 128, 14, { fill: C.white, stroke: C.pale, width: 3 })]),
    layer([
      dot(66, 64, 26, { fill: C.violet }),
      rect(116, 58, 52, 8, 4, { fill: C.navy }),
      rect(106, 72, 32, 7, 3, { fill: C.grey }),
    ]),
    ...[0, 1, 2].flatMap((i) => [
      layer([rect(100, 98 + i * 25, 96, 18, 7, { fill: C.mist })]),
      wipe(80, 98 + i * 25, 54, 10 + i * 18, C.sky, 7),
      ...check(64, 98 + i * 25, 18 + i * 18, 108, 13),
    ]),
  ],
  crm: [
    halo(C.mist),
    ...[
      [46, 60, C.violet],
      [154, 60, C.amber],
      [46, 146, C.cyan],
      [154, 146, C.green],
    ].flatMap(([x, y, color], i) => [
      layer([
        path(
          [
            [x, y],
            [100, 102],
          ],
          { stroke: C.sky, width: 4, dash: [4, 7, K([0, 0], [120, i % 2 ? 44 : -44])] },
        ),
      ]),
      layer(
        [
          dot(x, y, 38, { fill: C.white, stroke: color, width: 5 }),
          dot(x, y - 4, 12, { fill: color }),
          rect(x, y + 9, 20, 9, 5, { fill: color }),
        ],
        around(x, y, {
          s: K(
            [i * 12, [100, 100]],
            [i * 12 + 12, [116, 116]],
            [i * 12 + 24, [100, 100]],
            [120, [100, 100]],
          ),
        }),
      ),
      layer([dot(0, 0, 11, { fill: color })], {
        p: K([i * 12, [x, y]], [i * 12 + 36, [100, 102]], [120, [100, 102]]),
        o: K([i * 12, 100], [i * 12 + 34, 100], [i * 12 + 37, 0], [120, 0]),
      }),
    ]),
    layer(
      [
        rect(100, 102, 58, 46, 12, { fill: C.blue }),
        path(
          [
            [80, 90],
            [100, 107],
            [120, 90],
          ],
          { stroke: C.white, width: 5 },
        ),
      ],
      around(100, 102, {
        s: K([0, [100, 100]], [50, [108, 108]], [90, [100, 100]], [120, [100, 100]]),
      }),
    ),
  ],
  automation: [
    halo(C.lilac),
    layer([
      path(
        [
          [42, 100],
          [82, 100],
          [112, 60],
          [158, 60],
        ],
        { stroke: C.grey, width: 4 },
      ),
      path(
        [
          [82, 100],
          [112, 142],
          [158, 142],
        ],
        { stroke: C.grey, width: 4 },
      ),
    ]),
    layer(
      [
        path(
          [
            [42, 100],
            [82, 100],
            [112, 60],
            [158, 60],
          ],
          { stroke: C.blue, width: 5 },
          { trim: K([6, 0], [48, 100], [120, 100]) },
        ),
      ],
      { o: K([0, 100], [104, 100], [118, 0]) },
    ),
    layer(
      [
        path(
          [
            [42, 100],
            [82, 100],
            [112, 142],
            [158, 142],
          ],
          { stroke: C.violet, width: 5 },
          { trim: K([24, 0], [66, 100], [120, 100]) },
        ),
      ],
      { o: K([0, 100], [104, 100], [118, 0]) },
    ),
    layer(
      [
        rect(42, 100, 38, 38, 11, { fill: C.blue }),
        path(
          [
            [45, 88],
            [36, 102],
            [48, 102],
            [40, 113],
          ],
          { stroke: C.white, width: 4 },
        ),
      ],
      around(42, 100, { s: K([0, [112, 112]], [12, [100, 100]], [120, [100, 100]]) }),
    ),
    layer([rect(158, 60, 36, 36, 11, { fill: C.white, stroke: C.blue, width: 4 })]),
    layer([rect(158, 142, 36, 36, 11, { fill: C.white, stroke: C.violet, width: 4 })]),
    ...check(158, 60, 48, 108, 24),
    ...check(158, 142, 66, 108, 24),
  ],
  analytics: [
    halo(C.mist),
    layer([rect(100, 100, 146, 120, 14, { fill: C.white, stroke: C.pale, width: 3 })]),
    bar(54, 146, 18, 40, 4, C.sky),
    bar(80, 146, 18, 58, 10, C.blue),
    bar(106, 146, 18, 48, 16, C.cyan),
    bar(132, 146, 18, 76, 22, C.violet),
    layer(
      [
        path(
          [
            [46, 100],
            [76, 82],
            [104, 90],
            [148, 56],
          ],
          { stroke: C.green, width: 5 },
          { trim: K([20, 0], [64, 100], [120, 100]) },
        ),
      ],
      { o: K([0, 100], [104, 100], [116, 0]) },
    ),
    layer([dot(148, 56, 15, { fill: C.green })], pop(148, 56, 62)),
  ],
  platform: [
    halo(C.mist),
    ...[
      [100, 140, C.navy, 0],
      [100, 108, C.blue, 12],
      [100, 76, C.cyan, 24],
    ].map(([x, y, color, t]) =>
      layer(
        [
          path(
            [
              [x, y - 32],
              [x + 62, y],
              [x, y + 32],
              [x - 62, y],
            ],
            { fill: color, stroke: C.white, width: 4 },
            { closed: true },
          ),
        ],
        {
          p: K([t, [0, -24]], [t + 20, [0, 4]], [t + 28, [0, 0]], [104, [0, 0]], [120, [0, -24]]),
          o: K([t, 0], [t + 10, 100], [108, 100], [120, 0]),
        },
      ),
    ),
  ],
  builder: [
    halo(C.lilac),
    ...screen(100, 100, 150, 116),
    layer([rect(50, 112, 32, 70, 8, { fill: C.lilac })]),
    layer([rect(0, 0, 44, 28, 7, { fill: C.blue })], {
      p: K([0, [50, 96]], [20, [50, 96]], [44, [102, 96]], [106, [102, 96]], [120, [50, 96]]),
    }),
    layer([rect(0, 0, 30, 28, 7, { fill: C.violet })], {
      p: K([14, [50, 126]], [36, [50, 126]], [60, [148, 96]], [106, [148, 96]], [120, [50, 126]]),
    }),
    wipe(80, 124, 82, 58, C.grey),
    wipe(80, 138, 60, 64, C.grey),
  ],
  search: [
    halo(C.mist),
    layer([rect(94, 64, 126, 32, 16, { fill: C.white, stroke: C.pale, width: 3 })]),
    wipe(52, 64, 60, 6, C.navy),
    ...[0, 1, 2].map((i) =>
      wipe(42, 98 + i * 22, 92 - i * 14, 30 + i * 8, i ? C.grey : C.green, 12),
    ),
    layer(
      [
        dot(0, 0, 46, { stroke: C.blue, width: 8, fill: C.white }),
        path(
          [
            [17, 17],
            [34, 34],
          ],
          { stroke: C.blue, width: 9 },
        ),
      ].reverse(),
      { p: K([0, [140, 130]], [40, [112, 118]], [80, [146, 138]], [120, [140, 130]]) },
    ),
  ],
  convert: [
    halo(C.sand),
    layer([
      dot(100, 100, 124, { fill: C.white, stroke: C.pale, width: 5 }),
      dot(100, 100, 86, { stroke: C.sky, width: 8 }),
      dot(100, 100, 44, { fill: C.blue }),
    ]),
    layer(
      [dot(100, 100, 124, { stroke: C.amber, width: 5 })],
      around(100, 100, {
        s: K([40, [30, 30]], [80, [116, 116]], [120, [116, 116]]),
        o: K([39, 0], [41, 90], [80, 0], [120, 0]),
      }),
    ),
    layer(
      [
        path(
          [
            [0, 0],
            [62, -62],
          ],
          { stroke: C.navy, width: 7 },
        ),
        path(
          [
            [62, -62],
            [58, -80],
            [78, -78],
          ],
          { stroke: C.amber, width: 8 },
        ),
        path(
          [
            [0, 0],
            [16, -2],
            [2, -16],
          ],
          { fill: C.navy },
          { closed: true },
        ),
      ],
      {
        p: K(
          [0, [190, 10]],
          [38, [100, 100]],
          [42, [94, 106]],
          [48, [100, 100]],
          [104, [100, 100]],
          [120, [190, 10]],
        ),
      },
    ),
  ],
  rocket: [
    halo(C.mist),
    ...[
      [50, 70],
      [150, 50],
      [160, 130],
      [40, 140],
    ].map(([x, y], i) =>
      layer([dot(x, y, 8, { fill: [C.amber, C.cyan, C.violet, C.sky][i] })], {
        o: K([0, 20], [30 + i * 10, 100], [120, 20]),
      }),
    ),
    layer(
      [
        path(
          [
            [-10, 40],
            [0, 74],
            [10, 40],
          ],
          { fill: C.amber },
          { closed: true },
        ),
      ],
      {
        p: [100, 124],
        a: [0, 40],
        s: K(
          [0, [100, 80]],
          [15, [100, 125]],
          [30, [100, 80]],
          [45, [100, 125]],
          [60, [100, 80]],
          [75, [100, 125]],
          [90, [100, 80]],
          [105, [100, 125]],
          [120, [100, 80]],
        ),
      },
    ),
    bob(
      [
        path(
          [
            [100, 36],
            [128, 84],
            [122, 128],
            [78, 128],
            [72, 84],
          ],
          { fill: C.white, stroke: C.blue, width: 6 },
          { closed: true },
        ),
        path(
          [
            [74, 98],
            [52, 126],
            [78, 124],
          ],
          { fill: C.blue },
          { closed: true },
        ),
        path(
          [
            [126, 98],
            [148, 126],
            [122, 124],
          ],
          { fill: C.blue },
          { closed: true },
        ),
        dot(100, 84, 24, { fill: C.cyan, stroke: C.blue, width: 5 }),
      ],
      10,
    ),
  ],
  chat: [
    halo(C.mist),
    layer(
      [
        rect(84, 76, 104, 46, 18, { fill: C.blue }),
        path(
          [
            [48, 92],
            [44, 116],
            [70, 98],
          ],
          { fill: C.blue },
          { closed: true },
        ),
      ],
      pop(84, 80, 4),
    ),
    ...[0, 1, 2].map((i) =>
      layer([dot(62 + i * 22, 76, 11, { fill: C.white })], {
        p: K([14 + i * 6, [0, 0]], [22 + i * 6, [0, -7]], [30 + i * 6, [0, 0]], [120, [0, 0]]),
        o: K([0, 0], [14, 100], [108, 100], [114, 0]),
      }),
    ),
    layer(
      [rect(124, 136, 92, 42, 18, { fill: C.white, stroke: C.pale, width: 3 })],
      pop(124, 136, 46),
    ),
    wipe(96, 136, 54, 60, C.green, 9),
  ],
  design: [
    halo(C.lilac),
    layer([rect(100, 102, 112, 112, 14, { fill: C.white, stroke: C.violet, width: 3 })]),
    layer(
      [
        path(
          [
            [56, 138],
            [84, 74],
            [116, 126],
            [144, 70],
          ],
          { stroke: C.blue, width: 6 },
          { trim: K([4, 0], [60, 100], [120, 100]) },
        ),
      ],
      { o: K([0, 100], [106, 100], [118, 0]) },
    ),
    ...[
      [56, 138],
      [84, 74],
      [116, 126],
      [144, 70],
    ].map(([x, y], i) =>
      layer(
        [rect(x, y, 12, 12, 3, { fill: C.white, stroke: C.violet, width: 4 })],
        pop(x, y, 6 + i * 16),
      ),
    ),
    layer(
      [
        path(
          [
            [0, 0],
            [10, -30],
            [26, -14],
          ],
          { fill: C.amber, stroke: C.navy, width: 3 },
          { closed: true },
        ),
      ],
      {
        p: K([4, [56, 138]], [22, [84, 74]], [42, [116, 126]], [60, [144, 70]], [120, [144, 70]]),
        o: K([0, 100], [104, 100], [114, 0]),
      },
    ),
  ],
  launch: [
    halo(C.mint),
    ...screen(100, 92, 132, 92),
    wipe(48, 84, 60, 6, C.navy, 10),
    wipe(48, 102, 84, 14, C.grey),
    layer([
      rect(100, 148, 34, 12, 4, { fill: C.grey }),
      rect(100, 158, 70, 8, 4, { fill: C.grey }),
    ]),
    ...check(150, 136, 40, 108, 44),
    ...[
      [40, 50, C.amber],
      [160, 46, C.violet],
      [34, 130, C.cyan],
    ].map(([x, y, color], i) =>
      layer(
        [rect(x, y, 10, 10, 2, { fill: color })],
        around(x, y, {
          r: K([0, 0], [120, 180]),
          o: K([40 + i * 6, 0], [56 + i * 6, 100], [106, 0], [120, 0]),
        }),
      ),
    ),
  ],
  discover: [
    halo(C.sand),
    layer(
      [
        dot(100, 88, 78, { fill: C.sand, stroke: C.amber, width: 7 }),
        rect(100, 138, 36, 12, 5, { fill: C.navy }),
        rect(100, 154, 26, 10, 5, { fill: C.navy }),
      ],
      around(100, 100, { s: K([0, [97, 97]], [60, [103, 103]], [120, [97, 97]]) }),
    ),
    layer([
      path(
        [
          [86, 92],
          [100, 78],
          [114, 92],
        ],
        { stroke: C.amber, width: 6 },
      ),
      path(
        [
          [100, 80],
          [100, 124],
        ],
        { stroke: C.amber, width: 5 },
      ),
    ]),
    ...[
      [100, 24, 100, 36],
      [40, 46, 50, 56],
      [160, 46, 150, 56],
      [26, 92, 42, 92],
      [174, 92, 158, 92],
    ].map(([x, y, x2, y2], i) =>
      layer(
        [
          path(
            [
              [x, y],
              [x2, y2],
            ],
            { stroke: C.amber, width: 6 },
          ),
        ],
        { o: K([0, 10], [20 + i * 8, 100], [90, 100], [120, 10]) },
      ),
    ),
  ],
  plan: [
    halo(C.mist),
    layer([
      path(
        [
          [100, 66],
          [100, 100],
          [54, 100],
          [54, 128],
        ],
        { stroke: C.sky, width: 4 },
        { trim: K([10, 0], [44, 100], [120, 100]) },
      ),
      path(
        [
          [100, 66],
          [100, 100],
          [146, 100],
          [146, 128],
        ],
        { stroke: C.sky, width: 4 },
        { trim: K([10, 0], [44, 100], [120, 100]) },
      ),
      path(
        [
          [100, 66],
          [100, 128],
        ],
        { stroke: C.sky, width: 4 },
        { trim: K([10, 0], [44, 100], [120, 100]) },
      ),
    ]),
    layer(
      [rect(100, 52, 62, 34, 10, { fill: C.blue })],
      around(100, 52, {
        s: K([0, [100, 100]], [10, [108, 108]], [20, [100, 100]], [120, [100, 100]]),
      }),
    ),
    ...[
      [54, C.violet],
      [100, C.cyan],
      [146, C.green],
    ].map(([x, color], i) =>
      layer([rect(x, 142, 36, 34, 10, { fill: color })], pop(x, 142, 36 + i * 8)),
    ),
  ],
};
const connector = [
  layer([
    path(
      [
        [4, 12],
        [68, 12],
      ],
      { stroke: C.sky, width: 2, dash: [4, 5] },
    ),
  ]),
  ...[0, 30].map((t) =>
    layer([dot(0, 12, 9, { fill: C.blue })], {
      p: K([t, [2, 0]], [t + 50, [70, 0]], [120, [70, 0]]),
      o: K([t, 0], [t + 8, 100], [t + 44, 100], [t + 52, 0], [120, 0]),
    }),
  ),
];
// Proposal review: a page is scanned from top to bottom while review checks pop in.
art.proposal = [
  halo(C.mist),
  ...screen(92, 100, 140, 112),
  wipe(34, 70, 58, 6, C.navy, 9),
  wipe(34, 84, 44, 12, C.violet, 9),
  wipe(34, 100, 76, 18, C.grey, 5),
  wipe(34, 110, 60, 22, C.grey, 5),
  layer([rect(52, 126, 36, 12, 6, { fill: C.blue })], pop(52, 126, 28)),
  layer([rect(130, 96, 34, 40, 8, { fill: C.pale })], pop(130, 96, 20)),
  layer([rect(92, 0, 136, 3, 1.5, { fill: C.cyan })], {
    p: K([0, [0, 52]], [60, [0, 150]], [120, [0, 52]]),
    o: 90,
  }),
  layer([rect(92, 0, 136, 22, 4, { fill: C.sky })], {
    p: K([0, [0, 41]], [60, [0, 139]], [120, [0, 41]]),
    o: 14,
  }),
  layer([rect(166, 66, 52, 22, 11, { fill: C.white, stroke: C.pale, width: 2 })], pop(166, 66, 24)),
  ...check(152, 66, 26, 110, 14),
  layer(
    [rect(166, 100, 52, 22, 11, { fill: C.white, stroke: C.pale, width: 2 })],
    pop(166, 100, 44),
  ),
  ...check(152, 100, 46, 110, 14),
  layer(
    [rect(166, 134, 52, 22, 11, { fill: C.white, stroke: C.pale, width: 2 })],
    pop(166, 134, 64),
  ),
  ...check(152, 134, 66, 110, 14),
];

const file = (name, layers, w = 200, h = 200) => ({
  v: '5.7.4',
  fr: 40,
  ip: 0,
  op: 120,
  w,
  h,
  nm: name,
  ddd: 0,
  assets: [],
  layers: [...layers].reverse().map(({ shapes, ks }, index) => ({
    ddd: 0,
    ind: index + 1,
    ty: 4,
    nm: `${name}-${index + 1}`,
    sr: 1,
    ks: {
      ...ks,
      p: ks.p.a ? ks.p : { a: 0, k: [...ks.p.k, 0] },
    },
    ao: 0,
    // Later shapes are drawn first in Lottie, so keep the written back-to-front order.
    shapes: [...shapes].reverse(),
    ip: 0,
    op: 121,
    st: 0,
    bm: 0,
  })),
});

await mkdir('public/lottie', { recursive: true });
for (const [name, layers] of Object.entries(art))
  await writeFile(`public/lottie/${name}.json`, JSON.stringify(file(name, layers)));
await writeFile(
  'public/lottie/connector.json',
  JSON.stringify(file('connector', connector, 72, 24)),
);
console.log(`Built ${Object.keys(art).length + 1} Lottie files`);
