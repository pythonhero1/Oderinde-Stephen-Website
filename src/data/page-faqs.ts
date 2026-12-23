// Visible FAQs for hub and case-study pages, keyed by page path. The page shows them with
// FaqBlock and SEO.astro sends the same questions as FAQPage data, so the two always match.
// Answers use only facts already shown on each page. Answers may hold simple links (<a href>);
// the structured data gets the text with the tags removed.

export type PageFaq = { title: string; intro: string; faqs: [string, string][] };

export const pageFaqs: Record<string, PageFaq> = {
  services: {
    title: 'Website services FAQs',
    intro: 'Choosing a service, editing your site and being found in search and AI answers.',
    faqs: [
      [
        'Which website service do I need?',
        'If you are not sure, use the <a href="#finder">service finder</a> to start from your goal, or enter your website for a free written proposal that sets out what to keep, what to change and what it will cost.',
      ],
      [
        'Will I be able to update the website myself?',
        'Yes. Every project gets a written quote, a private preview link and a website you can update yourself.',
      ],
      [
        'Which platforms do you build websites on?',
        'WordPress, WooCommerce, Shopify, Wix Studio, Squarespace, Framer, Webflow, Elementor and Divi. The platform is chosen to fit how you work, not because it is a favourite.',
      ],
      [
        'Are your websites built to appear in Google and AI answers?',
        'Yes. Every build ships with clean headings, fast pages, structured data, answer-first copy and an llms.txt file, so search engines can rank it and AI assistants such as ChatGPT, Gemini and Perplexity can understand and cite it.',
      ],
    ],
  },
  proposal: {
    title: 'Website proposal FAQs',
    intro: 'What the proposal costs, who reviews your site and what you receive.',
    faqs: [
      ['Is the website proposal free?', 'Yes. The proposal is free and comes with no obligation.'],
      [
        'Who reviews my website?',
        'I review it personally. A person, not an automated score, looks at design, mobile, speed, search and how visitors get in touch.',
      ],
      [
        'What does the website proposal include?',
        'First impression, mobile experience, speed and technical health, search and AI readiness, the path to enquiry, and the scope, timeline and a fixed price, plus an optional call to talk it through.',
      ],
      [
        'What if I do not have a website yet?',
        'Leave the website field empty if you are starting from scratch, or <a href="/contact/">book a free call</a> to plan a new website.',
      ],
    ],
  },
  portfolio: {
    title: 'Portfolio FAQs',
    intro: 'The projects in the library, the live websites and how to start your own.',
    faqs: [
      [
        'What kind of websites are in the portfolio?',
        'More than 52 selected projects: business websites and online stores for real businesses, brands and ideas across many industries and countries.',
      ],
      [
        'Can I see the live websites?',
        'Yes. Open a larger preview of any project, or visit the live website from its card.',
      ],
      [
        'Where can I read how a project was built?',
        'The <a href="/case-studies/">case studies</a> tell selected projects in full: the goal, the challenge, the platform chosen, how the site was built and what changed.',
      ],
      [
        'Can you build a similar website for my business?',
        'Yes. Enter your website for a free, written proposal, or book a call if you are starting from scratch.',
      ],
    ],
  },
  tools: {
    title: 'Free website tools FAQs',
    intro: 'Cost, privacy and which tools you can use.',
    faqs: [
      ['Are the website tools free?', 'Yes. Every tool is free to use, with no sign-up.'],
      [
        'Are my files uploaded?',
        'No. The image, PDF and QR tools run in your browser, so your files are never uploaded.',
      ],
      [
        'Which free tools are available?',
        'An image background remover, QR code generator, PDF merger, JPG to PDF converter, image compressor and resizer, website screenshot generator, website technology detector and a free website checklist.',
      ],
    ],
  },
  platforms: {
    title: 'Website platform FAQs',
    intro: 'Choosing a platform, store options and moving between platforms.',
    faqs: [
      [
        'Which website platform should I choose?',
        'It depends on what the website must do, who will update it and how you plan to grow. As a starting point: WordPress for a content-led service website, Shopify for a managed online store, WooCommerce for a store inside WordPress, Wix or Squarespace for a simple hosted website, Framer for a modern animated marketing site and Webflow for custom design with a visual CMS.',
      ],
      [
        'What is the difference between Shopify and WooCommerce?',
        'Shopify is a hosted store with commerce built in. WooCommerce is a store inside a WordPress website you control.',
      ],
      [
        'Can I move my website to another platform?',
        'Yes. The <a href="/wix-to-wordpress-migration/">Wix to WordPress</a> and <a href="/woocommerce-shopify-migration/">WooCommerce ↔ Shopify</a> migration pages explain how to move platforms without losing search traffic.',
      ],
    ],
  },
  'website-results': {
    title: 'Website results FAQs',
    intro: 'Where the results come from and how they are reported.',
    faqs: [
      [
        'Where do these website results come from?',
        'Every outcome on this page comes from a published case study.',
      ],
      [
        'Why are traffic and sales figures not shown for every project?',
        'Traffic or sales figures are shown only when they can be supported. Otherwise the case study documents what was delivered and what the client said.',
      ],
      [
        'Do clients come back for more work?',
        'Yes. After the Bau-Helden redesign, the same client commissioned the 11-page Einbruchschutz Baumgaertner redesign.',
      ],
    ],
  },
  insights: {
    title: 'Insights FAQs',
    intro: 'What the guides cover and how to find the right one.',
    faqs: [
      [
        'What do the website guides cover?',
        'Website strategy, platforms, e-commerce, speed, search and AI answers, written to help you decide with confidence before, during and after a project.',
      ],
      [
        'How do I find a guide on my topic?',
        'Search the guides or filter them by topic, such as WordPress, E-commerce or Website Planning.',
      ],
      [
        'Who writes the guides?',
        'Oderinde Stephen, the website designer and developer behind this site, writes and updates every guide.',
      ],
    ],
  },
  pricing: {
    title: 'Pricing FAQs',
    intro: 'Answers to common questions about estimates, deliverables and project quotations.',
    faqs: [
      [
        'Are the displayed prices fixed?',
        'No. The displayed prices are starting estimates rather than fixed project quotations. Business Website Development starts from £450, E-commerce Development from £250, Website Redesign from £400, and Custom Digital Solutions & Automation from £700. Final pricing depends on the agreed project scope, functionality and requirements.',
      ],
      [
        'What is included in the starting price?',
        'The starting price indicates the minimum entry point for a service, not a guaranteed list of features. Your quotation will explain the specific pages, design work, functionality, integrations and deliverables included, based on your project requirements.',
      ],
      [
        'Can I combine services?',
        'Yes. A project may involve multiple services, such as website development, e-commerce functionality, redesign or automation. The requirements can be reviewed together to create a coordinated project scope and quotation.',
      ],
      [
        'Can you work with my existing website?',
        'Yes. Existing websites can be reviewed for redesign, technical improvements, new functionality or integrations. The recommended approach depends on your current platform, website condition and project goals.',
      ],
      [
        'Are hosting, domains and third-party fees included?',
        'Hosting, domain registration, premium plugins, paid integrations and other third-party subscriptions are considered separately unless your written quotation explicitly includes them. Any applicable costs should be identified before work begins.',
      ],
      [
        'How do I get an accurate quote?',
        'Visit the Contact page and share your project goals, preferred platform, required features and any existing website or reference links. Your requirements can then be reviewed to prepare a scope-based quotation outlining the proposed work and next steps.',
      ],
    ],
  },
  'case-studies': {
    title: 'Case study FAQs',
    intro: 'About the case studies, the evidence behind them and how to ask for something similar.',
    faqs: [
      [
        'What is a website development case study?',
        "A website development case study explains a completed project's context, the client's challenge, the solution developed, the technologies used and the documented outcomes. It helps you understand the decisions behind the finished website, rather than only seeing screenshots.",
      ],
      [
        'What is the difference between Case Studies and Portfolio?',
        'The Case Studies page provides detailed project explanations, including requirements, development approaches and results that can be verified. The <a href="/portfolio/">Portfolio page</a> offers a quicker visual overview of completed websites, with links to available live projects.',
      ],
      [
        'What types of projects are covered?',
        'The featured work includes business website development, WordPress websites, website redesigns, product websites and other digital solutions. Individual case studies explain the specific services and functionality involved in each project.',
      ],
      [
        'Can you build a website similar to one shown here?',
        'Yes, we can discuss a project with similar features or business objectives. Rather than copying another website exactly, I would recommend a solution tailored to your brand, target audience, content and required functionality.',
      ],
      [
        'Do all projects include measurable results?',
        'Not always. Some projects have verifiable performance measurements, while others document completed deliverables, implemented features and improvements to the website structure or experience. I distinguish confirmed outcomes from objectives and avoid presenting estimates as proven results.',
      ],
      [
        'Which technologies are used in these projects?',
        'The technologies vary by project and may include WordPress, Divi, Elementor, WooCommerce, Shopify or other appropriate tools. Each detailed case study should identify the platforms and functionality actually used in that project.',
      ],
      [
        'How can I discuss a website project similar to these examples?',
        'You can use the <a href="/contact/">Contact page</a> to share your business goals, existing website, required features and preferred timeline, or book a strategy call. I\'ll review the information and discuss possible next steps.',
      ],
    ],
  },
  'case-studies/agentur-ostwest-agency-website-redesign': {
    title: 'Agentur Ostwest case study FAQs',
    intro: 'The redesign, content ownership and the client’s review.',
    faqs: [
      [
        'What did the Agentur Ostwest redesign change?',
        'An outdated custom-theme site became a compact one-page portfolio in German and English, with nine portfolio areas and clear navigation.',
      ],
      [
        'Can the owner edit the website?',
        'Yes. The owner manages the final copy himself after launch.',
      ],
      [
        'How did the client rate the project?',
        '5 out of 5 on Fiverr for communication, quality and value: “Perfekte Lieferung! Vielen Dank!”',
      ],
    ],
  },
  'case-studies/bau-helden-construction-website-redesign': {
    title: 'Bau-Helden case study FAQs',
    intro: 'The pre-design step, the pages built and what happened next.',
    faqs: [
      [
        'Why start the Bau-Helden redesign with a pre-design?',
        'The order arrived with no discovery call and no WordPress access. A wireframe and visual pre-design fixed the direction first, so later changes were small refinements instead of rework.',
      ],
      [
        'Which pages were built?',
        'Three core pages, Home, Career and Contact, each refined for mobile.',
      ],
      [
        'What happened after the website launched?',
        'The client returned and asked for the same style on the next, larger website: the 11-page Einbruchschutz Baumgaertner redesign.',
      ],
    ],
  },
  'case-studies/born-accelerators-bilingual-website': {
    title: 'BORN Accelerators case study FAQs',
    intro: 'The moving brief, the two languages and the launch.',
    faqs: [
      [
        'How was the moving brief handled?',
        'The visual and information design was agreed first, then built as reusable WordPress sections, so content arriving in batches and a homepage pivot fitted without a rebuild.',
      ],
      [
        'How do the German and English versions work?',
        'Both languages share the same navigation, page hierarchy and call-to-action logic. Switching language changes the words, not the journey.',
      ],
      [
        'What was the result?',
        'A bilingual platform launched for the ISPO campaign, moved to production and stabilised, with 5 out of 5 for quality and value on Fiverr.',
      ],
    ],
  },
  'case-studies/samuel-edmond-stone-author-website': {
    title: 'Samuel Edmond Stone case study FAQs',
    intro: 'Building an author website before the book was published.',
    faqs: [
      [
        'Why build an author website before the book is published?',
        'So readers and partners have a professional place to learn about the author and the book from day one, not only after publication.',
      ],
      [
        'What was included in the author website?',
        'Domain and hosting configuration, WordPress set-up and a landing page with the author biography, book presentation, calls to action, contact and newsletter capability, in a responsive layout.',
      ],
      [
        'Can the website grow with more books?',
        'Yes. The structure takes new pages without a rebuild, and the client came back to add a trilogy page and two new book pages.',
      ],
    ],
  },
  'case-studies/einbruchschutz-baumgaertner-website-redesign': {
    title: 'Einbruchschutz Baumgaertner case study FAQs',
    intro: 'Redesigning safely, keeping the brand and what improved.',
    faqs: [
      [
        'How was the website redesigned without disrupting the live site?',
        'All work moved to a staging copy. Reviews, SEO and the Trustindex set-up were finished there before the move to production.',
      ],
      [
        'What stayed the same?',
        'The established red brand customers know from the vans and flyers, along with the existing business content and manufacturer relationships.',
      ],
      [
        'What improved on the website?',
        'Responsive behaviour on phones, the page and heading hierarchy, on-page SEO and metadata, and Google reviews shown through Trustindex across 11 redesigned pages.',
      ],
    ],
  },
  'case-studies/pipe-patch-pro-product-website': {
    title: 'Pipe Patch Pro case study FAQs',
    intro: 'Why a product website, how customers buy and what was set up.',
    faqs: [
      [
        'Why build a website when the product already sells on Amazon?',
        'To give the brand its own home for product information, customer support and direct orders, working alongside the Amazon storefront rather than replacing it.',
      ],
      [
        'How can customers buy Pipe Patch Pro kits?',
        'Through the Amazon storefront or a WooCommerce checkout on the website. Direct card payments switch on once the client completes banking and WooPayments onboarding.',
      ],
      [
        'What else was set up?',
        'The domain moved from Wix to Hostinger, with a branded support inbox, sections for three kits and build-standard content covering the 150 PSI pressure rating and 304 stainless steel clamps.',
      ],
    ],
  },
};

export const faqText = (answer: string) => answer.replace(/<[^>]+>/g, '');
