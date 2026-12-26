// Wix service hub (/platforms/wix/) and its child pages (/platforms/wix/<slug>/).
// One entry per child page. Page-specific planning detail lives in wix-project-planning.ts.
export const wixHub = '/platforms/wix/';

export const wixComparisons = [
  ['Wix Classic Editor vs Wix Studio', '/wix-classic-editor-vs-wix-studio/'],
  ['Wix Studio vs Wix Headless', '/wix-studio-vs-wix-headless/'],
] as const;

export type WixGroup = 'editors' | 'websites' | 'features';

export const wixGroups: Record<WixGroup, { title: string; eyebrow: string; intro: string }> = {
  editors: {
    eyebrow: 'EDITORS & DEVELOPMENT',
    title: 'Choose how your Wix site is built',
    intro:
      'Wix now offers several editors and development paths. The right one depends on who edits the site, how precise the layout must be and whether custom code is needed.',
  },
  websites: {
    eyebrow: 'WEBSITE PROJECTS',
    title: 'Design, improve and look after a Wix site',
    intro:
      'New builds, redesigns, search visibility, extra languages and ongoing care for sites that already run on Wix.',
  },
  features: {
    eyebrow: 'BUSINESS FEATURES',
    title: 'Wix sites built around what customers do',
    intro:
      'Bookings, events, stores, restaurants, blogs, CMS pages and memberships, each set up and tested around how your business actually works.',
  },
};

type WixServiceEntry = {
  slug: string;
  title: string;
  /** Short name for cards, menus and breadcrumbs. */
  name: string;
  group: WixGroup;
  /** Small tag shown on hub cards. */
  badge: string;
  /** Hero scene (see ServiceScene.astro) and its caption. */
  scene: string;
  sceneLabel: string;
  nodes: readonly string[];
  highlights: readonly string[];
  /** Used in "What is …?" headings. */
  noun: string;
  answer: string;
  /** The Wix editor, apps or tools the service uses. */
  tools: string;
  intro: string;
  scope: readonly string[];
  decision: string;
};

