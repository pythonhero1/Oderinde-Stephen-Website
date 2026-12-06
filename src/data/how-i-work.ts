// How I Work: the step-by-step breakdown and process questions, shared by the page and its
// structured data. Plain facts only: no fixed timelines, revision counts or payment terms are
// promised here, because those are set in each written proposal.
export type ProcessStep = {
  name: string;
  summary: string;
  happens: string[];
  you: string[];
  receive: string;
  link?: [string, string];
};

export const processSteps: ProcessStep[] = [
  {
    name: 'Discover',
    summary: 'Understand your business, your customers and what the website must achieve.',
    happens: [
      'A free call, or a proposal request with your current website',
      'A review of your existing site, if you have one',
      'Agreement on goals, pages, features and budget',
    ],
    you: ['Share your goals and the sites you like', 'Tell me about any dates that matter'],
    receive: 'A written proposal with the scope, a fixed price and a schedule',
    link: ['Get a free proposal', '/proposal/'],
  },
  {
    name: 'Plan & design',
    summary: 'Decide what goes where, what each page says, and how it looks.',
    happens: [
      'A page plan (sitemap) and the job of every page',
      'Key messages and calls to action for each page',
      'A visual design of the main pages for your approval',
    ],
    you: ['Give clear feedback at each review', 'Send the text, logo and images you have'],
    receive: 'An approved page plan and design, before any build work starts',
    link: ['See SEO-ready structure', '/seo-ready-websites/'],
  },
  {
    name: 'Build',
    summary: 'Turn the approved design into a fast, responsive website you can edit.',
    happens: [
      'The site is built on the platform that suits you',
      'Content editing, forms and integrations are set up',
      'A private preview link lets you watch it grow and comment',
    ],
    you: ['Review the preview and note any changes', 'Fill any content gaps we agreed'],
    receive: 'A complete website on a private preview link',
    link: ['Compare platforms', '/platforms/'],
  },
  {
    name: 'Launch',
    summary: 'Test everything, go live safely and hand the site over.',
    happens: [
      'Checks on phones, browsers, speed, forms and tracking',
      'Search setup: titles, sitemap, structured data and redirects',
      'Go-live, then a check of the live site straight after',
    ],
    you: ['Give the final approval', 'Help with domain access if it is in your account'],
    receive: 'A live website, a handover guide and a walkthrough of how to edit it',
    link: ['How migrations stay safe', '/website-migration/'],
  },
  {
    name: 'Grow',
    summary: 'Keep the site secure, up to date and improving after launch.',
    happens: [
      'Optional care: updates, backups and monitoring',
      'New pages, features and fixes when you need them',
      'Improvements based on what visitors actually do',
    ],
    you: ['Tell me what is working and what customers ask', 'Decide what to improve next'],
    receive: 'Ongoing support when you need it',
    link: ['See care plans', '/website-maintenance/'],
  },
];

export const processFaqs: [string, string][] = [
  [
    'How long does a website project take?',
    'It depends on the number of pages, the features, how ready the content is and how quickly feedback comes back. Your written proposal includes a schedule with milestones before any work starts.',
  ],
  [
    'Do I need my content ready before we start?',
    'It helps, but it is not required. We agree in the proposal who prepares each piece of text and imagery, and the page plan shows exactly what each page needs.',
  ],
  [
    'How many design changes are included?',
    'The number of review rounds is written into your proposal, so you know in advance. Most changes happen at the design stage, before build work starts, which keeps them simple.',
  ],
  [
    'Can I see the website before it goes live?',
    'Yes. You get a private preview link during the build, so you can review every page on your own phone and computer and comment before anything goes live.',
  ],
  [
    'Who owns the website and accounts?',
    'You do. The domain and main accounts are set up in your name, and you receive the logins and a handover guide at launch.',
  ],
  [
    'What happens after launch?',
    'You get a walkthrough of how to edit the site. After that, care and improvements are optional: you can ask for help when you need it or choose a monthly care plan.',
  ],
  [
    'Do you work with clients in other countries?',
    'Yes. Every project runs online, with video calls arranged around your time zone, written updates and a private preview link, so clients can be anywhere in the world.',
  ],
];
