import { servicePageLinks, type ServiceLink } from './service-pages';
import { platformGroups, platformGuideLinks } from './platforms';
import { freeTools } from './free-tools';

export type NavLink = { label: string; href: string; note?: string };
const inGroup = (group: ServiceLink['group']): NavLink[] =>
  servicePageLinks
    .filter((item) => item.group === group)
    .map((item) => ({ label: item.label, href: item.href, note: item.description }));

const searchPaths = ['/seo-ready-websites/', '/answer-ready-content/', '/structured-data/'];
export const searchLinks: NavLink[] = inGroup('websites').filter((link) =>
  searchPaths.includes(link.href),
);
export const websiteLinks: NavLink[] = [
  { label: 'Business website development', href: '/business-website-development/' },
  ...inGroup('websites').filter((link) => !searchPaths.includes(link.href)),
  {
    label: 'White-label for agencies',
    href: '/white-label-website-development/',
    note: 'Builds delivered under your brand',
  },
];
export const systemLinks = inGroup('systems');
// Platform hubs in a fixed order, WooCommerce beside WordPress.
const platformOrder = [
  '/platforms/wordpress/',
  '/platforms/wordpress/woocommerce/',
  '/platforms/shopify/',
  '/platforms/wix/',
  '/platforms/squarespace/',
  '/platforms/framer/',
  '/platforms/webflow/',
  '/platforms/figma/',
];
const platformRank = (href: string) =>
  platformOrder.includes(href) ? platformOrder.indexOf(href) : platformOrder.length;
export const platformLinks = inGroup('platforms').sort(
  (a, b) => platformRank(a.href) - platformRank(b.href),
);
/** Specialist pages people search for by name, shown as chips under the Solutions menu. */
export const specialistLinks: NavLink[] = [
  { label: 'Elementor', href: '/platforms/wordpress/elementor/' },
  { label: 'Divi', href: '/platforms/wordpress/divi/' },
  { label: 'Bricks', href: '/platforms/wordpress/bricks/' },
  { label: 'WooCommerce', href: '/platforms/wordpress/woocommerce/' },
  { label: 'Wix Studio', href: '/platforms/wix/wix-studio/' },
  { label: 'Shopify B2B', href: '/platforms/shopify/b2b-wholesale/' },
  { label: 'Headless Shopify', href: '/platforms/shopify/headless/' },
  { label: 'Figma to Framer', href: '/platforms/framer/figma-to-framer/' },
];
/** Automation tools, listed under Platforms in the Solutions menu and the footer. */
export const automationToolLinks: NavLink[] = [
  { label: 'n8n', href: '/workflow-automation/n8n/' },
  { label: 'Make.com', href: '/workflow-automation/make/' },
  { label: 'Zapier', href: '/workflow-automation/zapier/' },
  { label: 'Power Automate', href: '/workflow-automation/power-automate/' },
];
/** What gets automated: the automation service pages. */
export const automationServiceLinks: NavLink[] = [
  { label: 'AI agents & AI workflows', href: '/workflow-automation/ai-agents/' },
  { label: 'CRM & lead automation', href: '/workflow-automation/crm-automation/' },
  { label: 'Email marketing automation', href: '/workflow-automation/email-automation/' },
  { label: 'E-commerce automation', href: '/workflow-automation/ecommerce-automation/' },
  { label: 'Invoice & document automation', href: '/workflow-automation/document-automation/' },
  { label: 'Reporting & data sync', href: '/workflow-automation/reporting-automation/' },
];
export const platformGuideColumns = Object.entries(platformGroups).map(([group, title]) => ({
  title,
  links: platformGuideLinks
    .filter((item) => item.group === group)
    .map(({ label, href, note }): NavLink => ({ label, href, note })),
}));

export const workLinks: NavLink[] = [
  { label: 'Portfolio', href: '/portfolio/', note: 'Browse live website projects' },
  { label: 'Case Studies', href: '/case-studies/', note: 'See how projects were built' },
  { label: 'Website Results', href: '/website-results/', note: 'What happened after the work' },
  { label: 'Testimonials', href: '/testimonials/', note: 'What clients said' },
];
export const aboutLinks: NavLink[] = [
  { label: 'About Stephen', href: '/about/', note: 'Who you will work with' },
  { label: 'How I Work', href: '/how-i-work/', note: 'Five steps from idea to launch' },
  { label: 'FAQ', href: '/faq/', note: 'Quick answers' },
  { label: 'Get a Proposal', href: '/proposal/', note: 'Free review and a fixed price' },
];
export const insightLinks: NavLink[] = [
  { label: 'All Insights', href: '/insights/', note: 'Helpful website guides' },
  {
    label: 'Website Strategy',
    href: '/how-to-plan-a-business-website-that-generates-qualified-leads/',
    note: 'Plan a site that brings enquiries',
  },
  {
    label: 'Platform Comparisons',
    href: '/wordpress-vs-shopify-vs-wix-which-platform-fits-your-business/',
    note: 'WordPress, Shopify or Wix',
  },
  {
    label: 'SEO & Website Speed',
    href: '/why-website-speed-matters-for-seo-conversions-and-customer-trust/',
    note: 'Why fast pages matter',
  },
  { label: 'Free Website Checklist', href: '/website-checklist/', note: 'Score your site' },
];
export const policyLinks: NavLink[] = [
  { label: 'Privacy', href: '/privacy/' },
  { label: 'Terms', href: '/terms/' },
  { label: 'Cookies', href: '/cookies/' },
  { label: 'Accessibility', href: '/accessibility/' },
  { label: 'Sitemap', href: '/sitemap/' },
];