export const wixServices = [
  {
    slug: 'classic-editor',
    title: 'Wix Classic Editor Development',
    name: 'Wix Classic Editor',
    group: 'editors',
    badge: 'Drag-and-drop',
    scene: 'canvas',
    sceneLabel: 'Drag-and-drop in the Wix Editor',
    nodes: ['Page plan', 'Sections', 'Mobile view', 'Handover'],
    highlights: [
      'Owner-friendly editing',
      'Separate mobile layout review',
      'Forms and analytics connected',
      'Editing walkthrough at handover',
    ],
    noun: 'Wix Classic Editor development',
    answer:
      'The Classic Wix Editor is the original drag-and-drop Wix builder. Elements are placed freely on the page and the mobile layout is adjusted in its own view. It suits straightforward business sites that owners want to update themselves, without the extra layout controls of Wix Studio.',
    tools: 'Wix Editor, Wix Forms, Wix apps',
    intro:
      'Build or improve a straightforward business website in the classic Wix Editor, with pages your team can update and a separate mobile layout review.',
    scope: [
      'Plan the page structure around enquiries, services and contact details.',
      'Build reusable sections within the existing editor and check the mobile presentation.',
      'Connect forms and analytics, then show your team how to edit and publish.',
    ],
    decision:
      'Choose Classic when the existing site is easy to manage and the design works within its layout controls. For more precise breakpoint behaviour, compare Wix Studio.',
  },
  {
    slug: 'harmony',
    title: 'Wix Harmony Website Development',
    name: 'Wix Harmony',
    group: 'editors',
    badge: 'AI-assisted',
    scene: 'template',
    sceneLabel: 'From AI draft to your brand',
    nodes: ['Brief', 'AI draft', 'Refine', 'Publish'],
    highlights: [
      'AI draft refined by hand',
      'Auto-responsive layouts',
      'App availability checked first',
      'Owner-friendly handover',
    ],
    noun: 'Wix Harmony',
    answer:
      'Wix Harmony is the AI-assisted Wix editor launched in January 2026 for people who manage their own sites. Its built-in AI agent, Aria, can generate and edit pages from a description, and layouts adapt to screen sizes automatically. It does not support custom code, and some Wix apps were not yet available in it at the time of writing.',
    tools: 'Wix Harmony Editor, Aria AI agent, Wix apps',
    intro:
      'Turn a Wix Harmony AI draft into a finished business website: clear structure, your real content and brand, and checks that the apps you need are available.',
    scope: [
      'Confirm Harmony access and that each required Wix app is available in it.',
      'Use the AI draft as a starting point, then rewrite structure, copy and calls to action around your business.',
      'Check every page on phone and desktop and show you how to keep editing with Aria.',
    ],
    decision:
      'Choose Harmony for a simpler site you want to keep editing yourself with AI help. If you need custom code, Velo, a CMS or an app Harmony does not yet support, Wix Studio or the Classic Editor is the safer choice.',
  },
  {
    slug: 'wix-studio',
    title: 'Wix Studio Development',
    name: 'Wix Studio',
    group: 'editors',
    badge: 'Professional',
    scene: 'widgets',
    sceneLabel: 'Breakpoints your team can edit',
    nodes: ['Breakpoints', 'Sections', 'CMS', 'Handover'],
    highlights: [
      'Deliberate breakpoint layouts',
      'Reusable sections',
      'CMS where it helps',
      'Team roles and walkthrough',
    ],
    noun: 'Wix Studio development',
    answer:
      'Wix Studio is the professional Wix editor for agencies and designers. It adds responsive layout tools for desktop, tablet and mobile breakpoints, reusable sections, custom CSS and Velo code, plus client and team collaboration. It suits sites where the layout must be precise and several people work on it.',
    tools: 'Wix Studio Editor, Wix CMS, Velo, custom CSS',
    intro:
      'Build a responsive Wix Studio website with deliberate breakpoint layouts, reusable sections and an editing workflow your team can follow.',
    scope: [
      'Set layout rules for wide, tablet and mobile screens.',
      'Build reusable sections and connect structured Wix CMS content where it helps.',
      'Test who can manage content and hand over the site with a walkthrough.',
    ],
    decision:
      'Choose Wix Studio for a managed visual build with more control over responsive layouts and collaboration.',
  },
  {
    slug: 'studio-two',
    title: 'Wix Studio Two Development',
    name: 'Wix Studio Two',
    group: 'editors',
    badge: 'New · React code',
    scene: 'figma',
    sceneLabel: 'Design and code in one editor',
    nodes: ['Access check', 'Prototype', 'Components', 'Publish'],
    highlights: [
      'Feasibility checked first',
      'Design and code modes',
      'Custom React components',
      'Clear publishing ownership',
    ],
    noun: 'Wix Studio Two',
    answer:
      'Studio Two is a separate Wix editor that combines responsive design, AI and coding tools. It has a Design and Code toggle, the Aria AI assistant and a React code workspace in place of Velo. Wix released it to a limited number of users in November 2026, so access and app compatibility need checking before a project relies on it.',
    tools: 'Studio Two Editor, Aria AI assistant, React code workspace',
    intro:
      'Plan and build in Wix Studio Two when your account has access and the project fits its AI-assisted editor and React code workspace.',
    scope: [
      'Confirm account access, required apps and compatibility before committing to the editor.',
      'Prototype a representative responsive page and any Wix business integration early.',
      'Test the editing and publishing workflow with the people who will own the site.',
    ],
    decision:
      'Studio Two is a separate editor from Wix Studio. Check availability and test any required apps before scoping a rebuild.',
  },
  {
    slug: 'velo-development',
    title: 'Wix Velo Development',
    name: 'Wix Velo custom code',
    group: 'editors',
    badge: 'Custom code',
    scene: 'automation',
    sceneLabel: 'Custom code behind the page',
    nodes: ['Requirement', 'Data', 'Code', 'Monitor'],
    highlights: [
      'Custom logic and interactions',
      'Wix Data and external APIs',
      'Secrets kept out of the page',
      'Documented for whoever maintains it',
    ],
    noun: 'Wix Velo development',
    answer:
      'Velo is Wix’s development platform for adding JavaScript to sites built in the Wix Editor or Wix Studio. It covers page interactions, backend code running on Node.js, Wix Data collections, external APIs, HTTP functions and scheduled jobs. Wix hosts and scales the code, so there is no separate server to maintain.',
    tools: 'Velo, Wix Data, Wix IDE, Secrets Manager, HTTP functions',
    intro:
      'Add custom functionality to a Wix or Wix Studio site with Velo: dynamic interactions, data from Wix collections or external services, and backend logic your site can rely on.',
    scope: [
      'Write down the requirement and check whether a Wix app already does it before writing code.',
      'Build the page and backend code, keeping API keys in the Wix Secrets Manager.',
      'Test failure cases, add logging and document how the code works for the next person.',
    ],
    decision:
      'Choose Velo when a Wix site needs behaviour no app provides, such as a custom calculator, filtered directory or connection to another system. If the whole frontend needs to be custom, compare Wix Headless.',
  },
  {
    slug: 'headless',
    title: 'Wix Headless Development',
    name: 'Wix Headless',
    group: 'editors',
    badge: 'Custom frontend',
    scene: 'schema',
    sceneLabel: 'Wix data, your own frontend',
    nodes: ['Data map', 'Prototype', 'Frontend', 'Release'],
    highlights: [
      'Wix business tools as the backend',
      'Custom frontend experience',
      'Failure and retry states tested',
      'Hosting and ownership agreed',
    ],
    noun: 'Wix Headless',
    answer:
      'Wix Headless uses Wix business tools, such as bookings, stores, CMS and members, as the backend for a frontend built with other technology. The business keeps managing content and orders in the Wix dashboard, while developers control the whole visitor experience. It needs someone to own the frontend’s hosting and maintenance.',
    tools: 'Wix Headless, Wix SDK and APIs, Wix dashboard',
    intro:
      'Build a custom frontend connected to Wix business tools when the website needs a distinct experience and the team can support a separate frontend.',
    scope: [
      'Map which data, business actions and editor workflows Wix will own.',
      'Prototype a complete customer journey, including authentication where needed and failure recovery.',
      'Plan hosting, accessibility, metadata, release checks and responsibility for updates.',
    ],
    decision:
      'Choose headless when a separate frontend solves a specific requirement and someone can own its maintenance. Keep Wix Studio on the shortlist when visual editing is a priority.',
  },
  {
    slug: 'website-design',
    title: 'Wix Website Design',
    name: 'Wix website design',
    group: 'websites',
    badge: 'New build',
    scene: 'enquiry',
    sceneLabel: 'From visitor to enquiry',
    nodes: ['Pages', 'Design', 'Build', 'Launch'],
    highlights: [
      'Page plan around enquiries',
      'Designed with your real content',
      'Desktop and mobile reviewed',
      'Editing walkthrough included',
    ],
    noun: 'Wix website design',
    answer:
      'Wix website design is planning and designing a site on Wix around what visitors need to decide: what you offer, why to trust you and how to get in touch. The editor is chosen after the page requirements are clear, so the design fits how the site will be edited.',
    tools: 'Wix Editor or Wix Studio, Wix Forms, Wix SEO settings',
    intro:
      'Design a Wix website around the decisions your visitors need to make, from understanding your offer to contacting you.',
    scope: [
      'Plan navigation, service pages and enquiry routes.',
      'Design page sections around actual copy and images.',
      'Review layouts and actions on desktop and mobile before launch.',
    ],
    decision:
      'Start with your services, audience and the action you want visitors to take. Choose an editor once the page requirements are clear.',
  },
  {
    slug: 'website-redesign',
    title: 'Wix Website Redesign',
    name: 'Wix website redesign',
    group: 'websites',
    badge: 'Existing site',
    scene: 'before-after',
    sceneLabel: 'Your Wix site, before and after',
    nodes: ['Audit', 'Design', 'Rebuild', 'Launch'],
    highlights: [
      'URL and lead-route inventory',
      'Representative page approved first',
      'Redirects planned',
      'Forms and analytics rechecked',
    ],
    noun: 'a Wix website redesign',
    answer:
      'A Wix website redesign improves an existing Wix site’s structure, design and mobile layout without losing what already works. Important URLs, forms, bookings and connected apps are recorded first, so the new version keeps its search history and enquiry routes.',
    tools: 'Wix Editor or Wix Studio, URL Redirect Manager',
    intro:
      'Improve an existing Wix site with clearer navigation, responsive layouts and a launch plan for content, links and enquiries.',
    scope: [
      'Inventory important URLs, content, integrations and lead routes before editing.',
      'Rebuild representative pages and review them on mobile.',
      'Check redirects, forms and analytics before and after launch.',
    ],
    decision:
      'If the current editor fits, a redesign can happen there. If an editor change is proposed, scope what must be rebuilt and tested.',
  },
  {
    slug: 'template-customisation',
    title: 'Wix Template Customisation',
    name: 'Wix template customisation',
    group: 'websites',
    badge: 'Template to brand',
    scene: 'template',
    sceneLabel: 'A Wix template made your own',
    nodes: ['Template', 'Structure', 'Style', 'Launch'],
    highlights: [
      'Template chosen around your pages',
      'Demo content replaced with your structure',
      'One design system across the site',
      'Tablet and mobile layouts fixed',
    ],
    noun: 'Wix template customisation',
    answer:
      'Wix template customisation is turning a Wix or Wix Studio template into your own website: replacing the demo pages with your structure and content, setting fonts, colours and spacing as one design system, fixing tablet and mobile layouts and adding only the Wix apps you need. Because Wix does not let you switch the template of an existing site, the template is chosen around your pages before the build starts.',
    tools: 'Wix Editor or Wix Studio templates, site styles, breakpoints, Wix apps',
    intro:
      'Start from a Wix or Wix Studio template and end with a site that looks like your brand, with your page structure, consistent styles and layouts checked on every screen size.',
    scope: [
      'Choose a Wix or Wix Studio template that fits your pages, not just its looks.',
      'Replace the demo content, set the site styles and build your page structure.',
      'Fix tablet and mobile layouts, add the apps you need and show you how to edit.',
    ],
    decision:
      'Customise a template when it already fits most of your pages and budget matters. If no template fits your structure, a custom Wix design is often quicker than fighting one.',
  },
  {
    slug: 'seo',
    title: 'Wix SEO Services',
    name: 'Wix SEO',
    group: 'websites',
    badge: 'Search visibility',
    scene: 'serp',
    sceneLabel: 'A Wix site search engines understand',
    nodes: ['Audit', 'Structure', 'Settings', 'Monitor'],
    highlights: [
      'Technical SEO audit',
      'Titles, descriptions and URLs',
      'Structured data markup',
      'Search Console connected',
    ],
    noun: 'Wix SEO',
    answer:
      'Wix SEO is setting up and improving a Wix site so search engines and AI tools can understand and rank it. Wix handles sitemaps, mobile delivery and hosting. The work that remains is site structure, page titles and descriptions, URL slugs, redirects, structured data markup, internal links and useful page content.',
    tools: 'Wix SEO settings, SEO Setup Checklist, structured data markup, URL Redirect Manager',
    intro:
      'Improve how your Wix site appears in search: a clear page structure, accurate SEO settings, structured data and content that answers what your customers search for.',
    scope: [
      'Audit indexing, page titles, descriptions, headings, URLs and broken links.',
      'Fix SEO settings, redirects, image alt text and structured data on priority pages.',
      'Connect Google Search Console and agree what to monitor after the changes.',
    ],
    decision:
      'Start here when the site is built but hard to find, or after a redesign changed URLs. If pages need rewriting or restructuring, combine it with a Wix redesign.',
  },
  {
    slug: 'multilingual-website',
    title: 'Wix Multilingual Website Development',
    name: 'Wix multilingual website',
    group: 'websites',
    badge: 'More languages',
    scene: 'editor',
    sceneLabel: 'Each language, edited in place',
    nodes: ['Languages', 'Translate', 'SEO', 'Language menu'],
    highlights: [
      'Wix Multilingual set up',
      'Translations reviewed, not just automatic',
      'SEO settings for each language',
      'Apps and emails translated',
    ],
    noun: 'a Wix multilingual website',
    answer:
      'A Wix multilingual website uses Wix Multilingual to publish the same site in several languages, translated manually or automatically. Each language can have its own page titles, descriptions and URL slugs, and Wix adds hreflang tags so search engines show visitors the right version.',
    tools: 'Wix Multilingual, Translation Manager, multilingual SEO settings',
    intro:
      'Add languages to a Wix site with Wix Multilingual: reviewed translations, a clear language menu and SEO settings for each language your customers search in.',
    scope: [
      'Choose the main and secondary languages and the URL structure for each.',
      'Translate pages, app content and automated emails, then review the translations.',
      'Set localised SEO titles, descriptions and slugs, and test the language menu on mobile.',
    ],
    decision:
      'Add languages when you serve customers who search or buy in another language. Decide who will review translations and keep each language up to date before launch.',
  },
  {
    slug: 'website-maintenance',
    title: 'Wix Website Maintenance',
    name: 'Wix website maintenance',
    group: 'websites',
    badge: 'Ongoing care',
    scene: 'care',
    sceneLabel: 'Monthly care for your Wix site',
    nodes: ['Check', 'Update', 'Fix', 'Report'],
    highlights: [
      'Forms and bookings tested',
      'Content and app updates',
      'Broken links and redirects fixed',
      'Clear monthly summary',
    ],
    noun: 'Wix website maintenance',
    answer:
      'Wix maintains the hosting, security and software, so Wix website maintenance is about everything on top: keeping content accurate, testing forms, bookings and checkout, fixing broken links, reviewing apps and watching search performance. It keeps a site that works on launch day working months later.',
    tools: 'Wix dashboard, Wix apps, SEO settings, Google Search Console',
    intro:
      'Keep a Wix site accurate and working after launch, with regular checks of forms, bookings and checkout, content updates and fixes before small problems cost enquiries.',
    scope: [
      'Agree what is checked each month, from forms and bookings to links and search errors.',
      'Make the content, image and app updates you send, within the agreed hours.',
      'Report what was checked, what changed and anything that needs a decision.',
    ],
    decision:
      'Choose ongoing care when nobody on the team has time to check the site regularly, or when it depends on bookings, orders or forms that must keep working.',
  },
  {
    slug: 'booking-website',
    title: 'Wix Booking Website Development',
    name: 'Wix booking website',
    group: 'features',
    badge: 'Wix Bookings',
    scene: 'calendar',
    sceneLabel: 'Booked without the back-and-forth',
    nodes: ['Services', 'Staff', 'Policies', 'Confirm'],
    highlights: [
      'Services and staff schedules',
      'Prices and policies before booking',
      'Reschedule and cancel tested',
      'Confirmation emails checked',
    ],
    noun: 'a Wix booking website',
    answer:
      'A Wix booking website uses Wix Bookings so clients can choose a service, staff member and time online. It handles appointments, classes and courses, with confirmation emails, optional online payment and staff calendars, all managed from the Wix dashboard.',
    tools: 'Wix Bookings, Wix Payments, Wix Pricing Plans',
    intro:
      'Build a Wix booking website that explains your services and helps clients choose the right appointment, staff member or location.',
    scope: [
      'Configure service durations, booking windows and staff availability.',
      'Clarify prices and cancellation policies before confirmation.',
      'Test rescheduling, unavailable times and confirmation emails on a phone.',
    ],
    decision:
      'Bring your timetable, staffing rules and booking policies so the site can reflect how you actually work.',
  },
  {
    slug: 'event-website',
    title: 'Wix Event Website Development',
    name: 'Wix event website',
    group: 'features',
    badge: 'Wix Events',
    scene: 'landing',
    sceneLabel: 'One event, one clear registration',
    nodes: ['Details', 'Tickets', 'Capacity', 'Confirm'],
    highlights: [
      'RSVP or ticketed flow',
      'Ticket types and capacity',
      'Guest emails and reminders',
      'Sold-out state tested',
    ],
    noun: 'a Wix event website',
    answer:
      'A Wix event website uses Wix Events to publish event details and take free RSVPs or sell tickets. It covers dates, venue or online joining details, ticket types, capacity, guest lists and confirmation emails, managed from the Wix dashboard.',
    tools: 'Wix Events, Wix Payments',
    intro:
      'Create a Wix event website that connects your programme and venue information with registration or ticketing.',
    scope: [
      'Structure event details around dates, venue, accessibility and ticket options.',
      'Set up RSVP or ticket flows, capacity and confirmation messages.',
      'Test the attendee journey and hand over event updates to your organisers.',
    ],
    decision:
      'Decide whether you need free registration, paid tickets or a repeatable calendar before building the event pages.',
  },
  {
    slug: 'online-store',
    title: 'Wix Online Store Development',
    name: 'Wix online store',
    group: 'features',
    badge: 'Wix Stores',
    scene: 'catalogue',
    sceneLabel: 'A Wix catalogue that sells',
    nodes: ['Order #1042', 'Order #1043', 'Order #1044', 'Order #1045'],
    highlights: [
      'Products, variants and collections',
      'Payments, tax and shipping',
      'Test orders before launch',
      'Order-management walkthrough',
    ],
    noun: 'a Wix online store',
    answer:
      'A Wix online store uses Wix Stores to sell physical or digital products from a Wix site. It includes the catalogue, product options and variants, inventory, checkout, payments, shipping and tax rules, and order management in the Wix dashboard.',
    tools: 'Wix Stores, Wix Payments, shipping and tax settings',
    intro:
      'Build a Wix store with a clear catalogue, useful product information and a checkout that sets accurate delivery expectations.',
    scope: [
      'Organise products, variants and collections around how customers shop.',
      'Configure payments, tax and shipping rules for the markets you serve.',
      'Test stock changes, checkout and order emails before handover.',
    ],
    decision:
      'Start with a sample of your products and exceptions such as back-orders, local pickup or restricted destinations.',
  },
  {
    slug: 'restaurant-website',
    title: 'Wix Restaurant Website Development',
    name: 'Wix restaurant website',
    group: 'features',
    badge: 'Wix Restaurants',
    scene: 'orders',
    sceneLabel: 'Orders and reservations coming in',
    nodes: ['Menu', 'Order', 'Reserve', 'Kitchen'],
    highlights: [
      'Menus that are easy to update',
      'Pickup, delivery or dine-in orders',
      'Table reservations',
      'Staff roles and locations',
    ],
    noun: 'a Wix restaurant website',
    answer:
      'A Wix restaurant website uses the Wix Restaurants apps: Menus for mobile-friendly menus with dish variations, Orders for pickup, delivery or dine-in ordering, and Table Reservations for online bookings. Taking online orders and reservations needs an upgraded Wix plan, while menus can be shown without one.',
    tools: 'Wix Restaurants Menus, Orders and Table Reservations',
    intro:
      'Build a Wix restaurant website with menus guests can read on a phone, online ordering for pickup or delivery, and table reservations that match how your kitchen runs.',
    scope: [
      'Set up menus, sections and dish variations that staff can update.',
      'Configure ordering, prep times, delivery areas and reservation rules.',
      'Test an order and a booking end to end, including what the kitchen and guest receive.',
    ],
    decision:
      'Start with your menus, service hours, delivery rules and table plan. Confirm the Wix plan needed for online orders and reservations before launch.',
  },
  {
    slug: 'blog-website',
    title: 'Wix Blog Website Development',
    name: 'Wix blog website',
    group: 'features',
    badge: 'Wix Blog',
    scene: 'answer',
    sceneLabel: 'Articles that answer real questions',
    nodes: ['Topics', 'Categories', 'Posts', 'Promote'],
    highlights: [
      'Blog feed and post layouts',
      'Categories and topic structure',
      'SEO settings for every post',
      'Writers and roles set up',
    ],
    noun: 'a Wix blog website',
    answer:
      'A Wix blog website uses the Wix Blog app, which adds a blog feed and a post page to the site. Posts can be organised by category, written by several writers with their own roles, given their own SEO settings and opened to members for likes and comments.',
    tools: 'Wix Blog, Wix Members Area, blog SEO settings',
    intro:
      'Set up a Wix blog that helps people find your business: a clear topic structure, post layouts that are easy to read and SEO settings for every article.',
    scope: [
      'Plan categories and core topics around the questions your customers ask.',
      'Design the blog feed and post pages, and link posts to the right service pages.',
      'Set writer roles and per-post SEO settings, and move existing posts where needed.',
    ],
    decision:
      'Choose a Wix blog when someone will publish regularly. Plan the first topics and who writes them before designing the layout.',
  },
  {
    slug: 'cms-website',
    title: 'Wix CMS and Dynamic Pages',
    name: 'Wix CMS & dynamic pages',
    group: 'features',
    badge: 'Wix CMS',
    scene: 'dashboard',
    sceneLabel: 'One collection, many pages',
    nodes: ['Fields', 'Records', 'Templates', 'Publish'],
    highlights: [
      'Collections and fields defined',
      'List and detail templates',
      'Permissions agreed',
      'Editing guide for your team',
    ],
    noun: 'Wix CMS and dynamic pages',
    answer:
      'The Wix CMS stores repeatable content, such as locations, team members or projects, in collections. Dynamic pages then display every record through one list template and one detail template, so editors add a record instead of designing a new page each time.',
    tools: 'Wix CMS collections, dynamic pages, datasets',
    intro:
      'Use Wix CMS collections and dynamic pages for repeatable content such as locations, directories, projects or team profiles.',
    scope: [
      'Define the fields, relationships and content ownership for each collection.',
      'Design list and detail templates with useful empty states.',
      'Test permissions, editing, metadata and links on representative records.',
    ],
    decision:
      'A CMS is useful when several pages share a structure and editors need to maintain their records independently.',
  },
  {
    slug: 'membership-website',
    title: 'Wix Membership Website Development',
    name: 'Wix membership website',
    group: 'features',
    badge: 'Members & plans',
    scene: 'membership',
    sceneLabel: 'Members in, content unlocked',
    nodes: ['Roles', 'Plans', 'Access', 'Renewals'],
    highlights: [
      'Access rules by role or plan',
      'Member pages and sign-up',
      'Paid plans where needed',
      'Tested with real member accounts',
    ],
    noun: 'a Wix membership website',
    answer:
      'A Wix membership website uses the Wix Members Area, member roles and Wix Pricing Plans to decide who can see which pages and content. Visitors sign up, members sign in, and paid plans can unlock gated pages, CMS content or resources.',
    tools: 'Wix Members Area, member roles, Wix Pricing Plans',
    intro:
      'Plan a Wix membership site around what visitors, members and administrators should be able to view or do.',
    scope: [
      'Map who can register and which pages or resources each role can access.',
      'Configure member pages and paid access where required.',
      'Test sign-up, access denial and plan changes from an ordinary member account.',
    ],
    decision:
      'Write down the access rules for anonymous visitors and different members before choosing apps or building pages.',
  },
] as const satisfies readonly WixServiceEntry[];

