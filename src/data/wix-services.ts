export const wixHub = '/platforms/wix/';

export const wixComparisons = [
  ['Wix Classic Editor vs Wix Studio', '/wix-classic-editor-vs-wix-studio/'],
  ['Wix Studio vs Wix Headless', '/wix-studio-vs-wix-headless/'],
] as const;

export const wixServices = [
  {
    slug: 'classic-editor',
    title: 'Wix Classic Editor Development',
    group: 'editors',
    art: 'browser',
    intro:
      'Build or improve a straightforward business website in the classic Wix Editor, with pages your team can update and a separate mobile layout review.',
    scope: [
      'Plan the page structure around enquiries, services and contact details.',
      'Build reusable sections within the existing editor and check the mobile presentation.',
      'Connect forms and analytics, then show your team how to edit and publish.',
    ],
    decision:
      'Choose Classic when the existing site is easy to manage and the design works within its layout controls. For more precise breakpoint behavior, compare Wix Studio.',
  },
  {
    slug: 'wix-studio',
    title: 'Wix Studio Development',
    group: 'editors',
    art: 'browser',
    intro:
      'Build a responsive Wix Studio website with deliberate breakpoint layouts, reusable sections and an editing workflow your team can follow.',
    scope: [
      'Set layout rules for wide, tablet and mobile screens.',
      'Build reusable sections and connect structured Wix CMS content where it helps.',
      'Test who can manage content and hand over the site with a walkthrough.',
    ],
    decision:
      'Choose Wix Studio for a managed visual build with more control over responsive layouts and collaboration.',
  },
  {
    slug: 'studio-two',
    title: 'Wix Studio Two Development',
    group: 'editors',
    art: 'layers',
    intro:
      'Plan and build in Wix Studio Two when your account has access and the project fits its AI-assisted editor, React components and TypeScript workspace.',
    scope: [
      'Confirm account access, required apps and compatibility before committing to the editor.',
      'Prototype a representative responsive page and any Wix business integration early.',
      'Test the editing and publishing workflow with the people who will own the site.',
    ],
    decision:
      'Studio Two is a separate editor from Wix Studio. Check availability and test any required apps before scoping a rebuild.',
  },
  {
    slug: 'headless',
    title: 'Wix Headless Development',
    group: 'editors',
    art: 'systems',
    intro:
      'Build a custom frontend connected to Wix business tools when the website needs a distinct experience and the team can support a separate frontend.',
    scope: [
      'Map which data, business actions and editor workflows Wix will own.',
      'Prototype a complete customer journey, including authentication where needed and failure recovery.',
      'Plan hosting, accessibility, metadata, release checks and responsibility for updates.',
    ],
    decision:
      'Choose headless when a separate frontend solves a specific requirement and someone can own its maintenance. Keep Wix Studio on the shortlist when visual editing is a priority.',
  },
  {
    slug: 'website-design',
    title: 'Wix Website Design',
    group: 'projects',
    art: 'browser',
    intro:
      'Design a Wix website around the decisions your visitors need to make, from understanding your offer to contacting you.',
    scope: [
      'Plan navigation, service pages and enquiry routes.',
      'Design page sections around actual copy and images.',
      'Review layouts and actions on desktop and mobile before launch.',
    ],
    decision:
      'Start with your services, audience and the action you want visitors to take. Choose an editor once the page requirements are clear.',
  },
  {
    slug: 'website-redesign',
    title: 'Wix Website Redesign',
    group: 'projects',
    art: 'layers',
    intro:
      'Improve an existing Wix site with clearer navigation, responsive layouts and a launch plan for content, links and enquiries.',
    scope: [
      'Inventory important URLs, content, integrations and lead routes before editing.',
      'Rebuild representative pages and review them on mobile.',
      'Check redirects, forms and analytics before and after launch.',
    ],
    decision:
      'If the current editor fits, a redesign can happen there. If an editor change is proposed, scope what must be rebuilt and tested.',
  },
  {
    slug: 'booking-website',
    title: 'Wix Booking Website Development',
    group: 'projects',
    art: 'systems',
    intro:
      'Build a Wix booking website that explains your services and helps clients choose the right appointment, staff member or location.',
    scope: [
      'Configure service durations, booking windows and staff availability.',
      'Clarify prices and cancellation policies before confirmation.',
      'Test rescheduling, unavailable times and confirmation emails on a phone.',
    ],
    decision:
      'Bring your timetable, staffing rules and booking policies so the site can reflect how you actually work.',
  },
  {
    slug: 'event-website',
    title: 'Wix Event Website Development',
    group: 'projects',
    art: 'systems',
    intro:
      'Create a Wix event website that connects your programme and venue information with registration or ticketing.',
    scope: [
      'Structure event details around dates, venue, accessibility and ticket options.',
      'Set up RSVP or ticket flows, capacity and confirmation messages.',
      'Test the attendee journey and hand over event updates to your organisers.',
    ],
    decision:
      'Decide whether you need free registration, paid tickets or a repeatable calendar before building the event pages.',
  },
  {
    slug: 'online-store',
    title: 'Wix Online Store Development',
    group: 'projects',
    art: 'store',
    intro:
      'Build a Wix store with a clear catalogue, useful product information and a checkout that sets accurate delivery expectations.',
    scope: [
      'Organise products, variants and collections around how customers shop.',
      'Configure payments, tax and shipping rules for the markets you serve.',
      'Test stock changes, checkout and order emails before handover.',
    ],
    decision:
      'Start with a sample of your products and exceptions such as back-orders, local pickup or restricted destinations.',
  },
  {
    slug: 'cms-website',
    title: 'Wix CMS and Dynamic Pages',
    group: 'projects',
    art: 'layers',
    intro:
      'Use Wix CMS collections and dynamic pages for repeatable content such as locations, directories, projects or team profiles.',
    scope: [
      'Define the fields, relationships and content ownership for each collection.',
      'Design list and detail templates with useful empty states.',
      'Test permissions, editing, metadata and links on representative records.',
    ],
    decision:
      'A CMS is useful when several pages share a structure and editors need to maintain their records independently.',
  },
  {
    slug: 'membership-website',
    title: 'Wix Membership Website Development',
    group: 'projects',
    art: 'shield',
    intro:
      'Plan a Wix membership site around what visitors, members and administrators should be able to view or do.',
    scope: [
      'Map who can register and which pages or resources each role can access.',
      'Configure member pages and paid access where required.',
      'Test sign-up, access denial and plan changes from an ordinary member account.',
    ],
    decision:
      'Write down the access rules for anonymous visitors and different members before choosing apps or building pages.',
  },
] as const;

