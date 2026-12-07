import site from '../config/site.json';
import { contactFaqs } from './contact';
import { homeFaqs } from './faqs';
import { formatPrice, priceFor } from './pricing';

type ChatLink = { label: string; href: string };
export type ChatReply = { text: string; links: ChatLink[] };
type Topic = ChatReply & { keywords: string[]; prompt?: string };

const pricing = { label: 'See pricing', href: '/pricing/' };
const proposal = { label: 'Request a proposal', href: '/proposal/' };
const booking = { label: 'Book a free call', href: site.booking };
const contact = { label: 'Contact Stephen', href: '/contact/' };

export const chatTopics: Topic[] = [
  {
    prompt: 'How much does a website cost?',
    keywords: [
      'price',
      'prices',
      'pricing',
      'cost',
      'costs',
      'budget',
      'how much',
      'estimate',
      'rates',
      'fee',
      'fees',
    ],
    text: homeFaqs[0][1],
    links: [pricing, proposal],
  },
  {
    prompt: 'What services do you offer?',
    keywords: [
      'services',
      'solutions',
      'what do you offer',
      'what do you do',
      'website development',
    ],
    text: 'Stephen builds business websites, online stores and custom business systems, and redesigns existing websites. He also builds websites under an agency’s brand.',
    links: [{ label: 'Explore services', href: '/services/' }],
  },
  {
    prompt: 'How long does a website take?',
    keywords: [
      'how long',
      'timeline',
      'turnaround',
      'deadline',
      'launch date',
      'how soon',
      'when can',
    ],
    text: contactFaqs[5][1],
    links: [proposal],
  },
  {
    prompt: 'How do I get started?',
    keywords: ['start', 'started', 'proposal', 'quote', 'quotation', 'enquiry', 'inquiry'],
    text: 'Share a little about your business, your goals and your current website if you have one. Stephen can review the details and prepare a written proposal with the scope, platform, timeline and fixed price.',
    links: [proposal, booking],
  },
  {
    keywords: [
      'contact',
      'email',
      'phone',
      'book',
      'call',
      'meeting',
      'consultation',
      'speak',
      'human',
    ],
    text: contactFaqs[7][1],
    links: [contact, booking],
  },
  {
    keywords: ['portfolio', 'examples', 'case studies', 'past work', 'projects you built'],
    text: 'See examples of Stephen’s website projects and how they were built.',
    links: [{ label: 'Browse case studies', href: '/case-studies/' }],
  },
  {
    keywords: ['platform', 'platforms', 'cms', 'which platform', 'wordpress vs shopify'],
    text: homeFaqs[4][1],
    links: [{ label: 'Compare platforms', href: '/platforms/' }],
  },
  {
    keywords: ['international', 'remote', 'other countries', 'overseas', 'abroad'],
    text: homeFaqs[2][1],
    links: [contact],
  },
  {
    keywords: ['edit', 'update myself', 'edit myself', 'handover', 'manage myself'],
    text: homeFaqs[6][1],
    links: [{ label: 'See how projects work', href: '/how-i-work/' }],
  },
  {
    keywords: ['white label', 'agency', 'agencies'],
    text: homeFaqs[3][1],
    links: [{ label: 'See white-label development', href: '/white-label-website-development/' }],
  },
  { keywords: ['google', 'seo', 'ai search', 'rankings'], text: homeFaqs[5][1], links: [proposal] },
];

const serviceTopics = [
  { key: 'business-website-development', keywords: ['business website', 'business site'] },
  {
    key: 'ecommerce-development',
    keywords: ['ecommerce', 'e commerce', 'online store', 'webshop'],
  },
  {
    key: 'website-redesign',
    keywords: ['redesign', 'rebuild', 'improve my website', 'existing website'],
  },
  {
    key: 'digital-solutions',
    keywords: ['automation', 'custom system', 'business system', 'dashboard', 'crm'],
  },
  { key: 'wordpress-development', keywords: ['wordpress', 'elementor', 'divi'] },
  { key: 'shopify-development', keywords: ['shopify'] },
  { key: 'wix-website-development', keywords: ['wix'] },
];

export const chatServices = serviceTopics.flatMap(({ key, keywords }) => {
  const item = priceFor(key);
  if (!item) return [];
  return [
    {
      keywords,
      text: item.includes,
      pricedText: `${item.label} starts from ${formatPrice(item)}. The final price depends on the agreed scope.`,
      links: [{ label: item.label, href: item.href }, pricing],
    },
  ];
});

export const chatFallback: ChatReply = {
  text: 'I can help with website services, starting prices, timelines and proposals. For a question about your specific project, you can reach Stephen directly.',
  links: [contact, booking],
};
