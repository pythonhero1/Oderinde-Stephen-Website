// Figma hub (/platforms/figma/): design work in Figma and turning Figma designs into live
// websites on each platform. Facts reviewed against Figma's Help Center in December 2026.
import type { Hub, HubChild } from './types';
import { platformGuides } from '../platforms';

const hubPath = 'platforms/figma';
const href = (slug: string) => `/${hubPath}/${slug}/`;
const devMode = [
  'Figma Help Center: guide to Dev Mode',
  'https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode',
] as const;

const handoff = (
  slug: string,
  platform: string,
  extra: Partial<HubChild> & Pick<HubChild, 'answer' | 'example' | 'pairs' | 'icon' | 'tools'>,
): HubChild => ({
  slug,
  title: `Figma to ${platform} Development`,
  name: `Figma to ${platform}`,
  group: 'build',
  badge: `Built on ${platform}`,
  scene: 'figma',
  sceneLabel: `Your Figma design, live on ${platform}`,
  nodes: ['Figma', 'Plan', 'Build', 'Compare'],
  highlights: [
    'Built from your Figma file',
    'Responsive on every screen',
    `Editable in ${platform}`,
    'Checked against the design',
  ],
  noun: `Figma to ${platform}`,
  intro: `Turn your Figma design into a ${platform} website: built faithfully from the file, responsive on every screen and editable by your team in ${platform}.`,
  scope: [
    'Review the Figma file for styles, components and missing responsive states.',
    `Build the design in ${platform}, matching styles and components to its editor.`,
    'Check the build against the design on every screen size.',
  ],
  decision: `Choose this when the design is approved in Figma and ${platform} is the right platform for how your team will run the site.`,
  handover: `Compare the live site with the Figma file together and walk through editing in ${platform}.`,
  enquiry: 'Share the Figma file, the pages that are final and your platform account details.',
  faqs: [
    [
      `Can every Figma design be built in ${platform}?`,
      `Most can. Where ${platform} works differently, I flag it during the file review and suggest the closest editable solution.`,
    ],
    [
      'Do I need mobile designs in Figma?',
      'They help. Without them, I propose mobile layouts for approval before building.',
    ],
  ],
  deliverables: [
    ['File review', 'Styles, components and missing states noted.'],
    [`${platform} build`, 'Pages and components built and editable.'],
    ['Design check', 'Live site compared with the Figma file.'],
  ],
  check: 'Make sure the Figma file is final and uses consistent styles and components.',
  costs: `The quote depends on pages, components, missing responsive designs and ${platform} features.`,
  source: devMode,
  ...extra,
});

