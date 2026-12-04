import site from '../config/site.json';

// Search and AI assistant crawlers that are welcome once the site is indexable, so the
// pages can appear in search results and be cited in AI answers.
const aiCrawlers = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
];

export function GET() {
  const body = site.indexable
    ? [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        '',
        ...aiCrawlers.flatMap((agent) => [
          `User-agent: ${agent}`,
          'Allow: /',
          'Disallow: /api/',
          '',
        ]),
        `Sitemap: ${site.origin}/sitemap.xml`,
        '',
      ]
    : ['User-agent: *', 'Disallow: /', `Sitemap: ${site.origin}/sitemap.xml`, ''];
  return new Response(body.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
