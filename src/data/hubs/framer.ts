// Framer hub (/platforms/framer/): building with Framer, improving and moving sites, and website
// types. Facts reviewed against Framer's own pages, Academy and Help Center in December 2026.
import type { Hub, HubChild } from './types';
import { platformGuides } from '../platforms';

const hubPath = 'platforms/framer';
const href = (slug: string) => `/${hubPath}/${slug}/`;
const framerCms = ['Framer: CMS', 'https://www.framer.com/cms/'] as const;

const children: HubChild[] = [
  // ── Build with Framer ─────────────────────────────────────────────────
  {
    slug: 'website-design',
    title: 'Framer Website Design & Development',
    name: 'Framer website design',
    group: 'build',
    badge: 'Design-led sites',
    icon: 'design',
    scene: 'motion',
    sceneLabel: 'Designed on a canvas, published as a site',
    nodes: ['Design', 'Components', 'Breakpoints', 'Publish'],
    highlights: [
      'Designed and built on one canvas',
      'Responsive breakpoints checked',
      'Reusable components',
      'Hosting, SEO and analytics built in',
    ],
    noun: 'Framer website design',
    answer:
      'Framer is a visual website builder where pages are designed on a canvas and published as a hosted site, with responsive breakpoints, reusable components, a CMS, built-in SEO settings and analytics. It suits design-led marketing sites that a team wants to update without a developer.',
    tools: 'Framer canvas, components, breakpoints, Framer hosting',
    intro:
      'Get a design-led website built in Framer: designed and built on one canvas, responsive on every screen and easy for your team to update without a developer.',
    scope: [
      'Plan pages, content and the main action visitors should take.',
      'Design and build pages with components and responsive breakpoints.',
      'Set SEO settings, connect the domain and publish.',
    ],
    decision:
      'Choose Framer for marketing sites where design and speed of change matter. For stores, bookings or complex features, compare Shopify, Wix or WordPress.',
    handover: 'Edit text, images and a CMS item together, and publish a change.',
    enquiry: 'Share your brand, the pages you need and sites you like.',
    faqs: [
      [
        'Is Framer good for business websites?',
        'For design-led marketing sites, yes. It has fewer built-in business tools, such as stores and bookings, than Wix or Shopify.',
      ],
      [
        'Can my team edit a Framer site?',
        'Yes. Editors can change content and CMS items on the canvas, and extra editors are billed per seat.',
      ],
    ],
    deliverables: [
      ['Page plan', 'Pages, content and calls to action.'],
      ['Framer site', 'Designed, responsive and built with components.'],
      ['Launch and handover', 'SEO, domain and an editing walkthrough.'],
    ],
    example: [
      'A consultancy relaunching its brand',
      'A consultancy launches a new brand on Framer with a small set of components, so its team builds new service pages without breaking the design.',
    ],
    check: 'Decide who will edit the site, because extra editors are billed per seat.',
    costs: 'The quote depends on pages, components, CMS and animation.',
    source: ['Framer: CMS, hosting and site tools', 'https://www.framer.com/cms/'],
    pairs: ['cms-website', 'animations', 'seo'],
    related: ['Business website development', '/business-website-development/'],
    priceKey: 'platforms/framer',
    capabilities: {
      can: [
        'Design and build on one visual canvas',
        'Responsive breakpoints and reusable components',
        'Hosting, SEO settings and analytics built in',
        'AI agents for layouts and content, editable on the canvas',
      ],
      limits: [
        'No built-in online store or booking system',
        'Extra editors are billed per seat',
        'Redirects and staging need the Pro plan',
        'Complex logic needs custom code components',
      ],
    },
  },
  {
    slug: 'figma-to-framer',
    title: 'Figma to Framer Development',
    name: 'Figma to Framer',
    group: 'build',
    badge: 'From design file',
    icon: 'handoff',
    scene: 'figma',
    sceneLabel: 'Your Figma design, live in Framer',
    nodes: ['Figma', 'Import', 'Refine', 'Publish'],
    highlights: [
      'Figma layouts imported',
      'Rebuilt as responsive components',
      'Interactions added in Framer',
      'Published without exporting code',
    ],
    noun: 'Figma to Framer',
    answer:
      'Figma to Framer turns a Figma design into a live website. Framer’s import plugin copies Figma layers onto the Framer canvas as editable elements, which are then refined into responsive layouts and components, given interactions and published on Framer hosting without exporting code.',
    tools: 'Figma, Framer’s Figma import plugin, Framer components and breakpoints',
    intro:
      'Turn your Figma design into a live Framer site: layouts imported, rebuilt as responsive components, given interactions and published without a separate development step.',
    scope: [
      'Review the Figma file for structure, styles and responsive states.',
      'Import, then rebuild layouts as clean, responsive components.',
      'Add interactions, test every breakpoint and publish.',
    ],
    decision:
      'Choose Figma to Framer when the design is ready in Figma and the site is a marketing site your team will edit.',
    handover: 'Compare the live site with the Figma file and walk through the components.',
    enquiry: 'Share the Figma file and tell me which pages are final.',
    faqs: [
      [
        'Does the import give a finished site?',
        'No. Imported layers need to be rebuilt into responsive layouts and components, which is where most of the work is.',
      ],
      [
        'Do I need mobile designs in Figma?',
        'They help. Without them, I design the mobile layouts in Framer and share them for approval.',
      ],
      [
        'Is the Figma to Framer plugin free?',
        'Yes. Framer’s Figma to HTML with Framer plugin is free to install from the Figma Community. You only pay Framer when you publish the site on a paid plan.',
      ],
      [
        'Will my Figma prototype animations carry over to Framer?',
        'No. Prototype links, transitions, hover states and scroll effects are rebuilt in Framer as interactions and component variants. Framer’s own motion tools usually do more than a Figma prototype can.',
      ],
      [
        'Do changes in Figma sync to Framer?',
        'No. The plugin copies a snapshot. If a section changes in Figma after import, copy it again, or make the change directly in Framer.',
      ],
      [
        'Can my team edit the Framer site after it is built?',
        'Yes. Text, images and CMS content are edited on the Framer canvas or in the CMS, and the handover walks your team through the components.',
      ],
      [
        'How much does Figma to Framer development cost?',
        'My Figma to Framer builds start from £500 for up to five pages, with extra pages from £70. The Framer site plan you need to publish on your own domain is paid to Framer separately.',
      ],
      [
        'How long does a Figma to Framer build take?',
        'It depends on the number of pages, how many components and states need building and whether tablet and phone designs exist. The proposal sets out a timeline with a milestone for each stage.',
      ],
      [
        'Can I export HTML from Framer?',
        'No. Framer hosts and publishes the site itself and does not export raw HTML, CSS or JavaScript. If you need code to host elsewhere, build from Figma to a coded site instead.',
      ],
      [
        'Can I convert a Framer site back to Figma?',
        'Not with the same plugin: it only copies from Figma to Framer. To get a Framer design back into Figma, rebuild it or use a tool that captures a live page as Figma layers, which gives a static copy rather than a link.',
      ],
    ],
    deliverables: [
      ['File review', 'Styles, components and missing states noted.'],
      ['Framer build', 'Responsive pages and components built.'],
      ['Comparison check', 'Live site checked against the design.'],
    ],
    example: [
      'A product launch site designed in Figma',
      'A team designed a launch site in Figma; it was rebuilt in Framer with responsive components and published before the launch date.',
    ],
    check: 'Make sure the Figma file uses consistent styles and auto layout where possible.',
    costs:
      'Builds start from £500 for up to five pages, then £70 for each extra page. The quote depends on the number of pages, how many components and states need building and whether tablet and phone designs exist in Figma. Framer’s site plan is paid to Framer separately.',
    priceKey: 'platforms/framer',
    source: [
      'Framer Academy: importing from Figma',
      'https://www.framer.com/academy/lessons/framer-fundamentals-importing-from-figma-and-the-web',
    ],
    sections: [
      {
        kind: 'steps',
        eyebrow: 'HOW IT WORKS',
        title: 'How to import a Figma design into Framer,',
        accent: 'step by step.',
        intro: [
          'Framer’s official plugin, Figma to HTML with Framer, copies frames, layers and their visual structure from Figma and pastes them onto the Framer canvas as editable elements. It is a copy-and-paste bridge, not a code export, and it does not keep the two files in sync.',
          'The import gets the design onto the canvas. Turning it into a website that works on every screen is the second, larger part of the job.',
        ],
        steps: [
          ['Install the plugin', 'Install the free plugin from the Figma Community.'],
          [
            'Select one section',
            'Select one section at a time: navigation, then the hero, then each content block.',
          ],
          ['Copy and paste', 'Copy it with the plugin and paste it onto a Framer page.'],
          [
            'Check it straight away',
            'Check fonts, images, spacing and the phone width straight away.',
          ],
          ['Rebuild for the web', 'Rebuild the section with stacks, components and breakpoints.'],
          [
            'Repeat and publish',
            'Repeat for every section, then add interactions, SEO settings and publish.',
          ],
        ],
      },
      {
        kind: 'tiles',
        eyebrow: 'BEFORE YOU IMPORT',
        title: 'How to prepare your Figma file',
        accent: 'for Framer.',
        intro: [
          'A tidy Figma file imports cleanly and needs less rebuilding. The closer the file is to how a website behaves, the faster the Framer build.',
        ],
        tiles: [
          [
            'layout',
            'Auto layout',
            'Use auto layout: it becomes Framer stacks, which resize properly.',
          ],
          ['styles', 'Styles', 'Set colour and text styles, and use them everywhere.'],
          [
            'components',
            'Components',
            'Make components for anything that repeats, with hover and open states.',
          ],
          [
            'devices',
            'Breakpoints',
            'Design tablet and phone layouts, or note what should happen at each size.',
          ],
          [
            'content',
            'Real content',
            'Use real content instead of placeholder text where you can.',
          ],
          [
            'assets',
            'Assets and fonts',
            'Export logos and icons as SVG, and check your fonts have a web licence.',
          ],
          [
            'cms',
            'Layers and CMS',
            'Name layers, delete hidden ones and mark which content belongs in the CMS.',
          ],
        ],
      },
      {
        kind: 'transfer',
        eyebrow: 'WHAT CARRIES OVER',
        title: 'What transfers from Figma to Framer,',
        accent: 'and what is rebuilt.',
        intro: [
          'The plugin brings the look of the design across. The parts that make it a working website are added in Framer.',
        ],
        from: [
          'Comes across with the plugin',
          ['Layers, groups and structure', 'Text that stays editable', 'Images', 'Visual styling'],
        ],
        to: [
          'Added or rebuilt in Framer',
          [
            'Custom fonts that fall back to a default',
            'Tablet and phone breakpoints',
            'Prototype links and animations',
            'Reusable components and variants',
            'CMS collections',
            'Forms',
            'Page titles, descriptions and redirects',
          ],
        ],
        link: [
          'Framer Academy: importing from Figma',
          'https://www.framer.com/academy/lessons/framer-fundamentals-importing-from-figma-and-the-web',
        ],
      },
      {
        kind: 'fixes',
        eyebrow: 'TROUBLESHOOTING',
        title: 'Figma to Framer not working?',
        accent: 'Common import problems.',
        intro: [
          'Most import problems come from the size of the selection, fonts or fixed widths in the Figma file. These are the usual fixes.',
        ],
        fixes: [
          [
            'Nothing pastes, or parts are missing',
            'The selection is usually too large. Copy one section at a time, and re-upload any images that did not come across.',
          ],
          [
            'The fonts changed after import',
            'Framer falls back to a default when it does not have the font. Upload the font files to Framer, with a licence that covers web use, and reapply them.',
          ],
          [
            'The page scrolls sideways on a phone',
            'Fixed widths from Figma are wider than the screen. Set widths to fill the container with a maximum width instead.',
          ],
          [
            'Layers overlap at smaller sizes',
            'Absolute positions do not adapt. Rebuild the area as a stack or grid so items move with the screen.',
          ],
          [
            'Hover and menu states are missing',
            'They are not part of a static frame. Rebuild them as component variants in Framer.',
          ],
        ],
      },
      {
        kind: 'compare',
        eyebrow: 'FRAMER VS FIGMA',
        title: 'Framer vs Figma:',
        accent: 'what each one is for.',
        intro: [
          'Figma and Framer are separate companies and separate tools. Figma is where teams design and prototype screens. Framer is a website builder that also hosts, publishes and manages the live site, with breakpoints, a CMS, SEO settings and analytics.',
          'Many teams use both: design and approve in Figma, then build and publish in Framer. If your site is a marketing site your team will edit, Framer avoids a separate coding step.',
        ],
        columns: ['Figma', 'Framer'],
        rows: [
          ['Made for', 'Designing and prototyping screens', 'Building and publishing websites'],
          [
            'What you get',
            'Design files and clickable prototypes',
            'A live website on Framer hosting',
          ],
          ['Screen sizes', 'Frames you design for each size', 'Breakpoints on the live site'],
          ['Motion', 'Prototype links and transitions', 'Interactions and animations on the site'],
          [
            'After launch',
            'The design file stays the reference',
            'Your team edits text, images and the CMS',
          ],
          ['Company', 'Figma', 'Framer, a separate company'],
        ],
        link: ['Framer website design and development', '/platforms/framer/website-design/'],
      },
      {
        kind: 'routes',
        eyebrow: 'THE OTHER DIRECTION',
        title: 'Framer to Figma,',
        accent: 'and Framer to HTML.',
        intro: [
          'The plugin only works one way, from Figma to Framer. These are the routes for everything else.',
        ],
        routes: [
          [
            'Framer',
            'Figma',
            'Rebuild the design in Figma, or use a tool that captures a live page as Figma layers. Either way you get a copy, not a connection.',
          ],
          [
            'Framer',
            'HTML',
            'Framer does not export raw HTML, CSS or JavaScript: it hosts and publishes the site itself. If a project must be handed over as code or hosted elsewhere, a coded build from Figma, for example Figma to WordPress, is the better route.',
          ],
          [
            'Coded site',
            'Framer',
            'Moving an existing coded site into Framer means rebuilding it on the Framer canvas.',
          ],
        ],
        link: ['Figma to WordPress development', '/platforms/figma/figma-to-wordpress/'],
      },
      {
        kind: 'choice',
        eyebrow: 'PLUGIN OR DEVELOPER',
        title: 'Use the plugin yourself,',
        accent: 'or hire a Figma to Framer developer?',
        intro: [
          'Both routes start with the same plugin. The difference is who turns the import into a finished website.',
        ],
        options: [
          {
            tag: 'Do it yourself',
            title: 'Use the plugin',
            points: ['A simple page', 'You rebuild it yourself', 'You look after it yourself'],
          },
          {
            tag: 'Have it built',
            title: 'Hire a developer',
            points: [
              'Several pages, components or a CMS',
              'A launch date to hit',
              'Works on every screen size from day one',
            ],
          },
        ],
        checklist: [
          'Whoever builds it, check these before launch:',
          [
            'Every page at desktop, tablet and phone widths, on a real phone too.',
            'Navigation, forms and links.',
            'A unique title and description on each page, and alt text on images.',
            'Favicon, social sharing image, analytics and the cookie banner.',
            'Your domain connected, with HTTPS.',
          ],
        ],
      },
    ],
    pairs: ['website-design', 'animations', 'cms-website'],
    related: ['Figma website design', '/platforms/figma/'],
  },
  {
    slug: 'cms-website',
    title: 'Framer CMS Website Development',
    name: 'Framer CMS',
    group: 'build',
    badge: 'Dynamic content',
    icon: 'cms-website',
    scene: 'dashboard',
    sceneLabel: 'Content your team updates in one place',
    nodes: ['Collections', 'Fields', 'Pages', 'Lists'],
    highlights: [
      'Collections for blogs, cases or jobs',
      'Detail pages from one template',
      'SEO fields from CMS data',
      'Content imports and bulk updates',
    ],
    noun: 'the Framer CMS',
    answer:
      'The Framer CMS stores repeated content, such as blog posts, case studies or job listings, in collections with fields. One designed template creates a detail page for each item, lists show items anywhere on the site, and page titles and descriptions can be filled from CMS fields. The number of collections depends on the plan.',
    tools: 'Framer CMS collections, fields, detail pages, CSV import',
    intro:
      'Publish repeated content without designing every page: CMS collections for blogs, case studies or jobs, one template for every detail page and SEO filled from your content.',
    scope: [
      'Plan collections, fields and how items appear across the site.',
      'Build templates and lists, and import existing content.',
      'Set SEO fields and show your team how to add items.',
    ],
    decision:
      'Use the CMS for any content you add repeatedly. Check your plan’s collection limits first.',
    handover: 'Add a CMS item together and check its page and listing.',
    enquiry: 'List the types of content you publish and roughly how many items.',
    faqs: [
      [
        'How many CMS collections can I use?',
        'It depends on the plan. Higher plans allow more collections, so I plan the structure around your plan.',
      ],
      [
        'Can I import content from another site?',
        'Yes, with CSV imports or plugins, followed by checks on formatting and images.',
      ],
    ],
    deliverables: [
      ['Content model', 'Collections, fields and where items appear.'],
      ['CMS build', 'Templates, lists and imported content.'],
      ['Editor walkthrough', 'How to add and update items.'],
    ],
    example: [
      'An agency’s case studies',
      'An agency keeps case studies in a CMS collection; each one gets a designed page and appears on service pages automatically.',
    ],
    check: 'Count your content types, since plans limit the number of collections.',
    costs: 'The quote depends on collections, templates and content import.',
    source: framerCms,
    pairs: ['website-design', 'multilingual-website', 'seo'],
    capabilities: {
      can: [
        'Collections with custom fields',
        'One template for every detail page',
        'SEO titles and descriptions from CMS fields',
        'Content imports and bulk updates',
      ],
      limits: [
        'Collection limits depend on the plan',
        'Less suited to very large content libraries',
        'Complex relationships need careful planning',
        'No built-in member-only content',
      ],
    },
  },
  {
    slug: 'multilingual-website',
    title: 'Framer Multilingual Website & Localization',
    name: 'Framer localization',
    group: 'build',
    badge: 'More languages',
    icon: 'languages',
    scene: 'transfer',
    sceneLabel: 'One site, every language',
    nodes: ['Locales', 'Translate', 'Review', 'Publish'],
    highlights: [
      'Locales added to one site',
      'Pages and CMS content translated',
      'Language switcher and routing',
      'Translations reviewed by people',
    ],
    noun: 'a multilingual Framer website',
    answer:
      'A multilingual Framer website uses Framer Localization, a paid add-on, to add locales to one site. Pages, images and CMS content are translated, with automatic translation available, a fallback language shows anything untranslated, and visitors can be routed by browser language while search engines see every locale.',
    tools: 'Framer Localization, Auto Translate, locale settings',
    intro:
      'Publish your Framer site in more than one language: locales added to one site, pages and CMS content translated and reviewed, and visitors routed to the right language.',
    scope: [
      'Choose languages, URLs and what must be translated.',
      'Set up locales, translate content and review key pages.',
      'Test switching, routing and search settings for each language.',
    ],
    decision:
      'Choose Framer Localization when you need one design in several languages. Budget for the add-on and for human review.',
    handover: 'Update a translation together and check it on the live site.',
    enquiry: 'List the languages and pages you need translated.',
    faqs: [
      ['Is localization included in Framer?', 'It is a paid add-on on paid plans.'],
      [
        'Is automatic translation good enough?',
        'It is a strong start. Headlines, calls to action and legal text should be reviewed by a fluent speaker.',
      ],
    ],
    deliverables: [
      ['Language plan', 'Languages, URLs and content to translate.'],
      ['Localized site', 'Locales, translations and routing set up.'],
      ['Language testing', 'Each language checked on the live site.'],
    ],
    example: [
      'A SaaS site in English and German',
      'A software company adds German to its Framer site, with automatic translation reviewed by a native speaker and the CMS blog translated too.',
    ],
    check: 'Decide who will review translations before launch.',
    costs: 'The quote depends on languages, pages and review support.',
    source: [
      'Framer Help: Auto Translate for localization',
      'https://www.framer.com/help/articles/auto-translate-for-localization/',
    ],
    pairs: ['cms-website', 'seo', 'website-design'],
  },
  {
    slug: 'animations',
    title: 'Framer Animations & Interactions',
    name: 'Framer animations',
    group: 'build',
    badge: 'Motion',
    icon: 'motion',
    scene: 'motion',
    sceneLabel: 'Motion that guides, not distracts',
    nodes: ['Scroll', 'Hover', 'Transitions', 'Reduce'],
    highlights: [
      'Scroll and hover effects',
      'Page transitions',
      'Reduced-motion respected',
      'Checked for speed',
    ],
    noun: 'Framer animations and interactions',
    answer:
      'Framer animations and interactions add motion such as scroll effects, hover states and page transitions directly on the canvas, without writing code. Used well, motion guides attention and explains products; it should respect visitors’ reduced-motion settings and not slow the page down.',
    tools: 'Framer effects, interactions, transitions, components',
    intro:
      'Add motion that guides visitors: scroll and hover effects, transitions and animated components, built on the canvas and checked for speed and reduced-motion settings.',
    scope: [
      'Decide where motion helps understanding and where it distracts.',
      'Build effects and interactions on the canvas and in components.',
      'Test speed, phones and reduced-motion settings.',
    ],
    decision:
      'Use motion to explain products or guide attention. Avoid motion that delays content.',
    handover: 'Review each animation and how to adjust or turn it off.',
    enquiry: 'Share examples of motion you like and the pages it would help.',
    faqs: [
      [
        'Do animations hurt SEO or speed?',
        'They can if overused. Animations are kept light and checked on phones.',
      ],
      [
        'What about visitors who prefer less motion?',
        'Motion is set to respect the reduced-motion setting where possible.',
      ],
    ],
    deliverables: [
      ['Motion plan', 'Where motion helps and how it behaves.'],
      ['Animations', 'Effects, transitions and components built.'],
      ['Testing', 'Speed, phones and reduced motion checked.'],
    ],
    example: [
      'A product explained by scrolling',
      'A product page reveals each feature as visitors scroll, so the product is explained step by step without a video.',
    ],
    check: 'Make sure motion supports the message rather than replacing it.',
    costs: 'The quote depends on the number and complexity of animations.',
    source: ['Framer: CMS, hosting and site tools', 'https://www.framer.com/cms/'],
    pairs: ['website-design', 'landing-page', 'figma-to-framer'],
  },

  // ── Improve & move ────────────────────────────────────────────────────
  {
    slug: 'website-redesign',
    title: 'Framer Website Redesign',
    name: 'Framer website redesign',
    group: 'improve',
    badge: 'Existing site',
    icon: 'redesign',
    scene: 'before-after',
    sceneLabel: 'A clearer site on the same platform',
    nodes: ['Review', 'Structure', 'Components', 'Relaunch'],
    highlights: [
      'Review before redesign',
      'Components cleaned up',
      'Clearer structure',
      'Redirects where URLs change',
    ],
    noun: 'a Framer website redesign',
    answer:
      'A Framer website redesign improves an existing Framer site’s structure, design and conversions: pages and components are cleaned up, messaging and calls to action are clarified, and redirects are added where URLs change, often tested in staging on the Pro plan before publishing.',
    tools: 'Framer canvas, components, staging, redirects',
    intro:
      'Redesign your Framer site without starting over: cleaner components, clearer pages and calls to action, and redirects where URLs change.',
    scope: [
      'Review analytics, pages and components.',
      'Restructure pages and rebuild components where needed.',
      'Test, add redirects and publish.',
    ],
    decision:
      'Choose a redesign when the site looks good but does not convert, or has become hard to edit.',
    handover: 'Walk through the cleaned-up components and how to build new pages.',
    enquiry: 'Share your Framer site and what is not working.',
    faqs: [
      [
        'Can a template site be redesigned?',
        'Yes. Template sites often benefit most from a cleaner component structure.',
      ],
      ['Will URLs change?', 'Only where it helps, with redirects on plans that include them.'],
    ],
    deliverables: [
      ['Site review', 'Pages, components and conversion issues.'],
      ['Redesigned site', 'Clean components and clearer pages.'],
      ['Relaunch', 'Redirects and tests completed.'],
    ],
    example: [
      'A startup site built from a template',
      'A startup’s template site had duplicated sections on every page. Rebuilding them as shared components made updates quick and kept pages consistent.',
    ],
    check: 'Check your plan if staging or redirects are needed.',
    costs: 'The quote depends on pages, components and new design.',
    source: framerCms,
    pairs: ['seo', 'animations', 'cms-website'],
    related: ['Website redesign', '/website-redesign/'],
    priceKey: 'website-redesign',
  },
  {
    slug: 'seo',
    title: 'Framer SEO Services',
    name: 'Framer SEO',
    group: 'improve',
    badge: 'Search & AI visibility',
    icon: 'seo',
    scene: 'serp',
    sceneLabel: 'A Framer site search and AI tools understand',
    nodes: ['Audit', 'Settings', 'Content', 'Track'],
    highlights: [
      'Page and CMS SEO settings',
      'Headings and structure fixed',
      'Content that answers questions',
      'Search Console connected',
    ],
    noun: 'Framer SEO',
    answer:
      'Framer SEO helps a Framer site appear in search results and AI answers. It uses Framer’s built-in SEO settings for titles, descriptions and social images, CMS variables for unique metadata on every item, correct headings and alt text, redirects for changed URLs and content that answers what customers search for.',
    tools: 'Framer SEO settings, CMS variables, Google Search Console',
    intro:
      'Help customers find your Framer site: page and CMS SEO settings, correct headings and alt text, content that answers questions and tracking in Search Console.',
    scope: [
      'Audit settings, headings, content and indexing.',
      'Fix settings, structure and content gaps.',
      'Connect Search Console and agree what to track.',
    ],
    decision: 'Start here when a well-designed Framer site gets little search traffic.',
    handover: 'Review Search Console together and agree a monthly routine.',
    enquiry: 'Share your site and the searches you want to appear for.',
    faqs: [
      [
        'Is Framer good for SEO?',
        'Yes. It produces fast pages and has built-in SEO settings; results depend on content and structure.',
      ],
      [
        'Can design-heavy pages rank?',
        'Yes, when headings are real text, images have alt text and pages answer clear questions.',
      ],
    ],
    deliverables: [
      ['SEO audit', 'Settings, structure and content reviewed.'],
      ['Fixes and content', 'Settings and pages improved.'],
      ['Tracking', 'Search Console connected and reviewed.'],
    ],
    example: [
      'Headings that were images',
      'A design-led site used images for key headings. Replacing them with real text and adding CMS-based descriptions made pages easier to understand.',
    ],
    check: 'Connect your domain and verify Search Console.',
    costs: 'The quote depends on pages, CMS items and content needed.',
    source: ['Framer: SEO', 'https://www.framer.com/seo/'],
    pairs: ['cms-website', 'website-redesign', 'multilingual-website'],
    related: ['SEO-ready websites', '/seo-ready-websites/'],
  },
  {
    slug: 'migration',
    title: 'Migrate to Framer',
    name: 'Migration to Framer',
    group: 'improve',
    badge: 'Move platforms',
    icon: 'migration',
    scene: 'move',
    sceneLabel: 'Your site moved to Framer',
    nodes: ['Inventory', 'Rebuild', 'Redirects', 'Switch'],
    highlights: [
      'From WordPress, Webflow or others',
      'Content imported into the CMS',
      'Redirects for every old URL',
      'Domain switched when ready',
    ],
    noun: 'a migration to Framer',
    answer:
      'A migration to Framer moves a website from WordPress, Webflow or another platform: pages are rebuilt on the Framer canvas, repeated content such as blog posts is imported into the CMS, every old URL is redirected and the domain is switched once the new site is checked.',
    tools: 'Framer CMS imports, redirects, domain settings',
    intro:
      'Move your site to Framer without losing search traffic: pages rebuilt, posts imported into the CMS, every old URL redirected and the domain switched when ready.',
    scope: [
      'Inventory pages, posts and URLs, and what each does.',
      'Rebuild pages, import content and map redirects.',
      'Test, switch the domain and check search traffic.',
    ],
    decision:
      'Move to Framer for a design-led marketing site that is easier to update. Stay on WordPress or Shopify if you need plugins, stores or complex features.',
    handover: 'Check priority URLs after launch and review traffic for the first weeks.',
    enquiry: 'Tell me where your site is now and roughly how many pages and posts it has.',
    faqs: [
      [
        'Can my WordPress blog move to Framer?',
        'Yes. Posts are imported into the CMS; formatting and images are checked afterwards.',
      ],
      [
        'Will I lose rankings?',
        'Careful redirects protect them. Some movement is normal for a few weeks.',
      ],
    ],
    deliverables: [
      ['Migration plan', 'Pages, posts, URLs and features listed.'],
      ['New Framer site', 'Pages rebuilt and content imported.'],
      ['Launch checks', 'Redirects, domain and traffic checked.'],
    ],
    example: [
      'A WordPress site with too many plugins',
      'A marketing site moves from WordPress to Framer; the blog is imported into the CMS and old URLs redirected so search traffic follows.',
    ],
    check: 'Check your plan includes redirects, which are needed for a safe move.',
    costs: 'The quote depends on pages, posts and redirects.',
    source: [
      'Framer: how to migrate from WordPress to Framer',
      'https://www.framer.com/guides/wordpress-to-framer-step-by-step/',
    ],
    pairs: ['seo', 'cms-website', 'website-design'],
    related: ['Website migration', '/website-migration/'],
    priceKey: 'website-migration',
  },
  {
    slug: 'maintenance',
    title: 'Framer Website Maintenance & Support',
    name: 'Framer maintenance',
    group: 'improve',
    badge: 'Ongoing care',
    icon: 'care',
    scene: 'care',
    sceneLabel: 'A Framer site kept current every month',
    nodes: ['Check', 'Update', 'Fix', 'Report'],
    highlights: [
      'CMS and content updates',
      'Forms and links checked',
      'Components kept consistent',
      'SEO settings reviewed',
    ],
    noun: 'Framer website maintenance',
    answer:
      'Framer website maintenance keeps a Framer site accurate and working after launch. Framer hosts the site, so there are no plugins or servers to update; maintenance covers CMS and page updates, checking forms, links and layouts on phones, keeping shared components tidy, reviewing page titles and descriptions, and making small improvements each month.',
    tools: 'Framer editor, CMS, site settings, analytics, Search Console',
    intro:
      'Keep your Framer site current without doing it yourself: CMS and page updates, form and link checks, component fixes, SEO settings reviewed and small improvements each month.',
    scope: [
      'Review the site and agree what is checked and updated each month.',
      'Update CMS items and pages, and check forms, links and phone layouts.',
      'Publish, then report what changed and what to plan next.',
    ],
    decision:
      'Choose ongoing care when your Framer site changes often but nobody on the team has time to look after it.',
    handover: 'Agree how requests are sent, who approves changes and what each report includes.',
    enquiry: 'Share your Framer site and the updates you usually need each month.',
    faqs: [
      [
        'Does a Framer site need maintenance?',
        'Less than a self-hosted site, because Framer looks after hosting. Content, the CMS, forms, links, SEO settings and layouts on new pages still need someone to check them.',
      ],
      [
        'Do I need to share my Framer login?',
        'No. Invite me to the project as a collaborator, and remove access whenever you like.',
      ],
      [
        'Can you fix a Framer site someone else built?',
        'Usually, yes. I start with a review of the pages, components and CMS so we both know its condition.',
      ],
    ],
    deliverables: [
      ['Site check', 'Pages, CMS, forms, links and phone layouts reviewed.'],
      ['Monthly care', 'Content updates, fixes and small improvements.'],
      ['Monthly report', 'What changed, what was checked and what needs a decision.'],
    ],
    example: [
      'A startup site that changes every week',
      'A product team adds features, jobs and blog posts often. With regular checks, broken links, stray component styles and missing page descriptions are fixed before they pile up.',
    ],
    check: 'Invite a collaborator instead of sharing your password, and keep billing in your name.',
    costs:
      'Monthly, based on how many updates are included and how quickly requests need handling.',
    source: framerCms,
    pairs: ['seo', 'cms-website', 'website-redesign'],
    related: ['Website maintenance', '/website-maintenance/'],
    priceKey: 'website-maintenance',
  },

  // ── Website types ─────────────────────────────────────────────────────
  {
    slug: 'saas-website',
    title: 'Framer SaaS & Startup Website Design',
    name: 'Framer SaaS website',
    group: 'types',
    badge: 'Startups',
    icon: 'rocket',
    scene: 'landing',
    sceneLabel: 'A product site your team can update',
    nodes: ['Product', 'Proof', 'Pricing', 'Sign up'],
    highlights: [
      'Product explained clearly',
      'Pricing and comparison pages',
      'Changelog and blog in the CMS',
      'Marketing team edits it',
    ],
    noun: 'a Framer SaaS website',
    answer:
      'A Framer SaaS website explains a software product, shows proof and leads visitors to sign up or book a demo, built so the marketing team can add features, changelog entries, blog posts and landing pages without waiting for developers.',
    tools: 'Framer canvas, CMS, components, analytics',
    intro:
      'Launch a product website your marketing team owns: clear product pages, pricing and comparisons, and a CMS for the blog and changelog, updated without developers.',
    scope: [
      'Plan the product story, pages and sign-up path.',
      'Build pages, components and CMS collections.',
      'Connect analytics and sign-up tools, then publish.',
    ],
    decision: 'Choose Framer when the marketing site should move faster than the product team.',
    handover: 'Build a new feature page together from the components.',
    enquiry: 'Share your product, audience and current site.',
    faqs: [
      [
        'Can Framer connect to our sign-up flow?',
        'Yes. Buttons and forms link to your app or tools, and embeds handle most integrations.',
      ],
      ['Can we run A/B tests?', 'Framer offers A/B testing as an add-on on higher plans.'],
    ],
    deliverables: [
      ['Product story', 'Pages and sign-up path planned.'],
      ['SaaS site', 'Pages, components and CMS built.'],
      ['Launch', 'Analytics and integrations connected.'],
    ],
    example: [
      'A startup launching its first product',
      'A startup launches with a product page, pricing, a changelog in the CMS and a component library its marketer uses for new pages.',
    ],
    check: 'Decide which tools must be connected, such as sign-up, analytics and CRM.',
    costs: 'The quote depends on pages, CMS and integrations.',
    source: framerCms,
    pairs: ['website-design', 'cms-website', 'landing-page'],
  },
  {
    slug: 'portfolio-website',
    title: 'Framer Portfolio Website Design',
    name: 'Framer portfolio website',
    group: 'types',
    badge: 'Creatives',
    icon: 'portfolio',
    scene: 'canvas',
    sceneLabel: 'Case studies that show how you think',
    nodes: ['Projects', 'Stories', 'Motion', 'Enquire'],
    highlights: ['CMS case studies', 'Considered motion', 'Fast images', 'Clear enquiry path'],
    noun: 'a Framer portfolio website',
    answer:
      'A Framer portfolio website presents creative work as case studies in the CMS, with considered motion, fast images and a clear way to get in touch, so designers and studios can add new projects without rebuilding pages.',
    tools: 'Framer CMS, effects, components',
    intro:
      'Show your work as stories: CMS case studies, considered motion and a clear enquiry path, easy to update with every new project.',
    scope: [
      'Choose projects and plan each case study.',
      'Build CMS templates, motion and pages.',
      'Add the enquiry path and publish.',
    ],
    decision:
      'Choose Framer for a portfolio where motion and design detail matter. For simpler needs, compare Squarespace.',
    handover: 'Add a new case study together.',
    enquiry: 'Share your best projects and the clients you want to reach.',
    faqs: [
      ['How many projects should I show?', 'Fewer, stronger projects with context work better.'],
      ['Can I update it myself?', 'Yes. New projects are CMS items using the same template.'],
    ],
    deliverables: [
      ['Case study plan', 'Projects and story structure.'],
      ['Portfolio site', 'CMS templates, motion and pages.'],
      ['Handover', 'How to add new projects.'],
    ],
    example: [
      'A product designer’s portfolio',
      'A designer shows five case studies with process, outcomes and short animations, replacing a gallery of screenshots.',
    ],
    check: 'Prepare images and a short story for each project.',
    costs: 'The quote depends on projects, motion and pages.',
    source: framerCms,
    pairs: ['cms-website', 'animations', 'website-design'],
    related: ['Squarespace portfolio website', '/platforms/squarespace/portfolio-website/'],
  },
  {
    slug: 'landing-page',
    title: 'Framer Landing Page Design',
    name: 'Framer landing page',
    group: 'types',
    badge: 'Campaigns',
    icon: 'landing',
    scene: 'landing',
    sceneLabel: 'One page, one goal',
    nodes: ['Offer', 'Proof', 'Form', 'Measure'],
    highlights: [
      'One clear goal per page',
      'Built fast from components',
      'Forms and analytics connected',
      'A/B testing available',
    ],
    noun: 'a Framer landing page',
    answer:
      'A Framer landing page is a single focused page for a campaign, offer or launch, built quickly from components with a form or call to action, connected analytics and, on plans with the add-on, A/B testing to compare versions.',
    tools: 'Framer components, forms, analytics, A/B testing add-on',
    intro:
      'Launch campaign pages quickly: one clear goal, built from components, with forms and analytics connected and optional A/B testing.',
    scope: [
      'Agree the offer, audience and single goal.',
      'Design and build the page with forms and tracking.',
      'Test on phones and publish.',
    ],
    decision: 'Choose Framer for landing pages your marketing team will repeat and test.',
    handover: 'Duplicate the page for a new campaign together.',
    enquiry: 'Describe the campaign, audience and goal.',
    faqs: [
      [
        'Can I make new landing pages myself?',
        'Yes. Pages are built from components so new ones can be duplicated and edited.',
      ],
      ['Can I test two versions?', 'Yes, with Framer’s A/B testing add-on on supported plans.'],
    ],
    deliverables: [
      ['Page plan', 'Offer, audience and goal.'],
      ['Landing page', 'Designed, built and connected.'],
      ['Launch checks', 'Forms, tracking and phones tested.'],
    ],
    example: [
      'An event sign-up page',
      'A company launches a webinar sign-up page in Framer, then reuses it for each new event.',
    ],
    check: 'Decide where form entries should go before launch.',
    costs: 'The quote depends on design, forms and integrations.',
    source: framerCms,
    pairs: ['saas-website', 'animations', 'seo'],
    related: ['Landing page design', '/landing-page-design/'],
    priceKey: 'landing-page-design',
  },
];

