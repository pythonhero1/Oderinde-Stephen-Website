// The case studies: page copy, the summary card on /case-studies/ and SEO fields.
// Every fact here comes from the project records (Fiverr orders, reviews, delivery notes). Do not
// add traffic, sales or ranking numbers that are not documented. A concept project (`concept`) is
// the owner's own build for a made-up brand: it has no client, quotes or sales results, and every
// card and page says so.
import type { VideoKey } from './videos';

export type Stat = { value: string; label: string };
export type Pair = [string, string];

export type Section =
  | {
      type: 'brief';
      eyebrow: string;
      title: string;
      text: string;
      goal: Pair;
      delivered: Pair;
      stack: string[];
    }
  | {
      type: 'shift';
      eyebrow: string;
      title: string;
      text: string;
      before: { title: string; items: string[] };
      after: { title: string; items: string[] };
      steps: string[];
    }
  | {
      type: 'timeline';
      eyebrow: string;
      title: string;
      text: string;
      steps: { label: string; title: string; text: string }[];
    }
  | {
      type: 'hub';
      eyebrow: string;
      title: string;
      text: string;
      core: { label: string; title: string; text: string; tags: string[] };
      nodes: { label: string; title: string; text: string }[];
      flow?: string[];
    }
  | {
      type: 'sitemap';
      eyebrow: string;
      title: string;
      text: string;
      root: string;
      pages: { label: string; title: string; text: string }[];
      extras?: string[];
    }
  | {
      type: 'tiers';
      eyebrow: string;
      title: string;
      text: string;
      tiers: { name: string; pack: string; price: string; text: string }[];
      specs: Pair[];
    }
  | {
      type: 'languages';
      eyebrow: string;
      title: string;
      text: string;
      sides: { code: string; name: string; title: string; text: string; cta: string }[];
      shared: string[];
    }
  | {
      type: 'compare';
      eyebrow: string;
      title: string;
      text: string;
      left: { label: string; title: string; items: string[] };
      right: { label: string; title: string; items: string[] };
    }
  | {
      type: 'quote';
      quote: string;
      translation?: string;
      name: string;
      role: string;
      scores: Pair[];
      note?: string;
    }
  | {
      // Text with an optional large screenshot. `logo` shows the project's logo beside the text;
      // `diagram: 'light'` draws the illustrative light-mixing diagram instead of a screenshot.
      type: 'story';
      eyebrow: string;
      title: string;
      text: string;
      image?: string;
      alt?: string;
      caption?: string;
      /** `image` is a cut-out with a clear background: shown on a soft card, without the browser bar. */
      cutout?: boolean;
      /** With `cutout`: a tall, narrow `image` (such as one phone screen), shown at phone width. */
      tall?: boolean;
      /** A very long `image` (such as a whole page): shown in a fixed-height frame that scrolls. */
      scroll?: boolean;
      logo?: { src: string; alt: string; note: string; width?: number; height?: number };
      diagram?: 'light';
      /** More screenshots after `image`: a `wide` one fills the row; the others sit side by side.
       * `newRow` starts a new row of side-by-side pictures. */
      gallery?: {
        image: string;
        alt: string;
        caption?: string;
        wide?: boolean;
        newRow?: boolean;
      }[];
    }
  | {
      type: 'details';
      eyebrow: string;
      title: string;
      text: string;
      items: { title: string; image: string; alt: string }[];
    }
  | {
      // Measured results, stated exactly as recorded, with how each was measured.
      type: 'checks';
      eyebrow: string;
      title: string;
      text: string;
      items: { value: string; label: string; text: string }[];
      note?: string;
    }
  | {
      type: 'outcome';
      eyebrow: string;
      title: string;
      text: string;
      headline: { value: string; label: string; text: string };
      items: Pair[];
    };

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  accent: string;
  accent2: string;
  layout: 'split' | 'stage';
  seoTitle: string;
  description: string;
  title: string;
  eyebrow: string;
  h1: [string, string];
  lead: string;
  chips: string[];
  facts: Pair[];
  badges: [string, string];
  url: string;
  domain: string;
  // Optional wording for projects whose link is a demo rather than the client's live website.
  // `hint` is a line under the hero buttons, shown on computers only. `noun` names the live demo in
  // the "Keep exploring" lead (default: store).
  live?: { button: string; tag: string; text: string; hint?: string; noun?: string };
  // A concept project: the owner's own build for a made-up brand. `conceptNote` is shown near the
  // top of the page.
  concept?: boolean;
  conceptNote?: string;
  // A walkthrough video shown in the hero in place of the screenshot, with its transcript.
  video?: VideoKey;
  // Public source code.
  code?: string;
  /** Screenshots are self-contained pictures (such as phones on a coloured backdrop): no browser bar. */
  plainShots?: boolean;
  /** Slug of the case study linked as "next", when it should not follow the list order. */
  next?: string;
  image: string;
  alt: string;
  card: {
    title: string;
    summary: string;
    challenge: string;
    solution: string;
    stats: Stat[];
    tags: string[];
    proof: string;
  };
  sections: Section[];
  services: [string, string, string][];
  guides: string[];
  cta: { eyebrow: string; title: string; text: string; button: string; fit: string[] };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'pipe-patch-pro-product-website',
    client: 'Pipe Patch Pro',
    industry: 'Emergency pipe-repair kits',
    accent: '#1f6feb',
    accent2: '#ff8a3d',
    layout: 'split',
    seoTitle: 'Pipe Patch Pro Case Study: WordPress Product Website',
    description:
      'How a WordPress product website gave Pipe Patch Pro its own home beyond Amazon: three repair kits, Amazon and WooCommerce buying paths, and a Wix domain move.',
    title: 'Pipe Patch Pro: a WordPress product website that sells beyond Amazon',
    eyebrow: 'CASE STUDY · PRODUCT WEBSITE · WORDPRESS',
    h1: ['Pipe Patch Pro:', 'a product website that sells beyond Amazon.'],
    lead: 'Pipe Patch Pro sold its emergency pipe-repair kits only through Amazon. I built a standalone WordPress product website that explains each kit, proves the build quality and gives buyers two ways to purchase: the Amazon storefront or a WooCommerce checkout.',
    chips: ['WordPress', 'WooCommerce', 'Amazon storefront links', 'Hostinger'],
    facts: [
      ['Client', 'Pipe Patch Pro'],
      ['Product', '3 pipe-repair kits'],
      ['Platform', 'WordPress + WooCommerce'],
      ['Infrastructure', 'Hostinger + business email'],
    ],
    badges: ['3 kits, 2 buying paths', 'Domain moved from Wix'],
    url: 'https://www.pipepatchpro.net/',
    domain: 'pipepatchpro.net',
    image: 'pipe-patch-pro-product-website-case-study-feature-image-1024x576.avif',
    alt: 'Pipe Patch Pro product website homepage with the emergency pipe-repair kit and purchase buttons.',
    card: {
      title: 'A product website that gives an Amazon brand its own home',
      summary:
        'A standalone WordPress site for three emergency pipe-repair kits, with Amazon and WooCommerce buying paths and a domain moved from Wix.',
      challenge: 'Product sold only on Amazon, with no brand site or support inbox.',
      solution: 'WordPress product site with kit pages, proof content and two ways to buy.',
      stats: [
        { value: '3', label: 'kits presented' },
        { value: '2', label: 'buying paths' },
        { value: 'Wix → Hostinger', label: 'domain move' },
      ],
      tags: ['WordPress', 'WooCommerce', 'Product website'],
      proof: 'Launched with Amazon links live and WooCommerce ready for direct orders.',
    },
    sections: [
      {
        type: 'brief',
        eyebrow: 'THE BRIEF',
        title: 'A brand home that works alongside Amazon, not instead of it.',
        text: 'The owner wanted Pipe Patch Pro to stand on its own: a place to explain the product, support customers and sell directly, while keeping the Amazon storefront that already worked.',
        goal: [
          'Business goal',
          'Build a sales and support hub for three repair kits, with a clear route to the Amazon storefront and a WooCommerce option for direct orders.',
        ],
        delivered: [
          'What I delivered',
          'Hostinger and WordPress setup, a product landing page, kit sections for three buyer types, How It Works and Build Standards content, Amazon review proof, an FAQ, a business inbox and WooCommerce set up for direct sales.',
        ],
        stack: ['WordPress', 'WooCommerce', 'Hostinger', 'Amazon storefront', 'Business email'],
      },
      {
        type: 'shift',
        eyebrow: 'BEFORE AND AFTER',
        title: 'From marketplace-only to a product site the brand controls.',
        text: 'The domain sat at Wix until it was eligible for transfer, and WordPress could only be installed after access and two-factor sign-in were sorted out. The build plan stayed on track through both.',
        before: {
          title: 'Amazon sales, no independent home',
          items: [
            'Domain locked at Wix during the transfer window',
            'No standalone product website',
            'No central customer-support inbox',
            'Product content spread across Amazon listings',
          ],
        },
        after: {
          title: 'A launch-ready product website',
          items: [
            'Domain transferred to Hostinger',
            'Three kits, each with its own buyer path',
            'Amazon and WooCommerce purchase routes',
            'Branded support inbox on the domain',
          ],
        },
        steps: ['Transfer', 'Build', 'Connect'],
      },
      {
        type: 'tiers',
        eyebrow: 'PRODUCT RANGE',
        title: 'Three kits, matched to three kinds of buyer.',
        text: 'Instead of one generic product page, the range is split by who is buying and how many repairs they need, using the names, prices and use cases the client approved.',
        tiers: [
          {
            name: 'Homeowners',
            pack: '6 pack',
            price: '$16.99',
            text: 'Common household pipes from 1/4" to 3/4", hot or cold water, indoors or outside.',
          },
          {
            name: 'Contractors',
            pack: '12 pack',
            price: '$21.99',
            text: 'For plumbers, handyman services and property managers. Twelve repairs per kit.',
          },
          {
            name: 'Facilities',
            pack: '20 pack',
            price: '$24.95',
            text: 'For healthcare facilities, schools, office buildings and apartment complexes. Twenty repairs.',
          },
        ],
        specs: [
          ['Pressure rating', '150 PSI'],
          ['Clamp material', '304 stainless steel'],
          ['Buy on', 'Amazon or direct'],
        ],
      },
      {
        type: 'sitemap',
        eyebrow: 'PAGE STRUCTURE',
        title: 'Six sections that answer every question before purchase.',
        text: 'The page follows the order a cautious buyer thinks in: what is it, how does it work, which kit do I need, can I trust it, where do I buy, and who helps me if something goes wrong.',
        root: 'pipepatchpro.net',
        pages: [
          { label: '01', title: 'Product', text: 'The emergency fix, explained in one screen' },
          { label: '02', title: 'How it works', text: 'The repair in simple steps' },
          { label: '03', title: 'Kits', text: '6, 12 and 20 pack options' },
          { label: '04', title: 'Build standards', text: '150 PSI and 304 stainless steel' },
          { label: '05', title: 'Reviews', text: 'Real Amazon customer feedback' },
          { label: '06', title: 'Support', text: 'FAQ and the business inbox' },
        ],
      },
      {
        type: 'quote',
        quote: 'Saved me from a major leak!',
        name: 'Emily Lindbo',
        role: 'Amazon customer review shown on the website',
        scores: [
          ['Emily Lindbo', '5.0 / 5'],
          ['John S.', '5.0 / 5'],
          ['MWrites', '5.0 / 5'],
        ],
        note: 'Existing Amazon reviews were brought onto the website, so new visitors see proof before they click through to buy.',
      },
      {
        type: 'outcome',
        eyebrow: 'THE OUTCOME',
        title: 'Pipe Patch Pro now owns its product story and its buying paths.',
        text: 'pipepatchpro.net launched on WordPress and Hostinger with dedicated product content, Amazon storefront links and a WooCommerce foundation. Direct card payments switch on once the client completes banking and WooPayments onboarding.',
        headline: {
          value: 'Live',
          label: 'pipepatchpro.net',
          text: 'A brand-owned product site that supports Amazon sales and direct orders.',
        },
        items: [
          ['Domain', 'Transferred from Wix to Hostinger'],
          ['Commerce', 'Amazon storefront + WooCommerce'],
          ['Support', 'Branded inbox: info@pipepatchpro.net'],
          ['Ownership', 'Owner updates images and content'],
        ],
      },
    ],
    services: [
      [
        'E-commerce development',
        'Online stores and product sites with clear buying paths.',
        '/ecommerce-development/',
      ],
      [
        'WordPress development',
        'Editable WordPress sites built around the sale.',
        '/platforms/wordpress/',
      ],
      [
        'Wix to WordPress migration',
        'Move platforms and domains without losing control.',
        '/wix-to-wordpress-migration/',
      ],
    ],
    guides: [
      'ecommerce-product-page-specification-checklist',
      'how-to-build-a-buying-guide-that-connects-readers-to-products',
      'who-controls-my-business-domain',
    ],
    cta: {
      eyebrow: 'SELLING ON A MARKETPLACE?',
      title: 'Give your product a home you control.',
      text: 'I build WordPress product websites that explain the offer, show the proof and give buyers more than one way to purchase, with hosting, email and support set up properly.',
      button: 'Start a product website',
      fit: [
        'A product sold mainly on Amazon',
        'Several kits, sizes or variants',
        'WooCommerce plus marketplace links',
        'Hosting, email and domain set up for you',
      ],
    },
  },
  {
    slug: 'samuel-edmond-stone-author-website',
    client: 'Samuel Edmond Stone',
    industry: 'Author and book launch',
    accent: '#b7791f',
    accent2: '#4c51bf',
    layout: 'split',
    seoTitle: 'Author Website Case Study: Samuel Edmond Stone',
    description:
      'An author website built before the book was published: a WordPress landing page for Samuel Edmond Stone with hosting, book presentation and room for a trilogy.',
    title: 'Samuel Edmond Stone: an author website ready before the book launch',
    eyebrow: 'CASE STUDY · AUTHOR WEBSITE · WORDPRESS',
    h1: ['Samuel Edmond Stone:', 'an author website ready before the book.'],
    lead: 'Doug Steinman needed an online home for the Samuel Edmond Stone book project before the first book was published. I set up the domain, hosting and WordPress, then built a focused landing page that introduces the author and the book, and leaves room for the books still to come.',
    chips: ['WordPress', 'Hosting setup', 'Landing page', 'Responsive design'],
    facts: [
      ['Client', 'Doug Steinman'],
      ['Project', 'Author website'],
      ['Format', 'WordPress landing page'],
      ['Review', '5 / 5 on Fiverr'],
    ],
    badges: ['5 / 5 review', 'Follow-up requested'],
    url: 'https://www.samueledmondstone.com/',
    domain: 'samueledmondstone.com',
    image: 'samuel-edmondstone-homeless-trilogy-website-website-1024x576.avif',
    alt: 'Samuel Edmond Stone author website homepage presenting the book project about homelessness in Los Angeles.',
    card: {
      title: 'An author website ready before the book was published',
      summary:
        'Domain, hosting and a WordPress landing page that introduces the author and the book, with a structure ready for the rest of the trilogy.',
      challenge: 'Book still in progress, with no website, hosting or accounts in place.',
      solution: 'Hosting, WordPress and a focused author landing page built to grow.',
      stats: [
        { value: '5/5', label: 'Fiverr review' },
        { value: '1', label: 'focused landing page' },
        { value: '+2', label: 'books requested next' },
      ],
      tags: ['WordPress', 'Author website', 'Hosting setup'],
      proof: 'The client came back to add a trilogy page and two new book pages.',
    },
    sections: [
      {
        type: 'brief',
        eyebrow: 'THE BRIEF',
        title: 'A professional presence for a book that was not out yet.',
        text: 'Readers and partners needed somewhere to learn about the author and the project now, not after publication. The site had to look finished on day one and stay easy for the client to manage.',
        goal: [
          'Project goal',
          'Introduce the author, present the book clearly, support future reader engagement and stay simple for the client to run.',
        ],
        delivered: [
          'What I delivered',
          'Domain and hosting configuration, WordPress setup, a landing page with author biography, book presentation, calls to action, contact and newsletter capability, and a responsive layout.',
        ],
        stack: ['WordPress', 'Hosting setup', 'Responsive design', 'Newsletter-ready'],
      },
      {
        type: 'timeline',
        eyebrow: 'LAUNCH STRATEGY',
        title: 'Built before publication, ready to grow after it.',
        text: 'Because the book was still being written, the website worked as an early foundation that could take more pages as new titles arrived.',
        steps: [
          {
            label: 'Set up',
            title: 'Foundation first',
            text: 'Domain, hosting and WordPress configured early, so nothing waited on the book.',
          },
          {
            label: 'Structure',
            title: 'One clear landing page',
            text: 'Author, book and next action, in the order a new reader needs them.',
          },
          {
            label: 'Launch',
            title: 'Live before the book',
            text: 'A finished, professional presence ready for the first launch.',
          },
          {
            label: 'Grow',
            title: 'Room for the trilogy',
            text: 'A structure that takes a trilogy page and new book pages without a rebuild.',
          },
        ],
      },
      {
        type: 'sitemap',
        eyebrow: 'PAGE STRUCTURE',
        title: 'A compact landing page with only what readers need.',
        text: 'Visitors understand the author, see the featured book and reach the next step without hunting through menus.',
        root: 'samueledmondstone.com',
        pages: [
          { label: '01', title: 'Introduction', text: 'Who the author is and why it matters' },
          { label: '02', title: 'Featured book', text: 'The book project, front and centre' },
          { label: '03', title: 'Biography', text: 'The author’s story and credibility' },
          { label: '04', title: 'Calls to action', text: 'Clear next steps for readers' },
          { label: '05', title: 'Contact', text: 'Contact and newsletter capability' },
          { label: '06', title: 'Future pages', text: 'Space for the trilogy and new titles' },
        ],
      },
      {
        type: 'quote',
        quote:
          'I want a price to add the trilogy page and a couple more pages for the two new books into the website you made.',
        name: 'Doug Steinman',
        role: 'Client, Samuel Edmond Stone project',
        scores: [
          ['Communication', '5 / 5'],
          ['Quality', '5 / 5'],
          ['Value', '5 / 5'],
        ],
        note: 'The follow-up request came after delivery: the clearest sign the first site did its job.',
      },
      {
        type: 'outcome',
        eyebrow: 'THE OUTCOME',
        title: 'A launch-ready author website the client keeps building on.',
        text: 'The client received a WordPress website prepared for the first book, with hosting configured and a structure ready for future book pages.',
        headline: {
          value: '5 / 5',
          label: 'Fiverr review',
          text: 'Top marks for communication, quality and value, followed by a request for more pages.',
        },
        items: [
          ['Hosting', 'Configured and live'],
          ['Editing', 'Easy for the client to manage'],
          ['Growth', 'Ready for trilogy and book pages'],
          ['Mobile', 'Responsive on every screen'],
        ],
      },
    ],
    services: [
      ['Landing page design', 'One focused page with a clear next step.', '/landing-page-design/'],
      ['WordPress development', 'Sites you can edit and grow yourself.', '/platforms/wordpress/'],
      [
        'Business website development',
        'Full websites for growing projects.',
        '/business-website-development/',
      ],
    ],
    guides: [
      'landing-page-or-full-website',
      'how-to-prioritise-the-first-five-pages-of-a-new-website',
      'prepare-website-content-before-design',
    ],
    cta: {
      eyebrow: 'LAUNCHING SOMETHING NEW?',
      title: 'Be online before your launch day.',
      text: 'Whether it is a book, a product or a new service, I can set up hosting and WordPress and build a clear launch page that is ready to grow.',
      button: 'Start a launch website',
      fit: [
        'An author or launch website',
        'A clear one-page structure',
        'Hosting and WordPress set up for you',
        'Room for future pages',
      ],
    },
  },
  {
    slug: 'einbruchschutz-baumgaertner-website-redesign',
    client: 'Einbruchschutz Baumgaertner',
    industry: 'Security systems',
    accent: '#d92d2d',
    accent2: '#1f2a44',
    layout: 'split',
    seoTitle: 'Security Company Website Redesign: 11-Page Case Study',
    description:
      'How an 11-page German security company website was redesigned on staging, given on-page SEO and Google reviews, and migrated live while keeping its red brand.',
    title: 'Einbruchschutz Baumgaertner: an 11-page security website redesign',
    eyebrow: 'CASE STUDY · WEBSITE REDESIGN · REPEAT CLIENT',
    h1: ['Einbruchschutz Baumgaertner:', 'a security site modernised without losing its brand.'],
    lead: 'A German alarm and video-surveillance company had a dated 11-page website built on a heavy legacy theme. After the Bau-Helden project, the same client hired me to redesign it on a staging copy, add on-page SEO and Google reviews, and move it to production safely, keeping the red brand customers already recognise.',
    chips: ['WordPress', 'On-page SEO', 'Trustindex reviews', 'Staging to live'],
    facts: [
      ['Client', 'Einbruchschutz Baumgaertner'],
      ['Scope', '11-page redesign'],
      ['Workflow', 'Staging → production'],
      ['Relationship', 'Repeat client'],
    ],
    badges: ['Repeat client', 'Google reviews added'],
    url: 'https://einbruchschutz-baumgaertner.de/',
    domain: 'einbruchschutz-baumgaertner.de',
    image: 'einbruchschutz-baumgaertner-website-security-homepage-1024x512.avif',
    alt: 'Einbruchschutz Baumgaertner homepage with alarm and video surveillance services, red branding and the company security van.',
    card: {
      title: 'An 11-page security website modernised without losing its brand',
      summary:
        'A repeat client’s live site rebuilt on staging with a responsive layout, on-page SEO, Google reviews and manufacturer proof, then migrated to production.',
      challenge: 'Dated legacy theme, weak mobile layout and no visible review proof.',
      solution: 'Staged redesign with SEO, Trustindex reviews and a controlled go-live.',
      stats: [
        { value: '11', label: 'pages redesigned' },
        { value: 'Repeat', label: 'client' },
        { value: 'Staging', label: 'to live' },
      ],
      tags: ['WordPress', 'On-page SEO', 'Migration'],
      proof: '“I hired you for another website.” The client, after Bau-Helden.',
    },
    sections: [
      {
        type: 'compare',
        eyebrow: 'THE REDESIGN QUESTION',
        title: 'What should stay, and what had to change?',
        text: 'This was not a blank-slate project. The business had years of content, manufacturer partnerships and a red brand painted on its vans and printed on its flyers. The job was to keep that equity and fix everything around it.',
        left: {
          label: 'PRESERVE',
          title: 'What customers already trust',
          items: [
            'The established red brand',
            'Existing business content',
            'Manufacturer relationships',
            'Recognition from vans and flyers',
          ],
        },
        right: {
          label: 'IMPROVE',
          title: 'What was holding the site back',
          items: [
            'Responsive behaviour on phones',
            'Page and heading hierarchy',
            'On-page SEO and metadata',
            'Visible review and trust proof',
          ],
        },
      },
      {
        type: 'hub',
        eyebrow: 'SOLUTION ARCHITECTURE',
        title: 'Four layers around one rebuilt website.',
        text: 'Brand, services, proof and SEO were planned together instead of being bolted on after launch.',
        core: {
          label: '11-PAGE WORDPRESS REDESIGN',
          title: 'Security website',
          text: 'Modern structure and technical foundations, with the brand customers already know.',
          tags: ['WordPress', 'Responsive', 'SEO'],
        },
        nodes: [
          {
            label: 'BRAND',
            title: 'Keep the red identity',
            text: 'Matches the vans and printed materials.',
          },
          {
            label: 'SERVICES',
            title: 'Rebuild 11 pages',
            text: 'Clear routes to alarm and video services.',
          },
          {
            label: 'PROOF',
            title: 'Show the evidence',
            text: 'Google reviews, video and manufacturer logos.',
          },
          {
            label: 'SEO',
            title: 'Fix the structure',
            text: 'Heading hierarchy, metadata and image optimisation.',
          },
        ],
        flow: ['Staging', 'Review', 'Migration', 'Live'],
      },
      {
        type: 'timeline',
        eyebrow: 'DELIVERY WORKFLOW',
        title: 'Redesign off the live site, then switch over safely.',
        text: 'After an early conflict on the live site, all work moved to a staging copy. Reviews, SEO and the Trustindex setup were finished there before the production move.',
        steps: [
          {
            label: 'Before',
            title: 'Legacy live site',
            text: 'BeTheme and Slider Revolution, hard to change safely.',
          },
          {
            label: 'Stage',
            title: 'Staging copy',
            text: 'A private environment for the full redesign.',
          },
          { label: 'Check', title: 'Review', text: 'Responsive, content and on-page SEO checks.' },
          { label: 'Move', title: 'Migration', text: 'The finished site moved to production.' },
          {
            label: 'Live',
            title: 'Live and refined',
            text: 'Trustindex reviews connected, final polish applied.',
          },
        ],
      },
      {
        type: 'quote',
        quote:
          'I accepted your price after seeing that the work on Bau-Helden matched what I needed. I hired you for another website.',
        name: 'Einbruchschutz Baumgaertner',
        role: 'Returning client, after the Bau-Helden project',
        scores: [
          ['Pages', '11'],
          ['Client', 'Repeat'],
          ['Workflow', 'Staged'],
        ],
        note: 'A second, larger commission after the first website proved the working relationship.',
      },
      {
        type: 'outcome',
        eyebrow: 'THE OUTCOME',
        title: 'A stronger site on the same brand, live without disruption.',
        text: 'The documented result is a completed migration, a responsive rebuild, review integration and refined on-page SEO. No invented traffic or lead numbers, just the work that shipped.',
        headline: {
          value: '11',
          label: 'pages redesigned and migrated',
          text: 'The production site keeps its brand while gaining responsive, trust and SEO foundations.',
        },
        items: [
          ['Live', 'Production migration complete'],
          ['Trust', 'Google reviews via Trustindex'],
          ['SEO', 'Headings and metadata refined'],
          ['Brand', 'Established red retained'],
        ],
      },
    ],
    services: [
      ['Website redesign', 'Modernise the site, keep what already works.', '/website-redesign/'],
      [
        'SEO-ready website structure',
        'Headings, metadata and structure done right.',
        '/seo-ready-websites/',
      ],
      ['Website migration', 'Staged moves with a safe switch-over.', '/website-migration/'],
    ],
    guides: [
      'can-i-improve-my-website-without-rebuilding-it',
      'how-to-test-website-redirects-before-deployment',
      'website-redesign-checklist-signs-your-business-site-needs-an-update',
    ],
    cta: {
      eyebrow: 'YEARS OF CONTENT, NO CLEAR SYSTEM?',
      title: 'Keep the equity. Fix the system.',
      text: 'You may not need to throw everything away. I can modernise your website on a staging copy while protecting the brand, content and proof that already matter, then switch over with control.',
      button: 'Discuss your redesign',
      fit: [
        'Legacy themes or plugins',
        'Content worth preserving',
        'Reviews and SEO to protect',
        'A risky live migration',
      ],
    },
  },
  {
    slug: 'bau-helden-construction-website-redesign',
    client: 'Bau-Helden',
    industry: 'Construction and renovation',
    accent: '#ea6a12',
    accent2: '#334155',
    layout: 'split',
    seoTitle: 'Construction Website Redesign Case Study: Bau-Helden',
    description:
      'A three-page WordPress redesign for a German renovation company that started as a direct order, was planned in a pre-design and won the client’s next project.',
    title: 'Bau-Helden: a construction website redesign that won the next project',
    eyebrow: 'CASE STUDY · WEBSITE REDESIGN · CONSTRUCTION',
    h1: ['Bau-Helden:', 'a construction redesign that won the next project.'],
    lead: 'Bauhelden GmbH, a renovation company in Baden-Württemberg, ordered a redesign directly, with no discovery call and no WordPress access at first. A short pre-design step set the direction before any build work, and the finished three-page site became the style the client asked for on their next, larger website.',
    chips: ['WordPress', 'Elementor', 'Pre-design', 'Mobile UX'],
    facts: [
      ['Client', 'Bauhelden GmbH'],
      ['Order', 'Direct Fiverr order'],
      ['Scope', '3 core pages'],
      ['Result', 'Repeat client'],
    ],
    badges: ['Pre-design first', 'Became the style reference'],
    url: 'https://bau-helden.de/',
    domain: 'bau-helden.de',
    image: 'bau-helden-website-construction-homepage-1024x512.avif',
    alt: 'Bau-Helden homepage for a German renovation company with a craftsman laying tiles and an orange call-to-action button.',
    card: {
      title: 'A construction redesign that won the client’s next project',
      summary:
        'A direct order turned into a planned three-page WordPress redesign for a German renovation company. Its style became the brief for the next website.',
      challenge: 'Direct order, no discovery call and no WordPress access at the start.',
      solution: 'A pre-design first, then Home, Career and Contact built and refined.',
      stats: [
        { value: '3', label: 'core pages' },
        { value: '6', label: 'licensed assets handed over' },
        { value: 'Repeat', label: 'client' },
      ],
      tags: ['WordPress', 'Elementor', 'Mobile UX'],
      proof: '“I’d like a similar style to Bau-Helden.” The client, on the next project.',
    },
    sections: [
      {
        type: 'timeline',
        eyebrow: 'THE STARTING POINT',
        title: 'The order arrived before the design direction did.',
        text: 'Rather than jumping straight into WordPress, the project needed a short planning sequence first.',
        steps: [
          {
            label: 'Order',
            title: 'Direct order',
            text: 'The client committed before any discovery call.',
          },
          {
            label: 'Access',
            title: 'No access yet',
            text: 'WordPress admin access was unavailable at first.',
          },
          {
            label: 'Plan',
            title: 'Pre-design',
            text: 'Visual structure agreed before development.',
          },
          {
            label: 'Build',
            title: 'Three pages built',
            text: 'Three pages implemented and refined for mobile.',
          },
        ],
      },
      {
        type: 'compare',
        eyebrow: 'PRE-DESIGN FIRST',
        title: 'A short design step stopped a blind build.',
        text: 'A wireframe and visual pre-design fixed the direction before WordPress work began, so later changes were small refinements instead of rework.',
        left: {
          label: 'WITHOUT PRE-DESIGN',
          title: 'Guesswork during the build',
          items: [
            'More interpretation while building',
            'Higher chance of rework',
            'Harder mobile decisions',
          ],
        },
        right: {
          label: 'WITH PRE-DESIGN',
          title: 'A controlled build',
          items: [
            'Clear visual direction',
            'Controlled implementation',
            'Better responsive refinement',
          ],
        },
      },
      {
        type: 'sitemap',
        eyebrow: 'SITE STRUCTURE',
        title: 'Three pages, three business jobs.',
        text: 'The site stayed deliberately compact. Each page has one clear role instead of extra content nobody needs.',
        root: 'bau-helden.de',
        pages: [
          {
            label: 'Home',
            title: 'Credibility and services',
            text: 'Introduce the company, build trust and route visitors to the next step.',
          },
          {
            label: 'Career',
            title: 'Recruitment path',
            text: 'A dedicated route for applicants, kept apart from the sales homepage.',
          },
          {
            label: 'Contact',
            title: 'Enquiry path',
            text: 'A straightforward way for prospects to reach the team.',
          },
        ],
        extras: ['Mobile navigation', 'Spacing clean-up', 'Link corrections', 'Asset handover'],
      },
      {
        type: 'quote',
        quote: 'I’d like a similar style to Bau-Helden. You built that as well.',
        name: 'Bau-Helden client',
        role: 'Commissioning the next, larger website',
        scores: [
          ['Core pages', '3'],
          ['Envato assets', '6'],
          ['Outcome', 'Repeat'],
        ],
        note: 'The next project was the 11-page Einbruchschutz Baumgaertner redesign.',
      },
      {
        type: 'outcome',
        eyebrow: 'THE OUTCOME',
        title: 'A first project that directly created the second.',
        text: 'The clearest business result is retention: the client trusted the Bau-Helden design enough to use it as the reference for a larger website.',
        headline: {
          value: 'Repeat',
          label: 'client engagement',
          text: 'The first redesign built enough confidence for the buyer to return with a bigger scope.',
        },
        items: [
          ['Delivered', 'Three-page WordPress redesign'],
          ['Responsive', 'Desktop and mobile refined'],
          ['Handover', 'Source links for 6 Envato assets'],
          ['Reference', 'Became the style benchmark'],
        ],
      },
    ],
    services: [
      [
        'Website redesign',
        'A clearer, more credible site for your business.',
        '/website-redesign/',
      ],
      [
        'WordPress development',
        'Editable WordPress sites with a clear structure.',
        '/platforms/wordpress/',
      ],
      [
        'Business website development',
        'Websites built to win enquiries.',
        '/business-website-development/',
      ],
    ],
    guides: [
      'how-to-write-a-website-brief',
      'collect-actionable-website-design-feedback',
      'where-to-find-business-website-images',
    ],
    cta: {
      eyebrow: 'NEED MORE THAN A QUICK FIX?',
      title: 'Start with the problem. Build only what you need.',
      text: 'I can turn unclear requirements into a visual direction, an editable WordPress build and a responsive website your team can keep using.',
      button: 'Show me your website',
      fit: [
        'A clearer design direction',
        'A WordPress rebuild',
        'Responsive clean-up',
        'A handover you can maintain',
      ],
    },
  },
  {
    slug: 'born-accelerators-bilingual-website',
    client: 'BORN Accelerators',
    industry: 'Sport, health and tech accelerator',
    accent: '#7a5cf0',
    accent2: '#22c3ee',
    layout: 'split',
    seoTitle: 'Bilingual WordPress Website Case Study: BORN Accelerators',
    description:
      'A German and English WordPress and Elementor platform for a sport, health and tech accelerator, launched for ISPO while the campaign brief kept changing.',
    title: 'BORN Accelerators: a bilingual launch platform for a moving campaign',
    eyebrow: 'CASE STUDY · BILINGUAL WEBSITE · WORDPRESS',
    h1: ['BORN Accelerators:', 'a bilingual platform launched on a moving brief.'],
    lead: 'BORN Accelerators needed a German and English website for its sport, health and tech ecosystem in time for the ISPO campaign, while content and priorities were still changing. I designed and built a WordPress and Elementor platform that routes startups and investors to the right action, then migrated and stabilised it in production.',
    chips: ['WordPress', 'Elementor', 'German + English', 'ISPO launch'],
    facts: [
      ['Client', 'BORN Accelerators'],
      ['Industry', 'Sport · Health · Tech'],
      ['Engagement', 'Design · Build · Migration'],
      ['Review', '4.7 / 5 on Fiverr'],
    ],
    badges: ['DE / EN', 'Launched for ISPO'],
    url: 'https://bornaccelerators.com/',
    domain: 'bornaccelerators.com',
    image: 'born-accelerators-bilingual-website-homepage-de-en-1024x512.gif',
    alt: 'BORN Accelerators homepage switching between the German and English versions of the ISPO campaign page.',
    card: {
      title: 'A bilingual accelerator platform launched on a moving brief',
      summary:
        'A German and English WordPress platform for the ISPO campaign that routes startups and investors to the right action, then moved to production.',
      challenge: 'Fixed launch date, two languages and content arriving in batches.',
      solution: 'Reusable bilingual sections, clear audience routes and a staged go-live.',
      stats: [
        { value: '2', label: 'languages' },
        { value: '2', label: 'audience routes' },
        { value: '5/5', label: 'quality and value' },
      ],
      tags: ['WordPress', 'Elementor', 'Bilingual UX'],
      proof: 'Fiverr review: 5/5 quality, 5/5 value, 4/5 communication.',
    },
    sections: [
      {
        type: 'hub',
        eyebrow: 'THE CHALLENGE',
        title: 'One fixed launch date. Four moving pressures.',
        text: 'The website could not wait for every campaign detail to settle. It needed enough structure to move forward and enough flexibility to absorb new priorities.',
        core: {
          label: 'FIXED DATE',
          title: 'ISPO launch',
          text: 'One commercial moment the website had to be ready for.',
          tags: ['DE', 'EN', 'Forms', 'CMS'],
        },
        nodes: [
          {
            label: 'CONTENT',
            title: 'Arriving in batches',
            text: 'Copy and assets changed as the campaign evolved.',
          },
          {
            label: 'LANGUAGE',
            title: 'German and English',
            text: 'Every page needed to work in both.',
          },
          {
            label: 'AUDIENCE',
            title: 'Startups and investors',
            text: 'Two groups, two different next actions.',
          },
          {
            label: 'INFRASTRUCTURE',
            title: 'Hosting and migration',
            text: 'Review work had to move to production cleanly.',
          },
        ],
      },
      {
        type: 'timeline',
        eyebrow: 'THE PROJECT JOURNEY',
        title: 'Five decisions that kept the launch under control.',
        text: 'Each stage changed the direction of the project, so the plan was built to bend without breaking.',
        steps: [
          {
            label: 'Direction',
            title: 'Design the system first',
            text: 'Visual and information design agreed before development.',
          },
          {
            label: 'Build',
            title: 'Reusable sections',
            text: 'The approved direction turned into flexible WordPress blocks.',
          },
          {
            label: 'Campaign shift',
            title: 'Homepage pivot',
            text: 'The entry page repositioned when startup applications became the priority.',
          },
          {
            label: 'Migration',
            title: 'Production move',
            text: 'Review work moved to the live environment without losing control.',
          },
          {
            label: 'Stabilise',
            title: 'Launch secured',
            text: 'Final live issues resolved, leaving a solid base to grow.',
          },
        ],
      },
      {
        type: 'languages',
        eyebrow: 'BILINGUAL EXPERIENCE',
        title: 'Not two websites. One system in two languages.',
        text: 'Switching language changes the words, not the journey. Navigation, page order and calls to action stay identical.',
        sides: [
          {
            code: 'DE',
            name: 'bornaccelerators.com/de',
            title: 'Accelerating Sport, Health & Tech',
            text: 'German campaign copy with the same hierarchy and conversion logic.',
            cta: 'Für Startups',
          },
          {
            code: 'EN',
            name: 'bornaccelerators.com/en',
            title: 'Accelerating Sport, Health & Tech',
            text: 'English copy, the same structure and the same intended action.',
            cta: 'For Startups',
          },
        ],
        shared: ['Same navigation', 'Same page hierarchy', 'Same call-to-action logic'],
      },
      {
        type: 'hub',
        eyebrow: 'SOLUTION ARCHITECTURE',
        title: 'One website core, four business jobs.',
        text: 'A single editable bilingual system connects the message, the conversion routes, the proof and day-to-day running.',
        core: {
          label: 'ACCELERATOR PLATFORM',
          title: 'BORN',
          text: 'One editable bilingual WordPress system.',
          tags: ['DE', 'EN', 'Forms', 'CMS'],
        },
        nodes: [
          {
            label: 'POSITION',
            title: 'Clarify the story',
            text: 'Make the offer and the ISPO context easy to grasp.',
          },
          {
            label: 'PROVE',
            title: 'Show the ecosystem',
            text: 'Partners, athletes, hubs and leadership as evidence.',
          },
          {
            label: 'ROUTE',
            title: 'Clear conversion paths',
            text: 'Startups and investors each reach the right action.',
          },
          {
            label: 'OPERATE',
            title: 'Easy to manage',
            text: 'Bilingual content, forms, legal pages and updates.',
          },
        ],
        flow: ['Message', 'Action', 'Proof', 'Ownership'],
      },
      {
        type: 'quote',
        quote:
          'The project was complex: a multi-page, bilingual website with many moving parts and tight timelines around ISPO. Despite challenges, the work continued until we reached a stable and solid end result.',
        name: 'Reiner Gerstner',
        role: 'BORN Accelerators',
        scores: [
          ['Quality', '5 / 5'],
          ['Value', '5 / 5'],
          ['Communication', '4 / 5'],
        ],
        note: 'What I took from it: high-pressure launches need explicit timing and blocker updates, not only strong execution.',
      },
      {
        type: 'outcome',
        eyebrow: 'THE OUTCOME',
        title: 'Live, stable and ready for the ecosystem to grow.',
        text: 'The website launched as a bilingual production platform and became a stable base BORN could keep building on.',
        headline: {
          value: '4.7 / 5',
          label: 'verified client review',
          text: 'Top marks for quality and value after a complex bilingual launch.',
        },
        items: [
          ['Bilingual', 'German and English delivered'],
          ['Extensible', 'Reusable ecosystem sections'],
          ['Migrated', 'Production deployment complete'],
          ['Stable', 'Live issues resolved after launch'],
        ],
      },
    ],
    services: [
      [
        'WordPress development',
        'Editable sites around clear conversion paths.',
        '/platforms/wordpress/',
      ],
      ['Website migration', 'Move to production without surprises.', '/website-migration/'],
      [
        'Business website solutions',
        'Multiple audiences, one clear website.',
        '/business-website-solutions/',
      ],
    ],
    guides: [
      'bilingual-website-language-switcher-hreflang',
      'website-project-change-requests',
      'first-72-hours-after-website-launch',
    ],
    cta: {
      eyebrow: 'A COMPLICATED BUSINESS TO EXPLAIN?',
      title: 'Make it feel simple on the surface.',
      text: 'If you have several audiences, more than one language or a brief that keeps moving, I can turn that complexity into a website system that is clear to visitors and easy to run.',
      button: 'Start your project',
      fit: [
        'Multiple audiences or languages',
        'A fixed launch date',
        'Content still being written',
        'A system your team can maintain',
      ],
    },
  },
  {
    slug: 'agentur-ostwest-agency-website-redesign',
    client: 'Agentur Ostwest',
    industry: 'Voice-over agency',
    accent: '#0e9f9a',
    accent2: '#1e3a8a',
    layout: 'split',
    seoTitle: 'Agency Website Redesign Case Study: Agentur Ostwest',
    description:
      'A German voice-over agency’s outdated site redesigned as a one-page German and English WordPress portfolio with nine portfolio areas the owner edits himself.',
    title: 'Agentur Ostwest: an outdated agency site turned into a bilingual portfolio',
    eyebrow: 'CASE STUDY · AGENCY REDESIGN · BILINGUAL',
    h1: ['Agentur Ostwest:', 'from outdated agency site to bilingual portfolio.'],
    lead: 'Agentur Ostwest, a German voice-over agency, had an outdated custom theme that was hard to browse and harder to edit. I redesigned it as a compact one-page portfolio in German and English, with nine portfolio areas, clear navigation and copy the owner manages himself.',
    chips: ['WordPress', 'German + English', 'One-page portfolio', 'Responsive'],
    facts: [
      ['Client', 'Agentur Ostwest'],
      ['Business', 'Voice-over agency'],
      ['Format', 'One-page portfolio'],
      ['Review', '5 / 5 on Fiverr'],
    ],
    badges: ['5 / 5 review', 'DE / EN'],
    url: 'https://www.agenturostwest.de/',
    domain: 'agenturostwest.de',
    image: 'agentur-ostwest-bilingual-website-homepage-1024x512.gif',
    alt: 'Animated capture of the Agentur Ostwest bilingual homepage with the agency introduction and portfolio sections.',
    card: {
      title: 'An outdated agency site turned into a clean bilingual portfolio',
      summary:
        'A German voice-over agency redesigned as a one-page German and English portfolio, with nine portfolio areas and copy the owner edits himself.',
      challenge: 'Old custom theme, scattered portfolio and content that was hard to edit.',
      solution: 'A compact DE/EN one-pager with nine portfolio tiles and simple editing.',
      stats: [
        { value: '9', label: 'portfolio areas' },
        { value: '2', label: 'languages' },
        { value: '5/5', label: 'Fiverr review' },
      ],
      tags: ['WordPress', 'Bilingual UX', 'Portfolio'],
      proof: '“Perfekte Lieferung! Vielen Dank!” Mark Tittmann, Agentur Ostwest.',
    },
    sections: [
      {
        type: 'shift',
        eyebrow: 'THE REDESIGN PROBLEM',
        title: 'More professional, without becoming harder to own.',
        text: 'The aim was not more pages. It was less friction: an obsolete structure, a weak portfolio and complexity the owner did not need.',
        before: {
          title: 'Outdated custom-theme site',
          items: [
            'Legacy layout',
            'Fragmented portfolio',
            'Hard to update content',
            'Inconsistent bilingual flow',
          ],
        },
        after: {
          title: 'Compact bilingual portfolio',
          items: [
            'Clear agency introduction',
            'Nine portfolio tiles',
            'German and English navigation',
            'Final copy managed by the owner',
          ],
        },
        steps: ['Simplify', 'Restructure', 'Hand over'],
      },
      {
        type: 'sitemap',
        eyebrow: 'PORTFOLIO ARCHITECTURE',
        title: 'Nine portfolio areas, one clear agency story.',
        text: 'Visitors understand the agency, scan the work and reach production or contact details without getting lost.',
        root: 'agenturostwest.de',
        pages: [
          { label: '01', title: 'Introduction', text: 'Who the agency is, in a few lines' },
          { label: '02', title: 'Portfolio', text: 'Nine creative areas as tiles' },
          { label: '03', title: 'Production', text: 'How the work gets made' },
          { label: '04', title: 'DE / EN', text: 'Language routes for both markets' },
          { label: '05', title: 'Contact', text: 'A direct enquiry path' },
          { label: '06', title: 'Legal', text: 'Impressum and privacy' },
        ],
      },
      {
        type: 'languages',
        eyebrow: 'BILINGUAL EXPERIENCE',
        title: 'One agency identity in German and English.',
        text: 'The language switch changes the copy, not the design. Both versions keep the same portfolio, page order and enquiry route.',
        sides: [
          {
            code: 'DE',
            name: 'German',
            title: 'Default German presentation',
            text: 'The main version for the agency’s home market.',
            cta: 'Kontakt',
          },
          {
            code: 'EN',
            name: 'English',
            title: 'Matching international version',
            text: 'The same story for international clients.',
            cta: 'Contact',
          },
        ],
        shared: ['Same nine areas', 'Same page order', 'Same enquiry route'],
      },
      {
        type: 'quote',
        quote: 'Perfekte Lieferung! Vielen Dank!',
        translation: 'Perfect delivery! Thank you very much!',
        name: 'Mark Tittmann',
        role: 'Agentur Ostwest',
        scores: [
          ['Communication', '5 / 5'],
          ['Quality', '5 / 5'],
          ['Value', '5 / 5'],
        ],
      },
      {
        type: 'outcome',
        eyebrow: 'THE OUTCOME',
        title: 'A cleaner agency site the owner keeps editing himself.',
        text: 'Stronger presentation with practical content ownership, confirmed by a five-star review.',
        headline: {
          value: '5 / 5',
          label: 'verified delivery',
          text: 'A modern German and English portfolio, with the owner in control of the content after launch.',
        },
        items: [
          ['Bilingual', 'German and English delivered'],
          ['Editable', 'Content managed by the owner'],
          ['Compact', 'One-page structure'],
          ['Responsive', 'Refined for mobile'],
        ],
      },
    ],
    services: [
      [
        'Website redesign',
        'Simplify a dated site without losing what works.',
        '/website-redesign/',
      ],
      ['WordPress development', 'Sites you can update yourself.', '/platforms/wordpress/'],
      [
        'Landing page design',
        'Compact one-page sites with a clear story.',
        '/landing-page-design/',
      ],
    ],
    guides: [
      'bilingual-website-language-switcher-hreflang',
      'how-to-give-a-client-a-website-they-can-maintain',
      'website-redesign-checklist-signs-your-business-site-needs-an-update',
    ],
    cta: {
      eyebrow: 'STILL LOOKS LIKE THE BUSINESS YOU USED TO BE?',
      title: 'Easier to understand, easier to own.',
      text: 'If your site feels dated, confusing or hard to update, I can simplify the structure without rebuilding things just for the sake of it.',
      button: 'Request a redesign',
      fit: [
        'A dated visual design',
        'Navigation that confuses visitors',
        'Content that is hard to edit',
        'A site out of step with the business',
      ],
    },
  },
  {
    slug: 'midwife-divi-template-system',
    client: 'Janine H.',
    industry: 'Website templates for midwives',
    accent: '#c2562f',
    accent2: '#5b8a63',
    layout: 'split',
    seoTitle: 'Divi 5 Template Case Study: A Website System for Midwives',
    description:
      'A reusable Divi 5 website template for German midwives: availability by month, service area tags, a DSGVO-ready contact form, header and footer variants and self-hosted fonts.',
    title: 'A reusable Divi 5 website template for midwives',
    eyebrow: 'CASE STUDY · TEMPLATE SYSTEM · WORDPRESS + DIVI 5',
    h1: ['A website template for midwives:', 'one design, ready for every client.'],
    lead: 'Janine was starting a business building websites for self-employed people in the social sector, beginning with midwives. She worked in WordPress and Divi 5 but could not find a template that fit. I designed and built a reusable one-page template in German, refined it with her over three rounds of feedback, and then fixed it on her own installation so it imports cleanly for every new client.',
    chips: ['WordPress', 'Divi 5', 'Reusable layouts', 'Responsive design'],
    facts: [
      ['Client', 'Janine H., Germany'],
      ['Project', 'Reusable website template'],
      ['Format', 'Divi 5 one-page template'],
      ['Review', '4.3 / 5 on Fiverr'],
    ],
    badges: ['3 feedback rounds', 'Built for reuse'],
    url: 'https://site.rankingfy.com/',
    domain: 'site.rankingfy.com',
    live: {
      button: 'View the template demo',
      tag: 'See the demo',
      text: 'Open the template demo, with placeholder content, in a new tab.',
    },
    image: 'midwife-divi-template-system-hebamme-homepage-1024x512.avif',
    alt: 'Demo homepage of the Divi 5 midwife template, with a green availability badge, a warm brown serif headline, a terracotta booking button and a portrait photo.',
    card: {
      title: 'A reusable Divi 5 website template for midwives',
      summary:
        'A German one-page template with monthly availability, service area tags and a DSGVO-ready contact form, saved as Divi layouts so each new midwife website starts from the same design.',
      challenge: 'No Divi 5 template fitted midwives, and the client was not a web designer.',
      solution:
        'A modular one-page template with header and footer variants, refined in three rounds.',
      stats: [
        { value: '4.3/5', label: 'Fiverr review' },
        { value: '3', label: 'feedback rounds' },
        { value: '5', label: 'Divi layout files' },
      ],
      tags: ['Divi 5', 'WordPress', 'Template system'],
      proof: 'The client said she will definitely keep working with me on the next template.',
    },
    sections: [
      {
        type: 'brief',
        eyebrow: 'THE BRIEF',
        title: 'A template she could reuse for every midwife she signs.',
        text: 'Janine wanted to offer websites to one target group, starting with midwives. Instead of designing each site from scratch, she needed reusable Divi layouts in her WordPress library that share one look, so her websites read as a single product line.',
        goal: [
          'Project goal',
          'A calm, trustworthy template in soft sand and terracotta tones, with an availability section that is easy to change and sits where visitors see it straight away.',
        ],
        delivered: [
          'What I delivered',
          'A German one-page Divi 5 template, five JSON layout files, three header and three footer styles, and guides for importing the template and keeping it in light mode.',
        ],
        stack: ['WordPress', 'Divi 5', 'Divi Library', 'Fraunces + Montserrat'],
      },
      {
        type: 'sitemap',
        eyebrow: 'PAGE STRUCTURE',
        title: 'Everything a parent looks for, on one scrolling page.',
        text: 'The sections follow the questions an expectant parent has: who is this midwife, what does she offer, does she have space for me, and how do I reach her.',
        root: 'One-page template',
        pages: [
          { label: '01', title: 'Hero', text: 'Name, area, availability badge and booking button' },
          {
            label: '02',
            title: 'Services',
            text: 'Service cards that take more cards as offers grow',
          },
          { label: '03', title: 'About', text: 'Story, qualifications and what sets her apart' },
          {
            label: '04',
            title: 'Availability',
            text: 'Monthly overview with a traffic-light status',
          },
          {
            label: '05',
            title: 'Testimonials',
            text: 'Distinct parents, expanding as reviews arrive',
          },
          { label: '06', title: 'FAQ', text: 'Questions that open and close as expected' },
          { label: '07', title: 'Contact', text: 'Subject dropdown, DSGVO consent, tap-to-call' },
          {
            label: '08',
            title: 'Footer',
            text: 'Service area, legal links and a partner logo slot',
          },
        ],
        extras: ['Service area tags', 'Slim closing call to action', 'Personal “du” throughout'],
      },
      {
        type: 'hub',
        eyebrow: 'THE TEMPLATE SYSTEM',
        title: 'One core layout, with parts to swap for each client.',
        text: 'Not every midwife wants the same website, so the template is a kit: the core page stays the same and the parts around it change.',
        core: {
          label: 'DIVI 5 ONE-PAGE TEMPLATE',
          title: 'Midwife website',
          text: 'Saved to the Divi Library, so a new site starts from a finished design.',
          tags: ['Divi 5', 'German', 'Responsive'],
        },
        nodes: [
          {
            label: 'HEADERS',
            title: 'Three header styles',
            text: 'Saved and ready to swap in the Theme Builder.',
          },
          {
            label: 'FOOTERS',
            title: 'Three footer styles',
            text: 'Each with a partner logo slot that can be hidden.',
          },
          {
            label: 'AVAILABILITY',
            title: 'Traffic-light months',
            text: 'Red, yellow or green per month, quick to update.',
          },
          {
            label: 'LOCAL',
            title: 'Service area tags',
            text: 'The districts she covers, which parents search by.',
          },
        ],
        flow: ['Import', 'Swap parts', 'Add content', 'Launch'],
      },
      {
        type: 'timeline',
        eyebrow: 'HOW IT WAS REFINED',
        title: 'Desktop first, then three rounds of feedback.',
        text: 'I shared the desktop design early so Janine could judge the direction before I worked on tablet and mobile. She tested each version with other people and on several devices.',
        steps: [
          {
            label: 'Draft',
            title: 'Desktop preview',
            text: 'Structure, colours and section order agreed before the mobile work started.',
          },
          {
            label: 'Round 1',
            title: 'Fit it to midwives',
            text: 'Warmer brown, a softer heading font, service area tags, reworked availability and the personal “du”.',
          },
          {
            label: 'Round 2',
            title: 'Polish every detail',
            text: 'Consistent buttons and wording, German form messages, a lighter closing panel and no dark mode.',
          },
          {
            label: 'Round 3',
            title: 'Final touches',
            text: 'Fourteen points on mobile type, menu behaviour, contact links and the form confirmation.',
          },
        ],
      },
      {
        type: 'shift',
        eyebrow: 'AFTER DELIVERY',
        title: 'Making the template import cleanly on her own site.',
        text: 'When Janine imported the layouts, they picked up the global colours already set on her WordPress site, and her heading font did not load because she had turned off Google Fonts for privacy. I fixed both directly on her installation.',
        before: {
          title: 'What happened on import',
          items: [
            'Layouts picked up the site’s existing global colours',
            'Heading font missing with Google Fonts turned off',
            'Phones in dark mode could invert the warm palette',
          ],
        },
        after: {
          title: 'What the template does now',
          items: [
            'Its own colours and fonts, separate from the site’s settings',
            'Fraunces and Montserrat hosted on her own site',
            'Light mode forced in the template, whatever the phone setting',
          ],
        },
        steps: ['Detach', 'Self-host fonts', 'Test'],
      },
      {
        type: 'quote',
        quote:
          'I really appreciate working with [Stephen]. [He] is very competent and costumer oriented. I will definetely continiue working with [him].',
        name: 'Janine H.',
        role: 'Client, Germany',
        scores: [
          ['Communication', '4 / 5'],
          ['Quality', '4 / 5'],
          ['Value', '5 / 5'],
        ],
        note: 'Her review on Fiverr, quoted as written. Words in square brackets are the only change.',
      },
      {
        type: 'outcome',
        eyebrow: 'THE OUTCOME',
        title: 'A template she is now using to build websites.',
        text: 'Janine received a tested, responsive Divi 5 template in her library and started building her own homepage with it. A second, multi-page template is planned on the same design.',
        headline: {
          value: '4.3 / 5',
          label: 'Fiverr review',
          text: 'Five stars for value, and a clear plan to keep working together on the next template.',
        },
        items: [
          ['Reuse', 'Saved to the Divi Library'],
          ['Language', 'German, in the personal “du”'],
          ['Privacy', 'DSGVO consent and local fonts'],
          ['Mobile', 'Tested on iOS and Android'],
        ],
      },
    ],
    services: [
      ['WordPress development', 'Sites you can edit and grow yourself.', '/platforms/wordpress/'],
      ['Landing page design', 'One focused page with a clear next step.', '/landing-page-design/'],
      [
        'WordPress maintenance',
        'Support and fixes after launch.',
        '/platforms/wordpress/maintenance/',
      ],
    ],
    guides: [
      'how-to-structure-appointment-pages-for-a-healthcare-practice',
      'landing-page-or-full-website',
      'why-wordpress-is-still-a-game-changer-for-small-businesses-in-2026',
    ],
    cta: {
      eyebrow: 'BUILDING WEBSITES FOR CLIENTS?',
      title: 'Start each new site from a template you trust.',
      text: 'If you sell websites to one kind of business, I can design and build reusable layouts in your page builder, with variants to swap and guides to follow, so each new site starts finished.',
      button: 'Plan a template system',
      fit: [
        'Reusable Divi or WordPress layouts',
        'One design across a product line',
        'Header, footer and section variants',
        'Support after delivery',
      ],
    },
  },
  {
    slug: 'glowbeat-women-fitness-studio-homepage',
    client: 'Glowbeat',
    industry: 'Personal training studio for women',
    accent: '#a8742a',
    accent2: '#c4574a',
    layout: 'split',
    seoTitle: 'Elementor Homepage Case Study: Glowbeat Fitness Studio, Verona',
    description:
      'A new Elementor homepage for Glowbeat, a personal training studio for women in Verona: a gym comparison, swipeable testimonials, real studio photos, a separate Holos page and SEO fixes.',
    title: 'Glowbeat: a new homepage for a women-only training studio in Verona',
    eyebrow: 'CASE STUDY · HOMEPAGE REBUILD · WORDPRESS + ELEMENTOR',
    h1: ['Glowbeat:', 'a welcoming homepage for a women-only studio.'],
    lead: 'Glowbeat is a personal training studio for women in Verona. The owner, Alessandro, had written the copy for a new homepage. I built it in Elementor on his WordPress site, made it work on phones, and refined it with his team over five rounds of feedback.',
    chips: ['WordPress', 'Elementor', 'Responsive design', 'On-page SEO'],
    facts: [
      ['Client', 'Glowbeat, Verona (Italy)'],
      ['Project', 'Homepage rebuild'],
      ['Builder', 'WordPress + Elementor'],
      ['Review', '5 / 5 on Fiverr'],
    ],
    badges: ['5 feedback rounds', 'Live at glowbeat.it'],
    url: 'https://glowbeat.it/',
    domain: 'glowbeat.it',
    image: 'glowbeat-women-fitness-studio-homepage-1024x512.avif',
    alt: 'Glowbeat homepage hero: a cream panel with the serif headline “Lo studio di personal training solo per donne a Verona” in dark brown and gold, two gold booking buttons, and two smiling women holding dumbbells in a training studio.',
    card: {
      title: 'A new homepage for a women-only training studio in Verona',
      summary:
        'An Elementor homepage built from the owner’s own copy: plans, method, a Glowbeat-versus-gym comparison, swipeable testimonials and real studio photos, with booking and WhatsApp buttons throughout.',
      challenge:
        'A finished brief and copy, but stock photos and layouts that did not match a calm, women-only studio.',
      solution:
        'Built the page in Elementor, then refined images, type, mobile layout and SEO over five rounds.',
      stats: [
        { value: '5/5', label: 'Fiverr review' },
        { value: '5', label: 'feedback rounds' },
        { value: '2', label: 'pages built' },
      ],
      tags: ['Elementor', 'WordPress', 'Homepage'],
      proof: 'The client called the work very professional and gave five stars in every category.',
    },
    sections: [
      {
        type: 'brief',
        eyebrow: 'THE BRIEF',
        title: 'His structure and copy, built as a homepage that works.',
        text: 'Alessandro sent a document with every section and line of text for the new homepage. The studio was already on WordPress with Elementor. The job was to turn that document into a polished, responsive page without losing what makes Glowbeat different from a regular gym.',
        goal: [
          'Project goal',
          'A homepage that makes women feel welcome before they visit, explains the plans clearly and leads to a free assessment or a WhatsApp message.',
        ],
        delivered: [
          'What I delivered',
          'The new homepage, live at glowbeat.it, plus a separate Glowbeat Holos page, fixes to the menu and contact form, and corrected page titles for Google.',
        ],
        stack: ['WordPress', 'Elementor', 'Elementor popups', 'WhatsApp links'],
      },
      {
        type: 'sitemap',
        eyebrow: 'PAGE STRUCTURE',
        title: 'From “is this for me?” to a free assessment.',
        text: 'The homepage follows the questions a woman has before joining: does this studio understand me, how does it work, what does it cost me in time, and what do other women say.',
        root: 'Glowbeat homepage',
        pages: [
          {
            label: '01',
            title: 'Hero',
            text: 'Women-only studio in Verona, with two booking buttons',
          },
          { label: '02', title: 'Ti riconosci?', text: 'Three doubts visitors have, answered' },
          { label: '03', title: 'Why Glowbeat exists', text: 'Four promises with matching icons' },
          { label: '04', title: 'The method', text: 'Four steps, from first meeting to progress' },
          { label: '05', title: 'The plans', text: 'Glow Start, Evolution and Elite cards' },
          { label: '06', title: 'The studio', text: 'Real photos of the space' },
          { label: '07', title: 'Testimonials', text: 'Six reviews, swipeable on mobile' },
          { label: '08', title: 'Glowbeat vs gyms', text: 'A side-by-side comparison' },
          {
            label: '09',
            title: 'FAQ and map',
            text: 'Common questions and how to find the studio',
          },
        ],
        extras: [
          'Free assessment button after most sections',
          'WhatsApp contact button',
          'Glowbeat Holos on its own page',
        ],
      },
      {
        type: 'compare',
        eyebrow: 'THE KEY SECTION',
        title: 'Showing why Glowbeat is not a regular gym.',
        text: 'The comparison is the heart of the page. I set it up as two columns, with green ticks for Glowbeat and red crosses for traditional gyms, so it reads at a glance on any screen.',
        left: {
          label: 'TRADITIONAL GYMS',
          title: 'Classic gyms',
          items: [
            'Mixed spaces, stares and comparisons',
            'The same programme for everyone',
            'Training on your own',
            'Crowded rooms',
          ],
        },
        right: {
          label: 'GLOWBEAT',
          title: 'Personal training studio',
          items: [
            'Only for women, always',
            'A plan built around you',
            'A trainer at every session',
            'Small groups of up to three',
          ],
        },
      },
      {
        type: 'timeline',
        eyebrow: 'HOW IT WAS REFINED',
        title: 'A preview first, then five rounds of feedback.',
        text: 'I shared a preview page before anything went live, so Alessandro and his team could check it on their own phones. He sent feedback as screenshots and documents, which made every change easy to track.',
        steps: [
          {
            label: 'Round 1',
            title: 'Fix the look on mobile',
            text: 'Larger text and logo, smaller icons, clearer photos and a gallery that no longer repeated one image.',
          },
          {
            label: 'Round 2',
            title: 'Copy and SEO checklist',
            text: 'Revised copy and buttons, a new testimonials section, and Holos moved to its own page so the homepage stays on fitness.',
          },
          {
            label: 'Round 3',
            title: 'Real photos and reviews',
            text: 'Six testimonials, three per row on desktop and one at a time on mobile, plus the studio’s own photos.',
          },
          {
            label: 'Rounds 4–5',
            title: 'Final details',
            text: 'Images that fit the studio, ticks and crosses in the comparison, and better text contrast on the Holos page.',
          },
        ],
      },
      {
        type: 'shift',
        eyebrow: 'GETTING THE FEEL RIGHT',
        title: 'Every image had to say “you are welcome here”.',
        text: 'Some placeholder photos sent the wrong message. One showed a muscular man lifting weights, which is the opposite of a calm, judgement-free space for women. We replaced them with the studio’s own photos and fixed the small things visitors notice.',
        before: {
          title: 'In the first preview',
          items: [
            'Some generic stock photos, including a bodybuilder',
            'The same photo repeated across the gallery',
            'Holos services competing with fitness on the homepage',
            'A typo in the page title shown in Google',
          ],
        },
        after: {
          title: 'On the live page',
          items: [
            'The studio’s own photos in place of generic ones',
            'A varied gallery of the real space',
            'Holos on its own page, linked from the menu',
            'A clean title and social preview title',
          ],
        },
        steps: ['Replace', 'Simplify', 'Check on phones'],
      },
      {
        type: 'quote',
        quote: '[Stephen] è [un] professionista [serio] e molto competente. Super [consigliato]!',
        translation:
          '“[Stephen] is a serious and very competent professional. Highly recommended!”',
        name: 'Alessandro',
        role: 'Owner, Glowbeat, Verona',
        scores: [
          ['Communication', '5 / 5'],
          ['Quality', '5 / 5'],
          ['Value', '5 / 5'],
        ],
        note: 'His review on Fiverr, in Italian. Words in square brackets are the only change.',
      },
      {
        type: 'outcome',
        eyebrow: 'THE OUTCOME',
        title: 'A live homepage that matches the studio.',
        text: 'The new page went live as the homepage of glowbeat.it, with Glowbeat Holos on its own page. Alessandro accepted the order while the last detail was being fixed, and I finished it the same day.',
        headline: {
          value: '5 / 5',
          label: 'Fiverr review',
          text: 'Five stars for communication, quality and value, and “very professional” in his own words.',
        },
        items: [
          ['Builder', 'Elementor, editable by the client'],
          ['Language', 'Italian'],
          ['Mobile', 'Swipeable testimonials and checked on phones'],
          ['SEO', 'Corrected page and social titles'],
        ],
      },
    ],
    services: [
      [
        'Elementor development',
        'Pages built and fixed in Elementor.',
        '/platforms/wordpress/elementor/',
      ],
      [
        'WordPress website redesign',
        'A fresh look on the site you already have.',
        '/platforms/wordpress/website-redesign/',
      ],
      ['WordPress SEO', 'Titles, structure and on-page fixes.', '/platforms/wordpress/seo/'],
    ],
    guides: [
      'responsive-mobile-comparison-tables',
      'where-to-find-business-website-images',
      'website-redesign-checklist-signs-your-business-site-needs-an-update',
    ],
    cta: {
      eyebrow: 'HAVE THE COPY BUT NOT THE PAGE?',
      title: 'Turn your plan into a homepage that books visits.',
      text: 'If you already know what your homepage should say, I can build it in Elementor or WordPress, make it work on phones, and refine it with you until it feels right.',
      button: 'Plan your homepage',
      fit: [
        'Elementor or WordPress builds',
        'Studios, clinics and local services',
        'Mobile layouts that convert',
        'Rounds of feedback included',
      ],
    },
  },
  {
    slug: 'wix-catering-website',
    client: 'Plated',
    industry: 'Catering company website',
    accent: '#2f5a2d',
    accent2: '#a8873f',
    layout: 'split',
    video: 'plated',
    seoTitle: 'Wix Catering Website Design Case Study: Plated',
    description:
      'How I designed a five-page Wix catering website for Plated in Tallahassee, with a quote form, consultation booking and invoice payments. See the full build.',
    title: 'Plated: Wix catering website design',
    eyebrow: 'CASE STUDY · WIX CATERING WEBSITE DESIGN',
    h1: ['Wix catering website design:', 'a site that sets the table first.'],
    lead: 'Plated is a Southern catering company serving Tallahassee and North Florida. I designed and built its first website in Wix: five pages, four forms, and one clear path from first look to quote request.',
    chips: ['Wix', 'Catering website', 'Quote and payment forms', 'Mobile layout'],
    facts: [
      ['Client', 'Plated, full service and drop-off catering'],
      ['Location', 'Tallahassee and North Florida'],
      ['Platform', 'Wix'],
      ['My role', 'Design, build, forms, mobile layout'],
      ['Pages', 'Home, Service, About & Contact, FAQ, Booking & Payment'],
      ['Timeline', 'First message December 8, 2026, delivered December 25, 2026'],
    ],
    badges: ['5 / 5 review', 'Ready for a January launch'],
    url: 'https://plated-smoky.vercel.app/',
    domain: 'plated-smoky.vercel.app',
    image: 'plated-catering-website-poster.webp',
    alt: 'Plated Wix catering website home page: “Tailored Menus for Timeless Moments” over a set dinner table, beside the case study title.',
    card: {
      title: 'A catering website that sets the table first',
      summary:
        'A five page Wix website for a Southern catering company, with a quote form that asks the right questions and an invoice form for deposits and balances.',
      challenge:
        'A logo, brand colours and finished wording, but no website and no food photography of its own.',
      solution:
        'Five pages, four forms and one clear path from first look to quote request, built in Wix.',
      stats: [
        { value: '5', label: 'pages' },
        { value: '4', label: 'forms' },
        { value: '5/5', label: 'Fiverr review' },
      ],
      tags: ['Wix', 'Catering website', 'Forms'],
      proof: 'Five stars for communication, quality and value on Fiverr.',
    },
    sections: [
      {
        type: 'brief',
        eyebrow: 'THE BRIEF',
        title: 'Clean, polished and ready for a January launch.',
        text: 'The owner came with a logo, three brand colors, a slogan and finished wording for every page. What was missing was a live website and professional food photography. The request was simple: something clean and polished, ready for a January launch.',
        goal: [
          'The challenge',
          'Catering sells on appetite and trust, and both had to come through without a single photo from Plated’s own kitchen. The site also had to do practical work: collect enough detail to price an event, book consultations, and let customers pay an invoice.',
        ],
        delivered: [
          'What I delivered',
          'A five page Wix website with a quote form, a consultation form and an invoice payment form, a look built from the brand, matching stock photos and a phone layout of its own.',
        ],
        stack: ['Wix', 'Five pages', 'Four forms', 'Mobile layout'],
      },
      {
        type: 'story',
        eyebrow: 'WHAT I BUILT',
        title: 'A home page that leads with the promise.',
        text: 'The slogan, “Tailored Menus for Timeless Moments”, opens over a set table, with a quote button on the first screen. Black, green and gold sit on warm ivory, with an elegant serif for headings and a clean sans serif for buttons and lists.',
        image: 'plated-catering-website-home-full.webp',
        alt: 'The full Plated home page, from the slogan over a set dinner table to the footer.',
        caption: 'The whole home page. Scroll inside the frame to see it from slogan to footer.',
        scroll: true,
      },
      {
        type: 'story',
        eyebrow: 'PHOTOS CHOSEN TO MATCH',
        title: 'Appetite, before Plated has its own photos.',
        text: 'Stock photos of buffets, plated starters and desserts stand in until Plated has its own, and the owner can swap them later.',
        image: 'plated-catering-website-gallery.webp',
        alt: 'Six catering photos in the home page gallery under the heading “Feast your eyes.”: buffets, plated starters and desserts.',
        caption: 'The home page gallery.',
      },
      {
        type: 'story',
        eyebrow: 'A QUOTE FORM THAT ASKS THE RIGHT QUESTIONS',
        title: 'Every quote request arrives ready to price.',
        text: 'Event type, date, guest count, catering style, location, budget and dietary needs arrive in one request. Visitors who would rather talk can book a consultation beside it.',
        image: 'plated-catering-website-quote-form.webp',
        alt: 'The quote request form with event type, date, guest count, catering style, location, budget and dietary needs, beside a Book a consultation form and a Pay an invoice button.',
        caption: 'The quote form, the consultation form and the way to pay.',
        cutout: true,
      },
      {
        type: 'details',
        eyebrow: 'EVERY PAGE',
        title: 'The service, the story and the answers.',
        text: 'The service page explains full service and drop-off catering, the about page tells the story, and the FAQ is sorted by topic: general, menu and service questions each have their own group.',
        items: [
          {
            title: 'Plated service page',
            image: 'plated-catering-website-service.webp',
            alt: 'The Plated service page, explaining full service and drop-off catering.',
          },
          {
            title: 'Plated about and contact page',
            image: 'plated-catering-website-about-contact.webp',
            alt: 'The Plated about and contact page, with the company story and a contact form.',
          },
          {
            title: 'Plated FAQ page, sorted by topic',
            image: 'plated-catering-website-faq.webp',
            alt: 'The Plated FAQ page with general, menu and service questions in their own groups.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'THE DETAIL THAT MADE IT THEIRS',
        title: 'Pay a deposit or the balance, by invoice number.',
        text: 'The owner had a specific idea: let customers enter an invoice number and their event last name, then pay a deposit or the remaining balance. The Booking & Payment page now has an invoice form that asks for exactly that. The customer chooses deposit, remaining balance or full payment, enters the amount on the invoice, and continues to payment.',
        image: 'plated-catering-website-invoice-form.webp',
        alt: 'The Pay an invoice form with invoice number, event last name and email, a choice of deposit, remaining balance or full payment, the amount and a Continue to payment button.',
        caption: 'The invoice form on the Booking & Payment page.',
        cutout: true,
      },
      {
        type: 'story',
        eyebrow: 'A PHONE LAYOUT OF ITS OWN',
        title: 'One column, with buttons that are easy to tap.',
        text: 'On a phone, content stacks into one column with full width buttons.',
        image: 'plated-catering-website-phones.webp',
        alt: 'Two phones side by side: the Plated home page with full width quote and services buttons, and the start of the quote form.',
        caption: 'The home page and the quote form on a phone.',
        cutout: true,
      },
      {
        type: 'outcome',
        eyebrow: 'THE OUTCOME',
        title: 'From a logo and a text document to a complete website.',
        text: 'Plated went from a logo and a text document to a complete website, ready ahead of its January launch. The owner can edit the wording alone, without calling a developer.',
        headline: {
          value: '5 / 5',
          label: 'Fiverr review',
          text: 'Five stars for communication, quality and value.',
        },
        items: [
          ['Pages', 'Five, from home to booking'],
          ['Forms', 'Quote, consultation and invoice, tested before launch'],
          ['Editing', 'The owner edits the wording alone'],
          ['Mobile', 'A phone layout of its own'],
        ],
      },
      {
        type: 'quote',
        quote:
          'Would highly recommend Stephen and their services! Attention to detail, communication, and response time was very much appreciated.',
        name: 'Owner of Plated',
        role: '5 star review on Fiverr, December 2026',
        scores: [
          ['Communication', '5 / 5'],
          ['Quality', '5 / 5'],
          ['Value', '5 / 5'],
        ],
      },
    ],
    services: [
      ['Wix website design', 'Wix sites that look finished.', '/platforms/wix/website-design/'],
      [
        'Wix restaurant websites',
        'Menus, catering and bookings on Wix.',
        '/platforms/wix/restaurant-website/',
      ],
      [
        'Wix booking websites',
        'Quotes, consultations and payments.',
        '/platforms/wix/booking-website/',
      ],
    ],
    guides: [
      'restaurant-menu-website-mobile',
      'prepare-website-content-before-design',
      'how-to-prioritise-the-first-five-pages-of-a-new-website',
    ],
    cta: {
      eyebrow: 'START YOUR PROJECT',
      title: 'Need a website that works as hard as you do?',
      text: 'Tell me about your business and I’ll show you what your site could do.',
      button: 'Start your project',
      fit: [
        'Caterers and food businesses',
        'Wix websites',
        'Quote and payment forms',
        'Sites the owner can edit',
      ],
    },
  },
  {
    slug: 'wix-author-website-redesign',
    client: 'M. E. Bakos',
    industry: 'Author website redesign',
    accent: '#0e4da4',
    accent2: '#a51d4d',
    layout: 'split',
    video: 'bakos',
    seoTitle: 'Wix Author Website Redesign Case Study: M. E. Bakos',
    description:
      'A Wix author website redesign for a cozy mystery writer: eight pages became five, every book got buy buttons and the newsletter got one clear offer.',
    title: 'M. E. Bakos: Wix author website redesign',
    eyebrow: 'CASE STUDY · WIX AUTHOR WEBSITE REDESIGN',
    h1: ['Wix author website redesign:', 'six mysteries readers can actually shop.'],
    lead: 'M. E. Bakos writes cozy mysteries about a house flipper who keeps finding trouble behind the drywall. Her books were good at pulling readers in. Her website made them hunt. I redesigned it in Wix so the newest book leads, every title is easy to buy, and one clear offer grows her newsletter.',
    chips: ['Wix', 'Author website', 'Buy buttons', 'Newsletter sign-up'],
    facts: [
      ['Client', 'M. E. Bakos, cozy mystery author, Minnesota'],
      ['Platform', 'Wix'],
      ['My role', 'Design, website copy, build, phone layout'],
      ['Pages', 'Home, Books, About, News & Events, Contact'],
      ['Launched', 'December 25, 2026'],
    ],
    badges: ['5 / 5 review', 'Launched December 25, 2026'],
    url: 'https://mebakos.wixsite.com/author',
    domain: 'mebakos.wixsite.com/author',
    image: 'author-website-redesign-devices.webp',
    alt: 'The M. E. Bakos Wix author website redesign on a laptop and a phone: Twisted Flip in front of a full moon, with Amazon, Barnes & Noble and Kobo buy buttons.',
    card: {
      title: 'An author website readers can actually shop',
      summary:
        'A Wix redesign for a cozy mystery author: eight scattered pages became five clear ones, with all six books on one page and a buy button for every store.',
      challenge:
        'Eight menu pages, and no single page showed all six mysteries with a way to buy them.',
      solution:
        'Five pages in her own colours, a card and three buy buttons for every book, and one clear newsletter offer.',
      stats: [
        { value: '5', label: 'menu pages, down from 8' },
        { value: '6', label: 'books with buy buttons on one page' },
        { value: '5/5', label: 'Fiverr review' },
      ],
      tags: ['Wix', 'Author website', 'Redesign'],
      proof: 'Five stars for communication, quality and value on Fiverr.',
    },
    sections: [
      {
        type: 'brief',
        eyebrow: 'THE BRIEF',
        title: 'Keep her colours. Make every book easy to buy.',
        text: 'She asked for four things: keep the colours she already loves, royal blue, yellow and crimson; add buy buttons for the stores her readers use, Amazon, Barnes & Noble and Kobo; add a newsletter sign-up that goes to her own inbox; and make it work on computers and phones.',
        goal: [
          'The challenge',
          'Her books were good at pulling readers in. Her website made them hunt: eight menu pages, and no single page showed all six mysteries with a way to buy them.',
        ],
        delivered: [
          'What I delivered',
          'A five page Wix website in her colours: the newest book first, a card with three buy buttons for every book, one clear newsletter offer and a phone layout of its own.',
        ],
        stack: ['Wix', 'Five pages', 'Buy buttons', 'Newsletter sign-up', 'Phone layout'],
      },
      {
        type: 'story',
        eyebrow: 'THE PROBLEM',
        title: 'The books were there. Finding them took work.',
        text: 'On the old home page, a tall header and one cover filled the first screen, and the buy buttons sat below it. One reader review was squeezed into a narrow column, a few words per line. The first book’s Amazon button was cut off and read “Amaz…”, and the footer still said 2021.',
        image: 'author-website-redesign-before-home.webp',
        alt: 'The old home page: a tall header, one cover with small buy buttons below it, a review in a narrow column and a cut-off Amazon button.',
        caption: 'The home page before the redesign.',
      },
      {
        type: 'story',
        eyebrow: 'THE OTHER PAGES',
        title: 'Covers with no way to buy them.',
        text: 'Books 3, 4 and 5 were on their own page as covers only: no description and no buy button. Events sat at the far left and far right, with an empty middle. The free story offer was split between two pages, and the contact form also had to do the job of a newsletter sign-up.',
        gallery: [
          {
            image: 'author-website-redesign-before-more-books.webp',
            alt: 'The old page for books 3 to 5: three covers side by side, with no description or buy button.',
            caption: 'Books 3, 4 and 5: covers only.',
          },
          {
            image: 'author-website-redesign-before-news.webp',
            alt: 'The old News & Events page: two events at the far left and far right of the page, with an empty middle.',
            caption: 'Events at the edges, an empty middle.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'THE HOME PAGE AFTER',
        title: 'Same colours, clearer story.',
        text: 'The newest book now leads, with its hook and three places to buy it on the first screen. The street of old houses, some boarded up and some lit, comes from the world of her books. So do the black cats on the roofs. Below it, all six mysteries stand on a shelf in reading order.',
        image: 'author-website-redesign-after-home.webp',
        alt: 'M. E. Bakos home page after the redesign, with Twisted Flip in front of a full moon',
        caption:
          'The new home page. Scroll inside the frame to see the shelf, the reviews and the free story.',
        scroll: true,
      },
      {
        type: 'story',
        eyebrow: 'THE BOOKS PAGE',
        title: 'Every book, with three ways to buy it.',
        text: 'Every book in the series has its own card: cover, one short hook, and buttons for Amazon, Barnes & Noble and Kobo. Her holiday romance, short stories and signed paperbacks follow on the same page.',
        image: 'author-website-redesign-after-books.webp',
        alt: 'The new Books page: six book cards with Amazon, Barnes & Noble and Kobo buttons, then the holiday romance, three short stories and signed copies.',
        caption: 'The whole Books page. Scroll inside the frame to see it all.',
        scroll: true,
      },
      {
        type: 'story',
        eyebrow: 'THE NEWSLETTER',
        title: 'One free story, one clear offer.',
        text: 'The free short story is now one clear offer. A pop-up invites readers on the Home and Books pages. The Contact page has its own sign-up form, next to a separate form for messages.',
        gallery: [
          {
            image: 'author-website-redesign-after-popup.webp',
            alt: 'The free short story pop-up over the home page, with name and email fields and a Reserve My Free Story button.',
            caption: 'The pop-up on the Home and Books pages.',
          },
          {
            image: 'author-website-redesign-after-contact.webp',
            alt: 'The new Contact page: the free story sign-up on the left and a separate message form on the right.',
            caption: 'The Contact page: sign-up on the left, messages on the right.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'ABOUT AND NEWS',
        title: 'The author, and where to find her books.',
        text: 'About introduces the author in a few short paragraphs. News & Events carries her holiday message and lists six local bookstores that stock her books.',
        gallery: [
          {
            image: 'author-website-redesign-after-about.webp',
            alt: 'The new About page: a photo of the author beside a few short paragraphs about her and her books.',
            caption: 'About.',
          },
          {
            image: 'author-website-redesign-after-news.webp',
            alt: 'The new News & Events page: a holiday message, the new release and six local bookstores in Minnesota.',
            caption: 'News & Events, with six local bookstores.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'ON A PHONE',
        title: 'Large buttons, one column, nothing lost.',
        text: 'Each page was laid out again for phones, with large buttons and one column of text. When she spotted an old page still opening on her phone, I pointed the old Home, About and Contact addresses to the new pages the same day.',
        image: 'author-website-redesign-after-phone-home.webp',
        alt: 'The new home page on a phone: Twisted Flip with a full width Buy on Amazon button, Barnes & Noble and Kobo buttons, and the cover in front of the moon.',
        caption: 'The home page on a phone.',
        cutout: true,
        tall: true,
      },
      {
        type: 'shift',
        eyebrow: 'AT A GLANCE',
        title: 'Before and after.',
        text: 'The same books and the same colours, sorted so readers can find and buy them.',
        before: {
          title: 'Eight scattered pages',
          items: [
            '8 menu pages',
            '3 flip books with buy buttons on one page',
            'Newsletter sign-up shared with the contact form',
            'Some local bookstores listed with an address or website',
          ],
        },
        after: {
          title: 'Five clear pages',
          items: [
            '5 menu pages',
            'All 6 flip books with buy buttons on one page',
            'A newsletter pop-up and a sign-up form of its own',
            'All 6 local bookstores listed with an address or website',
          ],
        },
        steps: ['Fewer pages', 'Every book buyable', 'One clear offer'],
      },
      {
        type: 'outcome',
        eyebrow: 'THE OUTCOME',
        title: 'Live, and ready for the next book.',
        text: 'The new site launched on December 25, 2026. Her old pages are still saved in Wix, hidden from the menu, so nothing was lost.',
        headline: {
          value: '5 / 5',
          label: 'Fiverr review',
          text: 'Five stars for communication, quality and value.',
        },
        items: [
          ['Pages', 'Five, down from eight'],
          ['Books', 'All six, each with Amazon, Barnes & Noble and Kobo buttons'],
          ['Newsletter', 'A pop-up and a sign-up form of its own'],
          ['Old pages', 'Saved in Wix, hidden from the menu'],
        ],
      },
      {
        type: 'quote',
        quote: '…above and beyond in all aspects of redesigning my website.',
        name: 'M. E. Bakos',
        role: '5-star review on Fiverr, December 25, 2026',
        scores: [
          ['Communication', '5 / 5'],
          ['Quality', '5 / 5'],
          ['Value', '5 / 5'],
        ],
        note: 'She also wrote: “Quick turnaround and even working on a holiday!” “Fixed issues with phone view differing from desktop view.” “I will be back.”',
      },
    ],
    services: [
      [
        'Wix website redesign',
        'A clearer site, on the same platform.',
        '/platforms/wix/website-redesign/',
      ],
      ['Website redesign', 'Redesigns on Wix, WordPress and Shopify.', '/website-redesign/'],
      ['Wix website design', 'Wix sites that look finished.', '/platforms/wix/website-design/'],
    ],
    guides: [
      'website-redesign-checklist-signs-your-business-site-needs-an-update',
      'how-to-test-website-redirects-before-deployment',
      'how-to-test-navigation-labels-before-designing-menus',
    ],
    cta: {
      eyebrow: 'GET A WEBSITE REVIEW',
      title: 'Is your website hiding your best work?',
      text: 'I redesign websites on Wix, WordPress and Shopify so visitors find what you sell and know what to do next. Send me your current site and I’ll tell you what I would fix first.',
      button: 'Get a website review',
      fit: [
        'Authors and creatives',
        'Wix redesigns',
        'Buy buttons and newsletters',
        'Sites the owner can edit',
      ],
    },
  },
  {
    slug: '3d-ecommerce-website-example',
    client: 'Emberlund',
    industry: 'Concept lighting store',
    accent: '#e2622b',
    accent2: '#b3311f',
    layout: 'split',
    concept: true,
    conceptNote:
      'Concept project. Emberlund is a made-up brand: there was no client and there are no sales results. I designed the brand and built the store myself.',
    video: 'emberlund',
    code: 'https://github.com/pythonhero1/emberlund-lighting-store',
    next: 'hotel-website-design-example',
    seoTitle: '3D Ecommerce Website Example: Emberlund Lighting Store',
    description:
      'A 3D ecommerce website example: a lighting store that starts in the dark until you pull the cord. Design, three.js and Next.js build, with a video walkthrough.',
    title: 'Emberlund: 3D ecommerce website example',
    eyebrow: 'CONCEPT CASE STUDY · 3D ECOMMERCE WEBSITE',
    h1: ['3D ecommerce website:', 'a lighting store that opens in the dark.'],
    lead: 'Most lamp shops never turn the lamp on. Emberlund starts in the dark and hands you the switch.',
    chips: ['Next.js', 'React', 'Tailwind CSS', 'three.js', 'Blender'],
    facts: [
      ['Type', 'Concept project'],
      ['What I did', 'Brand and logo, web design, 3D, motion, development'],
      ['Built with', 'Next.js, React, Tailwind CSS, three.js, Blender'],
      ['In the store', '12 lamps in 3D'],
    ],
    badges: ['12 lamps in 3D', 'Concept project'],
    url: 'https://emberlund-lighting-store.vercel.app/',
    domain: 'emberlund-lighting-store.vercel.app',
    live: {
      button: 'Visit the live site',
      tag: 'See it live',
      text: 'Open the Emberlund concept store in a new tab. The checkout is a demo.',
    },
    image: 'emberlund-lighting-store-home.webp',
    alt: 'The Emberlund 3D lighting store website shown twice: in the dark before the pull cord is pulled, and with every lamp switched on.',
    card: {
      title: 'A lighting store that opens in the dark',
      summary:
        'A concept online store for a made-up lamp brand: pull a cord and the lamps come on, filter a showroom wall like light switches and turn each lamp in 3D.',
      challenge: 'Lamps are bought for their light, but online they are shown switched off.',
      solution: 'A store where light is the interface, built with Next.js, three.js and Blender.',
      stats: [
        { value: '12', label: 'lamps in 3D' },
        { value: '4', label: 'rooms to explore' },
        { value: '100', label: 'home page performance, Lighthouse mobile' },
      ],
      tags: ['Concept project', 'Next.js', 'three.js'],
      proof: 'Concept project: a made-up brand, designed and built end to end by me.',
    },
    sections: [
      {
        type: 'story',
        eyebrow: 'THE PROBLEM',
        title: 'People buy a lamp for what it does to a room at night.',
        text: 'Online, they usually see it switched off on a white background. I wanted to design a store that sells the light, not just the object.',
      },
      {
        type: 'story',
        eyebrow: 'THE IDEA',
        title: 'Light is the interface.',
        text: 'Pull a cord and the lamps come on. Tap one and its light leaves the wall. The same idea runs through every page, down to the logo, where the middle bar of the E is a glowing globe.',
        image: 'emberlund-lighting-store-home.webp',
        alt: 'The Emberlund home page twice: in the dark before the cord is pulled, and with every lamp switched on.',
        caption: 'The home page before and after the cord is pulled.',
        logo: {
          src: '/images/emberlund-logo.svg',
          alt: 'Emberlund logo',
          note: 'The middle bar of the E is a glowing globe.',
        },
      },
      {
        type: 'story',
        eyebrow: 'A SENTENCE THAT PROVES ITSELF',
        title:
          '“By day, a lamp is something you look at. By night, it decides how everything else looks.”',
        text: 'The words stand in the sun as solid letters. Then the sun sets, and the visitor carries the only lamp.',
        image: 'emberlund-lighting-store-sentence.webp',
        alt: 'The words “By night, it decides how everything else looks” as 3D letters, lit by one glowing lamp that casts their shadows.',
        caption: 'After sunset, the visitor moves the only lamp.',
      },
      {
        type: 'story',
        eyebrow: 'A SHOWROOM, NOT A GRID',
        title: 'All twelve lamps share one wall.',
        text: 'Filters work like light switches: choose a room, and only the lamps that suit it stay lit. A plain list with sorting is one click away for people who want it.',
        image: 'emberlund-lighting-store-shop.webp',
        alt: 'The Emberlund shop: switches for living room, bedroom, dining room and study above a wall of lamps, with only the matching lamps lit.',
        caption: 'Each switch lights the lamps that suit that room.',
      },
      {
        type: 'details',
        eyebrow: 'THE DETAILS',
        title: 'The same idea on every page.',
        text: 'From the lamp line-up to the product page, the light always comes first.',
        items: [
          {
            title: 'Twelve lamps in 3D',
            image: 'emberlund-lighting-store-lineup.webp',
            alt: 'Stråle, a sage-green desk lamp, shown in 3D in front of its name, with its price of £320 and three colour choices.',
          },
          {
            title: 'Four rooms you enter through a lamp',
            image: 'emberlund-lighting-store-rooms.webp',
            alt: 'The study seen through a round opening: a desk, a red desk lamp and a shelf in window light.',
          },
          {
            title: 'One lamp taken apart',
            image: 'emberlund-lighting-store-parts.webp',
            alt: 'The Svamp lamp separated into five labelled parts: shade, opal glass, steel collar, stem and weighted foot.',
          },
          {
            title: 'A product you can turn, with light you can make warmer or cooler',
            image: 'emberlund-lighting-store-product-3d.webp',
            alt: 'The Måne product page: a globe lamp on a brass base, with a dimmer and a colour-of-light slider below it.',
          },
          {
            title: 'On phones',
            image: 'emberlund-lighting-store-mobile.webp',
            alt: 'Four phone screens: the home page, the Stråle lamp, the dining room and the lamp wall with prices.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'HOW THE LIGHT WORKS',
        title: 'Light adds up, so the browser can mix it.',
        text: 'I photographed each lamp in 3D as the only light in the room. Light adds up, so the browser can lay those pictures together and show the right result for any combination of lamps.',
        diagram: 'light',
      },
      {
        type: 'checks',
        eyebrow: 'THE CHECKS',
        title: 'What I tested, and how.',
        text: 'These are the results of the tests I ran, with how each one was measured. They are not a full audit.',
        items: [
          {
            value: '100',
            label: 'Home page performance',
            text: 'Lighthouse mobile test on a local production build. The home page also scores 100 for accessibility, best practices and SEO.',
          },
          {
            value: '73',
            label: 'Showroom page performance',
            text: 'The same Lighthouse mobile test, on a machine without a graphics chip.',
          },
          {
            value: '0',
            label: 'Problems found by automated checks',
            text: 'Automated accessibility checks found no problems in evening or daylight mode.',
          },
          {
            value: 'Yes',
            label: 'Keyboard and reduced motion',
            text: 'Works with a keyboard, and has a calmer version for people who turn off motion.',
          },
        ],
        note: 'Automated checks catch many accessibility problems, but not all of them.',
      },
    ],
    services: [
      [
        'E-commerce development',
        'Online stores designed around how people shop.',
        '/ecommerce-development/',
      ],
      ['Landing pages', 'One page with one clear job.', '/landing-page-design/'],
      ['Website performance', 'Fast pages on real phones.', '/website-performance/'],
    ],
    guides: [
      'accessible-motion-design-reduced-motion',
      'ecommerce-product-page-specification-checklist',
      'why-hero-image-lcp-is-still-slow',
    ],
    cta: {
      eyebrow: 'START YOUR PROJECT',
      title: 'Want a website people remember? Let’s build yours.',
      text: 'Tell me what you sell and who it is for. I’ll reply with ideas for your website, a clear scope and a fixed price.',
      button: 'Get in touch',
      fit: [
        'Online stores and product brands',
        'Interactive and 3D ideas',
        'Brands that want to stand out',
        'Fast, accessible builds',
      ],
    },
  },
  {
    slug: 'hotel-website-design-example',
    client: 'Wrackney',
    industry: 'Concept hotel',
    accent: '#ffb454',
    accent2: '#0f5a5c',
    layout: 'split',
    concept: true,
    conceptNote:
      'Concept project. Wrackney is a made-up hotel on a made-up island: there was no client and there are no bookings. I designed the brand and built the site myself.',
    video: 'wrackney',
    code: 'https://github.com/pythonhero1/Wrackney',
    next: 'restaurant-website-design-example',
    seoTitle: 'Hotel Website Design Example: Wrackney Tidal Hotel',
    description:
      'An interactive hotel website design example: bring the tide up the window, explore four rooms and book around the sea. 3D and WebGL, with a video walkthrough.',
    title: 'Wrackney: hotel website design example',
    eyebrow: 'CONCEPT CASE STUDY · HOTEL WEBSITE DESIGN',
    h1: ['Hotel website design:', 'the sea comes up to your window.'],
    lead: 'Twice a day, the only road to this hotel goes under the sea. On the website, you bring the tide in yourself.',
    chips: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'WebGL', 'Blender'],
    facts: [
      ['Type', 'Concept project'],
      ['What I did', 'Brand and logo, web design, 3D, motion, sound, development'],
      ['Built with', 'Next.js, React, TypeScript, Tailwind CSS, WebGL, Blender'],
      ['In the hotel', 'Four rooms, one sea'],
    ],
    badges: ['Four rooms, one sea', 'Concept project'],
    url: 'https://wrackney.vercel.app/',
    domain: 'wrackney.vercel.app',
    live: {
      button: 'Visit the live site',
      tag: 'See it live',
      text: 'Open the Wrackney concept hotel in a new tab. The booking is a demo.',
    },
    image: 'wrackney-tidal-hotel-home.webp',
    alt: 'The Wrackney hotel website home page: the sea halfway up an arched bathroom window over the word Wrackney, with the heading “The sea comes up to your window”.',
    card: {
      title: 'A hotel where the sea comes up to your window',
      summary:
        'A concept website for a made-up hotel on a tidal island: pull the tide up the window, light four rooms, explore the island on a table and book around the sea.',
      challenge:
        'Hotel websites show a photo of a room and a box for your dates, but not what a night there feels like.',
      solution:
        'A site where the tide runs everything, built with Next.js, WebGL and rooms modelled in Blender.',
      stats: [
        { value: '4', label: 'rooms, one sea' },
        { value: '12h 25m', label: 'tide rhythm the site follows' },
        { value: '100', label: 'accessibility, Lighthouse mobile (home page)' },
      ],
      tags: ['Concept project', 'Next.js', 'WebGL'],
      proof: 'Concept project: a made-up hotel, designed and built end to end by me.',
    },
    sections: [
      {
        type: 'story',
        eyebrow: 'THE PROBLEM',
        title: 'You see the furniture, but not the night.',
        text: 'Most hotel websites show a photo of a room and a box for your dates. You see the furniture, but not what it feels like to stay the night. I wanted a site that puts you in the room before you book it.',
      },
      {
        type: 'story',
        eyebrow: 'THE IDEA',
        title: 'The tide runs everything.',
        text: 'Pull the handle and the sea climbs the window. The room turns from sunset to deep green, and a seal swims past. The same tide covers the road, fills the island and decides when guests can arrive.',
        image: 'wrackney-tidal-hotel-home.webp',
        alt: 'The Wrackney home page: a bathroom with an arched window, the sea halfway up the glass over the word Wrackney, and the heading “The sea comes up to your window”.',
        caption: 'The home page at sunset, with the tide halfway up the window.',
        gallery: [
          {
            image: 'wrackney-tidal-hotel-dark.webp',
            alt: 'The same room at high tide with the lamps off: the sea fills the whole window in deep green and the word Wrackney glows under the water.',
            caption: 'High tide, lamps off.',
            wide: true,
          },
        ],
        logo: {
          src: '/images/wrackney-logo.svg',
          alt: 'Wrackney logo',
          note: 'An amber sun going down into a teal sea.',
          width: 520,
          height: 120,
        },
      },
      {
        type: 'story',
        eyebrow: 'FOUR ROOMS, ONE SEA',
        title: 'Point at a room, and the lamps follow you.',
        text: 'Point at a room’s name. The lamps go down, and come up again in the next one. Scroll on, and one sea rises through all four windows as the clock runs from six to ten.',
        image: 'wrackney-tidal-hotel-rooms.webp',
        alt: 'The rooms page: the Pool Room with a green-tiled bath and two arched windows at sunset, above the names Causeway Room, Pool Room, Net Loft and Lamp Room.',
        caption: 'Choose a window: each name lights its own room.',
        gallery: [
          {
            image: 'wrackney-tidal-hotel-loft.webp',
            alt: 'The Net Loft: a bed under a sloping roof, with one round window looking west over the sea.',
            caption: 'The Net Loft: one round window, and nothing in it but west.',
          },
          {
            image: 'wrackney-tidal-hotel-four.webp',
            alt: 'Four room windows side by side at 8:30 pm, the same sea at the same height in each, with each room’s price and beds below.',
            caption: 'One evening, four windows, one sea.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'AN ISLAND ON A TABLE',
        title: 'The whole island fits in a tray.',
        text: 'The whole island is a stone model in a tray. You swing the lamp around it and pour in the tide. Then five close-ups rise over each other like waves.',
        gallery: [
          {
            image: 'wrackney-tidal-hotel-island.webp',
            alt: 'The island as a stone model in a tray of turquoise water, with labels for the lighthouse, the bathing huts, the tidal pool, the road and the rowing boat, and a high-water slider.',
            caption: 'Swing the lamp, then fill the tray.',
          },
          {
            image: 'wrackney-tidal-hotel-places.webp',
            alt: 'A close-up of four bathing huts on long legs below the cliff, lit from inside, with the heading “Four huts on long legs”.',
            caption: 'One of five close-ups: the bathing huts.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'GETTING THERE IS PART OF THE STAY',
        title: 'Watch the road disappear.',
        text: 'Move through one evening and watch the road disappear. Then travel the whole way over in a single long picture, from a parked red car to the front door, until the sea takes the road back.',
        gallery: [
          {
            image: 'wrackney-tidal-hotel-road.webp',
            alt: 'A cobbled causeway to the lit hotel and lighthouse at sunset, with lamps along the road and the heading “The road is open”.',
            caption: '6:00 pm: the road is open.',
          },
          {
            image: 'wrackney-tidal-hotel-night.webp',
            alt: 'The same view at night: the causeway is under water, the lamps reflect in the sea, and the heading reads “The sea has the road”.',
            caption: '1:00 am: the sea has the road.',
          },
          {
            image: 'wrackney-tidal-hotel-crossing.webp',
            alt: 'One long picture of the crossing at dusk: a church and a parked red car on the mainland, a row of lamps along the causeway and the hotel on its rock at the far end.',
            caption: 'The whole crossing in one long picture.',
            wide: true,
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'BOOKING AROUND THE SEA',
        title: 'Every day shows when the road is dry.',
        text: 'Every day in the calendar shows when the road is dry. The chosen room stays beside the form, with the sea at the height it will be on the evening you arrive. The booking is a demo: it works all the way through, but no room is reserved.',
        image: 'wrackney-tidal-hotel-book.webp',
        alt: 'The booking page: a January 2027 calendar where each day shows a small tide bar, beside the Lamp Room with the sea at its height for 6 pm on Saturday 9 January.',
        caption: 'The booking page is a demo.',
      },
      {
        type: 'details',
        eyebrow: 'THE DETAILS',
        title: 'Small moments, built with the same care.',
        text: 'The tide and the light carry through to the smallest pages.',
        items: [
          {
            title: 'Supper, found by the light of one lamp',
            image: 'wrackney-tidal-hotel-table.webp',
            alt: 'A dark wooden table seen from above, lit by one lamp: a bowl of mussels, a plate of fish and lemon, with the heading “Supper, by one lamp”.',
          },
          {
            title: 'On phones',
            image: 'wrackney-tidal-hotel-mobile.webp',
            alt: 'Four phone screens: the home page at high tide, the Causeway Room, the island on a table and the open road at 6 pm.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'HOW IT WORKS',
        title: 'Each light pictured once, and added together.',
        text: 'I built each room in 3D and pictured it once for every light in it. The browser adds those pictures together, so switching off a lamp takes its light off the walls. The sea, sky and fish are drawn live, and the colour of the water lights the room.',
        diagram: 'light',
      },
      {
        type: 'checks',
        eyebrow: 'THE CHECKS',
        title: 'What I tested, and how.',
        text: 'These are the results of the tests I ran, with how each one was measured. They are not a full audit.',
        items: [
          {
            value: '100',
            label: 'Accessibility, best practices and SEO',
            text: 'The home, Lamp Room and booking pages each score 100 in all three on Lighthouse’s mobile test, measured on a local production build.',
          },
          {
            value: '70',
            label: 'Home page performance',
            text: 'The same test gives 69 for the Lamp Room and booking pages. The test machine has no graphics chip, so it had to draw the sea without one.',
          },
          {
            value: '0',
            label: 'Movement while pages load',
            text: 'Nothing jumps while a page loads: measured movement was zero on nine page addresses, on phone and desktop sizes.',
          },
          {
            value: '0',
            label: 'Problems found by automated checks',
            text: 'Automated accessibility checks found no problems on phone and desktop sizes.',
          },
          {
            value: 'Yes',
            label: 'Keyboard and reduced motion',
            text: 'Works with a keyboard, and has a calmer version for people who turn off motion.',
          },
          {
            value: '12h 25m',
            label: 'The rhythm of the tide',
            text: 'The tide follows the real rhythm of about 12 hours 25 minutes. The times on the site are made up, not real tide times.',
          },
        ],
        note: 'Automated checks catch many accessibility problems, but not all of them.',
      },
    ],
    services: [
      ['Booking systems', 'Online booking that fits how you take guests.', '/booking-systems/'],
      [
        'Business website development',
        'A website built around what your visitors need.',
        '/business-website-development/',
      ],
      ['Website performance', 'Fast pages on real phones.', '/website-performance/'],
    ],
    guides: [
      'hotel-direct-booking-website-handoff',
      'accessible-motion-design-reduced-motion',
      'why-hero-image-lcp-is-still-slow',
    ],
    cta: {
      eyebrow: 'START YOUR PROJECT',
      title: 'Want a website people remember? Let’s build yours.',
      text: 'Tell me about your hotel, venue or business and who it is for. I’ll reply with ideas for your website, a clear scope and a fixed price.',
      button: 'Get in touch',
      fit: [
        'Hotels, venues and places to stay',
        'Interactive and 3D ideas',
        'Brands that want to stand out',
        'Fast, accessible builds',
      ],
    },
  },
  {
    slug: 'restaurant-website-design-example',
    client: 'Foldaway',
    industry: 'Concept restaurant',
    accent: '#d42714',
    accent2: '#2a1238',
    layout: 'split',
    concept: true,
    conceptNote:
      'Concept project. Foldaway is a made-up restaurant: there was no client and there are no bookings. I designed the brand and built the site myself.',
    video: 'foldaway',
    code: 'https://github.com/pythonhero1/foldaway',
    next: 'perfume-website-design-example',
    seoTitle: 'Restaurant Website Design Example: Foldaway Pop-Up Book',
    description:
      'A creative restaurant website design example built as a 3D pop-up book: turn the pages, read the seasonal menu and book a table. With a video walkthrough.',
    title: 'Foldaway: restaurant website design example',
    eyebrow: 'CONCEPT CASE STUDY · RESTAURANT WEBSITE DESIGN',
    h1: ['Restaurant website design:', 'dinner inside a pop-up book.'],
    lead: 'Dinner unfolds here. The whole website is one paper book, and every page stands up when you turn it.',
    chips: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'three.js'],
    facts: [
      ['Type', 'Concept project'],
      ['What I did', 'Brand and logo, illustration, web design, 3D, motion, development'],
      ['Built with', 'Next.js, React, TypeScript, Tailwind CSS, three.js'],
      ['In the book', 'Six pop-up pages'],
    ],
    badges: ['Six pop-up pages', 'Concept project'],
    url: 'https://foldaway-psi.vercel.app/',
    domain: 'foldaway-psi.vercel.app',
    live: {
      button: 'Visit the live site',
      tag: 'See it live',
      text: 'Open the Foldaway concept restaurant in a new tab. The booking is a demo.',
    },
    image: 'foldaway-pop-up-restaurant-home.webp',
    alt: 'The Foldaway restaurant website home page: an open 3D pop-up book on yellow, with a red paper restaurant, striped awnings and a street of paper houses.',
    card: {
      title: 'A restaurant inside a pop-up book',
      summary:
        'A concept website for a made-up restaurant, built as one paper pop-up book: turn the pages, change the season, set out a menu and book a paper table.',
      challenge: 'Restaurant websites give you a photo of a plate, a PDF menu and a phone number.',
      solution:
        'One paper book that folds and stands up as you scroll, built with Next.js and three.js.',
      stats: [
        { value: '6', label: 'pop-up pages in one book' },
        { value: '0.8s', label: 'main words on screen, Lighthouse mobile' },
        { value: '100', label: 'accessibility, Lighthouse mobile (home page)' },
      ],
      tags: ['Concept project', 'Next.js', 'three.js'],
      proof: 'Concept project: a made-up restaurant, designed and built end to end by me.',
    },
    sections: [
      {
        type: 'story',
        eyebrow: 'THE PROBLEM',
        title: 'A photo of a plate is not a night out.',
        text: 'Most restaurant websites give you a photo of a plate, a PDF menu and a phone number. Eating out is more fun than that. I wanted a site you would play with before you were even hungry.',
      },
      {
        type: 'story',
        eyebrow: 'THE IDEA',
        title: 'One book, from the street to the stage.',
        text: 'Scroll and the pages turn. A street, a table, a kitchen, a garden, a dining room and a stage fold flat and stand up again. Then the book closes on its back cover.',
        image: 'foldaway-pop-up-restaurant-home.webp',
        alt: 'The Foldaway home page: an open pop-up book on a yellow background, with a red paper restaurant, striped awnings and the word Foldaway standing up from a street of paper houses.',
        caption: 'The street: the first page of the book.',
        gallery: [
          {
            image: 'foldaway-pop-up-restaurant-turn.webp',
            alt: 'The book halfway through a page turn: the checked tablecloth page stands upright as the orange-tiled kitchen page opens behind it.',
            caption: 'The table folding away as the kitchen appears.',
            wide: true,
          },
        ],
        logo: {
          src: '/images/foldaway-logo.svg',
          alt: 'Foldaway logo',
          note: 'A red folded card with a white band, standing on its fold.',
          width: 520,
          height: 120,
        },
      },
      {
        type: 'story',
        eyebrow: 'FOUR SEASONS AND AN EVENING',
        title: 'Pull a tab, and the whole book is repainted.',
        text: 'Pull a tab and everything is repainted: trees, rooftops, sky and the colour of the site itself. Press Evening and the windows light up.',
        image: 'foldaway-pop-up-restaurant-evening.webp',
        alt: 'The same street on a winter evening: snow on the roofs, a moon and stars over the book, the restaurant windows glowing and the page now deep blue.',
        caption: 'Winter, in the evening.',
      },
      {
        type: 'story',
        eyebrow: 'A MENU YOU CAN SET OUT',
        title: 'Choose a dish, and it pops up on the table.',
        text: 'Choose a starter, a main and a pudding. Each one pops up on the tablecloth and the bill adds itself up. The crab is very pleased to see you.',
        gallery: [
          {
            image: 'foldaway-pop-up-restaurant-table.webp',
            alt: 'A blue checked tablecloth in a pop-up book with a smiling paper crab on toast, a whole sea bream and a slice of chocolate cake, under the heading “Fold up your supper”.',
            caption: 'Three dishes chosen, and the bill below.',
          },
          {
            image: 'foldaway-pop-up-restaurant-menu.webp',
            alt: 'The menu page: three paper starters, smoked tomato soup, beetroot parcels and crab on toast, each with a price and a button to put it on the table.',
            caption: 'The full menu, with each dish in paper.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'A KITCHEN AND A GARDEN TO PLAY WITH',
        title: 'Lift the lids, then turn the year.',
        text: 'Open the oven, lift the lids and spin the spice wheel. Slide through the year and the garden changes what it grows.',
        gallery: [
          {
            image: 'foldaway-pop-up-restaurant-kitchen.webp',
            alt: 'A paper kitchen with an orange-tiled floor: steaming pots, a mushroom pie coming out of an open oven, a spice wheel, a cook and a black cat with a fish.',
            caption: 'Lift every lid.',
          },
          {
            image: 'foldaway-pop-up-restaurant-garden.webp',
            alt: 'A paper garden in October around a glasshouse: pumpkins, beetroot, mushrooms and sweetcorn in raised beds, a scarecrow and a slider set to October.',
            caption: 'October in the garden.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'BOOKING A PAPER TABLE',
        title: 'Your name appears on a card in the room.',
        text: 'Full tables already have people at them. Pick a free one, type your name, and it appears on a card in the room. The booking is a demo: it works all the way through, but no table is reserved.',
        image: 'foldaway-pop-up-restaurant-book.webp',
        alt: 'The booking page: a paper dining room with round tables, one showing the name Robin on a card, beside buttons to choose the number of guests, the day, the time and the table.',
        caption: 'The booking page is a demo.',
      },
      {
        type: 'details',
        eyebrow: 'THE DETAILS',
        title: 'The same paper, all the way down.',
        text: 'Every page goes on below the book, with the same paper food and the people who cook it. The people and their lines are part of the made-up story.',
        items: [
          {
            title: 'The people who work there, on a paper stage',
            image: 'foldaway-pop-up-restaurant-people.webp',
            alt: 'Five paper characters on a striped pop-up stage with red curtains: a cook with a frying pan, a baker with bread, a host in a bow tie, a gardener with a carrot and a pastry cook with a jelly.',
          },
          {
            title: 'Each of them, larger, further down the page',
            image: 'foldaway-pop-up-restaurant-cast.webp',
            alt: 'A large paper cut-out of the cook, Ada Pell, holding a frying pan on a yellow band, with her name and her job, running the stove.',
          },
          {
            title: 'On phones',
            image: 'foldaway-pop-up-restaurant-mobile.webp',
            alt: 'Four phone screens: the street, the menu table with dish buttons, the garden in January under snow and the booking page.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'HOW IT WORKS',
        title: 'Opening the page is what lifts it.',
        text: 'A real pop-up has no motor. Opening the page is what lifts it. This book works the same way: it takes the angle between two pages and works out where every wall, tree and pie must be. Every piece is a flat shape drawn in code and given the thickness of card, so the shadows between the layers are real.',
        image: 'foldaway-pop-up-restaurant-layers.webp',
        alt: 'A paper mushroom pie seen from the side, made of separate flat pieces of card: the crust, the filling, the dish, the plate and two curls of steam, each with its own thickness.',
        caption: 'A pie from the kitchen: flat pieces, each with the thickness of card.',
        cutout: true,
      },
      {
        type: 'checks',
        eyebrow: 'THE CHECKS',
        title: 'What I tested, and how.',
        text: 'These are the results of the tests I ran, with how each one was measured. They are not a full audit.',
        items: [
          {
            value: '100',
            label: 'Accessibility, best practices and SEO',
            text: 'The home, menu and booking pages each score 100 in all three on Lighthouse’s mobile test, measured on a local production build.',
          },
          {
            value: '0.8s',
            label: 'Main words on screen',
            text: 'On the same test, the main words appear on screen in 0.8 seconds.',
          },
          {
            value: '0',
            label: 'Movement while pages load',
            text: 'On the same test, nothing on those three pages moves as they load.',
          },
          {
            value: '61',
            label: 'Home page performance',
            text: 'The same test gives 60 for the menu and 61 for the booking page. The test machine has no graphics chip, so it had to draw the book without one.',
          },
          {
            value: '0',
            label: 'Problems found by automated checks',
            text: 'Automated accessibility checks found no problems on seven pages, at phone and desktop sizes.',
          },
          {
            value: 'Yes',
            label: 'Keyboard, reduced motion and no 3D',
            text: 'Everything in the picture can also be done with ordinary buttons and a keyboard. There is a calmer version for people who turn off motion, and still pictures for browsers without 3D graphics.',
          },
        ],
        note: 'Automated checks catch many accessibility problems, but not all of them.',
      },
    ],
    services: [
      [
        'Business website development',
        'A website built around what your visitors need.',
        '/business-website-development/',
      ],
      ['Booking systems', 'Online booking that fits how you take guests.', '/booking-systems/'],
      ['Landing page design', 'One page that people want to play with.', '/landing-page-design/'],
    ],
    guides: [
      'restaurant-menu-website-mobile',
      'accessible-motion-design-reduced-motion',
      'why-hero-image-lcp-is-still-slow',
    ],
    cta: {
      eyebrow: 'START YOUR PROJECT',
      title: 'Want a website people remember? Let’s build yours.',
      text: 'Tell me about your restaurant, café or business and who it is for. I’ll reply with ideas for your website, a clear scope and a fixed price.',
      button: 'Get in touch',
      fit: [
        'Restaurants, cafés and venues',
        'Interactive and 3D ideas',
        'Brands that want to stand out',
        'Fast, accessible builds',
      ],
    },
  },
  {
    slug: 'perfume-website-design-example',
    client: 'Dropwise',
    industry: 'Concept perfume house',
    accent: '#c41740',
    accent2: '#2b2fc4',
    layout: 'split',
    concept: true,
    conceptNote:
      'Concept project. Dropwise is a made-up perfume house: there was no client, and the perfumes cannot be bought. I designed the brand and the bottles, and built the site myself.',
    video: 'dropwise',
    code: 'https://github.com/pythonhero1/dropwise',
    next: 'dashboard-design-examples',
    seoTitle: 'Perfume Website Design Example: Dropwise Scent Mixer',
    description:
      'A perfume website design example where shoppers mix three notes into a bottle as glowing ink they can stir. 3D and WebGL build, with a video walkthrough.',
    title: 'Dropwise: perfume website design example',
    eyebrow: 'CONCEPT CASE STUDY · PERFUME WEBSITE DESIGN',
    h1: ['Perfume website design:', 'mix a scent you can see.'],
    lead: 'Pick three notes and they pour into a glass bottle as glowing ink. Light ones rise, heavy ones sink, and you can stir them yourself.',
    chips: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'WebGL', 'Blender'],
    facts: [
      ['Type', 'Concept project'],
      ['What I did', 'Brand and logo, bottle design, web design, 3D, motion, development'],
      ['Built with', 'Next.js, React, TypeScript, Tailwind CSS, WebGL, Blender'],
      ['On the shelf', 'Twelve inks, three bottles'],
    ],
    badges: ['Twelve inks, three bottles', 'Concept project'],
    url: 'https://dropwise-sigma.vercel.app/',
    domain: 'dropwise-sigma.vercel.app',
    live: {
      button: 'Visit the live site',
      tag: 'See it live',
      text: 'Open the Dropwise concept perfume house in a new tab. The basket and checkout are a demo.',
    },
    image: 'dropwise-perfume-house-home.webp',
    alt: 'The Dropwise perfume website: a glass bottle on deep red with pink, blue and amber ink swirling inside, beside twelve scent note buttons for mixing a fragrance.',
    card: {
      title: 'A perfume you can see',
      summary:
        'A concept website for a made-up perfume house: pick three notes and they pour into a glass bottle as glowing ink you can stir, name and watch through a day of wearing.',
      challenge:
        'You can’t smell a website, so perfume sites show a bottle, a famous face and a list of ingredients.',
      solution:
        'Every note becomes a coloured ink in a live liquid simulation, seen through glass modelled in Blender.',
      stats: [
        { value: '12', label: 'inks on the shelf' },
        { value: '0.8s', label: 'main words on screen, Lighthouse mobile' },
        { value: '100', label: 'accessibility, Lighthouse mobile (home page)' },
      ],
      tags: ['Concept project', 'Next.js', 'WebGL'],
      proof: 'Concept project: a made-up perfume house, designed and built end to end by me.',
    },
    sections: [
      {
        type: 'story',
        eyebrow: 'THE PROBLEM',
        title: 'You can’t smell a website.',
        text: 'You can’t smell a website. So most perfume sites show a bottle, a famous face and a list of ingredients, and leave you to guess. I wanted people to understand a scent by looking at it and playing with it.',
      },
      {
        type: 'story',
        eyebrow: 'THE IDEA',
        title: 'Scent as ink.',
        text: 'Every note is a coloured ink with its own weight. The colour of the heart note fills the whole room. Name your mix, and the name is engraved on the glass.',
        image: 'dropwise-perfume-house-home.webp',
        alt: 'The Dropwise home page: a square glass bottle on a deep red background, with pink, blue and amber ink swirling inside its round window, the name Red Weather engraved on the glass and twelve coloured note buttons beside it.',
        caption: 'Three notes chosen, and the name Red Weather engraved on the glass.',
        logo: {
          src: '/images/dropwise-logo.svg',
          alt: 'Dropwise logo',
          note: 'A white drop with dark ink moving inside it.',
          width: 520,
          height: 120,
        },
      },
      {
        type: 'story',
        eyebrow: 'A DAY OF WEARING IT',
        title: 'The bottle changes through the day.',
        text: 'Perfume changes through the day, so the bottle does too. Scroll from morning to night and the first note fades, the heart opens and the last one stays.',
        image: 'dropwise-perfume-house-day.webp',
        alt: 'The same bottle at 1:30 pm: the blue top note has faded and pink rose ink fills the glass, beside the heading “Then rose opens” and a coloured band showing how each note rises and falls through the day.',
        caption: '1:30 pm: the first note has faded and the heart opens.',
      },
      {
        type: 'story',
        eyebrow: 'TWELVE INKS ON A SHELF',
        title: 'Point at a flask, and its colour fills the room.',
        text: 'Twelve flasks, each with its own moving ink. Point at one and its colour fills the room. Not sure what you like? Search by feeling.',
        gallery: [
          {
            image: 'dropwise-perfume-house-shelf.webp',
            alt: 'Twelve round glass flasks on three dark shelves, each glowing with its own coloured ink, labelled from bergamot and pink pepper at the top to amber, vetiver, smoke and cedar at the bottom.',
            caption: 'Twelve inks, light on top and heavy below.',
          },
          {
            image: 'dropwise-perfume-house-note.webp',
            alt: 'The page for the note Smoke: white and grey ink drifting in a tall bottle on a red background, with the line “A coat the day after a bonfire” and buttons to drop another note in with it.',
            caption: 'Each note has its own page.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'THE MIXING ROOM',
        title: 'Count the drops, then choose the glass.',
        text: 'Count the drops, change the glass, and choose a size. A short link lets someone else open exactly the same mix.',
        image: 'dropwise-perfume-house-mix.webp',
        alt: 'The mixing room on a deep blue background: a tall bottle named Blue Hour with red and blue ink, three rows of note buttons with a slider for the number of drops, and a band showing how the mix wears.',
        caption: 'The mixing room.',
        gallery: [
          {
            image: 'dropwise-perfume-house-glass.webp',
            alt: 'Three glass bottles holding the same pink and blue ink, side by side on a red background: a tall cylinder, a square block with a round window and a low, wide bottle with a long black stopper.',
            caption: 'Three bottles: Column, Slab and Pebble.',
            wide: true,
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'SIX PERFUMES, ALREADY MIXED',
        title: 'Six mixes, each with its own colours and story.',
        text: 'Each one has its own colours, its own story and a chart of how it wears.',
        gallery: [
          {
            image: 'dropwise-perfume-house-six.webp',
            alt: 'A list of six perfume names, from Red Weather to Slow Fire, with Fig Hour chosen and its low, wide bottle glowing green on an amber background.',
            caption: 'Point at a name, and the room changes colour.',
          },
          {
            image: 'dropwise-perfume-house-perfume.webp',
            alt: 'The Night Bus perfume page: a square bottle with red and blue ink on a blue background, its three notes with the number of drops of each and a chart of how it wears through the day.',
            caption: 'Night Bus, with its notes and how it wears.',
          },
        ],
      },
      {
        type: 'details',
        eyebrow: 'THE DETAILS',
        title: 'The same ink, all the way through.',
        text: 'Every page keeps the glass and the moving ink. The basket and checkout are a demo: they work all the way through, but nothing is sold.',
        items: [
          {
            title: 'How a perfume is built, one layer at a time',
            image: 'dropwise-perfume-house-house.webp',
            alt: 'A square bottle on a red background holding only golden base-note ink, beside the heading “Heavy goes in first”.',
          },
          {
            title: 'The six bottles as a gallery',
            image: 'dropwise-perfume-house-pictures.webp',
            alt: 'A grid of perfume bottles, each on its own coloured background with swirling ink, named Red Weather, Glasshouse and Night Bus along the top row.',
          },
          {
            title: 'On phones',
            image: 'dropwise-perfume-house-mobile.webp',
            alt: 'Four phone screens: the home page with note buttons, the notes shelf with feelings to search by, the six perfumes and the mixing room.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'HOW IT WORKS',
        title: 'Live ink, seen through glass.',
        text: 'The ink is a real liquid simulation, running live in the browser. The glass was modelled in 3D and rendered ahead of time as a kind of map: for every point on the bottle, it records which part of the liquid you would see through it. The browser looks at the moving ink through that map, so the colours bend in the rim, shine in the stopper and glow on the table.',
        gallery: [
          {
            image: 'dropwise-perfume-house-bottle-glasshouse.webp',
            alt: 'The Glasshouse perfume in the tall Column bottle: yellow and green ink seen through the curved glass on a blue background.',
            caption: 'Column',
          },
          {
            image: 'dropwise-perfume-house-bottle-night-bus.webp',
            alt: 'The Night Bus perfume in the square Slab bottle: blue and coral ink bending around the edge of its round window, with a glow on the table below.',
            caption: 'Slab',
          },
          {
            image: 'dropwise-perfume-house-bottle-fig-hour.webp',
            alt: 'The Fig Hour perfume in the low, wide Pebble bottle with a long black stopper: green and cream ink glowing through the glass.',
            caption: 'Pebble',
          },
        ],
      },
      {
        type: 'checks',
        eyebrow: 'THE CHECKS',
        title: 'What I tested, and how.',
        text: 'These are the results of the tests I ran, with how each one was measured. They are not a full audit.',
        items: [
          {
            value: '100',
            label: 'Accessibility, best practices and SEO',
            text: 'The home, mixing room and notes pages each score 100 in all three on Lighthouse’s mobile test, measured on a local production build.',
          },
          {
            value: '0.8s',
            label: 'Main words on screen',
            text: 'On the same test, the main words appear on screen in 0.8 seconds.',
          },
          {
            value: '0',
            label: 'Movement while pages load',
            text: 'On the same test, nothing on those three pages moves as they load.',
          },
          {
            value: '60',
            label: 'Performance on the same test',
            text: 'Each of the three pages scores 60. The test machine has no graphics chip, so it had to work out the liquid without one.',
          },
          {
            value: '0',
            label: 'Problems found by automated checks',
            text: 'Automated accessibility checks found no problems on eight pages, at phone and desktop sizes.',
          },
          {
            value: 'Yes',
            label: 'Keyboard, reduced motion and no 3D',
            text: 'Mixing, wearing and ordering all work with ordinary buttons, sliders and a keyboard. There is a still version for people who turn off motion, and still pictures for browsers without 3D graphics.',
          },
        ],
        note: 'Automated checks catch many accessibility problems, but not all of them.',
      },
    ],
    services: [
      ['E-commerce development', 'An online store people enjoy using.', '/ecommerce-development/'],
      ['Landing page design', 'One page that people want to play with.', '/landing-page-design/'],
      ['Website performance', 'Fast pages on real phones.', '/website-performance/'],
    ],
    guides: [
      'ecommerce-product-page-specification-checklist',
      'accessible-motion-design-reduced-motion',
      'why-hero-image-lcp-is-still-slow',
    ],
    cta: {
      eyebrow: 'START YOUR PROJECT',
      title: 'Want a website people remember? Let’s build yours.',
      text: 'Tell me about your brand, your products and who they are for. I’ll reply with ideas for your website, a clear scope and a fixed price.',
      button: 'Get in touch',
      fit: [
        'Beauty, fragrance and product brands',
        'Interactive and 3D ideas',
        'Brands that want to stand out',
        'Fast, accessible builds',
      ],
    },
  },
  {
    slug: 'dashboard-design-examples',
    client: 'Wholehouse',
    industry: 'Concept dashboard app',
    accent: '#0f766e',
    accent2: '#5b3fd6',
    layout: 'split',
    concept: true,
    conceptNote:
      'Concept project. Every business, person and figure in Wholehouse is made up: there was no client, and the numbers in the dashboards are samples. I designed and built the app myself.',
    video: 'wholehouse',
    next: 'food-delivery-app-design-example',
    seoTitle: 'Dashboard Design Examples: 10 Business Dashboards in One App',
    description:
      'Ten dashboard design examples in one app, from a hospital to an online shop, with hand-drawn charts and one shared layout. Built in Next.js, with a video walkthrough.',
    title: 'Wholehouse: dashboard design examples',
    eyebrow: 'CONCEPT CASE STUDY · DASHBOARD DESIGN',
    h1: ['Dashboard design examples:', 'ten businesses in one app.'],
    lead: 'A hospital, a record label, an online shop and seven more. Ten businesses, ten dashboards, one app that feels the same to use wherever you are.',
    chips: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    facts: [
      ['Type', 'Concept project'],
      ['What I did', 'Product design, interface design, charts, motion, development'],
      ['Built with', 'Next.js, React, TypeScript, Tailwind CSS'],
      ['Inside', 'Ten dashboards in one frame'],
    ],
    badges: ['Ten dashboards, one frame', 'Concept project'],
    url: 'https://wholehouse.vercel.app/',
    domain: 'wholehouse.vercel.app',
    live: {
      button: 'Visit the live site',
      tag: 'See it live',
      text: 'Open the Wholehouse concept app in a new tab. Changes you make stay in your own browser.',
      noun: 'app',
    },
    image: 'wholehouse-business-dashboards-poster.webp',
    alt: 'Wholehouse business dashboard designs: tilted screens of the analytics, online shop, general, hospital, music, university and social media dashboards in one app.',
    card: {
      title: 'Ten business dashboards in one app',
      summary:
        'A concept app with ten dashboards, from a hospital to a record label, in one frame: things you can do rather than only look at, and a real page behind every menu item.',
      challenge: 'Most dashboards are a wall of charts with menus that lead nowhere.',
      solution:
        'Ten businesses designed again from the start, each with its own colour, menu and tools inside one shared frame.',
      stats: [
        { value: '10', label: 'dashboards in one app' },
        { value: '0.9s', label: 'first words on screen, Lighthouse mobile' },
        { value: '100', label: 'accessibility, Lighthouse mobile (five pages)' },
      ],
      tags: ['Concept project', 'Next.js', 'Dashboards'],
      proof: 'Concept project: ten made-up businesses, designed and built end to end by me.',
    },
    sections: [
      {
        type: 'story',
        eyebrow: 'THE PROBLEM',
        title: 'Most dashboards are a wall of charts.',
        text: 'Most dashboards are a wall of charts. They look busy, but the menus lead nowhere and nothing on the page answers the question you came with. I took the ten areas a classic admin template covers and designed each one again from the start.',
      },
      {
        type: 'story',
        eyebrow: 'ONE FRAME, TEN CHARACTERS',
        title: 'Learn one, and you know them all.',
        text: 'Every business gets its own colour, its own menu and the tools its people need. The frame around them never changes, so learning one means knowing them all.',
        gallery: [
          {
            image: 'wholehouse-business-dashboards-dashboards.webp',
            alt: 'Eight of the dashboards side by side, each with its own sidebar colour: general in slate, analytics in blue, music in purple, social media in red, freelance in magenta, university in rust, online shop in teal blue and blog in olive.',
            caption: 'Eight of the ten dashboards, each in its own colour.',
          },
          {
            image: 'wholehouse-business-dashboards-hospital.webp',
            alt: 'The hospital dashboard in green: patients seen, beds taken, medicines given and lab tests, a chart of patients in and out, and a plan of the beds in each ward.',
            caption: 'The hospital, with its beds ward by ward.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'THINGS YOU CAN DO',
        title: 'Not only things to look at.',
        text: 'Point at a bed to see who is in it. Send them home and the bed is free. Drag a deal to Won and the money moves with it. Every change can be undone.',
        gallery: [
          {
            image: 'wholehouse-business-dashboards-crm.webp',
            alt: 'The sales dashboard in green: a board of deals in four columns, New, Talking, Quoted and Won, with the total for each column and an arrow on every card to move it along.',
            caption: 'Drag a deal, or use its arrow.',
          },
          {
            image: 'wholehouse-business-dashboards-form.webp',
            alt: 'The hospital’s patient list with a New patient panel open on the right, asking for name, age, ward, bed, doctor, reason, arrival date, recovery and state.',
            caption: 'Adding a patient.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'A REAL PAGE BEHIND EVERY MENU ITEM',
        title: 'Every link goes somewhere.',
        text: 'Tables, boards, a calendar, mail, invoices, a ward plan and a live page. Reports are written as a sentence: show me the total worth of deals by stage.',
        image: 'wholehouse-business-dashboards-pages.webp',
        alt: 'Six pages from different dashboards: the hospital ward plan, a month calendar, an invoice, an album gallery, a social media activity feed and a board of blog posts.',
        caption: 'A ward plan, a calendar, an invoice, albums, a feed and a board.',
        cutout: true,
      },
      {
        type: 'story',
        eyebrow: 'PICTURES WHERE THEY HELP',
        title: 'Spot it by sight, not by name.',
        text: 'Albums, products, stories and people are easier to spot by sight than by name, so lists can turn into pictures.',
        gallery: [
          {
            image: 'wholehouse-business-dashboards-products.webp',
            alt: 'The online shop’s products as pictures: a desk lamp, a tea set, a wool throw, a notebook and a mirror, each with its category and price, above a chart of products by category.',
            caption: 'Products.',
          },
          {
            image: 'wholehouse-business-dashboards-artists.webp',
            alt: 'The record label’s artists as pictures of microphones, instruments and stages, each with a made-up artist name, genre and city.',
            caption: 'Artists.',
          },
          {
            image: 'wholehouse-business-dashboards-posts.webp',
            alt: 'The blog’s posts on a board in four columns, Idea, Draft, Scheduled and Published, each post with a picture, its writer and its readers this week.',
            caption: 'Stories on a board.',
            newRow: true,
          },
          {
            image: 'wholehouse-business-dashboards-social.webp',
            alt: 'The social media dashboard’s most liked posts as pictures of a city skyline, a cabin in a forest, a mountain walk and a wall of books, above a chart of the best time to post.',
            caption: 'Most liked posts.',
          },
        ],
      },
      {
        type: 'details',
        eyebrow: 'THE DETAILS',
        title: 'Day or night, desk or phone.',
        text: 'Every dashboard works in dark colours and on phones. Changes you make are kept only in your own browser.',
        items: [
          {
            title: 'Every dashboard in dark colours',
            image: 'wholehouse-business-dashboards-dark.webp',
            alt: 'The online shop dashboard in dark colours: sales, orders, visits that buy and refunds, a chart of sales and a list of orders coming in.',
          },
          {
            title: 'On phones',
            image: 'wholehouse-business-dashboards-mobile.webp',
            alt: 'Four phone screens: the analytics dashboard, the music dashboard in dark colours, a social media activity feed and the university dashboard’s menu.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'HOW IT WORKS',
        title: 'One set of figures, so the numbers agree.',
        text: 'Every total, change and chart on a dashboard is worked out from the same daily figures, so the numbers always agree. The charts are drawn from scratch, with no chart library, and can be read with a pointer, a finger or the arrow keys.',
      },
      {
        type: 'checks',
        eyebrow: 'THE CHECKS',
        title: 'What I tested, and how.',
        text: 'These are the results of the tests I ran, with how each one was measured. They are not a full audit.',
        items: [
          {
            value: '100',
            label: 'Accessibility, best practices and SEO',
            text: 'Five pages were measured with Lighthouse’s mobile test, on a local production build. All five scored 100 in all three.',
          },
          {
            value: '86–100',
            label: 'Performance on the same test',
            text: 'Patients 100, products 99, hospital dashboard 93, social media dashboard 92 and analytics dashboard 86.',
          },
          {
            value: '0.9s',
            label: 'First words on screen',
            text: 'On the same test, the first words appeared within 0.9 seconds on those pages.',
          },
          {
            value: '0',
            label: 'Movement while pages load',
            text: 'On the same test, nothing on those pages moved as they loaded.',
          },
          {
            value: '0',
            label: 'Problems found by automated checks',
            text: 'Automated accessibility checks found no problems on all ten dashboards and on one page of every kind, in light and dark, at phone and desktop sizes.',
          },
        ],
        note: 'Automated checks catch many accessibility problems, but not all of them.',
      },
    ],
    services: [
      [
        'Analytics dashboards',
        'Dashboards that answer the question you came with.',
        '/analytics-dashboards/',
      ],
      ['Client portals', 'Pages your customers and staff actually use.', '/client-portals/'],
      ['Website performance', 'Fast pages on real phones.', '/website-performance/'],
    ],
    guides: [
      'how-to-design-useful-empty-and-loading-states',
      'how-to-test-navigation-labels-before-designing-menus',
      'small-business-website-accessibility-check',
    ],
    cta: {
      eyebrow: 'START YOUR PROJECT',
      title: 'Need a dashboard people enjoy using? Let’s build it.',
      text: 'Tell me about your business, your people and the questions they need answered. I’ll reply with ideas for your dashboard, a clear scope and a fixed price.',
      button: 'Get in touch',
      fit: [
        'Admin panels and internal tools',
        'Reports and charts people can read',
        'Teams that juggle many tools',
        'Fast, accessible builds',
      ],
    },
  },
  {
    slug: 'food-delivery-app-design-example',
    client: 'Hotfoot',
    industry: 'Concept food delivery app',
    accent: '#d9361a',
    accent2: '#e0a400',
    layout: 'split',
    concept: true,
    conceptNote:
      'Concept project. The Hotfoot brand, town, restaurants, riders, prices and reviews are made up: there was no client, and nothing is charged or delivered. I designed and built the web app myself.',
    video: 'hotfoot',
    code: 'https://github.com/pythonhero1/hotfoot',
    plainShots: true,
    next: 'fashion-app-design-example',
    seoTitle: 'Food Delivery App Design Example: Hotfoot Case Study',
    description:
      'A food delivery app design example: spin a table of dishes to choose, build a basket like a paper ticket and track the rider on a live map. With a video walkthrough.',
    title: 'Hotfoot: food delivery app design example',
    eyebrow: 'CONCEPT CASE STUDY · FOOD DELIVERY APP DESIGN',
    h1: ['Food delivery app design:', 'order dinner by spinning the table.'],
    lead: 'Eight plates on a turning table. Spin it, stop on what you fancy, and the restaurants nearby come up.',
    chips: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    facts: [
      ['Type', 'Concept project'],
      ['What I did', 'Product design, interface design, motion, development'],
      ['Built with', 'Next.js, React, TypeScript, Tailwind CSS'],
      ['Opens in', 'Any browser, and on a phone’s home screen'],
    ],
    badges: ['Eight plates on a table', 'Concept project'],
    url: 'https://hotfoot-lac.vercel.app/',
    domain: 'hotfoot-lac.vercel.app',
    live: {
      button: 'Open the app',
      tag: 'Try it',
      text: 'Open the Hotfoot concept web app in a new tab. Payment is pretend and nothing is delivered.',
      hint: 'On a computer, scan the code on the page to open it on your phone.',
      noun: 'app',
    },
    image: 'hotfoot-food-delivery-app-poster.webp',
    alt: 'The Hotfoot food delivery app design: a phone showing “Spin the table” with a bowl of prawn ramen, surrounded by plates of pasta, pizza, tacos and curry.',
    card: {
      title: 'A food delivery app you order from by spinning the table',
      summary:
        'A concept web app that opens on the food, not a list of restaurants: spin a table of dishes, build a basket that works like a paper ticket and follow the rider home on a live map.',
      challenge:
        'Food apps start with a long list of restaurants, but people start with a craving.',
      solution:
        'A turning table of dishes, with the basket, deals, tracking and address all built around it.',
      stats: [
        { value: '8', label: 'plates on the table' },
        { value: '0.8s', label: 'first content on screen, Lighthouse mobile' },
        { value: '100', label: 'accessibility, Lighthouse mobile (five pages)' },
      ],
      tags: ['Concept project', 'Next.js', 'Web app'],
      proof: 'Concept project: a made-up delivery app, designed and built end to end by me.',
    },
    sections: [
      {
        type: 'story',
        eyebrow: 'THE IDEA',
        title: 'Start with the craving.',
        text: 'Most food apps start with a long list of restaurants. People usually start with a craving. So Hotfoot opens on the food, laid out on a table you can turn with your thumb.',
        image: 'hotfoot-food-delivery-app-spin.webp',
        alt: 'Three phones showing “Spin the table” with a different dish at the front of each: noodles, tacos and pasta, and the restaurants that serve it listed underneath.',
        caption: 'Stop on noodles, tacos or pasta, and the places nearby come up.',
      },
      {
        type: 'story',
        eyebrow: 'THE PLATE COMES TO YOU',
        title: 'Tap a dish, and the plate grows.',
        text: 'Tap a dish and its small plate grows into the big one. Choose how hot it is, add an egg and leave a note for the kitchen.',
        image: 'hotfoot-food-delivery-app-dish.webp',
        alt: 'Two phones on a yellow background: a restaurant page with a list of ramen bowls, and the prawn ramen page with a large bowl, a choice of how hot it is and extras such as a soft egg.',
        caption: 'From the menu to the dish.',
      },
      {
        type: 'story',
        eyebrow: 'A BASKET THAT FEELS LIKE A TICKET',
        title: 'Slide to order, and it tears off.',
        text: 'The basket is a paper ticket, with a promo code, a tip and the total. Slide to order and it tears off. Deals work the same way.',
        gallery: [
          {
            image: 'hotfoot-food-delivery-app-basket.webp',
            alt: 'Two phones showing the basket as a paper ticket with two dishes, the address, payment, a promo code and a tip for the rider, and a panel of promo codes to choose from.',
            caption: 'The basket, and its promo codes.',
          },
          {
            image: 'hotfoot-food-delivery-app-deals.webp',
            alt: 'Two phones on a pink and yellow background: a list of deals shaped like tickets, and the Two pizzas deal with a large pizza and a button to tear it off and add it.',
            caption: 'Deals are tickets too.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'FOLLOW IT HOME',
        title: 'Watch the rider come to you.',
        text: 'The rider takes the shortest way along the town’s own roads while the map closes in on your door. You can send them a message, or cancel before the kitchen starts.',
        image: 'hotfoot-food-delivery-app-track.webp',
        alt: 'Three phones showing the delivery on a map: 24 minutes while the food cooks, 9 minutes with the rider on the way, and a message thread with the rider.',
        caption: 'From the stove to your door.',
      },
      {
        type: 'story',
        eyebrow: 'YOUR DOOR, ON THE MAP',
        title: 'Slide the map, and the address follows.',
        text: 'Slide the map under the pin, and the street and number follow. Delivery fees and times depend on the distance.',
        image: 'hotfoot-food-delivery-app-address.webp',
        alt: 'Two phones on a green background: a map with a pin and the address 14 Quay Street underneath, and a Deliver to panel for choosing between a home and a work address.',
        caption: 'Picking a door on the map.',
      },
      {
        type: 'details',
        eyebrow: 'EVERYTHING AROUND IT',
        title: 'The rest of a delivery app, all there.',
        text: 'Payment, calls and the phone code are pretend, and a delivery minute lasts three seconds. Everything is kept only in your own browser.',
        items: [
          {
            title: 'Search, favourites and past orders',
            image: 'hotfoot-food-delivery-app-search.webp',
            alt: 'Three phones: a search for pizza places, a list of favourite restaurants and a past order shown as a receipt with buttons to rate it or order again.',
          },
          {
            title: 'Sign up, account and payment',
            image: 'hotfoot-food-delivery-app-account.webp',
            alt: 'Four phones: choosing a delivery address, entering a four-digit code, the account page and a payment page with a card and cash on delivery.',
          },
          {
            title: 'On a computer, with a code to open it on your phone',
            image: 'hotfoot-food-delivery-app-desktop.webp',
            alt: 'Hotfoot on a computer screen: the logo, the line “Order food by spinning the table” and a code to scan, beside the app running inside a phone.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'HOW IT WORKS',
        title: 'One route decides everything.',
        text: 'The town has a real road network behind it. One route decides the fee, the delivery time and the path the rider takes, so they always agree. The table, the map and the motion are written from scratch, with no animation or map library.',
      },
      {
        type: 'checks',
        eyebrow: 'THE CHECKS',
        title: 'What I tested, and how.',
        text: 'These are the results of the tests I ran, with how each one was measured. They are not a full audit.',
        items: [
          {
            value: '100',
            label: 'Accessibility, best practices and SEO',
            text: 'Five pages were measured with Lighthouse’s mobile test, on a local production build. All five scored 100 in all three.',
          },
          {
            value: '97–99',
            label: 'Performance on the same test',
            text: 'The five pages scored between 97 and 99.',
          },
          {
            value: '0.8s',
            label: 'First content on screen',
            text: 'On the same test, the first content appeared within 0.8 seconds on those pages.',
          },
          {
            value: '0',
            label: 'Movement while pages load',
            text: 'On the same test, nothing on those pages moved as they loaded.',
          },
          {
            value: '0',
            label: 'Problems found by automated checks',
            text: 'Automated accessibility checks found no problems on 26 pages, the basket’s panels and the live map, at phone and desktop sizes.',
          },
          {
            value: '15 + 88',
            label: 'Unit and browser tests that pass',
            text: '15 unit tests and 88 browser tests pass.',
          },
        ],
        note: 'Automated checks catch many accessibility problems, but not all of them.',
      },
    ],
    services: [
      ['E-commerce development', 'Ordering and checkout people enjoy.', '/ecommerce-development/'],
      ['Booking systems', 'Orders, slots and tracking in one place.', '/booking-systems/'],
      ['Website performance', 'Fast pages on real phones.', '/website-performance/'],
    ],
    guides: [
      'restaurant-menu-website-mobile',
      'accessible-motion-design-reduced-motion',
      'responsive-images-mobile-art-direction',
    ],
    cta: {
      eyebrow: 'START YOUR PROJECT',
      title: 'Need an app people enjoy using? Let’s build it.',
      text: 'Tell me about your business, your customers and what they come to do. I’ll reply with ideas for your app, a clear scope and a fixed price.',
      button: 'Get in touch',
      fit: [
        'Restaurants and food brands',
        'Ordering and delivery ideas',
        'Web apps for phones',
        'Fast, accessible builds',
      ],
    },
  },
  {
    slug: 'fashion-app-design-example',
    client: 'Otherhalf',
    industry: 'Concept fashion app',
    accent: '#e8326f',
    accent2: '#f2b705',
    layout: 'split',
    concept: true,
    conceptNote:
      'Concept project. The Otherhalf brand, shops, clothes, sizes, prices, followers and reviews are made up: there was no client, and nothing is charged or sent. The people are 3D figures, not photographs of real people. I designed and built the web app myself.',
    video: 'otherhalf',
    code: 'https://github.com/pythonhero1/otherhalf',
    plainShots: true,
    next: 'squarespace-dental-website-example',
    seoTitle: 'Fashion App Design Example: Otherhalf 3D Outfit Mixer',
    description:
      'A fashion app design example that splits the screen at the waist: swipe tops and bottoms on a 3D model until they match, with a size for each half. Video included.',
    title: 'Otherhalf: fashion app design example',
    eyebrow: 'CONCEPT CASE STUDY · FASHION APP DESIGN',
    h1: ['Fashion app design:', 'outfits cut at the waist.'],
    lead: 'Does this top go with those trousers? Otherhalf cuts the screen at the waist, so you can swipe each half until they match.',
    chips: ['Next.js', 'React', 'TypeScript', 'three.js'],
    facts: [
      ['Type', 'Concept project'],
      ['What I did', 'Product design, interface design, 3D, motion, development'],
      ['Built with', 'Next.js, React, TypeScript, Tailwind CSS, three.js'],
      ['Opens in', 'Any browser, and on a phone’s home screen'],
    ],
    badges: ['Two halves, one person', 'Concept project'],
    url: 'https://otherhalf-sooty.vercel.app/',
    domain: 'otherhalf-sooty.vercel.app',
    live: {
      button: 'Open the app',
      tag: 'Try it',
      text: 'Open the Otherhalf concept web app in a new tab. Payment and delivery are pretend.',
      hint: 'On a computer, scan the code on the page to open it on your phone.',
      noun: 'app',
    },
    image: 'otherhalf-fashion-app-poster.webp',
    alt: 'The Otherhalf fashion app design: a 3D woman in a pink striped tee and a red spotted skirt, split at the waist on a yellow and pink background.',
    card: {
      title: 'A fashion app cut at the waist',
      summary:
        'A concept web app that shows a whole person: swipe the top, swipe the bottom and stop when they match, with clothes draped in 3D and a different size for each half.',
      challenge: 'Fashion apps show one piece at a time and leave the matching to you.',
      solution: 'One 3D person, split at the waist, with a top and a bottom you swipe separately.',
      stats: [
        { value: '12', label: 'measured bodies behind every garment' },
        { value: '100', label: 'accessibility, Lighthouse mobile (two pages)' },
        { value: '37', label: 'pages with no automated accessibility problems' },
      ],
      tags: ['Concept project', 'three.js', 'Web app'],
      proof: 'Concept project: a made-up fashion app, designed and built end to end by me.',
    },
    sections: [
      {
        type: 'story',
        eyebrow: 'THE IDEA',
        title: 'Swipe the top. Swipe the bottom.',
        text: 'Most fashion apps show one piece at a time and leave the matching to you. Otherhalf shows a whole person. Swipe the top, swipe the bottom, and stop when they match.',
        image: 'otherhalf-fashion-app-mix.webp',
        alt: 'Three phones, each showing a 3D person split at the waist into two coloured halves: a striped tee over a spotted skirt, a knit vest over flowered palazzos and a rib tank over wide floral trousers, each with a Get both button.',
        caption: 'Three outfits, one swipe apart.',
      },
      {
        type: 'story',
        eyebrow: 'THE PERSON IS YOU',
        title: 'One size on top, another below.',
        text: 'Choose woman or man, an age, skin, hair and hair colour. Then pick one size for the top and another for the bottom, because many people need two. The body changes as you choose.',
        image: 'otherhalf-fashion-app-me.webp',
        alt: 'Three phones showing the “This is me” screen: a woman in size L on top and 2XL below, a man with a choice of hair styles and colours, and an older woman with a choice of six skin tones.',
        caption: 'Body, skin, hair and two sizes.',
      },
      {
        type: 'story',
        eyebrow: 'CLOTHES THAT BEHAVE LIKE CLOTHES',
        title: 'Draped in 3D, so the folds follow the size.',
        text: 'Each garment is cut and draped in 3D over twelve measured bodies, with a cloth simulation. The app blends those into the person you picked, so the folds and the fit change with the size.',
        image: 'otherhalf-fashion-app-shapes.webp',
        alt: 'Five different 3D figures standing in a row, all wearing the same pink striped tee and red rose-print trousers, with the cloth falling differently on each body.',
        caption: 'The same outfit on five bodies.',
      },
      {
        type: 'story',
        eyebrow: 'STEP INTO THE STUDIO',
        title: 'See it from every side.',
        text: 'Turn the outfit around with a finger, or come in close on the top or the bottom.',
        image: 'otherhalf-fashion-app-studio.webp',
        alt: 'Three phones showing the studio: a whole outfit standing on a turntable, a close view of a red daisy blouse, and a close view of lilac cargo trousers, with Whole outfit, Top and Bottom buttons.',
        caption: 'The whole outfit, the top or the bottom.',
      },
      {
        type: 'story',
        eyebrow: 'BUY THE PAIR',
        title: 'Both halves, a tenth off.',
        text: 'Get both halves and the pair costs a tenth less, even from two different shops. The basket keeps outfits together, and one half can be swapped or sent back without losing the other.',
        image: 'otherhalf-fashion-app-buy.webp',
        alt: 'Two phones: a Get both panel with a size for the tee and a size for the skirt and a pair price of 10% off, and a basket that keeps each top and bottom together with a Swap a half link.',
        caption: 'The pair price, and a basket that keeps outfits together.',
      },
      {
        type: 'story',
        eyebrow: 'TWO HALVES, ONE PARCEL',
        title: 'They meet at the door.',
        text: 'On the tracking screen, the top and the bottom slide towards each other as the parcel gets closer, and meet at the door.',
        image: 'otherhalf-fashion-app-track.webp',
        alt: 'Three tracking screens: while the shops are packing the tee and the skirt sit far apart, on the way they are closer, and once delivered they meet as one outfit.',
        caption: 'Packing, on the way, delivered.',
      },
      {
        type: 'details',
        eyebrow: 'EVERYTHING AROUND IT',
        title: 'The rest of a fashion app, all there.',
        text: 'Payment and delivery are pretend, and a whole delivery takes about a minute. Everything is kept only in your own browser.',
        items: [
          {
            title: 'Pairs people love, stories, shops and search',
            image: 'otherhalf-fashion-app-more.webp',
            alt: 'Four phones: a Pairs page of outfits, a story about wearing one striped tee for four days, a shop page with its clothes, and a search for bottoms in size L.',
          },
          {
            title: 'On a computer, with a code to open it on your phone',
            image: 'otherhalf-fashion-app-desktop.webp',
            alt: 'Otherhalf on a computer screen: the name, the line “Swipe the top. Swipe the bottom. Stop when they match.” and a code to scan, beside the app running inside a phone.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'HOW IT WORKS',
        title: 'One person, one waist.',
        text: 'The top and the bottom are worn by one 3D person, so they always meet at the same waist. The view is level with that waist, which is why the colours change exactly where the clothes do. If a device can’t show 3D, still pictures of the same clothes take its place.',
      },
      {
        type: 'checks',
        eyebrow: 'THE CHECKS',
        title: 'What I tested, and how.',
        text: 'These are the results of the tests I ran, with how each one was measured. They are not a full audit.',
        items: [
          {
            value: '100',
            label: 'Accessibility, best practices and SEO',
            text: 'The mixing screen and the pairs page were measured with Lighthouse’s mobile test, on a local production build. Both scored 100 in all three. These scores are for those two pages, not the whole app or the 3D studio.',
          },
          {
            value: '99, 100',
            label: 'Performance on the same test',
            text: 'The mixing screen and the pairs page scored 99 and 100.',
          },
          {
            value: '0',
            label: 'Problems found by automated checks',
            text: 'Automated accessibility checks found no problems on 37 pages, in light and dark colours.',
          },
          {
            value: '320px',
            label: 'No sideways scrolling',
            text: 'No page scrolls sideways on a screen 320 pixels wide, in English, French or Spanish.',
          },
          {
            value: '22 + 200',
            label: 'Unit and browser tests that pass',
            text: '22 unit tests and 200 browser tests pass.',
          },
        ],
        note: 'Automated checks catch many accessibility problems, but not all of them.',
      },
    ],
    services: [
      ['E-commerce development', 'Shopping people enjoy.', '/ecommerce-development/'],
      [
        'Business website development',
        'Custom builds, start to finish.',
        '/business-website-development/',
      ],
      ['Website performance', 'Fast pages on real phones.', '/website-performance/'],
    ],
    guides: [
      'ecommerce-product-page-specification-checklist',
      'accessible-motion-design-reduced-motion',
      'responsive-images-mobile-art-direction',
    ],
    cta: {
      eyebrow: 'START YOUR PROJECT',
      title: 'Want an app people love to use? Let’s build it.',
      text: 'Tell me about your business, your customers and what they come to do. I’ll reply with ideas for your app, a clear scope and a fixed price.',
      button: 'Get in touch',
      fit: [
        'Fashion and retail brands',
        'Shopping and product ideas',
        'Web apps for phones',
        'Fast, accessible builds',
      ],
    },
  },
  {
    slug: 'squarespace-dental-website-example',
    client: 'Pearmain',
    industry: 'Concept dental practice website',
    accent: '#17724a',
    accent2: '#6fa31c',
    layout: 'split',
    concept: true,
    conceptNote:
      'Concept project. The Pearmain practice, its prices and its opening hours are made up: there was no client. The people in the photos are from stock photos on Pexels. I named, wrote, designed and built the site in Squarespace myself.',
    video: 'pearmain',
    code: 'https://github.com/pythonhero1/Pearmain',
    plainShots: true,
    next: 'squarespace-architecture-website-example',
    seoTitle: 'Squarespace Dental Website Example: Pearmain Case Study',
    description:
      'A Squarespace dental website example: patients pick their worry and see the answer, the time and the price before they call. Custom code, with a video walkthrough.',
    title: 'Pearmain: Squarespace dental website example',
    eyebrow: 'CONCEPT CASE STUDY · SQUARESPACE DENTAL WEBSITE',
    h1: ['Squarespace dental website:', 'with a bite taken out of it.'],
    lead: 'People avoid the dentist because of the bill, the lecture and the waiting. Pearmain answers all three before anyone picks up the phone.',
    chips: ['Squarespace', 'HTML', 'CSS'],
    facts: [
      ['Type', 'Concept project'],
      ['What I did', 'Name, words, design, Squarespace build'],
      ['Built with', 'Squarespace, HTML, CSS'],
      ['Live link', 'A static copy of the design; the Squarespace site is private'],
    ],
    badges: ['A bite in every photo', 'Concept project'],
    url: 'https://pearmain.vercel.app/',
    domain: 'pearmain.vercel.app',
    live: {
      button: 'See the site',
      tag: 'Look around',
      text: 'Open a static copy of the Pearmain design in a new tab. The Squarespace site itself is private.',
      noun: 'site',
    },
    image: 'pearmain-dental-website-poster.webp',
    alt: 'The Pearmain Squarespace dental website open in the Squarespace editor: a bitten green apple and the headline “Bite into anything.”',
    card: {
      title: 'A dental website with a bite taken out of it',
      summary:
        'A concept Squarespace site for a made-up dental practice: visitors pick what’s wrong and get an answer, a time and a price, and every photo has a bite taken out of it.',
      challenge: 'People avoid the dentist because of the bill, the lecture and the waiting.',
      solution:
        'Six plain worries, prices on the home page and a first visit told minute by minute, built in Squarespace.',
      stats: [
        { value: '6', label: 'plain worries to choose from' },
        { value: '320–1920', label: 'pixels wide, with no sideways scrolling' },
        { value: '0', label: 'JavaScript in the picker, the bites and the scroll effects' },
      ],
      tags: ['Concept project', 'Squarespace', 'Custom code'],
      proof:
        'Concept project: a made-up dental practice, named, written, designed and built by me.',
    },
    sections: [
      {
        type: 'story',
        eyebrow: 'START WITH WHAT’S WRONG',
        title: 'Pick a worry, not a treatment.',
        text: 'Visitors know their problem, not the name of the treatment. So they choose from six plain worries and get an answer, a time and a price.',
        image: 'pearmain-dental-website-worries.webp',
        alt: 'Six worries listed in large type, from “Something hurts” to “Honestly, I’m scared”, with “It’s been years” picked and a yellow card beside it: “No lecture. Just a good look.”, 45 minutes, $95 and a Book a check-up button.',
        caption: 'Pick “It’s been years”, and the answer, the time and the price appear.',
      },
      {
        type: 'story',
        eyebrow: 'ONE IDEA, BITTEN INTO EVERY PHOTO',
        title: 'It started with the apple.',
        text: 'The apple in the opening started it. Its bite became the shape that ties the site together, and it takes three circles to draw.',
        image: 'pearmain-dental-website-home.webp',
        alt: 'The Pearmain home page: a large green apple with a bite out of it on a pale green background, the headline “Bite into anything.” and a Book a visit button.',
        caption: 'The opening: one bitten apple.',
        gallery: [
          {
            image: 'pearmain-dental-website-bite.webp',
            alt: 'The same photo of a laughing man three times: as it is, with three yellow circles drawn over one corner, and with that corner bitten away.',
            caption: 'Three circles make the bite.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'NO SURPRISES',
        title: 'The visit, minute by minute. The prices, in one list.',
        text: 'The first visit is told minute by minute, and the prices sit in one plain list on the home page.',
        gallery: [
          {
            image: 'pearmain-dental-website-visit.webp',
            alt: '“Your first 45 minutes” on dark green, beside a photo with a bite out of one corner: five steps from 0:00, “Sit down, not back”, to 0:40, “You get the plan”.',
            caption: 'The first 45 minutes.',
          },
          {
            image: 'pearmain-dental-website-prices.webp',
            newRow: true,
            alt: '“Prices, before you open wide” on yellow, with six prices from a $95 check-up and clean to clear aligners from $2,400, beside a close photo of a smiling mouth.',
            caption: 'Every price on the home page.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'A SENSE OF HUMOUR',
        title: 'Have the doughnut.',
        text: 'A dentist who tells you to have the doughnut.',
        image: 'pearmain-dental-website-doughnut.webp',
        alt: 'Hands holding out a green apple and a bitten doughnut with sprinkles, under the headline “Have the doughnut.” and the line “Life is short and doughnuts are good. Wait half an hour, brush, and let us worry about the rest.”',
        caption: 'The apple is still there. The doughnut wins.',
      },
      {
        type: 'story',
        eyebrow: 'BUILT IN SQUARESPACE',
        title: 'Custom where it counts, standard where the owner edits.',
        text: 'Six sections and the opening hours are custom code, placed in the normal editor. The form, menu and footer are standard Squarespace parts, so the owner can change them.',
        image: 'pearmain-dental-website-squarespace.webp',
        alt: 'The Squarespace pages panel beside the Pearmain home page in the editor, with the words “Built in Squarespace”.',
        caption: 'The site, inside Squarespace.',
        gallery: [
          {
            image: 'pearmain-dental-website-editor.webp',
            alt: 'The Squarespace editor open on the Pearmain price list, with the words “Every section, in the normal editor”.',
            caption: 'Every section sits in the normal editor.',
          },
          {
            image: 'pearmain-dental-website-code.webp',
            alt: 'A Squarespace code block in HTML mode, showing the start of the worry picker’s code, with the words “Custom code for the big moments”.',
            caption: 'Custom code for the big moments.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'ON A PHONE',
        title: 'The same bite, in one column.',
        text: 'On a phone, the apple, the worry picker and the price list stack into a single column.',
        image: 'pearmain-dental-website-phone.webp',
        alt: 'Three phones on yellow: the bitten apple and “Bite into anything.”, the list of worries with “Something hurts” picked, and the price list.',
        caption: 'The home page, the picker and the prices on a phone.',
      },
      {
        type: 'checks',
        eyebrow: 'THE CHECKS',
        title: 'What I tested, and how.',
        text: 'These are the results of the tests I ran, with how each one was measured. They are not a full audit.',
        items: [
          {
            value: '320–1920',
            label: 'Pixels wide, with no sideways scrolling',
            text: 'The design fits screens from 320 to 1920 pixels wide with no sideways scrolling.',
          },
          {
            value: '0',
            label: 'Problems found by an automatic check',
            text: 'An automatic accessibility check found no problems on the home page and the case study page.',
          },
          {
            value: '0',
            label: 'JavaScript in the big moments',
            text: 'The worry picker, the bites and the scroll effects use no JavaScript.',
          },
        ],
        note: 'Automatic checks catch many accessibility problems, but not all of them.',
      },
    ],
    services: [
      [
        'Squarespace website design',
        'Squarespace sites with character.',
        '/platforms/squarespace/website-design/',
      ],
      [
        'Squarespace custom code',
        'Custom sections in the normal editor.',
        '/platforms/squarespace/custom-code/',
      ],
      [
        'Squarespace booking websites',
        'Appointments people actually book.',
        '/platforms/squarespace/booking-website/',
      ],
    ],
    guides: [
      'is-squarespace-good',
      'how-to-structure-appointment-pages-for-a-healthcare-practice',
      'squarespace-website-examples',
    ],
    cta: {
      eyebrow: 'START YOUR PROJECT',
      title: 'Want a Squarespace site with this much character? Let’s build it.',
      text: 'Tell me about your business, your customers and what they worry about. I’ll reply with ideas for your site, a clear scope and a fixed price.',
      button: 'Get in touch',
      fit: [
        'Dental and health practices',
        'Squarespace sites',
        'Sites the owner can edit',
        'Fast, accessible builds',
      ],
    },
  },
  {
    slug: 'squarespace-architecture-website-example',
    client: 'Halfstorey',
    industry: 'Concept architecture studio website',
    accent: '#1f6fb2',
    accent2: '#e8731a',
    layout: 'split',
    concept: true,
    conceptNote:
      'Concept project. The Halfstorey studio, its projects and its figures are made up: there was no client. The buildings in the photos are real ones by other architects, from stock photos on Pexels. I named, wrote, designed and built the site in Squarespace myself.',
    video: 'halfstorey',
    code: 'https://github.com/pythonhero1/Halfstorey',
    plainShots: true,
    next: 'squarespace-law-firm-website-example',
    seoTitle: 'Squarespace Architecture Website Example: Halfstorey',
    description:
      'A Squarespace architecture website example: the page is a building and the menu is a lift, from the roof to the front door. Custom code, with a video walkthrough.',
    title: 'Halfstorey: Squarespace architecture website example',
    eyebrow: 'CONCEPT CASE STUDY · SQUARESPACE ARCHITECTURE WEBSITE',
    h1: ['Squarespace architecture website:', 'travel through it by lift.'],
    lead: 'Most architects’ websites are a grid of photos. Halfstorey is a building. You start on the roof and take the lift down to the front door.',
    chips: ['Squarespace', 'HTML', 'CSS'],
    facts: [
      ['Type', 'Concept project'],
      ['What I did', 'Name, words, design, Squarespace build'],
      ['Built with', 'Squarespace, HTML, CSS'],
      ['Live link', 'A static copy of the design; the Squarespace site is private'],
    ],
    badges: ['The menu is a lift', 'Concept project'],
    url: 'https://halfstorey.vercel.app/',
    domain: 'halfstorey.vercel.app',
    live: {
      button: 'See the site',
      tag: 'Look around',
      text: 'Open a static copy of the Halfstorey design in a new tab. The Squarespace site itself is private.',
      noun: 'site',
    },
    image: 'halfstorey-architecture-website-poster.webp',
    alt: 'The Halfstorey Squarespace architecture website home page: “Look up” in huge white letters behind orange walls and blue sky, with a lift panel of floor buttons.',
    card: {
      title: 'A website you travel through by lift',
      summary:
        'A concept Squarespace site for a made-up architecture studio: the page is a building, the menu is a lift, and visitors ride from the roof down to the front door.',
      challenge: 'Most architects’ websites are a grid of photos.',
      solution:
        'A page built like a building, with a lift for a menu, steel doors and a stair picker, made in Squarespace.',
      stats: [
        { value: '6', label: 'floors, from the roof to the ground' },
        { value: '320–1920', label: 'pixels wide, with no sideways scrolling' },
        { value: '0', label: 'JavaScript in the lift, the doors and the stair picker' },
      ],
      tags: ['Concept project', 'Squarespace', 'Custom code'],
      proof:
        'Concept project: a made-up architecture studio, named, written, designed and built by me.',
    },
    sections: [
      {
        type: 'story',
        eyebrow: 'THE MENU IS A LIFT',
        title: 'Press a floor, and ride down.',
        text: 'Six buttons float beside the page, from R to G. Press one and you ride to that floor. The button for your floor lights up as you go.',
        image: 'halfstorey-architecture-website-roof.webp',
        alt: 'The roof of the Halfstorey site: “Look up” in huge white letters behind orange walls against a blue sky, with the lift panel beside it and R lit up.',
        caption: 'The roof, with R lit on the lift.',
        gallery: [
          {
            image: 'halfstorey-architecture-website-houses.webp',
            alt: 'The fourth floor: four house projects on orange, each with a photo, a name, a short line and its size, with 4 lit on the lift panel.',
            caption: 'The fourth floor: the houses, with 4 lit.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'BEHIND THE WALL',
        title: '“Look up.” stands behind the walls.',
        text: '“Look up.” stands behind the orange walls. It is real text, held between two copies of one photo, and the top copy has its sky cut away.',
        image: 'halfstorey-architecture-website-layers.webp',
        alt: 'A diagram titled “Behind the wall”: the photo of orange walls, the words “Look up” above it and a second copy of the walls with the sky cut away, shown as three tilted layers.',
        caption: 'The photo, the words, then the walls again.',
      },
      {
        type: 'story',
        eyebrow: 'DOORS WORTH WAITING FOR',
        title: 'The doors open on the third floor.',
        text: 'On the third floor, steel doors slide open to show the library.',
        image: 'halfstorey-architecture-website-library.webp',
        alt: 'The third floor: a large 3 behind a photo of a library with curved timber walls, revealed as the doors slide apart, with 3 lit on the lift panel.',
        caption: 'The library, as the doors part.',
      },
      {
        type: 'story',
        eyebrow: 'PICK YOUR STAIRS',
        title: 'Five stairs, five feelings.',
        text: 'Five stairs, each with its own feeling. The line drawings use the real height and depth of every step.',
        image: 'halfstorey-architecture-website-stairs.webp',
        alt: 'The stair picker: five photos of staircases side by side with “The sweep” open, a line drawing of its steps and their measurements, 150 mm up and 330 mm deep.',
        caption: 'The sweep, drawn to its real step size.',
      },
      {
        type: 'story',
        eyebrow: 'BUILT IN SQUARESPACE',
        title: 'One building in the normal editor.',
        text: 'The building is one piece of custom code in the normal editor. The header, form and footer are standard Squarespace parts, so the owner can change them.',
        image: 'halfstorey-architecture-website-squarespace.webp',
        alt: 'The Squarespace editor open on the Halfstorey site header, with the Start a project button’s text and link ready to change.',
        caption: 'The header, edited like any Squarespace header.',
        gallery: [
          {
            image: 'halfstorey-architecture-website-studio.webp',
            alt: 'The first floor: “One step at a time”, with the studio’s steps from walking the site to asking permission laid out like a staircase.',
            caption: 'The first floor: how the studio works.',
          },
          {
            image: 'halfstorey-architecture-website-door.webp',
            alt: 'The ground floor: the words “Come in.” on a pink wall either side of an arched doorway with blue stairs, and G lit on the lift panel.',
            caption: 'The ground floor: the front door.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'ON A PHONE',
        title: 'The lift, under your thumb.',
        text: 'The lift moves to the bottom of the screen, under your thumb.',
        image: 'halfstorey-architecture-website-phone.webp',
        alt: 'Halfstorey on a phone: “Look up.” above the orange walls, with the lift buttons from R to G in a row at the bottom of the screen.',
        caption: 'The roof on a phone.',
        cutout: true,
        tall: true,
      },
      {
        type: 'checks',
        eyebrow: 'THE CHECKS',
        title: 'What I tested, and how.',
        text: 'These are the results of the tests I ran, with how each one was measured. They are not a full audit.',
        items: [
          {
            value: '320–1920',
            label: 'Pixels wide, with no sideways scrolling',
            text: 'The design fits screens from 320 to 1920 pixels wide with no sideways scrolling.',
          },
          {
            value: '0',
            label: 'Problems found by an automatic check',
            text: 'An automatic accessibility check found no problems on the home page and the case study page.',
          },
          {
            value: '0',
            label: 'JavaScript in the building',
            text: 'The lift, the doors, the stair picker and the scroll effects use no JavaScript.',
          },
        ],
        note: 'Automatic checks catch many accessibility problems, but not all of them.',
      },
    ],
    services: [
      [
        'Squarespace website design',
        'Squarespace sites with character.',
        '/platforms/squarespace/website-design/',
      ],
      [
        'Squarespace custom code',
        'Custom sections in the normal editor.',
        '/platforms/squarespace/custom-code/',
      ],
      [
        'Squarespace portfolio websites',
        'Work shown the way it deserves.',
        '/platforms/squarespace/portfolio-website/',
      ],
    ],
    guides: [
      'is-squarespace-good',
      'squarespace-website-examples',
      'how-to-test-navigation-labels-before-designing-menus',
    ],
    cta: {
      eyebrow: 'START YOUR PROJECT',
      title: 'Want a website people want to explore? Let’s build it.',
      text: 'Tell me about your studio, your work and the people you want to reach. I’ll reply with ideas for your site, a clear scope and a fixed price.',
      button: 'Get in touch',
      fit: [
        'Architects and design studios',
        'Squarespace sites',
        'Sites the owner can edit',
        'Fast, accessible builds',
      ],
    },
  },
  {
    slug: 'squarespace-law-firm-website-example',
    client: 'Aforesaid',
    industry: 'Concept law firm website',
    accent: '#c3161d',
    accent2: '#7a1f2b',
    layout: 'split',
    concept: true,
    conceptNote:
      'Concept project. The Aforesaid law firm, its clauses, prices and lawyers are made up: there was no client. The people in the photos are models from stock photos on Pexels, not real lawyers or clients. Nothing on the site or this page is legal advice. I named, wrote, designed and built the site in Squarespace myself.',
    video: 'aforesaid',
    code: 'https://github.com/pythonhero1/Aforesaid',
    plainShots: true,
    next: 'squarespace-pilates-website-example',
    seoTitle: 'Squarespace Law Firm Website Example: Aforesaid',
    description:
      'A Squarespace law firm website example in plain words: red tape covers the legal jargon until only the answer is left. Custom code, with a video walkthrough.',
    title: 'Aforesaid: Squarespace law firm website example',
    eyebrow: 'CONCEPT CASE STUDY · SQUARESPACE LAW FIRM WEBSITE',
    h1: ['Squarespace law firm website:', 'written in plain words.'],
    lead: 'People visit a lawyer’s website on a bad day, and most of them read like a contract. Aforesaid covers the legal wording in red tape until only the plain answer is left.',
    chips: ['Squarespace', 'HTML', 'CSS'],
    facts: [
      ['Type', 'Concept project'],
      ['What I did', 'Name, words, design, Squarespace build'],
      ['Built with', 'Squarespace, HTML, CSS'],
      ['Live link', 'A static copy of the design; the Squarespace site is private'],
    ],
    badges: ['Red tape over legal words', 'Concept project'],
    url: 'https://aforesaid.vercel.app/',
    domain: 'aforesaid.vercel.app',
    live: {
      button: 'See the site',
      tag: 'Look around',
      text: 'Open a static copy of the Aforesaid design in a new tab. The Squarespace site itself is private.',
      noun: 'site',
    },
    image: 'aforesaid-law-firm-website-poster.webp',
    alt: 'The Aforesaid Squarespace law firm website: a legal clause covered in red tape except the words “you keep the dog”, with a terrier beside the plain answer.',
    card: {
      title: 'A law firm website in plain words',
      summary:
        'A concept Squarespace site for a made-up law firm: red tape covers the legal wording in every clause until only the plain answer is left.',
      challenge:
        'People visit a lawyer’s website on a bad day, and most of them read like a contract.',
      solution:
        'Five problems for a menu, clauses with the plain answer left showing, and fixed prices printed like a receipt, built in Squarespace.',
      stats: [
        { value: '5', label: 'problems to choose from' },
        { value: '320–1920', label: 'pixels wide, with no sideways scrolling' },
        { value: '0', label: 'JavaScript in the tape, the choices and the scroll effects' },
      ],
      tags: ['Concept project', 'Squarespace', 'Custom code'],
      proof: 'Concept project: a made-up law firm, named, written, designed and built by me.',
    },
    sections: [
      {
        type: 'story',
        eyebrow: 'START WITH THE PROBLEM',
        title: 'Five things that happen to people.',
        text: 'The menu is five things that happen to people, from “We’re splitting up” to “Someone died”. Pick one, and the words, photo, colour and price all change.',
        gallery: [
          {
            image: 'aforesaid-law-firm-website-dog.webp',
            alt: 'The “We’re splitting up” choice on pink: “You keep the dog.” under a taped clause, beside a terrier standing on its back legs.',
            caption: 'We’re splitting up.',
          },
          {
            image: 'aforesaid-law-firm-website-house.webp',
            alt: 'The “We found a house” choice on pale blue: “The house is yours.” under a taped clause, beside a couple carrying moving boxes.',
            caption: 'We found a house.',
          },
          {
            image: 'aforesaid-law-firm-website-shop.webp',
            alt: 'The “I’m opening a shop” choice on mint green: “You can open on Monday.” under a taped clause, beside a smiling shop owner in her doorway.',
            caption: 'I’m opening a shop.',
            newRow: true,
          },
          {
            image: 'aforesaid-law-firm-website-piano.webp',
            alt: 'The “Someone died” choice on peach: “Nan left you the piano.” under a taped clause, beside a grandmother and a child.',
            caption: 'Someone died.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'THE ANSWER WAS IN THERE ALL ALONG',
        title: 'The plain sentence, hidden inside the clause.',
        text: 'Every clause is written with the plain sentence hidden inside it. Red tape runs over the rest, and the words left showing appear again in large letters.',
        image: 'aforesaid-law-firm-website-clause.webp',
        alt: 'A clause covered in red tape except for the words “you”, “keep” and “the dog”, with “You keep” starting again in large letters below.',
        caption: 'Under the tape: “you keep the dog”.',
      },
      {
        type: 'story',
        eyebrow: 'CUT THE TAPE',
        title: 'Seven strips of tape, falling away.',
        text: 'Scroll, and seven strips of tape tear and fall away from a couple holding their new keys.',
        gallery: [
          {
            image: 'aforesaid-law-firm-website-tape.webp',
            alt: 'Strips of red tape across a photo of a couple, starting to tear away as the page scrolls.',
            caption: 'The tape, before it falls.',
          },
          {
            image: 'aforesaid-law-firm-website-keys.webp',
            alt: 'The couple holding the keys to their new home, under the words “We did the forms. They got the keys.”',
            caption: 'We did the forms. They got the keys.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'WORDS WE TOOK OUT',
        title: '“Force majeure” becomes “the storm did it”.',
        text: '“Heretofore” becomes “before”. “Force majeure” becomes “the storm did it”.',
        image: 'aforesaid-law-firm-website-words.webp',
        alt: 'A list of legal words crossed out beside their everyday versions: heretofore becomes before, force majeure becomes the storm did it, inter alia becomes and so on.',
        caption: 'Legal words, and what they mean.',
      },
      {
        type: 'story',
        eyebrow: 'THE BILL, FIRST',
        title: 'Fixed prices, before anyone has to ask.',
        text: 'Fixed prices print out like a receipt, before anyone has to ask.',
        image: 'aforesaid-law-firm-website-prices.webp',
        alt: '“The bill, first”: fixed prices on a paper receipt, from a free first 20 minutes to $4,600 for a separation that is not agreed.',
        caption: 'The prices, as a receipt.',
      },
      {
        type: 'story',
        eyebrow: 'BUILT IN SQUARESPACE',
        title: 'One piece of custom code in the normal editor.',
        text: 'The main page is one piece of custom code in the normal editor. The header, form and footer are standard Squarespace parts, so the owner can change them.',
        image: 'aforesaid-law-firm-website-squarespace.webp',
        alt: 'The Squarespace editor open on the Aforesaid home page, with the standard header above and the page’s custom code open in an HTML code block.',
        caption:
          'The Aforesaid page in the Squarespace editor. This scene is edited from real screenshots.',
      },
      {
        type: 'story',
        eyebrow: 'ON A PHONE',
        title: 'Five problems, under your thumb.',
        text: 'The five problems become a row you slide with your thumb.',
        image: 'aforesaid-law-firm-website-phone.webp',
        alt: 'Aforesaid on a phone: a row of the five problems to slide through under the logo, then the terrier and the taped clause, with “You keep the dog.” below.',
        caption: 'The home page on a phone.',
        cutout: true,
        tall: true,
      },
      {
        type: 'checks',
        eyebrow: 'THE CHECKS',
        title: 'What I tested, and how.',
        text: 'These are the results of the tests I ran, with how each one was measured. They are not a full audit.',
        items: [
          {
            value: '320–1920',
            label: 'Pixels wide, with no sideways scrolling',
            text: 'The design fits screens from 320 to 1920 pixels wide with no sideways scrolling.',
          },
          {
            value: '0',
            label: 'Problems found by an automatic check',
            text: 'An automatic accessibility check found no problems on the home page and the case study page.',
          },
          {
            value: '0',
            label: 'JavaScript in the tape',
            text: 'The tape, the five choices and the scroll effects use no JavaScript.',
          },
        ],
        note: 'Automatic checks catch many accessibility problems, but not all of them.',
      },
    ],
    services: [
      [
        'Squarespace website design',
        'Squarespace sites with character.',
        '/platforms/squarespace/website-design/',
      ],
      [
        'Squarespace custom code',
        'Custom sections in the normal editor.',
        '/platforms/squarespace/custom-code/',
      ],
      [
        'Squarespace booking websites',
        'Clear services, prices and enquiries.',
        '/platforms/squarespace/booking-website/',
      ],
    ],
    guides: [
      'is-squarespace-good',
      'squarespace-website-examples',
      'prepare-website-content-before-design',
    ],
    cta: {
      eyebrow: 'START YOUR PROJECT',
      title: 'Want a website people understand in seconds? Let’s build it.',
      text: 'Tell me about your practice, the people you help and the questions they ask. I’ll reply with ideas for your site, a clear scope and a fixed price.',
      button: 'Get in touch',
      fit: [
        'Law firms and professional services',
        'Squarespace sites',
        'Sites the owner can edit',
        'Fast, accessible builds',
      ],
    },
  },
  {
    slug: 'squarespace-pilates-website-example',
    client: 'Elbow Room',
    industry: 'Concept Pilates studio website',
    accent: '#5b4bd1',
    accent2: '#e0562a',
    layout: 'split',
    concept: true,
    conceptNote:
      'Concept project. The Elbow Room studio, its classes, prices and address are made up: there was no client. The people in the photos are models from stock photos on Pexels, not real teachers or members. Nothing on the site or this page is medical advice. I named, wrote, designed and built the site in Squarespace myself.',
    video: 'elbowroom',
    code: 'https://github.com/pythonhero1/Elbow-Room',
    plainShots: true,
    next: 'squarespace-wedding-photography-website-example',
    seoTitle: 'Squarespace Pilates Studio Website Example: Elbow Room',
    description:
      'A Squarespace Pilates studio website example: the headline breathes, springs clip onto the reformer and a counter runs the hundred as you scroll. Video included.',
    title: 'Elbow Room: Squarespace Pilates website example',
    eyebrow: 'CONCEPT CASE STUDY · SQUARESPACE PILATES WEBSITE',
    h1: ['Squarespace Pilates website:', 'a page that breathes.'],
    lead: 'Most Pilates websites show you people who are already good at it. Elbow Room is for the rest of us, so the page does the first stretch.',
    chips: ['Squarespace', 'HTML', 'CSS'],
    facts: [
      ['Type', 'Concept project'],
      ['What I did', 'Name, words, design, Squarespace build'],
      ['Built with', 'Squarespace, HTML, CSS'],
      ['Live link', 'A static copy of the design; the Squarespace site is private'],
    ],
    badges: ['The headline breathes', 'Concept project'],
    url: 'https://elbow-room-gules.vercel.app/',
    domain: 'elbow-room-gules.vercel.app',
    live: {
      button: 'See the site',
      tag: 'Look around',
      text: 'Open a static copy of the Elbow Room design in a new tab. The Squarespace site itself is private.',
      noun: 'site',
    },
    image: 'elbow-room-pilates-website-poster.webp',
    alt: 'The Elbow Room Squarespace Pilates studio website home page: “Make room.” in huge letters on lilac behind a woman stretching her arms overhead.',
    card: {
      title: 'A Pilates website that breathes',
      summary:
        'A concept Squarespace site for a made-up Pilates studio: the headline breathes in and out, springs clip onto the machine and a giant number counts the hundred as you scroll.',
      challenge: 'Most Pilates websites show you people who are already good at it.',
      solution:
        'A breathing headline, springs you can clip on, the hundred counted as you scroll and classes shown as bars, built in Squarespace.',
      stats: [
        { value: '100', label: 'counted while you scroll' },
        { value: '320–1920', label: 'pixels wide, with no sideways scrolling' },
        { value: '0', label: 'JavaScript in the breathing, springs and scroll effects' },
      ],
      tags: ['Concept project', 'Squarespace', 'Custom code'],
      proof: 'Concept project: a made-up Pilates studio, named, written, designed and built by me.',
    },
    sections: [
      {
        type: 'story',
        eyebrow: 'THE HEADLINE BREATHES',
        title: 'In, and out.',
        text: '“Make room.” widens on the in-breath and narrows on the out-breath. A button lets you hold your breath, which stops the movement.',
        gallery: [
          {
            image: 'elbow-room-pilates-website-in.webp',
            alt: 'The Elbow Room home page breathing in: “Make room.” in wide letters on lilac behind a woman stretching, with “Breathe in” and a Hold your breath button.',
            caption: 'Breathe in: the letters widen.',
          },
          {
            image: 'elbow-room-pilates-website-out.webp',
            alt: 'The same page breathing out: “Make room.” in tall, narrow letters, with “And out” above the Hold your breath button.',
            caption: 'And out: the letters narrow.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'YOU WERE TALLER THIS MORNING',
        title: 'One good stretch pushes the desk away.',
        text: 'Scroll, and one good stretch pushes the tired office worker out of the picture.',
        image: 'elbow-room-pilates-website-taller.webp',
        alt: '“You were taller this morning.” above two photos: at 17:30 a tired office worker with her head on her desk is pushed to a thin strip, while at 18:30 an older man stretches one arm over his head.',
        caption: '17:30 gives way to 18:30.',
      },
      {
        type: 'story',
        eyebrow: 'CLIP ON A SPRING',
        title: 'Pick a spring, feel the difference.',
        text: 'Red, blue and yellow springs pull the machine in, and a short note says how it would feel.',
        gallery: [
          {
            image: 'elbow-room-pilates-website-spring1.webp',
            alt: '“Load your springs” on orange: a drawn Pilates machine with one blue spring stretched out, a woman lying on the carriage, and the note “One medium spring”.',
            caption: 'One medium spring.',
          },
          {
            image: 'elbow-room-pilates-website-spring3.webp',
            alt: 'The same machine with red, blue and yellow springs all clipped on, the carriage pulled in close, and the note “All of them”.',
            caption: 'All of them.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'THE HUNDRED',
        title: 'The warm-up, done from your chair.',
        text: 'A giant number counts to 100 while you scroll. You’ve done the class warm-up without leaving your chair.',
        image: 'elbow-room-pilates-website-hundred.webp',
        alt: 'A giant white 100 over a photo of a man on a Pilates machine with a teacher beside him, above the words “The hundred”.',
        caption: 'The count reaches 100.',
      },
      {
        type: 'story',
        eyebrow: 'CLASSES YOU CAN MEASURE',
        title: 'Each bar is as long as the class.',
        text: 'Each coloured bar fills to show how long the class is.',
        image: 'elbow-room-pilates-website-classes.webp',
        alt: '“Pick a class”: five coloured bars, from Desk undo to Just you, each filled to its length in minutes, with a short line, price and times.',
        caption: 'Five classes, five bars.',
      },
      {
        type: 'story',
        eyebrow: 'BUILT IN SQUARESPACE',
        title: 'One piece of custom code in the normal editor.',
        text: 'The main page is one piece of custom code in the normal editor. The header, form and footer are standard Squarespace parts, so the owner can change them.',
        image: 'elbow-room-pilates-website-squarespace.webp',
        alt: 'The Squarespace editor open on the Elbow Room home page, with the standard header above and the page’s custom code open in an HTML code block.',
        caption:
          'The Elbow Room page in the Squarespace editor. This scene is edited from real screenshots.',
      },
      {
        type: 'story',
        eyebrow: 'ON A PHONE',
        title: 'Still room to stretch.',
        text: 'The letters still have room to stretch on a small screen.',
        image: 'elbow-room-pilates-website-phone.webp',
        alt: 'Elbow Room on a phone: “Make room.” across the top, the woman stretching below it, and Find a class and Hold your breath buttons.',
        caption: 'The home page on a phone.',
        cutout: true,
        tall: true,
      },
      {
        type: 'checks',
        eyebrow: 'THE CHECKS',
        title: 'What I tested, and how.',
        text: 'These are the results of the tests I ran, with how each one was measured. They are not a full audit.',
        items: [
          {
            value: '320–1920',
            label: 'Pixels wide, with no sideways scrolling',
            text: 'The design fits screens from 320 to 1920 pixels wide with no sideways scrolling.',
          },
          {
            value: '0',
            label: 'Problems found by an automatic check',
            text: 'An automatic accessibility check found no problems on the home page and the case study page.',
          },
          {
            value: '0',
            label: 'JavaScript in the movement',
            text: 'The breathing, springs and scroll effects use no JavaScript.',
          },
          {
            value: 'Still',
            label: 'For people who ask for less motion',
            text: 'The breathing never starts for people who ask their device for less motion.',
          },
        ],
        note: 'Automatic checks catch many accessibility problems, but not all of them.',
      },
    ],
    services: [
      [
        'Squarespace website design',
        'Squarespace sites with character.',
        '/platforms/squarespace/website-design/',
      ],
      [
        'Squarespace custom code',
        'Custom sections in the normal editor.',
        '/platforms/squarespace/custom-code/',
      ],
      [
        'Squarespace booking websites',
        'Classes, times and prices, easy to book.',
        '/platforms/squarespace/booking-website/',
      ],
    ],
    guides: [
      'is-squarespace-good',
      'squarespace-website-examples',
      'how-to-prioritise-the-first-five-pages-of-a-new-website',
    ],
    cta: {
      eyebrow: 'START YOUR PROJECT',
      title: 'Want a website people remember? Let’s build it.',
      text: 'Tell me about your studio, your classes and the people you want to reach. I’ll reply with ideas for your site, a clear scope and a fixed price.',
      button: 'Get in touch',
      fit: [
        'Fitness and wellness studios',
        'Squarespace sites',
        'Sites the owner can edit',
        'Fast, accessible builds',
      ],
    },
  },
  {
    slug: 'squarespace-wedding-photography-website-example',
    client: 'Meanwhile',
    industry: 'Concept wedding photography website',
    accent: '#1d4a35',
    accent2: '#ef5a2c',
    layout: 'split',
    concept: true,
    conceptNote:
      'Concept project. The Meanwhile photographers, their prices and the photo captions are made up: there was no client. The people in the photos are models from stock photos on Pexels, not real couples or guests, and I did not take the photos. I named, wrote, designed and built the site in Squarespace myself.',
    video: 'meanwhile',
    code: 'https://github.com/pythonhero1/Meanwhile',
    plainShots: true,
    next: 'squarespace-building-company-website-example',
    seoTitle: 'Squarespace Wedding Photography Website Example: Meanwhile',
    description:
      'A Squarespace wedding photography website example: a shutter opens on what the couple missed, two reels share one clock and the price list has a sunset.',
    title: 'Meanwhile: Squarespace wedding photography website example',
    eyebrow: 'CONCEPT CASE STUDY · WEDDING PHOTOGRAPHY WEBSITE',
    h1: ['Squarespace wedding photography website:', 'see what you missed.'],
    lead: 'You’ll never see most of your own wedding, because you’re busy getting married. Meanwhile is a made-up pair of photographers who go and find the rest.',
    chips: ['Squarespace', 'HTML', 'CSS'],
    facts: [
      ['Type', 'Concept project'],
      ['What I did', 'Name, words, design, Squarespace build'],
      ['Built with', 'Squarespace, HTML, CSS'],
      ['Live link', 'A static copy of the design; the Squarespace site is private'],
    ],
    badges: ['See what you missed', 'Concept project'],
    url: 'https://meanwhile-red.vercel.app/',
    domain: 'meanwhile-red.vercel.app',
    live: {
      button: 'See the site',
      tag: 'Look around',
      text: 'Open a static copy of the Meanwhile design in a new tab. The Squarespace site itself is private.',
      noun: 'site',
    },
    image: 'meanwhile-wedding-photography-website-poster.webp',
    alt: 'The Meanwhile Squarespace wedding photography website home page: a couple laughing at the altar, an eight-sided window onto a guest in tears, and “Meanwhile,” in large white script.',
    card: {
      title: 'A wedding website that shows what you missed',
      summary:
        'A concept Squarespace site for made-up wedding photographers: a shutter opens on what the couple missed, two reels share one clock, visitors circle the keepers and the price list has a sunset.',
      challenge: 'You’ll never see most of your own wedding, because you’re busy getting married.',
      solution:
        'An eight-sided shutter, two reels on one clock, red rings around the keepers and a price list whose sky changes with the hours, built in Squarespace.',
      stats: [
        { value: '2', label: 'reels on one clock' },
        { value: '320–1920', label: 'pixels wide, with no sideways scrolling' },
        { value: '0', label: 'JavaScript in the shutter, reels, clock and rings' },
      ],
      tags: ['Concept project', 'Squarespace', 'Custom code'],
      proof:
        'Concept project: made-up wedding photographers, named, written, designed and built by me.',
    },
    sections: [
      {
        type: 'story',
        eyebrow: 'PRESS THE SHUTTER',
        title: 'See what you missed.',
        text: 'The couple laugh at the altar. Press the button, and an eight-sided shutter opens onto a guest in row two, in tears.',
        gallery: [
          {
            image: 'meanwhile-wedding-photography-website-couple.webp',
            alt: 'The Meanwhile home page: a groom and bride laughing under a flower arch, an eight-sided window onto a guest wiping her eyes, “14:20, you” in the corner and a See what you missed button.',
            caption: 'At the altar: you.',
          },
          {
            image: 'meanwhile-wedding-photography-website-guest.webp',
            alt: 'After the shutter opens: the guest wiping her eyes with a tissue fills the page, labelled “14:20, row two”, with a Back to you button.',
            caption: 'Meanwhile: row two, in tears.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'TWO REELS, ONE CLOCK',
        title: 'The same minute, twice.',
        text: 'Your day runs up the left side. Everyone else’s runs down the right. When the clock stops, you see the same minute twice.',
        gallery: [
          {
            image: 'meanwhile-wedding-photography-website-day.webp',
            alt: 'Two photos split by a green clock reading 14:35: on the left, labelled You, the groom wipes a tear as the bride arrives, “You both hold it together. Almost.”; on the right, labelled Meanwhile, a flower girl on a red aisle, “The flower girl has run out of petals.”',
            caption: '14:35, twice.',
          },
          {
            image: 'meanwhile-wedding-photography-website-dance.webp',
            alt: 'The clock at 21:10: on the left the couple’s first dance under falling sparks, “You have your first dance.”; on the right an older couple dancing, “Two people by the window have theirs.”',
            caption: '21:10, twice.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'CIRCLE THE KEEPERS',
        title: 'Red rings around the ones you’d keep.',
        text: 'Visitors draw red rings around the photos they like, and the page keeps count.',
        image: 'meanwhile-wedding-photography-website-keepers.webp',
        alt: 'Three strips of numbered film frames from a wedding, with red rings drawn around five photos: the bouquet, guests cheering the couple, a dance, the couple under sparks and the couple outside.',
        caption: 'Five keepers circled.',
      },
      {
        type: 'story',
        eyebrow: 'THE PRICE LIST HAS A SUNSET',
        title: 'A later finish changes the sky.',
        text: 'Couples pay for hours, so a later finish changes the sky.',
        gallery: [
          {
            image: 'meanwhile-wedding-photography-website-late0.webp',
            alt: '“How late should we stay?” on pale green with a red sun high in the sky: Till the cake, until 17:00, is chosen at $1,900, “Two of us from breakfast until the cake is cut. About 350 photos.”',
            caption: 'Till the cake.',
          },
          {
            image: 'meanwhile-wedding-photography-website-late1.webp',
            alt: 'The same price list on peach with the sun going down: Till the dance, until 21:30, at $2,600, “We stay for the speeches and the first few songs. About 500 photos.”',
            caption: 'Till the dance.',
          },
          {
            image: 'meanwhile-wedding-photography-website-late2.webp',
            alt: 'The price list on dark green under a crescent moon: Till the taxis, until 1:00, at $3,400, “The whole thing, including whoever is asleep on the coats. About 700 photos.”',
            caption: 'Till the taxis.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'BUILT IN SQUARESPACE',
        title: 'One piece of custom code in the normal editor.',
        text: 'The main page is one piece of custom code in the normal editor. The header, form and footer are standard Squarespace parts, so the owner can change them.',
        image: 'meanwhile-wedding-photography-website-squarespace.webp',
        alt: 'The Squarespace editor open on the Meanwhile home page, with the standard header above and the page’s custom code open in an HTML code block.',
        caption:
          'The Meanwhile page in the Squarespace editor. This scene is edited from real screenshots.',
      },
      {
        type: 'story',
        eyebrow: 'ON A PHONE',
        title: 'Two sides, stacked.',
        text: 'The two sides stack, with the clock still between them.',
        gallery: [
          {
            image: 'meanwhile-wedding-photography-website-phone.webp',
            alt: 'Meanwhile on a phone: the couple at the altar with the eight-sided window onto the guest in tears, “Meanwhile,” and a See what you missed button.',
            caption: 'The home page on a phone.',
          },
          {
            image: 'meanwhile-wedding-photography-website-phoneday.webp',
            alt: 'The reels on a phone: the groom and bride labelled You at the top, the 14:35 clock in the middle and the flower girl labelled Meanwhile below.',
            caption: 'The clock, still between the two sides.',
          },
        ],
      },
      {
        type: 'checks',
        eyebrow: 'THE CHECKS',
        title: 'What I tested, and how.',
        text: 'These are the results of the tests I ran, with how each one was measured. They are not a full audit.',
        items: [
          {
            value: '320–1920',
            label: 'Pixels wide, with no sideways scrolling',
            text: 'The design fits screens from 320 to 1920 pixels wide with no sideways scrolling.',
          },
          {
            value: '0',
            label: 'Problems found by an automatic check',
            text: 'An automatic accessibility check found no problems on the home page and the case study page.',
          },
          {
            value: '0',
            label: 'JavaScript in the movement',
            text: 'The shutter, reels, clock and red rings use no JavaScript.',
          },
          {
            value: 'Still',
            label: 'For people who ask for less motion',
            text: 'For people who ask their device for less motion, the reels stop and the day reads from top to bottom.',
          },
        ],
        note: 'Automatic checks catch many accessibility problems, but not all of them.',
      },
    ],
    services: [
      [
        'Squarespace website design',
        'Squarespace sites with character.',
        '/platforms/squarespace/website-design/',
      ],
      [
        'Squarespace wedding websites',
        'Wedding sites and wedding businesses.',
        '/platforms/squarespace/wedding-website/',
      ],
      [
        'Squarespace custom code',
        'Custom sections in the normal editor.',
        '/platforms/squarespace/custom-code/',
      ],
    ],
    guides: [
      'squarespace-website-examples',
      'framer-vs-wix-vs-squarespace-portfolio',
      'is-squarespace-good',
    ],
    cta: {
      eyebrow: 'START YOUR PROJECT',
      title: 'Want a website people remember? Let’s build it.',
      text: 'Tell me about your studio, your work and the couples you want to reach. I’ll reply with ideas for your site, a clear scope and a fixed price.',
      button: 'Get in touch',
      fit: [
        'Wedding and portrait photographers',
        'Squarespace sites',
        'Sites the owner can edit',
        'Fast, accessible builds',
      ],
    },
  },
  {
    slug: 'squarespace-building-company-website-example',
    client: 'Thud',
    industry: 'Concept building company website',
    accent: '#7c2d12',
    accent2: '#c2410c',
    layout: 'split',
    concept: true,
    conceptNote:
      'Concept project. Thud, its prices and its timings are made up: there was no client. The people in the photos are models from stock photos on Pexels, not real builders or customers, and I did not take the photos. I named, wrote, designed and built the site in Squarespace myself.',
    video: 'thud',
    code: 'https://github.com/pythonhero1/Thud',
    plainShots: true,
    next: '3d-ecommerce-website-example',
    seoTitle: 'Squarespace Building Company Website Example: Thud',
    description:
      'A Squarespace building company website example: knock the brick wall down, live through nine weeks of work in one scroll and check the dust forecast.',
    title: 'Thud: Squarespace building company website example',
    eyebrow: 'CONCEPT CASE STUDY · BUILDING COMPANY WEBSITE',
    h1: ['Squarespace building company website:', 'knock it down.'],
    lead: 'Most builders’ websites show you the finished kitchen. Thud is a made-up building company that hands you the hammer first.',
    chips: ['Squarespace', 'HTML', 'CSS'],
    facts: [
      ['Type', 'Concept project'],
      ['What I did', 'Name, words, design, Squarespace build'],
      ['Built with', 'Squarespace, HTML, CSS'],
      ['Live link', 'A static copy of the design; the Squarespace site is private'],
    ],
    badges: ['Knock here', 'Concept project'],
    url: 'https://thud-alpha.vercel.app/',
    domain: 'thud-alpha.vercel.app',
    live: {
      button: 'Knock the wall down',
      tag: 'Try it',
      text: 'Open a static copy of the Thud design in a new tab. The Squarespace site itself is private.',
      noun: 'site',
    },
    image: 'thud-building-company-website-poster.webp',
    alt: 'The Thud Squarespace building company website home page mid-demolition: red bricks tumbling away to show a family in their kitchen, under a lime header with a Knock knock button.',
    card: {
      title: 'A building company website you knock down',
      summary:
        'A concept Squarespace site for a made-up building company: visitors knock a brick wall down, live through nine weeks of work in one scroll and check a dust forecast before they call.',
      challenge:
        'Most builders’ websites show you the finished kitchen, not what living through the work is like.',
      solution:
        'A brick wall visitors knock down, nine weeks of work in one scroll, a dust forecast with prices and a heading that settles level, built in Squarespace.',
      stats: [
        { value: '9', label: 'weeks of work in one scroll' },
        { value: '320–1920', label: 'pixels wide, with no sideways scrolling' },
        { value: '0', label: 'JavaScript in the wall, weeks, forecast and level' },
      ],
      tags: ['Concept project', 'Squarespace', 'Custom code'],
      proof:
        'Concept project: a made-up building company, named, written, designed and built by me.',
    },
    sections: [
      {
        type: 'story',
        eyebrow: 'KNOCK HERE',
        title: 'Click a brick and it falls out.',
        text: 'Click a brick and it falls out. Press the button and the whole wall comes down, with a family cooking behind it.',
        gallery: [
          {
            image: 'thud-building-company-website-wall.webp',
            alt: 'The Thud home page: a red brick wall with “Knock here.” in large chalky letters, a few bricks knocked out to show a man behind them, and a Knock it all through button.',
            caption: 'A few bricks out.',
          },
          {
            image: 'thud-building-company-website-falling.webp',
            alt: 'The brick wall falling apart, with bricks tumbling away to show a family in a white kitchen behind it.',
            caption: 'The wall coming down.',
          },
          {
            image: 'thud-building-company-website-tada.webp',
            alt: 'The wall gone: a family preparing food around a kitchen island, “Ta-da.” in large lime letters and a Put the wall back button.',
            caption: 'Ta-da.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'NINE WEEKS IN ONE SCROLL',
        title: 'From the loud week to the week the boots come off.',
        text: 'People want to know what living through it is like. So the page walks them through each stage, from the loud week to the week the boots come off.',
        image: 'thud-building-company-website-weeks.webp',
        alt: 'Six photo panels labelled Week 1, 3, 5, 7, 8 and 9, from bare brick and open joists to fresh plaster and paint, ending on a finished living room with “Yours. This is the week we start taking our boots off at the door.”',
        caption: 'Week 1 to week 9.',
      },
      {
        type: 'story',
        eyebrow: 'SAY THE AWKWARD THING FIRST',
        title: 'Dust, forecast like the weather.',
        text: 'Everybody worries about dust, so Thud forecasts it like the weather. Pick a job and see the worst weeks and the price.',
        image: 'thud-building-company-website-dust.webp',
        alt: 'The Dust forecast on pale blue: dotted white bars for weeks 1 to 16 peaking in week 3, buttons for Kitchen, Loft and Extension with Kitchen chosen, and “Clearing by week nine” below.',
        caption: 'The kitchen forecast.',
      },
      {
        type: 'story',
        eyebrow: 'NEAR ENOUGH ISN’T LEVEL',
        title: 'Crooked at first, then level.',
        text: 'The heading and the photo arrive crooked, then settle as you scroll. It says “we’re careful” without a paragraph about being careful.',
        gallery: [
          {
            image: 'thud-building-company-website-crooked.webp',
            alt: 'The heading “Near enough isn’t level” tilted above a tilted red spirit level, under the forecast summary: you get the kettle back in week 9, the loudest day is the first Tuesday and prices start at $38,000.',
            caption: 'Crooked on the way in.',
          },
          {
            image: 'thud-building-company-website-level.webp',
            alt: 'The spirit level now straight, with its bubble centred, above a photo of a blue loft bedroom with two roof windows.',
            caption: 'Level once it settles.',
          },
        ],
      },
      {
        type: 'story',
        eyebrow: 'BUILT IN SQUARESPACE',
        title: 'One piece of custom code in the normal editor.',
        text: 'The main page is one piece of custom code in the normal editor. The header, form and footer are standard Squarespace parts, so the owner can change them.',
        image: 'thud-building-company-website-squarespace.webp',
        alt: 'The Squarespace editor open on the Thud Knock knock section, with the standard form selected and its fields, Who’s there?, Email and What are we knocking down?, listed in the Edit Form Fields panel.',
        caption:
          'The Thud form in the Squarespace editor. This scene is edited from real screenshots.',
      },
      {
        type: 'story',
        eyebrow: 'ON A PHONE',
        title: 'A taller wall, stacked weeks.',
        text: 'The wall is rebuilt for a tall screen, and the weeks stack from top to bottom.',
        gallery: [
          {
            image: 'thud-building-company-website-phone.webp',
            alt: 'Thud on a phone: a tall brick wall with “Knock here.”, a gap showing a woman behind it, and a Knock it all through button.',
            caption: 'The wall on a phone.',
          },
          {
            image: 'thud-building-company-website-phoneweeks.webp',
            alt: 'The weeks on a phone: strips for Week 1, 3, 5, 7 and 8 stacked above week 9, a finished living room labelled “Yours”.',
            caption: 'The weeks, top to bottom.',
          },
        ],
      },
      {
        type: 'checks',
        eyebrow: 'THE CHECKS',
        title: 'What I tested, and how.',
        text: 'These are the results of the tests I ran, with how each one was measured. They are not a full audit.',
        items: [
          {
            value: '320–1920',
            label: 'Pixels wide, with no sideways scrolling',
            text: 'The design fits screens from 320 to 1920 pixels wide with no sideways scrolling.',
          },
          {
            value: '0',
            label: 'Problems found by an automatic check',
            text: 'An automatic accessibility check found no problems on the home page and the case study page.',
          },
          {
            value: '0',
            label: 'JavaScript in the movement',
            text: 'The wall, weeks, dust forecast and spirit level use no JavaScript.',
          },
          {
            value: 'Open',
            label: 'For people who ask for less motion',
            text: 'For people who ask their device for less motion, the wall simply opens, without the falling bricks.',
          },
        ],
        note: 'Automatic checks catch many accessibility problems, but not all of them.',
      },
    ],
    services: [
      [
        'Squarespace website design',
        'Squarespace sites with character.',
        '/platforms/squarespace/website-design/',
      ],
      [
        'Squarespace custom code',
        'Custom sections in the normal editor.',
        '/platforms/squarespace/custom-code/',
      ],
      [
        'Squarespace website redesign',
        'A fresh site without losing what works.',
        '/platforms/squarespace/website-redesign/',
      ],
    ],
    guides: [
      'squarespace-website-examples',
      'how-much-does-a-squarespace-website-cost',
      'is-squarespace-good',
    ],
    cta: {
      eyebrow: 'START YOUR PROJECT',
      title: 'Want a website people remember? Let’s build it.',
      text: 'Tell me about your firm, the jobs you want more of and the customers you want to reach. I’ll reply with ideas for your site, a clear scope and a fixed price.',
      button: 'Get in touch',
      fit: [
        'Builders and trades',
        'Squarespace sites',
        'Sites the owner can edit',
        'Fast, accessible builds',
      ],
    },
  },
];

export const caseStudyBySlug = (slug: string) => {
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) throw new Error(`Unknown case study: ${slug}`);
  return study;
};

// Short project summary for cards on other pages (services, home, solutions), so every page uses
// the same name, summary, links and image as the case study itself.
export const projectCard = (slug: string) => {
  const study = caseStudyBySlug(slug);
  return {
    title: study.card.title,
    client: study.client,
    description: study.card.summary,
    proof: study.card.proof,
    tags: study.card.tags,
    url: study.url,
    image: study.image,
    alt: study.alt,
    caseStudy: `/case-studies/${study.slug}/`,
  };
};