export type MenuFeature = {
  title: string;
  body: string;
  link: string;
  art: 'grid' | 'work' | 'person' | 'guide';
};
export type MenuColumn = {
  title: string;
  links: NavLink[];
  /** Show each link's note under its label. */
  notes?: boolean;
  /** A second short list under the first, in the same column. */
  more?: { title: string; links: NavLink[] };
};
export type MenuItem = {
  label: string;
  /** Shorter text for the desktop bar; screen readers still hear `label`. */
  short?: string;
  href: string;
  columns?: MenuColumn[];
  /** Compact chip row under the columns (platform guides in the Solutions menu). */
  chips?: { title: string; href: string; links: NavLink[] };
  feature?: MenuFeature;
};
// Solutions menu. Platforms show short names ("WordPress") with what each hub covers.
const pick = (links: NavLink[], hrefs: string[]) =>
  hrefs
    .map((href) => links.find((link) => link.href === href))
    .filter((link) => link !== undefined);
const migrationPaths = [
  '/website-migration/',
  '/wix-to-wordpress-migration/',
  '/woocommerce-shopify-migration/',
];
export const menuWebsiteLinks = websiteLinks.filter((link) => !migrationPaths.includes(link.href));
export const menuPlatformLinks = platformLinks.map((link) => ({
  ...link,
  label: link.label.replace(/ (design & development|development|website design)$/, ''),
}));
export const automationFirst = [
  ...systemLinks.filter((link) => link.href === '/workflow-automation/'),
  ...systemLinks.filter((link) => link.href !== '/workflow-automation/'),
];
export const migrationLinks = pick(websiteLinks, migrationPaths);

/** Free tools: the Tools menu and the /tools/ page. */
export const toolLinks: NavLink[] = [
  ...freeTools.map(({ name, path, note }) => ({ label: name, href: `/${path}/`, note })),
  {
    label: 'Website Screenshot Generator',
    href: '/website-screenshot-generator/',
    note: 'Desktop and mobile captures',
  },
  {
    label: 'Website Technology Detector',
    href: '/website-technology-detector/',
    note: 'See what a site is built with',
  },
  { label: 'Free Website Checklist', href: '/website-checklist/', note: 'Score your site' },
];
export const mainMenu: MenuItem[] = [
  { label: 'Home', short: 'H.', href: '/' },
  {
    label: 'Solutions',
    href: '/services/',
    columns: [
      { title: 'Websites & stores', links: menuWebsiteLinks },
      {
        title: 'Platforms',
        links: menuPlatformLinks,
        more: { title: 'Automation tools', links: automationToolLinks },
      },
      { title: 'Systems & automation', links: automationFirst },
      { title: 'Automation services', links: automationServiceLinks },
      {
        title: 'Search & AI readiness',
        links: searchLinks,
        more: { title: 'Migrations', links: migrationLinks },
      },
    ],
    chips: {
      title: 'Popular specialist pages',
      href: '/platforms/',
      links: specialistLinks,
    },
    feature: {
      title: 'Websites, stores & systems',
      body: 'Planned around your goal and built on the platform that fits it.',
      link: 'All solutions',
      art: 'grid',
    },
  },
  {
    label: 'Work',
    href: '/case-studies/',
    columns: [{ title: 'Real projects', links: workLinks }],
    feature: {
      title: 'Real projects',
      body: 'Case studies, live websites and what clients said afterwards.',
      link: 'See the case studies',
      art: 'work',
    },
  },
  { label: 'Pricing', href: '/pricing/' },
  {
    label: 'About',
    href: '/about/',
    columns: [{ title: 'Get to know me', links: aboutLinks }],
    feature: {
      title: 'Work with me directly',
      body: 'One developer from the first call to launch day and beyond.',
      link: 'About Stephen',
      art: 'person',
    },
  },
  {
    label: 'Insights',
    href: '/insights/',
    columns: [{ title: 'Learn', links: insightLinks }],
    feature: {
      title: 'Guides & checklists',
      body: 'Plain-language advice to read before you spend on a website.',
      link: 'All insights',
      art: 'guide',
    },
  },
  {
    label: 'Tools',
    href: '/tools/',
    columns: [
      {
        title: 'Free tools',
        links: toolLinks,
        more: {
          title: 'Behind my projects',
          links: [{ label: 'Technology I use', href: '/tools/#technology' }],
        },
      },
    ],
    feature: {
      title: 'Free tools',
      body: 'Browser tools for images, PDFs, QR codes and website checks. No sign-up.',
      link: 'All tools',
      art: 'grid',
    },
  },
  { label: 'Contact', href: '/contact/' },
];
