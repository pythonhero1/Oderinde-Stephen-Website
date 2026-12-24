import { getCollection } from 'astro:content';
import pages from '../content/pages.json';
import site from '../config/site.json';
import { locationManifest } from '../data/locations';
import { videos, videoForPage } from '../data/videos';

const xml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Video sitemap entry for a video's watch page.
const videoEntry = (path: string) => {
  const key = videoForPage(path);
  if (!key) return '';
  const clip = videos[key];
  return `<video:video><video:thumbnail_loc>${site.origin}${clip.thumbnail}</video:thumbnail_loc><video:title>${xml(clip.name)}</video:title><video:description>${xml(clip.description)}</video:description><video:content_loc>${site.origin}${clip.mp4}</video:content_loc><video:duration>${clip.seconds}</video:duration><video:publication_date>${clip.uploadDate}</video:publication_date></video:video>`;
};

export async function GET() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const entries = [
    ...[...pages, ...locationManifest].map((page) => ({ path: page.path, updated: page.updated })),
    ...posts.map((post) => ({
      path: post.data.slug,
      updated: post.data.updated?.toISOString().slice(0, 10),
    })),
  ];
  const urls = entries
    .map(
      (page) =>
        `<url><loc>${site.origin}/${page.path ? `${page.path}/` : ''}</loc>${page.updated ? `<lastmod>${page.updated}</lastmod>` : ''}${videoEntry(page.path)}</url>`,
    )
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
