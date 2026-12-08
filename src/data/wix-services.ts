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
