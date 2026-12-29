// Squarespace hub (/platforms/squarespace/): editor and design, website projects and website
// types. Facts reviewed against Squarespace's Help Center in December 2026.
import type { Hub, HubChild } from './types';
import { platformGuides } from '../platforms';
import { projectCard } from '../case-studies';

const hubPath = 'platforms/squarespace';
const href = (slug: string) => `/${hubPath}/${slug}/`;
// A concept Squarespace build of mine, shown as the child page's related project.
const concept = (slug: string) => {
  const { title, client, description, url, image, caseStudy } = projectCard(slug);
  return { title, client, description, url, image, caseStudy, tag: 'Concept Squarespace website' };
};
const fluidEngine = [
  'Squarespace Help Center: edit your site with Fluid Engine',
  'https://support.squarespace.com/hc/en-us/articles/6421525446541-Edit-your-site-with-Fluid-Engine',
] as const;

const children: HubChild[] = [
  // ── Editor & design ───────────────────────────────────────────────────
  {
    slug: 'fluid-engine',
    title: 'Squarespace Fluid Engine Design',
    name: 'Squarespace Fluid Engine',
    group: 'editor',
    badge: 'Version 7.1',
    icon: 'grid',
    scene: 'canvas',
    sceneLabel: 'Layouts placed on a flexible grid',
    nodes: ['Sections', 'Grid', 'Mobile', 'Publish'],
    highlights: [
      'Grid-based layouts on version 7.1',
      'Separate mobile layouts',
      'Consistent site styles',
      'Sections your team can reuse',
    ],
    noun: 'Squarespace Fluid Engine',
    answer:
      'Fluid Engine is the main editor for Squarespace version 7.1 sites. Blocks are placed and resized on a grid inside each section, and the mobile layout is edited separately from desktop, so pages can be laid out more freely than in the classic editor. It is not available on version 7.0 sites.',
    tools: 'Squarespace 7.1, Fluid Engine, site styles, saved sections',
    intro:
      'Design Squarespace pages with Fluid Engine: grid-based layouts, separate mobile layouts that are checked properly and site styles that keep every page consistent.',
    scope: [
      'Set site styles for fonts, colours and buttons before designing pages.',
      'Lay out sections on the Fluid Engine grid and design each mobile layout.',
      'Save reusable sections and show your team how to edit without breaking layouts.',
    ],
    decision:
      'Fluid Engine is the default for version 7.1 sites. If your site is on version 7.0, plan a move to 7.1 first.',
    handover:
      'Edit a section together on desktop and on mobile, and agree which sections to reuse for new pages.',
    enquiry: 'Share your Squarespace site and the pages that need work.',
    faqs: [
      [
        'Why does my Squarespace site look different on mobile?',
        'In Fluid Engine the mobile layout is edited separately, so it needs its own review after desktop changes.',
      ],
      [
        'Can I switch a section back to the classic editor?',
        'No. Upgrading a classic section to Fluid Engine cannot be undone after saving, so duplicate it first.',
      ],
    ],
    deliverables: [
      ['Site styles', 'Fonts, colours, buttons and spacing set once.'],
      ['Designed pages', 'Desktop and mobile layouts built in Fluid Engine.'],
      ['Reusable sections', 'Saved sections and an editing walkthrough.'],
    ],
    example: [
      'A studio site that looked broken on phones',
      'A design studio’s pages looked good on desktop but overlapped on phones. Each section’s mobile layout was redesigned and site styles were cleaned up.',
    ],
    check: 'Check that your site is on version 7.1, shown in the site settings.',
    costs: 'The quote depends on the number of pages and custom sections.',
    source: fluidEngine,
    pairs: ['website-design', 'custom-code', 'version-upgrade'],
    priceKey: 'platforms/squarespace',
    capabilities: {
      can: [
        'Free placement of blocks on a grid',
        'Separate mobile layouts',
        'Site-wide styles and saved sections',
        'Block animations and stacks',
      ],
      limits: [
        'Only on version 7.1 sites',
        'Mobile layouts need separate checking',
        'Upgraded sections cannot go back to classic',
        'Very busy pages can become slow to edit',
      ],
    },
  },
  {
    slug: 'version-upgrade',
    title: 'Squarespace 7.0 to 7.1 Upgrade',
    name: 'Squarespace 7.0 to 7.1 upgrade',
    group: 'editor',
    badge: 'Older sites',
    icon: 'upgrade',
    scene: 'before-after',
    sceneLabel: 'An older site moved to 7.1',
    nodes: ['Inventory', 'Rebuild', 'Redirects', 'Switch'],
    highlights: [
      'Content moved to a 7.1 site',
      'Design rebuilt in Fluid Engine',
      'URLs and redirects kept',
      'Domain switched when ready',
    ],
    noun: 'a Squarespace 7.0 to 7.1 upgrade',
    answer:
      'Squarespace version 7.0 sites cannot be switched to version 7.1 automatically. Content is moved manually to a new 7.1 site, the design is rebuilt with Fluid Engine and site styles, URLs are kept or redirected, and the domain and services such as scheduling are reconnected when the new site is ready.',
    tools: 'Squarespace 7.1, Fluid Engine, URL mappings, domain settings',
    intro:
      'Move an older Squarespace 7.0 site to version 7.1: content carried over, the design rebuilt in Fluid Engine, URLs kept and the domain switched only when the new site is ready.',
    scope: [
      'Inventory pages, collections, URLs and connected services.',
      'Rebuild the site on 7.1 with Fluid Engine and move the content.',
      'Add URL mappings, reconnect services and switch the domain.',
    ],
    decision:
      'Upgrade when you want Fluid Engine and newer features, or your 7.0 template limits the design.',
    handover: 'Check priority pages and forms on the new site before and after the domain switch.',
    enquiry: 'Share your current site and anything connected to it, such as scheduling or a store.',
    faqs: [
      [
        'Can Squarespace upgrade my 7.0 site automatically?',
        'No. Content is moved manually to a new 7.1 site, which is also a chance to improve the design.',
      ],
      [
        'Will my URLs change?',
        'They can be kept the same or redirected with URL mappings, so search visibility is protected.',
      ],
    ],
    deliverables: [
      ['Upgrade plan', 'Pages, collections, URLs and services listed.'],
      ['New 7.1 site', 'Design rebuilt and content moved.'],
      ['Switch-over', 'URL mappings, services and domain switched.'],
    ],
    example: [
      'A consultant on an old template',
      'A consultant’s 7.0 site was rebuilt on 7.1 with clearer service pages, the blog moved across and old URLs mapped to the new ones.',
    ],
    check: 'List any connected services, such as scheduling or email campaigns, before starting.',
    costs: 'The quote depends on the number of pages, collections and connected services.',
    source: [
      'Squarespace Help Center: move content from 7.0 to 7.1',
      'https://support.squarespace.com/hc/en-us/articles/49647783534349-Manually-move-your-content-from-a-version-7-0-site-to-a-version-7-1-site',
    ],
    pairs: ['fluid-engine', 'seo', 'website-redesign'],
    capabilities: {
      can: [
        'Access to Fluid Engine and 7.1 features',
        'A clean start for structure and styles',
        'URLs kept or redirected',
        'Services reconnected to the new site',
      ],
      limits: [
        'No automatic upgrade from 7.0',
        'Content has to be moved manually',
        'Two subscriptions may overlap during the move',
        'Custom code needs re-checking',
      ],
    },
  },
  {
    slug: 'custom-code',
    title: 'Squarespace Custom Code & CSS',
    name: 'Squarespace custom code',
    group: 'editor',
    badge: 'Beyond the editor',
    icon: 'velo-development',
    scene: 'widgets',
    sceneLabel: 'Small code changes where the editor stops',
    nodes: ['CSS', 'Code blocks', 'Injection', 'Test'],
    highlights: [
      'Custom CSS for design details',
      'Code blocks and embeds',
      'Tracking and third-party scripts',
      'Kept small and documented',
    ],
    noun: 'Squarespace custom code',
    answer:
      'Squarespace custom code adds design details and features the editor cannot provide, using custom CSS, code blocks and code injection for scripts. It is not supported by Squarespace’s customer care, so it should be kept small, documented and checked after platform updates.',
    tools: 'Custom CSS, code blocks, code injection, embeds',
    intro:
      'Go beyond the Squarespace editor with small, documented code changes: custom CSS for design details, embeds and scripts, tested so they do not break when Squarespace updates.',
    scope: [
      'Check what the editor can already do before writing code.',
      'Add CSS, code blocks or scripts, scoped so they affect only what they should.',
      'Test on every device and document each change.',
    ],
    decision:
      'Use custom code for small gaps. If a site needs a lot of code, another platform may suit it better.',
    handover: 'Share a list of every code change and where it lives.',
    enquiry: 'Describe what you want to change that the editor will not let you do.',
    faqs: [
      [
        'Where do I add custom CSS in Squarespace?',
        'In Squarespace 7.1, custom CSS lives in the Custom Code settings, reached from Website Tools in the Pages panel, and applies across the site. Scripts go in Code Injection, and code for one spot on a page goes in a code block. Code injection and code blocks need a plan that supports them.',
      ],
      [
        'Do I need a developer for Squarespace coding?',
        'Not for small styling changes, which are a few lines of custom CSS. A developer helps when the code must work across templates and screen sizes, load scripts safely, connect another service, or keep working after Squarespace updates, and when you want it documented for whoever edits the site next.',
      ],
      [
        'Does Squarespace support custom code?',
        'It allows custom CSS, code blocks and code injection on supported plans, but Squarespace support does not help with custom code.',
      ],
      [
        'Will code break when Squarespace updates?',
        'It can, which is why code is kept minimal, scoped and documented.',
      ],
    ],
    deliverables: [
      ['Change list', 'What needs code and what the editor can do instead.'],
      ['Code changes', 'Scoped CSS, blocks or scripts added.'],
      ['Documentation', 'Where each change lives and how to remove it.'],
    ],
    example: [
      'A brand detail the editor could not do',
      'A brand wanted a specific button style and a sticky enquiry bar. Small, scoped CSS and a code block added both without affecting other pages.',
    ],
    check: 'Check that your plan supports code injection if scripts are needed.',
    costs: 'The quote depends on the number and complexity of changes.',
    source: fluidEngine,
    pairs: ['fluid-engine', 'maintenance', 'website-design'],
    project: concept('squarespace-dental-website-example'),
    capabilities: {
      can: [
        'Custom CSS for design details',
        'Code blocks and third-party embeds',
        'Header and footer scripts on supported plans',
        'Small features the editor lacks',
      ],
      limits: [
        'Not supported by Squarespace customer care',
        'Can break after platform updates',
        'Large customisations are hard to maintain',
        'Some features need specific plans',
      ],
    },
  },

  // ── Website projects ──────────────────────────────────────────────────
  {
    slug: 'website-design',
    title: 'Squarespace Website Design',
    name: 'Squarespace website design',
    group: 'projects',
    badge: 'New build',
    icon: 'design',
    scene: 'enquiry',
    sceneLabel: 'A Squarespace site built to convert',
    nodes: ['Plan', 'Design', 'Build', 'Launch'],
    highlights: [
      'Page plan before design',
      'Designed beyond the template',
      'Clear calls to action',
      'Easy for you to edit',
    ],
    noun: 'Squarespace website design',
    answer:
      'Squarespace website design plans and builds a site on Squarespace around what visitors need to do, rather than only filling a template: a page plan, site styles, Fluid Engine layouts for desktop and mobile, clear calls to action and SEO settings, handed over so you can edit it yourself.',
    tools: 'Squarespace 7.1, Fluid Engine, site styles, SEO settings',
    intro:
      'Get a Squarespace website designed around your visitors: a clear page plan, a design that goes beyond the template and a site you can keep editing yourself.',
    scope: [
      'Plan pages, content and the main action visitors should take.',
      'Design and build with site styles and Fluid Engine layouts.',
      'Check mobile, SEO settings and forms, then launch.',
    ],
    decision:
      'Choose Squarespace for a polished, easy-to-edit site with hosting handled for you. For complex features or large content, compare WordPress.',
    handover: 'Edit a page and a blog post together and review SEO settings.',
    enquiry: 'Tell me about your business, the pages you need and sites you like.',
    faqs: [
      [
        'Can a Squarespace site look custom?',
        'Yes. Site styles, Fluid Engine layouts and careful content make it look designed, not templated.',
      ],
      [
        'Can I edit it myself?',
        'Yes. Squarespace is one of the easiest platforms to edit, and I show you how.',
      ],
    ],
    deliverables: [
      ['Page plan', 'Pages, content and calls to action.'],
      ['Designed site', 'Site styles and layouts for desktop and mobile.'],
      ['Launch and handover', 'SEO, forms and an editing walkthrough.'],
    ],
    example: [
      'A therapist’s practice site',
      'A therapist’s site was planned around booking a first session, with clear service pages and a short form instead of a long contact page.',
    ],
    check: 'Have your text and photos ready, or plan time for writing them.',
    costs: 'The quote depends on the number of pages, features and content support.',
    source: fluidEngine,
    pairs: ['fluid-engine', 'seo', 'maintenance'],
    project: concept('squarespace-law-firm-website-example'),
    related: ['Business website development', '/business-website-development/'],
    priceKey: 'platforms/squarespace',
  },
  {
    slug: 'website-redesign',
    title: 'Squarespace Website Redesign',
    name: 'Squarespace website redesign',
    group: 'projects',
    badge: 'Existing site',
    icon: 'redesign',
    scene: 'before-after',
    sceneLabel: 'Same site, clearer and stronger',
    nodes: ['Audit', 'Restructure', 'Redesign', 'Relaunch'],
    highlights: [
      'Review before redesign',
      'Clearer structure and pages',
      'URLs and SEO protected',
      'Mobile layouts fixed',
    ],
    noun: 'a Squarespace website redesign',
    answer:
      'A Squarespace website redesign improves an existing site’s structure, design and enquiries while keeping what works: pages are reviewed, restructured and redesigned with site styles and Fluid Engine, mobile layouts are fixed and URLs are kept or redirected.',
    tools: 'Squarespace 7.1, Fluid Engine, URL mappings, analytics',
    intro:
      'Redesign your Squarespace site without starting over: clearer structure and pages, fixed mobile layouts and URLs kept so search visibility is protected.',
    scope: [
      'Review analytics, pages and enquiry paths.',
      'Restructure and redesign pages with site styles and Fluid Engine.',
      'Check redirects, mobile layouts and forms, then relaunch.',
    ],
    decision:
      'Choose a redesign when the site works technically but does not bring enough enquiries.',
    handover: 'Compare enquiries and key pages before and after the relaunch.',
    enquiry: 'Share your site and what you think is not working.',
    faqs: [
      [
        'Do I need a new template?',
        'On version 7.1, templates are a starting point; the design can change without switching templates.',
      ],
      ['Will my URLs change?', 'Only where it helps, with URL mappings in place.'],
    ],
    deliverables: [
      ['Site review', 'What to keep, change and remove.'],
      ['Redesigned pages', 'New structure, styles and mobile layouts.'],
      ['Relaunch checks', 'Redirects, forms and SEO settings checked.'],
    ],
    example: [
      'A café site with buried opening hours',
      'A café’s site hid opening hours and the menu below large images. The redesign put them first and made the site easier to use on phones.',
    ],
    check:
      'Check whether your site is on version 7.0; if so, combine the redesign with the upgrade.',
    costs: 'The quote depends on pages, new design and content changes.',
    source: fluidEngine,
    pairs: ['version-upgrade', 'seo', 'fluid-engine'],
    related: ['Website redesign', '/website-redesign/'],
    priceKey: 'website-redesign',
  },
  {
    slug: 'seo',
    title: 'Squarespace SEO Services',
    name: 'Squarespace SEO',
    group: 'projects',
    badge: 'Search & AI visibility',
    icon: 'seo',
    scene: 'serp',
    sceneLabel: 'A site that search and AI tools understand',
    nodes: ['Audit', 'Settings', 'Content', 'Track'],
    highlights: [
      'SEO checklist completed',
      'Titles, descriptions and URLs',
      'Content that answers questions',
      'Search Console connected',
    ],
    noun: 'Squarespace SEO',
    answer:
      'Squarespace SEO helps a Squarespace site appear in search results and AI answers. It works through Squarespace’s built-in settings, titles, descriptions, URLs and image alt text, plus content that answers what customers search for, a clear page structure and Google Search Console tracking.',
    tools: 'Squarespace SEO settings, Google Search Console, content',
    intro:
      'Help customers find your Squarespace site: built-in SEO settings done properly, clear page structure, content that answers questions and tracking in Search Console.',
    scope: [
      'Audit settings, pages and search performance.',
      'Fix titles, descriptions, URLs and content gaps.',
      'Connect Search Console and agree what to track.',
    ],
    decision: 'Start here when people cannot find your site for the services you offer.',
    handover: 'Review Search Console together and agree a monthly routine.',
    enquiry: 'Share your site and the services you want to be found for.',
    faqs: [
      [
        'Is Squarespace bad for SEO?',
        'No. It covers the technical basics; results depend on content, structure and competition.',
      ],
      [
        'Can you guarantee rankings?',
        'No one can. I fix what holds the site back and make it easier for search engines to understand.',
      ],
    ],
    deliverables: [
      ['SEO audit', 'Settings, pages and content reviewed.'],
      ['Fixes and content', 'Settings fixed and pages improved.'],
      ['Tracking', 'Search Console connected and reviewed.'],
    ],
    example: [
      'A local trade found for its services',
      'A trade business had one page for all services. Separate service pages with clear titles and local details made each service easier to find.',
    ],
    check: 'Make sure your domain is connected and Search Console verified.',
    costs: 'The quote depends on pages and content needed.',
    source: [
      'Squarespace Help Center: SEO checklist',
      'https://support.squarespace.com/hc/en-us/articles/360002090267',
    ],
    pairs: ['website-redesign', 'website-design', 'maintenance'],
    related: ['SEO-ready websites', '/seo-ready-websites/'],
  },
  {
    slug: 'migration',
    title: 'Squarespace Migration',
    name: 'Squarespace migration',
    group: 'projects',
    badge: 'Move platforms',
    icon: 'migration',
    scene: 'move',
    sceneLabel: 'Moved without losing search traffic',
    nodes: ['Inventory', 'Rebuild', 'Redirects', 'Switch'],
    highlights: [
      'Moving to or from Squarespace',
      'Content and design rebuilt',
      'Redirects for every old URL',
      'Domain switched when ready',
    ],
    noun: 'a Squarespace migration',
    answer:
      'A Squarespace migration moves a website onto Squarespace from another platform, or from Squarespace to a platform such as WordPress or Shopify. Content is moved, the design rebuilt, every old URL redirected and the domain switched only when the new site has been checked.',
    tools: 'Squarespace import and export, URL mappings, domain settings',
    intro:
      'Move to or from Squarespace safely: content moved, the design rebuilt, every old URL redirected and the domain switched only when the new site is ready.',
    scope: [
      'Inventory pages, posts, products and URLs.',
      'Move content, rebuild the design and map redirects.',
      'Test, switch the domain and check search traffic.',
    ],
    decision:
      'Move to Squarespace for simpler editing and hosting. Move away when you need features or control it cannot give.',
    handover: 'Check priority URLs and forms after launch.',
    enquiry: 'Tell me where the site is now and where it should go.',
    faqs: [
      [
        'Can I export my Squarespace site?',
        'Some content can be exported, mainly pages and blog posts in a WordPress-compatible format. Design and many blocks are rebuilt.',
      ],
      [
        'Will I lose search traffic?',
        'Careful redirects protect it. Some movement is normal for a few weeks.',
      ],
    ],
    deliverables: [
      ['Migration plan', 'Content, URLs and services listed.'],
      ['New site', 'Content moved and design rebuilt.'],
      ['Launch checks', 'Redirects, domain and traffic checked.'],
    ],
    example: [
      'A blog moving off an old platform',
      'A writer’s blog moved to Squarespace with posts, images and categories carried over and old URLs redirected.',
    ],
    check: 'Export what you can early and list every page that brings traffic.',
    costs: 'The quote depends on content volume, design and redirects.',
    source: [
      'Squarespace Help Center: SEO checklist',
      'https://support.squarespace.com/hc/en-us/articles/360002090267',
    ],
    pairs: ['seo', 'website-design', 'version-upgrade'],
    related: ['Website migration', '/website-migration/'],
    priceKey: 'website-migration',
  },
  {
    slug: 'maintenance',
    title: 'Squarespace Website Maintenance',
    name: 'Squarespace maintenance',
    group: 'projects',
    badge: 'Ongoing care',
    icon: 'care',
    scene: 'care',
    sceneLabel: 'A site kept current every month',
    nodes: ['Check', 'Update', 'Fix', 'Report'],
    highlights: [
      'Content updates each month',
      'Forms and links checked',
      'Mobile layouts reviewed',
      'Small improvements over time',
    ],
    noun: 'Squarespace website maintenance',
    answer:
      'Squarespace website maintenance keeps a site current after launch. Squarespace handles hosting and security, so maintenance covers content updates, checking forms, links and mobile layouts, reviewing SEO and making small improvements each month.',
    tools: 'Squarespace editor, analytics, Search Console',
    intro:
      'Keep your Squarespace site current: content updates, form and link checks, mobile layout reviews and small improvements each month.',
    scope: [
      'Review the site and agree monthly tasks.',
      'Update content and check forms, links and mobile layouts.',
      'Report what changed and suggest improvements.',
    ],
    decision: 'Choose ongoing care when you want the site updated without doing it yourself.',
    handover: 'Agree how requests are sent and what each report includes.',
    enquiry: 'Share your site and the updates you usually need.',
    faqs: [
      [
        'Does Squarespace need maintenance?',
        'Less than a self-hosted site, but content, forms, SEO and mobile layouts still need regular care.',
      ],
      ['Do I need to share my login?', 'No. Add me as a contributor with the right permissions.'],
    ],
    deliverables: [
      ['Site check', 'Content, forms, links and layouts reviewed.'],
      ['Monthly care', 'Updates and small improvements.'],
      ['Monthly report', 'What changed and what to plan next.'],
    ],
    example: [
      'An events venue updated every month',
      'A venue sends new events and photos each month; the site stays current and broken links are caught early.',
    ],
    check: 'Add a contributor account instead of sharing your password.',
    costs: 'Monthly, based on the amount of updates included.',
    source: fluidEngine,
    pairs: ['seo', 'custom-code', 'website-redesign'],
    related: ['Website maintenance', '/website-maintenance/'],
    priceKey: 'website-maintenance',
  },

  // ── Website types ─────────────────────────────────────────────────────
  {
    slug: 'online-store',
    title: 'Squarespace Online Store Development',
    name: 'Squarespace online store',
    group: 'types',
    badge: 'Commerce',
    icon: 'cart',
    scene: 'catalogue',
    sceneLabel: 'A small store inside your website',
    nodes: ['Products', 'Store page', 'Checkout', 'Orders'],
    highlights: [
      'Products beside your content',
      'Physical, digital and service products',
      'Simple checkout and orders',
      'Easy to manage yourself',
    ],
    noun: 'a Squarespace online store',
    answer:
      'A Squarespace online store adds products to a Squarespace website: physical, digital and service products on store pages, a built-in checkout and order management, on a plan that includes commerce. It suits small catalogues sold beside strong content.',
    tools: 'Squarespace Commerce, store pages, payment processors',
    intro:
      'Sell from your Squarespace website: a small, well-presented catalogue beside your content, with a simple checkout and orders you manage yourself.',
    scope: [
      'Plan products, variants, shipping and payments.',
      'Set up store pages, products and checkout.',
      'Place test orders and check emails and policies.',
    ],
    decision:
      'Choose Squarespace Commerce for a small catalogue beside strong content. For larger stores or complex selling, compare Shopify.',
    handover: 'Add a product and fulfil a test order together.',
    enquiry: 'Tell me what you sell, how many products and where you ship.',
    faqs: [
      [
        'Is Squarespace good for online stores?',
        'For small catalogues, yes. Larger stores usually benefit from Shopify’s commerce features.',
      ],
      [
        'Can I sell digital products?',
        'Yes. Squarespace supports physical, digital and service products.',
      ],
    ],
    deliverables: [
      ['Store plan', 'Products, shipping and payments planned.'],
      ['Store setup', 'Store pages, products and checkout configured.'],
      ['Order testing', 'Test orders, emails and policies checked.'],
    ],
    example: [
      'A ceramicist selling a small collection',
      'A ceramicist sells a seasonal collection from her portfolio site, with clear shipping rules and care information on every product.',
    ],
    check: 'Confirm your plan includes commerce and which payment processors work in your country.',
    costs: 'The quote depends on products, pages and shipping rules.',
    source: [
      'Squarespace Help Center: add products to your store',
      'https://support.squarespace.com/hc/en-us/articles/205811338-Add-products-to-your-store',
    ],
    pairs: ['website-design', 'seo', 'member-site'],
    related: ['Shopify store setup', '/platforms/shopify/store-setup/'],
  },
  {
    slug: 'booking-website',
    title: 'Squarespace Booking Website Development',
    name: 'Squarespace booking website',
    group: 'types',
    badge: 'Appointments',
    icon: 'calendar',
    scene: 'calendar',
    sceneLabel: 'Clients book without a phone call',
    nodes: ['Services', 'Availability', 'Booking', 'Reminders'],
    highlights: [
      'Acuity Scheduling built in',
      'Services, availability and buffers',
      'Payments at booking where needed',
      'Confirmations and reminders',
    ],
    noun: 'a Squarespace booking website',
    answer:
      'A Squarespace booking website lets clients book appointments online through Acuity Scheduling, which is added with a scheduling block. Services, availability, intake forms, payments and reminders are set up in Acuity, which needs a paid Acuity plan to embed the scheduler on the site.',
    tools: 'Acuity Scheduling, scheduling blocks, Squarespace 7.1',
    intro:
      'Let clients book online from your Squarespace site: services, availability, payments and reminders set up in Acuity Scheduling and placed on clear service pages.',
    scope: [
      'Map services, staff, availability and booking rules.',
      'Set up Acuity and add scheduling to the right pages.',
      'Test bookings, payments, reminders and cancellations.',
    ],
    decision:
      'Choose this for appointment-based businesses such as therapists, salons and consultants.',
    handover: 'Make, change and cancel a test booking together.',
    enquiry: 'List your services, staff and booking rules.',
    faqs: [
      [
        'What is the best booking system for Squarespace?',
        'Acuity Scheduling, which Squarespace owns, is built in through the scheduling block and handles services, staff calendars, intake forms, payments and reminders. Other booking tools can be embedded with a code block, but they will not be managed from the Squarespace dashboard.',
      ],
      [
        'Is scheduling included in Squarespace?',
        'Acuity Scheduling is a separate subscription, and embedding it needs a paid Acuity plan.',
      ],
      ['Can clients pay when they book?', 'Yes, through Acuity’s payment integrations.'],
    ],
    deliverables: [
      ['Booking plan', 'Services, availability and rules mapped.'],
      ['Scheduling setup', 'Acuity configured and added to pages.'],
      ['Booking tests', 'Bookings, payments and reminders tested.'],
    ],
    example: [
      'A salon moving bookings online',
      'A salon moves phone bookings to Acuity, with services by stylist, deposits for long appointments and reminder emails.',
    ],
    check: 'Check the Acuity plan you need for your number of staff.',
    costs: 'The quote depends on services, staff and booking rules.',
    source: [
      'Squarespace Help Center: scheduling blocks',
      'https://support.squarespace.com/hc/en-us/articles/206545577-Scheduling-blocks',
    ],
    pairs: ['website-design', 'seo', 'member-site'],
    project: concept('squarespace-pilates-website-example'),
    related: ['Booking systems', '/booking-systems/'],
  },
  {
    slug: 'member-site',
    title: 'Squarespace Member Site & Course Development',
    name: 'Squarespace member site',
    group: 'types',
    badge: 'Paid content',
    icon: 'members',
    scene: 'membership',
    sceneLabel: 'Content behind a sign-up',
    nodes: ['Plans', 'Sign-up', 'Content', 'Access'],
    highlights: [
      'Pages behind a paywall',
      'Free, one-off or recurring plans',
      'Courses and videos',
      'Stripe or PayPal payments',
    ],
    noun: 'a Squarespace member site',
    answer:
      'A Squarespace member site puts pages, courses or videos behind a sign-up. Visitors join through a pricing plan, which can be free, a fixed price or a recurring subscription, with payments through Stripe or PayPal, and only members on that plan can view the content.',
    tools: 'Squarespace member sites, pricing plans, course pages, Stripe or PayPal',
    intro:
      'Share paid or private content from Squarespace: member pages, courses and videos behind a sign-up, with free, one-off or recurring plans.',
    scope: [
      'Plan content, pricing plans and the member journey.',
      'Set up member pages, plans, sign-up and payments.',
      'Test joining, accessing content and cancelling.',
    ],
    decision:
      'Choose Squarespace for straightforward paid content. For complex memberships or courses, compare a dedicated platform.',
    handover: 'Join as a test member and walk through adding new content.',
    enquiry: 'Describe your content, audience and how you want to charge.',
    faqs: [
      [
        'Can Squarespace host online courses?',
        'Yes, with course pages inside a pricing plan. Advanced course features need a dedicated platform.',
      ],
      [
        'Which payment options work?',
        'Pricing plans take payments through Stripe, PayPal or both.',
      ],
    ],
    deliverables: [
      ['Member plan', 'Content, plans and journey mapped.'],
      ['Member setup', 'Pages, plans, sign-up and payments configured.'],
      ['Member tests', 'Joining, access and cancellation tested.'],
    ],
    example: [
      'A yoga teacher’s video library',
      'A yoga teacher offers a monthly plan for a library of classes, with a free plan for a short introduction series.',
    ],
    check: 'Check that your plan includes selling pricing plans.',
    costs: 'The quote depends on content, plans and page design.',
    source: [
      'Squarespace Help Center: member sites',
      'https://support.squarespace.com/hc/en-us/articles/360050832631-Member-Sites',
    ],
    pairs: ['online-store', 'booking-website', 'website-design'],
    related: ['Membership platforms', '/membership-platforms/'],
  },
  {
    slug: 'restaurant-website',
    title: 'Squarespace Restaurant Website Design',
    name: 'Squarespace restaurant website',
    group: 'types',
    badge: 'Hospitality',
    icon: 'restaurant-website',
    scene: 'orders',
    sceneLabel: 'Menu, hours and bookings first',
    nodes: ['Menu', 'Hours', 'Book', 'Visit'],
    highlights: [
      'Menus that are easy to read',
      'Hours and location up front',
      'Reservation blocks',
      'Built for phones',
    ],
    noun: 'a Squarespace restaurant website',
    answer:
      'A Squarespace restaurant website puts what diners need first: the menu, opening hours, location and a way to book. Menus are added as text rather than images, and reservations connect through integrations such as OpenTable or Tock blocks.',
    tools: 'Menu blocks, map blocks, OpenTable or Tock blocks',
    intro:
      'Give diners what they need on their phones: readable menus, hours and location up front and a booking button that connects to your reservation system.',
    scope: [
      'Plan pages around the menu, hours, location and booking.',
      'Build with menu and map blocks and connect reservations.',
      'Test on phones and check search listings details.',
    ],
    decision: 'Choose Squarespace for a polished restaurant site that staff can update easily.',
    handover: 'Update the menu and hours together.',
    enquiry: 'Share your menus, booking system and photos.',
    faqs: [
      [
        'Can I take reservations on Squarespace?',
        'Yes, by connecting a reservation service such as OpenTable or Tock.',
      ],
      [
        'Should menus be PDFs?',
        'Text menus are easier to read on phones and easier for search engines to understand.',
      ],
    ],
    deliverables: [
      ['Page plan', 'Menu, hours, location and booking first.'],
      ['Restaurant site', 'Menus, maps and reservations built.'],
      ['Phone testing', 'Every page checked on phones.'],
    ],
    example: [
      'A neighbourhood bistro',
      'A bistro replaced PDF menus with text menus, put opening hours on every page and added a reservation button in the header.',
    ],
    check: 'Confirm which reservation system you use.',
    costs: 'The quote depends on pages, menus and integrations.',
    source: [
      'Squarespace Help Center: integrations',
      'https://support.squarespace.com/hc/en-us/articles/206800527-Squarespace-integrations',
    ],
    pairs: ['website-design', 'seo', 'maintenance'],
  },
  {
    slug: 'portfolio-website',
    title: 'Squarespace Portfolio Website Design',
    name: 'Squarespace portfolio website',
    group: 'types',
    badge: 'Creatives',
    icon: 'portfolio',
    scene: 'canvas',
    sceneLabel: 'Work shown at its best',
    nodes: ['Projects', 'Galleries', 'About', 'Enquire'],
    highlights: [
      'Project pages that tell the story',
      'Fast, well-sized images',
      'Clear enquiry path',
      'Easy to add new work',
    ],
    noun: 'a Squarespace portfolio website',
    answer:
      'A Squarespace portfolio website presents creative work with project pages and galleries, well-sized images, a short story for each project and a clear way to enquire, using Squarespace’s portfolio pages and Fluid Engine layouts so new work is easy to add. It suits photographers, artists, designers and other creatives.',
    tools: 'Portfolio pages, galleries, Fluid Engine, image settings',
    intro:
      'Show your work at its best: project pages with context, fast galleries and a clear way for the right clients to get in touch.',
    scope: [
      'Choose projects and plan how each is presented.',
      'Build project pages and galleries with optimised images.',
      'Add the enquiry path and show you how to add new work.',
    ],
    decision:
      'Choose Squarespace for a portfolio you can update yourself. For heavy animation, compare Framer.',
    handover: 'Add a new project together.',
    enquiry: 'Share your best projects and the clients you want to reach.',
    faqs: [
      [
        'How many projects should I show?',
        'Fewer, stronger projects with context work better than a long gallery.',
      ],
      [
        'Will large images slow the site?',
        'They can. Images are sized and compressed before upload.',
      ],
      [
        'Is Squarespace good for a photography website?',
        'Yes. Its galleries and portfolio pages show images well, and you can add client galleries, booking and print sales as the business grows.',
      ],
      [
        'Can you build a Squarespace website for an artist?',
        'Yes. Artists get project or series pages, an about page, exhibition news and an enquiry or shop page for selling originals and prints.',
      ],
    ],
    deliverables: [
      ['Project plan', 'Projects and how each is presented.'],
      ['Portfolio site', 'Project pages and galleries built.'],
      ['Handover', 'How to add new work.'],
    ],
    example: [
      'A photographer’s client site',
      'A photographer’s site shows six projects with short stories and a clear booking enquiry, replacing a long unsorted gallery.',
    ],
    check: 'Prepare high-quality images and a sentence of context for each project.',
    costs: 'The quote depends on projects, pages and image preparation.',
    source: fluidEngine,
    pairs: ['website-design', 'seo', 'fluid-engine'],
    project: concept('squarespace-architecture-website-example'),
    related: ['Framer portfolio website', '/platforms/framer/portfolio-website/'],
  },
  {
    slug: 'wedding-website',
    title: 'Squarespace Wedding Website Design',
    name: 'Squarespace wedding website',
    group: 'types',
    badge: 'Weddings',
    icon: 'wedding',
    scene: 'calendar',
    sceneLabel: 'Guests find the details and RSVP',
    nodes: ['Story', 'Details', 'RSVP', 'Registry'],
    highlights: [
      'Day, venue and travel details',
      'RSVP form with meal choices',
      'Registry and gallery pages',
      'Password-protected if you prefer',
    ],
    noun: 'a Squarespace wedding website',
    answer:
      'A Squarespace wedding website gives guests everything in one place: the date, venue, schedule, travel and accommodation, an RSVP form, registry links and a photo gallery. It is built on a Squarespace wedding template or a custom design, can be password-protected, and runs on Squarespace’s Basic plan because it does not need a shop. Wedding planners, venues and photographers use the same tools for their business websites.',
    tools: 'Squarespace templates, form blocks, galleries, page passwords, custom domain',
    intro:
      'A wedding website your guests can actually use: the day’s details, travel, an RSVP form, registry links and a gallery, designed to match your invitations.',
    scope: [
      'Plan the pages guests need and match the design to your invitations.',
      'Build the details, RSVP form, registry links and gallery, with a password if you want one.',
      'Test the RSVP on phones, connect your domain and show you how to post updates.',
    ],
    decision:
      'Choose Squarespace for a wedding website that looks polished with little upkeep. For a wedding business site, the same build adds services, galleries and enquiries.',
    handover:
      'Send a test RSVP together and check where the replies arrive, then post a first update to guests.',
    enquiry: 'Share your date, venue, invitation design and the details guests keep asking about.',
    faqs: [
      [
        'Can guests RSVP on a Squarespace wedding website?',
        'Yes. A form block collects names, attendance, meal choices and plus-ones, and sends each reply to your email or a connected spreadsheet.',
      ],
      [
        'Can I password-protect my wedding website?',
        'Yes. Squarespace lets you add a password to the whole site or to single pages, so only guests with the password can see the details.',
      ],
      [
        'Which Squarespace plan does a wedding website need?',
        'Usually the Basic plan, because a wedding site does not sell anything. Every plan starts with a 14-day free trial.',
      ],
      [
        'Do you design websites for wedding businesses too?',
        'Yes. Planners, venues, florists and photographers get the same care, with service pages, galleries and an enquiry form.',
      ],
    ],
    deliverables: [
      ['Wedding plan', 'Pages, details and the RSVP questions agreed.'],
      ['Wedding website', 'Details, RSVP, registry and gallery built.'],
      ['Launch', 'RSVP tested, domain connected, updates shown.'],
    ],
    // Meanwhile (a concept wedding photography site) is shown until the owner sends a real
    // wedding website example; then swap `project` and update `example` to describe it.
    project: concept('squarespace-wedding-photography-website-example'),
    example: [
      'A destination wedding with guests travelling',
      'A couple with guests flying in needs travel, hotel and schedule pages, plus an RSVP that asks about meals and airport transfers, all behind one password shared on the invitation.',
    ],
    check: 'Gather your date, venue, schedule, travel details and the RSVP questions you need.',
    costs: 'The quote depends on the number of pages, the RSVP questions and any custom design.',
    source: ['Squarespace website templates', 'https://www.squarespace.com/templates'],
    pairs: ['portfolio-website', 'website-design', 'fluid-engine'],
  },
];

