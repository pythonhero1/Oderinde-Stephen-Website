// Platform guides: plain-language explanations of each platform, who it suits and how Stephen
// helps with it. Each guide links into the matching service pages. Keep facts general and
// durable: no prices, user counts or version-specific claims that will go out of date.

export type PlatformGuide = {
  slug: string;
  name: string;
  icon: string;
  group: 'cms' | 'commerce' | 'builder' | 'tools';
  kind: string;
  heroTitle: string;
  heroAccent: string;
  intro: string;
  what: string[];
  bestFor: string[];
  consider: string[];
  features: [string, string][];
  help: { title: string; text: string; href: string; link: string }[];
  compare: string[];
  faqs: [string, string][];
  service: { href: string; label: string };
  /** Where the guide is shown when it is part of a service page rather than its own page. */
  href?: string;
};

export const platformGroups = {
  cms: 'Content management',
  commerce: 'E-commerce',
  builder: 'Website builders',
  tools: 'Design & automation',
} as const;

export const platformGuides: PlatformGuide[] = [
  {
    slug: 'wordpress',
    name: 'WordPress',
    icon: 'website-cms-platform-icon.png',
    group: 'cms',
    kind: 'Open-source content management system',
    heroTitle: 'WordPress, explained for',
    heroAccent: 'business owners.',
    intro:
      'WordPress is a flexible, open-source platform for building websites you own and control. This guide explains what it is, when it is the right choice and how I can help you plan, build or improve a WordPress website.',
    what: [
      'WordPress is a content management system (CMS): software that lets you create and edit pages, posts and media without writing code. The open-source version is installed on hosting you choose, so you own the website files and data.',
      'Its strength is flexibility. Themes control the design, plugins add features such as forms, bookings, SEO tools and online stores, and page builders like Elementor or Divi make visual editing easier. That flexibility also means a WordPress site needs sensible choices and regular maintenance.',
    ],
    bestFor: [
      'Service businesses that publish content and want to grow over time',
      'Websites that need custom page layouts, blogs or resource libraries',
      'Businesses that want full ownership of their website and data',
      'Projects that may later add a store, bookings or integrations',
    ],
    consider: [
      'You need hosting, backups and regular updates for core, theme and plugins.',
      'Too many plugins can slow the site down or create conflicts.',
      'Security depends on good setup and ongoing maintenance.',
    ],
    features: [
      ['Content you can edit', 'Pages, posts, menus and media are managed from one dashboard.'],
      [
        'Plugins for almost anything',
        'Add forms, SEO, bookings, memberships or a store when needed.',
      ],
      ['Themes and page builders', 'Control the design with a theme or a visual builder.'],
      [
        'Strong SEO foundations',
        'Clean URLs, editable titles and structured content support search.',
      ],
    ],
    help: [
      {
        title: 'New WordPress websites',
        text: 'A custom WordPress website planned around your services, customers and enquiries.',
        href: '/platforms/wordpress/',
        link: 'WordPress development',
      },
      {
        title: 'Redesigns and rebuilds',
        text: 'Modernise an existing WordPress site without losing the content and rankings that already work.',
        href: '/website-redesign/',
        link: 'Website redesign',
      },
      {
        title: 'Speed and maintenance',
        text: 'Updates, backups, fixes and performance work that keep the site fast and secure.',
        href: '/website-maintenance/',
        link: 'Website maintenance',
      },
      {
        title: 'Moving to WordPress',
        text: 'Migrate from Wix or another builder with content, redirects and SEO handled carefully.',
        href: '/wix-to-wordpress-migration/',
        link: 'Wix to WordPress migration',
      },
    ],
    compare: ['woocommerce', 'elementor', 'wix', 'squarespace'],
    faqs: [
      [
        'Is WordPress free?',
        'The WordPress software is free and open source. You still pay for hosting, a domain and any premium themes or plugins your website needs.',
      ],
      [
        'Can I edit my WordPress website myself?',
        'Yes. Once the site is built, you can update text, images, pages and posts from the dashboard. I include guidance on how to manage your content.',
      ],
      [
        'Is WordPress good for SEO?',
        'WordPress gives you good control over page titles, descriptions, URLs and content structure. Results still depend on your content, speed and competition.',
      ],
    ],
    service: { href: '/platforms/wordpress/', label: 'Explore WordPress development' },
  },
  {
    slug: 'woocommerce',
    href: '/platforms/wordpress/woocommerce/',
    name: 'WooCommerce',
    icon: 'woocommerce-ecommerce-platform-icon.png',
    group: 'commerce',
    kind: 'E-commerce plugin for WordPress',
    heroTitle: 'WooCommerce: selling online',
    heroAccent: 'with WordPress.',
    intro:
      'WooCommerce turns a WordPress website into an online store. Learn how it works, when it is a better fit than a hosted store and how I can help you build or improve one.',
    what: [
      'WooCommerce is a free e-commerce plugin for WordPress. It adds products, a cart, checkout, payments, shipping, taxes and order management to a WordPress website.',
      'Because it runs on your own WordPress installation, you keep control of the store, its data and its design. Extensions add subscriptions, bookings, memberships and many payment and shipping options.',
    ],
    bestFor: [
      'Businesses that already use WordPress or publish lots of content',
      'Stores that need custom product options or unusual checkout rules',
      'Brands that want full ownership of their store and customer data',
      'Combining a store with a blog, services or a membership area',
    ],
    consider: [
      'You manage hosting, updates and security, or pay someone to.',
      'Large catalogues need good hosting and careful performance work.',
      'Some features need paid extensions.',
    ],
    features: [
      ['Flexible products', 'Simple, variable, digital and grouped products with custom fields.'],
      ['Payments and shipping', 'Connect popular payment gateways and shipping rules.'],
      ['Content and commerce together', 'Products, guides and service pages live on one website.'],
      ['Extensions', 'Add subscriptions, bookings, memberships and integrations as you grow.'],
    ],
    help: [
      {
        title: 'New WooCommerce stores',
        text: 'Product pages, checkout and payments set up around how your customers buy.',
        href: '/platforms/wordpress/woocommerce/',
        link: 'WooCommerce development',
      },
      {
        title: 'E-commerce strategy',
        text: 'Decide between WooCommerce, Shopify and other options before you build.',
        href: '/ecommerce-development/',
        link: 'E-commerce development',
      },
      {
        title: 'Moving between platforms',
        text: 'Move products, customers and orders between WooCommerce and Shopify with care.',
        href: '/woocommerce-shopify-migration/',
        link: 'WooCommerce ↔ Shopify migration',
      },
    ],
    compare: ['shopify', 'wordpress', 'squarespace'],
    faqs: [
      [
        'Is WooCommerce better than Shopify?',
        'Neither is better for everyone. WooCommerce gives more control and flexibility; Shopify is easier to run because hosting and updates are managed for you.',
      ],
      [
        'Do I need WordPress to use WooCommerce?',
        'Yes. WooCommerce is a WordPress plugin, so it runs on a WordPress website.',
      ],
      [
        'Can I sell digital products or services?',
        'Yes. WooCommerce supports digital downloads, and extensions can add bookings or subscriptions.',
      ],
    ],
    service: {
      href: '/platforms/wordpress/woocommerce/',
      label: 'Explore WooCommerce development',
    },
  },
  {
    slug: 'shopify',
    name: 'Shopify',
    icon: 'shopify-ecommerce-platform-icon.png',
    group: 'commerce',
    kind: 'Hosted e-commerce platform',
    heroTitle: 'Shopify, explained for',
    heroAccent: 'growing online stores.',
    intro:
      'Shopify is a hosted platform built for selling online. This guide covers what it does well, what to plan for and how I can help you launch or improve a Shopify store.',
    what: [
      'Shopify is an all-in-one e-commerce platform. Hosting, security, checkout and updates are managed by Shopify, so you can focus on products, marketing and orders.',
      'You choose a theme for the design and add features through apps. Shopify also supports selling in person and on other channels, with products and orders managed in one place.',
    ],
    bestFor: [
      'Businesses where selling products is the main goal',
      'Owners who want hosting and security handled for them',
      'Stores that expect to grow their catalogue and sales channels',
      'Teams that want a reliable, well-supported checkout',
    ],
    consider: [
      'Shopify is a monthly subscription, and many apps add their own fees.',
      'Some checkout and content customisation is limited by the platform.',
      'Content-heavy websites can feel less flexible than WordPress.',
    ],
    features: [
      ['Managed hosting and checkout', 'Security, speed and checkout are maintained by Shopify.'],
      ['Themes and sections', 'Customise the design and edit page sections visually.'],
      ['App ecosystem', 'Add reviews, subscriptions, upsells, shipping tools and more.'],
      ['Sell anywhere', 'Online store, social channels and in-person sales in one system.'],
    ],
    help: [
      {
        title: 'Shopify store setup',
        text: 'Theme setup, product structure, collections and checkout configured for your products.',
        href: '/platforms/shopify/',
        link: 'Shopify development',
      },
      {
        title: 'Store improvements',
        text: 'Better product pages, navigation and conversion paths for an existing store.',
        href: '/ecommerce-development/',
        link: 'E-commerce development',
      },
      {
        title: 'Migration to Shopify',
        text: 'Move from WooCommerce with products, customers and redirects planned properly.',
        href: '/woocommerce-shopify-migration/',
        link: 'WooCommerce ↔ Shopify migration',
      },
    ],
    compare: ['woocommerce', 'squarespace', 'wix'],
    faqs: [
      [
        'Do I own my Shopify store?',
        'You own your content, products and customer data and can export them, but the store runs on Shopify’s platform under its terms.',
      ],
      [
        'Can Shopify handle blogs and content?',
        'Shopify includes a blog and pages. For large content libraries, WordPress is often more flexible.',
      ],
      [
        'Is Shopify good for small businesses?',
        'Yes. It is a common choice for small stores because it is quick to launch and easy to manage.',
      ],
    ],
    service: { href: '/platforms/shopify/', label: 'Explore Shopify development' },
  },
  {
    slug: 'wix',
    name: 'Wix',
    icon: 'wix-studio-platform-icon.png',
    group: 'builder',
    kind: 'Hosted drag-and-drop website builder',
    heroTitle: 'Wix: a simple way to',
    heroAccent: 'get online.',
    intro:
      'Wix is a hosted website builder with a drag-and-drop editor. Learn when it is a sensible choice, where it can hold a business back and how I can help you improve or move a Wix website.',
    what: [
      'Wix is a website builder that includes hosting, templates and a visual editor in one subscription. You can build and edit pages by dragging elements onto the page, without managing servers or updates.',
      'Wix offers built-in features such as forms, bookings, online stores and blogs. It is quick to start with, but you work within the tools and limits that Wix provides.',
    ],
    bestFor: [
      'Small businesses that need a simple website quickly',
      'Owners who want to edit everything visually',
      'Websites with a small number of pages',
      'Projects where hosting and updates should be handled for you',
    ],
    consider: [
      'Moving a Wix website to another platform usually means rebuilding it.',
      'Advanced SEO, speed and custom features can be harder to control.',
      'Costs grow as you add premium plans and apps.',
    ],
    features: [
      ['Drag-and-drop editor', 'Place and style elements visually on each page.'],
      ['Hosting included', 'No servers, updates or security to manage yourself.'],
      ['Built-in business tools', 'Forms, bookings, stores and blogs are available.'],
      ['Templates', 'Start from a designed template and adapt it.'],
    ],
    help: [
      {
        title: 'Wix website design',
        text: 'Improve the layout, content and enquiry path of your Wix website.',
        href: '/platforms/wix/',
        link: 'Wix design & development',
      },
      {
        title: 'Moving from Wix to WordPress',
        text: 'When you outgrow Wix, rebuild on WordPress with content and SEO carried across.',
        href: '/wix-to-wordpress-migration/',
        link: 'Wix to WordPress migration',
      },
      {
        title: 'Redesigning an older site',
        text: 'Refresh an outdated website so it presents your business clearly.',
        href: '/website-redesign/',
        link: 'Website redesign',
      },
    ],
    compare: ['wix-studio', 'squarespace', 'wordpress'],
    faqs: [
      [
        'Is Wix good for SEO?',
        'Wix covers the basics such as titles, descriptions and redirects. Very large or highly competitive sites often benefit from a more flexible platform.',
      ],
      [
        'Can I move my Wix website to WordPress?',
        'Yes, but the design is rebuilt rather than copied. Content, images and URLs can be carried across with redirects.',
      ],
      [
        'What is the difference between Wix and Wix Studio?',
        'Wix Studio is aimed at designers and agencies, with more responsive layout control and tools for managing client sites.',
      ],
    ],
    service: { href: '/platforms/wix/', label: 'Explore Wix development' },
  },
  {
    slug: 'wix-studio',
    href: '/platforms/wix/wix-studio/',
    name: 'Wix Studio',
    icon: 'wix-studio-platform-icon.png',
    group: 'builder',
    kind: 'Professional website platform from Wix',
    heroTitle: 'Wix Studio: Wix with',
    heroAccent: 'more design control.',
    intro:
      'Wix Studio is Wix’s platform for designers and agencies. This guide explains how it differs from the standard Wix editor and how I use it to build responsive, client-friendly websites.',
    what: [
      'Wix Studio builds on Wix’s hosting and business tools but adds a more advanced editor. It gives finer control over responsive layouts, reusable design elements and how pages behave on different screen sizes.',
      'It suits custom designs that the business still wants to edit later, with hosting and updates handled by Wix.',
    ],
    bestFor: [
      'Design-led websites that still need easy editing',
      'Businesses that want a managed, hosted platform',
      'Sites that need precise responsive layouts',
      'Owners who want a clean handover and simple updates',
    ],
    consider: [
      'Like Wix, it is a closed platform, so moving away means rebuilding.',
      'Complex integrations may need custom code or a different platform.',
      'It is newer, so some third-party resources focus on classic Wix.',
    ],
    features: [
      ['Responsive design tools', 'Control layouts for desktop, tablet and mobile.'],
      ['Reusable elements', 'Keep designs consistent across pages.'],
      ['Managed hosting', 'Security, hosting and updates are handled by Wix.'],
      ['Client-friendly editing', 'Content can be handed over for the business to manage.'],
    ],
    help: [
      {
        title: 'Wix Studio websites',
        text: 'Custom, responsive Wix Studio builds with editable content for your team.',
        href: '/platforms/wix/wix-studio/',
        link: 'Wix Studio development',
      },
      {
        title: 'Campaign and landing pages',
        text: 'Focused pages for a launch, offer or advertising campaign.',
        href: '/landing-page-design/',
        link: 'Landing pages',
      },
    ],
    compare: ['wix', 'framer', 'squarespace'],
    faqs: [
      [
        'Is Wix Studio only for agencies?',
        'It is designed with agencies in mind, but any business can have a website built on it.',
      ],
      [
        'Can I edit a Wix Studio website myself?',
        'Yes. Content can be edited after launch, and I can show you how.',
      ],
      [
        'Should I choose Wix Studio or WordPress?',
        'Wix Studio is simpler to run; WordPress offers more ownership and flexibility. The right choice depends on your goals and how much you want to manage.',
      ],
    ],
    service: {
      href: '/platforms/wix/wix-studio/',
      label: 'Explore Wix Studio development',
    },
  },
  {
    slug: 'squarespace',
    name: 'Squarespace',
    icon: 'squarespace-website-platform-icon.png',
    group: 'builder',
    kind: 'Hosted, design-led website builder',
    heroTitle: 'Squarespace for',
    heroAccent: 'elegant, simple websites.',
    intro:
      'Squarespace is a hosted website builder known for polished templates. Learn when it fits, where it can be limiting and how I can help you build or improve a Squarespace website.',
    what: [
      'Squarespace combines hosting, templates and an editor in one subscription. Its templates are known for clean, professional design, which makes it popular with creatives and service businesses.',
      'It includes tools for blogs, online stores, scheduling, email campaigns and more, all managed in one place.',
    ],
    bestFor: [
      'Service businesses and creatives that value clean design',
      'Owners who want a simple, managed platform',
      'Portfolios, small stores and appointment-based businesses',
      'Websites with straightforward content needs',
    ],
    consider: [
      'Design freedom is high within templates but limited beyond them.',
      'Fewer third-party extensions than WordPress or Shopify.',
      'Moving to another platform usually means rebuilding the site.',
    ],
    features: [
      ['Designer templates', 'Polished layouts that look good on every screen.'],
      ['All-in-one tools', 'Blogs, stores, scheduling and email in one dashboard.'],
      ['Managed platform', 'Hosting, security and updates are included.'],
      ['Simple editing', 'Update text and images directly on the page.'],
    ],
    help: [
      {
        title: 'Squarespace websites',
        text: 'Custom Squarespace sites with clear structure and enquiry paths.',
        href: '/platforms/squarespace/',
        link: 'Squarespace development',
      },
      {
        title: 'Redesigning your site',
        text: 'Refresh an existing Squarespace website with stronger content and layout.',
        href: '/website-redesign/',
        link: 'Website redesign',
      },
    ],
    compare: ['wix', 'framer', 'shopify'],
    faqs: [
      [
        'Can Squarespace handle an online store?',
        'Yes, for small to medium catalogues. Larger or more complex stores often suit Shopify or WooCommerce better.',
      ],
      [
        'Is Squarespace easy to update?',
        'Yes. You edit content directly on the page, which most owners find straightforward.',
      ],
      [
        'Can I add custom features?',
        'Some customisation is possible with code blocks, but options are more limited than open platforms.',
      ],
    ],
    service: { href: '/platforms/squarespace/', label: 'Explore Squarespace development' },
  },
  {
    slug: 'framer',
    name: 'Framer',
    icon: 'framer-website-platform-icon.png',
    group: 'builder',
    kind: 'Design-first website builder',
    heroTitle: 'Framer for',
    heroAccent: 'modern, animated websites.',
    intro:
      'Framer is a design-first website builder for fast, visually distinctive sites. This guide explains where it shines, what to plan for and how I can help you launch with Framer.',
    what: [
      'Framer lets you design and publish websites from the same tool. It is known for smooth animations, modern layouts and quick publishing, with hosting included.',
      'It includes a CMS for blogs and collections, so content can be managed after launch. It suits marketing websites, product launches and portfolios.',
    ],
    bestFor: [
      'Startups and brands that want a distinctive, modern look',
      'Marketing sites and product launch pages',
      'Websites where motion and interaction matter',
      'Teams that want to publish design changes quickly',
    ],
    consider: [
      'Not built for complex e-commerce or deep integrations.',
      'Very large content sites may outgrow it.',
      'Like other hosted builders, moving away means rebuilding.',
    ],
    features: [
      ['Design and publish in one tool', 'Pages go live directly from the design.'],
      ['Animations and interactions', 'Scroll effects, transitions and hover states.'],
      ['Built-in CMS', 'Manage blog posts and collections after launch.'],
      ['Fast hosting', 'Published sites are hosted and served by Framer.'],
    ],
    help: [
      {
        title: 'Framer websites',
        text: 'Modern, animated Framer sites with editable content.',
        href: '/platforms/framer/',
        link: 'Framer development',
      },
      {
        title: 'Launch and landing pages',
        text: 'Focused pages for a product launch or campaign.',
        href: '/landing-page-design/',
        link: 'Landing pages',
      },
    ],
    compare: ['wix-studio', 'squarespace', 'wordpress'],
    faqs: [
      [
        'Is Framer good for SEO?',
        'Framer supports page titles, descriptions and clean URLs. Content quality and structure still matter most.',
      ],
      [
        'Can I sell products with Framer?',
        'Framer is not an e-commerce platform. For stores, Shopify or WooCommerce are usually better choices.',
      ],
      [
        'Can my team edit the website?',
        'Yes. Text, images and CMS content can be edited after launch.',
      ],
    ],
    service: { href: '/platforms/framer/', label: 'Explore Framer development' },
  },
  {
    slug: 'webflow',
    name: 'Webflow',
    icon: 'webflow-website-platform-icon.png',
    group: 'builder',
    kind: 'Visual website platform with hosting',
    heroTitle: 'Webflow for',
    heroAccent: 'custom, design-led websites.',
    intro:
      'Webflow is a visual website platform for fully custom sites, with a CMS and hosting included. This guide explains where it fits, what to plan for and how I can help you launch with Webflow.',
    what: [
      'Webflow lets you design a website visually while it writes clean HTML and CSS underneath. Layouts use flexbox and grid, styles use a reusable class system, and the same site is hosted by Webflow when you publish.',
      'Its CMS powers collections such as blog posts, case studies and team members, with one template for each. Clients and colleagues can edit content on a visual canvas without changing the design.',
    ],
    bestFor: [
      'Businesses that want a fully custom design',
      'Marketing teams that publish content regularly',
      'Content-rich sites with blogs, case studies or resources',
      'Teams that want hosting, SSL and backups handled',
    ],
    consider: [
      'You pay Webflow for a site plan, and some features such as extra languages are paid add-ons.',
      'A clean class system matters from the start, or styles become hard to manage.',
      'Like other hosted platforms, moving away later means rebuilding.',
    ],
    features: [
      ['Visual design, clean code', 'Design on a canvas while Webflow writes the HTML and CSS.'],
      ['Built-in CMS', 'Collections and templates for blogs, case studies and more.'],
      ['Interactions', 'Animations built visually, without writing code.'],
      ['Managed hosting', 'Hosting, SSL certificates and backups included with site plans.'],
    ],
    help: [
      {
        title: 'Webflow websites',
        text: 'Custom Webflow sites with a CMS your team can edit.',
        href: '/platforms/webflow/',
        link: 'Webflow development',
      },
      {
        title: 'Figma website design',
        text: 'Design every page in Figma before it is built in Webflow.',
        href: '/platforms/figma/',
        link: 'Figma design',
      },
    ],
    compare: ['framer', 'wordpress', 'squarespace'],
    faqs: [
      [
        'Is Webflow good for SEO?',
        'Webflow lets you set page titles, descriptions, alt text, redirects and an automatic sitemap. Content quality and structure still matter most.',
      ],
      [
        'Is Webflow good for small businesses?',
        'Yes, when you want a custom design and a visual CMS with hosting handled. For a very simple site on a tight budget, a template platform may cost less to run.',
      ],
      [
        'Can I translate a Webflow site?',
        'Yes. Webflow Localization adds languages with localized pages, URLs and metadata. It is a paid add-on, priced per language.',
      ],
    ],
    service: { href: '/platforms/webflow/', label: 'Explore Webflow development' },
  },
  {
    slug: 'elementor',
    href: '/platforms/wordpress/elementor/',
    name: 'Elementor',
    icon: 'elementor-website-builder-icon.png',
    group: 'cms',
    kind: 'Visual page builder for WordPress',
    heroTitle: 'Elementor: visual editing',
    heroAccent: 'for WordPress.',
    intro:
      'Elementor is a popular visual page builder for WordPress. Learn how it works, how to keep an Elementor site fast and how I can help you build or clean up one.',
    what: [
      'Elementor is a WordPress plugin that lets you design pages visually by dragging widgets into place. It works with most WordPress themes and has a Pro version with a theme builder, forms and pop-ups.',
      'Used well, it makes WordPress easier to edit. Used without a plan, pages can become heavy and inconsistent, so structure and reusable templates matter.',
    ],
    bestFor: [
      'WordPress websites that need visual editing',
      'Teams that want to update layouts without code',
      'Custom designs built from reusable templates',
      'Businesses already using Elementor that need improvements',
    ],
    consider: [
      'Heavy layouts and too many add-ons can slow pages down.',
      'Some features require the paid Pro version.',
      'Consistency needs global styles and templates from the start.',
    ],
    features: [
      ['Drag-and-drop editing', 'Build and edit pages visually inside WordPress.'],
      ['Theme builder', 'Design headers, footers and templates (Pro).'],
      ['Global styles', 'Keep colours, fonts and spacing consistent.'],
      ['Forms and pop-ups', 'Capture enquiries without extra plugins (Pro).'],
    ],
    help: [
      {
        title: 'Elementor websites',
        text: 'Clean, consistent Elementor builds with reusable templates.',
        href: '/platforms/wordpress/elementor/',
        link: 'Elementor & Divi development',
      },
      {
        title: 'WordPress development',
        text: 'The wider WordPress setup, hosting and plugins behind your site.',
        href: '/platforms/wordpress/',
        link: 'WordPress development',
      },
      {
        title: 'Speeding up Elementor sites',
        text: 'Reduce page weight and fix slow templates.',
        href: '/website-performance/',
        link: 'Website performance',
      },
    ],
    compare: ['divi', 'wordpress', 'wix'],
    faqs: [
      [
        'Is Elementor free?',
        'There is a free version. Features such as the theme builder and advanced forms need Elementor Pro.',
      ],
      [
        'Will Elementor slow my website down?',
        'It can if pages are overloaded. Careful structure, fewer add-ons and good hosting keep it fast.',
      ],
      [
        'Can you fix an existing Elementor site?',
        'Yes. I can clean up layouts, spacing, mobile views and broken templates.',
      ],
    ],
    service: { href: '/platforms/wordpress/elementor/', label: 'Explore Elementor development' },
  },
  {
    slug: 'divi',
    href: '/platforms/wordpress/divi/',
    name: 'Divi',
    icon: 'site-website-builder-icon.png',
    group: 'cms',
    kind: 'WordPress theme and visual builder',
    heroTitle: 'Divi: design and build',
    heroAccent: 'WordPress visually.',
    intro:
      'Divi is a WordPress theme with its own visual builder. This guide explains how it works, when it suits a business and how I can help you build or improve a Divi website.',
    what: [
      'Divi, made by Elegant Themes, combines a WordPress theme with a visual builder. You design pages directly on the front end, with ready-made layouts and modules for content, forms and media.',
      'It suits businesses that want a consistent design system they can edit visually. Like any builder, clear templates and global settings keep the site tidy.',
    ],
    bestFor: [
      'WordPress sites that need visual, on-page editing',
      'Branded websites with reusable layouts',
      'Businesses already running Divi that need updates',
      'Teams that want design flexibility without code',
    ],
    consider: [
      'Sites are tied to Divi; switching builders means rebuilding pages.',
      'Large pages need care to stay fast.',
      'A licence from Elegant Themes is required.',
    ],
    features: [
      ['Visual builder', 'Edit pages directly on the front end.'],
      ['Theme builder', 'Design headers, footers and templates.'],
      ['Layout packs', 'Start from prebuilt page layouts.'],
      ['Global presets', 'Keep styles consistent across the site.'],
    ],
    help: [
      {
        title: 'Divi websites',
        text: 'Consistent Divi builds with reusable layouts and presets.',
        href: '/platforms/wordpress/divi/',
        link: 'Elementor & Divi development',
      },
      {
        title: 'WordPress development',
        text: 'Hosting, plugins and setup around your Divi website.',
        href: '/platforms/wordpress/',
        link: 'WordPress development',
      },
    ],
    compare: ['elementor', 'wordpress', 'squarespace'],
    faqs: [
      [
        'Is Divi a theme or a plugin?',
        'Both exist: the Divi theme includes the builder, and the Divi Builder plugin can run with other themes.',
      ],
      [
        'Is Divi or Elementor better?',
        'Both are capable. The best choice often depends on what your site already uses and how your team likes to edit.',
      ],
      [
        'Can you redesign an existing Divi site?',
        'Yes. I can refresh layouts, fix mobile views and make templates more consistent.',
      ],
    ],
    service: { href: '/platforms/wordpress/divi/', label: 'Explore Divi development' },
  },
  {
    slug: 'figma',
    name: 'Figma',
    icon: 'figma-design-platform-icon.png',
    group: 'tools',
    kind: 'Collaborative design tool',
    heroTitle: 'Figma: planning the design',
    heroAccent: 'before the build.',
    intro:
      'Figma is the design tool I use to plan layouts before development. Learn why designing first saves time and money, and how it fits into your website project.',
    what: [
      'Figma is a browser-based design tool for creating website and app layouts. Designs can be shared with a link, so you can review pages and leave comments before anything is built.',
      'Designing first means decisions about structure, content and style are made early, when changes are quick and cheap, instead of during development.',
    ],
    bestFor: [
      'New websites that need a clear visual direction',
      'Redesigns where the new look should be agreed first',
      'Projects with several people giving feedback',
      'Landing pages and key pages that must convert',
    ],
    consider: [
      'A design is a plan; it still needs to be built on a platform.',
      'Large designs take time, so focus on the most important pages.',
    ],
    features: [
      ['Shareable designs', 'Review pages in your browser with a link.'],
      ['Comments and feedback', 'Leave notes directly on the design.'],
      ['Desktop and mobile layouts', 'See how pages work on different screens.'],
      ['Reusable components', 'Consistent buttons, cards and sections.'],
    ],
    help: [
      {
        title: 'Figma website design',
        text: 'Full website designs you can review and approve before building.',
        href: '/platforms/figma/',
        link: 'Figma website design',
      },
      {
        title: 'Business websites',
        text: 'Key pages designed in Figma, then built on the right platform.',
        href: '/business-website-development/',
        link: 'Business website development',
      },
      {
        title: 'Redesigns',
        text: 'Agree the new look in Figma before the rebuild begins.',
        href: '/website-redesign/',
        link: 'Website redesign',
      },
      {
        title: 'Landing pages',
        text: 'Focused page designs for campaigns and launches.',
        href: '/landing-page-design/',
        link: 'Landing pages',
      },
    ],
    compare: ['framer', 'wordpress', 'wix-studio'],
    faqs: [
      [
        'Do I need a Figma account?',
        'No. You can view designs and leave comments through a shared link.',
      ],
      [
        'Is a design stage always needed?',
        'Not always. For smaller updates we may work directly on the website, but larger projects benefit from it.',
      ],
      [
        'Can the design be built on any platform?',
        'Yes. A Figma design can be built in WordPress, Shopify, Wix Studio, Framer and others.',
      ],
    ],
    service: { href: '/platforms/figma/', label: 'Explore Figma website design' },
  },
  {
    slug: 'n8n',
    href: '/workflow-automation/n8n/',
    name: 'n8n',
    icon: 'n8n-automation-platform-icon.png',
    group: 'tools',
    kind: 'Workflow automation tool',
    heroTitle: 'n8n: connect your tools and',
    heroAccent: 'automate the busywork.',
    intro:
      'n8n is a workflow automation tool that connects your website, forms, CRM, email and other apps. Learn what it can automate and how I can help you set up reliable workflows.',
    what: [
      'n8n lets you build automated workflows by connecting apps with visual nodes. When something happens, such as a form submission or new order, n8n can send data to other tools, notify your team or start follow-up tasks.',
      'It can run in the cloud or on your own server, which gives flexibility over cost and data. Good automation starts with a clear process, so mapping the steps comes first.',
    ],
    bestFor: [
      'Businesses repeating the same manual tasks every day',
      'Sending website enquiries into a CRM or spreadsheet',
      'Order, booking and onboarding notifications',
      'Connecting tools that do not talk to each other',
    ],
    consider: [
      'Workflows need monitoring so errors are noticed.',
      'Self-hosting requires server maintenance.',
      'Each connected app has its own limits and permissions.',
    ],
    features: [
      ['Visual workflows', 'Build automations from connected steps.'],
      ['Many integrations', 'Connect popular apps or any tool with an API.'],
      ['Cloud or self-hosted', 'Choose where your workflows run.'],
      ['Logic and conditions', 'Route data differently depending on what happens.'],
    ],
    help: [
      {
        title: 'Workflow automation',
        text: 'Map your process and automate repetitive steps.',
        href: '/workflow-automation/',
        link: 'Workflow automation',
      },
      {
        title: 'CRM and email integrations',
        text: 'Send enquiries and customers into the right tools automatically.',
        href: '/crm-email-integrations/',
        link: 'CRM & email integrations',
      },
      {
        title: 'Lead generation systems',
        text: 'Capture, route and follow up on enquiries without manual work.',
        href: '/lead-generation-systems/',
        link: 'Lead-generation systems',
      },
    ],
    compare: ['wordpress', 'shopify', 'woocommerce'],
    faqs: [
      [
        'What can I automate with n8n?',
        'Common examples are enquiry routing, order notifications, CRM updates, reports and onboarding emails.',
      ],
      [
        'Do I need technical skills to use it?',
        'Not to benefit from it. I set up and test the workflows and explain how they work.',
      ],
      [
        'Is my data safe?',
        'n8n can run on your own server for more control. Access to each app is set up with the minimum permissions needed.',
      ],
    ],
    service: { href: '/workflow-automation/n8n/', label: 'Explore n8n automation' },
  },
];

export const platformGuideHref = (guide: PlatformGuide) =>
  guide.href ?? `/platforms/${guide.slug}/`;

/** The guide shown on the page at `href` (e.g. the WooCommerce guide on its service page). */
export const platformGuideOn = (href: string) =>
  platformGuides.find((guide) => platformGuideHref(guide) === href);

export const platformGuideLinks = platformGuides.map((guide) => ({
  label: guide.name,
  href: platformGuideHref(guide),
  note: guide.kind,
  group: guide.group,
}));
