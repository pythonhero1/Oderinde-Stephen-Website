// Compact source for the additional service pages. `buildService` expands each
// record into the same shape used by the original platform service pages.
import type { ServicePageData, ServiceProject } from './service-pages';
import { projectCard } from './case-studies';

type Pair = [string, string];
type Triple = [string, string, string];
// A scope item may end with a contextual guide link, rendered after its description.
type ScopeItem = Triple | [string, string, string, { lead: string; text: string; href: string }];
type ServiceGroup = 'websites' | 'systems' | 'platforms';

export type CompactService = {
  path: string;
  label: string;
  short: string;
  group: ServiceGroup;
  title: string;
  accent: string;
  intro: string;
  image?: string;
  imageAlt?: string;
  nodes: string[];
  benefits: string[];
  problem: string;
  pains: Pair[];
  scope: ScopeItem[];
  fitTitle: string;
  fitCopy: string[];
  fit: string[];
  faqs: Pair[];
  cta: string;
  projects: (keyof typeof serviceWork)[];
  /** Overrides the default portfolio heading and intro, e.g. for pages that show concept projects. */
  portfolio?: [title: string, intro: string];
  existing?: ServicePageData['existing'];
  platforms?: ServicePageData['platforms'];
  topics?: ServicePageData['topics'];
  help?: ServicePageData['help'];
};

const pick = (slug: string) => {
  const { title, client, description, url, image, caseStudy } = projectCard(slug);
  return { title, client, description, url, image, caseStudy };
};

export const workLibrary = {
  pipePatch: { ...pick('pipe-patch-pro-product-website'), tag: 'WordPress product website' },
  born: { ...pick('born-accelerators-bilingual-website'), tag: 'Bilingual WordPress website' },
  baumgaertner: {
    ...pick('einbruchschutz-baumgaertner-website-redesign'),
    tag: 'WordPress redesign',
  },
  bauhelden: {
    ...pick('bau-helden-construction-website-redesign'),
    tag: 'Responsive WordPress redesign',
  },
  agentur: {
    ...pick('agentur-ostwest-agency-website-redesign'),
    tag: 'Bilingual WordPress redesign',
  },
  samuel: { ...pick('samuel-edmond-stone-author-website'), tag: 'Author landing page' },
} satisfies Record<string, ServiceProject>;

// Concept builds shown only on the service pages they fit (not in the general workLibrary
// that location, results and testimonial pages list).
const platformWork = {
  elbowRoom: { ...pick('squarespace-pilates-website-example'), tag: 'Concept Squarespace website' },
  pearmain: { ...pick('squarespace-dental-website-example'), tag: 'Concept Squarespace website' },
  halfstorey: {
    ...pick('squarespace-architecture-website-example'),
    tag: 'Concept Squarespace website',
  },
  aforesaid: {
    ...pick('squarespace-law-firm-website-example'),
    tag: 'Concept Squarespace website',
  },
  meanwhile: {
    ...pick('squarespace-wedding-photography-website-example'),
    tag: 'Concept Squarespace website',
  },
  thud: {
    ...pick('squarespace-building-company-website-example'),
    tag: 'Concept Squarespace website',
  },
  wholehouse: { ...pick('dashboard-design-examples'), tag: 'Concept dashboard app' },
} satisfies Record<string, ServiceProject>;

const serviceWork = { ...workLibrary, ...platformWork };

