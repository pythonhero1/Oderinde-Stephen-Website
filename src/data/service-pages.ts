import { projectCard } from './case-studies';
import { buildService, compactServices } from './more-services';

export type ServiceProject = {
  title: string;
  /** Client or brand name, for labels and quote attributions. Defaults to the title. */
  client?: string;
  description: string;
  url: string;
  image?: string;
  caseStudy?: string;
  tag: string;
};

export type ServicePageData = {
  path: string;
  serviceType: string;
  eyebrow: string;
  heroTitle: string;
  heroAccent: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  nodes?: string[];
  benefits: string[];
  challengeEyebrow: string;
  challengeTitle: string;
  challengeIntro: string;
  challenges: { title: string; description: string }[];
  scopeTitle: string;
  scopeIntro: string;
  // guide: an optional contextual link that finishes the description's paragraph.
  services: {
    title: string;
    description: string;
    outcome: string;
    guide?: { lead: string; text: string; href: string };
  }[];
  portfolioTitle: string;
  portfolioIntro: string;
  projects: ServiceProject[];
  processTitle: string;
  processIntro: string;
  process: { title: string; description: string; outcome: string }[];
  decisionTitle: string;
  decisionCopy: string[];
  decisionPoints: string[];
  relatedTitle: string;
  relatedIntro: string;
  faqs: { question: string; answer: string }[];
  // Optional: help for people who already run one (shown after "What it includes").
  // items: [title, description, link, link label].
  existing?: {
    /** Small label above the heading; defaults to EXISTING STORES. */
    eyebrow?: string;
    title: string;
    accent: string;
    intro: string;
    items: [string, string, string, string][];
  };
  // Optional: the same service on each platform, shown as cards after "What it includes".
  // items: [platform, description, link, link label].
  platforms?: {
    eyebrow?: string;
    title: string;
    accent: string;
    intro: string;
    items: [string, string, string, string][];
  };
  // Optional: one section per search topic people use for this service. Each heading names the
  // topic; the paragraphs answer it directly. link: [label, href].
  topics?: {
    eyebrow: string;
    title: string;
    accent: string;
    paragraphs: string[];
    points?: string[];
    link?: [string, string];
    /** Illustration from public/art shown under the heading. */
    art?: string;
    /** Short questions and answers that fill the card: [question, answer]. */
    questions?: [string, string][];
    /** Show the questions under the illustration instead of under the text. */
    questionsLeft?: boolean;
    /** Put the illustration on the right, to vary the rhythm of a long run of topics. */
    flip?: boolean;
    /** A small comparison table after the paragraphs: caption, header row, body rows. */
    table?: { caption: string; head: string[]; rows: string[][] };
  }[];
  // Optional: for people who arrive looking for the platform itself (login, help, status).
  // items: [label, description, href]. External links open the platform's own pages.
  help?: {
    eyebrow?: string;
    title: string;
    accent: string;
    intro: string;
    items: [string, string, string][];
  };
  ctaTitle: string;
  ctaCopy: string;
};

const pick = (slug: string) => {
  const { title, client, description, url, image, caseStudy } = projectCard(slug);
  return { title, client, description, url, image, caseStudy };
};

const commonProjects = {
  pipePatch: {
    ...pick('pipe-patch-pro-product-website'),
    tag: 'WordPress product website',
  },
  born: {
    ...pick('born-accelerators-bilingual-website'),
    tag: 'Bilingual WordPress website',
  },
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
};

