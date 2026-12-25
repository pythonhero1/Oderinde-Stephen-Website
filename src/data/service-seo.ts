// Search and answer-engine layer for every solution page. `answer` is the direct, quotable reply
// to "what is this service?" (shown first on the page and used in structured data); `get` lists
// deliverables; `forWho` names the audiences; `meta` is the unique search description.
// Facts only: no rankings, revenue or speed figures are promised.
import { servicePages } from './service-pages';
import { formatPrice, priceFor } from './pricing';
import { platformGuideOn } from './platforms';

export type ServiceSeo = {
  /** The search phrase the page is built around, in sentence case. */
  keyword: string;
  /** The service as a noun phrase that reads inside a sentence ("a website redesign"). */
  noun: string;
  answer: string;
  get: string[];
  forWho: [audience: string, text: string][];
  meta: string;
};

const owners = 'Business owners';
const creators = 'Individuals & creators';
const agencies = 'Agencies (white-label)';

export const serviceSeo: Record<string, ServiceSeo> = {
  'business-website-development': {
    keyword: 'small business website development',
    noun: 'a business website',
    answer:
      'Business website development is the planning, design and build of a website that explains what a business offers, earns trust and turns visitors into enquiries. It covers page structure, copy guidance, responsive design, search-ready foundations, contact paths and a content system the owner can update without a developer.',
    get: [
      'A page plan built around your services and customers',
      'Custom responsive design for phone, tablet and desktop',
      'Search-ready headings, metadata and structured data',
      'Contact forms, booking links and clear calls to action',
      'An editable CMS with a recorded walkthrough',
      'Launch checks for speed, forms, links and tracking',
    ],
    forWho: [
      [owners, 'A new website, or a rebuild of one that no longer brings enquiries.'],
      [creators, 'A professional home for your services, portfolio or personal brand.'],
      [agencies, 'Client websites built from your brief or design, under your brand.'],
    ],
    meta: 'Hire a website developer for your small business: clear service pages, enquiry forms, search-ready structure and a CMS you can edit. Fixed price in writing, from £450.',
  },
  'platforms/wordpress': {
    keyword: 'WordPress website design and development',
    noun: 'a WordPress website',
    answer:
      'WordPress website development means planning, designing and building a site on WordPress, the open-source content management system. It suits businesses that want full ownership, room to grow and easy editing. A good build uses a clean theme or block setup, few well-chosen plugins, secure hosting and search-ready structure from day one.',
    get: [
      'A custom WordPress design, not an off-the-shelf demo',
      'Block or page-builder setup you can edit safely',
      'A short, maintained plugin list chosen for the job',
      'Search-ready structure, metadata and schema',
      'Forms, booking or WooCommerce where needed',
      'Hosting, backups and handover guidance',
    ],
    forWho: [
      [owners, 'A flexible website you own and can grow with content and features.'],
      [creators, 'Blogs, portfolios and course or membership sites on WordPress.'],
      [agencies, 'WordPress builds from Figma or XD, delivered under your brand.'],
    ],
    meta: 'WordPress website design, development and redesign: custom themes, clean plugin setups, WooCommerce and search-ready structure, built for owners and agencies. From £450.',
  },
  'platforms/shopify': {
    keyword: 'Shopify store design and development',
    noun: 'a Shopify store',
    answer:
      'Shopify development is setting up, designing and customising an online store on Shopify, the hosted e-commerce platform. It covers theme design, product and collection structure, payments, shipping, apps and checkout settings. It suits sellers who want a reliable store with managed hosting and security, without maintaining servers themselves.',
    get: [
      'Store setup or theme redesign around how customers shop',
      'Product, collection and navigation structure',
      'Payments, shipping, taxes and checkout settings',
      'Carefully chosen apps instead of app overload',
      'Mobile-first product pages and trust signals',
      'Launch checks and training for daily store tasks',
    ],
    forWho: [
      [owners, 'A new store, or a cleaner theme for one that is hard to shop.'],
      [creators, 'Merch, digital products and small-batch brands.'],
      [agencies, 'Shopify theme builds and customisation for your clients.'],
    ],
    meta: 'Shopify store design and development: setup, theme customisation, product structure, apps and checkout, built so customers find and buy easily. From £250.',
  },
  'platforms/wix': {
    keyword: 'Wix and Wix Studio website development',
    noun: 'a Wix website',
    answer:
      'Wix website development is designing and building a site on Wix or Wix Studio, the managed website builders. Wix suits businesses that want visual editing, hosting included and low upkeep. A professional build adds a planned page structure, consistent design system, responsive breakpoints, SEO settings and the Wix apps the business actually needs.',
    get: [
      'A planned sitemap and custom design in Wix or Wix Studio',
      'Responsive layouts checked at every breakpoint',
      'Wix SEO settings, metadata and clean URLs',
      'Bookings, stores or forms with Wix apps',
      'A design system so new pages stay consistent',
      'Training so you can edit with confidence',
    ],
    forWho: [
      [owners, 'A polished site you can edit visually without technical help.'],
      [creators, 'Portfolios, coaching and service sites with built-in booking.'],
      [agencies, 'Wix Studio builds for clients who want to self-manage.'],
    ],
    meta: 'Wix and Wix Studio website design and development: custom layouts, responsive breakpoints, SEO settings and Wix apps, with training to edit it yourself. From £400.',
  },
  'wix-to-wordpress-migration': {
    keyword: 'Wix to WordPress migration',
    noun: 'a Wix to WordPress migration',
    answer:
      'A Wix to WordPress migration moves a website from Wix onto WordPress. Wix pages cannot be exported directly, so the site is rebuilt in WordPress while content, images, metadata and URLs are carried over. Old addresses are redirected to their new pages, and the domain is switched only after the new site has been tested.',
    get: [
      'An inventory of every page, image and important URL',
      'A rebuilt design in WordPress, improved where needed',
      'Content, metadata and media moved across',
      '301 redirects from old Wix addresses',
      'Domain and email DNS switched safely',
      'Post-launch checks of key pages and forms',
    ],
    forWho: [
      [owners, 'Outgrown Wix and want more control, features or ownership.'],
      [creators, 'Moving a blog or portfolio without losing what ranks.'],
      [agencies, 'Platform moves for clients, delivered under your brand.'],
    ],
    meta: 'Wix to WordPress migration: rebuild your site in WordPress with content, metadata and URLs carried over, 301 redirects planned and a safe domain switch. From £400.',
  },
  'woocommerce-shopify-migration': {
    keyword: 'WooCommerce and Shopify store migration',
    noun: 'a store migration',
    answer:
      'A WooCommerce to Shopify migration, or the reverse, moves an online store between platforms. Products, variants, customers and order history are mapped and imported, the storefront is rebuilt in the new theme system, integrations are reconnected and old URLs are redirected, so search value and customer accounts carry over as fully as the platforms allow.',
    get: [
      'A data map for products, variants, customers and orders',
      'Storefront rebuilt on the destination platform',
      'Apps, payments and integrations reconnected',
      '301 redirects for products, collections and pages',
      'Test orders and checks before the switch',
      'A planned cutover with minimal downtime',
    ],
    forWho: [
      [owners, 'Changing platform for lower upkeep, more control or better tools.'],
      [creators, 'Moving a growing shop without losing products or customers.'],
      [agencies, 'Store migrations handled quietly for your clients.'],
    ],
    meta: 'WooCommerce migration to or from Shopify and other platforms: products, customers and orders mapped, storefront rebuilt, redirects planned and a tested cutover. From £450.',
  },
  'website-redesign': {
    keyword: 'small business website redesign services',
    noun: 'a website redesign',
    answer:
      'A website redesign rebuilds an existing site with a clearer message, modern design and better structure, while keeping what already works. A careful redesign starts with an audit of content, search traffic and enquiries, keeps valuable pages and URLs, redirects anything that moves and tests the new site on a private link before launch.',
    get: [
      'An audit of content, pages, forms and search value',
      'A new page structure and clearer messaging',
      'Modern, responsive design across all devices',
      'Valuable URLs kept, with 301 redirects for changes',
      'Testing on a private preview before going live',
      'A calm, controlled launch and follow-up checks',
    ],
    forWho: [
      [owners, 'Your site looks older than your business or brings few enquiries.'],
      [creators, 'A fresher look for a portfolio, blog or personal brand.'],
      [agencies, 'Client redesigns from your design, under your brand.'],
    ],
    meta: 'Freelance website redesign specialist for small businesses: content and SEO audit, modern responsive design, 301 redirects and a tested launch. Fixed price from £400.',
  },
  'ecommerce-development': {
    keyword: 'e-commerce website development services',
    noun: 'an online store',
    answer:
      'E-commerce website development is building an online store that customers can browse, trust and buy from. It covers choosing the right platform, such as Shopify or WooCommerce, product and category structure, product pages, payments, shipping and taxes, and a mobile checkout journey, plus the order emails and tools you need to run the shop.',
    get: [
      'Platform advice: Shopify, WooCommerce or another fit',
      'Product, category and filter structure',
      'Product pages built to answer buying questions',
      'Payments, shipping, taxes and order emails',
      'A short, mobile-friendly checkout journey',
      'Training on orders, stock and discounts',
    ],
    forWho: [
      [owners, 'Start selling online, or fix a store that loses buyers.'],
      [creators, 'Sell merch, prints, courses or digital downloads.'],
      [agencies, 'Store builds for your clients, under your brand.'],
    ],
    meta: 'Freelance e-commerce developer for small businesses: Shopify and WooCommerce stores with clear product pages, payments, shipping and a mobile checkout. Fixed price from £250.',
  },
  'landing-page-design': {
    keyword: 'landing page design services',
    noun: 'a landing page',
    answer:
      'Landing page design is creating one focused page for one goal, such as an ad campaign, launch, offer or event. A good landing page states the offer clearly above the fold, answers objections, shows proof, removes distractions and repeats one call to action, with tracking set up so you can see which traffic converts.',
    get: [
      'One page planned around one offer and one action',
      'Persuasive structure: offer, proof, objections, action',
      'Fast, mobile-first design',
      'Form, booking or checkout connected',
      'Analytics and conversion tracking set up',
      'Variants ready for testing if needed',
    ],
    forWho: [
      [owners, 'Campaign, launch or offer pages that need to convert.'],
      [creators, 'Book launches, courses, events and waitlists.'],
      [agencies, 'Campaign pages built quickly for your clients.'],
    ],
    meta: 'Freelance landing page designer for campaigns, launches and offers: one clear message, proof, a single call to action and tracking set up. Fixed price from £250.',
  },
  'website-maintenance': {
    keyword: 'website maintenance services',
    noun: 'website maintenance',
    answer:
      'Website maintenance is the regular care that keeps a live site secure, working and up to date after launch. It typically includes software and plugin updates, backups, uptime and security checks, fixing broken forms or layouts, small content changes and speed tune-ups, handled on a monthly plan or as one-off fixes.',
    get: [
      'Core, theme and plugin updates, tested',
      'Scheduled backups you can restore',
      'Security and uptime checks',
      'Fixes for broken forms, layouts and links',
      'Small content and design changes',
      'A short monthly summary of what was done',
    ],
    forWho: [
      [owners, 'Keep the site safe and current without doing it yourself.'],
      [creators, 'Regular help with updates and small changes.'],
      [agencies, 'Care plans for client sites, delivered under your brand.'],
    ],
    meta: 'Website maintenance packages for small businesses: updates, backups, security checks, repairs and content changes from a freelance specialist. From £60 a month.',
  },
  'website-performance': {
    keyword: 'Website speed optimisation',
    noun: 'website speed optimisation',
    answer:
      'Website speed optimisation finds what slows a site down and fixes it in order of impact. It usually covers image sizes and formats, unused scripts and plugins, fonts, caching, hosting and layout shifts, measured with Core Web Vitals before and after, so pages load quickly and stay stable for real visitors on phones.',
    get: [
      'A speed audit with Core Web Vitals measured',
      'Images resized and served in modern formats',
      'Unused scripts, apps and plugins removed',
      'Caching, fonts and loading order improved',
      'Layout shifts fixed on key templates',
      'Before-and-after results on your main pages',
    ],
    forWho: [
      [owners, 'A slow site that frustrates visitors on phones.'],
      [creators, 'Heavy portfolios or blogs that load slowly.'],
      [agencies, 'Speed fixes for client sites, under your brand.'],
    ],
    meta: 'Website speed optimisation: Core Web Vitals audit, image and script fixes, caching and loading improvements, measured before and after. From £150.',
  },
  'website-migration': {
    keyword: 'Website migration',
    noun: 'a website migration',
    answer:
      'A website migration moves a site to a new host, domain, platform or structure without losing content, rankings or email. A safe migration starts with a full inventory and backup, maps every important URL, sets up 301 redirects, tests a copy before switching DNS and checks search console, forms and email after launch.',
    get: [
      'A full backup and inventory before anything moves',
      'A URL map and 301 redirect plan',
      'Content, media and settings transferred',
      'DNS, SSL and email records switched safely',
      'Testing on the new setup before go-live',
      'Post-launch checks of search, forms and email',
    ],
    forWho: [
      [owners, 'Changing host, domain or platform without losing traffic.'],
      [creators, 'Moving a blog or portfolio to a better setup.'],
      [agencies, 'Client migrations handled end to end.'],
    ],
    meta: 'Website migration to a new host, domain or platform: full backup, URL map, 301 redirects, safe DNS switch and post-launch checks of search, forms and email. From £250.',
  },
  'lead-generation-systems': {
    keyword: 'Lead generation website systems',
    noun: 'a lead generation system',
    answer:
      'A lead generation system is the set of pages, forms and follow-up that turns website visitors into qualified enquiries. It includes offer-led landing pages, short forms that ask the right questions, instant confirmations, routing to your inbox or CRM and simple tracking, so every lead is captured, answered quickly and measured.',
    get: [
      'Offer-led pages for your key services',
      'Short forms that qualify without friction',
      'Instant confirmation emails and notifications',
      'Leads routed to your inbox or CRM',
      'Follow-up sequences where useful',
      'Tracking to see which pages bring leads',
    ],
    forWho: [
      [owners, 'More, better-qualified enquiries from your existing traffic.'],
      [creators, 'Grow a list or fill a coaching or service calendar.'],
      [agencies, 'Lead systems built for your clients.'],
    ],
    meta: 'Lead generation website systems: offer-led pages, qualifying forms, instant follow-up and CRM routing, with tracking that shows which pages bring enquiries. From £700.',
  },
  'booking-systems': {
    keyword: 'Online booking system setup',
    noun: 'an online booking system',
    answer:
      'An online booking system lets customers see availability and book appointments, classes or rooms on your website without back-and-forth messages. Setup covers choosing the right tool, services and staff rules, availability and buffers, deposits or payments, confirmations and reminders, and calendar sync so bookings appear where you already work.',
    get: [
      'Tool choice to fit your rules and budget',
      'Services, staff, availability and buffers configured',
      'Deposits or full payments at booking',
      'Confirmation and reminder emails or texts',
      'Calendar sync with Google or Outlook',
      'Booking embedded cleanly in your website',
    ],
    forWho: [
      [owners, 'Clinics, studios, salons and consultants taking appointments.'],
      [creators, 'Coaching calls, workshops and classes.'],
      [agencies, 'Booking setups for client websites.'],
    ],
    meta: 'Online booking system setup for appointments, classes and consultations: availability rules, deposits, reminders and calendar sync, embedded in your website. From £700.',
  },
  'membership-platforms': {
    keyword: 'Membership website development',
    noun: 'a membership website',
    answer:
      'A membership website gives paying or registered members access to private content, community or resources. Development covers choosing the platform, membership levels, recurring payments, member accounts, content protection, onboarding emails and an admin view, so members can join, pay and log in easily while you manage it without technical help.',
    get: [
      'Platform and plugin choice for your model',
      'Membership levels and access rules',
      'Recurring payments and trials',
      'Member accounts, login and profile pages',
      'Welcome and renewal emails',
      'An admin setup you can manage day to day',
    ],
    forWho: [
      [owners, 'Paid resources, communities or client-only areas.'],
      [creators, 'Turn your content or expertise into recurring income.'],
      [agencies, 'Membership builds for client brands.'],
    ],
    meta: 'Membership website development: membership levels, recurring payments, member accounts, protected content and onboarding emails, easy to run day to day.',
  },
  'learning-platforms': {
    keyword: 'Online course and learning platforms',
    noun: 'an online course platform',
    answer:
      'An online learning platform delivers courses with lessons, progress tracking and student accounts. Building one means choosing between a WordPress LMS or a hosted course platform, structuring modules and lessons, setting up payments or enrolment, quizzes and certificates where needed, and a clear student dashboard that keeps learners moving through the course.',
    get: [
      'LMS or course-platform advice for your teaching style',
      'Course, module and lesson structure',
      'Enrolment, payments and coupons',
      'Progress tracking, quizzes and certificates',
      'A clean student dashboard',
      'Admin training for adding new courses',
    ],
    forWho: [
      [owners, 'Staff or customer training and paid courses.'],
      [creators, 'Coaches and experts launching online courses.'],
      [agencies, 'Course platforms for client brands.'],
    ],
    meta: 'Online course and learning platform development: LMS setup, lessons and modules, enrolment and payments, progress tracking and a clean student dashboard.',
  },
  'client-portals': {
    keyword: 'Client portal development',
    noun: 'a client portal',
    answer:
      'A client portal is a private, logged-in area where your clients find files, project updates, invoices, tasks and support in one place. Development covers secure accounts and permissions, the information each client sees, document sharing, notifications and connections to the tools you already use, replacing scattered emails with one clear home.',
    get: [
      'Secure client accounts and permissions',
      'A dashboard for updates, files and tasks',
      'Document sharing and uploads',
      'Invoice or payment links where needed',
      'Email notifications for new updates',
      'Connections to your existing tools',
    ],
    forWho: [
      [owners, 'Service businesses that share files and updates with clients.'],
      [creators, 'Coaches and consultants with ongoing clients.'],
      [agencies, 'A branded portal for your agency’s own clients.'],
    ],
    meta: 'Client portal development: secure logins, a dashboard for updates, files, tasks and invoices, and notifications, replacing scattered emails with one private place.',
  },
  'crm-email-integrations': {
    keyword: 'CRM and email marketing integrations',
    noun: 'a CRM and email integration',
    answer:
      'A CRM and email integration connects your website forms, store or bookings to your customer database and email marketing tool. New enquiries and customers are added automatically with the right tags and fields, and useful follow-up emails go out on time, so no lead is lost in an inbox and your records stay accurate.',
    get: [
      'Forms, store or bookings connected to your CRM',
      'Clean fields, tags and lead sources',
      'Email list sign-ups with consent recorded',
      'Welcome and follow-up sequences',
      'Duplicate and error handling',
      'A short guide to the data flow',
    ],
    forWho: [
      [owners, 'Every enquiry recorded and followed up automatically.'],
      [creators, 'Grow and segment your email list properly.'],
      [agencies, 'Integrations set up for your clients.'],
    ],
    meta: 'CRM and email marketing integrations: website forms, stores and bookings connected to your CRM and email tool, with clean data and timely follow-up. From £700.',
  },
  'workflow-automation': {
    keyword: 'Business workflow automation',
    noun: 'workflow automation',
    answer:
      'Workflow automation connects the tools a business already uses so repeated tasks run on their own. Using platforms such as n8n, Zapier or Make, a trigger like a new form, order or booking can create records, send emails, update spreadsheets and notify the team, with error alerts so you stay in control.',
    get: [
      'A map of the process and the tools involved',
      'Automations built in n8n, Zapier or Make',
      'Triggers for forms, orders, bookings and more',
      'Records, emails, files and notifications created',
      'Error alerts and simple logs',
      'Training so you can adjust it later',
    ],
    forWho: [
      [owners, 'Remove copy-paste admin between your tools.'],
      [creators, 'Automate delivery, onboarding and follow-up.'],
      [agencies, 'Automations for your clients or your own workflow.'],
    ],
    meta: 'Business workflow automation with n8n, Zapier or Make: connect forms, orders, bookings, CRM and email so repeated tasks run on their own, with error alerts. From £700.',
  },
  'analytics-dashboards': {
    keyword: 'Website analytics dashboards',
    noun: 'an analytics dashboard',
    answer:
      'A website analytics dashboard shows the few numbers that help you decide what to do next, such as enquiries, sales, traffic sources and top pages. Setup covers correct tracking with privacy-friendly consent, defining conversions, connecting data sources and building a clear dashboard, for example in Looker Studio, that you can read in minutes.',
    get: [
      'Tracking checked and fixed, with consent in place',
      'Conversions defined: enquiries, sales, sign-ups',
      'Data sources connected in one view',
      'A clear dashboard, for example in Looker Studio',
      'Plain-language notes on each number',
      'A walkthrough of how to use it',
    ],
    forWho: [
      [owners, 'Know which pages and channels bring real results.'],
      [creators, 'See what content and offers perform.'],
      [agencies, 'Client reporting dashboards.'],
    ],
    meta: 'Website analytics dashboards: tracking and consent set up correctly, conversions defined and a clear Looker Studio dashboard of the numbers that matter. From £700.',
  },
  'platforms/wordpress/woocommerce': {
    keyword: 'custom WooCommerce development',
    noun: 'a WooCommerce store',
    answer:
      'WooCommerce development is building an online store on WordPress with the WooCommerce plugin. It suits sellers who want full ownership, flexible products and strong content alongside the shop. A good build covers product types and attributes, payments, shipping and tax rules, a fast theme, essential extensions and secure, regularly updated hosting.',
    get: [
      'Store setup on WordPress with WooCommerce',
      'Simple, variable, digital or subscription products',
      'Payments, shipping and tax rules',
      'A fast theme and only essential extensions',
      'Product content and category structure',
      'Training on orders, stock and updates',
    ],
    forWho: [
      [owners, 'A flexible store you own, alongside a content-rich site.'],
      [creators, 'Sell digital or physical products from your own site.'],
      [agencies, 'WooCommerce builds for client brands.'],
    ],
    meta: 'Hire a WooCommerce developer for new stores, custom features and fixes to existing shops: products, checkout, payments and speed. Fixed prices from £300.',
  },
  'platforms/squarespace': {
    keyword: 'Squarespace website design and development',
    noun: 'a Squarespace website',
    answer:
      'Squarespace website development is designing and setting up a site on Squarespace, the managed website builder known for clean templates. It suits brands that want an elegant site with hosting included and little upkeep. A professional build adds a planned page structure, custom styling, SEO settings, forms or a simple store, and editing training.',
    get: [
      'A planned sitemap and custom Squarespace styling',
      'Responsive layouts checked on every device',
      'SEO titles, descriptions and clean URLs',
      'Forms, scheduling or a simple store',
      'Custom code only where it adds real value',
      'Training to edit and add pages yourself',
    ],
    forWho: [
      [owners, 'An elegant site you can manage with little upkeep.'],
      [creators, 'Portfolios, photographers and personal brands.'],
      [agencies, 'Squarespace builds for clients who self-manage.'],
    ],
    meta: 'Squarespace website design and development: custom styling, planned pages, SEO settings, forms or a simple store, and training to manage it yourself. From £400.',
  },
  'platforms/framer': {
    keyword: 'Framer website design and development',
    noun: 'a Framer website',
    answer:
      'Framer website development is designing and building a site in Framer, a visual website tool known for smooth animation and fast publishing. It suits startups, product launches and brands that want a modern, motion-led marketing site. A professional build adds responsive breakpoints, a reusable component system, CMS collections and SEO settings.',
    get: [
      'A custom, motion-led design built in Framer',
      'Reusable components and styles',
      'Responsive breakpoints for every screen',
      'CMS collections for blogs or case studies',
      'SEO settings, metadata and clean URLs',
      'Handover so your team can publish updates',
    ],
    forWho: [
      [owners, 'A modern marketing site for a product or launch.'],
      [creators, 'Striking portfolios with smooth motion.'],
      [agencies, 'Framer builds from your Figma designs.'],
    ],
    meta: 'Framer website design and development: motion-led marketing sites with reusable components, responsive breakpoints, CMS collections and SEO settings. From £500.',
  },
  'platforms/webflow': {
    keyword: 'Webflow website design and development',
    noun: 'a Webflow website',
    answer:
      'Webflow website development is designing and building a site in Webflow, a hosted visual platform that produces clean HTML and CSS. It suits businesses that want a fully custom design, a visual CMS for blogs and case studies, and hosting handled for them. A professional build adds a reusable class system, components, CMS collections, interactions and SEO settings.',
    get: [
      'A custom design built in Webflow',
      'A clean class system and reusable components',
      'Responsive layouts for every screen',
      'CMS collections for blogs, case studies or services',
      'SEO settings, redirects and a sitemap',
      'Handover so your team can edit safely',
    ],
    forWho: [
      [owners, 'A custom business site your team can update.'],
      [creators, 'A distinctive portfolio with a visual CMS.'],
      [agencies, 'Webflow builds from your Figma designs.'],
    ],
    meta: 'Webflow website design and development: custom, responsive business sites with a clean class system, CMS collections, interactions and SEO settings. From £500.',
  },
  'platforms/figma': {
    keyword: 'Figma website design',
    noun: 'a Figma website design',
    answer:
      'Figma website design is planning and designing every page of a website in Figma before it is built. It produces approved layouts for desktop, tablet and phone, a design system of colours, type and components, and a clickable prototype, so decisions are made early and any developer or platform can build it accurately.',
    get: [
      'Page layouts for desktop, tablet and phone',
      'A design system: colours, type and components',
      'A clickable prototype for review',
      'Copy placement and content guidance',
      'Developer-ready files and notes',
      'Revisions until the design is approved',
    ],
    forWho: [
      [owners, 'See and approve your website before paying for the build.'],
      [creators, 'A distinctive design for your brand or launch.'],
      [agencies, 'Figma designs ready for your developers.'],
    ],
    meta: 'Figma website design: layouts for every screen, a design system and a clickable prototype, approved before build and ready for any developer or platform. From £300.',
  },
  'seo-ready-websites': {
    keyword: 'SEO-ready website structure',
    noun: 'an SEO-ready website structure',
    answer:
      'An SEO-ready website structure is a site built so search engines can read and understand every page: one clear topic per page, a logical heading order, short descriptive URLs, internal links between related pages, unique titles and descriptions, an XML sitemap and correct canonical tags. It is the foundation that content and SEO work build on.',
    get: [
      'A page plan mapped to the searches your customers make',
      'One H1 and a clear heading order on every page',
      'Short, descriptive URLs with redirects for changed ones',
      'Internal links between related services, case studies and articles',
      'Unique titles and meta descriptions',
      'Sitemap, robots, canonical and image alt text checks',
    ],
    forWho: [
      [owners, 'A new or growing site that should be easy to find.'],
      [creators, 'Portfolios and blogs that deserve more visitors.'],
      [agencies, 'Clean, search-ready builds delivered under your brand.'],
    ],
    meta: 'SEO-ready website structure: page and keyword plan, headings, clean URLs, internal links, titles and technical basics built into your site. No ranking promises, just solid foundations.',
  },
  'answer-ready-content': {
    keyword: 'Answer-ready content',
    noun: 'answer-ready content',
    answer:
      'Answer-ready content is website content written so a real customer question gets a short, direct answer first and the detail after it. It uses question research, answer-first sections, specific FAQs, plain definitions and matching structured data, which makes pages easier for visitors, search results and AI assistants to understand and quote.',
    get: [
      'Research into the questions your customers really ask',
      'Answer-first sections on your key service pages',
      'Specific FAQs with honest answers on cost, time and fit',
      'Plain-language definitions and comparisons',
      'FAQ and service structured data that matches the page',
      'Author, review and update dates shown on each page',
    ],
    forWho: [
      [owners, 'Service pages that answer customer questions directly.'],
      [creators, 'Guides and articles that are easy to quote.'],
      [agencies, 'Answer-first content structure for client sites.'],
    ],
    meta: 'Answer-ready content for search and AI assistants: question research, answer-first service pages, useful FAQs and matching structured data. Clear writing, no guarantees about AI results.',
  },
  'structured-data': {
    keyword: 'Structured data and schema markup',
    noun: 'structured data',
    answer:
      'Structured data, also called schema markup, is code in a standard format, usually JSON-LD, that describes a page to search engines: the business behind it, its services and prices, FAQs, articles, products and breadcrumbs. Accurate markup that matches the visible page helps search engines understand the content and can make it eligible for richer search results.',
    get: [
      'An audit of current markup, errors and duplicates',
      'Organization or LocalBusiness and WebSite schema',
      'Service and offer markup for your services',
      'FAQ, article and breadcrumb markup where the content exists',
      'Product markup for online stores',
      'Validation with Google’s tools and Search Console checks',
    ],
    forWho: [
      [owners, 'Your business, services and FAQs described accurately.'],
      [creators, 'Article and author markup for blogs and guides.'],
      [agencies, 'Clean JSON-LD for client sites, under your brand.'],
    ],
    meta: 'Structured data and schema markup: JSON-LD for your business, services, FAQs, articles and products, tested and matched to your pages. Rich results are never guaranteed.',
  },
};

