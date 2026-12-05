// Location pages ("Website developer in <city>") for local search. Each entry becomes a page at
// /website-developer-<slug>/ with its own sitemap entry, llms.txt line and structured data.
//
// To add a city: copy the London entry, change every field and keep `draft: true` until the text
// is reviewed. Write genuinely local, useful copy for each city: pages that only swap the city
// name are treated as thin, duplicate content by search engines and can harm the whole site.
// Set `draft: false` to publish.
export type LocationPage = {
  slug: string;
  city: string;
  region: string;
  country: string;
  countryCode: string;
  draft: boolean;
  updated: string;
  /** Search result description, 110–160 characters. */
  description: string;
  intro: string;
  /** Why this city's businesses need what you offer: specific, local, useful. */
  localNotes: [title: string, text: string][];
  /** Service page paths to feature, most relevant first. */
  services: string[];
  faqs: [question: string, answer: string][];
};

export const locations: LocationPage[] = [
  {
    slug: 'london',
    city: 'London',
    region: 'Greater London',
    country: 'United Kingdom',
    countryCode: 'GB',
    draft: false,
    updated: '2026-12-04',
    description:
      'London website developer building business websites, online stores and automation for service businesses. See real projects and book a free consultation.',
    intro:
      'I’m a website developer based in London. I design and build business websites, online stores and connected tools for London businesses that want more enquiries, smoother bookings and a site they can update themselves.',
    localNotes: [
      [
        'A crowded local market',
        'London customers compare several providers before they get in touch. A clear offer, real proof and a fast mobile site help you make the shortlist.',
      ],
      [
        'Search that starts nearby',
        'Many searches include an area or “near me”. Clear service pages, location details and a consistent business profile help the right people find you.',
      ],
      [
        'Simple online collaboration',
        'Projects run online, with video calls, shared files and progress updates in your private client portal, so it fits around your working day wherever you are in London.',
      ],
    ],
    services: [
      '/business-website-development/',
      '/wordpress-development/',
      '/website-redesign/',
      '/ecommerce-development/',
      '/website-performance/',
      '/lead-generation-systems/',
    ],
    faqs: [
      [
        'Do you only work with London businesses?',
        'No. I’m based in London and work with clients across the UK and worldwide.',
      ],
      [
        'How do we work together?',
        'Everything runs online. We start with a free video call, then you follow progress, share files and give feedback in a private client portal.',
      ],
      [
        'How much does a website cost in London?',
        'Prices depend on pages, features and content. Starting prices are listed on the pricing page, and you get a clear quote after a free consultation.',
      ],
    ],
  },
];

export const publishedLocations = locations.filter((location) => !location.draft);
export const locationPath = (location: LocationPage) => `website-developer-${location.slug}`;

/** Links to the published location pages, for the footer and the HTML sitemap. */
export const locationLinks = publishedLocations.map((location) => ({
  label: `Website developer in ${location.city}`,
  href: `/${locationPath(location)}/`,
}));

/** Page-manifest entries, in the same shape as src/content/pages.json. */
export const locationManifest = publishedLocations.map((location) => ({
  path: locationPath(location),
  title: `Website Developer in ${location.city}`,
  seoTitle: `Website Developer in ${location.city} | Oderinde Stephen`,
  description: location.description,
  type: 'location',
  updated: location.updated,
  component: 'LocationPage',
  style: 'studio',
  bodyClass:
    'site-background has-site-header with-button-icons without-default-button-icons layout-cover-background custom-page styled-page',
}));