const children: HubChild[] = [
  // ── Design in Figma ───────────────────────────────────────────────────
  {
    slug: 'design-system',
    title: 'Figma Design System Development',
    name: 'Figma design system',
    group: 'design',
    badge: 'Consistency',
    icon: 'components',
    scene: 'template',
    sceneLabel: 'One source of truth for your brand',
    nodes: ['Variables', 'Styles', 'Components', 'Library'],
    highlights: [
      'Colour, type and spacing variables',
      'Components with every state',
      'Shared team library',
      'Ready for developers',
    ],
    noun: 'a Figma design system',
    answer:
      'A Figma design system is a shared library of variables, styles and components, such as buttons, forms and cards with all their states, that designers reuse and developers build from. It keeps a brand consistent across pages and products and makes new designs and builds faster.',
    tools: 'Figma variables, styles, components, team libraries, Dev Mode',
    intro:
      'Build a Figma design system your team can rely on: variables for colour, type and spacing, components with every state and a shared library developers build from.',
    scope: [
      'Audit existing designs and agree the tokens and components needed.',
      'Build variables, styles and components with documented states.',
      'Publish the library and show designers and developers how to use it.',
    ],
    decision:
      'Choose a design system when several people design or build for your brand, or pages keep drifting apart.',
    handover:
      'Walk through the library with designers and developers and agree how changes are made.',
    enquiry: 'Share your current designs, brand guidelines and who will use the system.',
    faqs: [
      [
        'Do small businesses need a design system?',
        'A small one, yes: core styles and a few components save time on every new page.',
      ],
      [
        'Will it work with our developers?',
        'Yes. Variables and components map to code, and Dev Mode shows developers the details.',
      ],
    ],
    deliverables: [
      ['System plan', 'Tokens, components and naming agreed.'],
      ['Figma library', 'Variables, styles and components with states.'],
      ['Usage guide', 'How to use and change the system.'],
    ],
    example: [
      'A growing company with drifting pages',
      'A company whose pages had five button styles gets a small system of variables and components, so new pages match without checking each one.',
    ],
    check: 'Agree who owns the library and approves changes.',
    costs: 'The quote depends on the number of components and states.',
    source: [
      'Figma Help Center: introduction to design systems',
      'https://help.figma.com/hc/en-us/articles/14552901442839-Overview-Introduction-to-design-systems',
    ],
    pairs: ['prototyping', 'figma-to-wordpress', 'figma-to-shopify'],
    priceKey: 'platforms/figma',
    capabilities: {
      can: [
        'Variables for colour, type and spacing, with modes',
        'Components with variants and states',
        'Shared libraries across files and teams',
        'Developer handoff through Dev Mode',
      ],
      limits: [
        'Needs an owner to stay up to date',
        'Code still has to be built separately',
        'Library features depend on the Figma plan',
        'Too large a system slows small teams down',
      ],
    },
  },
  {
    slug: 'prototyping',
    title: 'Figma Prototyping & UX Design',
    name: 'Figma prototyping',
    group: 'design',
    badge: 'Test before building',
    icon: 'prototype',
    scene: 'figma',
    sceneLabel: 'Click through it before it is built',
    nodes: ['Flows', 'Screens', 'Prototype', 'Test'],
    highlights: [
      'Key journeys mapped first',
      'Clickable prototypes',
      'Tested with real users',
      'Changes made before code',
    ],
    noun: 'Figma prototyping',
    answer:
      'Figma prototyping links designed screens into a clickable flow, with interactions and transitions, so a website or app journey can be tested with real people before anything is built. Changing a prototype costs far less than changing a finished site.',
    tools: 'Figma prototyping, interactions, Figma Make for functional prototypes',
    intro:
      'Test your website before it is built: key journeys designed as clickable Figma prototypes, tried with real people and improved before any code is written.',
    scope: [
      'Map the journeys that matter most, such as booking or checkout.',
      'Design screens and link them into a clickable prototype.',
      'Test with real people and update the design.',
    ],
    decision: 'Choose prototyping when a journey is new, complex or expensive to get wrong.',
    handover: 'Share the prototype, the test notes and the design changes made.',
    enquiry: 'Describe the journey you want to test and who your users are.',
    faqs: [
      [
        'How realistic is a Figma prototype?',
        'Realistic enough to test navigation and understanding. For working data, Figma Make can build functional prototypes.',
      ],
      ['How many people should test it?', 'Even five people usually reveal the biggest problems.'],
    ],
    deliverables: [
      ['Journey map', 'The flows to design and test.'],
      ['Clickable prototype', 'Screens linked with interactions.'],
      ['Test notes', 'What people struggled with and what changed.'],
    ],
    example: [
      'A booking flow tested before launch',
      'A clinic tested a new booking flow as a prototype; people missed the step for choosing a practitioner, so it moved to the start before anything was built.',
    ],
    check: 'Find a few real customers who can test the prototype.',
    costs: 'The quote depends on the number of screens, journeys and testing sessions.',
    source: [
      'Figma Help Center: guide to prototyping',
      'https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma',
    ],
    pairs: ['design-system', 'figma-sites', 'figma-to-wordpress'],
    priceKey: 'platforms/figma',
  },
  {
    slug: 'figma-sites',
    title: 'Figma Sites Website Development',
    name: 'Figma Sites',
    group: 'design',
    badge: 'Publish from Figma',
    icon: 'publish',
    scene: 'canvas',
    sceneLabel: 'Designed and published in Figma',
    nodes: ['Design', 'Breakpoints', 'Publish', 'Domain'],
    highlights: [
      'Designed and published in Figma',
      'Responsive breakpoints',
      'Custom domain connected',
      'Limits checked first',
    ],
    noun: 'Figma Sites',
    answer:
      'Figma Sites lets designers publish a website directly from Figma. Sites are designed with responsive breakpoints, published to a figma.site address and can be connected to a custom domain. Publishing needs a Full seat, and Figma Sites does not include Dev Mode.',
    tools: 'Figma Sites, breakpoints, interactions, custom domains',
    intro:
      'Publish a simple website straight from Figma: designed with responsive breakpoints, published with Figma Sites and connected to your domain, after checking it fits your needs.',
    scope: [
      'Check that Figma Sites covers what the site needs.',
      'Design pages with breakpoints and interactions.',
      'Publish, connect the domain and check SEO basics.',
    ],
    decision:
      'Choose Figma Sites for simple sites owned by a design team. For CMS-heavy sites, stores or larger marketing sites, compare Framer or WordPress.',
    handover: 'Publish an update together and show how to change the domain settings.',
    enquiry: 'Describe the site and who will update it.',
    faqs: [
      [
        'Is Figma Sites a replacement for a website builder?',
        'For simple sites, it can be. It has fewer website features than dedicated builders, so check your needs first.',
      ],
      [
        'Can I use my own domain?',
        'Yes. Sites publish to a figma.site address first, and a custom domain can be connected.',
      ],
    ],
    deliverables: [
      ['Fit check', 'What the site needs and whether Figma Sites covers it.'],
      ['Published site', 'Pages designed with breakpoints and published.'],
      ['Domain and SEO', 'Custom domain connected and basics checked.'],
    ],
    example: [
      'A studio’s one-page launch site',
      'A design studio publishes a one-page launch site from Figma, connected to its domain, without handing the design to a developer.',
    ],
    check: 'Confirm your seat type, because publishing needs a Full seat.',
    costs: 'The quote depends on pages, breakpoints and interactions.',
    source: [
      'Figma Help Center: explore Figma Sites',
      'https://help.figma.com/hc/en-us/articles/31230436657815-Explore-Figma-Sites',
    ],
    pairs: ['prototyping', 'design-system', 'figma-to-framer'],
    capabilities: {
      can: [
        'Publish directly from a Figma design',
        'Responsive breakpoints and interactions',
        'A custom domain after publishing',
        'No separate build step for simple sites',
      ],
      limits: [
        'Publishing needs a Full seat',
        'Dev Mode is not available in Figma Sites',
        'The figma.site subdomain cannot be changed',
        'Fewer website features than dedicated builders',
      ],
    },
  },

  // ── Figma to a live website ───────────────────────────────────────────
  handoff('figma-to-wordpress', 'WordPress', {
    icon: 'blocks',
    tools: 'Figma Dev Mode, WordPress block themes or page builders',
    answer:
      'Figma to WordPress turns a Figma design into a WordPress website. The design’s styles and components are rebuilt as a block theme with patterns, or in a page builder such as Elementor or Bricks, so the site matches the design and the team can edit content without breaking it.',
    example: [
      'An agency design built for a client',
      'An agency’s Figma design is built as a WordPress block theme, with each component turned into an editable pattern for the client’s team.',
    ],
    pairs: ['design-system', 'figma-to-shopify', 'figma-to-wix-studio'],
    related: ['WordPress website design', '/platforms/wordpress/website-design/'],
    priceKey: 'platforms/wordpress',
  }),
  handoff('figma-to-shopify', 'Shopify', {
    icon: 'cart',
    tools: 'Figma Dev Mode, Shopify theme sections and blocks, Liquid',
    answer:
      'Figma to Shopify turns a Figma store design into a Shopify theme. Templates and components are rebuilt as theme sections and blocks in Liquid, either by customising an existing theme or building a custom one, so merchandisers can edit pages in the theme editor.',
    example: [
      'A brand redesign for a Shopify store',
      'A brand’s new Figma store design is built as theme sections, so the team can rearrange the homepage and product pages in the theme editor.',
    ],
    pairs: ['design-system', 'figma-to-wordpress', 'prototyping'],
    related: ['Custom Shopify theme', '/platforms/shopify/custom-theme-development/'],
  }),
  handoff('figma-to-wix-studio', 'Wix Studio', {
    icon: 'wix-studio',
    tools: 'Figma, Wix Studio breakpoints, CSS grid and design library',
    answer:
      'Figma to Wix Studio turns a Figma design into a Wix Studio website. Styles become the site’s design library, layouts are rebuilt with Wix Studio’s responsive breakpoints and grids, and repeated content uses the CMS, so the client can edit the site after handover.',
    example: [
      'An agency handing a site to a client',
      'An agency builds its Figma design in Wix Studio with a design library and CMS, so the client updates content without breaking layouts.',
    ],
    pairs: ['design-system', 'figma-to-wordpress', 'figma-to-framer'],
    related: ['Wix Studio development', '/platforms/wix/wix-studio/'],
  }),
  {
    ...handoff('figma-to-framer', 'Framer', {
      icon: 'motion',
      tools: 'Figma, Framer’s Figma import plugin',
      answer: '',
      example: ['', ''],
      pairs: [],
    }),
    href: '/platforms/framer/figma-to-framer/',
    intro:
      'Turn your Figma design into a live Framer site, imported and rebuilt as responsive components.',
  },
];

