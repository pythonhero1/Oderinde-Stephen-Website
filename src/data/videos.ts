// Site videos. Each has an AV1 file (about 40% smaller, same picture) for browsers that play
// AV1 and the owner's original H.264 file for every other browser. The same details feed the
// video player and the VideoObject schema, so the two always agree.
export interface SiteVideo {
  name: string;
  description: string;
  av1: string;
  mp4: string;
  poster: string;
  thumbnail: string;
  duration: string; // ISO 8601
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
    duration: 'PT2M27S',
    uploadDate: '2026-12-23',
  },
  about: {
    name: 'Introduction from Stephen',
    description:
      'A short introduction from Oderinde Stephen, website designer and developer: who I am, who I help, how I work, what to expect and how to start.',
    av1: '/videos/about-stephen-av1.mp4',
    mp4: '/videos/about-stephen.mp4',
    poster: '/videos/about-stephen-poster.webp',
    thumbnail: '/videos/about-stephen-poster.jpg',
    duration: 'PT2M51S',
    uploadDate: '2026-12-23',
  },
} satisfies Record<string, SiteVideo>;

export type VideoKey = keyof typeof videos;

// Pages that show each video.
export const pageVideos: Record<string, VideoKey> = {
  '': 'walkthrough',
  'how-i-work': 'walkthrough',
  about: 'about',
};
