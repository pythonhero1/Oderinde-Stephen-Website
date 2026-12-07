// Facts for the project chat, built from the same data as the rest of the site: starting prices,
// case studies and FAQ answers. Served as /chat.json and fetched only when a visitor opens the chat,
// so it adds nothing to normal page loads. The conversation itself lives in src/scripts/project-chat.ts.
import site from '../config/site.json';
import contact from '../config/contact.json';
import { getCollection } from 'astro:content';
import pages from '../content/pages.json';
import { caseStudies } from './case-studies';
import { serviceSeo } from './service-seo';
import { contactFaqs } from './contact';
import { faqGroups, homeFaqs } from './faqs';
import { addOnPrices, formatPrice, priceFor } from './pricing';

export type ChatLink = { label: string; href: string };
export type ChatFaq = { keywords: string[]; text: string; links: ChatLink[]; chip?: string };
export type ChatPrice = { label: string; from: string; includes: string; href: string };
export type ChatCase = { title: string; client: string; href: string };
/** One searchable page: title, url, summary and extra words to match. */
export type ChatDoc = { t: string; u: string; d: string; k?: string; w?: number };
export type ChatKnowledge = {
  endpoint: string;
  booking: string;
  email: string;
  prices: Record<string, ChatPrice>;
  cases: Record<string, ChatCase>;
  faqs: ChatFaq[];
  docs: ChatDoc[];
};

const answer = (faqs: [string, string][], start: string) => {
  const found = faqs.find(([question]) => question.startsWith(start));
  if (!found) throw new Error(`Chat FAQ not found: ${start}`);
  return found[1];
};

const priceKeys = [
  'business-website-development',
  'wordpress-development',
  'wix-website-development',
  'shopify-development',
  'woocommerce-development',
  'ecommerce-development',
  'website-redesign',
  'website-migration',
  'landing-page-design',
  'lead-generation-systems',
  'booking-systems',
  'crm-email-integrations',
  'client-portals',
  'analytics-dashboards',
  'workflow-automation',
  'website-maintenance',
];

const pricing = { label: 'See all prices', href: '/pricing/' };
const proposal = { label: 'Get a written proposal', href: '/proposal/' };
const booking = { label: 'Book a free call', href: site.booking };