export const servicePages: Record<string, ServicePageData> = {
  'business-website-development': {
    path: 'business-website-development',
    serviceType: 'Business website design and development',
    eyebrow: 'BUSINESS WEBSITE DEVELOPMENT',
    heroTitle: 'Business website development',
    heroAccent: 'that turns visitors into enquiries.',
    intro:
      'I’m a freelance website developer for small and medium-sized businesses. I build responsive, fast websites that make your services clear, build trust and turn visitors into enquiries. Planned around your customers, written for search and AI answers, and easy for you to update. Business websites start from £450 for up to 5 pages, with a fixed price in writing before work starts.',
    heroImage: '',
    heroImageAlt: '',
    nodes: ['Discover', 'Plan', 'Build', 'Launch'],
    benefits: [
      'Strategy-led structure',
      'Responsive development',
      'CMS you can manage',
      'Built for enquiries',
    ],
    challengeEyebrow: 'THE PROBLEM',
    challengeTitle: 'Is your website winning you clients?',
    challengeIntro:
      'A website that looks fine but brings no enquiries is costing you. These are the gaps I fix most often.',
    challenges: [
      {
        title: "Visitors don't understand your services",
        description:
          'Unclear messaging and poorly organised content make it hard for potential customers to see what your business offers and why they should choose you.',
      },
      {
        title: "Your website isn't generating enough enquiries",
        description:
          "An attractive website can still struggle to bring leads when its calls to action, trust signals and customer journey aren't aligned with what visitors need.",
      },
      {
        title: 'Your website is hard to update',
        description:
          'An inflexible content system makes updating pages, publishing content and adding new services harder than it should be as your business grows.',
      },
    ],
    scopeTitle: 'What a business website includes.',
    scopeIntro:
      'Every build covers the parts that help a visitor understand, trust and contact you.',
    services: [
      {
        title: 'Website messaging and positioning',
        description:
          'Clear headlines, service descriptions and calls to action help potential customers understand what your business offers, who you serve and why they should choose you.',
        outcome: 'Services people understand',
      },
      {
        title: 'SEO and content structure',
        description:
          'A logical sitemap, well-structured service pages, clear headings and contextual internal links help visitors and search engines understand your website.',
        outcome: 'Pages search engines understand',
      },
      {
        title: 'Lead generation and conversion',
        description:
          'Well-placed contact forms, booking options and calls to action make it easier for interested visitors to take the next step.',
        outcome: 'More enquiries from the same traffic',
      },
      {
        title: 'CMS and room to grow',
        description:
          'A flexible content system, reusable layouts and organised page templates make it easier to update content, publish new pages and expand your website.',
        outcome: 'A site you can manage yourself',
      },
      {
        title: 'Trust and credibility',
        description:
          'Genuine testimonials, relevant case studies, service information and professional design help visitors judge your credibility.',
        outcome: 'Visitors who trust you',
      },
      {
        title: 'The pages a business needs',
        description:
          'Homepage, service pages, about and trust, case studies, insights and a contact or booking page, each with a clear job to do.',
        outcome: 'A complete customer journey',
      },
    ],
    portfolioTitle: 'Business websites I have built.',
    portfolioIntro:
      'Real projects for product brands, authors and service businesses, each with a live site you can visit.',
    projects: [
      commonProjects.pipePatch,
      { ...pick('samuel-edmond-stone-author-website'), tag: 'WordPress author website' },
      commonProjects.baumgaertner,
      commonProjects.bauhelden,
      commonProjects.born,
    ],
    processTitle: 'Four steps from idea to launch.',
    processIntro:
      'Each stage ends with something you can review, so nothing is built on guesswork.',
    process: [
      {
        title: 'Discovery and business goals',
        description:
          'We discuss your business, audience, services and current website challenges to agree what the new website needs to achieve.',
        outcome: 'Clear project direction',
      },
      {
        title: 'Website strategy and structure',
        description:
          'I plan the pages, content hierarchy, navigation, calls to action and platform, creating a clear foundation for design and development.',
        outcome: 'An approved website plan',
      },
      {
        title: 'Design and development',
        description:
          'I design responsive layouts and build the website with clear messaging, consistent branding, accessible navigation and the agreed features.',
        outcome: 'A working business website',
      },
      {
        title: 'Testing, launch and handover',
        description:
          'I review the site across screen sizes, test forms and navigation, complete launch checks and show you how to manage it.',
        outcome: 'A confident launch',
      },
    ],
    decisionTitle: 'Is a new business website the right step?',
    decisionCopy: [
      'A new website makes sense when your current one no longer explains what you do, does not bring enquiries or is too hard to update.',
      'If the foundations are sound, a redesign or targeted improvements can cost less. I will tell you which one fits after looking at your site.',
    ],
    decisionPoints: [
      'Visitors are unsure what you offer',
      'Your site brings few or no enquiries',
      'Updating pages needs a developer',
      'It looks dated next to competitors',
      'It does not work well on phones',
      'You are launching a new business or service',
    ],
    relatedTitle: 'Related services.',
    relatedIntro: 'Services that often go together with a business website.',
    faqs: [
      {
        question: 'Which platform is best for my business website?',
        answer:
          'WordPress is often a strong option for businesses that need flexible content management and room to expand. Wix Studio, Squarespace or Framer may suit other requirements. I recommend a platform based on your goals, editing preferences, budget and long-term needs rather than using one system for every project.',
      },
      {
        question: 'Will my business website be mobile-friendly and SEO-ready?',
        answer:
          'Yes. Responsive layouts and on-page SEO foundations are part of every build: clear page structure, descriptive headings, internal links and mobile usability. Specific SEO deliverables are agreed during scoping, and no website can guarantee particular rankings.',
      },
      {
        question: 'Can you redesign my existing website without rebuilding everything?',
        answer:
          'Yes. Depending on the condition of your current website, I can improve its layout, navigation, messaging, responsiveness or selected pages without replacing the whole system. If the setup has major technical limits, I may recommend a fuller rebuild.',
      },
      {
        question: 'Will I be able to update my website after launch?',
        answer:
          "Yes. When the project includes an editable CMS, you can manage text, images and pages within the platform's capabilities. I provide handover guidance, and ongoing maintenance or support can be discussed separately.",
      },
      {
        question: 'What does a small business website package include?',
        answer:
          'My business websites start from £450 for up to 5 responsive pages, a contact form and SEO foundations: a clear page structure, descriptive headings, metadata and structured data. Extra pages are from £60 each. The domain and main accounts are set up in your name, and every proposal lists the pages, features and launch checks it covers, with a fixed price agreed in writing.',
      },
      {
        question: 'Do you build websites for medium-sized businesses?',
        answer:
          'Yes. Larger sites start with the structure: page templates, navigation that handles many services, access for several editors and integrations such as CRM, booking or email tools. For example, I modernised an 11-page security company website without losing its brand. Larger builds are quoted from the number of pages and the features they need.',
      },
      {
        question: 'Should I hire a freelance website developer or an agency?',
        answer:
          'A freelancer means you work directly with the person building your website, with one point of contact and usually lower overheads. An agency gives you a larger team, which can suit projects that need many specialists at the same time. Whichever you choose, ask who will actually do the work, who will own the domain, hosting and website accounts, and what support looks like after launch.',
      },
      {
        question: 'How do I choose a website developer for my small business?',
        answer:
          'Look at live websites they have built for businesses like yours, ask for a written quote that lists the pages, features and what is not included, check that you will own the domain, hosting and website accounts, and ask how the site is updated and supported after launch. A developer who asks about your customers and goals before talking about design is usually a good sign.',
      },
    ],
    existing: {
      eyebrow: 'SMALL, MEDIUM AND LOCAL',
      title: 'Websites for small, medium',
      accent: 'and local businesses.',
      intro:
        'The same careful process at every size. What changes is the number of pages, who edits the site and how customers find you.',
      items: [
        [
          'Small businesses',
          'Five to ten clear pages, one person updating them and a quick, well-tested launch. Business websites start from £450 for up to 5 pages.',
          '/how-much-does-a-professional-business-website-cost-in-2027/',
          'What a business website costs',
        ],
        [
          'Medium-sized businesses',
          'More services and pages, several editors, and integrations with CRM, booking or email tools, planned as a structure that stays easy to manage.',
          '/case-studies/einbruchschutz-baumgaertner-website-redesign/',
          'See an 11-page website redesign',
        ],
        [
          'Local businesses',
          'Service-area or location pages, click-to-call buttons, business details that match your Google Business Profile, and local business structured data.',
          '/local-business-location-pages/',
          'How to plan useful location pages',
        ],
      ],
    },
    topics: [
      {
        eyebrow: 'HOW TO CHOOSE',
        art: 'page-questions',
        questions: [
          [
            'How much does a small business website cost?',
            'Mine start from £450 for up to 5 pages, with a fixed price in writing before work starts. The cost guide explains what changes the price.',
          ],
        ],
        title: 'How to choose a website developer',
        accent: 'for your small business.',
        paragraphs: [
          'The right website developer for a small business asks about your customers before showing designs, gives a fixed price that lists every page, and sets the domain, hosting and accounts up in your name. Portfolio style matters less than whether their past sites are clear, fast and easy to contact from.',
          'I am a freelance website developer for small businesses: you talk to the person who builds your site, and business websites start from £450 for up to 5 pages. Whoever you hire, compare them on:',
        ],
        points: [
          'Real, recent work you can visit',
          'A written fixed quote listing every page',
          'Who writes the content',
          'Who owns the domain, hosting and accounts',
          'How the site is tested before launch',
          'What support costs after launch',
        ],
        link: [
          'How to choose a website developer',
          '/how-to-choose-a-website-developer-for-your-small-business/',
        ],
      },
    ],
    ctaTitle: 'Ready for a website that brings enquiries?',
    ctaCopy:
      'Send your current website or describe your business. You will get a written proposal with a clear scope and a fixed price.',
  },

  'platforms/wordpress': {
    path: 'platforms/wordpress',
    serviceType: 'WordPress website design, development and redesign',
    eyebrow: 'WORDPRESS DESIGN & DEVELOPMENT',
    heroTitle: 'WordPress Websites Built to',
    heroAccent: 'Win Trust and Generate Leads.',
    intro:
      'I design, redesign and develop fast, responsive WordPress websites for service businesses, professional brands and growing organisations. Your site is structured around real customer questions, clear calls to action and an editing experience your team can manage after launch.',
    heroImage: 'website-cms-platform-icon-300x300.png',
    heroImageAlt: 'WordPress content management platform icon',
    benefits: [
      'Custom, responsive design',
      'Elementor and Divi expertise',
      'SEO-ready page structure',
      'Easy content management',
    ],
    challengeEyebrow: 'WHEN WORDPRESS NEEDS TO WORK HARDER',
    challengeTitle: 'A Flexible CMS Is Only Valuable When the Website Supports Your Business.',
    challengeIntro:
      'WordPress can support a simple lead-generation site, a multilingual content platform or a complex WooCommerce build. The difference comes from the strategy, structure and technical decisions behind it.',
    challenges: [
      {
        title: 'The design looks generic or outdated',
        description:
          'A template can get a site online, but weak hierarchy, inconsistent spacing and unclear messaging make a capable business look less established.',
      },
      {
        title: 'Pages attract traffic but not enquiries',
        description:
          'Search visibility and conversion need to work together. Each key page needs focused intent, proof, useful answers and a clear next action.',
      },
      {
        title: 'The dashboard has become difficult to manage',
        description:
          'Too many plugins, duplicated sections and fragile page-builder layouts increase maintenance risk and slow down everyday updates.',
      },
    ],
    scopeTitle: 'WordPress Services for New Builds, Redesigns and Growth.',
    scopeIntro:
      'Choose a focused engagement or combine the services into a complete website project.',
    services: [
      {
        title: 'Custom WordPress website design',
        description:
          'A tailored visual system and page structure aligned with your brand, audience and conversion goals.',
        outcome: 'A distinctive, credible website',
      },
      {
        title: 'WordPress redesign',
        description:
          'Improve an existing site without losing the useful content, URLs and functionality your business already relies on.',
        outcome: 'Clearer UX and stronger trust',
      },
      {
        title: 'Elementor and Divi development',
        description:
          'Responsive page-builder implementation with reusable sections, sensible global styles and cleaner editing.',
        outcome: 'Faster content updates',
      },
      {
        title: 'WooCommerce development',
        description:
          'Product, category, cart and checkout experiences connected to the wider WordPress content journey.',
        outcome: 'A coherent sales experience',
      },
      {
        title: 'SEO and performance foundations',
        description:
          'Descriptive URLs, metadata, internal links, image optimisation and technical checks prepared for ongoing SEO.',
        outcome: 'A stronger search foundation',
      },
      {
        title: 'Care, fixes and expansion',
        description:
          'Responsive repairs, plugin troubleshooting, new landing pages and structured improvements to an existing build.',
        outcome: 'A site ready to evolve',
      },
    ],
    portfolioTitle: 'Selected WordPress Work With Real Project Context.',
    portfolioIntro:
      'These projects show different WordPress needs: product communication, multilingual content, redesign, service-led conversion and long-term client editing.',
    projects: [
      commonProjects.pipePatch,
      commonProjects.born,
      commonProjects.baumgaertner,
      commonProjects.bauhelden,
      commonProjects.agentur,
      {
        title: 'Hypnolia',
        description:
          'A warm, modern service website migrated from WordPress.com to self-hosted WordPress with stronger local conversion paths.',
        url: 'https://hypno-lia.com/',
        tag: 'WordPress migration and redesign',
      },
    ],
    processTitle: 'A WordPress Process That Protects Clarity and Quality.',
    processIntro:
      'The build is divided into reviewable stages so design, content, functionality and launch checks remain visible throughout the project.',
    process: [
      {
        title: 'Discovery and audit',
        description:
          'Clarify goals, audiences, required features, current content and technical constraints.',
        outcome: 'A focused project plan',
      },
      {
        title: 'Structure and design direction',
        description:
          'Map priority pages, conversion paths and reusable visual patterns before full development.',
        outcome: 'Approved direction',
      },
      {
        title: 'Responsive development',
        description:
          'Build the pages, CMS fields, forms and integrations, then refine desktop, tablet and mobile.',
        outcome: 'A complete working site',
      },
      {
        title: 'QA, launch and handover',
        description:
          'Test links, forms, metadata, performance and accessibility before launch and client handover.',
        outcome: 'Confident publishing',
      },
    ],
    decisionTitle: 'WordPress Is a Strong Fit When You Need Ownership and Room to Expand.',
    decisionCopy: [
      'WordPress is open-source and supports custom themes, plugins, content types, multilingual publishing and WooCommerce. That flexibility is useful when your website must grow beyond a fixed brochure.',
      'It also requires responsible hosting, updates and plugin choices. I keep the setup proportionate to the project so flexibility does not become unnecessary complexity.',
    ],
    decisionPoints: [
      'You need a content-rich or service-led website',
      'Your team wants direct control of pages and posts',
      'You expect custom functionality or integrations later',
      'You want hosting and data ownership flexibility',
    ],
    relatedTitle: 'Compare WordPress With Other Relevant Services.',
    relatedIntro:
      'If you are still choosing a platform, compare the editing model, ongoing responsibilities, e-commerce needs and migration cost before committing.',
    faqs: [
      {
        question: 'Do you build WordPress websites from scratch?',
        answer:
          'Yes. I can plan the site structure, create the visual direction and build the complete responsive WordPress website. I can also work from an approved Figma design or existing brand system.',
      },
      {
        question: 'Can you redesign my WordPress website without losing content?',
        answer:
          'Yes. I first audit the current pages, URLs, forms, plugins and search-critical content. Useful content and functionality are preserved while the layout, hierarchy and responsive experience are rebuilt.',
      },
      {
        question: 'Do you work with Elementor and Divi?',
        answer:
          'Yes. I regularly work with Elementor and Divi, including responsive fixes, global styling, reusable templates and full-page development.',
      },
      {
        question: 'Will the website be ready for SEO?',
        answer:
          'The build includes SEO foundations such as semantic headings, descriptive URLs, metadata support, crawlable internal links, image alt text and performance-conscious implementation. Ongoing ranking work still depends on content quality, authority and competition.',
      },
      {
        question: 'Can I edit the website after launch?',
        answer:
          'Yes. The editing experience is planned around the people who will maintain the site. I can provide a handover and keep reusable content areas straightforward.',
      },
      {
        question: 'Can you add WooCommerce later?',
        answer:
          'Usually, yes. WordPress can be expanded with WooCommerce, but the right product structure, hosting and plugin stack should be reviewed before adding store functionality.',
      },
      {
        question: 'How long does a WordPress project take?',
        answer:
          'Timing depends on page count, content readiness, functionality and feedback speed. After reviewing your current site or brief, I will provide a defined scope and realistic delivery schedule.',
      },
    ],
    ctaTitle: 'Planning a New WordPress Site or Fixing an Existing One?',
    ctaCopy:
      'Send your current website, target pages and business goals. I will help you identify the most useful next step, whether that is a focused redesign, a complete build or a technical improvement plan.',
  },

  'platforms/shopify': {
    path: 'platforms/shopify',
    serviceType: 'Shopify store design, development and redesign',
    eyebrow: 'SHOPIFY DESIGN & DEVELOPMENT',
    heroTitle: 'Shopify Stores Designed to',
    heroAccent: 'Make Buying Feel Easy.',
    intro:
      'I design and improve Shopify stores with clearer product discovery, persuasive product pages, mobile-first shopping journeys and a storefront that fits your brand. The goal is not simply to change a theme, but to reduce friction between first visit and checkout.',
    heroImage: 'shopify-neon-badge-e1786951542736.avif',
    heroImageAlt: 'Shopify platform badge',
    benefits: [
      'Conversion-focused storefronts',
      'Mobile shopping journeys',
      'Theme customisation',
      'Product and collection structure',
    ],
    challengeEyebrow: 'WHEN A STORE GETS VISITS BUT LOSES SALES',
    challengeTitle: 'Your Shopify Theme Should Support How Customers Actually Shop.',
    challengeIntro:
      'Strong e-commerce design helps people understand the offer, compare products, trust the business and complete checkout with fewer doubts.',
    challenges: [
      {
        title: 'Customers cannot find the right product quickly',
        description:
          'Weak collections, filters and navigation create unnecessary searching, particularly on mobile where attention and screen space are limited.',
      },
      {
        title: 'Product pages do not answer buying questions',
        description:
          'Images alone rarely close the sale. Benefits, sizing, delivery, returns, reviews and product differences need clear placement.',
      },
      {
        title: 'The theme feels slow or over-customised',
        description:
          'Too many apps, duplicated scripts and brittle theme edits can damage speed, consistency and the ability to update the store safely.',
      },
    ],
    scopeTitle: 'Shopify Services From Store Setup to Conversion-Led Redesign.',
    scopeIntro:
      'Each engagement is shaped around your catalogue, market, content and operational requirements.',
    services: [
      {
        title: 'Shopify store design',
        description:
          'A branded storefront system covering homepage, collections, product templates and supporting pages.',
        outcome: 'A credible shopping experience',
      },
      {
        title: 'Theme setup and customisation',
        description:
          'Configure and adapt a suitable theme without turning routine edits into fragile custom code.',
        outcome: 'A maintainable storefront',
      },
      {
        title: 'Shopify redesign',
        description:
          'Audit the current customer journey and rebuild the areas creating confusion, weak trust or mobile friction.',
        outcome: 'A clearer route to checkout',
      },
      {
        title: 'Product and collection UX',
        description:
          'Organise merchandising, filters, product information and cross-selling around real buying decisions.',
        outcome: 'Better product discovery',
      },
      {
        title: 'App and integration setup',
        description:
          'Connect essential reviews, email, fulfilment, analytics or subscription tools with attention to performance.',
        outcome: 'A connected store operation',
      },
      {
        title: 'Launch and store optimisation',
        description:
          'Test responsive layouts, products, navigation, checkout settings, tracking and critical customer emails.',
        outcome: 'A launch-ready store',
      },
    ],
    portfolioTitle: 'Selected E-commerce Work Relevant to Shopify Projects.',
    portfolioIntro:
      'This selection demonstrates product-led design, catalogue presentation and online-store experience. Projects are not labelled as Shopify unless the platform is documented.',
    projects: [
      {
        title: 'BBalltopia',
        description:
          'A basketball retail storefront refined around bestsellers, categories, product quality, reviews and Klaviyo conversion flows.',
        url: '/portfolio/',
        image: 'shopify-neon-badge-e1786951542736.avif',
        tag: 'Shopify store improvement',
      },
      {
        title: 'ValueYourWatch',
        description:
          'A premium watch marketplace homepage and shop experience redesigned for stronger hierarchy and buyer trust.',
        url: 'https://valueyourwatch.com/',
        tag: 'E-commerce redesign',
      },
      {
        title: 'Venum — Rest of World',
        description:
          'International sportswear and equipment retail with a broad catalogue and market-specific storefront.',
        url: 'https://row.venum.com/',
        tag: 'Related e-commerce work',
      },
      {
        title: 'Spicy Tattoo Supplies',
        description:
          'A specialist product catalogue serving tattoo professionals in the German market.',
        url: 'https://spicytattoosupplies.de/',
        tag: 'Related e-commerce work',
      },
      {
        title: 'Alessa Diamond',
        description:
          'Jewellery e-commerce experience where visual trust and product presentation are central to the purchase journey.',
        url: 'https://alessadiamond.com/',
        tag: 'Related e-commerce work',
      },
      {
        title: 'VRLA Tech',
        description:
          'Custom computer retail with specification-heavy products and considered purchase decisions.',
        url: 'https://vrlatech.com/',
        tag: 'Related e-commerce work',
      },
    ],
    processTitle: 'From Store Audit to Confident Shopify Launch.',
    processIntro:
      'Every stage connects storefront design to catalogue structure, operations and customer decision-making.',
    process: [
      {
        title: 'Store and customer audit',
        description:
          'Review analytics, catalogue, navigation, theme limitations, apps and the key purchase journey.',
        outcome: 'Prioritised opportunities',
      },
      {
        title: 'UX and visual direction',
        description:
          'Define information hierarchy, merchandising patterns and the reusable storefront design system.',
        outcome: 'A conversion-led blueprint',
      },
      {
        title: 'Theme implementation',
        description:
          'Build and configure templates, sections, products, collections and required integrations.',
        outcome: 'A working Shopify store',
      },
      {
        title: 'Commerce QA and launch',
        description:
          'Test mobile layouts, payments, shipping, discounts, notifications, analytics and essential redirects.',
        outcome: 'A safer go-live',
      },
    ],
    decisionTitle: 'Shopify Is Often the Practical Choice for Managed Commerce.',
    decisionCopy: [
      'Shopify manages the core commerce platform and infrastructure, which can reduce the technical burden of hosting and software updates. It is a strong fit when the store team values reliable day-to-day commerce operations.',
      'The full operating cost still includes the plan, paid theme or custom development, apps, payment considerations and ongoing optimisation. I help you keep those choices aligned with actual business needs.',
    ],
    decisionPoints: [
      'You want a managed e-commerce platform',
      'Your team needs straightforward product and order workflows',
      'You sell across channels or markets',
      'You want a large app and integration ecosystem',
    ],
    topics: [
      {
        eyebrow: 'HIRE A SHOPIFY EXPERT',
        art: 'page-agency',
        questions: [
          [
            'Can I find a Shopify expert in the Shopify Partner Directory?',
            'Yes. Shopify lists agencies and freelancers in its Partner Directory. Whoever you hire, ask to see live stores they built and get the scope and price in writing.',
          ],
        ],
        title: 'Hire a Shopify expert:',
        accent: 'freelancer, agency or Partner Directory?',
        paragraphs: [
          'There are four common ways to hire Shopify help: the Shopify Partner Directory, freelance marketplaces such as Upwork, a Shopify agency, or an independent Shopify designer and developer. Agencies suit large Shopify Plus builds that need a project manager and several developers at once. Most small and growing stores get the same result from one experienced freelancer, without agency overheads.',
          'I work as an independent Shopify designer and developer. You speak to the person doing the work, the price is fixed in writing, and the store, theme licence, apps and domain are set up in your name, because they are your property. Whoever you hire, use this checklist first:',
        ],
        points: [
          'Ask for two or three live stores they built',
          'Open them on your phone and try to buy',
          'Get the scope, price and revision rounds in writing',
          'Keep the store, theme, apps and domain in your name',
          'Agree who makes changes after launch, and at what cost',
          'Ask for recorded training on orders and products',
        ],
        link: [
          'How to choose a website developer',
          '/how-to-choose-a-website-developer-for-your-small-business/',
        ],
      },
      {
        eyebrow: 'DESIGNER VS DEVELOPER',
        art: 'obj-design',
        flip: true,
        title: 'Shopify designer or Shopify developer:',
        accent: 'which do you need?',
        paragraphs: [
          'A Shopify designer decides how the store looks and how people shop it: layouts, product pages, navigation and the mobile journey, set up as sections and blocks in the theme editor. A Shopify developer works on how the store runs: Liquid theme code, custom sections, apps, APIs and connections to other systems.',
          'Most stores need a designer who can also write Liquid, so the approved design is built exactly. Custom apps, checkout extensions and integrations need deeper development. I do both, so nothing is lost between the design and the build.',
        ],
        table: {
          caption: 'Shopify designer compared with Shopify developer',
          head: ['', 'Shopify designer', 'Shopify developer'],
          rows: [
            [
              'Main job',
              'How the store looks and how people shop',
              'How the store works behind the scenes',
            ],
            [
              'Typical work',
              'Layouts, product pages, theme editor sections, mobile journey',
              'Liquid code, custom sections, apps, APIs and integrations',
            ],
            ['Tools', 'Figma and the Shopify theme editor', 'Liquid, Shopify CLI and Shopify APIs'],
            [
              'Hire when',
              'The store looks dated or loses buyers',
              'You need a feature no theme or app provides',
            ],
          ],
        },
        questions: [
          [
            'Do I need a developer if I use a Shopify theme?',
            'Not always. Many stores only need theme settings and sections set up well. A developer is needed for custom sections, code changes, apps or integrations.',
          ],
        ],
        link: ['Shopify theme customisation', '/platforms/shopify/theme-customisation/'],
      },
      {
        eyebrow: 'SHOPIFY WEBSITE COST',
        art: 'obj-proposal',
        title: 'How much does a Shopify website cost?',
        accent: 'Build, plan and apps.',
        paragraphs: [
          'A Shopify website has three costs: the build, which you pay once; the Shopify plan, which you pay every month; and any paid theme or apps. My Shopify builds start from £250 for store setup with up to 10 products and 3 pages. Larger catalogues, a custom design, a migration or custom features add to that, and the price is fixed in writing before work starts.',
          'Shopify’s plans, as listed in US dollars on Shopify’s pricing page in December 2026, are below. New stores can try Shopify for 3 days free, then pay $1 a month for 3 months. Payment fees on each sale come on top and depend on your payment provider.',
        ],
        table: {
          caption: 'Shopify plan prices, December 2026',
          head: ['Plan', 'Paid yearly', 'Paid monthly', 'Suits'],
          rows: [
            ['Basic', '$19 a month', '$27 a month', 'New and small stores'],
            ['Grow', '$54 a month', '$72 a month', 'Growing stores with staff'],
            ['Advanced', '$299 a month', '$399 a month', 'Larger stores and teams'],
            ['Plus', 'From $2,300 a month', 'Agreed with Shopify', 'High-volume brands'],
          ],
        },
        questions: [
          [
            'Is a Shopify theme free?',
            'Shopify’s Theme Store has free themes. Paid themes are a one-off purchase for one store, and should be bought in your name.',
          ],
        ],
        link: ['How much a Shopify website costs', '/how-much-does-a-shopify-website-cost/'],
      },
      {
        eyebrow: 'HOW LONG IT TAKES',
        art: 'obj-plan',
        title: 'How long does a Shopify store take?',
        accent: 'From two weeks.',
        paragraphs: [
          'A Shopify store setup with up to 10 products usually takes two to three weeks once your products, photos and policies are ready. A store with a customised theme takes about four to six weeks, a migration from another platform about six to eight weeks, and a custom theme or Shopify Plus build about eight to twelve weeks.',
          'Work happens in an unpublished theme, so a live store keeps selling until you approve the new one.',
        ],
        table: {
          caption: 'How long does a Shopify store take? From two weeks.',
          head: ['Store', 'Typical time', 'Main steps'],
          rows: [
            ['Store setup', '2 to 3 weeks', 'Theme, products, payments, shipping, launch'],
            ['Customised theme', '4 to 6 weeks', 'Design, sections, product pages, testing'],
            ['Migration', '6 to 8 weeks', 'Data mapping, rebuild, redirects, launch'],
            ['Custom theme or Plus', '8 to 12 weeks', 'Design, development, checkout, testing'],
          ],
        },
        questions: [
          [
            'Can you launch before a sale or season?',
            'Usually, if we start early enough. Tell me the date at the start and the plan is built backwards from it.',
          ],
        ],
        link: ['Shopify store setup and design', '/platforms/shopify/store-setup/'],
      },
      {
        eyebrow: 'SHOPIFY PLUS',
        art: 'obj-rocket',
        flip: true,
        questionsLeft: true,
        title: 'Shopify Plus development:',
        accent: 'when a store outgrows the standard plans.',
        paragraphs: [
          'Shopify Plus is Shopify’s plan for high-volume and complex businesses, starting from $2,300 a month. Compared with the standard plans it allows deeper checkout customisation, custom Shopify Functions for discount, shipping and payment rules, extra expansion stores and lower fees on third-party payment providers.',
          'I build and customise Shopify Plus stores for brands that need those features, and help stores decide whether Plus will pay for itself before they upgrade.',
        ],
        points: [
          'Checkout extensions and checkout branding',
          'Shopify Functions for custom rules',
          'Expansion stores for other markets',
          'B2B and wholesale at scale',
          'Moving to Plus from Magento or another platform',
          'One theme kept consistent across several stores',
        ],
        questions: [
          [
            'Do I need Shopify Plus?',
            'Most stores do not. Consider Plus when checkout rules, several stores, trade buyers at scale or sales volume make the higher plan cost worth paying.',
          ],
        ],
        link: ['Shopify Plus development', '/platforms/shopify/shopify-plus/'],
      },
      {
        eyebrow: 'SHOPIFY STORE DESIGN',
        art: 'page-store',
        title: 'Shopify store design and',
        accent: 'theme customisation services.',
        paragraphs: [
          'Most Shopify stores start from a theme. Good Shopify store design turns that theme into a shop that fits your products: clear collections, product pages that answer buying questions, and a mobile journey with no dead ends.',
          'I customise themes through their settings, sections and blocks, and write Liquid where the theme cannot do what you need. Changes are prepared in an unpublished copy of the theme and published only after you approve them, so the live store keeps selling.',
        ],
        points: [
          'Homepage and navigation',
          'Collections and filters',
          'Product page layout and variants',
          'Cart, upsells and delivery information',
          'Trust details: reviews, returns, contact',
          'Mobile checks on real phones',
        ],
        questions: [
          [
            'Can you customise the theme I already have?',
            'Yes. Changes are made in a duplicate theme, reviewed with you on a preview link and published when you approve.',
          ],
        ],
        link: ['Shopify store setup and design', '/platforms/shopify/store-setup/'],
      },
      {
        eyebrow: 'IS SHOPIFY WORTH IT?',
        art: 'obj-platform',
        flip: true,
        title: 'Is Shopify worth it,',
        accent: 'and is it legit?',
        paragraphs: [
          'Shopify is a legitimate, publicly listed commerce company, founded in Canada in 2006, and it runs millions of online stores. It is worth it when you want to sell online without looking after hosting, security or software updates, and you are happy to pay a monthly plan plus any apps.',
          'It is a weaker fit for content-heavy websites with a small shop, where WordPress with WooCommerce may suit better, or for a handful of products beside a service website, where Wix or Squarespace can be enough. Shop, the app with the same owner, is Shopify’s shopping app for buyers; Shopify is the platform that merchants use to run their stores.',
        ],
        questions: [
          [
            'Is Shopify safe for buyers and sellers?',
            'Shopify is certified PCI DSS Level 1 for card payments. Scams come from fake shops, not the platform, so buyers should check a store’s contact details, policies and reviews.',
          ],
        ],
        link: ['Is Shopify worth it?', '/is-shopify-worth-it/'],
      },
      {
        eyebrow: 'COMPARE PLATFORMS',
        art: 'page-merge',
        questionsLeft: true,
        title: 'Shopify vs Magento, BigCommerce,',
        accent: 'WooCommerce, Wix and Squarespace.',
        paragraphs: [
          'Each platform suits a different kind of store. Etsy is different again: it is a marketplace that brings you buyers, but the customer relationship belongs to Etsy, so many sellers run a Shopify store alongside it.',
        ],
        table: {
          caption: 'Shopify compared with other e-commerce platforms',
          head: ['Platform', 'Best for', 'Main trade-off'],
          rows: [
            [
              'Shopify',
              'Stores that want managed hosting and a large app store',
              'Monthly plan and app costs',
            ],
            [
              'Magento (Adobe Commerce)',
              'Large catalogues with a development team',
              'Hosting, updates and developer costs are yours',
            ],
            [
              'BigCommerce',
              'Stores wanting more built-in features',
              'Smaller theme and app ecosystem',
            ],
            [
              'WooCommerce',
              'Content-led stores on WordPress',
              'You look after hosting and updates',
            ],
            ['Wix or Squarespace', 'A small shop beside a service website', 'Fewer store features'],
          ],
        },
        questions: [
          [
            'Can you move my store from Shopify to WordPress?',
            'Yes. Products, customers and orders move to WooCommerce, and old addresses are redirected so search traffic is kept.',
          ],
          [
            'Can you move my store to Shopify from Magento, BigCommerce or Wix?',
            'Yes. Products, customers and order history are mapped, the storefront is rebuilt on Shopify and every old URL is redirected.',
          ],
        ],
        link: ['Migrate to Shopify', '/platforms/shopify/migration/'],
      },
      {
        eyebrow: 'SHOPIFY SEO',
        art: 'obj-search',
        flip: true,
        title: 'How to add keywords to a Shopify website',
        accent: 'and get found.',
        paragraphs: [
          'Shopify handles the technical basics of SEO: it creates the sitemap, adds canonical tags and serves every store over HTTPS. Getting found still depends on the words on each page and how the store is organised. Add your main keywords in these places:',
        ],
        points: [
          'Page title and meta description, in each “Search engine listing”',
          'The URL handle of products and collections',
          'Product and collection descriptions',
          'Headings on pages and blog posts',
          'Image alt text',
          'Blog posts that answer buyers’ questions',
        ],
        questions: [
          [
            'Is Shopify good for SEO?',
            'Yes. The technical basics are handled for you. Rankings then depend on useful content, a clear collection structure, speed and links from other sites.',
          ],
        ],
        link: ['Shopify SEO services', '/platforms/shopify/seo/'],
      },
    ],
    help: {
      eyebrow: 'SHOPIFY LOGIN AND SUPPORT',
      title: 'Looking for Shopify',
      accent: 'login or support?',
      intro:
        'These are Shopify’s own pages. I am an independent Shopify designer and developer, not Shopify, so I cannot reach your account through them. For hands-on help with your store, see Shopify store support.',
      items: [
        [
          'Log in to your Shopify store',
          'Sign in to your store admin on Shopify’s site.',
          'https://admin.shopify.com/',
        ],
        [
          'Shopify Help Center',
          'Shopify’s guides, and the way to contact Shopify Support.',
          'https://help.shopify.com/',
        ],
        [
          'Shopify system status',
          'Check whether Shopify is having an outage right now.',
          'https://www.shopifystatus.com/',
        ],
        [
          'Shopify store support',
          'Hands-on help with changes, fixes and updates to your store.',
          '/platforms/shopify/maintenance/',
        ],
      ],
    },
    relatedTitle: 'Need a Build, a Redesign or a Platform Move?',
    relatedIntro:
      'A Shopify redesign improves the current store. A WooCommerce-to-Shopify migration also requires data mapping, redirects, integration replacement and launch planning.',
    faqs: [
      {
        question: 'Can you build a complete Shopify store?',
        answer:
          'Yes. I can support store structure, theme selection or customisation, page design, products and collections, app setup, responsive QA and launch preparation.',
      },
      {
        question: 'Can you redesign my live Shopify store without interrupting sales?',
        answer:
          'Yes. Redesign work is normally prepared in an unpublished theme, reviewed and tested before it replaces the live theme. Any data or app changes that affect operations are planned separately.',
      },
      {
        question: 'Do you customise existing Shopify themes?',
        answer:
          'Yes. I can configure theme settings, build reusable sections and make focused code changes where the business case justifies them.',
      },
      {
        question: 'Can you improve my product pages?',
        answer:
          'Yes. Product-page work can include content hierarchy, variant selection, trust information, delivery and returns, reviews, cross-selling and mobile usability.',
      },
      {
        question: 'Will you install every app I request?',
        answer:
          'I first check whether the theme or Shopify already covers the requirement. Each extra app can affect cost, speed and maintenance, so the stack should remain purposeful.',
      },
      {
        question: 'Can you migrate my WooCommerce store to Shopify?',
        answer:
          'Yes. That is handled as a separate replatforming project because products, customers, orders, content, integrations, URLs and launch sequencing all need individual planning.',
      },
      {
        question: 'Can you guarantee a conversion-rate increase?',
        answer:
          'No responsible designer can guarantee a specific increase without enough traffic, reliable measurement and controlled testing. I can remove common usability problems and build a stronger foundation for measurement and optimisation.',
      },
      {
        question: 'How much should a Shopify website cost?',
        answer:
          'My Shopify builds start from £250 for store setup with up to 10 products and 3 pages. Extra pages are from £50 and extra products from £3 each, and a custom design, migration or custom features add to the price. Shopify’s plan is paid separately to Shopify, from $19 a month on the Basic plan paid yearly. Every quote is fixed in writing before work starts.',
      },
      {
        question: 'How long does it take to build a Shopify store?',
        answer:
          'A store setup with up to 10 products usually takes two to three weeks once your products, photos and policies are ready. A customised theme takes about four to six weeks, a migration about six to eight weeks, and a custom theme or Shopify Plus build about eight to twelve weeks. You get the schedule in your written proposal.',
      },
      {
        question: 'Is Shopify legit and safe to use?',
        answer:
          'Yes. Shopify is a publicly listed commerce company founded in 2006, and it is certified PCI DSS Level 1 for handling card payments. The platform is safe; what needs checking is the individual store, so a good store shows clear contact details, policies and reviews.',
      },
      {
        question: 'Is Shopify worth it for a small business?',
        answer:
          'Usually, if selling online is central to the business. You get hosting, security, checkout and updates handled for a monthly fee. If you only sell a few items beside a service website, Wix or Squarespace can cost less; if content matters more than the shop, WordPress with WooCommerce may fit better.',
      },
      {
        question: 'What is Shopify Plus?',
        answer:
          'Shopify Plus is Shopify’s plan for high-volume and complex stores, starting from $2,300 a month. It adds deeper checkout customisation, custom Shopify Functions, expansion stores and lower fees on third-party payment providers. See Shopify Plus development for when it is worth it.',
      },
      {
        question: 'Is Shop the same as Shopify?',
        answer:
          'No. Shop is Shopify’s shopping app, used by buyers to find stores, pay quickly with Shop Pay and track orders. Shopify is the platform merchants use to build and run their stores. Both come from the same company.',
      },
      {
        question: 'Do I need a Shopify designer or a Shopify developer?',
        answer:
          'A designer if the store looks dated or loses buyers between product page and checkout; a developer if you need custom sections, apps or integrations a theme cannot provide. I do both, so you do not need to hire twice.',
      },
      {
        question: 'Who owns the store, theme and apps?',
        answer:
          'You do. The Shopify account, theme licence, apps, domain and all content and images are set up in your name and are your property. I work through a collaborator account, which you can remove at any time.',
      },
      {
        question: 'How do I add keywords to my Shopify store?',
        answer:
          'Open a product, collection, page or blog post, scroll to “Search engine listing” and edit the page title, meta description and URL handle. Then use the same keywords naturally in headings, descriptions and image alt text. Shopify SEO services cover this across a whole store.',
      },
    ],
    ctaTitle: 'Ready to Improve Your Shopify Store?',
    ctaCopy:
      'Share your store URL, catalogue size, target market and the biggest problem you want to solve. I will recommend a focused build, redesign or optimisation scope.',
  },

  'platforms/wix': {
    path: 'platforms/wix',
    serviceType: 'Wix, Wix Studio, Studio Two and Wix Headless development',
    eyebrow: 'WIX WEBSITE DEVELOPMENT',
    heroTitle: 'Wix website design',
    heroAccent: 'and development.',
    intro:
      'Find the right Wix service for your project, from building or redesigning a website to setting up bookings, events or an online store. Compare the development options and choose the editing workflow that fits your team.',
    heroImage: 'wix-studio-neon-badge-e1786964662327.avif',
    heroImageAlt: 'Wix Studio platform badge',
    benefits: [
      'Wix and Wix Studio builds',
      'Responsive breakpoint control',
      'Business tools and CMS',
      'Headless frontend options',
    ],
    challengeEyebrow: 'CHOOSE THE WIX PATH THAT FITS THE PROJECT',
    challengeTitle: 'Wix Is No Longer One Editor With One Type of Website.',
    challengeIntro:
      'The best implementation depends on who will edit the site, how custom the layout must be, which Wix business tools are needed and whether a separate frontend is justified.',
    challenges: [
      {
        title: 'The current Wix site looks unfinished',
        description:
          'Inconsistent sections, oversized gaps, weak mobile layouts and unclear calls to action can make a self-built site feel less trustworthy.',
      },
      {
        title: 'The editor no longer fits the design ambition',
        description:
          'Wix Studio offers stronger responsive controls, while Studio Two introduces a newer editor and code model. Moving should be based on need, not novelty.',
      },
      {
        title: 'The project needs a custom frontend',
        description:
          'Wix Headless can keep Wix business capabilities while using a custom frontend, but authentication, hosting and feature parity require careful planning.',
      },
    ],
    scopeTitle: 'Wix Services for Straightforward Sites and Advanced Builds.',
    scopeIntro:
      'I select the simplest Wix approach that can deliver the required design, content workflow and business functionality.',
    services: [
      {
        title: 'Wix website design',
        description:
          'A polished, manageable website using Wix Editor and the platform’s built-in business tools.',
        outcome: 'A practical business website',
      },
      {
        title: 'Wix Studio development',
        description:
          'Responsive layouts, reusable design assets, CMS-driven pages and stronger breakpoint control.',
        outcome: 'A more flexible responsive build',
      },
      {
        title: 'Studio Two builds',
        description:
          'New projects or eligible transitions using Wix’s gradually rolling-out editor and updated development model.',
        outcome: 'A future-facing Wix workflow',
      },
      {
        title: 'Wix Headless development',
        description:
          'A custom frontend connected to Wix business solutions through the Wix SDK or APIs.',
        outcome: 'Frontend freedom with Wix backend tools',
      },
      {
        title: 'Wix redesign and responsiveness',
        description:
          'Improve desktop, tablet and mobile layouts while preserving required pages, content and functionality.',
        outcome: 'A more credible experience',
      },
      {
        title: 'Wix stores, bookings and CMS',
        description:
          'Configure commerce, appointments, forms, dynamic content and connected customer journeys.',
        outcome: 'Business tools that work together',
      },
    ],
    portfolioTitle: 'Selected Wix and Visual-Builder Projects.',
    portfolioIntro:
      'These projects show the range of Wix work, from a new catering website and an author website redesign to stores, booking-led businesses and focused homepage redesigns.',
    projects: [
      { ...pick('wix-catering-website'), tag: 'Wix catering website' },
      { ...pick('wix-author-website-redesign'), tag: 'Wix author website redesign' },
      {
        title: 'The Skin Lab',
        description:
          'A Wix service website expanded around treatment categories, a booking hub, internship content and interactive consultation ideas.',
        url: 'https://www.lovetheskinlab.com/',
        tag: 'Wix service website',
      },
      {
        title: 'Kocozee',
        description:
          'A simplified Wix storefront for children’s winter car-seat ponchos with clearer sizing, stronger imagery and direct purchase actions.',
        url: 'https://kocozee.com/',
        tag: 'Wix e-commerce',
      },
      {
        title: 'Blu Blu',
        description:
          'A focused Wix improvement project connecting a clearer brand presentation with the client’s Treatwell booking journey.',
        url: 'https://blublu.uk/',
        tag: 'Wix redesign',
      },
      {
        title: 'Johns Creek Botanicals',
        description:
          'A homepage redesign focused on a cleaner first impression and clearer product-led communication.',
        url: 'https://johnscreekbotanicals.com/',
        tag: 'Wix homepage design',
      },
      {
        title: 'Content Creator Hub',
        description:
          'A business website for creator education, presented as related visual-builder work without an unsupported Wix platform claim.',
        url: 'https://contentcreatorhub.de/',
        tag: 'Related business website work',
      },
      {
        title: 'Selected Website Portfolio',
        description:
          'Explore more business and e-commerce work across different platforms, industries and project scopes.',
        url: '/portfolio/',
        image: 'case-study-on-blue-and-red-background-scaled.avif',
        tag: 'More selected work',
      },
    ],
    processTitle: 'A Wix Workflow Built Around the Editor You Will Use.',
    processIntro:
      'Platform selection happens before visual production so the build does not become more complex than the business requires.',
    process: [
      {
        title: 'Requirements and editor fit',
        description:
          'Review content, business tools, integrations, editing needs and responsive expectations.',
        outcome: 'The right Wix approach',
      },
      {
        title: 'Structure and visual system',
        description:
          'Plan page hierarchy, conversion paths, reusable sections, styles and CMS patterns.',
        outcome: 'A consistent design direction',
      },
      {
        title: 'Responsive implementation',
        description:
          'Build across desktop, tablet and mobile, including dynamic content and Wix business tools.',
        outcome: 'A complete Wix experience',
      },
      {
        title: 'Testing and handover',
        description:
          'Check forms, bookings, store journeys, SEO settings, accessibility and editor usability.',
        outcome: 'A site your team can run',
      },
    ],
    decisionTitle: 'Wix Editor, Studio, Studio Two or Headless?',
    decisionCopy: [
      'Wix Editor is suitable for many straightforward business websites. Wix Studio adds more responsive and professional design control. Studio Two is gradually rolling out and should be chosen when access, project needs and its newer workflow align.',
      'Wix Headless is for projects that need a custom frontend while retaining Wix business capabilities. It adds development responsibility, so it should solve a real limitation rather than simply sounding more advanced.',
    ],
    decisionPoints: [
      'Wix Editor: straightforward sites and simple editing',
      'Wix Studio: advanced responsive visual builds',
      'Studio Two: eligible projects using the newer editor model',
      'Wix Headless: custom frontend with Wix business services',
    ],
    topics: [
      {
        eyebrow: 'HIRE A WIX EXPERT',
        art: 'page-agency',
        questions: [
          [
            'Can a Wix expert work on my site without my password?',
            'Yes. You invite them as a collaborator from Roles & Permissions in your Wix dashboard, and remove them whenever you like.',
          ],
        ],
        title: 'Hire a Wix website designer:',
        accent: 'freelancer, agency or Wix Marketplace?',
        paragraphs: [
          'You can find Wix help through the Wix Marketplace, where Wix lists its partners, through freelance marketplaces, through a Wix agency or by hiring an independent Wix designer directly. Agencies suit large projects that need several people at once; most small business websites are planned, designed and built just as well by one experienced Wix and Wix Studio designer.',
          'That is how I work: you deal with the person building the site, the price is fixed in writing, and the Wix account, premium plan, domain and billing stay in your name, because the site and everything on it are your property. Before you hire anyone, check:',
        ],
        points: [
          'Live Wix sites they built, opened on your phone',
          'How fast those sites load on mobile',
          'The account, plan, domain and billing are in your name',
          'Revision rounds and a fixed price, in writing',
          'SEO setup included, not an extra surprise',
          'Recorded training and who makes edits after launch',
        ],
        link: ['Wix website design', '/platforms/wix/website-design/'],
      },
      {
        eyebrow: 'WIX WEBSITE COST',
        art: 'obj-proposal',
        flip: true,
        title: 'How much is a Wix website?',
        accent: 'Plan, build and upkeep.',
        paragraphs: [
          'Wix is free to build and publish on a wixsite.com address with Wix branding. To connect your own domain and remove the Wix ads you need a premium plan. Wix’s plans page lists the prices below in US dollars, billed yearly, as of December 2026; prices vary by country, so check yours at checkout. Most yearly plans include a free domain for the first year, and new premium plans have a 14-day money-back guarantee.',
          'If you want the site built for you, my Wix and Wix Studio builds start from £400 for up to five pages, with extra pages from £50. The premium plan is always paid to Wix from your own account.',
        ],
        table: {
          caption: 'Wix premium plan prices, December 2026',
          head: ['Plan', 'About', 'Suits'],
          rows: [
            ['Light', '$17 a month', 'A simple personal or business site'],
            ['Core', '$29 a month', 'Small businesses taking payments'],
            ['Business', '$39 a month', 'Growing businesses and online stores'],
            ['Business Elite', '$159 a month', 'Larger stores and heavy use'],
          ],
        },
        questions: [
          [
            'Is Wix free?',
            'Yes, to build and publish on a wixsite.com address. A custom domain and an ad-free site need a premium plan.',
          ],
        ],
        link: ['What a Wix website costs', '/how-much-does-a-wix-website-cost/'],
      },
      {
        eyebrow: 'HOW LONG IT TAKES',
        art: 'obj-plan',
        flip: true,
        title: 'How long does a Wix website take?',
        accent: 'About two to four weeks.',
        paragraphs: [
          'A five-page Wix or Wix Studio website usually takes two to four weeks from the day your content is ready. Bookings, a store or a members area add about one to two weeks, and a redesign of an existing Wix site usually takes two to three weeks.',
          'You see the homepage design before anything else is built, so the direction is agreed early, and you approve each stage before the next one starts.',
        ],
        table: {
          caption: 'How long does a Wix website take? About two to four weeks.',
          head: ['Week', 'What happens', 'You approve'],
          rows: [
            ['Week 1', 'Call, page plan and homepage design', 'Sitemap and homepage'],
            ['Week 2', 'Remaining pages designed with your content', 'Page designs'],
            ['Week 3', 'Built in Wix, mobile layouts, apps and forms', 'Preview on your phone'],
            ['Week 4', 'SEO settings, testing, launch and training', 'Go-live'],
          ],
        },
        questions: [
          [
            'What slows a Wix project down?',
            'Content arriving late is the most common reason. Sending your text, images and logo at the start keeps the project on schedule.',
          ],
        ],
        link: ['Wix website design', '/platforms/wix/website-design/'],
      },
      {
        eyebrow: 'DIY OR HIRE',
        art: 'obj-builder',
        questionsLeft: true,
        title: 'Wix AI website builder, Harmony and templates',
        accent: 'vs hiring a designer.',
        paragraphs: [
          'Wix gives you several ways to build it yourself: the AI website builder drafts a site from a short chat, Wix Harmony combines AI help with visual editing, and the template library gives you a ready-made layout. For a few simple pages with copy you write yourself, that can be enough.',
          'Hiring a designer pays off when the website has to win enquiries or sales: when it needs bookings or a store, a structure planned for search, more than one language, or a design that looks like your brand rather than a template. It also pays off when your time is worth more than the build fee.',
        ],
        points: [
          'DIY fits: a few pages, simple contact form',
          'DIY fits: you write and update the copy',
          'Hire fits: bookings, a store or members',
          'Hire fits: SEO matters from launch',
          'Hire fits: several languages or locations',
          'Hire fits: a design that matches your brand',
        ],
        questions: [
          [
            'Can you finish a site I started with Wix AI?',
            'Yes. I keep what works, restructure the pages, and refine the design, copy and SEO settings before launch.',
          ],
        ],
        link: ['Wix Harmony', '/platforms/wix/harmony/'],
      },
      {
        eyebrow: 'WIX TEMPLATES',
        art: 'page-layers',
        flip: true,
        title: 'Wix template and Wix Studio template',
        accent: 'customisation.',
        paragraphs: [
          'A template is a starting layout, not a finished website. Customising one well means replacing the demo content with your own page structure, setting fonts, colours and spacing as one consistent design system, fixing every breakpoint on tablet and mobile, and adding only the Wix apps you need.',
          'Choose carefully: Wix does not let you switch the template of an existing site. A different template means a new site and moving the content and domain across, which I can do while keeping your URLs.',
        ],
        points: [
          'Template chosen around your pages, not looks alone',
          'Demo content replaced with your structure',
          'Fonts, colours and spacing set once, site-wide',
          'Tablet and mobile layouts checked',
          'Wix apps added only where needed',
          'Training to add pages that still match',
        ],
        questions: [
          [
            'Can I change my Wix template?',
            'Not on an existing site. Wix does not allow switching templates, so the new design is built as a new site and the content and domain are moved across.',
          ],
        ],
        link: ['Wix template customisation', '/platforms/wix/template-customisation/'],
      },
      {
        eyebrow: 'WIX SEO',
        art: 'obj-search',
        title: 'Is Wix good for SEO?',
        accent: 'Yes, with the right setup.',
        paragraphs: [
          'Wix covers the technical basics: an automatic sitemap, HTTPS, mobile layouts, editable page titles, descriptions and URLs, structured data settings and a URL Redirect Manager. Whether a Wix site ranks then depends on what any site depends on: useful pages, a clear structure, speed and links. To add keywords to a Wix website, use them in:',
        ],
        points: [
          'The SEO title and meta description of each page',
          'The page URL slug',
          'One clear H1 heading and logical subheadings',
          'The page text, written for people first',
          'Image alt text',
          'Blog posts that answer customers’ questions',
        ],
        questions: [
          [
            'How do I redirect pages in Wix?',
            'Open the URL Redirect Manager in your dashboard’s SEO tools, add the old URL and choose the new page. Wix then sends visitors and search engines there with a 301 redirect.',
          ],
        ],
        link: ['Wix SEO services', '/platforms/wix/seo/'],
      },
      {
        eyebrow: 'WIX FOR SMALL BUSINESS',
        art: 'obj-booking',
        flip: true,
        questionsLeft: true,
        title: 'Wix website builder for small business:',
        accent: 'what it handles well.',
        paragraphs: [
          'Wix suits small businesses that want to edit their own site and run everyday tasks from one dashboard. Its built-in apps cover most small business needs without extra software, and I set each one up around how your customers actually book, buy or sign up.',
        ],
        points: [
          'Bookings and appointments with Wix Bookings',
          'An online shop with Wix Stores',
          'Events and ticket sales',
          'Restaurant menus, orders and reservations',
          'Members areas and paid plans',
          'A blog and CMS collections',
        ],
        questions: [
          [
            'Is Wix good for a small business website?',
            'Yes, for most service businesses, shops with a modest catalogue and local trades. It is less suited to very large content sites or complex custom features.',
          ],
        ],
        link: ['Wix booking website', '/platforms/wix/booking-website/'],
      },
      {
        eyebrow: 'COMPARE PLATFORMS',
        art: 'page-merge',
        title: 'Wix vs Squarespace, Shopify,',
        accent: 'WordPress and Webflow.',
        paragraphs: [
          'Wix, Squarespace and Shopify are hosted builders; WordPress and Webflow give you more control at the cost of more set-up or skill. The right one depends on what the site must do and who will edit it.',
        ],
        table: {
          caption: 'Wix compared with other website platforms',
          head: ['Platform', 'Best for', 'Main trade-off'],
          rows: [
            [
              'Wix',
              'Service businesses wanting easy editing and built-in apps',
              'Content is hard to move to another platform',
            ],
            [
              'Squarespace',
              'Design-led brands and portfolios',
              'Fewer apps and less layout freedom',
            ],
            ['Shopify', 'Stores where selling comes first', 'Monthly plan plus app costs'],
            [
              'WordPress',
              'Content-heavy sites and full control',
              'You look after hosting and updates',
            ],
            [
              'Webflow',
              'Design teams wanting custom CMS layouts',
              'A steeper learning curve to edit',
            ],
          ],
        },
        questions: [
          [
            'Is Wix better than Squarespace?',
            'Wix has more apps and layout freedom; Squarespace has tighter design defaults and a simpler editor. For bookings and many add-ons pick Wix; for a polished portfolio pick Squarespace.',
          ],
        ],
        link: ['Wix vs Squarespace', '/wix-vs-squarespace/'],
      },
      {
        eyebrow: 'HOSTING AND DOMAINS',
        art: 'obj-platform',
        flip: true,
        title: 'Wix hosting, domains',
        accent: 'and moving a site.',
        paragraphs: [
          'Hosting is included in every Wix plan, so there is no separate web host to pay or manage, but a Wix site cannot be hosted anywhere else. You can buy your domain through Wix, free for the first year with most yearly plans, or connect a domain you already own by changing its DNS settings. Either way, keep the domain registered in your own name.',
          'If you outgrow Wix, the content is rebuilt on the new platform and every old URL is redirected. I handle moves from Wix to WordPress and from WordPress to Wix, and Wix stores to Shopify.',
        ],
        questions: [
          [
            'Can I transfer my domain away from Wix?',
            'Yes. Once the 60-day lock after purchase has passed, you can unlock the domain and transfer it to another registrar using the transfer code from your Wix account.',
          ],
        ],
        link: ['Wix to WordPress migration', '/wix-to-wordpress-migration/'],
      },
    ],
    help: {
      eyebrow: 'WIX LOGIN AND SUPPORT',
      title: 'Looking for Wix',
      accent: 'login or customer care?',
      intro:
        'These are Wix’s own pages. I am an independent Wix designer and developer, not Wix, so I cannot reach your account or billing through them. For hands-on help with your site, see Wix website maintenance.',
      items: [
        [
          'Log in to Wix',
          'Sign in to your Wix account and dashboard.',
          'https://users.wix.com/signin',
        ],
        [
          'Wix Help Center',
          'Wix’s own guides, and the way to contact Wix Customer Care.',
          'https://support.wix.com/',
        ],
        [
          'Wix system status',
          'Check whether Wix is having a service problem right now.',
          'https://status.wix.com/',
        ],
        [
          'Wix website maintenance',
          'Hands-on help with changes, fixes and updates to your site.',
          '/platforms/wix/website-maintenance/',
        ],
      ],
    },
    relatedTitle: 'Stay on Wix or Move to WordPress?',
    relatedIntro:
      'A Wix redesign is often enough when the platform still supports the business. Migration becomes relevant when ownership, content architecture, plugins or custom development needs have materially changed.',
    faqs: [
      {
        question: 'What is the difference between Wix and Wix Studio?',
        answer:
          'Wix Editor is designed for straightforward visual website building. Wix Studio offers more advanced responsive controls, design systems, team workflows and development capabilities for professional projects.',
      },
      {
        question: 'What is Wix Studio Two?',
        answer:
          'Studio Two is Wix’s newer editor and code model. Wix states that it is rolling out gradually, so availability can vary. I assess access and project fit before recommending it.',
      },
      {
        question: 'What is Wix Headless?',
        answer:
          'Wix Headless lets a custom frontend use Wix business capabilities through Wix-managed or self-managed development paths. It is useful when the frontend needs more freedom than an editor-built site.',
      },
      {
        question: 'Can you redesign my current Wix website?',
        answer:
          'Yes. I can improve the visual system, page hierarchy, responsive behaviour, content presentation and calls to action while preserving the required content and business tools.',
      },
      {
        question: 'Can you fix only the mobile and tablet versions?',
        answer:
          'Yes. I can audit and repair responsive layouts without redesigning the entire desktop site, provided the existing structure allows a reliable fix.',
      },
      {
        question: 'Can you add Wix Stores or bookings?',
        answer:
          'Yes. I can configure Wix Stores, bookings, forms, CMS content and related customer journeys, depending on your plan and operational requirements.',
      },
      {
        question: 'Should I use Wix Headless for a normal business website?',
        answer:
          'Usually not. A standard Wix or Wix Studio build is often faster and easier to maintain. Headless is most useful when a custom frontend, framework or integration requirement clearly justifies the added complexity.',
      },
      {
        question: 'Is Wix free?',
        answer:
          'Wix has a free plan that lets you build and publish a site on a wixsite.com address with Wix branding. To use your own domain and remove the Wix ads you need a premium plan, from about $17 a month billed yearly on the Light plan; taking payments needs the Core plan or above. Prices vary by country.',
      },
      {
        question: 'How much does a Wix website cost?',
        answer:
          'Two parts: the Wix premium plan, paid to Wix, and the design and build if you hire someone. My Wix and Wix Studio builds start from £400 for up to five pages, with extra pages from £50. Bookings, a store, members areas or copywriting add to the scope, and the price is fixed in writing before work starts.',
      },
      {
        question: 'How long does it take to build a Wix website?',
        answer:
          'A five-page Wix or Wix Studio website usually takes two to four weeks from the day your content is ready. Bookings, a store or a members area add about one to two weeks, and a redesign usually takes two to three weeks. You get the schedule in your written proposal.',
      },
      {
        question: 'Is Wix good for SEO?',
        answer:
          'Yes. Wix handles sitemaps, HTTPS, mobile layouts, structured data and redirects, and lets you edit every page title, description and URL. What decides rankings is the same on any platform: useful pages, a clear structure, speed and links from other sites.',
      },
      {
        question: 'How do I add keywords to my Wix website?',
        answer:
          'Open the page in the editor, go to its SEO settings and put the main keyword in the SEO title, meta description and URL slug. Then use it naturally in the H1 heading, the opening paragraph, subheadings and image alt text. The Wix SEO Setup Checklist in your dashboard walks you through the basics.',
      },
      {
        question: 'How do I redirect pages in Wix?',
        answer:
          'Use the URL Redirect Manager in your dashboard’s SEO tools. Add the old URL, choose the page it should go to, and Wix sets up a 301 redirect so visitors and search engines reach the new page. Always redirect old URLs when you rename or remove a page.',
      },
      {
        question: 'Which is better, Wix or Squarespace?',
        answer:
          'Neither is better for everyone. Wix has more apps and more layout freedom, which suits bookings, events and service businesses. Squarespace has tighter design defaults and a simpler editor, which suits portfolios and design-led brands. Wix vs Squarespace compares them in detail.',
      },
      {
        question: 'Do I own my Wix website and domain?',
        answer:
          'Yes. The Wix account, premium plan, domain, billing and all content and images are in your name and are your property. I work as a collaborator on your site, which you can remove at any time. Note that Wix sites cannot be exported to another platform, so a move means rebuilding.',
      },
      {
        question: 'Can I edit my Wix site myself after launch?',
        answer:
          'Yes. The site is built so you can change text, images and pages yourself, and you get a recorded walkthrough of the edits you will make most. If you would rather hand changes over, Wix website maintenance covers them.',
      },
    ],
    ctaTitle: 'Not Sure Which Wix Option Fits Your Website?',
    ctaCopy:
      'Send your current site, required features and design references. I will recommend whether to improve the existing editor build, move to Wix Studio, consider Studio Two or plan a headless frontend.',
  },

  'wix-to-wordpress-migration': {
    path: 'wix-to-wordpress-migration',
    serviceType: 'Wix to WordPress migration and redesign',
    eyebrow: 'WIX TO WORDPRESS MIGRATION',
    heroTitle: 'Move From Wix to WordPress',
    heroAccent: 'Without Losing the Website’s Value.',
    intro:
      'I rebuild Wix websites in WordPress with a planned content, design and SEO transition. The migration covers more than copying text: pages, media, forms, key URLs, mobile behaviour, analytics and launch sequencing all need to work together.',
    heroImage: 'Oderinde-Stephen-human-picture-with-google-wix-shopify-website-logo.avif',
    heroImageAlt: 'Website specialist with Wix, search and commerce platform symbols',
    benefits: [
      'Page-by-page migration plan',
      'SEO-aware URL mapping',
      'Responsive WordPress rebuild',
      'Launch and redirect checks',
    ],
    challengeEyebrow: 'MIGRATION IS A REBUILD, NOT A COPY BUTTON',
    challengeTitle: 'A Safe Move Protects Content, Search Visibility and Customer Journeys.',
    challengeIntro:
      'Wix and WordPress use different themes, apps and content systems. The design is normally recreated in WordPress while the valuable parts of the existing website are deliberately preserved or improved.',
    challenges: [
      {
        title: 'The Wix design cannot simply be exported',
        description:
          'Content and media can be transferred in different ways, but the visual layout, Wix apps and editor behaviour usually need to be rebuilt for WordPress.',
      },
      {
        title: 'Changing URLs can damage search traffic',
        description:
          'Every important old URL needs a destination. Redirects, metadata, internal links and indexability should be checked before and after launch.',
      },
      {
        title: 'Forms and business tools need replacements',
        description:
          'Bookings, stores, members, automations and third-party tools may require new WordPress plugins or a revised workflow.',
      },
    ],
    scopeTitle: 'A Complete Wix-to-WordPress Migration Scope.',
    scopeIntro:
      'The exact method depends on site size, blog volume, business functionality and whether the design is being preserved or improved.',
    services: [
      {
        title: 'Content and URL inventory',
        description:
          'Record pages, posts, media, forms, metadata, high-value URLs and connected tools before rebuilding.',
        outcome: 'Nothing important is overlooked',
      },
      {
        title: 'WordPress design rebuild',
        description:
          'Recreate or improve the approved visual direction with reusable, responsive WordPress sections.',
        outcome: 'A familiar but stronger website',
      },
      {
        title: 'Content and media migration',
        description:
          'Transfer and format pages, posts and media, with manual review where automated import is insufficient.',
        outcome: 'Usable WordPress content',
      },
      {
        title: 'SEO transition planning',
        description:
          'Map old URLs, preserve key on-page elements and prepare crawlable internal links and redirects.',
        outcome: 'Reduced migration risk',
      },
      {
        title: 'Forms and integrations',
        description:
          'Replace Wix-specific features with appropriate WordPress tools and test the complete user journey.',
        outcome: 'Business functions restored',
      },
      {
        title: 'Domain switch and monitoring',
        description:
          'Coordinate launch, SSL, redirects, analytics and post-launch checks on critical pages.',
        outcome: 'A controlled transition',
      },
    ],
    portfolioTitle: 'Migration and WordPress Rebuild Experience.',
    portfolioIntro:
      'The featured migration is supported by WordPress redesign work that demonstrates content preservation, responsive rebuilding and production launch experience.',
    projects: [
      {
        title: 'Vorsorgen & Vererben',
        description:
          'A Wix-to-WordPress migration for a German legal-services website, including responsive rebuilding, contact functionality and domain transition.',
        url: 'https://www.vorsorgenundvererben.de/',
        tag: 'Wix to WordPress migration',
      },
      commonProjects.baumgaertner,
      commonProjects.born,
      commonProjects.agentur,
      commonProjects.bauhelden,
      commonProjects.pipePatch,
    ],
    processTitle: 'A Migration Process With Clear Checkpoints.',
    processIntro:
      'The existing Wix site remains the reference until the WordPress replacement is ready, reviewed and prepared for launch.',
    process: [
      {
        title: 'Audit and migration map',
        description:
          'Inventory content, URLs, rankings, functionality, integrations and domain settings.',
        outcome: 'A documented migration scope',
      },
      {
        title: 'WordPress staging build',
        description:
          'Create the new structure and responsive design away from the live Wix website.',
        outcome: 'A reviewable replacement',
      },
      {
        title: 'Content, functions and redirects',
        description:
          'Move content, rebuild forms and tools, and map every priority old URL to its new destination.',
        outcome: 'A complete transition setup',
      },
      {
        title: 'Launch and verification',
        description:
          'Connect the domain, test redirects, forms, analytics and indexing signals, then monitor key pages.',
        outcome: 'A controlled go-live',
      },
    ],
    decisionTitle: 'When Does Moving From Wix to WordPress Make Sense?',
    decisionCopy: [
      'Migration is worthwhile when WordPress solves a clear long-term requirement: deeper content architecture, greater hosting control, a specific plugin ecosystem or development flexibility.',
      'If the main issue is only visual quality or mobile responsiveness, redesigning the Wix site may be faster and less risky. I can assess both paths before you commit to a rebuild.',
    ],
    decisionPoints: [
      'Your content structure has outgrown the current setup',
      'You need WordPress-specific plugins or workflows',
      'You want more control over hosting and technical architecture',
      'The redesign already justifies rebuilding most pages',
    ],
    relatedTitle: 'Compare Migration With a Wix Redesign First.',
    relatedIntro:
      'The best recommendation depends on what is broken today and what the business will need over the next few years.',
    faqs: [
      {
        question: 'Can I move from WordPress to Wix instead?',
        answer:
          'Yes, though no tool recreates a WordPress site in Wix. Wix can import WordPress blog posts into Wix Blog, which is worth testing on your site; pages, design, plugins and forms are rebuilt with Wix tools and apps, and every old WordPress URL needs a 301 redirect in Wix’s URL Redirect Manager. The guide on moving from WordPress to Wix covers what transfers and what must be rebuilt.',
      },
      {
        question: 'Is Wix or WordPress better for a small business website?',
        answer:
          'Wix suits owners who want hosting, security and updates handled for them and an editor anyone can use. WordPress suits sites that need more control over content structure, plugins, hosting and code. Both can rank and convert well; the better choice is the one your team will keep up to date.',
      },
      {
        question: 'Can a Wix website be transferred directly to WordPress?',
        answer:
          'Not as a complete editable design. Content and media can be migrated using a mix of feeds, tools and manual work, but the Wix layout and Wix-specific apps normally need to be rebuilt in WordPress.',
      },
      {
        question: 'Will I lose my Google rankings?',
        answer:
          'Any platform migration carries risk. A careful inventory, URL mapping, 301 redirects, metadata preservation, internal-link review and post-launch monitoring help reduce that risk, but no one can guarantee unchanged rankings.',
      },
      {
        question: 'Can you keep the same design?',
        answer:
          'Yes, the design can usually be recreated closely, or improved during the move. Responsive behaviour and platform-specific features may need adjusted implementation.',
      },
      {
        question: 'Can you migrate my Wix blog?',
        answer:
          'Yes. The best method depends on the number of posts, media structure and formatting. Imported content is reviewed because automated transfers rarely reproduce every detail perfectly.',
      },
      {
        question: 'What happens to my Wix forms and bookings?',
        answer:
          'Wix-specific tools do not move directly. I document each workflow and recommend WordPress replacements or external services, then rebuild and test the required journey.',
      },
      {
        question: 'How is the domain moved?',
        answer:
          'The domain can be connected to the new hosting or transferred where appropriate. DNS, email records and SSL need careful handling so the website move does not unnecessarily interrupt other services.',
      },
      {
        question: 'Should I migrate or redesign on Wix?',
        answer:
          'If Wix still supports your content, integrations and growth plans, a redesign may be the better investment. Migration is most useful when WordPress solves a genuine platform limitation.',
      },
    ],
    ctaTitle: 'Planning a Move From Wix to WordPress?',
    ctaCopy:
      'Send your Wix URL and tell me what must stay, what should improve and why you want to move. I will outline the likely migration scope, key risks and the right next step.',
  },

  'woocommerce-shopify-migration': {
    path: 'woocommerce-shopify-migration',
    serviceType: 'WooCommerce to Shopify and Shopify to WooCommerce migration',
    eyebrow: 'WOOCOMMERCE ↔ SHOPIFY MIGRATION',
    heroTitle: 'Move Your Store Between WooCommerce and Shopify',
    heroAccent: 'With a Controlled Replatforming Plan.',
    intro:
      'I help online stores migrate from WooCommerce to Shopify or from Shopify to WooCommerce. The work covers products, customers, historical orders, content, design, integrations, SEO redirects and launch testing so the new platform supports both shoppers and store operations.',
    heroImage: 'woocommerce-neon-badge-e1786964484271.avif',
    heroImageAlt: 'WooCommerce e-commerce platform badge',
    benefits: [
      'Data migration planning',
      'Storefront rebuild',
      'SEO redirect mapping',
      'Checkout and operations testing',
    ],
    challengeEyebrow: 'ECOMMERCE REPLATFORMING WITHOUT GUESSWORK',
    challengeTitle: 'The Data Import Is Only One Part of a Successful Store Migration.',
    challengeIntro:
      'Products and customers may move through CSV, migration tools or APIs. The real project also includes theme rebuilding, app replacement, content, tax and shipping settings, redirects, analytics and operational readiness.',
    challenges: [
      {
        title: 'Not every data type moves the same way',
        description:
          'Products, customers, orders, coupons, reviews, pages and subscriptions can have different transfer limits and privacy requirements.',
      },
      {
        title: 'Platform features do not map one-to-one',
        description:
          'A WooCommerce plugin may require a Shopify app, while a Shopify app may need a WooCommerce extension or custom workflow.',
      },
      {
        title: 'A rushed switch can affect revenue and SEO',
        description:
          'Broken variants, missing images, incorrect shipping, failed payments and unmapped URLs can damage both customer trust and organic traffic.',
      },
    ],
    scopeTitle: 'Migration Services in Both Directions.',
    scopeIntro:
      'The project is scoped after reviewing catalogue size, order history, customer data, subscriptions, integrations and the desired storefront design.',
    services: [
      {
        title: 'WooCommerce to Shopify',
        description:
          'Prepare data, rebuild the storefront, configure Shopify operations and replace WordPress-specific commerce tools.',
        outcome: 'A managed-commerce setup',
      },
      {
        title: 'Shopify to WooCommerce',
        description:
          'Set up WordPress and WooCommerce, migrate supported store records and recreate required commerce workflows.',
        outcome: 'More platform control',
      },
      {
        title: 'Data mapping and test migration',
        description:
          'Define source and destination fields, clean records and validate representative products and orders first.',
        outcome: 'Fewer migration surprises',
      },
      {
        title: 'Storefront design rebuild',
        description:
          'Recreate or improve homepage, collections, products, cart and supporting content for the new platform.',
        outcome: 'A coherent new storefront',
      },
      {
        title: 'SEO and redirect plan',
        description:
          'Map product, category, page and blog URLs, then validate priority redirects after launch.',
        guide: {
          lead: 'The step-by-step guide shows how to',
          text: 'build a WooCommerce to Shopify redirect map',
          href: '/woocommerce-to-shopify-redirect-map/',
        },
        outcome: 'Protected discovery paths',
      },
      {
        title: 'Operational launch testing',
        description:
          'Test payments, shipping, tax, discounts, emails, analytics, inventory and fulfilment connections.',
        outcome: 'A store ready to trade',
      },
    ],
    portfolioTitle: 'Selected E-commerce Work Supporting Replatforming Projects.',
    portfolioIntro:
      'These examples demonstrate product presentation and store UX. Migration claims are only made where a migration is documented.',
    projects: [
      {
        title: 'BBalltopia',
        description:
          'Shopify storefront and lifecycle improvements spanning merchandising, product messaging, reviews, shipping and Klaviyo flows.',
        url: '/portfolio/',
        image: 'shopify-neon-badge-e1786951542736.avif',
        tag: 'Shopify store improvement',
      },
      commonProjects.pipePatch,
      {
        title: 'ValueYourWatch',
        description:
          'A premium watch marketplace redesign focused on homepage hierarchy, shop presentation and responsive confidence.',
        url: 'https://valueyourwatch.com/',
        tag: 'E-commerce redesign',
      },
      {
        title: 'Book Muse Club',
        description:
          'A books and membership commerce experience combining products with a community-led proposition.',
        url: 'https://bookmuseclub.com/',
        tag: 'Related e-commerce work',
      },
      {
        title: 'GymRoos',
        description:
          'Fitness retail with product-led navigation and a catalogue designed for direct online purchase.',
        url: 'https://gymroos.com.au/',
        tag: 'Related e-commerce work',
      },
      {
        title: 'Volta EV',
        description:
          'Electric mobility commerce where technical product information and buying confidence need to work together.',
        url: 'https://www.voltaev.co.uk/',
        tag: 'Related e-commerce work',
      },
    ],
    processTitle: 'A Staged Migration That Can Be Tested Before Cutover.',
    processIntro:
      'The source store stays authoritative until the destination has passed data, storefront and operational checks.',
    process: [
      {
        title: 'Replatforming audit',
        description:
          'Document data volume, integrations, content, SEO URLs, operations and the reasons for switching.',
        outcome: 'A realistic migration plan',
      },
      {
        title: 'Destination build and test import',
        description:
          'Configure the new platform and validate a representative data sample before full migration.',
        outcome: 'Confirmed mappings',
      },
      {
        title: 'Full migration and QA',
        description:
          'Transfer agreed records, rebuild the design and test products, customers, orders and integrations.',
        outcome: 'A launch-ready destination',
      },
      {
        title: 'Cutover and monitoring',
        description:
          'Run final data steps, connect the domain, activate redirects and monitor orders and priority URLs.',
        outcome: 'A controlled platform switch',
      },
    ],
    decisionTitle: 'Choose the Platform That Fits Your Operating Model.',
    decisionCopy: [
      'Shopify manages more of the core commerce infrastructure and can simplify routine platform operations. WooCommerce offers deeper WordPress integration and more control over hosting, code and the surrounding content system.',
      'Neither platform is automatically better for every store. The decision should consider total cost, internal skills, catalogue complexity, integrations, markets, content needs and how much technical responsibility you want to keep.',
    ],
    decisionPoints: [
      'Shopify: managed platform and streamlined administration',
      'WooCommerce: WordPress flexibility and hosting control',
      'Both: require careful app, payment and fulfilment planning',
      'Migration value must justify cost, disruption and retraining',
    ],
    relatedTitle: 'Need Help Choosing the Migration Direction?',
    relatedIntro:
      'I can review the current store and compare the real operating implications before you commit to Shopify or WooCommerce.',
    faqs: [
      {
        question: 'I want to migrate my online store to WooCommerce. What are my options?',
        answer:
          'There are three common routes. For a small or simple catalogue, use WooCommerce’s built-in CSV product importer, with an import extension for customers and orders. For a larger store on Shopify, Wix, Squarespace or another platform, a paid automated migration service can copy products, customers and orders. For complex data, a custom migration through the source platform’s API gives the most control. In every case the storefront is rebuilt in a WordPress theme, payments, shipping and taxes are set up again and old URLs are redirected.',
      },
      {
        question: 'What does a WooCommerce migration include?',
        answer:
          'It depends on what is moving. A platform migration, from WooCommerce to Shopify or from another platform to WooCommerce, maps and imports the store data and rebuilds the storefront. A WooCommerce site migration to new hosting moves the whole WordPress site, database and files as they are; it is simpler, but still needs a short order freeze or final sync so no orders are lost during the switch.',
      },
      {
        question: 'How is WooCommerce data migrated to Shopify?',
        answer:
          'Export and clean the data, map WooCommerce fields to Shopify fields (variations become variants, categories usually become collections), test-import a sample and check it against the live store, then run the full import. Orders placed while the new store is being built are brought across in a final sync just before the domain switches.',
      },
      {
        question: 'What can be migrated from WooCommerce to Shopify?',
        answer:
          'Products and customers can be moved with Shopify-supported methods such as its Store Migration app or CSV workflows. Historical orders and other data may require third-party tools, APIs or a tailored method.',
      },
      {
        question: 'What can be migrated from Shopify to WooCommerce?',
        answer:
          'Depending on the selected tool and store setup, products, variations, images, customers, orders, coupons, pages, posts and some store settings can be imported. Every data type still needs validation.',
      },
      {
        question: 'Will customer passwords move to the new platform?',
        answer:
          'Usually not in a directly reusable form because platforms store credentials securely and differently. A customer account activation or password-reset plan is commonly required.',
      },
      {
        question: 'Can subscriptions and saved payment methods be migrated?',
        answer:
          'These are specialist areas with gateway, platform and compliance constraints. They need separate investigation before scope is confirmed, and some migrations require platform or payment-provider support.',
      },
      {
        question: 'How do you protect SEO during the migration?',
        answer:
          'I inventory important URLs, map old pages to the closest new destination, prepare 301 redirects, preserve useful content and metadata, update internal links and verify priority URLs after launch.',
      },
      {
        question: 'Will the store need a new design?',
        answer:
          'The existing theme cannot simply move between platforms. The storefront must be rebuilt using the destination theme system, which creates an opportunity to preserve the brand while improving the shopping journey.',
      },
      {
        question: 'How long does an e-commerce migration take?',
        answer:
          'Timing depends on catalogue and order volume, data quality, subscriptions, integrations, design scope and stakeholder testing. A discovery audit is required before a reliable schedule can be provided.',
      },
    ],
    ctaTitle: 'Considering a WooCommerce or Shopify Migration?',
    ctaCopy:
      'Share your current store, approximate product and order counts, essential integrations and the reason for switching. I will help you identify the migration risks, likely scope and next steps.',
  },
};

