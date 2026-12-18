// Starting prices for every service, in GBP. The single source for the pricing page, the home
// pricing section, the price estimator on service and guide pages, structured data and llms.txt.
//
// The four published category prices are the anchors: business websites from £450, e-commerce
// from £250, redesigns from £400 and custom digital solutions from £700. Every other price is set
// fairly around them. Change a price here and it updates across the whole site.

export type PriceGroup = 'websites' | 'ecommerce' | 'redesign' | 'systems' | 'care';
export type Units = { included: number; per: number; max: number };
export type ServicePrice = {
  /** Service page path without slashes, or an id for a category-only price. */
  key: string;
  label: string;
  href: string;
  group: PriceGroup;
  from: number;
  /** Monthly services show “/ month”. */
  monthly?: boolean;
  /** What the starting price covers, in one line. */
  includes: string;
  pages?: Units;
  products?: Units;
  /** Offer the extra-language and copywriting add-ons. */
  addOns?: boolean;
  /** Hide from service lists (used only for the home category tabs). */
  hidden?: boolean;
};

export const priceGroups: Record<PriceGroup, string> = {
  websites: 'Websites & platforms',
  ecommerce: 'Online stores',
  redesign: 'Redesign, migration & speed',
  systems: 'Business systems & automation',
  care: 'Ongoing care',
};

/** Add-on prices, shown in the estimator. */
export const addOnPrices = {
  /** Per extra language, per page, with a minimum per language. */
  languagePerPage: 25,
  languageMinimum: 75,
  /** Copywriting per page, when you would like me to write the content. */
  copyPerPage: 35,
};

const page = (included: number, per: number, max = 40): Units => ({ included, per, max });
const product = (included: number, per: number, max = 1000): Units => ({ included, per, max });