export const framer: Hub = {
  key: 'framer',
  name: 'Framer',
  eyebrow: 'FRAMER',
  startAccent: 'a Framer project?',
  allLabel: 'All Framer services',
  heroLinks: [
    ['Build with Framer', '#framer-build'],
    ['Explore all Framer services', '#framer-services'],
  ],
  path: hubPath,
  parents: [['Platforms', '/platforms/']],
  role: 'Framer designer & developer',
  docsLabel: 'Framer documentation',
  groups: [
    {
      key: 'build',
      eyebrow: 'BUILD WITH FRAMER',
      title: 'Design and build a Framer website',
      intro:
        'Design-led sites, Figma imports, the CMS, extra languages and motion, all built on one canvas.',
    },
    {
      key: 'improve',
      eyebrow: 'IMPROVE & MOVE',
      title: 'Improve a Framer site or move to Framer',
      intro: 'Redesigns, SEO and migrations from WordPress, Webflow and other platforms.',
    },
    {
      key: 'types',
      eyebrow: 'WEBSITE TYPES',
      title: 'Framer websites built for what you do',
      intro: 'Product and startup sites, portfolios and campaign landing pages.',
    },
  ],
  children,
  routes: [
    {
      icon: 'handoff',
      question: 'Design ready in Figma?',
      label: 'Turn it into a Framer site',
      href: href('figma-to-framer'),
    },
    {
      icon: 'migration',
      question: 'Moving from WordPress or Webflow?',
      label: 'Plan a migration to Framer',
      href: href('migration'),
    },
    {
      icon: 'languages',
      question: 'Need more than one language?',
      label: 'Set up Framer localization',
      href: href('multilingual-website'),
    },
    {
      icon: 'rocket',
      question: 'Launching a product or campaign?',
      label: 'Browse Framer website types',
      href: '#framer-types',
    },
  ],
  startIntro:
    'Framer suits design-led marketing sites that change often. Start by checking that you do not need a store, bookings or complex logic, then plan the pages, components and CMS your team will use.',
  guides: [
    { title: 'Figma services', href: '/platforms/figma/', note: 'Design before you build' },
    { title: 'Squarespace services', href: '/platforms/squarespace/', note: 'A simpler builder' },
    { title: 'Wix services', href: '/platforms/wix/', note: 'Builder with business tools' },
    { title: 'All platforms', href: '/platforms/', note: 'Every platform I work with' },
  ],
  childGuides: [
    { title: 'Figma services', href: '/platforms/figma/', note: 'Design before you build' },
    {
      title: 'All Framer services',
      href: '/platforms/framer/',
      note: 'Build, improve and website types',
    },
  ],
  about: {
    eyebrow: 'FRAMER GUIDES',
    title: 'About',
    accent: 'Framer.',
    paragraphs: platformGuides.find((guide) => guide.slug === 'framer')?.what ?? [],
  },
  capsIntro:
    'Framer is fast for design-led sites and limited for business features. Knowing where it stops avoids choosing the wrong platform.',
  capsSource: 'Framer’s own documentation',
  capsNote:
    'Framer updates its plans and add-ons often, so I confirm what your plan includes before scoping the work.',
};
