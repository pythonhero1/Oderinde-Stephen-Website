import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    description: z.string().min(20),
    category: z.string().min(1),
    readingTime: z.number().int().positive(),
    image: z.string().min(1),
    imageAlt: z.string().min(1),
    updated: z.coerce.date().optional(),
    // The original publication date. The homepage's Latest Insights orders by this, so
    // updating an older article never pushes a newer one off the homepage.
    published: z.coerce.date(),
    draft: z.boolean().default(false),
    // Optional, per article. seoTitle: the search and social title when it should differ from
    // the visible headline. seoDescription: the same for the search snippet. summary: the visible intro under the headline (defaults to the
    // description). socialImage: a 1200 × 630
    // image in public/ for link previews (defaults to the site-wide preview).
    seoTitle: z.string().min(1).optional(),
    seoDescription: z.string().min(70).max(165).optional(),
    summary: z.string().min(20).optional(),
    socialImage: z
      .string()
      .regex(/^\/[^\s]+\.(?:jpe?g|png|webp)$/)
      .optional(),
    socialImageAlt: z.string().min(1).optional(),
    // Optional: up to three article slugs for the related cards. Without it the cards show
    // the most recently updated articles.
    related: z
      .array(z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/))
      .max(3)
      .optional(),
  }),
});

export const collections = { blog };
