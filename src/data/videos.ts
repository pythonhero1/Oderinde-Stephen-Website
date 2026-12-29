// Site videos. Each has an AV1 file (smaller, same picture) for browsers that play AV1 and the
// owner's original H.264 file for every other browser. Each video has its own watch page (`page`)
// with chapters and a transcript (video-transcripts.ts); the VideoObject schema and the video
// sitemap entries describe that page, because search engines only index a video where it is the
// main content.
export interface SiteVideo {
  name: string;
  description: string;
  av1: string;
  mp4: string;
  poster: string;
  thumbnail: string;
  captions: string;
  /** Show the captions track by default (when the owner asks for captions on). */
  captionsOn?: boolean;
  /** Edited from screenshots rather than one live screen recording: call it a walkthrough. */
  edited?: boolean;
  /** Watch page path, without slashes. */
  page: string;
  duration: string; // ISO 8601
  seconds: number;
  uploadDate: string;
}

export const videos = {
  walkthrough: {
    name: 'Walkthrough: from first call to live website',
    description:
      'A tour of the five-step process for a new website: discover, plan and design, build, launch and grow.',
    av1: '/videos/project-walkthrough-av1.mp4',
    mp4: '/videos/project-walkthrough.mp4',
    poster: '/videos/project-walkthrough-poster.webp',
    thumbnail: '/videos/project-walkthrough-poster.jpg',
    captions: '/videos/project-walkthrough.vtt',
    page: 'how-i-work/walkthrough-video',
    duration: 'PT2M27S',
    seconds: 147,
    uploadDate: '2026-12-23T00:00:00+00:00',
  },
  about: {
    name: 'Introduction from Stephen',
    description:
      'A short introduction from Oderinde Stephen, website designer and developer: who I am, who I help, how I work, what to expect and how to start.',
    av1: '/videos/about-stephen-av1.mp4',
    mp4: '/videos/about-stephen.mp4',
    poster: '/videos/about-stephen-poster.webp',
    thumbnail: '/videos/about-stephen-poster.jpg',
    captions: '/videos/about-stephen.vtt',
    page: 'about/introduction-video',
    duration: 'PT2M51S',
    seconds: 171,
    uploadDate: '2026-12-23T00:00:00+00:00',
  },
  emberlund: {
    name: 'Emberlund: a lighting store that opens in the dark',
    description:
      'A walkthrough of Emberlund, a concept lighting store designed and built by Oderinde Stephen: lamps that switch on, a 3D showroom, rooms you enter through a lamp and a product page where you change the light.',
    av1: '/videos/emberlund-walkthrough-av1.mp4',
    mp4: '/videos/emberlund-walkthrough.mp4',
    poster: '/videos/emberlund-walkthrough-poster.webp',
    thumbnail: '/videos/emberlund-walkthrough-poster.jpg',
    // The captions are part of the picture, so the page offers a transcript instead of a track.
    captions: '',
    page: 'case-studies/3d-ecommerce-website-example',
    duration: 'PT1M23S',
    seconds: 83,
    uploadDate: '2026-12-24T00:00:00+00:00',
  },
  wrackney: {
    name: 'Wrackney: a hotel where the sea comes up to your window',
    description:
      'A walkthrough of Wrackney, a concept hotel website on a tidal island designed and built by Oderinde Stephen: a tide you pull up the window, four rooms, an island on a table, the crossing and booking around the sea.',
    av1: '/videos/wrackney-walkthrough-av1.mp4',
    mp4: '/videos/wrackney-walkthrough.mp4',
    poster: '/videos/wrackney-walkthrough-poster.webp',
    thumbnail: '/videos/wrackney-walkthrough-poster.jpg',
    // The captions are part of the picture, so the page offers a transcript instead of a track.
    captions: '',
    page: 'case-studies/hotel-website-design-example',
    duration: 'PT1M21S',
    seconds: 81,
    uploadDate: '2026-12-24T00:00:00+00:00',
  },
  foldaway: {
    name: 'Foldaway: a restaurant inside a pop-up book',
    description:
      'A walkthrough of Foldaway, a concept restaurant website built as one paper pop-up book, designed and built by Oderinde Stephen: seasons, a menu that pops up on the table, a kitchen, a garden and booking a paper table.',
    av1: '/videos/foldaway-walkthrough-av1.mp4',
    mp4: '/videos/foldaway-walkthrough.mp4',
    poster: '/videos/foldaway-walkthrough-poster.webp',
    thumbnail: '/videos/foldaway-walkthrough-poster.jpg',
    // The captions are part of the picture, so the page offers a transcript instead of a track.
    captions: '',
    page: 'case-studies/restaurant-website-design-example',
    duration: 'PT1M10S',
    seconds: 70,
    uploadDate: '2026-12-24T00:00:00+00:00',
  },
  dropwise: {
    name: 'Dropwise: mix a perfume you can see',
    description:
      'A walkthrough of Dropwise, a concept perfume house website designed and built by Oderinde Stephen: three notes poured as glowing ink, a day of wearing it, twelve inks on a shelf, six ready-mixed perfumes and the mixing room.',
    av1: '/videos/dropwise-walkthrough-av1.mp4',
    mp4: '/videos/dropwise-walkthrough.mp4',
    poster: '/videos/dropwise-walkthrough-poster.webp',
    thumbnail: '/videos/dropwise-walkthrough-poster.jpg',
    // The captions are part of the picture, so the page offers a transcript instead of a track.
    captions: '',
    page: 'case-studies/perfume-website-design-example',
    duration: 'PT1M15S',
    seconds: 75,
    uploadDate: '2026-12-25T00:00:00+00:00',
  },
  wholehouse: {
    name: 'Wholehouse: ten business dashboards in one app',
    description:
      'A walkthrough of Wholehouse, a concept app with ten business dashboards designed and built by Oderinde Stephen: a hospital ward plan, a sales board, a record label, an online shop, a blog board, reports written as a sentence, search and dark colours.',
    av1: '/videos/wholehouse-walkthrough-av1.mp4',
    mp4: '/videos/wholehouse-walkthrough.mp4',
    poster: '/videos/wholehouse-walkthrough-poster.webp',
    thumbnail: '/videos/wholehouse-walkthrough-poster.jpg',
    // The captions are part of the picture, so the page offers a transcript instead of a track.
    captions: '',
    page: 'case-studies/dashboard-design-examples',
    duration: 'PT1M9S',
    seconds: 69,
    uploadDate: '2026-12-25T00:00:00+00:00',
  },
  hotfoot: {
    name: 'Hotfoot: a food delivery app you order from by spinning the table',
    description:
      'A walkthrough of Hotfoot, a concept food delivery web app designed and built by Oderinde Stephen: spin the table to choose a dish, a basket that works like a paper ticket, live rider tracking, an address picked on the map and deals you tear off.',
    av1: '/videos/hotfoot-walkthrough-av1.mp4',
    mp4: '/videos/hotfoot-walkthrough.mp4',
    poster: '/videos/hotfoot-walkthrough-poster.webp',
    thumbnail: '/videos/hotfoot-walkthrough-poster.jpg',
    // The spoken words are part of the picture, so the page offers a transcript instead of a track.
    captions: '',
    page: 'case-studies/food-delivery-app-design-example',
    duration: 'PT1M13S',
    seconds: 73,
    uploadDate: '2026-12-25T00:00:00+00:00',
  },
  otherhalf: {
    name: 'Otherhalf: a fashion app cut at the waist',
    description:
      'A walkthrough of Otherhalf, a concept fashion web app designed and built by Oderinde Stephen: swipe the top and the bottom on a 3D person until they match, choose a size for each half, turn the outfit in the studio, buy the pair and watch both halves meet at the door.',
    av1: '/videos/otherhalf-walkthrough-av1.mp4',
    mp4: '/videos/otherhalf-walkthrough.mp4',
    poster: '/videos/otherhalf-walkthrough-poster.webp',
    thumbnail: '/videos/otherhalf-walkthrough-poster.jpg',
    // The spoken words are part of the picture, so the page offers a transcript instead of a track.
    captions: '',
    page: 'case-studies/fashion-app-design-example',
    duration: 'PT1M3S',
    seconds: 63,
    uploadDate: '2026-12-25T00:00:00+00:00',
  },
  pearmain: {
    name: 'Pearmain: a dental website built in Squarespace',
    description:
      'A walkthrough of Pearmain, a concept dental website designed and built in Squarespace by Oderinde Stephen, edited from real screenshots: the pages in the Squarespace editor, the custom code behind the bitten photos, the worry picker with an answer, a time and a price, and the phone version.',
    av1: '/videos/pearmain-walkthrough-av1.mp4',
    mp4: '/videos/pearmain-walkthrough.mp4',
    poster: '/videos/pearmain-walkthrough-poster.webp',
    thumbnail: '/videos/pearmain-walkthrough-poster.jpg',
    captions: '/videos/pearmain-walkthrough.vtt',
    edited: true,
    page: 'case-studies/squarespace-dental-website-example',
    duration: 'PT1M',
    seconds: 60,
    uploadDate: '2026-12-26T00:00:00+00:00',
  },
  halfstorey: {
    name: 'Halfstorey: an architecture website you travel through by lift',
    description:
      'A walkthrough of Halfstorey, a concept architecture website designed and built in Squarespace by Oderinde Stephen, with the Squarespace scene edited from real screenshots: the standard header, form and footer, a lift for a menu, steel doors that open on the library, a stair picker and the phone version.',
    av1: '/videos/halfstorey-walkthrough-av1.mp4',
    mp4: '/videos/halfstorey-walkthrough.mp4',
    poster: '/videos/halfstorey-walkthrough-poster.webp',
    thumbnail: '/videos/halfstorey-walkthrough-poster.jpg',
    captions: '/videos/halfstorey-walkthrough.vtt',
    edited: true,
    page: 'case-studies/squarespace-architecture-website-example',
    duration: 'PT56S',
    seconds: 56,
    uploadDate: '2026-12-26T00:00:00+00:00',
  },
  plated: {
    name: 'Plated: a Wix catering website walkthrough',
    description:
      'A walkthrough of the Wix website Oderinde Stephen designed and built for Plated, a Southern catering company in Tallahassee, Florida: the home page, the service, about and FAQ pages, the quote form and the invoice payment form, and the phone layout.',
    av1: '/videos/plated-walkthrough-av1.mp4',
    mp4: '/videos/plated-walkthrough.mp4',
    poster: '/videos/plated-walkthrough-poster.webp',
    thumbnail: '/videos/plated-walkthrough-poster.jpg',
    captions: '/videos/plated-walkthrough.vtt',
    captionsOn: true,
    page: 'case-studies/wix-catering-website',
    duration: 'PT1M48S',
    seconds: 108,
    uploadDate: '2026-12-26T00:00:00+00:00',
  },
  aforesaid: {
    name: 'Aforesaid: a Squarespace law firm website walkthrough',
    description:
      'A walkthrough of Aforesaid, a concept law firm website Oderinde Stephen named, wrote, designed and built in Squarespace: red tape over legal wording, tape that tears away on scroll, plain words, fixed prices and the phone layout. The Squarespace scene is edited from real screenshots.',
    av1: '/videos/aforesaid-walkthrough-av1.mp4',
    mp4: '/videos/aforesaid-walkthrough.mp4',
    poster: '/videos/aforesaid-walkthrough-poster.webp',
    thumbnail: '/videos/aforesaid-walkthrough-poster.jpg',
    captions: '/videos/aforesaid-walkthrough.vtt',
    edited: true,
    page: 'case-studies/squarespace-law-firm-website-example',
    duration: 'PT58S',
    seconds: 58,
    uploadDate: '2026-12-26T00:00:00+00:00',
  },
  bakos: {
    name: 'M. E. Bakos: an author website redesign in Wix, walkthrough',
    description:
      'A walkthrough of the Wix redesign Oderinde Stephen made for cozy mystery author M. E. Bakos: the old pages, the new home page, a Books page with Amazon, Barnes & Noble and Kobo buttons for every book, the newsletter sign-up, the About and News pages and the phone layout.',
    av1: '/videos/bakos-walkthrough-av1.mp4',
    mp4: '/videos/bakos-walkthrough.mp4',
    poster: '/videos/bakos-walkthrough-poster.webp',
    thumbnail: '/videos/bakos-walkthrough-poster.jpg',
    captions: '/videos/bakos-walkthrough.vtt',
    page: 'case-studies/wix-author-website-redesign',
    duration: 'PT1M56S',
    seconds: 116,
    uploadDate: '2026-12-26T00:00:00+00:00',
  },
  elbowroom: {
    name: 'Elbow Room: a Squarespace Pilates website walkthrough',
    description:
      'A walkthrough of Elbow Room, a concept Pilates studio website Oderinde Stephen named, wrote, designed and built in Squarespace: a headline that breathes, a stretch that pushes the desk away, springs that clip onto the machine, the hundred counted as you scroll, classes shown as bars and the phone layout. The Squarespace scene is edited from real screenshots.',
    av1: '/videos/elbow-room-walkthrough-av1.mp4',
    mp4: '/videos/elbow-room-walkthrough.mp4',
    poster: '/videos/elbow-room-walkthrough-poster.webp',
    thumbnail: '/videos/elbow-room-walkthrough-poster.jpg',
    captions: '/videos/elbow-room-walkthrough.vtt',
    edited: true,
    page: 'case-studies/squarespace-pilates-website-example',
    duration: 'PT56S',
    seconds: 56,
    uploadDate: '2026-12-26T00:00:00+00:00',
  },
  meanwhile: {
    name: 'Meanwhile: a Squarespace wedding photography website walkthrough',
    description:
      'A walkthrough of Meanwhile, a concept wedding photography website Oderinde Stephen named, wrote, designed and built in Squarespace: a shutter that opens on what the couple missed, two reels on one clock, red rings around the keepers, a price list whose sky changes with the hours and the phone layout. The Squarespace scene is edited from real screenshots.',
    av1: '/videos/meanwhile-walkthrough-av1.mp4',
    mp4: '/videos/meanwhile-walkthrough.mp4',
    poster: '/videos/meanwhile-walkthrough-poster.webp',
    thumbnail: '/videos/meanwhile-walkthrough-poster.jpg',
    captions: '/videos/meanwhile-walkthrough.vtt',
    edited: true,
    page: 'case-studies/squarespace-wedding-photography-website-example',
    duration: 'PT51S',
    seconds: 51,
    uploadDate: '2026-12-28T00:00:00+00:00',
  },
  thud: {
    name: 'Thud: a Squarespace building company website walkthrough',
    description:
      'A walkthrough of Thud, a concept building company website Oderinde Stephen named, wrote, designed and built in Squarespace: a brick wall visitors knock down, nine weeks of work in one scroll, a dust forecast with prices, a heading that settles level and the phone layout. The Squarespace scene is edited from real screenshots.',
    av1: '/videos/thud-walkthrough-av1.mp4',
    mp4: '/videos/thud-walkthrough.mp4',
    poster: '/videos/thud-walkthrough-poster.webp',
    thumbnail: '/videos/thud-walkthrough-poster.jpg',
    captions: '/videos/thud-walkthrough.vtt',
    edited: true,
    page: 'case-studies/squarespace-building-company-website-example',
    duration: 'PT50S',
    seconds: 50,
    uploadDate: '2026-12-29T00:00:00+00:00',
  },
} satisfies Record<string, SiteVideo>;

export type VideoKey = keyof typeof videos;

/** The video whose watch page is at `path`, if any. */
export const videoForPage = (path: string) =>
  (Object.keys(videos) as VideoKey[]).find((key) => videos[key].page === path);

/** AV1 source type: browsers that cannot play it fall through to the H.264 file. */
export const av1Type = 'video/mp4; codecs="av01.0.08M.08, mp4a.40.2"';
