// Answer-first FAQs. The first sentence of every answer stands on its own, so search engines and
// AI assistants can quote it. SEO.astro publishes the same questions as FAQPage structured data.
// Prices come from pricing.ts so they never drift.
import { priceFor, formatPrice } from './pricing';

const price = (key: string) => {
  const item = priceFor(key);
  return item ? formatPrice(item) : '';
};

export type Faq = [question: string, answer: string];

export const homeFaqs: Faq[] = [
  [
    'How much does a website cost?',
    `Business websites start from ${price('business-website-development')}, online stores from ${price('ecommerce-development')}, redesigns from ${price('website-redesign')} and custom systems from ${price('digital-solutions')}. The final price depends on pages, features and content, and is fixed in a written quote before any work starts.`,
  ],
  [
    'How do I get a proposal for my website?',
    'Enter your website address in any “Get my proposal” box on this site, then add a few details about what you need. I review the site personally and reply with a written proposal covering scope, platform, timeline and a fixed price.',
  ],
  [
    'Do you work with clients in other countries?',
    'Yes. I work fully online with business owners, individuals and agencies in any country, using video calls, preview links and written updates. Sites can be built in more than one language.',
  ],
  [
    'Do you work with agencies on a white-label basis?',
    'Yes. Agencies send a design or brief and I build the website under their brand, without contacting their client unless asked. Quotes are fixed and handover notes are included.',
  ],
  [
    'Which platform is best for my website?',
    'The best platform depends on what you sell, how you want to edit the site and what it must connect to. WordPress suits content-rich service sites, Shopify suits online stores, and Wix Studio, Squarespace or Framer suit simpler sites you want to manage visually.',
  ],
  [
    'Will my website be ready for Google and AI search?',
    'Yes. Every build includes clean page structure, fast loading, structured data and clear, answer-first content, so search engines and AI assistants can understand and cite it. No one can honestly promise a specific ranking.',
  ],
  [
    'Can I update the website myself?',
    'Yes. Sites are built on editable platforms and you get a handover guide showing how to change text, images and pages without a developer.',
  ],
];

export const faqGroups: [title: string, faqs: Faq[]][] = [
  [
    'Getting started',
    [
      [
        'What do you need from me to start?',
        'A short note about your business, your goal and your current website is enough. The quickest route is the proposal form, which takes about two minutes.',
      ],
      [
        'I don’t have a website yet. Where do I begin?',
        'Book a free call. We talk through your business, what the site needs to do and a sensible budget, and I turn that into a clear plan and quote.',
      ],
      [
        'Can I contact you before my plan is ready?',
        'Yes. Many projects start as a rough idea, and I help turn it into a clear list of pages, features and priorities.',
      ],
      homeFaqs[2],
      homeFaqs[3],
    ],
  ],
  [
    'Cost and time',
    [
      homeFaqs[0],
      [
        'Are there any extra costs?',
        'There may be third-party fees for a domain, hosting, apps or paid plugins. Every known cost is listed in your quote before you agree to anything.',
      ],
      [
        'How long will my project take?',
        'It depends on size, content and how quickly feedback comes back. You get a realistic schedule with milestones once the scope is agreed.',
      ],
    ],
  ],
  [
    'Design and platforms',
    [
      homeFaqs[4],
      [
        'Will my website work on phones?',
        'Yes. Phone, tablet and desktop layouts are designed and tested as part of every build.',
      ],
      homeFaqs[6],
    ],
  ],
  [
    'After launch',
    [
      [
        'Do you offer support after launch?',
        'Yes. You can ask for a one-off fix or choose a monthly care plan covering updates, backups, monitoring and small changes.',
      ],
      homeFaqs[5],
      [
        'Who owns the website?',
        'Ownership is set out in your written quote, and your domain and main accounts should be in your own name.',
      ],
    ],
  ],
];

export const agencyFaqs: Faq[] = [
  [
    'What does white-label website development mean?',
    'White-label development means I build the website and your agency presents it as your own work. You keep the client relationship, branding and billing; I deliver the build behind the scenes.',
  ],
  [
    'Will you contact our client directly?',
    'No, not unless you ask me to. Questions, previews and handover go through your team, and I can join client calls as part of your team if that helps.',
  ],
  [
    'What can you build from our designs?',
    'I turn Figma, Adobe XD or written briefs into websites on WordPress, WooCommerce, Shopify, Wix Studio, Squarespace, Framer, Elementor or Divi, including responsive layouts and editable content.',
  ],
  [
    'How are white-label projects priced?',
    'Each project gets a fixed quote based on the design, number of pages and features, agreed before work starts. Starting prices are listed on the pricing page.',
  ],
];