export type WixServiceSlug = (typeof wixServices)[number]['slug'];
export type WixService = (typeof wixServices)[number];

export const wixServiceHref = (slug: string) => `${wixHub}${slug}/`;

// Link each Wix implementation to the corresponding platform-independent service.
export const wixRelatedServices: Partial<Record<WixServiceSlug, readonly [string, string]>> = {
  'website-design': ['Business website development', '/business-website-development/'],
  'website-redesign': ['Website redesign', '/website-redesign/'],
  'template-customisation': ['Business website development', '/business-website-development/'],
  seo: ['SEO-ready websites', '/seo-ready-websites/'],
  'website-maintenance': ['Website maintenance', '/website-maintenance/'],
  'booking-website': ['Booking systems', '/booking-systems/'],
  'online-store': ['E-commerce development', '/ecommerce-development/'],
  'cms-website': ['Business website solutions', '/business-website-solutions/'],
  'membership-website': ['Membership platforms', '/membership-platforms/'],
  'velo-development': ['Workflow automation', '/workflow-automation/'],
};

// Wix pages that work well together, shown as "Works best with" links.
export const wixPairs: Record<WixServiceSlug, readonly WixServiceSlug[]> = {
  'classic-editor': ['website-redesign', 'seo', 'website-maintenance'],
  harmony: ['website-design', 'seo', 'classic-editor'],
  'wix-studio': ['cms-website', 'velo-development', 'website-design'],
  'studio-two': ['wix-studio', 'headless', 'velo-development'],
  'velo-development': ['cms-website', 'wix-studio', 'headless'],
  headless: ['velo-development', 'wix-studio', 'online-store'],
  'website-design': ['seo', 'wix-studio', 'website-maintenance'],
  'website-redesign': ['seo', 'wix-studio', 'website-maintenance'],
  'template-customisation': ['website-design', 'wix-studio', 'seo'],
  seo: ['blog-website', 'multilingual-website', 'website-redesign'],
  'multilingual-website': ['seo', 'blog-website', 'online-store'],
  'website-maintenance': ['seo', 'website-redesign', 'booking-website'],
  'booking-website': ['membership-website', 'website-maintenance', 'seo'],
  'event-website': ['membership-website', 'multilingual-website', 'blog-website'],
  'online-store': ['seo', 'multilingual-website', 'velo-development'],
  'restaurant-website': ['seo', 'multilingual-website', 'website-maintenance'],
  'blog-website': ['seo', 'multilingual-website', 'membership-website'],
  'cms-website': ['velo-development', 'seo', 'membership-website'],
  'membership-website': ['cms-website', 'booking-website', 'velo-development'],
};