export const figma: Hub = {
  key: 'figma',
  name: 'Figma',
  eyebrow: 'FIGMA',
  startAccent: 'a Figma project?',
  allLabel: 'All Figma services',
  heroLinks: [
    ['Design in Figma', '#figma-design'],
    ['Figma to a live website', '#figma-build'],
  ],
  path: hubPath,
  parents: [['Platforms', '/platforms/']],
  role: 'website and product designer',
  docsLabel: 'Figma Help Center',
  groups: [
    {
      key: 'design',
      eyebrow: 'DESIGN IN FIGMA',
      title: 'Design, test and publish in Figma',
      intro: 'Design systems, clickable prototypes and simple sites published with Figma Sites.',
    },
    {
      key: 'build',
      eyebrow: 'FIGMA TO A LIVE WEBSITE',
      title: 'Turn your Figma design into a website',
      intro: 'Approved designs built on the platform that suits how your team will run the site.',
    },
  ],
  children,
  routes: [
    {
      icon: 'prototype',
      question: 'Not sure the journey works?',
      label: 'Test it as a Figma prototype',
      href: href('prototyping'),
    },
    {
      icon: 'components',
      question: 'Pages drifting apart?',
      label: 'Build a Figma design system',
      href: href('design-system'),
    },
    {
      icon: 'handoff',
      question: 'Design approved?',
      label: 'Choose the platform to build it on',
      href: '#figma-build',
    },
    {
      icon: 'publish',
      question: 'Want to publish from Figma?',
      label: 'Check if Figma Sites fits',
      href: href('figma-sites'),
    },
  ],
  startIntro:
    'Design in Figma when you want to see and approve the website before it is built. Then choose the platform by how your team will run the site, not by the design tool.',
  guides: [
    { title: 'WordPress services', href: '/platforms/wordpress/', note: 'Build on WordPress' },
    { title: 'Framer services', href: '/platforms/framer/', note: 'Build on Framer' },
    { title: 'Shopify services', href: '/platforms/shopify/', note: 'Build on Shopify' },
    { title: 'All platforms', href: '/platforms/', note: 'Every platform I work with' },
  ],
  childGuides: [
    {
      title: 'All Figma services',
      href: '/platforms/figma/',
      note: 'Design and build from Figma',
    },
  ],
  about: {
    eyebrow: 'FIGMA GUIDES',
    title: 'About',
    accent: 'Figma.',
    paragraphs: platformGuides.find((guide) => guide.slug === 'figma')?.what ?? [],
  },
  capsIntro:
    'Figma is where the website is designed and agreed. What it can publish on its own is limited, so knowing where it stops helps you choose the build platform.',
  capsSource: 'the Figma Help Center',
  capsNote:
    'Figma changes its features and seat types often, so I confirm what your plan includes before scoping the work.',
};