export const compactServices: CompactService[] = [
  {
    path: 'website-redesign',
    label: 'Website redesign',
    short: 'Rebuild an outdated site without losing what already works.',
    group: 'websites',
    title: 'Website Redesign Services That Keep What Works',
    accent: 'and Fix What Does Not.',
    intro:
      "I'm a freelance website redesign specialist for small businesses. I rebuild outdated websites around clear messages, modern layouts and simple paths to contact you. Useful content, search-friendly pages and working features are checked first, so a fresh design does not cost you the progress you already made. Redesigns start from £400 for up to 5 pages, with a fixed price in writing before work starts.",
    nodes: ['Audit', 'Content', 'Design', 'Launch'],
    benefits: [
      'Content-safe process',
      'Modern responsive design',
      'Redirect planning',
      'Clear calls to action',
    ],
    problem: 'An Old Website Can Make a Good Business Look Behind.',
    pains: [
      [
        'The design no longer matches your business',
        'Your services have grown, but the website still describes an earlier version of the company.',
      ],
      [
        'Visitors struggle on their phones',
        'Small text, broken sections and hidden menus send mobile visitors away before they reach you.',
      ],
      [
        'You are afraid to change anything',
        'Old plugins and fragile layouts make every small edit feel like a risk.',
      ],
    ],
    scope: [
      [
        'Website audit',
        'Review pages, content, forms, speed and the search value of your current site.',
        'A clear list of priorities',
      ],
      [
        'Page structure',
        'Reorganise pages and menus so visitors find the right answer sooner.',
        'Simpler navigation',
      ],
      [
        'New visual design',
        'Create a consistent look for type, colour, spacing, images and buttons.',
        'A stronger first impression',
      ],
      [
        'Responsive rebuild',
        'Build each layout for desktop, tablet and phone instead of shrinking one version.',
        'A site that fits every screen',
      ],
      [
        'SEO protection',
        'Keep valuable addresses and plan redirects for any page that has to move.',
        'A safer transition',
      ],
      [
        'Launch support',
        'Test on a private copy first, then move the new site live in a controlled way.',
        'A calm launch day',
      ],
    ],
    fitTitle: 'A Redesign Makes Sense When the Problem Is Bigger Than Colour.',
    fitCopy: [
      'If one page is weak, a focused fix may be enough. If the message, structure and mobile layout all hold you back, a planned redesign usually costs less than years of patches.',
      'I start with the current site, not a blank page. That shows what should stay, what should change and what can be removed.',
    ],
    fit: [
      'Your site looks older than your business',
      'Mobile visitors have a poor experience',
      'Pages get visits but few enquiries',
      'Editing the site is slow or risky',
    ],
    faqs: [
      [
        'Will I lose my Google rankings?',
        'No one can promise fixed rankings. I lower the risk by keeping valuable pages, mapping redirects and checking titles, links and indexing before and after launch.',
      ],
      [
        'Can you keep my current content?',
        'Yes. I review what you have, keep what is useful and point out where the text needs to be clearer.',
      ],
      [
        'Will my site be offline during the work?',
        'The new version is normally built on a private staging copy, so your current site stays available until launch.',
      ],
      [
        'Can I change platform at the same time?',
        'Yes, if there is a good reason. We look at editing needs, cost and migration work before deciding.',
      ],
      [
        'What does a redesign cost?',
        'Website redesigns start from £400. The final quote depends on page count, content and features. The £400 covers up to 5 pages, and extra pages are from £50 each. Rewriting content, changing platform, adding features such as booking or a shop, and redirecting many old addresses add to the price. Every quote is fixed in writing before work starts.',
      ],
      [
        'What is the difference between a website refresh and a redesign?',
        'A refresh updates selected pages, images or styles while the structure stays the same. A redesign rethinks the message, page structure and layout across the whole site. If the platform itself is the problem, a rebuild on a new platform may be the better choice. I recommend the smallest change that solves the actual problem.',
      ],
      [
        'Should I hire a freelance redesign specialist or an agency?',
        'With a freelancer you work directly with the person redesigning your website, with one point of contact and usually lower overheads. An agency gives you a larger team, which can suit projects that need many specialists at once. Either way, ask to see redesigns they have done, who does the work and how your rankings and content are protected.',
      ],
      [
        'Can I see website redesign examples?',
        'Yes. The case studies on this page include an 11-page security company website redesigned on a staging copy and moved live, a three-page construction website and a bilingual agency portfolio.',
      ],
    ],
    existing: {
      eyebrow: 'REFRESH, REDESIGN OR REBUILD',
      title: 'Not every old website',
      accent: 'needs a full redesign.',
      intro:
        'The right change depends on what is actually holding the site back. I start with the current website and recommend the smallest change that solves the problem.',
      items: [
        [
          'Refresh',
          'One or two weak pages, outdated images or a confusing form. Fixing those pages or a shared template is often enough, without touching the rest.',
          '/can-i-improve-my-website-without-rebuilding-it/',
          'When a repair is enough',
        ],
        [
          'Redesign',
          'The message, page structure and mobile layout all hold you back. The site is redesigned on the same platform, keeping valuable pages and addresses.',
          '/case-studies/einbruchschutz-baumgaertner-website-redesign/',
          'See an 11-page redesign',
        ],
        [
          'Rebuild',
          'The platform itself is the problem: slow, insecure, expensive or hard to edit. The site is rebuilt on a better platform with content moved and redirects mapped.',
          '/website-migration/',
          'Website migration',
        ],
      ],
    },
    platforms: {
      eyebrow: 'REDESIGN BY PLATFORM',
      title: 'Redesign on',
      accent: 'the platform you already use.',
      intro:
        'Most redesigns stay on the same platform, which keeps costs down and your content in place. Each platform has its own strengths and limits, so the plan starts there.',
      items: [
        [
          'WordPress',
          'A new design on your existing WordPress site, often cleaning up heavy page builders and old plugins along the way.',
          '/platforms/wordpress/website-redesign/',
          'WordPress website redesign',
        ],
        [
          'Wix',
          'A clearer layout and modern sections on Wix, with bookings, forms and SEO settings kept working.',
          '/platforms/wix/website-redesign/',
          'Wix website redesign',
        ],
        [
          'Squarespace',
          'A refreshed Squarespace site with clearer pages and layouts that work properly on phones.',
          '/platforms/squarespace/website-redesign/',
          'Squarespace website redesign',
        ],
        [
          'Shopify',
          'A store redesign that improves navigation, product pages and trust at checkout without losing orders or search traffic.',
          '/platforms/shopify/store-redesign/',
          'Shopify store redesign',
        ],
        [
          'Framer',
          'A clearer Framer site on the same platform, rebuilt with reusable components your team can edit.',
          '/platforms/framer/website-redesign/',
          'Framer website redesign',
        ],
        [
          'Changing platform',
          'If the platform itself is the problem, the redesign includes a planned move with every old address redirected.',
          '/website-migration/',
          'Website migration',
        ],
      ],
    },
    topics: [
      {
        eyebrow: 'SMALL BUSINESS REDESIGN',
        art: 'obj-redesign',
        title: 'Website redesign services',
        accent: 'for small businesses.',
        paragraphs: [
          'A small business website redesign rebuilds the pages people actually use, such as home, services, about and contact, around a clear message, a layout that works on phones and an obvious way to get in touch. Many small business sites need a handful of pages redesigned well, not a large rebuild.',
          'Redesigns start from £400 for up to 5 pages, with extra pages from £50 each and copywriting from £35 per page. Your current site stays online while the new version is built on a private staging copy, and pages, forms and search settings are checked before and after launch. A redesign includes:',
        ],
        points: [
          'A review of what already works',
          'A new design for desktop, tablet and phone',
          'Clearer service pages and calls to action',
          'Redirects for any page that moves',
          'Forms and tracking tested before launch',
          'A fixed price in writing',
        ],
        link: ['What a website redesign costs', '/how-much-does-a-website-redesign-cost/'],
      },
      {
        eyebrow: 'CONSULTANT OR SPECIALIST',
        art: 'obj-plan',
        questions: [
          [
            'What should I prepare before a redesign?',
            'A list of the pages you want to keep, access to your website and any content that has changed. The review covers the rest.',
          ],
        ],
        title: 'Hiring a website redesign',
        accent: 'consultant or specialist.',
        paragraphs: [
          'A website redesign consultant tells you what to change; a redesign specialist also does the work. As a freelance website redesign specialist I do both: I review your current site, explain what to keep, fix or remove, then design and build the new version myself.',
          'Working with one person means the decisions made in the review are the ones that get built, and you have one point of contact from the first call to launch. Before hiring anyone for a redesign, ask:',
        ],
        points: [
          'Will you review my current site before quoting?',
          'How will my search rankings be protected?',
          'Where is the new site built before launch?',
          'Who writes the new content?',
          'Which pages does the price include?',
          'What happens after launch?',
        ],
        link: [
          'How to choose a website developer',
          '/how-to-choose-a-website-developer-for-your-small-business/',
        ],
      },
      {
        eyebrow: 'CASE STUDIES',
        art: 'obj-website',
        questions: [
          [
            'Will a redesign change my website address?',
            'No. Your domain stays the same. Only page addresses that change get 301 redirects, so visitors and search engines land on the new pages.',
          ],
        ],
        title: 'Website redesign',
        accent: 'case studies.',
        paragraphs: [
          'These are real redesigns. Each case study shows the starting point, the decisions made and what was delivered.',
          'Einbruchschutz Baumgaertner: an 11-page German security company website redesigned on a staging copy, given on-page SEO and Google reviews, and moved live while keeping its red brand.',
          'Bau-Helden: a three-page WordPress redesign for a German renovation company, planned in a pre-design first, which led to the client’s next project.',
          'Agentur Ostwest: a voice-over agency’s outdated site redesigned as a one-page German and English WordPress portfolio with nine portfolio areas the owner edits himself.',
        ],
        link: ['Read the redesign case studies', '/case-studies/'],
      },
    ],
    cta: 'Ready to Give Your Website a Proper Upgrade?',
    projects: ['baumgaertner', 'bauhelden', 'agentur', 'born'],
  },
  {
    path: 'ecommerce-development',
    label: 'E-commerce development',
    short: 'Online stores that are easy to browse, trust and buy from.',
    group: 'websites',
    title: 'Online Stores Built to Help People',
    accent: 'Find, Trust and Buy.',
    intro:
      "I'm a freelance e-commerce developer, giving small businesses the store build an e-commerce development company would, without agency overheads. I plan and build Shopify and WooCommerce stores around how customers shop. That covers product pages, categories, checkout, payments, delivery settings and the everyday tools you need to run the store.",
    image: 'woocommerce-ecommerce-platform-icon.png',
    imageAlt: 'E-commerce platform icon',
    nodes: ['Products', 'Cart', 'Payment', 'Delivery'],
    benefits: [
      'Shopify or WooCommerce',
      'Mobile-first shopping',
      'Payment and delivery setup',
      'Clear product pages',
    ],
    problem: 'A Store Needs More Than Products on a Page.',
    pains: [
      [
        'Shoppers cannot find the right product',
        'Weak categories, search and filters turn interested visitors into lost visitors.',
      ],
      [
        'Product pages leave questions open',
        'Size, delivery, returns and proof must be easy to see before someone will pay.',
      ],
      [
        'Running the store takes too long',
        'Poor setup creates extra work for stock, orders, tax and customer messages.',
      ],
    ],
    scope: [
      [
        'Platform choice',
        'Compare Shopify and WooCommerce against your products, team and running costs.',
        'A platform that fits',
      ],
      [
        'Store structure',
        'Plan categories, filters, menus and search around real buying decisions.',
        'Faster product discovery',
      ],
      [
        'Product pages',
        'Design clear layouts for images, options, benefits, delivery and reviews.',
        'Fewer buying doubts',
      ],
      [
        'Cart and checkout',
        'Set up payment methods, delivery rules, tax options and customer emails.',
        'A smoother purchase',
      ],
      [
        'Connected tools',
        'Link email, reviews, stock or accounting tools where they save real work.',
        'A joined-up operation',
      ],
      [
        'Testing and handover',
        'Place test orders, check every device and show you how to manage the store.',
        'Confidence at launch',
      ],
    ],
    fitTitle: 'Choose the Store Platform by How You Work.',
    fitCopy: [
      'Shopify handles hosting and checkout for you and suits teams that want a managed system. WooCommerce gives more control and works well beside rich WordPress content.',
      'I will explain the trade-offs in plain terms, including monthly costs and who looks after updates.',
    ],
    fit: [
      'You are launching your first store',
      'Your current store is hard to use',
      'You need better product pages',
      'You want to connect sales tools',
    ],
    faqs: [
      [
        'Should I use Shopify or WooCommerce?',
        'It depends on your products, budget, content and how much control you want. I compare both before you commit.',
      ],
      [
        'Can you move my existing store?',
        'Yes. Products, customers, orders and page addresses are reviewed first because each platform handles them differently.',
      ],
      [
        'Can you add my products?',
        'Yes. The amount of product entry is agreed in the quote so the scope stays clear.',
      ],
      [
        'Which payment methods can I offer?',
        'That depends on your country and platform. Cards, PayPal and popular wallets are common choices.',
      ],
      [
        'What does a store cost?',
        'E-commerce projects start from £250. Catalogue size, design and integrations shape the final quote. The £250 covers a store with up to 10 products and 3 pages; extra pages are from £50 each and extra products from £3 each. Moving an existing store, connecting other tools or custom features add to the price. Every quote is fixed in writing before work starts.',
      ],
      [
        'Do you build custom e-commerce sites or use Shopify and WooCommerce?',
        'Most small business stores are best built on Shopify or WooCommerce, customised to your products, brand and checkout. That keeps running costs low and means you are not tied to one developer. A fully custom store only makes sense when your selling process cannot fit a standard platform, and I will tell you plainly if that is the case.',
      ],
      [
        'Should I hire a freelance e-commerce developer or an agency?',
        'With a freelancer you work directly with the person building your store, with one point of contact and usually lower overheads. An agency gives you a larger team, which can suit very large catalogues or projects that need many specialists at once. Either way, ask to see stores they have built, who does the work and who owns the store accounts.',
      ],
      [
        'Can you work on my existing Shopify store?',
        'Yes. I can improve the theme, product pages, collections, navigation and checkout settings of a store you already run, without rebuilding it. I review the store first and recommend the changes that will make the biggest difference.',
      ],
    ],
    existing: {
      eyebrow: 'SHOPIFY, WOOCOMMERCE OR SOMETHING ELSE',
      title: 'Pick the platform that',
      accent: 'fits how you sell.',
      intro:
        'Each platform suits a different kind of store. I compare them against your products, team and running costs before you commit.',
      items: [
        [
          'Shopify',
          'A hosted platform with hosting, security and checkout included in a monthly plan. It suits teams that want a managed store they can run without technical help.',
          '/platforms/shopify/',
          'Shopify development',
        ],
        [
          'WooCommerce',
          'A free plugin for WordPress with no monthly platform fee and full control. It suits stores that sit beside rich content or an existing WordPress website.',
          '/platforms/wordpress/woocommerce/',
          'WooCommerce development',
        ],
        [
          'Wix online store',
          'A simple shop added to a Wix website. It suits a small catalogue sold alongside a service business that already runs on Wix.',
          '/platforms/wix/online-store/',
          'Wix online store',
        ],
        [
          'Squarespace online store',
          'A small, well-presented catalogue beside your Squarespace content, with a simple checkout and orders you manage yourself.',
          '/platforms/squarespace/online-store/',
          'Squarespace online store',
        ],
        [
          'Shopify store setup',
          'A new Shopify store configured properly from the start: theme, products, payments, shipping, tax and order emails.',
          '/platforms/shopify/store-setup/',
          'Shopify store setup',
        ],
        [
          'Moving platforms',
          'Already selling on WooCommerce or Shopify and want to switch? Products, customers and orders are moved, with redirects to keep search traffic.',
          '/woocommerce-shopify-migration/',
          'Store migration',
        ],
      ],
    },
    topics: [
      {
        eyebrow: 'COMPANY OR FREELANCER',
        art: 'page-agency',
        questions: [
          [
            'Do you support the store after launch?',
            'Yes. Fixes, updates and new products can be handled as one-off jobs or on a monthly care plan from £60.',
          ],
        ],
        title: 'E-commerce development company',
        accent: 'or freelance developer?',
        paragraphs: [
          'An e-commerce development company gives you a team: a project manager, designers and developers. A freelance e-commerce developer gives you one person who plans, designs and builds the store, and who you talk to directly. For a small business store, a freelancer can deliver the same build without agency overheads.',
          'I work as a freelance e-commerce developer on Shopify and WooCommerce. Stores start from £250 for up to 10 products and 3 pages, the price is fixed in writing, and the store, domain and payment accounts are set up in your name. Agencies also hire me for white-label store builds.',
          'If you need several developers working at once, a large catalogue integration or round-the-clock support, an agency may suit you better, and I will say so.',
        ],
        link: ['White-label development for agencies', '/white-label-website-development/'],
      },
      {
        eyebrow: 'HIRE AN E-COMMERCE DEVELOPER',
        art: 'page-store',
        questions: [
          [
            'What do I need to give an e-commerce developer?',
            'Your product list with prices and photos, your delivery rules, access to the payment account to connect, and your logo and brand colours.',
          ],
          [
            'Can I add products myself after launch?',
            'Yes. Shopify and WooCommerce both let you add and edit products yourself, and training is part of the handover.',
          ],
        ],
        title: 'What you get when you hire',
        accent: 'an e-commerce developer.',
        paragraphs: [
          'Hiring an e-commerce developer should get you a store that is ready to take orders, not just a theme installed. A complete store build covers:',
        ],
        points: [
          'A platform and theme chosen for how you sell',
          'Products, categories and filters set up',
          'Payments, shipping and tax configured',
          'Order emails and legal pages in place',
          'Checkout tested on phones with test orders',
          'Training so you can run the store yourself',
        ],
        link: ['What an e-commerce website costs', '/how-much-does-an-ecommerce-website-cost/'],
      },
      {
        eyebrow: 'CUSTOM E-COMMERCE',
        art: 'obj-builder',
        questions: [
          [
            'Does custom e-commerce development cost more?',
            'Yes. A custom feature is designed, built and tested from scratch and needs looking after when the platform updates, which is why existing apps are checked first.',
          ],
          [
            'Can custom features be added to an existing store?',
            'Usually, yes. I review the store, then build the feature on a staging copy so the live shop keeps trading.',
          ],
        ],
        title: 'Custom e-commerce development:',
        accent: 'when a theme is not enough.',
        paragraphs: [
          'Most small stores do not need custom code. A good Shopify or WooCommerce theme, set up properly, covers products, variants, discounts and checkout. Custom e-commerce development is worth paying for when the way you sell does not fit a theme, for example:',
        ],
        points: [
          'Product builders or made-to-order options',
          'Trade or wholesale prices for approved customers',
          'Subscriptions or memberships',
          'Links to stock, accounting or CRM tools',
          'Custom checkout or shipping rules',
          'A design the theme cannot deliver',
        ],
        link: ['Custom WooCommerce development', '/platforms/wordpress/woocommerce/'],
      },
      {
        eyebrow: 'CHOOSING A PLATFORM',
        art: 'obj-platform',
        questions: [
          [
            'Is Shopify or WooCommerce better for a small business?',
            'Shopify is simpler to run because hosting and security are included. WooCommerce gives more control with no platform fee, but needs hosting and updates looked after.',
          ],
          [
            'Can I change platform later?',
            'Yes. Products, customers and orders can be moved between Shopify and WooCommerce, with redirects to keep your search traffic.',
          ],
        ],
        title: 'The best online store platform',
        accent: 'for a small business.',
        paragraphs: [
          'There is no single best platform. Shopify suits small businesses that want to start selling quickly, with hosting, security and checkout handled for a monthly fee. WooCommerce suits stores that sit beside a content-rich WordPress site and want full control with no platform fee. Wix and Squarespace suit a small catalogue added to a site that already runs on them.',
          'Choose by how you sell: how many products you have, how often they change, whether you need subscriptions or trade pricing, and who will run the store day to day. I compare the options against those answers before you commit, and check whether the platform or an existing app already covers a feature before anything custom is built.',
        ],
        link: ['Shopify development', '/platforms/shopify/'],
      },
    ],
    cta: 'Planning a New Store or Improving an Existing One?',
    projects: ['pipePatch', 'born', 'baumgaertner'],
  },
  {
    path: 'landing-page-design',
    label: 'Landing pages',
    short: 'One focused page for one campaign, offer or launch.',
    group: 'websites',
    title: 'Landing Pages Focused on',
    accent: 'One Clear Action.',
    intro:
      "I'm a freelance landing page designer and developer for small businesses. I design landing pages for campaigns, product launches and single services. Every section supports one goal, so visitors understand the offer, see the proof and know exactly what to do next.",
    nodes: ['Visitor', 'Offer', 'Proof', 'Action'],
    benefits: [
      'One focused goal',
      'Fast mobile pages',
      'Clear offer structure',
      'Form and tracking setup',
    ],
    problem: 'Sending Paid Visitors to a Busy Homepage Wastes Attention.',
    pains: [
      [
        'The message does not match the advert',
        'Visitors leave when the page talks about something different from the link they clicked.',
      ],
      [
        'There are too many choices',
        'Long menus and competing buttons pull people away from the action that matters.',
      ],
      [
        'Results are hard to measure',
        'Without clear form and button tracking, you cannot tell which campaign works.',
      ],
    ],
    scope: [
      [
        'Offer planning',
        'Define the audience, promise, questions and action before any design begins.',
        'A sharper message',
      ],
      [
        'Page layout',
        'Order the headline, benefits, proof, answers and form in a logical flow.',
        'An easy story to follow',
      ],
      [
        'Custom design',
        'Match the page to your brand or campaign with strong visual focus.',
        'A memorable page',
      ],
      [
        'Forms and booking',
        'Connect enquiry forms, calendars or sign-ups to the tools you use.',
        'Leads in the right place',
      ],
      [
        'Event tracking',
        'Set up agreed actions such as form sends and button clicks in your analytics.',
        'Results you can read',
      ],
      [
        'Version updates',
        'Create extra versions for new audiences, offers or seasons.',
        'Room to test ideas',
      ],
    ],
    fitTitle: 'Use a Landing Page When You Need One Result.',
    fitCopy: [
      'A landing page is ideal for a campaign, event, download or single service. It does not replace a full website when people need to compare many services.',
      'The page can live inside your current website or stand alone on its own address.',
    ],
    fit: [
      'You are running paid adverts',
      'You are launching a product or book',
      'You need event or waiting-list sign-ups',
      'You want to test an offer quickly',
    ],
    faqs: [
      [
        'Can you add the page to my current website?',
        'Usually, yes. I check your platform first so the page stays easy to edit.',
      ],
      [
        'Do you write the text?',
        'I can structure and improve the text. You provide the facts, offer details and final approval.',
      ],
      [
        'Can it connect to my email tool?',
        'Yes, where your email tool offers a suitable form or integration.',
      ],
      [
        'Do you guarantee a conversion rate?',
        'No. Results depend on the offer, audience and traffic. I build a clear page that can be measured and improved.',
      ],
      [
        'Can I reuse the design?',
        'Yes. Sections can be built so you can copy and adapt them for later campaigns.',
      ],
      [
        'How much does a landing page cost?',
        'Landing pages start from £250 for one focused page with a form or call to action. If you would like me to write the text, copywriting is from £35 per page. Extra versions for other audiences, offers or languages are quoted separately, and every quote is fixed in writing before work starts.',
      ],
      [
        'Can a landing page rank on Google?',
        'Yes, if it is built to. A landing page that answers one search topic, has a clear title, useful content and loads fast can rank like any other page. Short-lived pages made only for adverts usually should not try, and are often kept out of search so they do not compete with your main service pages.',
      ],
      [
        'What is the difference between a landing page and a homepage?',
        'A homepage introduces your whole business and sends people to many places. A landing page has one goal, such as an enquiry, booking or sign-up, and removes anything that distracts from it. Most businesses need both: a homepage for people who search for you, and landing pages for campaigns and single offers.',
      ],
      [
        'Can you improve a landing page I already have?',
        'Yes. I review the message, layout, proof, form and speed of your current page, check what your analytics show, and recommend the changes most likely to help. I cannot promise a conversion rate, but each change can be measured so you can see what works.',
      ],
    ],
    existing: {
      eyebrow: 'CAMPAIGN, LEAD CAPTURE OR LAUNCH',
      title: 'One page,',
      accent: 'built around one result.',
      intro:
        'The right landing page depends on what you need it to do. I start with the goal and plan the page, the form and the tracking around it.',
      items: [
        [
          'Paid campaigns',
          'A page that matches your advert word for word, with one offer and one action, so paid clicks are not lost on a busy homepage.',
          '/landing-page-or-full-website/',
          'Landing page or full website',
        ],
        [
          'Lead capture',
          'A focused enquiry, quote or download page with a short form, connected to your email tool or CRM so every lead arrives in the right place.',
          '/lead-generation-systems/',
          'Lead generation systems',
        ],
        [
          'Improve an existing page',
          'A page that gets visits but few enquiries. The message, proof, form and speed are reviewed and improved one measured change at a time.',
          '/wordpress-conversion-rate-optimisation/',
          'Conversion checklist',
        ],
      ],
    },
    topics: [
      {
        eyebrow: 'LANDING PAGE SEO',
        art: 'obj-search',
        questions: [
          [
            'Should every landing page be indexed?',
            'No. Index pages that answer a search topic, and keep ad-only copies and duplicate test versions out of search.',
          ],
          [
            'Can a landing page and a service page target the same keyword?',
            'They should not. Two pages on one topic compete with each other, so give each page its own search topic.',
          ],
        ],
        title: 'Landing pages that can',
        accent: 'rank on Google.',
        paragraphs: [
          'A landing page can rank when it answers one search topic well: a title and heading that match what people search for, useful content, fast loading on phones and links from the rest of your site. A page built only for an ad, with a form and little text, usually should not try to rank, and campaign copies can be kept out of search so they do not compete with your main pages.',
          'When you brief a landing page, decide first whether it should be found in search or only reached from ads and email. That choice shapes the content, length and settings of the page.',
        ],
        link: ['Read the landing page SEO guide', '/landing-page-seo/'],
      },
      {
        eyebrow: 'OPTIMISATION AND CRO',
        art: 'obj-convert',
        questions: [
          [
            'What is a good landing page conversion rate?',
            'It depends on the offer, the traffic source and the price, so compare a page with its own past results rather than an industry average.',
          ],
          [
            'How many changes should be tested at once?',
            'One main change at a time, so you know which change made the difference.',
          ],
        ],
        title: 'Landing page optimisation',
        accent: 'and conversion rate (CRO) services.',
        paragraphs: [
          'If your landing page gets visits but few enquiries or sales, optimisation finds out why and fixes it one measured change at a time. I review the message, proof, form, page speed and tracking, then make the changes most likely to help:',
        ],
        points: [
          'A headline that matches the ad or search',
          'The offer and next step clear at the top',
          'Proof placed near the call to action',
          'Shorter forms with only the fields you need',
          'Fast loading on phones',
          'Tracking set up so results can be measured',
        ],
        link: ['Conversion optimisation checklist', '/wordpress-conversion-rate-optimisation/'],
      },
      {
        eyebrow: 'COPYWRITING',
        art: 'obj-proposal',
        questions: [
          [
            'Can I write my own landing page copy?',
            'Yes, and I will shape it to fit the layout. Professional copy helps most when the offer is new or the page gets visits but few enquiries.',
          ],
          [
            'How long should landing page copy be?',
            'As long as the decision needs: short for a free download or a simple booking, longer for a higher price or an offer that needs explaining.',
          ],
        ],
        title: 'Landing page',
        accent: 'copywriting.',
        paragraphs: [
          'A landing page succeeds or fails on its words. If you do not have the copy, I can write it: a headline that matches what the visitor clicked, a short explanation of the offer, the proof that makes it believable and a single clear call to action.',
          'Landing page copywriting is from £35 per page and is written alongside the design, so the words and layout work together. You approve the text before the page goes live.',
        ],
        link: ['Prepare your content before design', '/prepare-website-content-before-design/'],
      },
      {
        eyebrow: 'LANDING PAGE VS HOMEPAGE',
        art: 'obj-landing',
        questions: [
          [
            'Can my homepage be my landing page?',
            'For a single campaign it can work, but a homepage speaks to everyone. A separate page matched to the ad usually gives visitors a clearer next step.',
          ],
          [
            'Does a landing page need a menu?',
            'Usually not. Removing the main menu keeps attention on the form or button; keep the logo and legal links.',
          ],
        ],
        title: 'Landing page',
        accent: 'vs homepage.',
        paragraphs: [
          'A homepage introduces your whole business to every kind of visitor, with links to your services, about page, contact details and more. A landing page is built for one visitor, one offer and one action, usually without the main menu, so nothing distracts from the form or button.',
          'Use your homepage for people who want to explore. Use a landing page when you send people from an ad, an email or a campaign and want them to take one step. Many businesses need both.',
        ],
        link: ['Landing page or full website?', '/landing-page-or-full-website/'],
      },
    ],
    cta: 'Have a Campaign or Launch Coming Up?',
    projects: ['samuel', 'born', 'pipePatch'],
  },
  {
    path: 'website-maintenance',
    label: 'Website maintenance',
    short: 'Updates, backups, fixes and small improvements after launch.',
    group: 'websites',
    title: 'Website Care That Keeps Your Site',
    accent: 'Safe, Current and Working.',
    intro:
      'I’m a freelance website maintenance specialist for small businesses. A website needs attention after launch. I help with updates, backups, checks, repairs and small improvements, so your site stays healthy and you know who to ask when something breaks.',
    nodes: ['Update', 'Backup', 'Check', 'Improve'],
    benefits: ['Planned updates', 'Backup checks', 'Form and link testing', 'Small improvements'],
    problem: 'Small Website Problems Grow When Nobody Is Watching.',
    pains: [
      [
        'Updates keep piling up',
        'Old plugins and themes can cause security gaps, errors and difficult upgrades later.',
      ],
      [
        'Forms stop without warning',
        'A broken form can cost you enquiries for weeks before anyone notices.',
      ],
      [
        'Simple edits take too long',
        'You need a small change, but there is no one who knows how the site was built.',
      ],
    ],
    scope: [
      [
        'Software updates',
        'Update the platform, theme and plugins in a careful order.',
        'A current website',
      ],
      ['Backups', 'Confirm backups exist and can be used if something goes wrong.', 'A way back'],
      [
        'Health checks',
        'Test key pages, forms, links and checkout steps.',
        'Problems found sooner',
      ],
      [
        'Security basics',
        'Review user accounts, old plugins and simple protection settings.',
        'Lower risk',
      ],
      [
        'Content edits',
        'Add or change text, images, pages and products as agreed.',
        'A site that stays fresh',
      ],
      [
        'Monthly notes',
        'Share what was changed, what was checked and what needs a decision.',
        'Clear records',
      ],
    ],
    fitTitle: 'Care Is Useful When Your Website Matters Every Week.',
    fitCopy: [
      'If your site brings in enquiries, bookings or orders, regular checks are safer than waiting for a problem.',
      'The level of care should match your site. A small brochure site needs less than an active store.',
    ],
    fit: [
      'You use WordPress or WooCommerce',
      'You depend on forms or orders',
      'You have no technical person',
      'You need regular content edits',
    ],
    faqs: [
      [
        'Can you look after a site you did not build?',
        'Usually, yes. I start with a review so we both understand its condition.',
      ],
      [
        'Do you offer one-time fixes?',
        'Yes. You can ask for a single repair or a regular arrangement.',
      ],
      [
        'Is hosting included?',
        'Hosting is normally a separate account that you own. I can help you choose and set it up.',
      ],
      [
        'How fast do you respond?',
        'Response times are agreed in writing for each care arrangement.',
      ],
      [
        'Can you help after a hack?',
        'I can review the site and recommend the next step. Some cases need your host or a security specialist.',
      ],
      [
        'How much does website maintenance cost?',
        'Website maintenance starts from £60 a month for a small business site. The price depends on the platform, the number of plugins and integrations, whether you run a shop or bookings, how much content time is included and how quickly requests need handling. One-off fixes are quoted before work starts, and every plan is agreed in writing.',
      ],
      [
        'Do I need website maintenance or a redesign?',
        'Maintenance keeps a site that still works for your business safe and current. A redesign makes sense when the site no longer explains what you do, looks dated, fails on phones or is too fragile to update. If you are unsure, a review shows which one you need.',
      ],
      [
        'What should a “website under maintenance” message say?',
        'Keep it short: say the site is being updated, when it will be back and how to reach you meanwhile, such as a phone number or email address. For planned work I keep downtime short, schedule it for quiet hours and, where the platform allows, use a maintenance page that tells search engines the pause is temporary.',
      ],
    ],
    platforms: {
      eyebrow: 'MAINTENANCE BY PLATFORM',
      title: 'Maintenance for',
      accent: 'the platform you use.',
      intro:
        'Each platform needs different care. Self-hosted WordPress needs updates and backups; Shopify, Wix, Squarespace, Framer and Webflow run the servers for you, so care focuses on content, apps, forms and checks.',
      items: [
        [
          'WordPress',
          'Core, theme and plugin updates tested in a careful order, backups you can restore, and security and uptime checks.',
          '/platforms/wordpress/maintenance/',
          'WordPress maintenance',
        ],
        [
          'WooCommerce',
          'Everything in WordPress care, plus the checkout, payments and order emails tested after each update.',
          '/platforms/wordpress/maintenance/',
          'WooCommerce store care',
        ],
        [
          'Shopify',
          'Shopify runs the servers, so care covers the theme, apps, products, speed and checkout checks.',
          '/platforms/shopify/maintenance/',
          'Shopify store maintenance',
        ],
        [
          'Wix',
          'Forms, bookings and checkout checked each month, content and app updates, and broken links fixed.',
          '/platforms/wix/website-maintenance/',
          'Wix website maintenance',
        ],
        [
          'Squarespace',
          'Content updates, form and link checks, mobile layout reviews and small improvements each month.',
          '/platforms/squarespace/maintenance/',
          'Squarespace maintenance',
        ],
        [
          'Framer',
          'CMS and page updates, form and link checks, component fixes and SEO settings reviewed.',
          '/platforms/framer/maintenance/',
          'Framer maintenance',
        ],
        [
          'Webflow',
          'CMS updates, form and interaction checks, and small design changes made without breaking the site’s styles.',
          '/platforms/webflow/',
          'Webflow services',
        ],
        [
          'Another platform',
          'Hand-coded or built on something else? I start with a review and tell you honestly whether I can look after it.',
          '/contact/',
          'Ask about your site',
        ],
      ],
    },
    topics: [
      {
        eyebrow: 'PACKAGES AND PRICING',
        art: 'obj-proposal',
        title: 'Website maintenance packages',
        accent: 'and pricing for small businesses.',
        paragraphs: [
          'Website maintenance starts from £60 a month for a small business website. That covers platform, theme and plugin updates done in a careful order, backups checked, uptime and security checks, key forms and pages tested, small fixes and a short monthly summary of what was done.',
          'The price follows the work your site needs, not a fixed tier. Before anything starts you get a written plan listing what is checked, how often, how fast requests are handled and what it costs each month. These are the things that move the price:',
        ],
        points: [
          'The platform: self-hosted WordPress needs more care than a hosted builder',
          'Plugins and integrations: each one is another update to test',
          'A shop or bookings: checkout and payments are tested every month',
          'Content time: how many edits are included',
          'Response time: how quickly urgent problems are handled',
          'One-off fixes: quoted separately before work starts',
        ],
        link: [
          'What website maintenance costs in 2027',
          '/how-much-does-website-maintenance-cost/',
        ],
      },
      {
        eyebrow: 'COMPANY, AGENCY OR FREELANCER',
        art: 'page-questions',
        questions: [
          [
            'Is a freelancer reliable for website maintenance?',
            'Yes, when response times, access and backups are agreed in writing. The accounts stay in your name, so you can change provider at any time.',
          ],
        ],
        questionsLeft: true,
        title: 'Choosing a website',
        accent: 'maintenance company or freelancer.',
        paragraphs: [
          'A website maintenance company or agency gives you a team and often longer support hours. A freelancer gives you one person who knows your site, answers directly and does the work themselves. For most small business websites the deciding question is who will notice a problem and fix it properly, not how big the provider is.',
          'I work as a freelance website maintenance specialist. You deal with me from the first review to every monthly report, response times are agreed in writing, and the hosting, domain and accounts stay in your name, so you are never locked in. Agencies can also hire me for white-label care of their client sites.',
          'If you need someone available around the clock, or a large site edited by many people every day, a bigger team may suit you better, and I will say so. Whoever you choose, ask them:',
        ],
        points: [
          'Who will actually do the work?',
          'What is checked each month, in writing?',
          'How fast are urgent problems handled?',
          'Who owns the hosting, domain and backups?',
          'Are updates tested before they go live?',
          'What does the monthly report include?',
        ],
        link: ['White-label maintenance for agencies', '/white-label-website-development/'],
      },
      {
        eyebrow: 'REPAIRS AND ONE-OFF FIXES',
        art: 'obj-maintenance',
        questions: [
          [
            'How quickly can a broken website be fixed?',
            'It depends on the cause. Once access is confirmed I find the cause first, then give you a fixed quote and a timeline before the repair starts.',
          ],
        ],
        title: 'Website repair',
        accent: 'and one-off fixes.',
        paragraphs: [
          'Not every problem needs a monthly plan. If your website is broken now, I can find the cause and fix it as a single job, whether I built the site or not.',
          'I start by confirming a working backup exists, then find the cause rather than patching the symptom, fix it and test the pages that depend on it. You get a fixed quote before the repair starts and a short note of what was wrong and what changed. Common repairs include:',
        ],
        points: [
          'Contact forms not sending or emails not arriving',
          'Error messages, white screens or failed updates',
          'Layouts broken on phones after an update',
          'Checkout or payment problems',
          'Broken links, images or redirects',
          'A site that has suddenly become slow',
        ],
        link: ['Fix a slow website', '/website-performance/'],
      },
      {
        eyebrow: 'DESIGN AND MAINTENANCE',
        art: 'page-browser',
        questions: [
          [
            'When should maintenance start after launch?',
            'Straight after launch. The first weeks are when forms, tracking and new content most often need small fixes.',
          ],
          [
            'Does a simple brochure site need a care plan?',
            'Not always. A small site that rarely changes can use occasional checks; a site that brings in enquiries every week benefits from monthly care.',
          ],
        ],
        title: 'Website design',
        accent: 'and maintenance together.',
        paragraphs: [
          'If you are planning a new website, it can be designed, built and then looked after by the same person. The care plan starts after launch, so whoever checks the updates already knows how every page, form and integration was built.',
          'If someone else built your site, I start with a review of its condition: platform and plugin versions, backups, forms, speed and security basics. You get a short list of what needs attention now, what can wait, and whether maintenance or a redesign makes more sense for your business.',
        ],
        link: ['Business website design and development', '/business-website-development/'],
      },
    ],
    cta: 'Want Someone to Keep an Eye on Your Website?',
    projects: ['agentur', 'baumgaertner', 'bauhelden'],
  },
  {
    path: 'website-performance',
    label: 'Website performance',
    short: 'Find what slows your site down and fix it in the right order.',
    group: 'websites',
    title: 'Faster Websites That Feel',
    accent: 'Smooth to Use.',
    intro:
      'Slow pages test people’s patience. I look for the real cause, such as large images, heavy scripts, weak hosting or complex layouts, then fix the issues that make the biggest difference first.',
    nodes: ['Measure', 'Find', 'Fix', 'Compare'],
    benefits: [
      'Before and after checks',
      'Image optimisation',
      'Script clean-up',
      'Core Web Vitals review',
    ],
    problem: 'Slow Pages Lose People Before They Read a Word.',
    pains: [
      [
        'Pages load slowly on phones',
        'Large files and heavy scripts feel worse on mobile connections.',
      ],
      [
        'The layout jumps while loading',
        'Moving buttons and text make a site feel broken and hard to trust.',
      ],
      [
        'Speed plugins made it worse',
        'Stacking tools without finding the cause can create new errors.',
      ],
    ],
    scope: [
      [
        'Speed review',
        'Measure key pages on phone and desktop and record the starting point.',
        'A fair baseline',
      ],
      [
        'Image work',
        'Resize, compress and load images at the right time.',
        'Lighter pages',
        {
          lead: 'The worked LCP example shows how to',
          text: 'diagnose a slow hero image after compression',
          href: '/why-hero-image-lcp-is-still-slow/',
        },
      ],
      [
        'Script clean-up',
        'Remove or delay tools that are not needed straight away.',
        'Less waiting',
      ],
      [
        'Hosting and cache',
        'Check server response, caching and delivery settings.',
        'Faster responses',
      ],
      [
        'Layout stability',
        'Reserve space for images, fonts and embeds so pages do not jump.',
        'A steadier experience',
      ],
      ['Result report', 'Compare the same pages again and explain what changed.', 'Clear evidence'],
    ],
    fitTitle: 'Start With the Cause, Not Another Plugin.',
    fitCopy: [
      'Some sites need image work. Others need better hosting or a simpler page design. Testing first stops you paying for the wrong fix.',
      'A perfect score is not the goal. A fast, stable visit for real customers is.',
    ],
    fit: [
      'Your site feels slow on mobile',
      'Google reports poor page experience',
      'Your page builder has become heavy',
      'You plan to spend more on adverts',
    ],
    faqs: [
      [
        'Can you promise a score of 100?',
        'No. Scores change between tests and some tools you need add weight. I focus on measured improvements.',
      ],
      [
        'Will speed improve my SEO?',
        'Page experience can help, but content and relevance still matter most.',
      ],
      [
        'Will anything break?',
        'Changes are made in small steps and tested. A backup is checked first.',
      ],
      ['Do I need new hosting?', 'Only if testing shows your hosting is a real limit.'],
      [
        'Do you work on Shopify and Wix?',
        'Yes, though those platforms control some parts that cannot be changed.',
      ],
    ],
    cta: 'Is Your Website Slower Than It Should Be?',
    projects: ['baumgaertner', 'bauhelden', 'pipePatch'],
  },
  {
    path: 'website-migration',
    label: 'Website migration',
    short: 'Move your site, content or host with a checked plan.',
    group: 'websites',
    title: 'Website Moves Planned Around',
    accent: 'Content, Links and Safety.',
    intro:
      'I help move websites between hosts, domains and platforms. Each move begins with a list of pages, files, forms and settings, then follows tested steps so nothing important is left behind.',
    nodes: ['List', 'Copy', 'Test', 'Switch'],
    benefits: ['Full content list', 'Private test copy', 'Redirect map', 'After-launch checks'],
    problem: 'Moving a Website Is Easy to Start and Easy to Get Wrong.',
    pains: [
      [
        'Pages or files go missing',
        'A site is more than its visible pages. Forms, media, emails and settings matter too.',
      ],
      [
        'Old links stop working',
        'Missing redirects confuse visitors and waste the links you have earned.',
      ],
      [
        'Email breaks with the domain',
        'A wrong domain setting can interrupt business email as well as the website.',
      ],
    ],
    scope: [
      [
        'Migration list',
        'Record pages, media, users, forms, integrations and domain settings.',
        'Nothing overlooked',
      ],
      [
        'Backup and test copy',
        'Create a safe copy and rebuild on a private address first.',
        'Room to check',
      ],
      [
        'Content move',
        'Transfer text, images, posts, products or downloads as agreed.',
        'Useful content kept',
      ],
      [
        'Redirect plan',
        'Match old addresses to the most relevant new pages.',
        'Fewer broken links',
      ],
      [
        'Domain switch',
        'Plan the domain change and protect the records used for email.',
        'A controlled switch',
      ],
      [
        'Final checks',
        'Test forms, pages, search settings and errors after launch.',
        'Issues caught early',
      ],
    ],
    fitTitle: 'A Good Migration Is Mostly Good Preparation.',
    fitCopy: [
      'A simple host move may be quick. A platform change often means rebuilding designs and features, because each system works in its own way.',
      'For Wix to WordPress or WooCommerce and Shopify moves, I have separate detailed service pages.',
    ],
    fit: [
      'Your host is slow or costly',
      'You are changing platform',
      'You are combining websites',
      'You are moving to a new domain',
    ],
    faqs: [
      [
        'Will my website go down?',
        'The aim is little or no downtime. Domain changes can still take time to reach every visitor.',
      ],
      [
        'Will my email be affected?',
        'Email records are reviewed before the switch so they can be kept.',
      ],
      [
        'Can everything be copied automatically?',
        'Not always. Some designs and features must be rebuilt on the new platform.',
      ],
      [
        'Who owns the new accounts?',
        'You should. I help set up accounts in your name where possible.',
      ],
      [
        'Can you cancel my old service?',
        'Keep it active until the new site has been checked. You then decide when to cancel.',
      ],
    ],
    cta: 'Need to Move a Website Without the Guesswork?',
    projects: ['baumgaertner', 'agentur', 'bauhelden'],
  },
  {
    path: 'lead-generation-systems',
    label: 'Lead-generation systems',
    short: 'Pages, forms and follow-up that bring in better enquiries.',
    group: 'systems',
    title: 'Websites That Turn Interest Into',
    accent: 'Useful Enquiries.',
    intro:
      'A lead system joins your pages, forms, email and customer records. I help you attract the right people, ask useful questions and make sure each enquiry reaches someone who can reply.',
    nodes: ['Page', 'Form', 'CRM', 'Reply'],
    benefits: ['Clear visitor paths', 'Smarter forms', 'CRM connection', 'Follow-up emails'],
    problem: 'More Traffic Does Not Help When the Next Step Is Weak.',
    pains: [
      [
        'Visitors look but do not contact you',
        'The offer, proof or next step is not clear enough to act on.',
      ],
      [
        'Too many enquiries are a poor fit',
        'Basic forms do not collect the details you need to judge a request.',
      ],
      [
        'Follow-up depends on memory',
        'Leads sit in an inbox and lose interest before someone replies.',
      ],
    ],
    scope: [
      ['Customer journey', 'Map how someone moves from a question to an enquiry.', 'A clear path'],
      [
        'Service pages',
        'Improve pages around one audience, problem and next step.',
        'Stronger interest',
      ],
      [
        'Enquiry forms',
        'Ask the right questions without making the form tiring.',
        'Better details',
      ],
      ['Lead routing', 'Send requests to the right person, list or CRM stage.', 'Faster replies'],
      [
        'Follow-up messages',
        'Set up helpful confirmation and reminder emails.',
        'Less manual work',
      ],
      ['Lead reporting', 'Track agreed actions and where enquiries come from.', 'Better decisions'],
    ],
    fitTitle: 'A Lead System Works Best With a Clear Offer.',
    fitCopy: [
      'Automation cannot fix an unclear service. We first define who you help, what you offer and what makes a good enquiry.',
      'Then the pages and tools are built around that answer.',
    ],
    fit: [
      'You sell services or projects',
      'You receive poor-fit enquiries',
      'Leads are followed up by hand',
      'You cannot see which pages help',
    ],
    faqs: [
      [
        'Can you use my current CRM?',
        'Often, yes. I check its form, plugin or API options before quoting.',
      ],
      [
        'Do you guarantee leads?',
        'No. Demand, offer and traffic all matter. I build a clearer system you can measure.',
      ],
      [
        'Can forms ask different questions?',
        'Yes. Questions can change based on earlier answers where the form tool allows it.',
      ],
      ['Can it send automatic replies?', 'Yes, with agreed wording and suitable consent.'],
      ['Can you improve my current site?', 'Yes. A full rebuild is not always needed.'],
    ],
    cta: 'Want Better Enquiries From Your Website?',
    projects: ['born', 'baumgaertner', 'bauhelden'],
  },
  {
    path: 'booking-systems',
    label: 'Booking systems',
    short: 'Let customers choose a time without back-and-forth messages.',
    group: 'systems',
    title: 'Online Booking That Saves Time for',
    accent: 'You and Your Customers.',
    intro:
      'I connect booking tools to your website so people can choose a service, see available times and receive clear reminders. The setup matches how your calendar, team and payments really work.',
    nodes: ['Service', 'Time', 'Payment', 'Reminder'],
    benefits: [
      'Live availability',
      'Calendar connection',
      'Automatic reminders',
      'Payment options',
    ],
    problem: 'Booking by Message Creates Work Nobody Needs.',
    pains: [
      [
        'Too many messages to agree a time',
        'Simple bookings become long conversations across email and chat.',
      ],
      ['Double bookings happen', 'Separate calendars do not show the same availability.'],
      ['People forget appointments', 'Without reminders, missed sessions waste time and income.'],
    ],
    scope: [
      [
        'Booking plan',
        'Define services, length, staff, breaks, locations and rules.',
        'A workable schedule',
      ],
      [
        'Booking page',
        'Create a clear page that explains each option before booking.',
        'Confident choices',
      ],
      ['Calendar sync', 'Connect supported calendars to reduce double booking.', 'Accurate times'],
      [
        'Payments and deposits',
        'Set up supported payment choices where you need them.',
        'Simpler payment',
      ],
      ['Messages', 'Prepare confirmations, reminders and change notices.', 'Fewer missed bookings'],
      [
        'Team handover',
        'Show your team how to change hours, services and bookings.',
        'Easy daily use',
      ],
    ],
    fitTitle: 'Use the Simplest Booking Tool That Covers Your Rules.',
    fitCopy: [
      'A single consultant may only need a calendar link. A team with rooms, staff and deposits needs a fuller system.',
      'I compare tools by features, fees and how easy they are to manage.',
    ],
    fit: [
      'You offer calls or appointments',
      'You run classes or events',
      'You have several staff calendars',
      'You need deposits or reminders',
    ],
    faqs: [
      [
        'Which booking tools do you use?',
        'The choice depends on your rules. Cal.com, Calendly and WordPress booking plugins are common options.',
      ],
      [
        'Can it connect to Google Calendar?',
        'Many booking tools support it. I confirm this before choosing one.',
      ],
      [
        'Can customers cancel online?',
        'Yes, if you want to allow it and the tool supports your policy.',
      ],
      [
        'Are there monthly fees?',
        'Some tools charge fees. I list likely running costs before you decide.',
      ],
      ['Can it match my website?', 'Usually. The design options depend on the booking tool.'],
    ],
    cta: 'Ready to Make Booking Simple?',
    projects: ['baumgaertner', 'agentur', 'bauhelden'],
  },
  {
    path: 'membership-platforms',
    label: 'Membership platforms',
    short: 'Private content, member accounts and recurring payments.',
    group: 'systems',
    title: 'Membership Websites That Make',
    accent: 'Access Feel Simple.',
    intro:
      'I plan and build member areas for communities, paid content and professional groups. Members get a clear way to join, sign in and find what they paid for, while you get practical tools to manage access.',
    nodes: ['Join', 'Pay', 'Access', 'Renew'],
    benefits: [
      'Member accounts',
      'Access levels',
      'Recurring payment options',
      'Clear member areas',
    ],
    problem: 'Members Leave When Access Is Confusing.',
    pains: [
      [
        'Joining takes too many steps',
        'Unclear plans and forms make people stop before they finish.',
      ],
      [
        'Content is hard to find',
        'A growing library needs structure, search and a useful starting point.',
      ],
      [
        'Access is managed by hand',
        'Manual lists lead to mistakes when people join, change plan or leave.',
      ],
    ],
    scope: [
      [
        'Membership plan',
        'Define levels, benefits, access rules and the member journey.',
        'A clear offer',
      ],
      [
        'Join and sign-in pages',
        'Design simple account, payment and password steps.',
        'Less friction',
      ],
      [
        'Protected content',
        'Set rules for pages, downloads, video and discussions.',
        'The right access',
      ],
      [
        'Payment setup',
        'Connect suitable one-time or recurring payment tools.',
        'Organised billing',
      ],
      [
        'Member dashboard',
        'Create a helpful home for content, account and support links.',
        'Easy return visits',
      ],
      ['Admin handover', 'Explain how to manage members, plans and content.', 'Daily control'],
    ],
    fitTitle: 'Start Small and Add Features Members Need.',
    fitCopy: [
      'A membership does not need every feature on day one. A clear offer and useful content matter more than a crowded dashboard.',
      'I help plan a first version with room to grow.',
    ],
    fit: [
      'You offer paid content',
      'You run a community',
      'You support a professional group',
      'You manage member access by hand',
    ],
    faqs: [
      [
        'Can I offer several plans?',
        'Yes. Plans can control different content or benefits, depending on the tool.',
      ],
      ['Can members pay every month?', 'Yes, with a payment provider available in your country.'],
      [
        'Can I protect videos?',
        'Access can be limited. No website method can fully stop screen recording or copying.',
      ],
      [
        'Can I import current members?',
        'Often, yes. The import depends on your existing data and passwords.',
      ],
      [
        'Which platform is best?',
        'WordPress works for many memberships, but hosted platforms can suit simple programmes.',
      ],
    ],
    cta: 'Planning a Membership or Private Community?',
    projects: ['born', 'agentur', 'samuel'],
  },
  {
    path: 'learning-platforms',
    label: 'Learning platforms',
    short: 'Online courses, lessons, progress and student accounts.',
    group: 'systems',
    title: 'Online Learning Platforms Made for',
    accent: 'Clear Progress.',
    intro:
      'I build course websites that help students start quickly, follow each lesson and see their progress. Your course structure, payments, resources and student support are planned together.',
    nodes: ['Enrol', 'Learn', 'Test', 'Finish'],
    benefits: [
      'Course structure',
      'Student accounts',
      'Progress tracking',
      'Quizzes and resources',
    ],
    problem: 'Good Teaching Can Be Lost in a Confusing Course Website.',
    pains: [
      [
        'Students do not know where to begin',
        'A long list of videos is not the same as a clear learning path.',
      ],
      [
        'Progress is hard to follow',
        'Students need to see what they finished and what comes next.',
      ],
      [
        'Course tasks take too much time',
        'Manual enrolment, payment checks and messages limit growth.',
      ],
    ],
    scope: [
      [
        'Course map',
        'Organise modules, lessons, resources and required steps.',
        'A clear learning path',
      ],
      [
        'Course pages',
        'Explain the outcome, audience, content, price and questions.',
        'Better sign-up decisions',
      ],
      [
        'Lesson experience',
        'Design easy pages for video, reading, files and activities.',
        'Focused learning',
      ],
      [
        'Quizzes and progress',
        'Add supported checks, completion rules and progress views.',
        'Visible progress',
      ],
      [
        'Enrolment and payment',
        'Connect accounts, course access and payment options.',
        'Less admin work',
      ],
      [
        'Teacher handover',
        'Show you how to update lessons and manage students.',
        'Easy course updates',
      ],
    ],
    fitTitle: 'Choose a Learning System Around Your Teaching Style.',
    fitCopy: [
      'Short self-paced courses, live classes and certified training need different tools.',
      'We list the must-have features first, so you do not pay for a system that is too large.',
    ],
    fit: [
      'You sell online courses',
      'You train staff or clients',
      'You run live and recorded lessons',
      'You need student progress',
    ],
    faqs: [
      [
        'Can I upload my own videos?',
        'Yes. A dedicated video host is often better than storing large videos on the website.',
      ],
      [
        'Can students get certificates?',
        'Many learning tools support certificates after agreed steps are complete.',
      ],
      ['Can I run live classes?', 'Yes. Live tools can be linked to the course and schedule.'],
      [
        'Can companies buy places for staff?',
        'Some systems support group access. I check this during planning.',
      ],
      ['Can I add lessons later?', 'Yes. The course area is set up for ongoing updates.'],
    ],
    cta: 'Ready to Turn Your Knowledge Into a Clear Course?',
    projects: ['born', 'samuel', 'agentur'],
  },
  {
    path: 'client-portals',
    label: 'Client portals',
    short: 'One private place for files, updates, tasks and support.',
    group: 'systems',
    title: 'Client Portals That Keep Every Project',
    accent: 'Clear and Organised.',
    intro:
      'I help businesses give clients one private place for updates, files, approvals, invoices and support. A good portal answers common questions before they become another email.',
    nodes: ['Sign in', 'Review', 'Approve', 'Track'],
    benefits: ['Private accounts', 'Shared files', 'Project updates', 'Approval steps'],
    problem: 'Important Work Gets Lost Across Emails and Chat.',
    pains: [
      [
        'Clients keep asking for updates',
        'They cannot see what is done, what is next or what you need from them.',
      ],
      ['Files have many versions', 'Old attachments cause mistakes and slow down approvals.'],
      [
        'Access is not well controlled',
        'Open folder links can be shared further than you planned.',
      ],
    ],
    scope: [
      ['Portal plan', 'Define user roles, tasks, content and privacy needs.', 'The right scope'],
      [
        'Client dashboard',
        'Show status, next steps and important links at a glance.',
        'Fewer questions',
      ],
      [
        'Files and feedback',
        'Organise shared documents, comments and approvals.',
        'One clear record',
      ],
      [
        'Roles and access',
        'Set which users can view, upload, edit or approve.',
        'Controlled access',
      ],
      [
        'Connected tools',
        'Link invoices, forms, support or project software where suitable.',
        'Less repeated work',
      ],
      ['Training', 'Prepare simple guidance for your team and clients.', 'Confident use'],
    ],
    fitTitle: 'A Portal Should Remove Steps, Not Add Them.',
    fitCopy: [
      'Some teams need a custom portal. Others can use an existing tool with a clear setup and branded entry page.',
      'I compare both routes so the cost matches the value.',
    ],
    fit: [
      'You manage ongoing client projects',
      'You share private files often',
      'You need approvals in writing',
      'Your team repeats the same updates',
    ],
    faqs: [
      [
        'Can each client see only their own project?',
        'Yes. Private roles and tested access rules are central to the plan.',
      ],
      [
        'Can I use my current project tool?',
        'Often, yes. It depends on its guest access and integration options.',
      ],
      ['Can clients pay invoices?', 'A portal can link to supported payment or invoice tools.'],
      [
        'Is client data safe?',
        'No system is risk free. Roles, hosting, updates and data needs are reviewed for each project.',
      ],
      ['Can it use my branding?', 'Usually. The amount of control depends on the chosen system.'],
    ],
    cta: 'Want One Clear Place for Every Client Project?',
    projects: ['born', 'baumgaertner', 'agentur'],
  },
  {
    path: 'crm-email-integrations',
    label: 'CRM & email integrations',
    short: 'Connect forms, customer records and useful follow-up.',
    group: 'systems',
    title: 'Connect Your Website to the Tools That',
    accent: 'Manage Your Customers.',
    intro:
      'I connect website forms, stores and bookings to customer records and email tools. Information reaches the right place with fewer copy-and-paste tasks and a clear plan for errors.',
    nodes: ['Form', 'CRM', 'Email', 'Report'],
    benefits: ['Form connections', 'Organised contacts', 'Automatic messages', 'Error checks'],
    problem: 'Disconnected Tools Make Simple Work Slow.',
    pains: [
      ['Details are copied by hand', 'Repeated typing takes time and creates mistakes.'],
      [
        'Contacts are in several places',
        'Nobody knows which record is current or who should follow up.',
      ],
      [
        'Messages reach the wrong people',
        'Weak lists and tags make email less useful and less welcome.',
      ],
    ],
    scope: [
      [
        'Data plan',
        'Decide what to collect, where it goes and who can see it.',
        'Clean information',
      ],
      ['Form connection', 'Link website forms to supported CRM fields and stages.', 'Faster entry'],
      [
        'Lists and tags',
        'Organise contacts by source, interest or customer stage.',
        'Relevant messages',
      ],
      ['Email journeys', 'Set up welcome, reminder or follow-up messages.', 'Steady contact'],
      [
        'Store or booking events',
        'Send useful order or appointment details to your tools.',
        'One joined story',
      ],
      [
        'Testing and notes',
        'Check normal cases, missing data and failed connections.',
        'A setup you understand',
      ],
    ],
    fitTitle: 'Connect Only the Data You Will Use.',
    fitCopy: [
      'More data is not always better. Collecting less makes forms shorter, records cleaner and privacy easier to manage.',
      'Some links are built in. Others need an automation tool or custom work.',
    ],
    fit: [
      'You copy leads into a CRM',
      'You use several sales tools',
      'You want planned follow-up',
      'Your contact lists are messy',
    ],
    faqs: [
      [
        'Which CRMs can you connect?',
        'It depends on the available plugin, automation or API. Send me the tool name and I will check it.',
      ],
      [
        'Can you move my old contacts?',
        'Often, yes. Data should be cleaned and checked before import.',
      ],
      ['Do you write email messages?', 'I can help structure and draft them for your approval.'],
      [
        'Does this handle privacy rules?',
        'I can set up consent fields and data paths. You should get legal advice for your own duties.',
      ],
      [
        'What happens if a connection fails?',
        'The plan can include alerts or a safe backup path where the tools allow it.',
      ],
    ],
    cta: 'Ready to Connect Your Website and Customer Tools?',
    projects: ['born', 'pipePatch', 'baumgaertner'],
  },
  {
    path: 'workflow-automation',
    label: 'Workflow automation',
    short: 'n8n, Make, Zapier, AI agents and more.',
    group: 'systems',
    title: 'Automate Repeated Work and',
    accent: 'Keep Control.',
    intro:
      'I map everyday tasks and automate the parts that follow clear rules. Forms, emails, files, orders and reports can move between tools while people keep control of important decisions.',
    image: 'n8n-automation-platform-icon.png',
    imageAlt: 'n8n workflow automation platform icon',
    nodes: ['Trigger', 'Check', 'Action', 'Alert'],
    benefits: ['Task mapping', 'Connected apps', 'Human approval steps', 'Failure alerts'],
    problem: 'Repeated Tasks Take Time Away From Useful Work.',
    pains: [
      [
        'Staff copy the same details each day',
        'Manual transfer is slow and one small mistake can affect later work.',
      ],
      [
        'Tasks wait for someone to remember',
        'Follow-up, files and approvals stop when the next step is not clear.',
      ],
      [
        'Old automations fail quietly',
        'Without alerts and notes, nobody knows when a connection has stopped.',
      ],
    ],
    scope: [
      [
        'Task review',
        'List the steps, rules, time spent and common problems.',
        'Good first targets',
      ],
      ['Workflow map', 'Show triggers, checks, actions and human decisions.', 'A shared plan'],
      [
        'Tool connection',
        'Use n8n, Make, Zapier or built-in options where they fit.',
        'Less manual transfer',
      ],
      ['Approval steps', 'Pause for a person before sensitive or costly actions.', 'Safe control'],
      [
        'Alerts and records',
        'Show when a workflow fails and what needs attention.',
        'Problems become visible',
      ],
      ['Handover notes', 'Document accounts, steps, limits and basic recovery.', 'Less dependence'],
    ],
    fitTitle: 'Automate a Clear Process First.',
    fitCopy: [
      'If every case is different, automation may add confusion. Start with a frequent task that has clear rules and a result you can check.',
      'A small reliable workflow is better than a large one nobody understands.',
    ],
    fit: [
      'You repeat a task every day',
      'Your tools do not share data',
      'Follow-up is often missed',
      'You need clear alerts',
    ],
    faqs: [
      [
        'Which automation tool should I use?',
        'It depends on your apps, volume, budget and hosting needs. I compare suitable options first.',
      ],
      [
        'Can you use AI in a workflow?',
        'Yes, where it helps. Important results should have checks or human approval.',
      ],
      [
        'Will automation replace my staff?',
        'The aim is to remove repeated steps so people can spend time on better work.',
      ],
      [
        'Are there running costs?',
        'There can be subscription, usage or hosting fees. These are listed before the build.',
      ],
      [
        'Can you repair my current workflow?',
        'Often, yes. I need access to the steps and error history to review it.',
      ],
    ],
    cta: 'Which Repeated Task Would You Like to Remove?',
    projects: ['born', 'pipePatch', 'baumgaertner'],
  },
  {
    path: 'analytics-dashboards',
    label: 'Analytics dashboards',
    short: 'See the website numbers that help you make decisions.',
    group: 'systems',
    title: 'Clear Dashboards for',
    accent: 'Better Decisions.',
    intro:
      'I set up website tracking and simple reports around the questions you need answered. You see useful actions, traffic sources and page results without digging through confusing menus.',
    image: 'google-analytics-platform-icon.png',
    imageAlt: 'Google Analytics platform icon',
    nodes: ['Action', 'Track', 'Report', 'Decide'],
    benefits: ['Useful goals', 'Clean event tracking', 'Simple reports', 'Plain explanations'],
    problem: 'More Numbers Do Not Always Mean More Understanding.',
    pains: [
      [
        'Reports show visits but not results',
        'You cannot see which pages lead to enquiries, bookings or sales.',
      ],
      [
        'Tracking is missing or repeated',
        'Bad setup makes the numbers look right while the story is wrong.',
      ],
      ['Nobody reads the dashboard', 'Too many charts hide the few numbers that matter.'],
    ],
    scope: [
      [
        'Question list',
        'Choose the business decisions the report should support.',
        'Focused numbers',
      ],
      [
        'Tracking plan',
        'Name actions, pages and sources in a consistent way.',
        'Clear definitions',
      ],
      [
        'Analytics setup',
        'Set up agreed actions and check that they are recorded once.',
        'Better data',
      ],
      ['Dashboard design', 'Place key results and trends in a simple view.', 'Fast understanding'],
      [
        'Consent review',
        'Plan tracking around your consent tool and privacy needs.',
        'Respectful setup',
      ],
      [
        'Reading guide',
        'Explain what each number means and what it does not prove.',
        'Better choices',
      ],
    ],
    fitTitle: 'Measure What You Are Ready to Act On.',
    fitCopy: [
      'A good dashboard may have only a few numbers. Each one should help you decide whether to keep, change or investigate something.',
      'Data will never be perfect, so the limits are explained clearly.',
    ],
    fit: [
      'You run adverts or campaigns',
      'You need to track enquiries or sales',
      'Your reports do not agree',
      'You want one simple view',
    ],
    faqs: [
      [
        'Do you use Google Analytics?',
        'Yes, when it fits your needs. Other tools may be better for simple or privacy-focused reports.',
      ],
      [
        'Can you track form enquiries?',
        'Usually. The form must provide a clear signal when it has been sent.',
      ],
      [
        'Why do tools show different numbers?',
        'They count visits, people and sales in different ways. Consent and blockers also affect results.',
      ],
      ['Can you combine several sources?', 'Yes, when the tools provide suitable data access.'],
      [
        'Can you recover past data?',
        'Not if it was never collected. Good tracking starts building history from setup.',
      ],
    ],
    cta: 'Want Website Numbers You Can Understand?',
    projects: ['wholehouse', 'born', 'baumgaertner'],
    portfolio: [
      'Dashboards and related work.',
      'Wholehouse is a concept app I designed and built with ten business dashboards. The other two are real client projects; read each case study for the exact work delivered.',
    ],
  },
  {
    path: 'platforms/wordpress/woocommerce',
    label: 'WooCommerce development',
    short: 'WordPress stores with flexible products and content.',
    group: 'platforms',
    title: 'Custom WooCommerce Development',
    accent: 'From a Dedicated Developer.',
    intro:
      'I’m a freelance WooCommerce developer. I build new WooCommerce stores on WordPress, add a shop to existing WordPress sites, and fix, speed up and extend stores that are already trading. Builds start at £300 for up to 10 products and 3 pages, with a fixed price in writing before work starts.',
    image: 'woocommerce-ecommerce-platform-icon.png',
    imageAlt: 'WooCommerce platform icon',
    nodes: ['Catalogue', 'Content', 'Checkout', 'Orders'],
    benefits: ['Flexible products', 'WordPress content', 'Payment setup', 'Store handover'],
    problem: 'WooCommerce Is Powerful When Every Plugin Has a Job.',
    pains: [
      [
        'Too many plugins slow the store',
        'Overlapping tools create conflicts, extra cost and difficult updates.',
      ],
      [
        'The checkout causes problems',
        'Delivery, tax, payment and email rules must work together.',
      ],
      ['Products are hard to manage', 'Poor fields and categories make every update slower.'],
    ],
    scope: [
      [
        'Store build',
        'Create shop, category, product, cart and account pages.',
        'A complete store',
      ],
      [
        'Product setup',
        'Plan simple, variable, digital or grouped products.',
        'An organised catalogue',
      ],
      ['Checkout setup', 'Connect payment, delivery, tax and order emails.', 'Working orders'],
      ['Custom design', 'Shape the store to your brand and content.', 'A distinct experience'],
      ['Plugin review', 'Remove overlap and check important add-ons.', 'A cleaner setup'],
      ['Order testing', 'Test real buying steps across devices before launch.', 'Fewer surprises'],
      [
        'Custom features',
        'Build what extensions cannot do as a small custom plugin, kept separate from the theme.',
        'A store that fits how you sell',
      ],
    ],
    existing: {
      title: 'Already running a',
      accent: 'WooCommerce store?',
      intro:
        'I also take over and improve stores that are already live. I start with a review of the theme, plugins, hosting and checkout, then fix the most important problems first.',
      items: [
        [
          'Fixes and errors',
          'Broken checkouts, failed payments, missing order emails and plugin conflicts, fixed on a safe copy first where possible.',
          '/platforms/wordpress/maintenance/',
          'WordPress maintenance and fixes',
        ],
        [
          'Speed',
          'Slow product and category pages traced to images, scripts, plugins or hosting, with before-and-after results.',
          '/platforms/wordpress/speed-optimisation/',
          'WordPress speed optimisation',
        ],
        [
          'Custom features and plugins',
          'Product options, pricing rules, integrations and admin tools built as a documented plugin that survives theme changes.',
          '/platforms/wordpress/custom-plugin-development/',
          'Custom plugin development',
        ],
        [
          'Updates and care',
          'Tested backups, careful WordPress, WooCommerce and extension updates, and security checks after launch.',
          '/website-maintenance/',
          'Website maintenance',
        ],
        [
          'Moving platforms',
          'Move a store from Shopify, Wix or Squarespace to WooCommerce, or from WooCommerce to Shopify, with redirects for your URLs.',
          '/woocommerce-shopify-migration/',
          'WooCommerce and Shopify migration',
        ],
        [
          'Adding a shop',
          'Add WooCommerce to the WordPress site you already have, after checking the theme, hosting and plugins.',
          '/add-woocommerce-to-existing-wordpress-site/',
          'What to check before adding WooCommerce',
        ],
      ],
    },
    platforms: {
      eyebrow: 'WOOCOMMERCE BY PAGE BUILDER',
      title: 'WooCommerce with',
      accent: 'your page builder.',
      intro:
        'WooCommerce runs inside WordPress, so the store has to work with the builder or theme your site already uses. I build and fix WooCommerce shops on all of these.',
      items: [
        [
          'Block editor',
          'WooCommerce blocks for product grids, cart and checkout, with no page builder plugin to keep updated.',
          '/platforms/wordpress/block-editor/',
          'Block editor development',
        ],
        [
          'Elementor',
          'Shop, product and checkout templates built with Elementor Pro, kept light so store pages stay fast.',
          '/platforms/wordpress/elementor/',
          'Elementor development',
        ],
        [
          'Divi',
          'Divi theme builder templates for the shop and product pages, styled to match the rest of the site.',
          '/platforms/wordpress/divi/',
          'Divi development',
        ],
        [
          'Bricks',
          'Fast WooCommerce templates in Bricks, with dynamic product data and clean markup.',
          '/platforms/wordpress/bricks/',
          'Bricks development',
        ],
        [
          'Breakdance',
          'Breakdance’s WooCommerce elements set up for product, cart, checkout and account pages.',
          '/platforms/wordpress/breakdance/',
          'Breakdance development',
        ],
        [
          'Beaver Builder',
          'Store layouts in Beaver Builder and Themer, with product pages that are easy to edit.',
          '/platforms/wordpress/beaver-builder/',
          'Beaver Builder development',
        ],
        [
          'Oxygen',
          'WooCommerce templates in Oxygen for stores that want full control of every product page.',
          '/platforms/wordpress/oxygen/',
          'Oxygen development',
        ],
        [
          'Custom theme',
          'A custom WordPress theme with WooCommerce support built in, and no builder overhead.',
          '/platforms/wordpress/custom-theme-development/',
          'Custom theme development',
        ],
      ],
    },
    topics: [
      {
        eyebrow: 'FREELANCER OR AGENCY',
        art: 'page-agency',
        questions: [
          [
            'Will I work with you directly?',
            'Yes. You talk to the developer who builds your store, from the first call to launch and after.',
          ],
        ],
        title: 'WooCommerce developers:',
        accent: 'freelancer or agency?',
        paragraphs: [
          'A WooCommerce agency gives you a team: a project manager, designers and several developers. A freelance WooCommerce developer gives you one person who plans, builds and tests the store, and who you speak to directly. For most small and growing stores, a freelancer delivers the same build without agency overheads.',
          'I work as a freelance WooCommerce developer. Stores start from £300 for up to 10 products and 3 pages, the price is fixed in writing, and hosting, the domain, licences and payment accounts are set up in your name. Agencies also hire me for white-label WooCommerce builds.',
          'If you need several developers working at once or round-the-clock support, an agency may suit you better, and I will tell you so.',
        ],
        link: ['White-label development for agencies', '/white-label-website-development/'],
      },
      {
        eyebrow: 'HIRE A WOOCOMMERCE DEVELOPER',
        art: 'page-store',
        questions: [
          [
            'What do I need to send a WooCommerce developer?',
            'Your product list with prices and photos, your delivery and tax rules, access to your hosting and payment account, and your logo and brand colours.',
          ],
          [
            'Can I add products myself after launch?',
            'Yes. WooCommerce lets you add and edit products, stock and orders yourself, and training is part of the handover.',
          ],
        ],
        title: 'What you get when you hire',
        accent: 'a WooCommerce developer.',
        paragraphs: [
          'Hiring a WooCommerce developer should get you a store that is ready to take orders, not just a theme and a plugin installed. A complete build covers:',
        ],
        points: [
          'Hosting checked or chosen for a store, not a brochure site',
          'Products, variations, categories and filters set up',
          'Payments, shipping zones and tax rules configured',
          'Order emails, legal pages and customer accounts in place',
          'Checkout tested on phones with real test orders',
          'Training on orders, stock and safe updates',
        ],
        link: ['What a WooCommerce store costs', '/how-much-does-a-woocommerce-store-cost/'],
      },
      {
        eyebrow: 'CUSTOM WOOCOMMERCE DEVELOPMENT',
        art: 'obj-builder',
        questions: [
          [
            'Will custom code break when WooCommerce updates?',
            'It is built on WooCommerce’s own hooks and tested against new releases, so it is far less fragile than editing theme or plugin files.',
          ],
        ],
        title: 'Custom WooCommerce development:',
        accent: 'when extensions are not enough.',
        paragraphs: [
          'Extensions cover most stores. Custom WooCommerce development is for the parts they cannot do, or where stacking three extensions to fake one feature slows the store and makes updates risky.',
          'I build these as a small, documented plugin kept separate from the theme, so the feature keeps working when the design changes.',
        ],
        points: [
          'Custom product options and made-to-order fields',
          'Pricing rules, trade prices and quantity discounts',
          'Subscription, booking or deposit flows',
          'Admin tools for orders, stock and reports',
          'Connections to accounting, CRM or delivery systems',
        ],
        link: ['Custom plugin development', '/platforms/wordpress/custom-plugin-development/'],
      },
      {
        eyebrow: 'WOOCOMMERCE SETUP',
        art: 'obj-store',
        questions: [
          [
            'Can you set up WooCommerce payments for me?',
            'Yes. I connect WooPayments, Stripe or PayPal in your name, then place test orders to check payments, refunds and order emails.',
          ],
          [
            'Can you set up subscriptions?',
            'Yes. Recurring products, renewals, free trials and subscription emails are set up and tested before launch.',
          ],
        ],
        title: 'WooCommerce setup,',
        accent: 'done for you.',
        paragraphs: [
          'Installing WooCommerce takes minutes. Setting it up so orders, money and stock work properly takes longer: payment providers, shipping zones and rates, tax by region, order emails and what happens on a refund all have to agree with each other.',
          'I set each of these up, then test real buying journeys on phones and desktops before the store goes live. If you already run WordPress, the shop can be added to your existing site after a check of the theme, hosting and plugins.',
        ],
        link: [
          'Add WooCommerce to an existing WordPress site',
          '/add-woocommerce-to-existing-wordpress-site/',
        ],
      },
      {
        eyebrow: 'WOOCOMMERCE COST',
        art: 'obj-proposal',
        questions: [
          [
            'Does WooCommerce take a cut of my sales?',
            'No. WooCommerce charges no commission. The fee on each order comes from your payment provider, such as WooPayments, Stripe or PayPal.',
          ],
        ],
        title: 'Is WooCommerce free?',
        accent: 'The plugin is; the store is not.',
        paragraphs: [
          'WooCommerce is free to download and has no monthly licence fee or product limit. A working store still has costs: hosting and a domain, any paid themes or extensions, payment processing on each sale, and the time to build and look after it.',
          'My WooCommerce builds start from £300 for up to 10 products and 3 pages, with paid extensions listed, priced and bought in your name only if you approve them.',
        ],
        link: ['How much a WooCommerce store costs', '/how-much-does-a-woocommerce-store-cost/'],
      },
    ],
    fitTitle: 'WooCommerce Suits Stores That Value Control.',
    fitCopy: [
      'It works well when content, custom products and ownership matter. You or your provider must look after hosting and updates.',
      'If you want a fully managed store, Shopify may be simpler.',
    ],
    fit: [
      'You already use WordPress',
      'You have detailed product content',
      'You need flexible features',
      'You want control of hosting',
    ],
    faqs: [
      [
        'Can you add a shop to my existing WordPress site?',
        'Usually, yes. Before installing WooCommerce I check that the theme supports it, that the hosting can handle a store, and that current plugins will not conflict. The shop is built and tested on a copy of your site, then launched when it works.',
      ],
      [
        'Can you take over and fix my existing WooCommerce store?',
        'Yes. I start with a review of the theme, plugins, hosting and checkout, then fix the most important problems first: errors, failed payments, missing emails or slow pages. Changes are made on a safe copy of the store where possible.',
      ],
      [
        'Do you build custom WooCommerce features or plugins?',
        'Yes. When an extension cannot do what you need, such as custom product options, pricing rules or a connection to another system, I build it as a small, documented plugin. Keeping it separate from the theme means it keeps working when the design changes.',
      ],
      [
        'Are paid extensions included in the price?',
        'No. Paid WooCommerce extensions, themes and hosting are bought in your name, so you own the licences. I list any that your store needs, with their costs, and nothing is bought without your approval.',
      ],
      [
        'Can you move my store from WooCommerce to Shopify, or the other way?',
        'Yes. Products, customers and orders are moved, the storefront is rebuilt on the new platform and old URLs are redirected. See the WooCommerce and Shopify migration service for what is included.',
      ],
      [
        'Is WooCommerce safe for taking payments?',
        'Yes, when it is looked after. Card details are handled by the payment provider, such as WooPayments, Stripe or PayPal, not stored on your site. The risks come from outdated plugins, weak passwords and cheap hosting, so every store I build gets SSL, a short list of trusted extensions, strong admin logins and a plan for updates and backups.',
      ],
      [
        'Can you make my WooCommerce store faster?',
        'Usually, yes. Slow stores are most often caused by hosting, heavy themes, too many plugins and large images. I measure the product, category and checkout pages first, fix the biggest causes and show the before-and-after results. See WordPress speed optimisation for how this works.',
      ],
      [
        'Can WooCommerce connect to QuickBooks, Xero or my other tools?',
        'Yes. Orders, customers, payments and stock can be sent to accounting software such as QuickBooks or Xero, and to CRM, email and delivery tools. I use a well-supported connector plugin where one fits, or build the connection as an automation when you need custom rules. See e-commerce automation for examples.',
      ],
    ],
    cta: 'Planning or Improving a WooCommerce Store?',
    projects: ['pipePatch', 'baumgaertner', 'born'],
  },
  {
    path: 'platforms/squarespace',
    label: 'Squarespace design & development',
    short: 'Fluid Engine, stores, bookings and member sites.',
    group: 'platforms',
    title: 'Squarespace Websites With',
    accent: 'More Character and Clarity.',
    intro:
      'I plan, design and improve Squarespace websites for small businesses, creators and service brands. The result stays easy to edit while feeling more personal than a standard template.',
    image: 'squarespace-website-platform-icon.png',
    imageAlt: 'Squarespace website platform icon',
    nodes: ['Template', 'Brand', 'Content', 'Launch'],
    benefits: ['Managed hosting', 'Custom styling', 'Easy editing', 'Built-in tools'],
    problem: 'A Good Template Still Needs a Clear Story.',
    pains: [
      [
        'The site looks like many others',
        'Default sections and images do not show what makes your business different.',
      ],
      ['Pages feel empty or long', 'Content needs a clear order before it can look good.'],
      [
        'Mobile layouts need work',
        'Blocks that look right on desktop can feel awkward on a phone.',
      ],
    ],
    scope: [
      [
        'Site planning',
        'Organise pages, menus, messages and calls to action.',
        'A clear structure',
      ],
      [
        'Custom look',
        'Set type, colour, images and section styles for your brand.',
        'A distinct site',
      ],
      ['Page building', 'Create responsive pages with the built-in editor.', 'Easy updates'],
      [
        'Custom code',
        'Add careful CSS where the standard controls are not enough.',
        'Better details',
      ],
      ['Built-in features', 'Set up forms, scheduling, blog or store tools.', 'Useful functions'],
      ['Launch and lesson', 'Connect the domain and show you how to edit.', 'Independent control'],
    ],
    topics: [
      {
        eyebrow: 'HIRE A SQUARESPACE DESIGNER',
        art: 'page-agency',
        questions: [
          [
            'How do I give a designer access to my Squarespace site?',
            'Invite them as a contributor from Permissions in your site settings. You stay the owner and keep the billing.',
          ],
        ],
        title: 'Hire a Squarespace website designer:',
        accent: 'what to check first.',
        paragraphs: [
          'You can find Squarespace designers in Squarespace’s own Experts marketplace, on freelance marketplaces, at design studios, or by hiring an independent designer directly. Whoever you choose, judge them on live Squarespace 7.1 websites they have launched, not on mock-ups.',
          'I work as an independent Squarespace designer and developer. You deal with the person doing the work, the price is fixed in writing, and the Squarespace account, plan, domain, billing and every image stay in your name, because they are your property. Before you hire, check:',
        ],
        points: [
          'A portfolio of live Squarespace 7.1 sites',
          'Those sites opened and tested on your phone',
          'Revision rounds agreed in writing',
          'Custom code kept light and documented',
          'Recorded training for the edits you will make',
          'The site, domain, billing and images in your name',
        ],
        link: ['Squarespace website design', '/platforms/squarespace/website-design/'],
      },
      {
        eyebrow: 'SQUARESPACE DEVELOPMENT',
        art: 'obj-builder',
        flip: true,
        title: 'Squarespace website development:',
        accent: 'when the editor is not enough.',
        paragraphs: [
          'A Squarespace developer extends a site past what the editor offers, using custom CSS, code blocks and code injection on plans that allow custom code, and by connecting outside tools. Done well, the code is small, documented and easy to remove, so the site stays simple to edit and survives Squarespace updates.',
        ],
        points: [
          'Custom CSS for brand details the editor cannot set',
          'Code blocks for embeds and widgets',
          'Booking, CRM and newsletter connections',
          'Analytics and cookie consent set up',
          'Structured data for richer search results',
          'Image and speed fixes on heavy pages',
        ],
        questions: [
          [
            'Will custom code break when Squarespace updates?',
            'Light, documented CSS rarely does. Heavy plugins and hacks can, so code is added only where it adds real value, and each change is listed in your handover notes.',
          ],
        ],
        link: ['Squarespace custom code and CSS', '/platforms/squarespace/custom-code/'],
      },
      {
        eyebrow: 'SQUARESPACE PRICING',
        art: 'obj-proposal',
        questionsLeft: true,
        title: 'Squarespace website pricing:',
        accent: 'plans and design.',
        paragraphs: [
          'A Squarespace website has two costs: the Squarespace plan, paid to Squarespace, and the design work if you hire someone. Squarespace’s pricing page lists these website plans in US dollars; every plan starts with a 14-day free trial, with no card needed.',
          'Design work ranges from styling a template with your content, through semi-custom builds around your brand, to fully custom sites with a store or member area. My Squarespace builds start from £400 for up to five pages, fixed in writing.',
        ],
        table: {
          caption: 'Squarespace website plan prices, December 2026',
          head: ['Plan', 'Paid yearly', 'Paid monthly', 'Suits'],
          rows: [
            ['Basic', '$12 a month', '$19 a month', 'A website without a shop'],
            ['Core', '$17 a month', '$27 a month', 'Service businesses starting to sell'],
            ['Advanced', '$25 a month', '$36 a month', 'Growing stores wanting the lowest fees'],
          ],
        },
        questions: [
          [
            'Is there a free Squarespace plan?',
            'No. Every plan starts with a 14-day free trial, but publishing a website needs a paid plan.',
          ],
        ],
        link: ['What a Squarespace website costs', '/how-much-does-a-squarespace-website-cost/'],
      },
      {
        eyebrow: 'HOW LONG IT TAKES',
        art: 'obj-plan',
        flip: true,
        title: 'How long does a Squarespace website take?',
        accent: 'About two to four weeks.',
        paragraphs: [
          'A five-page Squarespace website usually takes two to four weeks from the day your content is ready. A store or member area adds about one to two weeks, and a wedding website is usually ready in one to two weeks.',
          'The site stays private while it is built, and you approve the homepage design before the other pages are styled.',
        ],
        table: {
          caption: 'How long does a Squarespace website take? About two to four weeks.',
          head: ['Week', 'What happens', 'You approve'],
          rows: [
            ['Week 1', 'Call, page plan and homepage design', 'Sitemap and homepage'],
            ['Week 2', 'Remaining pages styled with your content', 'Page designs'],
            ['Week 3', 'Forms, store or bookings, mobile checks', 'Private preview'],
            ['Week 4', 'SEO settings, domain, launch and training', 'Go-live'],
          ],
        },
        questions: [
          [
            'What do I need to send before we start?',
            'Your text, photos, logo and brand colours, plus access to your Squarespace account as a contributor.',
          ],
        ],
        link: ['Squarespace website design', '/platforms/squarespace/website-design/'],
      },
      {
        eyebrow: 'DIY OR HIRE',
        art: 'page-layers',
        flip: true,
        title: 'Blueprint AI and templates',
        accent: 'vs hiring a designer.',
        paragraphs: [
          'Squarespace’s Blueprint AI website builder creates a starting site from a few questions, and its templates give you a ready-made layout. For a simple site you write yourself, that can be enough.',
          'Hiring a designer pays off when the site needs to win enquiries or sales, needs a planned structure for search, bookings, a store or a member area, or should look like your brand rather than a template. On Squarespace 7.1 every template shares the same features, so a new look is set in Site Styles rather than by switching template.',
        ],
        points: [
          'DIY fits: a few pages you write yourself',
          'DIY fits: a personal or event site',
          'Hire fits: enquiries or sales matter',
          'Hire fits: a store, bookings or members',
          'Hire fits: SEO from launch',
          'Hire fits: a brand-led design',
        ],
        questions: [
          [
            'How do I change my Squarespace template?',
            'On version 7.1 there is no template switch: you change fonts, colours and layouts in Site Styles. On 7.0 you could install a new template; moving a 7.0 site to 7.1 is a manual rebuild.',
          ],
        ],
        link: ['Squarespace 7.0 to 7.1 upgrade', '/platforms/squarespace/version-upgrade/'],
      },
      {
        eyebrow: 'SQUARESPACE BY INDUSTRY',
        art: 'obj-website',
        title: 'Squarespace websites for photographers,',
        accent: 'artists, weddings and more.',
        paragraphs: [
          'Squarespace is popular with creative and service businesses because its galleries and typography look good with little effort. Each kind of site needs different pages and tools, so I plan the build around what your visitors come to do.',
        ],
        points: [
          'Photographers and artists: portfolio pages and galleries',
          'Weddings: a wedding website with RSVP',
          'Therapists and coaches: online booking',
          'Restaurants: menus, opening hours and reservations',
          'Churches and charities: events and donations',
          'Authors and course creators: member areas',
        ],
        questions: [
          [
            'Is Squarespace good for photographers?',
            'Yes. Its gallery and portfolio pages show images well, and you can add client galleries, bookings and print sales as the business grows.',
          ],
        ],
        link: ['Squarespace portfolio websites', '/platforms/squarespace/portfolio-website/'],
      },
      {
        eyebrow: 'IS SQUARESPACE GOOD?',
        art: 'obj-search',
        flip: true,
        questionsLeft: true,
        title: 'Is Squarespace good,',
        accent: 'and is it good for SEO?',
        paragraphs: [
          'Squarespace is good at what most small businesses need: polished templates, managed hosting and security, a simple editor, and built-in SEO settings, sitemaps and HTTPS. Its limits are fewer apps than Wix or WordPress, less layout logic, store features that suit small catalogues best, and content that does not move easily to another platform.',
          'For SEO, Squarespace handles the technical basics. Rankings then depend on clear page titles and descriptions, useful content, well-sized images and links from other sites.',
        ],
        questions: [
          [
            'Is Squarespace bad for SEO?',
            'No. Most problems come from thin pages, missing titles and descriptions, and large images, all of which can be fixed in Squarespace.',
          ],
        ],
        link: ['Is Squarespace good?', '/is-squarespace-good/'],
      },
      {
        eyebrow: 'COMPARE PLATFORMS',
        art: 'page-merge',
        title: 'Squarespace vs Wix, Framer,',
        accent: 'GoDaddy and WordPress.',
        paragraphs: [
          'Squarespace, Wix, Framer and GoDaddy’s builder are all hosted, so you do not manage a server; WordPress gives you full control in exchange for looking after it. For a graphic design portfolio, Framer suits motion and custom layouts, Squarespace suits clean galleries, and Wix suits portfolios that also take bookings.',
        ],
        table: {
          caption: 'Squarespace compared with other website platforms',
          head: ['Platform', 'Best for', 'Main trade-off'],
          rows: [
            [
              'Squarespace',
              'Design-led brands and portfolios',
              'Fewer apps and less layout freedom',
            ],
            ['Wix', 'Service businesses needing many apps', 'More settings to keep tidy'],
            [
              'Framer',
              'Designers wanting motion and custom layouts',
              'Fewer business tools built in',
            ],
            ['GoDaddy builder', 'A very simple site, fast', 'Limited design and features'],
            [
              'WordPress',
              'Content-heavy sites and full control',
              'You look after hosting and updates',
            ],
          ],
        },
        questions: [
          [
            'Is Squarespace better than Wix?',
            'For design-led sites and portfolios it is often the cleaner choice. For bookings, events and lots of add-ons, Wix usually fits better.',
          ],
        ],
        link: ['Wix vs Squarespace', '/wix-vs-squarespace/'],
      },
      {
        eyebrow: 'BEFORE LAUNCH',
        art: 'obj-launch',
        flip: true,
        title: 'Working on a Squarespace site',
        accent: 'before it goes live.',
        paragraphs: [
          'While a site is being built it can stay hidden. In your site settings, set visibility to Private, so only contributors see it, or to Password protected, so you can share a preview. When the site is ready, choose a plan, connect your domain and switch visibility to Public.',
          'I build new sites and redesigns this way, so visitors never see a half-finished page, and run the launch checks before the switch: forms, links, mobile layouts, SEO titles and the domain.',
        ],
        questions: [
          [
            'How do I hide my Squarespace site while I work on it?',
            'Set site visibility to Private or Password protected in Settings, then switch it to Public on launch day.',
          ],
          [
            'Can I redesign my site without taking it offline?',
            'Yes. The new design is prepared out of sight and published in one go, with your current site live until then.',
          ],
        ],
        link: ['Squarespace website redesign', '/platforms/squarespace/website-redesign/'],
      },
    ],
    help: {
      eyebrow: 'SQUARESPACE LOGIN AND SUPPORT',
      title: 'Looking for Squarespace',
      accent: 'login or support?',
      intro:
        'These are Squarespace’s own pages. I am an independent Squarespace designer and developer, not Squarespace, so I cannot reach your account or billing through them. For hands-on help with your site, see Squarespace website maintenance.',
      items: [
        [
          'Log in to Squarespace',
          'Sign in to your Squarespace account and sites.',
          'https://www.squarespace.com/login',
        ],
        [
          'Squarespace Help Center',
          'Squarespace’s own guides, and the way to contact Squarespace support.',
          'https://support.squarespace.com/',
        ],
        [
          'Squarespace system status',
          'Check whether Squarespace is having a service problem right now.',
          'https://status.squarespace.com/',
        ],
        [
          'Squarespace website maintenance',
          'Hands-on help with changes, fixes and updates to your site.',
          '/platforms/squarespace/maintenance/',
        ],
      ],
    },
    fitTitle: 'Squarespace Fits Teams That Want Less Upkeep.',
    fitCopy: [
      'Hosting and core updates are managed for you. It is a strong choice for focused websites with standard features.',
      'A complex store or custom system may need a more open platform.',
    ],
    fit: [
      'You want simple editing',
      'You need a portfolio or service site',
      'You prefer managed hosting',
      'Your features are standard',
    ],
    faqs: [
      [
        'Can you improve my current Squarespace site?',
        'Yes. I can work on selected pages or the full design.',
      ],
      [
        'Can you add custom code?',
        'Yes, if your plan supports it and the code remains practical to maintain.',
      ],
      [
        'Can I sell products?',
        'Yes. I check your product and delivery needs against the available plan.',
      ],
      ['Who pays for Squarespace?', 'You keep the account and pay Squarespace directly.'],
      [
        'Can you move me to WordPress?',
        'Yes. The design is rebuilt and suitable content is transferred.',
      ],
      [
        'What is Squarespace?',
        'Squarespace is a hosted website builder: you pay a monthly or yearly plan and get templates, a visual editor, hosting, security and built-in tools for selling, bookings, member areas and email campaigns. It suits small businesses, creatives and personal brands that want a polished site with little upkeep.',
      ],
      [
        'How much does a Squarespace website cost?',
        'The plan is paid to Squarespace, from $12 a month on the Basic plan paid yearly. If you want the site designed and built for you, my Squarespace builds start from £400 for up to five pages, with extra pages from £50. The price is fixed in writing before work starts.',
      ],
      [
        'How long does it take to build a Squarespace website?',
        'A five-page Squarespace website usually takes two to four weeks from the day your content is ready. A store or member area adds about one to two weeks, and a wedding website is usually ready in one to two weeks. You get the schedule in your written proposal.',
      ],
      [
        'Is Squarespace good for SEO?',
        'Yes. Squarespace creates the sitemap, serves the site over HTTPS, works on mobile and lets you edit every page title, description and URL. Rankings then depend on useful content, a clear page structure, well-sized images and links from other sites.',
      ],
      [
        'Can I hide my Squarespace site while I work on it?',
        'Yes. In your site settings, set visibility to Private, so only contributors can see it, or Password protected, so you can share a preview. Switch it to Public when you launch.',
      ],
      [
        'Is Squarespace better than Wix?',
        'It depends on the site. Squarespace has tighter design defaults and a simpler editor, which suits portfolios and design-led brands. Wix has more apps and layout freedom, which suits bookings, events and many add-ons.',
      ],
      [
        'Do I own my Squarespace site and images?',
        'Yes. The Squarespace account, plan, domain, billing, content and every image are in your name and are your property. I work as a contributor on your site, which you can remove at any time.',
      ],
      [
        'Can I update my site myself afterwards?',
        'Yes. Sites are built in the standard Squarespace editor, and you get a recorded walkthrough of the edits you will make most, such as adding pages, products or blog posts.',
      ],
    ],
    cta: 'Want a Squarespace Site That Feels Like Yours?',
    projects: ['elbowRoom', 'pearmain', 'halfstorey', 'aforesaid', 'meanwhile', 'thud'],
    portfolio: [
      'Squarespace sites I designed and built.',
      'Six concept Squarespace websites I named, wrote, designed and built myself, each with a walkthrough video. The businesses are made up; the Squarespace builds and custom code are real.',
    ],
  },
  {
    path: 'platforms/framer',
    label: 'Framer design & development',
    short: 'CMS, localization, Figma to Framer and more.',
    group: 'platforms',
    title: 'Framer Websites With Motion That',
    accent: 'Supports the Message.',
    intro:
      'I design and build Framer websites for startups, portfolios and launches. Motion guides attention, layouts adapt to each screen and your team can still edit the content.',
    image: 'framer-website-platform-icon.png',
    imageAlt: 'Framer website platform icon',
    nodes: ['Concept', 'Layout', 'Motion', 'Publish'],
    benefits: ['Modern interaction', 'Responsive layouts', 'Content editing', 'Fast publishing'],
    problem: 'Motion Should Make a Page Clearer, Not Just Busier.',
    pains: [
      [
        'The site looks good but says little',
        'Strong effects cannot replace a clear offer and useful proof.',
      ],
      [
        'Animation feels slow or distracting',
        'Too much movement makes pages harder to read and use.',
      ],
      [
        'The template breaks with real content',
        'Layouts need to handle real titles, images and translations.',
      ],
    ],
    scope: [
      [
        'Visual concept',
        'Create a direction for type, colour, layout and movement.',
        'A clear style',
      ],
      ['Responsive build', 'Set up layouts for desktop, tablet and phone.', 'Reliable screens'],
      [
        'Motion design',
        'Add scroll, hover and page effects with a clear purpose.',
        'Useful movement',
      ],
      [
        'Content setup',
        'Create editable collections for projects, posts or teams.',
        'Easy updates',
      ],
      [
        'Figma handover',
        'Turn approved Figma designs into working Framer pages.',
        'Design kept intact',
      ],
      [
        'Launch checks',
        'Review forms, links, search details and reduced motion.',
        'A polished launch',
      ],
    ],
    fitTitle: 'Framer Is Strong for Visual Marketing Sites.',
    fitCopy: [
      'It suits focused pages, portfolios and launch sites. It is less suited to large stores or complex account systems.',
      'I will recommend another platform when your features need it.',
    ],
    fit: [
      'You are launching a brand or product',
      'You want purposeful motion',
      'You need a modern portfolio',
      'You want quick publishing',
    ],
    faqs: [
      [
        'Can you build from my Figma file?',
        'Yes. I review the responsive behaviour and missing states before building.',
      ],
      ['Can I edit the site myself?', 'Yes. Content areas can be set up for simple editing.'],
      [
        'Is Framer good for SEO?',
        'It supports important page settings. Content, structure and links still matter.',
      ],
      [
        'Can people turn animation off?',
        'The build can respect a visitor’s reduced-motion setting.',
      ],
      [
        'Can Framer run an online store?',
        'It can link to selling tools, but a store platform may be a better choice.',
      ],
    ],
    cta: 'Have a Framer Idea or Figma Design Ready?',
    projects: ['born', 'samuel', 'pipePatch'],
  },
  {
    path: 'platforms/webflow',
    label: 'Webflow design & development',
    short: 'Custom Webflow sites, CMS, interactions and more.',
    group: 'platforms',
    title: 'Webflow Websites Built for',
    accent: 'Growing Business Teams.',
    intro:
      'I design and build custom Webflow websites for businesses, startups and marketing teams. You get a responsive site built on a clean class system, CMS collections for blogs and case studies, and an editor your team can use without breaking the design.',
    image: 'webflow-website-platform-icon.png',
    imageAlt: 'Webflow website platform icon',
    nodes: ['Plan', 'Design', 'Build', 'Publish'],
    benefits: ['Custom design', 'Clean structure', 'Visual CMS', 'Hosting included'],
    problem: 'A Webflow Site Should Grow Without Getting Messy.',
    pains: [
      [
        'Styles have turned into a tangle',
        'Without a clear class system, every new page adds one-off styles that are hard to change.',
      ],
      [
        'Your team is afraid to edit',
        'Content editors need safe areas to change text and CMS items without moving the layout.',
      ],
      [
        'The site was built from a template',
        'A template rarely fits your real services, content and calls to action.',
      ],
    ],
    scope: [
      [
        'Page plan and design',
        'Plan the pages and design the look in Figma or directly in Webflow.',
        'A clear direction',
      ],
      [
        'Responsive build',
        'Build flexbox and grid layouts that work on desktop, tablet and phone.',
        'Reliable screens',
      ],
      [
        'Class system and components',
        'Set up reusable classes, variables and components so new pages stay consistent.',
        'Easy to extend',
      ],
      [
        'CMS collections',
        'Create collections and templates for blogs, case studies, team or services.',
        'Easy updates',
      ],
      [
        'Interactions',
        'Add animations with a clear purpose, built with Webflow’s interactions tools.',
        'Useful movement',
      ],
      [
        'SEO and launch',
        'Set titles, descriptions, alt text, redirects and the sitemap, then connect the domain and publish.',
        'A polished launch',
      ],
    ],
    fitTitle: 'Webflow Suits Design-Led Business Sites.',
    fitCopy: [
      'It suits marketing sites, service businesses and content-rich sites that need a custom design and a visual CMS, with hosting included.',
      'Webflow is a hosted platform, so you pay Webflow for a site plan. I will recommend another platform when your features need it.',
    ],
    fit: [
      'You want a fully custom design',
      'Your team will publish blog posts or case studies',
      'You want hosting and security handled',
      'You may need more than one language later',
    ],
    faqs: [
      [
        'Can you build from my Figma file?',
        'Yes. I review the responsive behaviour and missing states before building in Webflow.',
      ],
      [
        'Can my team edit the site?',
        'Yes. Your team can edit text, images and CMS items on a visual canvas, with the layout protected.',
      ],
      [
        'Who pays for Webflow?',
        'You own the Webflow site and pay Webflow directly for the site plan, so you keep control.',
      ],
      [
        'Can you move my site to Webflow?',
        'Yes. Pages are rebuilt in Webflow, suitable content is imported into the CMS and old URLs are redirected.',
      ],
      [
        'Can Webflow run an online store?',
        'Yes, on a Webflow Ecommerce plan. For larger catalogues or complex selling, Shopify may be the better choice.',
      ],
    ],
    cta: 'Planning a Webflow Website?',
    projects: ['born', 'agentur', 'samuel'],
  },
  {
    path: 'platforms/figma',
    label: 'Figma website design',
    short: 'Design systems, prototypes and Figma to any platform.',
    group: 'platforms',
    title: 'Figma Website Designs That Are',
    accent: 'Ready to Build.',
    intro:
      'I design websites and landing pages in Figma so you can see and approve every page before development starts. The files are organised, responsive and ready to build in WordPress, Shopify, Framer or another platform.',
    image: 'figma-design-platform-icon.png',
    imageAlt: 'Figma design platform icon',
    nodes: ['Plan', 'Wireframe', 'Design', 'Handover'],
    benefits: [
      'See it before it is built',
      'Easy feedback',
      'Responsive layouts',
      'Clean handover',
    ],
    problem: 'Building Without a Design Costs More Later.',
    pains: [
      [
        'Changes keep happening during development',
        'Without an approved design, layout decisions are made and remade in code.',
      ],
      [
        'The finished site does not match what you pictured',
        'Words and sketches leave too much open to guesswork.',
      ],
      [
        'Your design file is hard to build from',
        'Missing mobile layouts, states and styles slow developers down.',
      ],
    ],
    scope: [
      [
        'Page planning',
        'Map the pages, sections and calls to action each visitor needs.',
        'A clear structure',
      ],
      [
        'Wireframes',
        'Lay out content and hierarchy before visual styling begins.',
        'Agreed layouts',
      ],
      [
        'Visual design',
        'Design pages with your brand colours, type and imagery.',
        'A finished look',
      ],
      [
        'Responsive views',
        'Show how each page adapts to desktop, tablet and phone.',
        'No guesswork on mobile',
      ],
      [
        'Styles and components',
        'Set up reusable colours, text styles and components.',
        'A consistent system',
      ],
      [
        'Build handover',
        'Prepare the file for development, or build it myself.',
        'A smooth start to the build',
      ],
    ],
    fitTitle: 'Figma Is Where the Website Takes Shape First.',
    fitCopy: [
      'Figma is a design tool, not a website host. A design made in Figma is then built on a platform such as WordPress, Shopify or Framer.',
      'I can design only, or design and build, so the finished website matches the approved file.',
    ],
    fit: [
      'You want to approve the design before building',
      'You are planning a new site or redesign',
      'Several people need to give feedback',
      'You need a file another developer can build from',
    ],
    faqs: [
      [
        'Do I need a Figma account?',
        'No. You can view and comment on the design through a shared link.',
      ],
      [
        'Can you build the website from the Figma design?',
        'Yes. I can build it in WordPress, Shopify, Framer or another suitable platform.',
      ],
      [
        'Can you work from a Figma file I already have?',
        'Yes. I review it first and fill gaps such as mobile layouts and missing states.',
      ],
      [
        'Will I own the design file?',
        'Yes. The file is shared with you and stays yours after the project.',
      ],
      [
        'How many revisions are included?',
        'Rounds of feedback are agreed in the proposal before work begins.',
      ],
    ],
    cta: 'Want to See Your Website Before It Is Built?',
    projects: ['born', 'samuel', 'agentur'],
  },
  {
    path: 'seo-ready-websites',
    label: 'SEO-ready website structure',
    short: 'Pages, headings, URLs and links that search engines can read.',
    group: 'websites',
    title: 'Websites Built So Search Engines',
    accent: 'Understand Every Page.',
    intro:
      'Search engines can only show what they understand. I plan and build your site with one clear topic per page, logical headings, clean URLs, internal links and the technical basics in place, so your content has a fair chance to be found.',
    nodes: ['Plan', 'Structure', 'Build', 'Check'],
    benefits: [
      'One clear topic per page',
      'Logical headings and URLs',
      'Helpful internal links',
      'Technical basics checked',
    ],
    problem: 'Good Services Stay Hidden When the Site Is Hard to Read.',
    pains: [
      [
        'Every service sits on one long page',
        'When one page tries to cover everything, it is hard for search engines to know what it is about.',
      ],
      [
        'Pages compete with each other',
        'Similar titles and repeated content make your own pages fight for the same searches.',
      ],
      [
        'Important pages are hard to reach',
        'Pages with no internal links pointing to them are easy for visitors and crawlers to miss.',
      ],
    ],
    scope: [
      [
        'Page and keyword plan',
        'Map the searches your customers make to the pages that should answer them.',
        'A page for every important search',
      ],
      [
        'Headings and page structure',
        'One H1 per page and a clear heading order that matches what the page covers.',
        'Pages that read clearly',
      ],
      [
        'Clean URLs and redirects',
        'Short, descriptive addresses, with redirects when old URLs change.',
        'No lost links',
      ],
      [
        'Internal linking',
        'Link related services, case studies and articles so visitors and crawlers find them.',
        'Important pages are easy to reach',
      ],
      [
        'Titles and meta descriptions',
        'A unique, accurate title and description written for each page.',
        'Better-looking search results',
      ],
      [
        'Technical basics',
        'Sitemap, robots rules, canonical tags, image alt text and mobile checks.',
        'A site crawlers can read',
      ],
    ],
    fitTitle: 'A Strong Structure Comes Before Any SEO Campaign.',
    fitCopy: [
      'Content, links and reputation all matter for search, but they work best on a site that is already easy to read. Structure is the part that is built into the website itself.',
      'No one can promise rankings. What I can promise is a site that gives your content a fair chance.',
    ],
    fit: [
      'You are planning a new website',
      'Your services are not showing in search',
      'Your site has grown without a plan',
      'You want to start SEO or content work',
    ],
    faqs: [
      [
        'Will this get me to the top of Google?',
        'No one can honestly promise that. Rankings depend on competition, content and reputation too. A clear structure removes the technical reasons a page might be overlooked.',
      ],
      [
        'Is this the same as an SEO campaign?',
        'No. This is the foundation built into the site. Ongoing content, link building and reporting are separate work, which you can do yourself or with a specialist.',
      ],
      [
        'Can you fix the structure of my current site?',
        'Yes. I review the existing pages, headings, URLs and links, then fix the issues that matter most, with redirects where addresses change.',
      ],
      [
        'Does this work on WordPress, Shopify and Wix?',
        'Yes. Each platform handles some settings differently, but the same principles apply.',
      ],
    ],
    cta: 'Want a Website Search Engines Can Understand?',
    projects: ['baumgaertner', 'born', 'bauhelden'],
  },
  {
    path: 'answer-ready-content',
    label: 'Answer-ready content',
    short: 'Clear answers that search results and AI assistants can quote.',
    group: 'websites',
    title: 'Content That Answers Questions',
    accent: 'Clearly and Directly.',
    intro:
      'People now ask questions in search engines and AI assistants and expect a direct answer. I write and structure your service pages and FAQs so each question gets a short, clear answer first, followed by the detail.',
    nodes: ['Questions', 'Answers', 'Structure', 'Review'],
    benefits: [
      'Answer first, detail after',
      'Real customer questions',
      'FAQ sections that help',
      'Plain, quotable wording',
    ],
    problem: 'Long Pages Can Still Leave the Real Question Unanswered.',
    pains: [
      [
        'The answer is buried',
        'Visitors and assistants have to read several paragraphs before finding what they asked.',
      ],
      [
        'Pages talk about you, not their question',
        'Content that only describes the business misses the questions people actually type.',
      ],
      [
        'FAQs are vague or missing',
        'Short, generic answers do not help customers decide, and give search tools nothing to use.',
      ],
    ],
    scope: [
      [
        'Question research',
        'Collect the questions customers ask you, your competitors and search engines.',
        'A list of real questions',
      ],
      [
        'Answer-first sections',
        'Start each section with a direct one or two sentence answer, then explain.',
        'Answers people find quickly',
      ],
      [
        'Useful FAQs',
        'Write specific FAQs for each service, with honest answers about cost, time and fit.',
        'Fewer repeated questions',
      ],
      [
        'Definitions and comparisons',
        'Explain key terms and compare options in plain language.',
        'Content people can quote',
      ],
      [
        'Matching structured data',
        'Mark up FAQs and services so the page and its data say the same thing.',
        'Machine-readable answers',
      ],
      [
        'Author and date signals',
        'Show who wrote and reviewed each page and when it was updated.',
        'More trustworthy content',
      ],
    ],
    fitTitle: 'Write for the Question, Not the Algorithm.',
    fitCopy: [
      'Clear answers help human visitors first. The same clarity makes your pages easier for search engines and AI assistants to understand and quote.',
      'No one controls what an assistant shows, so I focus on what you can control: accurate, well-structured, helpful content.',
    ],
    fit: [
      'Customers ask you the same questions',
      'Your service pages feel vague',
      'You want to appear in AI answers',
      'Your FAQ page needs a rewrite',
    ],
    faqs: [
      [
        'What is answer-ready content?',
        'Content that puts a direct, accurate answer to a real question at the start of a section, with supporting detail after it. It helps visitors, search results and AI assistants alike.',
      ],
      [
        'Can you guarantee my site appears in AI answers?',
        'No. No one controls which sources an assistant uses. Clear, accurate and well-structured content gives your pages the best chance.',
      ],
      [
        'Do you write the content or do I?',
        'Either. I can write it from your input, or edit and structure the content you provide.',
      ],
      [
        'Is this different from normal copywriting?',
        'It shares the same goal, clear writing, but adds question research, answer-first structure and matching structured data.',
      ],
    ],
    cta: 'Ready to Answer Your Customers’ Questions Clearly?',
    projects: ['born', 'baumgaertner', 'samuel'],
  },
  {
    path: 'structured-data',
    label: 'Structured data (schema markup)',
    short: 'Schema markup that describes your business, services and FAQs.',
    group: 'websites',
    title: 'Structured Data That Describes',
    accent: 'Your Business Accurately.',
    intro:
      'Structured data is a small block of code that tells search engines exactly what a page is about: your business, services, prices, FAQs, articles or products. I add schema markup that matches what is on the page and test it, so it stays valid.',
    nodes: ['Audit', 'Map', 'Add', 'Test'],
    benefits: [
      'JSON-LD schema markup',
      'Matches visible content',
      'Tested and valid',
      'Business, service and FAQ types',
    ],
    problem: 'Search Engines Guess When a Page Does Not Describe Itself.',
    pains: [
      [
        'There is no structured data',
        'Without it, search engines have to work out your business details and services on their own.',
      ],
      [
        'Plugins added conflicting markup',
        'Several tools adding their own schema can create duplicates and errors.',
      ],
      [
        'The markup does not match the page',
        'Schema that describes things not shown on the page can be ignored or flagged.',
      ],
    ],
    scope: [
      [
        'Schema audit',
        'Test the current markup and list errors, warnings and duplicates.',
        'A clear starting point',
      ],
      [
        'Business and website',
        'Organization or LocalBusiness, WebSite and contact details in one connected graph.',
        'A consistent business identity',
      ],
      [
        'Services and offers',
        'Describe each service and its starting price where you publish one.',
        'Services clearly described',
      ],
      [
        'FAQs, articles and breadcrumbs',
        'Mark up FAQs, blog posts and page paths that already appear on the page.',
        'Richer page descriptions',
      ],
      [
        'Products and reviews',
        'Product data for stores, and genuine reviews only where the rules allow.',
        'Accurate product details',
      ],
      [
        'Testing and monitoring',
        'Validate with Google’s tools and check Search Console after launch.',
        'Markup that stays valid',
      ],
    ],
    fitTitle: 'Accurate Markup Beats More Markup.',
    fitCopy: [
      'Structured data helps search engines understand a page. It does not guarantee rich results, and adding misleading markup can do harm.',
      'I only add types that match real content on your pages, and keep them consistent across the site.',
    ],
    fit: [
      'Your site has no schema markup',
      'Search Console shows schema errors',
      'You have FAQs, services or products',
      'You are rebuilding or migrating the site',
    ],
    faqs: [
      [
        'What is structured data?',
        'Structured data, or schema markup, is code in a standard format (usually JSON-LD) that describes a page’s content to search engines, such as a business, service, FAQ, article or product.',
      ],
      [
        'Will structured data give me star ratings in Google?',
        'Not guaranteed. Google decides when to show rich results, and review stars are only allowed in specific cases. I add markup that follows the guidelines.',
      ],
      [
        'Do I need a plugin for it?',
        'Not always. Some platforms add basic markup, but custom JSON-LD is often cleaner and more accurate.',
      ],
      [
        'Can you fix errors from my SEO plugin?',
        'Yes. I find which tool creates each block, remove duplicates and keep one consistent version.',
      ],
    ],
    cta: 'Want Search Engines to Read Your Business Correctly?',
    projects: ['pipePatch', 'baumgaertner', 'born'],
  },
];