export const wixPageDetails: Record<
  WixServiceSlug,
  { handover: string; enquiry: string; faqs: [string, string][]; project?: string }
> = {
  'classic-editor': {
    handover:
      'Review the live site on a phone and edit one service section together. Test where enquiries arrive before handing publishing back to your team.',
    enquiry: 'Share the current Wix link and the pages you want to improve.',
    faqs: [
      [
        'Can you improve my Classic Editor site without rebuilding it?',
        'Yes, if its layout and apps still meet your needs. I would first audit the priority pages and check the mobile layout, menus and form destinations.',
      ],
      [
        'When is a move to Wix Studio worth scoping?',
        'Consider it when the team repeatedly runs into layout or collaboration limits. Compare the work needed to rebuild a representative page before committing.',
      ],
      [
        'Is the Classic Wix Editor being discontinued?',
        'Wix has said the Wix Editor is not being discontinued and existing sites are unaffected by the launch of Wix Harmony. Check Wix’s announcements before planning a long-term rebuild.',
      ],
    ],
  },
  harmony: {
    handover:
      'Edit one section together using Aria and the manual controls, then check the change on a phone. Confirm every form and app on the live site sends to the right place.',
    enquiry:
      'Share your Harmony site link or draft, the pages you need and the Wix apps your business depends on.',
    faqs: [
      [
        'Is Wix Harmony the same as Wix Studio?',
        'No. Wix describes Harmony as an editor for self-creators and simpler projects, while Wix Studio is for advanced design, custom CSS, layout tools and Velo code.',
      ],
      [
        'Can I add custom code to a Wix Harmony site?',
        'Wix says Harmony does not support custom code. If you need Velo or the JavaScript SDK, build in Wix Studio or the Wix Editor instead.',
      ],
      [
        'Does every Wix app work in Harmony?',
        'Not yet. At the time of writing, Wix listed apps such as CMS, Multilingual, Hotels and Restaurants Orders as not available in Harmony. Check the current list before choosing it.',
      ],
    ],
  },
  'wix-studio': {
    handover:
      'Review a page with long headings at desktop, tablet and phone widths. Then walk through a routine CMS or copy update with the person who will publish it.',
    enquiry: 'Share your design files or existing URL, and tell me who will edit the site.',
    faqs: [
      [
        'What can I approve before the rest of the site is built?',
        'Start with one representative page and review its layout across breakpoints. Use real copy and images so the template is tested against the content it will hold.',
      ],
      [
        'Can you work from an existing Figma design?',
        'Yes. Share the key frames and any layout rules. We can identify which interactions and breakpoint behaviours need to be defined before building.',
      ],
    ],
  },
  'studio-two': {
    handover:
      'Before the full build, verify one page and one required app in the intended account. Agree who can edit content, review custom components and publish.',
    enquiry:
      'Tell me whether Studio Two is available in your account and list any Wix apps you depend on.',
    faqs: [
      [
        'Is Studio Two the same editor as Wix Studio?',
        'Studio Two is a separate Wix editor with its own code model. Confirm account access and compatibility with required integrations before choosing it.',
      ],
      [
        'Can I move an existing Wix Studio site into Studio Two?',
        'The scope depends on the site and the tools available in your account. Inventory pages, components, apps and data first, then test what can be reused with a small prototype.',
      ],
    ],
  },
  'velo-development': {
    handover:
      'Run the feature with normal and unexpected input, then check the logs. Walk through where the code lives, which secrets it uses and how to switch the feature off if needed.',
    enquiry:
      'Describe what the feature should do, the data it needs and any service it must connect to.',
    faqs: [
      [
        'Do I need Velo, or is there a Wix app for this?',
        'Check the Wix App Market first. An app is usually quicker to maintain. Velo is worth it when no app fits your process or the data must connect to another system.',
      ],
      [
        'Can Velo connect my Wix site to another system?',
        'Yes. Velo backend code can call external APIs with the Fetch API, and HTTP functions can expose your site’s data to other services. Keys belong in the Wix Secrets Manager.',
      ],
      [
        'Will custom code slow my Wix site down?',
        'It can if it loads too much data on page load. Keep heavy work in the backend, load only what each page needs and test the page speed before and after.',
      ],
    ],
  },
  headless: {
    handover:
      'Test a complete customer journey and one failure scenario. Document who owns frontend deployments, Wix dashboard edits and integration support.',
    enquiry:
      'Describe the frontend requirement, the Wix business tools you need and who will maintain the build.',
    faqs: [
      [
        'Can I keep Wix as the backend for a custom website?',
        'Yes, where the required Wix business features are available to your integration. Confirm each critical flow, such as availability or checkout, before committing to a build.',
      ],
      [
        'Who hosts and updates a Wix Headless frontend?',
        'It depends on the hosting model. Agree who owns deployments, monitoring and updates, and specify which content the business can edit through Wix.',
      ],
    ],
  },
  'website-design': {
    handover:
      'Review the homepage and one service page with real content, then test the same enquiry route from both pages on a phone.',
    enquiry:
      'Send your main services, the audience you want to reach and one action you want visitors to take.',
    project: 'Johns Creek Botanicals',
    faqs: [
      [
        'What should I prepare before design starts?',
        'Bring your service list, brand assets, essential copy or images, and a priority action. We can use one real page to agree the direction before expanding the design.',
      ],
      [
        'What affects the cost of a Wix website?',
        'The page count, content readiness, editor choice and business integrations affect scope. A focused brochure site and a site with bookings or a store require different setup and testing.',
      ],
    ],
  },
  'website-redesign': {
    handover:
      'Record the current URLs and enquiry flows before launch. Check the agreed redirects, navigation, forms and analytics after the new version goes live.',
    enquiry:
      'Send your existing URL, important pages and the problems you want the redesign to solve.',
    project: 'An author website readers can actually shop',
    faqs: [
      [
        'Should I redesign my Wix site or start a new one?',
        'Redesign when the content, apps and domain still serve the business and the problem is mainly layout, message or mobile use. Start a new site, on Wix Studio or another platform, when the structure, editor or features no longer fit. Either way, keep the URLs that bring visitors or redirect them.',
      ],
      [
        'Can I redesign Wix and keep my existing domain?',
        'Usually, the design can change while the domain is retained. The launch plan should identify any changes to the domain connection, important URLs and redirects.',
      ],
      [
        'What happens to my current bookings and forms?',
        'Identify every booking and form route before editing. Test it from the new pages and confirm submissions or bookings reach the intended destination.',
      ],
    ],
  },
  'template-customisation': {
    handover:
      'Add a new page from the customised template together, so it keeps the same fonts, colours and spacing as the rest of the site.',
    enquiry:
      'Send the Wix or Wix Studio template you like, your page list and your logo and brand colours.',
    faqs: [
      [
        'Can I change my Wix template after building my site?',
        'Not on an existing site. Wix does not let you switch templates, so a new template means a new site and moving the content and domain across. I can do that and keep your URLs.',
      ],
      [
        'Can you customise a template I have already bought or started?',
        'Yes. I start from your current site, keep the content that works and rework the structure, styles and mobile layouts.',
      ],
      [
        'Do Wix Studio templates work differently?',
        'Yes. Wix Studio templates are built with responsive breakpoints and reusable design settings, so they suit sites that need precise layouts on every screen size.',
      ],
    ],
  },
  seo: {
    handover:
      'Compare the agreed priority pages before and after: titles, descriptions, headings, structured data and indexing status in Search Console. List what to watch over the next weeks.',
    enquiry:
      'Share your Wix site, the services or areas you want to be found for and access to Search Console if it is connected.',
    faqs: [
      [
        'What do Wix SEO services include?',
        'A review of how Google sees the site, then fixes: page structure and headings, unique SEO titles and descriptions, image alt text, clean URLs with redirects for any changes, structured data, connecting Google Search Console and submitting the sitemap, and content that answers the questions your customers search for.',
      ],
      [
        'Is Wix bad for SEO?',
        'No. Wix provides the settings search engines need, including editable titles, descriptions, URL slugs, redirects, structured data and an automatic sitemap. Results depend on structure, content and links, as on any platform.',
      ],
      [
        'Can you guarantee a first-page ranking?',
        'No one can honestly guarantee rankings. I can fix what is holding the site back, set it up properly and show you what changed and what to monitor.',
      ],
      [
        'Will changing URLs lose my rankings?',
        'Changing a URL without a redirect can. Every changed address should get a 301 redirect in the Wix URL Redirect Manager, and important pages should keep their URLs where possible.',
      ],
    ],
  },
  'multilingual-website': {
    handover:
      'Switch languages on every key page on a phone, place a test enquiry or order in each language and check the confirmation email arrives in that language.',
    enquiry:
      'Tell me which languages you need, who will review the translations and which pages matter most in each market.',
    faqs: [
      [
        'Is automatic translation good enough?',
        'It is a useful first draft. Service descriptions, calls to action and legal text should be reviewed by a fluent speaker before publishing, because errors cost trust.',
      ],
      [
        'Will each language appear in search results?',
        'Each language can have its own SEO title, description and URL slug, and Wix adds hreflang tags. Translated pages still need localised keywords to be found.',
      ],
      [
        'Can Wix apps be translated too?',
        'Many can, including Wix Events, Stores and Bookings content and automated emails, through the Translation Manager. Check each app you use during planning.',
      ],
    ],
  },
  'website-maintenance': {
    handover:
      'Agree the monthly checklist and how requests are sent. After the first month, review the report together and adjust what is checked.',
    enquiry:
      'Share your Wix site, the apps and forms it relies on, and roughly how often content changes.',
    faqs: [
      [
        'What does Wix website maintenance include?',
        'A regular round of checks and updates: test every form, booking and checkout path; update content, prices and images; review installed apps and remove unused ones; fix broken links and redirect removed pages; check SEO settings and indexing in Wix and Google Search Console; and note anything that needs a decision. You get a short report of what was checked and changed.',
      ],
      [
        'How often should a Wix website be maintained?',
        'Monthly suits most business websites. A site that takes bookings or orders benefits from a quick weekly check of those journeys, while a simple brochure site can be reviewed quarterly, as long as someone updates content whenever the business changes.',
      ],
      [
        'Can I maintain my Wix site myself?',
        'Yes, if someone on the team has time each month. Use a written checklist so nothing is skipped, and save a version in Site History before larger edits. Outside help is useful when the site depends on bookings, orders or forms that must not quietly break.',
      ],
      [
        'Does a Wix site need maintenance if Wix hosts it?',
        'Wix maintains the servers, security and software. Your content, forms, bookings, apps, links and search settings still need someone to check them.',
      ],
      [
        'What happens if something breaks between checks?',
        'Send it through the agreed contact route. Problems that stop enquiries, bookings or orders are dealt with first.',
      ],
    ],
  },
  'booking-website': {
    handover:
      'Test an ordinary appointment and a reschedule using real staff schedules. Check the customer email, staff calendar and cancellation policy together.',
    enquiry: 'Share your service list, appointment durations, staff schedules and payment rules.',
    project: 'The Skin Lab',
    faqs: [
      [
        'Can different staff offer different services and hours?',
        'Map which staff can deliver each service, where they work and when they are available. Verify a sample booking for each distinct staffing rule.',
      ],
      [
        'Should clients pay online or at the appointment?',
        'Start with your existing policy. Test the confirmation and cancellation experience for any online payment, deposit or pay-later option you plan to use.',
      ],
    ],
  },
  'event-website': {
    handover:
      'Run a trial registration and confirm the attendee receives the correct date, time, venue and ticket. Check what visitors see when capacity is reached.',
    enquiry: 'Send your event date, ticket or RSVP types, venue and registration capacity.',
    faqs: [
      [
        'Can a Wix event page handle both free RSVPs and paid tickets?',
        'Plan the registration model around the event and verify the options available in the chosen Wix setup. For paid tickets, test the purchase and confirmation path.',
      ],
      [
        'What happens when an event sells out?',
        'Decide what the page should show and whether to offer a separate waitlist or contact route. Test the capacity limit before publishing.',
      ],
    ],
  },
  'online-store': {
    handover:
      'Place a test order using a normal product and an edge case such as a variant, collection order or shipping exception. Check the order email and fulfilment record.',
    enquiry: 'Share a sample catalogue, selling destinations and the delivery or collection rules.',
    project: 'Kocozee',
    faqs: [
      [
        'Can you organise products with several sizes or colours?',
        'Yes. Start with representative products and map variant photos, stock and pricing. Confirm each choice updates the product page and basket correctly.',
      ],
      [
        'What needs testing before a store goes live?',
        'Verify supported payments, shipping rules, taxes where applicable, stock, order confirmations and how the team fulfils or refunds an order.',
      ],
    ],
  },
  'restaurant-website': {
    handover:
      'Place a pickup order and make a table reservation from a phone. Check what the guest receives, what staff see and how an order is marked ready.',
    enquiry:
      'Share your menus, opening hours, ordering and delivery rules, and how you take reservations today.',
    project: 'A catering website that sets the table first',
    faqs: [
      [
        'Do I need a paid Wix plan for online orders?',
        'Wix says a site must be upgraded to accept online orders, payments and online table reservations. A menu can be displayed without a plan.',
      ],
      [
        'Can I run different menus for lunch, dinner or catering?',
        'Yes. Wix Restaurants supports several menus and up to five separate online ordering pages, for example an everyday menu and a catering menu.',
      ],
      [
        'Can I use Wix ordering alongside delivery apps?',
        'Wix Restaurants can connect to delivery services such as DoorDash Drive in supported regions. Check availability for your location during planning.',
      ],
    ],
  },
  'blog-website': {
    handover:
      'Publish a real post together: category, featured image, SEO title and description, internal links and preview on a phone. Then check how it appears in the blog feed.',
    enquiry:
      'Share your main services, the questions customers ask most and who will write the posts.',
    faqs: [
      [
        'Can I move my WordPress blog to Wix?',
        'Wix provides an importer for WordPress blog posts. Check images, categories, links and URLs afterwards, and redirect old post addresses to the new ones.',
      ],
      [
        'Can several people write for the blog?',
        'Yes. The Wix Blog lets you add writers and editors with different permissions, so contributors can draft posts without changing the rest of the site.',
      ],
    ],
  },
  'cms-website': {
    handover:
      'Ask an editor to add a record, change its URL or title where appropriate, and preview the list and detail pages. Test how the template handles missing optional data.',
    enquiry:
      'Share a sample spreadsheet or a few examples of the records you want editors to manage.',
    faqs: [
      [
        'When should I use a Wix CMS collection?',
        'Use a collection when records such as locations or listings share fields and a common template. A small set of unrelated pages may be easier to maintain individually.',
      ],
      [
        'How do dynamic pages stay clear in search?',
        'Give each indexable record a useful title, description and clear internal link. Check that empty or incomplete records are handled deliberately before publishing.',
      ],
    ],
  },
  'membership-website': {
    handover:
      'Verify access as a visitor, a member and an administrator. Test sign-up and what a member sees when paid access ends, if payments are in scope.',
    enquiry: 'Send a list of member roles, gated resources and any payment or renewal rules.',
    faqs: [
      [
        'Can I keep some pages public and make others members-only?',
        'Define which resources each role can view, then apply and test the access rules with ordinary user accounts. Keep essential pre-sign-up information easy to find.',
      ],
      [
        'What should a paid membership launch include?',
        'Agree what each plan unlocks, how renewal is explained and what happens after cancellation. Test those changes against the member experience before launch.',
      ],
    ],
  },
};

