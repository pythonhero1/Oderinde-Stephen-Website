// Client feedback and public review profiles shared by the testimonials, service and guide pages.
// Only feedback already documented in the published case studies belongs here: never add
// invented quotes, names, ratings or review counts.
import site from '../config/site.json';
import { workLibrary } from './more-services';

export type ProjectKey = keyof typeof workLibrary;
export type ClientQuote = { quote: string; name: string; project: ProjectKey };

export const clientQuotes: ClientQuote[] = [
  {
    quote:
      'The project was complex: a multi-page, bilingual website with many moving parts and tight timelines around ISPO. Despite challenges, the work continued until we reached a stable and solid end result.',
    name: 'Reiner Gerstner',
    project: 'born',
  },
  { quote: 'Perfekte Lieferung! Vielen Dank!', name: 'Mark Tittmann', project: 'agentur' },
  {
    quote:
      'I accepted your price after seeing that the work on Bau-Helden matched what I needed. I hired you for another website.',
    name: 'Repeat client',
    project: 'baumgaertner',
  },
  {
    quote: 'I’d like a similar style to Bau-Helden — you built that as well.',
    name: 'Repeat client',
    project: 'bauhelden',
  },
  {
    quote:
      'I want a price to add the trilogy page and a couple more pages for the two new books into the website you made.',
    name: 'Doug Steinman',
    project: 'samuel',
  },
];

/** Quotes for a page: those from its own case studies first, then the rest, up to `count`. */
export function quotesFor(caseStudies: (string | undefined)[] = [], count = 3) {
  const isOwn = (item: ClientQuote) => caseStudies.includes(workLibrary[item.project].caseStudy);
  const own = clientQuotes.filter(isOwn);
  const rest = clientQuotes.filter((item) => !isOwn(item));
  return [...own, ...rest].slice(0, count).map((item) => ({
    ...item,
    work: workLibrary[item.project],
  }));
}

export const googleProfile =
  'https://www.google.com/search?kgmid=/g/11zzmz2_dk&hl=en-GB&q=Oderinde+Stephen+Web+%26+Digital+Solutions&shem=epsd1,esd2e,ltae,rimspwouoe,sdpie&shndl=30&source=sh/x/loc/osrp/m5/1&kgs=c681544bacdc6bb4&utm_source=epsd1,esd2e,ltae,rimspwouoe,sdpie,sh/x/loc/osrp/m5/1';

/** Public profiles where clients can read or leave reviews. */
export const reviewProfiles: [name: string, href: string, icon: string][] = [
  ['Google', googleProfile, 'google-reviews-icon.png'],
  [
    'Trustpilot',
    'https://www.trustpilot.com/review/oderindestephen.com',
    'trustpilot-review-platform-icon.png',
  ],
  ['Clutch', 'https://clutch.co/profile/oderinde-stephen', 'clutch-review-platform-icon.png'],
  ['Upwork', site.upwork, 'upwork-profile.svg'],
  ['Fiverr', site.fiverr, 'fiverr-profile.svg'],
];

/** Profiles that identify Stephen and the business, for structured data `sameAs`. */
export const sameAs = [
  site.linkedin,
  site.upwork,
  site.fiverr,
  site.instagram,
  site.x,
  site.github,
  'https://www.trustpilot.com/review/oderindestephen.com',
  'https://clutch.co/profile/oderinde-stephen',
];