/**
 * The FAQ list for a solution page: the page's own questions plus answer-first cost, timing and
 * remote-working questions when the page does not already cover them. Used by the page and by
 * the FAQPage structured data, so both always match.
 */
/** Lower-cases a leading word unless it is a brand name such as WooCommerce or Shopify. */
const lowerFirst = (text: string) =>
  /^[A-Z][a-z]+[A-Z]/.test(text) ||
  /^(Shopify|WordPress|Wix|Squarespace|Framer|Figma|Webflow|Google|Looker)\b/.test(text)
    ? text
    : text.charAt(0).toLowerCase() + text.slice(1);

export function faqsFor(path: string): [string, string][] {
  const data = servicePages[path];
  const seo = serviceSeo[path];
  if (!data) return [];
  const own = data.faqs.map((faq): [string, string] => [faq.question, faq.answer]);
  const asks = (word: RegExp) => own.some(([question]) => word.test(question));
  const price = priceFor(path);
  const noun = seo?.noun ?? data.serviceType.toLowerCase();
  const extra: [string, string][] = [];
  if (price && !asks(/cost|price|how much/i))
    extra.push([
      `How much does ${noun} cost?`,
      `${data.serviceType} starts from ${formatPrice(price)}, which covers ${lowerFirst(price.includes)}. The final price depends on scope, content and features, and is fixed in a written quote before any work begins.`,
    ]);
  if (!asks(/how long|timeline|take/i))
    extra.push([
      `How long does ${noun} take?`,
      'It depends on the size of the project, how ready the content is and how quickly feedback comes back. You get a schedule with milestones in your written proposal, before any work starts.',
    ]);
  extra.push([
    'Do you work with clients in other countries?',
    'Yes. Every project runs online, with video calls arranged around your time zone, written updates and a private preview link, so clients can be anywhere in the world.',
  ]);
  // A platform guide shown on this page (e.g. WordPress, WooCommerce) brings its questions too.
  const guide = platformGuideOn(`/${path}/`)?.faqs ?? [];
  const known = new Set(own.map(([question]) => question));
  const fromGuide = guide.filter(([question]) => !known.has(question));
  return [...extra.slice(0, 2), ...own, ...fromGuide, ...extra.slice(2)];
}
