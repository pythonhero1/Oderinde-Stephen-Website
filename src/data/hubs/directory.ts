// The /platforms/ directory: every platform hub grouped by what it is for, with its most
// searched child pages as quick links. Data comes from the hubs and platform guides.
import { hubs, hubChildHref, type Hub } from './index';
import { platformGuides } from '../platforms';
import { servicePageLinks } from '../service-pages';

export type DirectoryEntry = {
  name: string;
  href: string;
  /** Platform icon from src/assets/images. */
  icon: string;
  kind: string;
  summary: string;
  count?: number;
  links: { label: string; href: string }[];
  more?: string;
};

const guideFor = (slug: string) => platformGuides.find((guide) => guide.slug === slug)!;
const summaryFor = (href: string) =>
  servicePageLinks.find((item) => item.href === href)?.description ?? '';
// "WordPress Block Editor" → "Block Editor" on the WordPress card; names that would read badly
// shortened ("Studio", "website design") stay whole.
const short = (hub: Hub, name: string) => {
  const rest = name.startsWith(`${hub.name} `) ? name.slice(hub.name.length + 1) : '';
  return /^[A-Z]/.test(rest) && rest.includes(' ') ? rest : name;
};

function fromHub(key: string, guideSlug: string, kind?: string): DirectoryEntry {
  const hub = hubs.find((item) => item.key === key)!;
  const guide = guideFor(guideSlug);
  const first = hub.groups[0].key;
  const pages = hub.children.filter((child) => !child.href);
  return {
    name: hub.name,
    href: `/${hub.path}/`,
    icon: guide.icon,
    kind: kind ?? guide.kind,
    summary: summaryFor(`/${hub.path}/`),
    count: pages.length,
    links: hub.children
      .filter((child) => child.group === first)
      .map((child) => ({ label: short(hub, child.name), href: hubChildHref(hub, child) })),
    more: hub.groups[0].eyebrow,
  };
}

const woocommerce = guideFor('woocommerce');

export const platformDirectory: {
  key: string;
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  entries: DirectoryEntry[];
}[] = [
  {
    key: 'sites',
    eyebrow: 'WEBSITE PLATFORMS',
    title: 'Content management systems and',
    accent: 'website builders.',
    intro:
      'For service businesses, content-led sites and design-led marketing sites. Each platform page shows its editors or builders, the projects I take on and the types of website it suits.',
    entries: [
      fromHub('wordpress', 'wordpress'),
      fromHub('wix', 'wix'),
      fromHub('squarespace', 'squarespace'),
      fromHub('framer', 'framer'),
    ],
  },
  {
    key: 'commerce',
    eyebrow: 'E-COMMERCE PLATFORMS',
    title: 'Platforms for',
    accent: 'selling online.',
    intro:
      'Shopify for a hosted store with commerce built in, WooCommerce for a store inside a WordPress site you control.',
    entries: [
      fromHub('shopify', 'shopify'),
      {
        name: woocommerce.name,
        href: '/platforms/wordpress/woocommerce/',
        icon: woocommerce.icon,
        kind: woocommerce.kind,
        summary: 'WordPress stores with flexible products and content.',
        links: [
          { label: 'WooCommerce development', href: '/platforms/wordpress/woocommerce/' },
          { label: 'WooCommerce ↔ Shopify migration', href: '/woocommerce-shopify-migration/' },
          { label: 'WordPress website types', href: '/platforms/wordpress/#wordpress-types' },
        ],
      },
    ],
  },
  {
    key: 'tools',
    eyebrow: 'DESIGN & AUTOMATION',
    title: 'Tools for designing sites and',
    accent: 'automating work.',
    intro:
      'Figma to design and approve a website before it is built, and automation tools that connect the website to the rest of your business.',
    entries: [fromHub('figma', 'figma'), fromHub('automation', 'n8n', 'Workflow automation tools')],
  },
];

/** Comparison tables and guides that help choose between platforms or options. */
export const platformComparisons = [
  {
    title: 'WordPress vs Shopify vs Wix',
    href: '/wordpress-vs-shopify-vs-wix-which-platform-fits-your-business/',
    note: 'Platform comparison',
  },
  {
    title: 'Compare WordPress builders',
    href: '/platforms/wordpress/#wordpress-compare',
    note: 'Elementor, Divi, Bricks and more',
  },
  {
    title: 'Compare the Wix editors',
    href: '/platforms/wix/#wix-compare',
    note: 'Classic Editor, Studio and more',
  },
  {
    title: 'Compare Shopify build options',
    href: '/platforms/shopify/#shopify-compare',
    note: 'Theme, custom, headless',
  },
  {
    title: 'Compare automation tools',
    href: '/workflow-automation/#automation-compare',
    note: 'n8n, Make, Zapier, Power Automate',
  },
  {
    title: 'Wix to WordPress migration',
    href: '/wix-to-wordpress-migration/',
    note: 'Moving platforms',
  },
  {
    title: 'WooCommerce ↔ Shopify migration',
    href: '/woocommerce-shopify-migration/',
    note: 'Moving a store',
  },
];