const processes: Record<ServiceGroup, Triple[]> = {
  websites: [
    [
      'Understand and review',
      'Discuss goals, visitors, content and the current website.',
      'Clear priorities',
    ],
    [
      'Plan and design',
      'Agree the structure, key messages and visual direction.',
      'An approved plan',
    ],
    [
      'Build and refine',
      'Create the work, review it together and adjust every screen size.',
      'A working result',
    ],
    [
      'Test and hand over',
      'Check links, forms, speed and editing before release.',
      'A confident launch',
    ],
  ],
  systems: [
    ['Map the process', 'List people, tools, rules, data and the result you need.', 'A shared map'],
    [
      'Choose the tools',
      'Compare features, running costs, access and future needs.',
      'A sensible setup',
    ],
    [
      'Build in small steps',
      'Connect one part at a time and review real examples.',
      'A tested workflow',
    ],
    [
      'Train and monitor',
      'Explain daily use, errors and the first checks after launch.',
      'A system you can run',
    ],
  ],
  platforms: [
    [
      'Check the fit',
      'Compare your goals and features with what the platform does well.',
      'A safe choice',
    ],
    ['Design the system', 'Set the pages, shared styles and editing needs.', 'A clear direction'],
    [
      'Build and adapt',
      'Create pages and tools, then refine desktop, tablet and phone.',
      'A complete website',
    ],
    [
      'Launch and learn',
      'Test the site, connect the domain and show you how to edit.',
      'Independent control',
    ],
  ],
};
const groupNames: Record<ServiceGroup, string> = {
  websites: 'WEBSITE SERVICES',
  systems: 'BUSINESS SYSTEMS',
  platforms: 'WEBSITE PLATFORMS',
};