export const wixServiceForPath = (path?: string) =>
  wixServices.find(({ slug }) => path === `${wixHub.slice(1)}${slug}`);

// What each editor or development path does well, and where it is limited.
// Based on Wix Help Center articles reviewed in December 2026; Harmony and Studio Two are changing fast.
export const wixCapabilities: Partial<
  Record<WixServiceSlug, { can: readonly string[]; limits: readonly string[] }>
> = {
  'classic-editor': {
    can: [
      'Drag elements anywhere on the page for quick visual edits',
      'The full Wix App Market, including Bookings, Stores and Events',
      'Velo for custom code, Wix Data and backend logic',
      'Simple for owners to update without training',
    ],
    limits: [
      'The mobile layout is edited separately, and there is no tablet-specific editing',
      'Free positioning can make layouts shift on in-between screen sizes',
      'A Classic Editor site cannot be opened in Wix Studio: switching means a rebuild',
      'The Aria AI agent is not available in this editor',
    ],
  },
  harmony: {
    can: [
      'Aria builds and edits pages from plain-language requests',
      'Layouts adapt to screen sizes automatically',
      'Drag-and-drop editing alongside the AI',
      'Runs on Wix’s standard hosting and business apps',
    ],
    limits: [
      'No custom code: Velo and the JavaScript SDK are not supported',
      'Some apps are not available yet, including CMS, Multilingual, Hotels and Restaurants Orders',
      'Wix Blocks apps are not supported',
      'Rolling out gradually and English only at the time of writing',
    ],
  },
  'wix-studio': {
    can: [
      'Desktop, tablet and mobile breakpoints, plus custom ones',
      'Advanced layout tools, reusable sections and custom CSS',
      'Velo code and the VS Code-based Wix IDE',
      'An agency workspace, team roles and client handover',
    ],
    limits: [
      'More to learn than the Classic Editor for an owner editing alone',
      'Existing Classic Editor sites must be rebuilt to move into Studio',
      'A closed platform: leaving Wix later means rebuilding elsewhere',
      'The Aria AI agent is not yet in the Studio Editor',
    ],
  },
  'studio-two': {
    can: [
      'Design and Code modes in one editor',
      'The Aria AI assistant for content and site structure',
      'A React code workspace for custom components',
      'Customisable responsive breakpoints',
    ],
    limits: [
      'Limited release: not every account has access yet',
      'Uses React code instead of Velo, so Velo code needs rewriting',
      'No site comments, unlike the Studio Editor',
      'App compatibility and migration paths need checking first',
    ],
  },
  'velo-development': {
    can: [
      'JavaScript on pages and a Node.js backend hosted by Wix',
      'Wix Data collections and connections to external databases',
      'External APIs, npm packages and HTTP functions',
      'Secrets Manager, logging and monitoring tools',
    ],
    limits: [
      'Works in the Wix Editor and Wix Studio, not in Wix Harmony',
      'Studio Two uses a React code workspace instead',
      'The visual layout still comes from the editor',
      'Custom code needs someone to maintain it',
    ],
  },
  headless: {
    can: [
      'Any frontend technology and any design',
      'Wix bookings, stores, members and CMS as the backend',
      'Your team keeps managing data in the Wix dashboard',
      'Fits into an existing website or app',
    ],
    limits: [
      'No visual Wix editor for the frontend pages',
      'You host, deploy and maintain the frontend',
      'Each customer journey has to be built in the frontend',
      'More cost and technical ownership than a standard Wix site',
    ],
  },
};