export const servicePrices: ServicePrice[] = [
  // Websites & platforms
  {
    key: 'business-website-development',
    label: 'Business website development',
    href: '/business-website-development/',
    group: 'websites',
    from: 450,
    includes: 'Up to 5 responsive pages, contact form and SEO foundations',
    pages: page(5, 60),
    addOns: true,
  },
  {
    key: 'platforms/wordpress',
    label: 'WordPress design & development',
    href: '/platforms/wordpress/',
    group: 'websites',
    from: 450,
    includes: 'Up to 5 pages on WordPress, editable by your team',
    pages: page(5, 60),
    addOns: true,
  },
  {
    key: 'platforms/wix',
    label: 'Wix design & development',
    href: '/platforms/wix/',
    group: 'websites',
    from: 400,
    includes: 'Up to 5 pages on Wix or Wix Studio',
    pages: page(5, 50),
    addOns: true,
  },
  {
    key: 'platforms/squarespace',
    label: 'Squarespace development',
    href: '/platforms/squarespace/',
    group: 'websites',
    from: 400,
    includes: 'Up to 5 pages on Squarespace',
    pages: page(5, 50),
    addOns: true,
  },
  {
    key: 'platforms/framer',
    label: 'Framer development',
    href: '/platforms/framer/',
    group: 'websites',
    from: 500,
    includes: 'Up to 5 pages with purposeful motion',
    pages: page(5, 70),
    addOns: true,
  },
  {
    key: 'platforms/webflow',
    label: 'Webflow development',
    href: '/platforms/webflow/',
    group: 'websites',
    from: 500,
    includes: 'Up to 5 pages on Webflow with a CMS your team can edit',
    pages: page(5, 70),
    addOns: true,
  },
  {
    key: 'wordpress-page-builders',
    label: 'WordPress page builder websites',
    href: '/platforms/wordpress/#wordpress-builders',
    group: 'websites',
    from: 400,
    includes: 'Up to 5 pages built with Elementor, Divi, Bricks or another builder',
    pages: page(5, 50),
    addOns: true,
  },
  {
    key: 'platforms/figma',
    label: 'Figma website design',
    href: '/platforms/figma/',
    group: 'websites',
    from: 300,
    includes: 'Design of up to 5 pages for desktop and mobile (design only)',
    pages: page(5, 40),
  },
  {
    key: 'landing-page-design',
    label: 'Landing page design',
    href: '/landing-page-design/',
    group: 'websites',
    from: 250,
    includes: 'One focused page with a form or call to action',
    addOns: true,
  },
  // Online stores
  {
    key: 'ecommerce-development',
    label: 'E-commerce development',
    href: '/ecommerce-development/',
    group: 'ecommerce',
    from: 250,
    includes: 'Store setup with up to 10 products and 3 pages',
    pages: page(3, 50),
    products: product(10, 3),
    addOns: true,
  },
  {
    key: 'platforms/shopify',
    label: 'Shopify design & development',
    href: '/platforms/shopify/',
    group: 'ecommerce',
    from: 250,
    includes: 'Shopify store setup with up to 10 products and 3 pages',
    pages: page(3, 50),
    products: product(10, 3),
    addOns: true,
  },
  {
    key: 'platforms/wordpress/woocommerce',
    label: 'WooCommerce development',
    href: '/platforms/wordpress/woocommerce/',
    group: 'ecommerce',
    from: 300,
    includes: 'WooCommerce store with up to 10 products and 3 pages',
    pages: page(3, 50),
    products: product(10, 3),
    addOns: true,
  },
  {
    key: 'woocommerce-shopify-migration',
    label: 'WooCommerce ↔ Shopify migration',
    href: '/woocommerce-shopify-migration/',
    group: 'ecommerce',
    from: 450,
    includes: 'Move up to 50 products, customers and orders, with redirects',
    products: product(50, 1, 5000),
  },
  // Redesign, migration & speed
  {
    key: 'website-redesign',
    label: 'Website redesign',
    href: '/website-redesign/',
    group: 'redesign',
    from: 400,
    includes: 'Redesign of up to 5 pages, keeping what already works',
    pages: page(5, 50),
    addOns: true,
  },
  {
    key: 'wix-to-wordpress-migration',
    label: 'Wix to WordPress migration',
    href: '/wix-to-wordpress-migration/',
    group: 'redesign',
    from: 400,
    includes: 'Move up to 5 pages to WordPress with redirects',
    pages: page(5, 40),
  },
  {
    key: 'website-migration',
    label: 'Website migration',
    href: '/website-migration/',
    group: 'redesign',
    from: 250,
    includes: 'Move up to 10 pages to a new host or platform, checked and redirected',
    pages: page(10, 15, 200),
  },
  {
    key: 'website-performance',
    label: 'Website performance',
    href: '/website-performance/',
    group: 'redesign',
    from: 150,
    includes: 'Speed audit and the most important fixes for one website',
  },
  // Ongoing care
  {
    key: 'website-maintenance',
    label: 'Website maintenance',
    href: '/website-maintenance/',
    group: 'care',
    from: 60,
    monthly: true,
    includes: 'Updates, backups, monitoring and small fixes each month',
  },
  // Business systems & automation
  {
    key: 'lead-generation-systems',
    label: 'Lead-generation systems',
    href: '/lead-generation-systems/',
    group: 'systems',
    from: 700,
    includes: 'Landing page, form and automatic follow-up for one offer',
  },
  {
    key: 'booking-systems',
    label: 'Booking systems',
    href: '/booking-systems/',
    group: 'systems',
    from: 700,
    includes: 'Online booking with confirmations and reminders',
  },
  {
    key: 'crm-email-integrations',
    label: 'CRM & email integrations',
    href: '/crm-email-integrations/',
    group: 'systems',
    from: 700,
    includes: 'Connect your website forms to one CRM or email tool',
  },
  {
    key: 'workflow-automation',
    label: 'Workflow automation',
    href: '/workflow-automation/',
    group: 'systems',
    from: 700,
    includes: 'Automate one repeated business process end to end',
  },
  {
    key: 'analytics-dashboards',
    label: 'Analytics dashboards',
    href: '/analytics-dashboards/',
    group: 'systems',
    from: 700,
    includes: 'Tracking setup and one dashboard of your key numbers',
  },
  {
    key: 'client-portals',
    label: 'Client portals',
    href: '/client-portals/',
    group: 'systems',
    from: 1200,
    includes: 'Secure client login with files, updates and messages',
  },
  {
    key: 'membership-platforms',
    label: 'Membership platforms',
    href: '/membership-platforms/',
    group: 'systems',
    from: 1200,
    includes: 'Member sign-up, payments and protected content',
  },
  {
    key: 'learning-platforms',
    label: 'Learning platforms',
    href: '/learning-platforms/',
    group: 'systems',
    from: 1500,
    includes: 'Course platform with lessons, progress and enrolment',
  },
  {
    key: 'digital-solutions',
    label: 'Custom digital solutions',
    href: '/services/',
    group: 'systems',
    from: 700,
    includes: 'Tailored integrations and workflows for your business',
    hidden: true,
  },
];

export const visiblePrices = servicePrices.filter((item) => !item.hidden);
export const priceFor = (key: string) => servicePrices.find((item) => item.key === key);
export const formatPrice = (item: ServicePrice) =>
  `£${item.from.toLocaleString('en-GB')}${item.monthly ? ' / month' : ''}`;