export function buildService(s: CompactService): ServicePageData {
  const name = s.label;
  return {
    path: s.path,
    serviceType: name,
    eyebrow: `${groupNames[s.group]} · ${name.toUpperCase()}`,
    heroTitle: s.title,
    heroAccent: s.accent,
    intro: s.intro,
    heroImage: s.image || '',
    heroImageAlt: s.imageAlt || '',
    nodes: s.nodes,
    benefits: s.benefits,
    challengeEyebrow: 'THE PROBLEM TO SOLVE',
    challengeTitle: s.problem,
    challengeIntro: 'These are common signs that it is time for a clearer approach.',
    challenges: s.pains.map(([title, description]) => ({ title, description })),
    scopeTitle: 'Choose the parts your project needs.',
    scopeIntro: 'Choose the parts you need. Your quote will list exactly what is included.',
    services: s.scope.map(([title, description, outcome, guide]) => ({
      title,
      description,
      outcome,
      ...(guide && { guide }),
    })),
    portfolioTitle: s.portfolio?.[0] ?? 'Real projects with related work.',
    portfolioIntro:
      s.portfolio?.[1] ??
      'These are real website projects. They show related design and development skills; read each case study for the exact platform and work delivered.',
    projects: s.projects.map((key) => serviceWork[key]),
    processTitle: 'Clear steps from idea to launch.',
    processIntro: 'You know what is happening, what comes next and what needs your approval.',
    process: processes[s.group].map(([title, description, outcome]) => ({
      title,
      description,
      outcome,
    })),
    decisionTitle: s.fitTitle,
    decisionCopy: s.fitCopy,
    decisionPoints: s.fit,
    relatedTitle: 'Services that work well together.',
    relatedIntro: 'Your project may need one service or a small combination.',
    faqs: s.faqs.map(([question, answer]) => ({ question, answer })),
    ...(s.existing && { existing: s.existing }),
    ...(s.platforms && { platforms: s.platforms }),
    ...(s.topics && { topics: s.topics }),
    ...(s.help && { help: s.help }),
    ctaTitle: s.cta,
    ctaCopy:
      'Share your goal, current website and any dates that matter. I will suggest a practical next step.',
  };
}
