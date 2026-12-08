import { getCollection } from 'astro:content';
import pages from '../content/pages.json';
import site from '../config/site.json';
import { servicePageLinks } from '../data/service-pages';
import { platformGuides, platformGuideHref } from '../data/platforms';
import { locationManifest } from '../data/locations';
import { formatPrice, priceFor, priceGroups, visiblePrices } from '../data/pricing';

// A plain-text guide to the site for AI assistants (https://llmstxt.org). It is built from the
// same page data as the website, so it stays in step with what is published.
export async function GET() {
  const url = (path: string) => `${site.origin}/${path ? `${path.replace(/^\/|\/$/g, '')}/` : ''}`;
  const pageBy = (path: string) => pages.find((page) => page.path === path);
  const line = (title: string, path: string, note?: string) =>
    `- [${title}](${url(path)})${note ? `: ${note}` : ''}`;
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const core = [
    'about',
    'how-i-work',
    'pricing',
    'services',
    'business-website-solutions',
    'faq',
    'contact',
  ];

  const text = [
    `# ${site.name}`,
    '',
    `> ${site.name} is a website designer and developer working online with business owners, creators and agencies worldwide. He designs and builds business websites, online stores and connected digital tools on WordPress, WooCommerce, Shopify, Wix, Squarespace, Framer and more, and handles redesigns, migrations, white-label builds for agencies, speed, SEO and AI-search foundations and workflow automation.`,
    '',
    `Contact: ${site.email} · Book a free consultation: ${site.booking} · Request a website proposal: ${site.origin}/proposal/`,
    `Profiles: ${site.linkedin} · ${site.upwork} · ${site.fiverr}`,
    '',
    '## Key pages',
    ...core
      .map((path) => pageBy(path))
      .filter((page) => page !== undefined)
      .map((page) => line(page.title, page.path, page.description)),
    '',
    '## Services',
    ...servicePageLinks.map((item) => {
      const price = priceFor(item.href.replace(/\//g, ''));
      return line(
        item.label,
        item.href,
        `${item.description}${price ? ` From ${formatPrice(price)}.` : ''}`,
      );
    }),
    line('Business website development', '/business-website-development/'),
    '',
    '## Starting prices (GBP)',
    'Indicative starting prices; a fixed written quote is given after a free consultation. Full list and calculator: ' +
      url('pricing'),
    ...Object.entries(priceGroups).flatMap(([group, label]) => [
      `### ${label}`,
      ...visiblePrices
        .filter((item) => item.group === group)
        .map((item) => `- ${item.label}: from ${formatPrice(item)} (${item.includes})`),
    ]),
    '',
    '## Platform guides',
    line(
      'All platform guides',
      '/platforms/',
      'Plain-language guides to choosing a website platform',
    ),
    ...platformGuides.map((guide) =>
      line(`${guide.name} guide`, platformGuideHref(guide), guide.intro),
    ),
    '',
    '## Case studies',
    ...pages
      .filter((page) => page.type === 'project')
      .map((page) => line(page.title, page.path, page.description)),
    line('Website results', '/website-results/'),
    line('Testimonials', '/testimonials/'),
    '',
    ...(locationManifest.length
      ? [
          '## Locations',
          ...locationManifest.map((page) => line(page.title, page.path, page.description)),
          '',
        ]
      : []),
    '## Insights',
    ...posts.map((post) => line(post.data.title, post.data.slug, post.data.description)),
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
