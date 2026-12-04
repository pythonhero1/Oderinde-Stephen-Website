import { servicePageLinks, type ServiceLink } from './service-pages';
import { platformGroups, platformGuideLinks } from './platforms';

export type NavLink = { label: string; href: string; note?: string };
const inGroup = (group: ServiceLink['group']): NavLink[] =>
  servicePageLinks
    .filter((item) => item.group === group)
    .map((item) => ({ label: item.label, href: item.href, note: item.description }));

export const websiteLinks: NavLink[] = [
  { label: 'Business website development', href: '/business-website-development/' },
  ...inGroup('websites'),
];
export const systemLinks = inGroup('systems');
export const platformLinks = inGroup('platforms');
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
  { label: 'How I Work', href: '/how-i-work/', note: 'Four steps from idea to launch' },
  { label: 'FAQ', href: '/faq/', note: 'Quick answers' },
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

export type MenuItem = {
  label: string;
  href: string;
  columns?: { title: string; links: NavLink[] }[];
};
export const mainMenu: MenuItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Solutions',
    href: '/services/',
    columns: [
      { title: 'Websites', links: websiteLinks },
      { title: 'Business systems', links: systemLinks },
      { title: 'Platforms', links: platformLinks },
    ],
  },
  { label: 'Platforms', href: '/platforms/', columns: platformGuideColumns },
  {
    label: 'Work',
    href: '/case-studies/',
    columns: [{ title: 'Real projects', links: workLinks }],
  },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'About', href: '/about/', columns: [{ title: 'Get to know me', links: aboutLinks }] },
  { label: 'Insights', href: '/insights/', columns: [{ title: 'Learn', links: insightLinks }] },
  { label: 'Contact', href: '/contact/' },
];
