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
    'Yes. Agencies send a design or brief and I build the website under their brand, without contacting their client unless asked. Each task is quoted by its type and workload, and handover notes are included.',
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
  [
    'What do affordable website design services include?',
    `My business websites start from ${price('business-website-development')} for up to five responsive pages, a contact form and SEO foundations. Every proposal lists the pages, features and launch checks it covers, with a fixed price agreed in writing before work starts.`,
  ],
  [
    'Why hire a freelance web designer instead of an agency?',
    'You work with the person who designs and builds your site, from the first call to launch, with no account managers or hand-offs. That keeps communication direct and avoids paying for layers of project management. Agencies can also hire me on a white-label basis.',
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
    'There is no fixed price list for agency work. Each task is priced by its type and the workload: pages, platform, features, how ready the design is and the deadline. You get a quote before work starts, and I invoice your agency only.',
  ],
  [
    'Do you sign NDAs?',
    'Yes. You don’t need an NDA to work with me, but I recommend having one. If your agency has an NDA, I sign it before any work starts.',
  ],
  [
    'Do you show agency projects in your portfolio?',
    'No. Agency work never appears in my portfolio, case studies or anywhere else. Project files are deleted once the project is completed, and nothing is shared with third parties.',
  ],
  [
    'Will our client know you built the site?',
    'Not from me. The work is delivered under your brand, handover notes are written in your agency’s name, and I only join client calls as part of your team if you ask.',
  ],
  [
    'Can you work in our project tools?',
    'Yes. I can work in the tools your team already uses for briefs, files and feedback, so updates sit with the rest of your project.',
  ],
  [
    'What hours do you work?',
    'I’m based in London and work on UK time. Agencies in other time zones agree review and update times with me at the start of each project.',
  ],
];

// About page. Every answer restates facts shown elsewhere on the site; add personal details only
// when the owner supplies them.
export const aboutFaqs: Faq[] = [
  [
    'Who is Oderinde Stephen?',
    'I’m Stephen Oderinde, a website designer and developer based in London. I design and build business websites, online stores and connected systems such as bookings, client portals and workflow automation, and you work with me directly from the first call to launch and after it.',
  ],
  [
    'Where are you based, and do you work with clients outside the UK?',
    'I’m based in London and work with clients across the UK and worldwide. Calls, progress reviews and handover happen online, so the project runs the same way wherever you are. My case studies include German and English websites for businesses in Germany.',
  ],
  [
    'Will I work with you directly or with a team?',
    'Directly with me. You speak with the person planning, designing and building your website, so nothing gets lost between a salesperson and a developer.',
  ],
  [
    'What kind of clients do you work with?',
    'Business owners, individuals such as authors and creators, and agencies that need a white-label developer. Past projects include a security systems company, a construction firm, a voice-over agency, a sport and tech accelerator, an author and an Amazon product brand.',
  ],
  [
    'Which platforms do you build on?',
    'WordPress (including Elementor, Divi, Bricks and WooCommerce), Shopify, Wix and Wix Studio, Squarespace and Framer, with Figma for design and n8n, Make or Zapier for automation. I recommend the platform that fits your goal rather than one I prefer.',
  ],
  [
    'Where can I see your work and reviews?',
    'Each project on the case studies page explains the brief, the build and the result. You can also see my profiles and client feedback on LinkedIn, Upwork and Fiverr.',
  ],
  [
    'How do we start working together?',
    'Enter your website on the proposal page for a written proposal, or book a free call if you are starting from scratch. Either way, you know the scope and price before any work begins.',
  ],
];
