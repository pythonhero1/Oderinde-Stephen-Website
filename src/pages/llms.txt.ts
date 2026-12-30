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
  // Each address is listed once, under the first section that names it.
  const seen = new Set<string>();
  const line = (title: string, path: string, note?: string) => {
    const href = url(path);
    if (seen.has(href)) return [];
    seen.add(href);
    return [`- [${clean(title)}](${href})${note ? `: ${note}` : ''}`];
  };
  // The keyword-reviewed search title, written as a label (no "|" separators or site name).
  const clean = (title: string) =>
    title
      .replace(/\s*\|\s*Oderinde Stephen$/, '')
      .replace(/\s+\|\s+/g, ': ')
      .replace(/&amp;/g, '&');
  const label = (page: { title: string; seoTitle?: string }) => page.seoTitle ?? page.title;
  const pageLines = (paths: string[]) =>
    paths
      .map((path) => pageBy(path))
      .filter((page) => page !== undefined)
      .flatMap((page) => line(label(page), page.path, about(page)));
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
  // Articles grouped under a few broad topics, largest group first, newest first inside each.
  const topicOf = (category: string) =>
    /commerce|shopify/i.test(category)
      ? 'E-commerce'
      : /wordpress|platform/i.test(category)
        ? 'Platforms: WordPress, Elementor, Shopify, Wix and more'
        : /seo|analytics|performance/i.test(category)
          ? 'SEO, AI search, analytics and speed'
          : /agency|freelance/i.test(category)
            ? 'Agencies and freelancers'
            : /system|automation/i.test(category)
              ? 'Business systems and automation'
              : /industry/i.test(category)
                ? 'Websites by industry'
                : /maintenance|migration|redesign|delivery/i.test(category)
                  ? 'Redesign, migration and maintenance'
                  : 'Planning, design and development';
  const byTopic = new Map<string, typeof posts>();
  for (const post of [...posts].sort(
    (a, b) =>
      (b.data.updated ?? b.data.published).getTime() -
      (a.data.updated ?? a.data.published).getTime(),
  ))
    byTopic.set(topicOf(post.data.category), [
      ...(byTopic.get(topicOf(post.data.category)) ?? []),
      post,
    ]);
  const insightGroups = [...byTopic].sort((a, b) => b[1].length - a[1].length);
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
    `> Freelance website design and development for small businesses, online stores and agencies. Business websites, e-commerce stores and connected tools built on WordPress, WooCommerce, Elementor, Shopify, Wix, Squarespace, Framer and Webflow, plus redesigns, migrations, white-label builds for agencies, website speed, SEO and AI-search foundations and workflow automation. Business websites from ${fromPrice}, with a fixed written quote.`,
    '',
    '## Key facts',
    '- Who it is for: small and medium-sized businesses, creators, online stores and web agencies (white-label).',
    '- Where: fully remote. Clients in the United Kingdom, United States, Canada, Australia, Germany, Sweden and Italy.',
    '- Platforms: WordPress (Elementor, Divi, Bricks, Block Editor and more), WooCommerce, Shopify, Wix and Wix Studio, Squarespace, Framer, Webflow and Figma designs.',
    `- Prices: in GBP, fixed and agreed in writing before work starts. Business websites from ${fromPrice}; full list at ${url('pricing')}.`,
    `- How to start: a free consultation (${site.booking}) or a free written website proposal (${url('proposal')}).`,
    '- No ranking or traffic guarantees: SEO and AI-search work covers structure, content and technical foundations.',
    '',
    `Contact: ${site.email} · Book a free consultation: ${site.booking} · Request a website proposal: ${site.origin}/proposal/`,
    `Profiles: ${site.linkedin} · ${site.upwork} · ${site.fiverr}`,
    '',
    '## Key pages',
    ...line('Home', '', about(home)),
    ...pageLines(core),
    '',
    '## Services',
    ...servicePageLinks.flatMap((item) => {
      const path = item.href.replace(/^\/|\/$/g, '');
      const price = priceFor(path);
      const page = pageBy(path);
      const text = page ? about(page) : item.description;
      return line(
        page ? label(page) : item.label,
        item.href,
        `${text}${price && !text.includes(formatPrice(price)) ? ` From ${formatPrice(price)}.` : ''}`,
      );
    }),
    ...pageLines(['business-website-development']),
    '',
    '## Platform and automation services',
    ...[...childGroups].flatMap(([parent, children]) => [
      `### ${pageBy(parent)!.title}`,
      ...children.flatMap((page) => line(label(page), page.path, about(page))),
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
    ...line(
      'All platform guides',
      '/platforms/',
      'Plain-language guides to choosing a website platform',
    ),
    ...platformGuides.flatMap((guide) =>
      line(`${guide.name} guide`, platformGuideHref(guide), guide.intro),
    ),
    '',
    '## Case studies',
    ...pages
      .filter((page) => page.type === 'project')
      .flatMap((page) => line(label(page), page.path, about(page))),
    ...pageLines(['case-studies', 'portfolio', 'website-results', 'testimonials']),
    '',
    ...(locationManifest.length
      ? [
          '## Locations',
          ...locationManifest.flatMap((page) => line(page.seoTitle, page.path, page.description)),
          '',
        ]
      : []),
    '## Guides and articles',
    'Grouped by topic; newest or most recently updated first.',
    ...insightGroups.flatMap(([topic, items]) => [
      `### ${topic}`,
      ...items.flatMap((post) => line(post.data.title, post.data.slug, post.data.description)),
    ]),
    '',
    '## Optional',
    ...pageLines(['insights', 'sitemap', 'privacy', 'terms', 'cookies', 'accessibility']),
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
