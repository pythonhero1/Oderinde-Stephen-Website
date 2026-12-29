// The six concept Squarespace builds shown on /squarespace-website-examples/: the picture wall,
// the six example blocks and the page's ItemList data all read from this list, so names, pictures
// and links stay the same everywhere. Video lengths come from the case study videos themselves.
import { videos, type VideoKey } from './videos';

export interface SquarespaceExample {
  id: string;
  name: string;
  business: string;
  title: string;
  text: string;
  steal: [string, string];
  live: string;
  caseStudy: string;
  video: VideoKey;
  images: [[string, string], [string, string]];
}

export const squarespaceExamples: SquarespaceExample[] = [
  {
    id: 'pearmain',
    name: 'Pearmain',
    business: 'Dentist',
    title: 'Pearmain: a dental website that starts with your worry',
    text: 'Visitors pick what is bothering them, from “Something hurts” to “Honestly, I’m scared”. They get an answer, a time and a price before they ever call.',
    steal: [
      'Start with the visitor’s problem, not your list of services.',
      'Make a row of buttons in your visitors’ own words. Link each one to a short answer with a price.',
    ],
    live: 'https://pearmain.vercel.app/',
    caseStudy: '/case-studies/squarespace-dental-website-example/',
    video: 'pearmain',
    images: [
      [
        'squarespace-dentist-website-example-pearmain.webp',
        'A dental practice home page with the words Bite into anything beside a green apple',
      ],
      [
        'squarespace-dentist-website-example-pearmain-2.webp',
        'A list of worries to choose from, starting with Something hurts',
      ],
    ],
  },
  {
    id: 'halfstorey',
    name: 'Halfstorey',
    business: 'Architect',
    title: 'Halfstorey: an architecture studio website you ride like a lift',
    text: 'The page is a building and the menu is a lift. You start on the roof under the words “Look up” and ride down, floor by floor, to the front door.',
    steal: [
      'Give a long page a direction, so people know where they are.',
      'Use anchor links in the menu, and give each section its own background colour.',
    ],
    live: 'https://halfstorey.vercel.app/',
    caseStudy: '/case-studies/squarespace-architecture-website-example/',
    video: 'halfstorey',
    images: [
      [
        'squarespace-architect-website-example-halfstorey.webp',
        'An architecture studio home page with the words Look up behind an orange building',
      ],
      [
        'squarespace-architect-website-example-halfstorey-2.webp',
        'Four house projects shown at different heights on an orange background',
      ],
    ],
  },
  {
    id: 'aforesaid',
    name: 'Aforesaid',
    business: 'Law firm',
    title: 'Aforesaid: a law firm website in plain English',
    text: 'Red tape covers a wall of legal wording until only the plain answer is left. Pick your problem and the headline, the photo and the price change with it.',
    steal: [
      'Put the plain answer above the formal one.',
      'Write one short sentence first, then put the detail in an accordion block underneath.',
    ],
    live: 'https://aforesaid.vercel.app/',
    caseStudy: '/case-studies/squarespace-law-firm-website-example/',
    video: 'aforesaid',
    images: [
      [
        'squarespace-law-firm-website-example-aforesaid.webp',
        'A law firm home page with the words You keep the dog beside a small dog on its back legs',
      ],
      [
        'squarespace-law-firm-website-example-aforesaid-2.webp',
        'Red tape printed with legal phrases crossing a photo of a couple',
      ],
    ],
  },
  {
    id: 'elbow-room',
    name: 'Elbow Room',
    business: 'Pilates studio',
    title: 'Elbow Room: a Pilates studio website that breathes',
    text: '“Make room.” gets wider as it breathes in and narrower as it breathes out. Scroll on, and a giant number counts you through the hundred, a Pilates warm-up.',
    steal: [
      'Let people feel the class before they book it.',
      'Under each class name, say who it is for and how it feels, then add a booking button.',
    ],
    live: 'https://elbow-room-gules.vercel.app/',
    caseStudy: '/case-studies/squarespace-pilates-website-example/',
    video: 'elbowroom',
    images: [
      [
        'squarespace-pilates-studio-website-example-elbow-room.webp',
        'A Pilates studio home page with the words Make room behind a person with raised arms',
      ],
      [
        'squarespace-pilates-studio-website-example-elbow-room-2.webp',
        'A giant white 57 over a photo of a Pilates class',
      ],
    ],
  },
  {
    id: 'meanwhile',
    name: 'Meanwhile',
    business: 'Wedding photographer',
    title: 'Meanwhile: a wedding photographer website with a camera shutter',
    text: 'One button opens a camera shutter from the laughing couple to a guest in tears. Then the day plays twice, with you on the left and everyone else on the right.',
    steal: [
      'Show the moment beside the obvious one.',
      'Pair two photos side by side and put the time in the caption.',
    ],
    live: 'https://meanwhile-red.vercel.app/',
    caseStudy: '/case-studies/squarespace-wedding-photography-website-example/',
    video: 'meanwhile',
    images: [
      [
        'squarespace-wedding-photographer-website-example-meanwhile.webp',
        'A wedding photographer home page with a couple laughing and a guest crying in an eight-sided frame',
      ],
      [
        'squarespace-wedding-photographer-website-example-meanwhile-2.webp',
        'A first dance and an older couple dancing side by side with a clock reading 21:10',
      ],
    ],
  },
  {
    id: 'thud',
    name: 'Thud',
    business: 'Builder',
    title: 'Thud: a building company website you can knock down',
    text: 'The first screen is a brick wall. Knock out the bricks and a family is cooking behind it. Further down, a dust forecast says how messy each week will be.',
    steal: [
      'Say the awkward thing before your customer has to ask.',
      'List what each week of the job is like, including the noisy ones, with a photo for each stage.',
    ],
    live: 'https://thud-alpha.vercel.app/',
    caseStudy: '/case-studies/squarespace-building-company-website-example/',
    video: 'thud',
    images: [
      [
        'squarespace-builder-website-example-thud.webp',
        'A building company home page with Knock here painted on a brick wall',
      ],
      [
        'squarespace-builder-website-example-thud-2.webp',
        'Six stages of building work side by side, from week 1 to week 9',
      ],
    ],
  },
];

/** The case study video's length, as m:ss. */
export const exampleVideoLength = (example: SquarespaceExample) => {
  const { seconds } = videos[example.video];
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
};