// Side-by-side comparison of the Wix editors on the hub.
export const wixEditorCompare = {
  columns: [
    ['classic-editor', 'Classic Editor'],
    ['harmony', 'Harmony'],
    ['wix-studio', 'Wix Studio'],
    ['studio-two', 'Studio Two'],
    ['headless', 'Headless'],
  ],
  rows: [
    [
      'Best for',
      'Owner-managed business sites',
      'Simpler sites you edit with AI help',
      'Agencies, designers and precise layouts',
      'Teams wanting AI plus React code',
      'Custom frontends on Wix business tools',
    ],
    [
      'Responsive design',
      'Desktop plus a separate mobile view, no tablet editing',
      'Automatic',
      'Desktop, tablet, mobile and custom breakpoints',
      'Customisable breakpoints',
      'Whatever the frontend developer builds',
    ],
    [
      'AI assistant',
      'No Aria agent',
      'Aria builds and edits pages',
      'Not yet; Wix says it is coming',
      'Aria built in',
      'Not applicable',
    ],
    [
      'Custom code',
      'Velo (JavaScript and backend)',
      'Not supported',
      'Velo, Wix IDE and custom CSS',
      'React code workspace',
      'Full control of the frontend code',
    ],
    [
      'Wix apps',
      'Full App Market',
      'Some apps not yet available',
      'Full App Market',
      'Check each app you need',
      'Business features through Wix APIs',
    ],
    [
      'Availability',
      'Available to all',
      'Gradual rollout, English only',
      'Available; switching workspace is free',
      'Limited release since November 2026',
      'Available; frontend hosted separately',
    ],
    [
      'Main limitation',
      'Moving to Studio means a rebuild',
      'No custom code, fewer apps',
      'More to learn for solo owners',
      'New: fewer resources, check compatibility',
      'You maintain the frontend',
    ],
  ],
} as const;