for (const service of compactServices) servicePages[service.path] = buildService(service);

export type ServiceLink = {
  href: string;
  label: string;
  description: string;
  group: 'websites' | 'systems' | 'platforms';
};

export const servicePageLinks: ServiceLink[] = [
  {
    href: '/platforms/wordpress/',
    label: 'WordPress design & development',
    description: 'Elementor, Divi, Bricks, WooCommerce and more.',
    group: 'platforms',
  },
  {
    href: '/platforms/shopify/',
    label: 'Shopify design & development',
    description: 'Themes, B2B, subscriptions, Markets and more.',
    group: 'platforms',
  },
  {
    href: '/platforms/wix/',
    label: 'Wix design & development',
    description: 'Editors, bookings, stores, events and more.',
    group: 'platforms',
  },
  {
    href: '/wix-to-wordpress-migration/',
    label: 'Wix to WordPress migration',
    description: 'Content, design, SEO and domain transition planning.',
    group: 'websites',
  },
  {
    href: '/woocommerce-shopify-migration/',
    label: 'WooCommerce ↔ Shopify migration',
    description: 'Store data, design, integrations and controlled cutover.',
    group: 'websites',
  },
  ...compactServices.map((service) => ({
    href: `/${service.path}/`,
    label: service.label,
    description: service.short,
    group: service.group,
  })),
];
