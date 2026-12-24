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
  // The keyword-reviewed search description when a page has one, otherwise its description.
  const about = (page: { description: string; seoDescription?: string }) =>
    page.seoDescription ?? page.description;
  const home = pageBy('')!;
  const fromPrice = formatPrice(priceFor('business-website-development')!);
  const line = (title: string, path: string, note?: string) =>
    `- [${title.replace(/ \| Oderinde Stephen$/, '')}](${url(path)})${note ? `: ${note}` : ''}`;
  const pageLines = (paths: string[]) =>
    paths
      .map((path) => pageBy(path))
      .filter((page) => page !== undefined)
      .map((page) => line(page.title, page.path, about(page)));
  // Service pages below a hub (platforms/wordpress/seo, workflow-automation/zapier, …), grouped
  // under their hub's title. Hubs themselves are listed under Services.
  const listed = new Set(servicePageLinks.map((item) => item.href.replace(/^\/|\/$/g, '')));
  const childGroups = new Map<string, typeof pages>();
  for (const page of pages) {
    const parent = page.path.split('/').slice(0, -1).join('/');
    if (page.type !== 'service' || !parent || listed.has(page.path) || !pageBy(parent)) continue;
    childGroups.set(parent, [...(childGroups.get(parent) ?? []), page]);
  }
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const core = [
    'about',
    'about/introduction-video',
    'how-i-work',
    'how-i-work/walkthrough-video',
    'pricing',
    'services',
    'business-website-solutions',
    'faq',
    'contact',
    'proposal',
    'white-label-website-development',
  ];
  const tools = [
    'tools',
    'website-technology-detector',
    'website-screenshot-generator',
    'qr-code-generator',
    'image-background-remover',
    'image-compressor-resizer',
    'pdf-merger',
    'jpg-to-pdf-converter',
    'website-checklist',
  ];

  const text = [
    `# ${site.name}`,
    '',
    `> ${site.name} is a website designer and developer working online with business owners, creators and agencies worldwide. He designs and builds business websites, online stores and connected digital tools on WordPress, WooCommerce, Shopify, Wix, Squarespace, Framer and more, and handles redesigns, migrations, white-label builds for agencies, speed, SEO and AI-search foundations and workflow automation. He offers affordable freelance website design for small businesses, with business websites from ${fromPrice} and a fixed written quote.`,
    '',
    `Contact: ${site.email} · Book a free consultation: ${site.booking} · Request a website proposal: ${site.origin}/proposal/`,
    `Profiles: ${site.linkedin} · ${site.upwork} · ${site.fiverr}`,
    '',
    '## Key pages',
    line('Home', '', about(home)),
    ...pageLines(core),
    '',
    '## Services',
    ...servicePageLinks.map((item) => {
      const path = item.href.replace(/^\/|\/$/g, '');
      const price = priceFor(path);
      const page = pageBy(path);
      const text = page ? about(page) : item.description;
      return line(
        item.label,
        item.href,
        `${text}${price && !text.includes(formatPrice(price)) ? ` From ${formatPrice(price)}.` : ''}`,
      );
    }),
    line('Business website development', '/business-website-development/'),
    '',
    '## Platform and automation services',
    ...[...childGroups].flatMap(([parent, children]) => [
      `### ${pageBy(parent)!.title}`,
      ...children.map((page) => line(page.title, page.path, about(page))),
    ]),
    '',
    '## Free tools',
    'Free tools that run in the browser, with no sign-up.',
    ...pageLines(tools),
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
      .map((page) => line(page.title, page.path, about(page))),
    ...pageLines(['case-studies', 'portfolio']),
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
    '## Optional',
    ...pageLines(['insights', 'sitemap', 'privacy', 'terms', 'cookies', 'accessibility']),
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