// Link each Wix implementation to the corresponding platform-independent service.
export const wixRelatedServices: Record<string, readonly [string, string]> = {
  'website-design': ['Business website development', '/business-website-development/'],
  'website-redesign': ['Website redesign', '/website-redesign/'],
  'booking-website': ['Booking systems', '/booking-systems/'],
  'online-store': ['E-commerce development', '/ecommerce-development/'],
  'cms-website': ['Business website solutions', '/business-website-solutions/'],
  'membership-website': ['Membership platforms', '/membership-platforms/'],
};

export type WixServiceSlug = (typeof wixServices)[number]['slug'];

export const wixPageDetails: Record<
  WixServiceSlug,
  { handover: string; enquiry: string; faqs: [string, string][]; project?: string }
> = {
  'classic-editor': {
    handover:
      'Review the live site on a phone and edit one service section together. Test where enquiries arrive before handing publishing back to your team.',
    enquiry: 'Share the current Wix link and the pages you want to improve.',
    faqs: [
      [
        'Can you improve my Classic Editor site without rebuilding it?',
        'Yes, if its layout and apps still meet your needs. I would first audit the priority pages and check the mobile layout, menus and form destinations.',
      ],
      [
        'When is a move to Wix Studio worth scoping?',
        'Consider it when the team repeatedly runs into layout or collaboration limits. Compare the work needed to rebuild a representative page before committing.',
      ],
    ],
  },
  'wix-studio': {
    handover:
      'Review a page with long headings at desktop, tablet and phone widths. Then walk through a routine CMS or copy update with the person who will publish it.',
    enquiry: 'Share your design files or existing URL, and tell me who will edit the site.',
    faqs: [
      [
        'What can I approve before the rest of the site is built?',
        'Start with one representative page and review its layout across breakpoints. Use real copy and images so the template is tested against the content it will hold.',
      ],
      [
        'Can you work from an existing Figma design?',
        'Yes. Share the key frames and any layout rules. We can identify which interactions and breakpoint behaviors need to be defined before building.',
      ],
    ],
  },
  'studio-two': {
    handover:
      'Before the full build, verify one page and one required app in the intended account. Agree who can edit content, review custom components and publish.',
    enquiry:
      'Tell me whether Studio Two is available in your account and list any Wix apps you depend on.',
    faqs: [
      [
        'Is Studio Two the same editor as Wix Studio?',
        'Studio Two is a separate Wix editor with its own code model. Confirm account access and compatibility with required integrations before choosing it.',
      ],
      [
        'Can I move an existing Wix Studio site into Studio Two?',
        'The scope depends on the site and the tools available in your account. Inventory pages, components, apps and data first, then test what can be reused with a small prototype.',
      ],
    ],
  },
  headless: {
    handover:
      'Test a complete customer journey and one failure scenario. Document who owns frontend deployments, Wix dashboard edits and integration support.',
    enquiry:
      'Describe the frontend requirement, the Wix business tools you need and who will maintain the build.',
    faqs: [
      [
        'Can I keep Wix as the backend for a custom website?',
        'Yes, where the required Wix business features are available to your integration. Confirm each critical flow, such as availability or checkout, before committing to a build.',
      ],
      [
        'Who hosts and updates a Wix Headless frontend?',
        'It depends on the hosting model. Agree who owns deployments, monitoring and updates, and specify which content the business can edit through Wix.',
      ],
    ],
  },
  'website-design': {
    handover:
      'Review the homepage and one service page with real content, then test the same enquiry route from both pages on a phone.',
    enquiry:
      'Send your main services, the audience you want to reach and one action you want visitors to take.',
    project: 'Johns Creek Botanicals',
    faqs: [
      [
        'What should I prepare before design starts?',
        'Bring your service list, brand assets, essential copy or images, and a priority action. We can use one real page to agree the direction before expanding the design.',
      ],
      [
        'What affects the cost of a Wix website?',
        'The page count, content readiness, editor choice and business integrations affect scope. A focused brochure site and a site with bookings or a store require different setup and testing.',
      ],
    ],
  },
  'website-redesign': {
    handover:
      'Record the current URLs and enquiry flows before launch. Check the agreed redirects, navigation, forms and analytics after the new version goes live.',
    enquiry:
      'Send your existing URL, important pages and the problems you want the redesign to solve.',
    project: 'Blu Blu',
    faqs: [
      [
        'Can I redesign Wix and keep my existing domain?',
        'Usually, the design can change while the domain is retained. The launch plan should identify any changes to the domain connection, important URLs and redirects.',
      ],
      [
        'What happens to my current bookings and forms?',
        'Identify every booking and form route before editing. Test it from the new pages and confirm submissions or bookings reach the intended destination.',
      ],
    ],
  },
  'booking-website': {
    handover:
      'Test an ordinary appointment and a reschedule using real staff schedules. Check the customer email, staff calendar and cancellation policy together.',
    enquiry: 'Share your service list, appointment durations, staff schedules and payment rules.',
    project: 'The Skin Lab',
    faqs: [
      [
        'Can different staff offer different services and hours?',
        'Map which staff can deliver each service, where they work and when they are available. Verify a sample booking for each distinct staffing rule.',
      ],
      [
        'Should clients pay online or at the appointment?',
        'Start with your existing policy. Test the confirmation and cancellation experience for any online payment, deposit or pay-later option you plan to use.',
      ],
    ],
  },
  'event-website': {
    handover:
      'Run a trial registration and confirm the attendee receives the correct date, time, venue and ticket. Check what visitors see when capacity is reached.',
    enquiry: 'Send your event date, ticket or RSVP types, venue and registration capacity.',
    faqs: [
      [
        'Can a Wix event page handle both free RSVPs and paid tickets?',
        'Plan the registration model around the event and verify the options available in the chosen Wix setup. For paid tickets, test the purchase and confirmation path.',
      ],
      [
        'What happens when an event sells out?',
        'Decide what the page should show and whether to offer a separate waitlist or contact route. Test the capacity limit before publishing.',
      ],
    ],
  },
  'online-store': {
    handover:
      'Place a test order using a normal product and an edge case such as a variant, collection order or shipping exception. Check the order email and fulfilment record.',
    enquiry: 'Share a sample catalogue, selling destinations and the delivery or collection rules.',
    project: 'Kocozee',
    faqs: [
      [
        'Can you organise products with several sizes or colours?',
        'Yes. Start with representative products and map variant photos, stock and pricing. Confirm each choice updates the product page and basket correctly.',
      ],
      [
        'What needs testing before a store goes live?',
        'Verify supported payments, shipping rules, taxes where applicable, stock, order confirmations and how the team fulfils or refunds an order.',
      ],
    ],
  },
  'cms-website': {
    handover:
      'Ask an editor to add a record, change its URL or title where appropriate, and preview the list and detail pages. Test how the template handles missing optional data.',
    enquiry:
      'Share a sample spreadsheet or a few examples of the records you want editors to manage.',
    faqs: [
      [
        'When should I use a Wix CMS collection?',
        'Use a collection when records such as locations or listings share fields and a common template. A small set of unrelated pages may be easier to maintain individually.',
      ],
      [
        'How do dynamic pages stay clear in search?',
        'Give each indexable record a useful title, description and clear internal link. Check that empty or incomplete records are handled deliberately before publishing.',
      ],
    ],
  },
  'membership-website': {
    handover:
      'Verify access as a visitor, a member and an administrator. Test sign-up and what a member sees when paid access ends, if payments are in scope.',
    enquiry: 'Send a list of member roles, gated resources and any payment or renewal rules.',
    faqs: [
      [
        'Can I keep some pages public and make others members-only?',
        'Define which resources each role can view, then apply and test the access rules with ordinary user accounts. Keep essential pre-sign-up information easy to find.',
      ],
      [
        'What should a paid membership launch include?',
        'Agree what each plan unlocks, how renewal is explained and what happens after cancellation. Test those changes against the member experience before launch.',
      ],
    ],
  },
};

export const wixServiceForPath = (path?: string) =>
  wixServices.find(({ slug }) => path === `${wixHub.slice(1)}${slug}`);
