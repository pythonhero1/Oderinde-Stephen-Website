// The six client case studies: page copy, the summary card on /case-studies/ and SEO fields.
// Every fact here comes from the project records (Fiverr orders, reviews, delivery notes). Do not
// add traffic, sales or ranking numbers that are not documented.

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
        '/wordpress-development/',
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
    layout: 'stage',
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
      ['WordPress development', 'Sites you can edit and grow yourself.', '/wordpress-development/'],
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
    layout: 'stage',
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
        '/wordpress-development/',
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
        '/wordpress-development/',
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
    layout: 'stage',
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
      ['WordPress development', 'Sites you can update yourself.', '/wordpress-development/'],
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