export async function chatKnowledge(): Promise<ChatKnowledge> {
  const prices: Record<string, ChatPrice> = {};
  for (const key of priceKeys) {
    const item = priceFor(key);
    if (item)
      prices[key] = {
        label: item.label,
        from: formatPrice(item),
        includes: item.includes,
        href: item.href,
      };
  }
  const cases: Record<string, ChatCase> = {};
  for (const study of caseStudies)
    cases[study.slug] = {
      title: study.card.title,
      client: study.client,
      href: `/case-studies/${study.slug}/`,
    };

  const faqs: ChatFaq[] = [
    {
      chip: 'Prices',
      keywords: [
        'price',
        'pricing',
        'cost',
        'costs',
        'budget',
        'how much',
        'expensive',
        'cheap',
        'rate',
        'fee',
        'quote',
      ],
      text: answer(homeFaqs, 'How much does a website cost'),
      links: [pricing, proposal],
    },
    {
      chip: 'Timelines',
      keywords: [
        'how long',
        'timeline',
        'time frame',
        'timeframe',
        'turnaround',
        'deadline',
        'how soon',
        'weeks',
        'fast',
      ],
      text: answer(contactFaqs, 'How long does it take'),
      links: [{ label: 'How a project runs', href: '/how-i-work/' }],
    },
    {
      chip: 'Platforms',
      keywords: [
        'platform',
        'wordpress',
        'shopify',
        'wix',
        'squarespace',
        'framer',
        'webflow',
        'cms',
        'which is best',
        'woocommerce',
      ],
      text: answer(homeFaqs, 'Which platform is best'),
      links: [{ label: 'Compare platforms', href: '/platforms/' }],
    },
    {
      chip: 'Editing it myself',
      keywords: [
        'edit',
        'update it',
        'update myself',
        'manage',
        'handover',
        'training',
        'change content',
        'own',
      ],
      text: 'Yes. Every site is built so you can update text, images and products yourself, and you get a handover walkthrough at launch. You own the website and every account.',
      links: [{ label: 'How a project runs', href: '/how-i-work/' }],
    },
    {
      chip: 'Working worldwide',
      keywords: [
        'country',
        'countries',
        'international',
        'remote',
        'abroad',
        'overseas',
        'where are you',
        'location',
        'time zone',
        'timezone',
      ],
      text: answer(homeFaqs, 'Do you work with clients in other countries'),
      links: [booking],
    },
    {
      chip: 'Google and AI search',
      keywords: ['seo', 'google', 'ranking', 'rank', 'search engine', 'ai search', 'chatgpt'],
      text: answer(homeFaqs, 'Will my website be ready for Google'),
      links: [{ label: 'SEO-ready websites', href: '/seo-ready-websites/' }],
    },
    {
      keywords: ['agency', 'agencies', 'white label', 'whitelabel', 'subcontract', 'outsource'],
      text: answer(homeFaqs, 'Do you work with agencies'),
      links: [{ label: 'White-label development', href: '/white-label-website-development/' }],
    },
    {
      keywords: [
        'portfolio',
        'examples',
        'case study',
        'case studies',
        'past work',
        'previous work',
        'your work',
        'samples',
      ],
      text: 'Here are real projects with the brief, how they were built and what the client said.',
      links: [
        { label: 'Case studies', href: '/case-studies/' },
        { label: 'Portfolio', href: '/portfolio/' },
      ],
    },
    {
      keywords: [
        'maintenance',
        'care plan',
        'support after',
        'after launch',
        'updates',
        'backups',
        'hosting',
      ],
      text: `Care plans cover updates, backups, monitoring and small fixes each month, from ${prices['website-maintenance']?.from ?? 'a monthly fee'}. Hosting and domains stay in your name.`,
      links: [{ label: 'Website maintenance', href: '/website-maintenance/' }],
    },
    {
      keywords: ['payment', 'pay', 'deposit', 'invoice', 'paypal', 'stripe', 'installments'],
      text: 'The price is fixed in your written proposal before work starts, with the payment schedule set out there. Hosting, domains and paid plugins are listed separately so there are no surprises.',
      links: [proposal],
    },
    {
      keywords: [
        'copywriting',
        'copywriter',
        'write content',
        'write the content',
        'write the text',
        'content writing',
        'write my',
        'write copy',
        'no content',
        'text for',
      ],
      text: `Yes. Page copywriting can be added to any website for £${addOnPrices.copyPerPage} per page, or you can send your own text and I will structure it for the page. The price estimator includes it, and your proposal confirms it.`,
      links: [
        { label: 'Estimate with copywriting', href: '/pricing/#calculator' },
        { label: 'Preparing content', href: '/prepare-website-content-before-design/' },
      ],
    },
    {
      keywords: [
        'who is stephen',
        'who are you',
        'about stephen',
        'about you',
        'oderinde',
        'stephen',
        'yourself',
        'experience',
        'background',
        'freelancer',
        'team',
      ],
      text: 'Stephen Oderinde is a website designer and developer. He builds business websites, online stores and connected systems for business owners, individuals and agencies around the world, and you work with him directly from the first call to launch day and beyond.',
      links: [
        { label: 'About Stephen', href: '/about/' },
        { label: 'How he works', href: '/how-i-work/' },
      ],
    },
  ];
  return {
    endpoint: contact.endpoint,
    booking: site.booking,
    email: site.email,
    prices,
    cases,
    faqs,
    docs: await searchDocs(),
  };
}

// Everything the chat can search when no prepared answer fits: every page, article, FAQ answer
// and service summary on the site.
async function searchDocs(): Promise<ChatDoc[]> {
  const url = (path: string) => (path ? `/${path}/` : '/');
  const docs: ChatDoc[] = pages
    .filter((page) => !['404', 'sitemap'].includes(page.path))
    .map((page) => ({
      t: page.title,
      u: url(page.path),
      d: serviceSeo[page.path]?.answer ?? page.description,
      w: page.type === 'service' ? 2 : 1,
      k: [page.seoTitle?.replace(/\s*\|\s*Oderinde Stephen$/, ''), page.path.replace(/[-/]/g, ' ')]
        .filter(Boolean)
        .join(' '),
    }));
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  for (const post of posts)
    docs.push({
      t: post.data.title,
      u: `/${post.data.slug}/`,
      d: post.data.description,
      k: `${post.data.category} ${post.data.slug.replace(/-/g, ' ')}`,
    });
  for (const [group, faqs] of faqGroups)
    for (const [question, text] of faqs) docs.push({ t: question, u: '/faq/', d: text, k: group });
  for (const study of caseStudies)
    docs.push({
      t: study.card.title,
      u: `/case-studies/${study.slug}/`,
      d: study.card.summary,
      k: `${study.client} ${study.industry} ${study.card.tags.join(' ')} case study`,
    });
  return docs;
}