export const squarespace: Hub = {
  key: 'squarespace',
  name: 'Squarespace',
  eyebrow: 'SQUARESPACE',
  startAccent: 'a Squarespace project?',
  allLabel: 'All Squarespace services',
  heroLinks: [
    ['Editor & design', '#squarespace-editor'],
    ['Explore all Squarespace services', '#squarespace-services'],
  ],
  path: hubPath,
  parents: [['Platforms', '/platforms/']],
  role: 'Squarespace designer & developer',
  docsLabel: 'Squarespace Help Center',
  groups: [
    {
      key: 'editor',
      eyebrow: 'EDITOR & DESIGN',
      title: 'Get the most from the Squarespace editor',
      intro:
        'Fluid Engine layouts, moving older 7.0 sites to 7.1 and small code changes where the editor stops.',
    },
    {
      key: 'projects',
      eyebrow: 'WEBSITE PROJECTS',
      title: 'Design, improve and look after a Squarespace site',
      intro: 'New sites, redesigns, SEO, migrations and ongoing care.',
    },
    {
      key: 'types',
      eyebrow: 'WEBSITE TYPES',
      title: 'Squarespace websites built for what you do',
      intro:
        'Stores, bookings, member sites, restaurants, portfolios and wedding websites, each planned around what your visitors need to do.',
    },
  ],
  children,
  routes: [
    {
      icon: 'redesign',
      question: 'Site looks dated or brings few enquiries?',
      label: 'Start with a Squarespace redesign',
      href: href('website-redesign'),
    },
    {
      icon: 'upgrade',
      question: 'Still on version 7.0?',
      label: 'Plan the move to 7.1',
      href: href('version-upgrade'),
    },
    {
      icon: 'calendar',
      question: 'Want clients to book online?',
      label: 'Set up a Squarespace booking website',
      href: href('booking-website'),
    },
    {
      icon: 'cart',
      question: 'Selling products or content?',
      label: 'Browse Squarespace website types',
      href: '#squarespace-types',
    },
  ],
  startIntro:
    'If you already have a Squarespace site, check its version first: 7.0 sites need a manual move to use Fluid Engine. For a new site, start with what visitors need to do, then decide if Squarespace’s built-in tools cover it.',
  guides: [
    {
      title: 'WordPress vs Shopify vs Wix',
      href: '/wordpress-vs-shopify-vs-wix-which-platform-fits-your-business/',
      note: 'Platform comparison',
    },
    { title: 'Wix services', href: '/platforms/wix/', note: 'A similar hosted builder' },
    { title: 'Framer services', href: '/platforms/framer/', note: 'For design-led sites' },
    { title: 'All platforms', href: '/platforms/', note: 'Every platform I work with' },
  ],
  childGuides: [
    {
      title: 'WordPress vs Shopify vs Wix',
      href: '/wordpress-vs-shopify-vs-wix-which-platform-fits-your-business/',
      note: 'Platform comparison',
    },
    {
      title: 'All Squarespace services',
      href: '/platforms/squarespace/',
      note: 'Editor, projects and website types',
    },
  ],
  about: {
    eyebrow: 'SQUARESPACE GUIDES',
    title: 'About',
    accent: 'Squarespace.',
    paragraphs: platformGuides.find((guide) => guide.slug === 'squarespace')?.what ?? [],
  },
  capsIntro:
    'Squarespace is easy to use because it limits what can change. Knowing those limits before you start avoids surprises later.',
  capsSource: 'the Squarespace Help Center',
  capsNote:
    'Squarespace updates its features and plans often, so I confirm what your site and plan can do before scoping the work.',
};
