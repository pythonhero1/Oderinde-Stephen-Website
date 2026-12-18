import { caseStudies } from './case-studies';

// Alt text for images that appear in many places (platform logos, review badges, the site logo,
// social icons, case-study screenshots and stock photos). ResponsiveImage uses it whenever a page
// does not pass its own alt, so no image is published without one.
const shared: Record<string, string> = {
  'website-cms-platform-icon': 'WordPress logo',
  'site-website-builder-icon': 'Divi logo',
  'elementor-website-builder-icon': 'Elementor logo',
  'woocommerce-ecommerce-platform-icon': 'WooCommerce logo',
  'shopify-ecommerce-platform-icon': 'Shopify logo',
  'wix-studio-platform-icon': 'Wix Studio logo',
  'squarespace-website-platform-icon': 'Squarespace logo',
  'framer-website-platform-icon': 'Framer logo',
  'webflow-website-platform-icon': 'Webflow logo',
  'figma-design-platform-icon': 'Figma logo',
  'n8n-automation-platform-icon': 'n8n logo',
  'google-analytics-platform-icon': 'Google Analytics logo',
  'oderinde-stephen-logo-navy-background': 'Oderinde Stephen logo',
  'Black-and-Blue-linkedin-social-media-icon': 'LinkedIn icon',
  'Black-and-blue-instagram-social-media-icon': 'Instagram icon',
  'Black-and-blue-x-twitter-social-media-icon': 'X (Twitter) icon',
  'Black-and-blue-github-social-media-icon': 'GitHub icon',
  'google-reviews-icon': 'Google Reviews logo',
  'trustpilot-review-platform-icon': 'Trustpilot logo',
  'clutch-review-platform-icon': 'Clutch logo',
  'upwork-profile': 'Upwork logo',
  'fiverr-profile': 'Fiverr logo',
  'business-professionals-working-at-modern-office-work-scaled':
    'Business professionals working together in a modern office',
  'woman-selling-product-and-man-shopping-for-clothes-together-scaled':
    'A shop owner serving a customer who is choosing clothes',
  'frustrated-businessman-working-on-his-website-with-compute-scaled':
    'A frustrated business owner working on his website at a computer',
  'typing-on-laptop-displaying-online-payment-interfa-2026-01-22-23-21-01-utc-scaled':
    'Hands typing on a laptop that shows an online payment screen',
};

const base = (source: string) =>
  source
    .split('/')
    .pop()!
    .replace(/\.[a-z0-9]+$/i, '')
    .replace(/-\d+x\d+$/, '');

const projects = Object.fromEntries(caseStudies.map((study) => [base(study.image), study.alt]));

// Section icons such as "SERVICE-PAGES-—-Icon.svg" become "Service pages icon".
const iconName = (name: string) => {
  const match = name.match(/^([A-Z][A-Z-]*?)-?(?:—-)?Icon$/);
  if (!match) return '';
  const words = match[1].replace(/-+/g, ' ').trim().toLowerCase();
  return `${words.charAt(0).toUpperCase()}${words.slice(1)} icon`;
};

export function altFor(source: string): string {
  const name = base(source);
  return shared[name] ?? projects[name] ?? iconName(name);
}
