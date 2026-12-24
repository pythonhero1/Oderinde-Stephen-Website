import type { WixServiceSlug } from './wix-services';

type Detail = readonly [heading: string, description: string];

type WixProjectPlan = {
  deliverables: readonly Detail[];
  example: Detail;
  check: string;
  costs: string;
  source: readonly [label: string, url: string];
};

const wixDevelopmentPaths = [
  'Wix documentation on editors and development paths',
  'https://dev.wix.com/docs/overview/platform-overview/development-paths',
] as const;

export const wixProjectPlans: Record<WixServiceSlug, WixProjectPlan> = {
  'classic-editor': {
    deliverables: [
      [
        'Agreed page list',
        'A page plan names the sections, actions and reusable elements included in the build. For an existing site, it distinguishes the pages being improved from the ones staying in place.',
      ],
      [
        'Desktop and mobile layouts',
        'The build is checked in the Classic Editor and its mobile view. Longer copy, menu expansion and primary buttons get separate checks on narrow screens.',
      ],
      [
        'Enquiry routes and editing notes',
        'The final walkthrough shows how to update a service page, where form messages go, and what to check before publishing changes.',
      ],
    ],
    example: [
      'Refreshing an owner-managed service site',
      'A cleaning company already has a Wix site and gets most enquiries by phone. Keep its familiar editor and useful page URLs, give each service a clear overview, and make calling or requesting a quote easy on the mobile layout. Test both actions before publishing.',
    ],
    check:
      'Confirm which editor the site uses, which apps are connected, and who has permission to edit and publish. Consider Wix Studio if the required tablet layout or responsive behavior needs controls the Classic Editor cannot provide.',
    costs:
      'The quote depends on how many pages need changes, whether content is ready and whether existing forms or apps need reconfiguration. A focused refresh can be scoped separately from a new build.',
    source: wixDevelopmentPaths,
  },
  'wix-studio': {
    deliverables: [
      [
        'Responsive page patterns',
        'Define how navigation, sections and content stack or resize at relevant screen widths. Approve one representative page before applying those decisions to the rest of the site.',
      ],
      [
        'Reusable layouts and content fields',
        'Agree on the sections your team will reuse and the information editors can manage through the CMS. Check long titles, uneven image crops and missing optional content.',
      ],
      [
        'Editor and publisher handover',
        'Document who can edit content and who can change layouts or publish. Walk through a real update so the team understands what happens after saving.',
      ],
    ],
    example: [
      'Building a site from an agency design',
      'Start with the homepage and one service template. Use the longest heading and least convenient image from the real content. Review how the sections stack on a phone and agree the breakpoint behavior before building the remaining pages.',
    ],
    check:
      'Share the design at its current stage, the intended editor roles and any components that must remain reusable. If a design is supplied only at desktop size, agree how to resolve mobile layouts before estimating the build.',
    costs:
      'The number of distinct templates, breakpoint exceptions, CMS relationships and custom interactions drives the estimate. Reusing an approved template for several pages is a different task from designing each layout separately.',
    source: [
      'Wix Studio documentation on responsive breakpoints',
      'https://support.wix.com/en/article/studio-editor-managing-breakpoints',
    ],
  },
  'studio-two': {
    deliverables: [
      [
        'Feasibility review',
        'Confirm account access, check the required Wix apps and identify components that would need to be recreated. Record the open questions before treating the editor as selected.',
      ],
      [
        'Representative page and integration',
        'Test a real content section and one important business flow in Studio Two. When a custom component is needed, agree what its properties are and how an editor will use it.',
      ],
      [
        'Publishing and maintenance notes',
        'Document what the client can update on the canvas, which parts require code, and who takes ownership of publishing and future updates.',
      ],
    ],
    example: [
      'Evaluating Studio Two for a new service website',
      'Prototype a service detail page with a real heading and image, then test its enquiry or booking action. If a required app does not work as expected in the account, compare the cost of adapting the flow with delivering the same result in Wix Studio.',
    ],
    check:
      'Check access to Studio Two and compatibility with essential apps, custom code and any content you expect to reuse. Treat the ability to rebuild one page as a test of feasibility before estimating a full conversion.',
    costs:
      'Separate the feasibility work from the final build when app compatibility or migration is uncertain. Custom React components and recreating editor-specific behavior add work that should be visible in the estimate.',
    source: [
      'Wix documentation on Studio Two and other site types',
      'https://dev.wix.com/docs/overview/platform-overview/types-of-wix-sites',
    ],
  },
  headless: {
    deliverables: [
      [
        'Frontend and Wix responsibilities',
        'Agree which pages are rendered by the frontend and which data and business actions Wix owns. Confirm where editors update content and what happens when an external request fails.',
      ],
      [
        'Working customer journey',
        'Prototype one path such as choosing a service and confirming a booking. Cover the error and retry states alongside the expected successful flow.',
      ],
      [
        'Release and maintenance plan',
        'Document the hosting model, deployment owner and handover. Agree what is needed for page metadata, navigation, accessibility checks and monitoring.',
      ],
    ],
    example: [
      'Using Wix behind a custom booking interface',
      'A team wants an existing web app to show Wix-managed services. First test reading availability, handling a slot that has just been taken, and completing a booking through the agreed flow. Keep the maintenance estimate tied to what the team will actually own in the frontend.',
    ],
    check:
      'Confirm the specific capabilities, authentication requirements and publishing workflow in your proposed setup. Record anything the Wix dashboard will manage and any experience the frontend will need to provide from scratch.',
    costs:
      'A headless quote depends on the number of integrations, customer states, custom screens and deployment responsibilities. Budget for ongoing updates and support in addition to the initial frontend build.',
    source: [
      'Wix guide to managed and self-managed headless projects',
      'https://dev.wix.com/docs/go-headless/get-started/choose-your-development-path',
    ],
  },
  'website-design': {
    deliverables: [
      [
        'Page plan and enquiry journey',
        'Set out which pages are needed, what each answers and where visitors can enquire. Decide which proof, contact details and practical information belong near each action.',
      ],
      [
        'Responsive pages using your content',
        'Approve a visual direction using real copy and images before building the agreed pages. Where there are multiple service pages, give each one an identifiable audience, offer and next step.',
      ],
      [
        'Launch and editing walkthrough',
        'Test the mobile menu, forms and contact links. Review page titles and descriptions and explain how your team can update photos, service details and calls to action.',
      ],
    ],
    example: [
      'Giving a small service business a clear enquiry route',
      'A trades business offering repairs and new installations may need separate service pages. Show the work covered and the areas served on each page, then direct visitors to an enquiry form that asks for the appropriate job details. Use the project gallery near the relevant service as proof.',
    ],
    check:
      'Decide who supplies and approves the copy, images, service descriptions and proof. Agree which Wix editor fits the required layout and who will edit the finished site.',
    costs:
      'Confirm the page count, design requirements and content support before a quote. Booking tools, product catalogues, multilingual content and substantial copywriting change the amount of work.',
    source: [
      'Wix guidance on setting up page SEO',
      'https://support.wix.com/en/article/wix-seo-setup-checklist-creating-your-seo-checklist',
    ],
  },
  'website-redesign': {
    deliverables: [
      [
        'Audit and page inventory',
        'Record priority pages, entry URLs and the actions that matter. Identify what should carry over and what needs a separate design, content or technical change.',
      ],
      [
        'Approved design and URL plan',
        'Review a representative page before applying the new design. Where a public URL changes, record its replacement and check how visitors reach it from navigation, external links and search.',
      ],
      [
        'Launch checks and rollback arrangements',
        'Agree when to publish, who approves the handover and what can be rolled back in the selected setup. Check forms, redirects and analytics on the live site.',
      ],
    ],
    example: [
      'Redesigning a site that already brings leads',
      'A practice has a homepage that looks dated and a service page that already generates enquiries. Improve the homepage hierarchy and mobile navigation while keeping the service page address if it still fits. Test that both pages lead to the same intended enquiry destination.',
    ],
    check:
      'Bring any performance reports, known referral URLs and a list of connected apps. Establish whether the redesign will use the existing editor or a separate build before deciding what can be retained.',
    costs:
      'An in-place visual refresh has a different scope from an editor change, content rewrite or restructuring that affects many URLs. The quote should distinguish those tasks and the work required to test them.',
    source: [
      'Wix instructions for setting up 301 redirects',
      'https://support.wix.com/en/article/setting-up-a-301-redirect-for-a-page-on-your-site',
    ],
  },
  'template-customisation': {
    deliverables: [
      [
        'Template choice and page plan',
        'Compare the template against your page list and the actions visitors need to take, so the starting point fits before any work begins.',
      ],
      [
        'Customised site',
        'Demo content replaced, site styles set once for fonts, colours and spacing, and your pages built from the template’s sections.',
      ],
      [
        'Responsive checks and handover',
        'Desktop, tablet and mobile layouts reviewed, apps tested and a walkthrough of adding new pages that still match.',
      ],
    ],
    example: [
      'A consultant starting from a Wix template',
      'A consultant chose a Wix template for its layout but kept the demo pages. The site is rebuilt around their four services, set in their brand fonts and colours, with the mobile menu and contact form fixed.',
    ],
    check:
      'Choose two or three templates you like and list the pages you need. Remember that the template cannot be switched later.',
    costs:
      'The quote depends on the number of pages, how much of the template is reused and which Wix apps are added.',
    source: ['Wix website templates', 'https://www.wix.com/website/templates'],
  },
  'booking-website': {
    deliverables: [
      [
        'Service catalogue and availability rules',
        'Set up agreed durations, locations, staff schedules and the type of booking. Clarify whether each entry represents an individual appointment, a repeating class or a course.',
      ],
      [
        'Client booking and confirmation',
        'Define what clients need to know before choosing a time, including prices and cancellation terms. Agree which notices the customer and staff should receive.',
      ],
      [
        'Calendar handover',
        'Review how staff update availability and handle schedule changes. Test a booking and the cancellation or rescheduling path using sample staff and customer accounts.',
      ],
    ],
    example: [
      'Separating appointments from classes',
      'A wellness business offers private appointments and a weekly group session. The private appointment follows each practitioner’s availability, while the class needs a scheduled time and capacity. Test both from a mobile device and check that the confirmation identifies the right time and location.',
    ],
    check:
      'Prepare the timetable, service rules and any connection to an existing booking provider. Verify which availability source takes precedence and agree what happens if a client cancels late or cannot book online.',
    costs:
      'Staff count, locations, service rules, payment or deposit requirements and existing calendar integrations determine the estimate. Agree whether writing booking emails or moving existing appointments is part of the work.',
    source: [
      'Wix documentation comparing appointments, classes and courses',
      'https://support.wix.com/en/article/creating-the-right-booking-service-for-your-business',
    ],
  },
  'event-website': {
    deliverables: [
      [
        'Event information and registration choice',
        'Give attendees the date, time zone, venue or joining details, accessibility information and registration deadline. Choose an RSVP flow or a ticket flow based on what the organiser needs to issue.',
      ],
      [
        'Ticket types and guest communications',
        'Define ticket categories, capacity, registration questions and the contents of confirmation and reminder messages. Decide how cancellations, sold-out events and changes will be communicated.',
      ],
      [
        'Organiser handover',
        'Test a registration through to confirmation and show the event team where to find guest information. Agree who updates event details and owns attendee support.',
      ],
    ],
    example: [
      'Running a workshop with two ticket types',
      'Set different allowances for general admission and a smaller hands-on session if the event needs them. Test what a guest sees when the smaller session is full, and check that booking one ticket sends the right details for the session purchased.',
    ],
    check:
      'Confirm ticket prices, capacity, refund policy and the payment requirements for a paid event. Check the current Wix plan and payment setup before relying on ticket revenue.',
    costs:
      'A single RSVP event typically needs fewer setup and testing steps than a multi-event programme with paid ticket types, reminders or check-in workflows. Agree whether event copy and graphics are supplied or part of the quote.',
    source: [
      'Wix guidance on RSVP and ticketed events',
      'https://support.wix.com/en/article/wix-events-understanding-the-difference-between-rsvp-events-and-ticketed-events',
    ],
  },
  'online-store': {
    deliverables: [
      [
        'Catalogue and product data',
        'Agree which collections, product options and variants customers need. Define where images, stock, prices and information such as sizing or materials come from.',
      ],
      [
        'Checkout and fulfilment setup',
        'Review the supported payment options, shipping regions, pickup rules and confirmation messages for the store. Give customers useful delivery and returns information at the point of purchase.',
      ],
      [
        'Order-management walkthrough',
        'Review product updates, fulfilment and the refund process. Test a successful order and an exception such as an unavailable variant or an address outside the delivery area.',
      ],
    ],
    example: [
      'Making sizing and availability clear before checkout',
      'A small clothing store sells two colours and several sizes. A variant needs its own stock record when it can sell out independently. Test one available choice and one unavailable choice, then check that the selected variant stays correct in the basket and order confirmation.',
    ],
    check:
      'Provide sample product records, active selling regions and any current payment or shipping accounts. Decide who will maintain stock and fulfil orders before the catalogue is imported.',
    costs:
      'Catalogue size, the condition of product data, variant complexity and the number of shipping rules affect the quote. Confirm Wix plan costs, any paid apps and transaction fees separately from the build.',
    source: [
      'Wix Stores documentation on product options and variants',
      'https://support.wix.com/en/article/wix-stores-adding-product-options',
    ],
  },
  'cms-website': {
    deliverables: [
      [
        'Collection structure and field definitions',
        'Define what each record stores, which fields must be filled and which relationships or categories are useful. Describe the naming and URL rules the editor will follow.',
      ],
      [
        'List and detail templates',
        'Build the directory or landing list and the page pattern that displays each individual record. Decide which fields should show when populated and how a page behaves when an optional field is blank.',
      ],
      [
        'Permissions and editing guide',
        'Agree who can read, create or change records. Test a representative update and explain how to check URLs, page titles and navigation before a record is published.',
      ],
    ],
    example: [
      'Publishing location pages from one collection',
      'A company needs pages for several branches. Use fields such as address, hours, booking link and access information. Test one branch with an accessibility note and one without, and confirm only the correct branch’s booking link appears on each page.',
    ],
    check:
      'Bring representative records with both straightforward and incomplete data. Decide which content belongs on a public page and which information should stay private before setting collection permissions.',
    costs:
      'Work depends on the number of collections, page templates, filters, permissions and amount of data cleanup. Agree who prepares source data and checks imported records.',
    source: [
      'Wix documentation on dynamic list and item pages',
      'https://support.wix.com/en/article/cms-about-dynamic-pages',
    ],
  },
  harmony: {
    deliverables: [
      [
        'Editor and app fit check',
        'Confirm Harmony access in your account and check each Wix app the business needs against the current list of supported apps. Record anything that would push the project to Wix Studio instead.',
      ],
      [
        'Refined pages from the AI draft',
        'Rework the generated structure into the pages your customers need, replace placeholder copy and images with your own, and give each page one clear next step.',
      ],
      [
        'Editing walkthrough with Aria',
        'Show how to change a section with Aria and with the manual controls, how to preview on mobile and what to check before publishing.',
      ],
    ],
    example: [
      'Turning a generated draft into a working local business site',
      'A physiotherapist generates a site from a short description. Keep the useful structure, rewrite the service descriptions in plain language, add real photos and connect the booking button. Test the booking and contact routes on a phone before publishing.',
    ],
    check:
      'Check that every app you rely on is available in Harmony, and that you do not need custom code, a CMS collection or another language yet. If you do, compare Wix Studio or the Classic Editor first.',
    costs:
      'The quote depends on how much of the AI draft can be kept, the number of pages, how ready your copy and images are and which apps need setting up.',
    source: [
      'Wix Help Center: about the Wix Harmony Editor',
      'https://support.wix.com/en/article/about-the-new-wix-harmony-editor',
    ],
  },
  'velo-development': {
    deliverables: [
      [
        'Written requirement and approach',
        'Describe what the feature does, the data it reads or writes and how it fails safely. Confirm no existing Wix app covers it before code is written.',
      ],
      [
        'Frontend and backend code',
        'Page code for the interaction and backend web methods for anything involving data, permissions or external services, with secrets stored in the Wix Secrets Manager.',
      ],
      [
        'Testing, logging and documentation',
        'Test normal, empty and error cases, enable logging and leave notes on where the code lives and how to change or disable it.',
      ],
    ],
    example: [
      'A quote calculator connected to a CMS price list',
      'A cleaning company wants visitors to estimate a price from room counts and extras. Keep prices in a CMS collection the owner can edit, calculate the estimate in backend code and pass the result into the enquiry form so the team sees what the visitor chose.',
    ],
    check:
      'Confirm which editor the site uses, whether the data lives in Wix or another system and who will maintain the code. Share API documentation and access for any external service.',
    costs:
      'The estimate depends on the number of features, the data involved, external integrations and how many failure cases need handling. Ongoing support for the code can be agreed separately.',
    source: [
      'Wix Help Center: developing custom websites with Velo',
      'https://support.wix.com/en/article/developing-custom-websites',
    ],
  },
  seo: {
    deliverables: [
      [
        'SEO audit with priorities',
        'Review indexing, page titles, descriptions, headings, URL slugs, redirects, image alt text and internal links. Sort findings by what is likely to matter most for enquiries.',
      ],
      [
        'Fixes on priority pages',
        'Update SEO settings, headings and internal links on the agreed pages, add structured data markup where it fits and set redirects for any changed or missing URLs.',
      ],
      [
        'Search Console and monitoring plan',
        'Connect Google Search Console, submit the sitemap and agree which pages, queries and errors to watch after the changes.',
      ],
    ],
    example: [
      'A service site that ranks for its name but not its services',
      'A local accountant’s Wix site appears for the business name but not for the services it offers. Give each service its own page with a specific title, description and heading, link those pages from the homepage and check they are indexed in Search Console.',
    ],
    check:
      'Share access to the Wix site and Search Console if connected, the services and locations that matter most and any recent changes such as a redesign or domain move.',
    costs:
      'The work depends on the number of pages, how many URLs need redirects, whether content needs rewriting and whether structured data is needed beyond the Wix defaults.',
    source: [
      'Wix Help Center: understanding your site’s default SEO settings',
      'https://support.wix.com/en/article/understanding-your-sites-default-seo-settings-6447365',
    ],
  },
  'multilingual-website': {
    deliverables: [
      [
        'Language and URL plan',
        'Choose the main and secondary languages, decide which pages and apps are translated and agree the URL structure, such as subdirectories or subdomains.',
      ],
      [
        'Translated and reviewed content',
        'Translate pages, menus, app content and automated emails using the Translation Manager, then review the important text with a fluent speaker.',
      ],
      [
        'Localised SEO and language menu',
        'Set a localised SEO title, description and URL slug for key pages in each language and test the language menu on desktop and mobile.',
      ],
    ],
    example: [
      'An English and German service site',
      'A consultancy serving the UK and Germany adds German. Translate the service pages and contact form first, write German titles and descriptions with the terms German clients search for, and check that a German enquiry receives a German confirmation.',
    ],
    check:
      'Decide which languages are worth the upkeep, who reviews the translations and how new pages will be translated after launch.',
    costs:
      'The scope depends on the number of languages and pages, the apps and emails to translate, whether professional translation is needed and how much SEO localisation is in scope.',
    source: [
      'Wix Help Center: optimising SEO settings for multilingual sites',
      'https://support.wix.com/en/article/wix-multilingual-optimizing-seo-settings-for-multilingual-sites',
    ],
  },
  'website-maintenance': {
    deliverables: [
      [
        'Agreed monthly checklist',
        'A written list of what is checked: forms, bookings or checkout, broken links, search errors, app notices and content that dates quickly, such as prices or opening hours.',
      ],
      [
        'Updates and fixes',
        'The content, image and app changes you request within the agreed time, plus fixes for problems found during checks.',
      ],
      [
        'Monthly summary',
        'A short report of what was checked and changed, what needs your decision and anything to plan for next month.',
      ],
    ],
    example: [
      'Keeping a booking site reliable through a busy season',
      'A salon changes its prices and staff rota before the holidays. Update the services and prices, test a booking with each staff member and check that confirmation emails show the new details.',
    ],
    check:
      'List the apps, forms and integrations the site depends on and who can approve changes. Share access to the Wix site with the right role.',
    costs:
      'Ongoing care is priced by the number of checks, the expected volume of updates and how quickly urgent problems need a response.',
    source: [
      'Wix instructions for setting up 301 redirects',
      'https://support.wix.com/en/article/setting-up-a-301-redirect-for-a-page-on-your-site',
    ],
  },
  'restaurant-website': {
    deliverables: [
      [
        'Menus guests can read on a phone',
        'Set up menus, sections and dish variations in Wix Restaurants Menus, with allergen or dietary notes where you provide them, so staff can update prices and items.',
      ],
      [
        'Online ordering and reservations',
        'Configure pickup, delivery or dine-in ordering, prep times and delivery areas, and Table Reservations with party sizes, availability and approval rules.',
      ],
      [
        'Staff setup and service test',
        'Invite staff with the right roles and locations, place a test order and reservation, and walk through how orders are received and marked ready.',
      ],
    ],
    example: [
      'A takeaway menu and an evening booking service',
      'A family restaurant offers lunchtime pickup and evening table bookings. Show the lunch menu on its own ordering page, limit reservations to the evening and test that a large party booking needs manual approval.',
    ],
    check:
      'Confirm the Wix plan required for online orders and reservations, your payment setup and delivery arrangements. Bring current menus, opening hours and table layout.',
    costs:
      'The quote depends on the number of menus and locations, ordering and delivery rules, reservation setup and whether photos and menu copy are supplied.',
    source: [
      'Wix Help Center: Wix Restaurants overview',
      'https://support.wix.com/en/article/wix-restaurants-an-overview',
    ],
  },
  'blog-website': {
    deliverables: [
      [
        'Topic and category plan',
        'Group the questions your customers ask into categories and a first set of posts, and decide which service page each topic should lead to.',
      ],
      [
        'Blog feed and post design',
        'Design the blog feed and post page for easy reading on a phone, with author details, related posts and a clear next step after each article.',
      ],
      [
        'Publishing setup',
        'Add writers with the right roles, set SEO defaults and per-post settings, and import or redirect existing posts where needed.',
      ],
    ],
    example: [
      'A blog that supports a service business',
      'A garden design studio answers common client questions, such as costs and timelines, in a monthly post. Each post links to the matching service page, and categories mirror the services so readers find related articles.',
    ],
    check:
      'Decide who writes, how often you will publish and the first topics. If posts already exist on another platform, list their URLs so they can be redirected.',
    costs:
      'The work depends on the blog design, the number of categories, whether posts are migrated and whether writing or editing posts is part of the project.',
    source: [
      'Wix Help Center: about the Wix Blog',
      'https://support.wix.com/en/article/wix-blog-about-the-wix-blog',
    ],
  },
  'membership-website': {
    deliverables: [
      [
        'Access rules by visitor or member type',
        'List what anonymous visitors, ordinary members and each paid or restricted group can see. Agree whether access is granted by a role, a plan, or another condition supported by the setup.',
      ],
      [
        'Member experience and plan setup',
        'Define how visitors register, find the right resources and get help. If plans are in scope, explain what is included, when access starts and what members should expect if they cancel.',
      ],
      [
        'Access and handover checks',
        'Test representative accounts and open a protected page directly when signed out. Where a CMS supplies restricted content, verify both the page settings and the collection permissions.',
      ],
    ],
    example: [
      'Keeping a public resource preview and a paid library',
      'A trainer can publish sample material publicly and restrict full lessons to members on an agreed plan. Test sign-up, plan activation and the behavior after expiry using ordinary member accounts. Give the owner a clear route for resolving access requests.',
    ],
    check:
      'Prepare a list of roles, restricted resources and what should happen to access if a plan expires or is cancelled. Confirm payment support and clarify which content is handled by the CMS.',
    costs:
      'The estimate depends on the number of access levels, the amount of gated content, whether payments are required and the work involved in moving existing member information.',
    source: [
      'Wix guidance on restricting content by role or paid plan',
      'https://support.wix.com/en/article/cms-restricting-access-to-dynamic-content-by-member-roles-or-by-paying-subscribers',
    ],
  },
};
