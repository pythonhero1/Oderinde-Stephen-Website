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
  'case-studies/midwife-divi-template-system': {
    title: 'Divi midwife template case study FAQs',
    intro: 'What the template includes, how it is reused and how availability is shown.',
    faqs: [
      [
        'What is a reusable Divi website template?',
        'A set of Divi layouts saved in the WordPress Divi Library that share one design, so each new client site starts from the same tested pages instead of a blank canvas. Here it is a German one-page Divi 5 template for midwives.',
      ],
      [
        'What was delivered with the midwife template?',
        'A German one-page Divi 5 template, five JSON layout files, three header and three footer styles, and guides for importing the template and keeping it in light mode.',
      ],
      [
        'Which sections does a midwife website need?',
        'The template follows the questions an expectant parent has: who the midwife is, what she offers, whether she has space and how to reach her. That gives a hero with an availability badge and booking button, services, about, availability and contact.',
      ],
      [
        'How long did the project take to refine?',
        'The template was refined with the client over three rounds of feedback, then fixed on her own WordPress installation so it imports cleanly for every new client.',
      ],
    ],
  },
  'case-studies/glowbeat-women-fitness-studio-homepage': {
    title: 'Glowbeat Elementor homepage FAQs',
    intro: 'How the homepage was built, what it includes and what else was fixed.',
    faqs: [
      [
        'Which builder was the Glowbeat homepage made with?',
        'Elementor, on the studio’s existing WordPress website. The owner supplied the structure and copy, and the page was built, made responsive for phones and refined over five rounds of feedback.',
      ],
      [
        'What should a fitness studio homepage include?',
        'This one follows the questions a woman has before joining: a hero with two booking buttons, common doubts answered, why the studio exists, the four-step method, the plans, real photos of the studio and testimonials, leading to a free assessment or a WhatsApp message.',
      ],
      [
        'What else was delivered besides the homepage?',
        'A separate Glowbeat Holos page, fixes to the menu and contact form, and corrected page titles for Google. The homepage is live at glowbeat.it.',
      ],
    ],
  },
  'case-studies/wix-catering-website': {
    title: 'Plated Wix catering website FAQs',
    intro: 'The pages, the forms and how long the build took.',
    faqs: [
      [
        'Is Wix a good platform for a catering website?',
        'For Plated it was: a five-page Wix site with four forms, built so the owner can edit it, and designed around one clear path from first look to quote request.',
      ],
      [
        'What pages does a catering website need?',
        'Plated has Home, Service, About & Contact, FAQ and Booking & Payment. The service page explains full service and drop-off catering, and the FAQ answers the questions people ask before they call.',
      ],
      [
        'How does the catering quote form work?',
        'One booking form collects the event type, date, guest count and catering style, so every quote request arrives with the details needed to price it.',
      ],
      [
        'How long did the Wix catering website take?',
        'The first message arrived on 8 December 2026 and the site was delivered on 25 December 2026, ready for a January launch.',
      ],
    ],
  },
  'case-studies/wix-author-website-redesign': {
    title: 'Wix author website redesign FAQs',
    intro: 'What changed, how books are sold and how the newsletter grows.',
    faqs: [
      [
        'What should an author website include?',
        'The newest book first, with its story and places to buy it on one screen; every book in the series in reading order, each with its own card and buy buttons; an about page; news and events; contact; and one clear newsletter offer.',
      ],
      [
        'What was wrong with the old author website?',
        'The home page opened with a very tall header and one cover, buy buttons needed scrolling and one was cut off, books were spread over several pages without descriptions, and the free story offer was split across two pages.',
      ],
      [
        'Which platform was the author website redesigned on?',
        'Wix. The redesign kept the colours the author loves and covered design, website copy, the build and the phone layout. It launched on 25 December 2026.',
      ],
    ],
  },
  'case-studies/3d-ecommerce-website-example': {
    title: '3D ecommerce website example FAQs',
    intro: 'What Emberlund is, how the 3D store works and what it was built with.',
    faqs: [
      [
        'Is Emberlund a real store?',
        'No. Emberlund is a concept project: a made-up lighting brand with no client and no sales. The brand and the store were designed and built to show what a 3D ecommerce website can do.',
      ],
      [
        'What was the 3D ecommerce website built with?',
        'Next.js, React, Tailwind CSS and three.js, with the 12 lamps modelled in Blender.',
      ],
      [
        'What does 3D add to an online store?',
        'Shoppers can switch each lamp on, turn it around on the product page, make its light warmer or cooler, and filter the showroom by room. A simple list view with standard filters is one click away for anyone who prefers it.',
      ],
      [
        'Does the checkout work?',
        'The checkout is a demo, but it works all the way through. The store is built for phones, keyboards and screen readers.',
      ],
    ],
  },
  'case-studies/hotel-website-design-example': {
    title: 'Hotel website design example FAQs',
    intro: 'What Wrackney is, how booking works and what it was built with.',
    faqs: [
      [
        'Is Wrackney a real hotel?',
        'No. Wrackney is a concept project: a made-up hotel on a made-up tidal island, with no client and no bookings. The brand and website were designed and built as a hotel website design example.',
      ],
      [
        'What was the hotel website built with?',
        'Next.js, React, TypeScript, Tailwind CSS and WebGL, with 3D models made in Blender, plus motion and sound.',
      ],
      [
        'How does booking work on the hotel website?',
        'Booking works around the tide, so every day shows when the road to the island is dry. It is a demo, but it works all the way through.',
      ],
      [
        'What makes a hotel website memorable?',
        'Here the story is the site: visitors bring the tide up the window themselves, step through four rooms and walk from the car park to the front door before the sea takes the road back. It still works on phones, with keyboards and with screen readers.',
      ],
    ],
  },
  'case-studies/restaurant-website-design-example': {
    title: 'Restaurant website design example FAQs',
    intro: 'What Foldaway is, what visitors can do and what it was built with.',
    faqs: [
      [
        'Is Foldaway a real restaurant?',
        'No. Foldaway is a concept project: a made-up restaurant with no client and no bookings. The brand, illustrations and website were designed and built as a restaurant website design example.',
      ],
      [
        'What was the restaurant website built with?',
        'Next.js, React, TypeScript, Tailwind CSS and three.js. The whole site is one paper pop-up book with six pages.',
      ],
      [
        'What can visitors do on the restaurant website?',
        'Change the season or bring on the evening, choose a starter, main and pudding while the bill adds itself up, explore the kitchen and garden, and read every page as normal content below the book.',
      ],
    ],
  },
  'case-studies/perfume-website-design-example': {
    title: 'Perfume website design example FAQs',
    intro: 'What Dropwise is, how the scent mixer works and what it was built with.',
    faqs: [
      [
        'Is Dropwise a real perfume brand?',
        'No. Dropwise is a concept project: a made-up perfume house with no client, and the perfumes cannot be bought. The brand, the bottles and the website were designed and built as a perfume website design example.',
      ],
      [
        'How does the perfume mixer work?',
        'Visitors pick three notes, and each pours into a glass bottle as a coloured ink: light notes rise, heavy ones sink, and you can stir the bottle and engrave a name on the glass. Twelve notes sit on the shelf, and you can search them by feeling.',
      ],
      [
        'What was the perfume website built with?',
        'Next.js, React, TypeScript, Tailwind CSS and WebGL, with the bottles modelled in Blender.',
      ],
    ],
  },
  'case-studies/dashboard-design-examples': {
    title: 'Dashboard design examples FAQs',
    intro: 'What Wholehouse is, what the dashboards show and what they were built with.',
    faqs: [
      [
        'Is Wholehouse a real app?',
        'It is a working concept app. Every business, person and figure in it is made up, and the numbers are samples; there was no client.',
      ],
      [
        'Which dashboard design examples are included?',
        'Ten businesses in one app, including a hospital, a record label, an online shop, a sales team and a blog. Each has its own colour and tools, and one menu moves between them.',
      ],
      [
        'What makes a business dashboard easy to use?',
        'Here, one frame that feels the same in every business, dates that update every number and chart at once, and actions done where the data is: free a hospital bed, or drag a deal to Won and watch the money move.',
      ],
      [
        'What were the dashboards built with?',
        'Next.js, React, TypeScript and Tailwind CSS, covering product design, interface design, charts, motion and development.',
      ],
    ],
  },
  'case-studies/food-delivery-app-design-example': {
    title: 'Food delivery app design example FAQs',
    intro: 'What Hotfoot is, how ordering works and what it was built with.',
    faqs: [
      [
        'Is Hotfoot a real food delivery app?',
        'No. The Hotfoot brand, town, restaurants, riders, prices and reviews are made up, there was no client, and nothing is charged or delivered. It is a working concept web app.',
      ],
      [
        'How does ordering work in the app?',
        'You spin a table of eight plates to choose a cuisine, see the restaurants nearby, customise a dish, then check out from a paper-ticket basket with a promo code and rider tip, and follow your rider street by street.',
      ],
      [
        'Is it a web app or a phone app?',
        'A web app built with Next.js, React, TypeScript and Tailwind CSS. It opens in any browser and can be added to a phone’s home screen.',
      ],
    ],
  },
  'case-studies/fashion-app-design-example': {
    title: 'Fashion app design example FAQs',
    intro: 'What Otherhalf is, how outfit matching works and what it was built with.',
    faqs: [
      [
        'Is Otherhalf a real fashion app?',
        'No. The Otherhalf brand, shops, clothes, sizes, prices, followers and reviews are made up, there was no client, and nothing is charged or sent. The people are 3D figures, not photographs of real people.',
      ],
      [
        'How does the outfit matching work?',
        'The screen is cut at the waist, so you swipe the top and the bottom separately until they match. You can set age, skin, hair and a different size above and below, and every piece is draped in 3D on real body shapes.',
      ],
      [
        'What was the fashion app built with?',
        'Next.js, React, TypeScript, Tailwind CSS and three.js. It opens in any browser and can be added to a phone’s home screen.',
      ],
    ],
  },
  'case-studies/squarespace-dental-website-example': {
    title: 'Squarespace dental website example FAQs',
    intro: 'What Pearmain is, how it was built and what to take from it.',
    faqs: [
      [
        'Is Pearmain a real business?',
        `No. Pearmain is a concept project for a made-up dental practice, with no client. The Pearmain practice, its prices and its opening hours are made up, and the people in the photos are from stock photos on Pexels.`,
      ],
      [
        'What should a dental website answer?',
        `The three reasons people put off the dentist: the bill, the lecture and the waiting. Pearmain answers all three before anyone picks up the phone, then leads to a booking form.`,
      ],
      [
        'Was Pearmain built in Squarespace?',
        `Yes. The site was named, written, designed and built in Squarespace. The header, form and footer are standard Squarespace parts the owner can change, and the standout moments are custom HTML and CSS.`,
      ],
      [
        'Why is the live link a static copy?',
        `The Squarespace site itself is private, so the live link shows a static copy of the design. The 1:00 walkthrough video shows it working.`,
      ],
    ],
  },
  'case-studies/squarespace-architecture-website-example': {
    title: 'Squarespace architecture website example FAQs',
    intro: 'What Halfstorey is, how it was built and what to take from it.',
    faqs: [
      [
        'Is Halfstorey a real business?',
        `No. Halfstorey is a concept project for a made-up architecture studio, with no client. The Halfstorey studio, its projects and its figures are made up, and the buildings in the photos are real ones by other architects, from stock photos on Pexels.`,
      ],
      [
        'How is an architecture website different from a photo grid?',
        `Halfstorey is laid out as a building: visitors start on the roof and take the lift down to the front door, and the menu is the lift.`,
      ],
      [
        'Was Halfstorey built in Squarespace?',
        `Yes. The site was named, written, designed and built in Squarespace. The header, form and footer are standard Squarespace parts the owner can change, and the standout moments are custom HTML and CSS.`,
      ],
      [
        'Why is the live link a static copy?',
        `The Squarespace site itself is private, so the live link shows a static copy of the design. The 0:56 walkthrough video shows it working.`,
      ],
    ],
  },
  'case-studies/squarespace-law-firm-website-example': {
    title: 'Squarespace law firm website example FAQs',
    intro: 'What Aforesaid is, how it was built and what to take from it.',
    faqs: [
      [
        'Is Aforesaid a real business?',
        `No. Aforesaid is a concept project for a made-up law firm, with no client. The Aforesaid law firm, its clauses, prices and lawyers are made up, and the people in the photos are models from stock photos on Pexels. Nothing on the site is legal advice.`,
      ],
      [
        'How should a law firm website be written?',
        `In plain words. People visit a lawyer’s website on a bad day, so Aforesaid covers the legal wording in red tape until only the plain answer is left.`,
      ],
      [
        'Was Aforesaid built in Squarespace?',
        `Yes. The site was named, written, designed and built in Squarespace. The header, form and footer are standard Squarespace parts the owner can change, and the standout moments are custom HTML and CSS.`,
      ],
      [
        'Why is the live link a static copy?',
        `The Squarespace site itself is private, so the live link shows a static copy of the design. The 0:58 walkthrough video shows it working.`,
      ],
    ],
  },
  'case-studies/squarespace-pilates-website-example': {
    title: 'Squarespace Pilates website example FAQs',
    intro: 'What Elbow Room is, how it was built and what to take from it.',
    faqs: [
      [
        'Is Elbow Room a real business?',
        `No. Elbow Room is a concept project for a made-up Pilates studio, with no client. The Elbow Room studio, its classes, prices and address are made up, and the people in the photos are models from stock photos on Pexels. Nothing on the site is medical advice.`,
      ],
      [
        'Who is a beginner-friendly Pilates website for?',
        `Elbow Room is for people who are not already good at Pilates, so instead of showing experts, the page does the first stretch: the headline breathes in and out.`,
      ],
      [
        'Was Elbow Room built in Squarespace?',
        `Yes. The site was named, written, designed and built in Squarespace. The header, form and footer are standard Squarespace parts the owner can change, and the standout moments are custom HTML and CSS.`,
      ],
      [
        'Why is the live link a static copy?',
        `The Squarespace site itself is private, so the live link shows a static copy of the design. The 0:56 walkthrough video shows it working.`,
      ],
    ],
  },
  'case-studies/squarespace-wedding-photography-website-example': {
    title: 'Squarespace wedding photography website example FAQs',
    intro: 'What Meanwhile is, how it was built and what to take from it.',
    faqs: [
      [
        'Is Meanwhile a real business?',
        `No. Meanwhile is a concept project for a made-up pair of wedding photographers, with no client. The Meanwhile photographers, their prices and the photo captions are made up, and the people in the photos are models from stock photos on Pexels.`,
      ],
      [
        'What makes a wedding photography website stand out?',
        `A clear idea. Couples never see most of their own wedding, so Meanwhile shows what they missed: press the shutter, and the same minute plays twice: the couple on one side, everyone else on the other.`,
      ],
      [
        'Was Meanwhile built in Squarespace?',
        `Yes. The site was named, written, designed and built in Squarespace. The header, form and footer are standard Squarespace parts the owner can change, and the standout moments are custom HTML and CSS.`,
      ],
      [
        'Why is the live link a static copy?',
        `The Squarespace site itself is private, so the live link shows a static copy of the design. The 0:51 walkthrough video shows it working.`,
      ],
    ],
  },
  'case-studies/squarespace-building-company-website-example': {
    title: 'Squarespace building company website example FAQs',
    intro: 'What Thud is, how it was built and what to take from it.',
    faqs: [
      [
        'Is Thud a real business?',
        `No. Thud is a concept project for a made-up building company, with no client. Thud, its prices and its timings are made up, and the people in the photos are models from stock photos on Pexels.`,
      ],
      [
        'What should a building company website show?',
        `More than the finished kitchen. Thud lets visitors knock a brick wall down, scroll through nine weeks of work one over the next, and check a dust forecast that shows how messy each stage gets and what it costs.`,
      ],
      [
        'Was Thud built in Squarespace?',
        `Yes. The site was named, written, designed and built in Squarespace. The header, form and footer are standard Squarespace parts the owner can change, and the standout moments are custom HTML and CSS.`,
      ],
      [
        'Why is the live link a static copy?',
        `The Squarespace site itself is private, so the live link shows a static copy of the design. The 0:50 walkthrough video shows it working.`,
      ],
    ],
  },
};

export const faqText = (answer: string) => answer.replace(/<[^>]+>/g, '');
