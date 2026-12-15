# Oderinde Stephen — Astro portfolio

A static Astro website hosted on Cloudflare Pages. Pages use native Astro components, blog posts use Astro content collections and Markdown, and enquiries go to the verified Formspree endpoint. There is no WordPress backend, theme runtime, jQuery or client-side framework.

## Start locally

Use Node.js 22.23.4 or newer.

```sh
npm ci
npm run dev
```

## Project structure

| Location                       | Purpose                                                   |
| ------------------------------ | --------------------------------------------------------- |
| `src/content/pages/*.astro`    | Editable pages and project case studies                   |
| `src/content/pages.json`       | Page addresses, titles, descriptions and theme selection  |
| `src/content/blog/*.md`        | Blog articles and draft status                            |
| `src/content.config.ts`        | Validation rules for article metadata                     |
| `src/components/content/`      | Shared headings, text, buttons, columns, images and FAQs  |
| `src/components/site/`         | Navigation, footer, contact form and search metadata      |
| `src/layouts/SiteLayout.astro` | Shared page document and site shell                       |
| `src/styles/`                  | Local design styles, layout rules and named design tokens |
| `src/assets/images/`           | Source images optimized by Astro at build time            |
| `public/images/`               | Static backgrounds, SVGs and animated images              |
| `public/fonts/`                | Locally hosted fonts and small icon subsets               |
| `src/scripts/ui.ts`            | Dependency-free menu, FAQ and workspace-demo interactions |
| `src/scripts/effects.ts`       | Search and visual effects, loaded after the page          |

The page structures, typography and colors retain the saved design. The previous exported HTML document assembly, generated configuration, vendor scripts, plugin folders and builder metadata have been removed. Some original content sections are still unfinished and marked for review.

## Edit a page

Edit the corresponding `.astro` file in `src/content/pages/`. Pages use the shared design in `src/styles/rx.css` (classes starting with `rx-`), `SectionHead`, `PageCta` and `ResponsiveImage`. Case-study text lives in `src/data/case-studies/` and is laid out by `CaseStudyPage`. Update the page's title and search description in `src/content/pages.json`.

Header, footer, search and sitemap links live in `src/data/navigation.ts`. Service page text lives in `src/data/service-pages.ts` and `src/data/more-services.ts`. The footer and contact form are their own components. Public profile links and the production origin are in `src/config/site.json`; existing page links use those configured destinations.

## Add a page

1. Create a component in `src/content/pages/`, for example `MyPage.astro`.
2. Add a record to `src/content/pages.json` with a unique `path`, `title`, `description`, `type: "page"`, `component: "MyPage"` and the same `bodyClass` as the Insights page.
3. Add a navigation link if the page should appear in the menu.

The page is generated automatically and included in the sitemap. For styles only this page needs, import a stylesheet from `src/styles/sections/` with `?url` and link it in the component, as the existing pages do.

After each build, `scripts/optimise-css.mjs` joins the global stylesheets into one file per page group (`article`, `service`, `home` or `page`, chosen in `src/pages/[...path].astro`). Each file keeps only the shared rules its pages can use, in their original order. A class that only scripts add must appear as a whole word in the script, or start with `is-` or `has-`, to keep its styles.

## Write an article

```sh
npm run new:post -- "Your article title"
```

This creates a Markdown draft in `src/content/blog/`. Edit the title, description and content, then change `draft: true` to `draft: false` to publish it. Keep each slug unique. Astro validates the metadata, renders the article, and updates Insights and the sitemap.

Use `## Heading`, `**bold**`, `[link text](https://example.com)` and ordinary Markdown lists. Save a blog image in `public/images/` and reference it as `![Description](/images/my-image.avif)`. For existing page images, add the source to `src/assets/images/` and use `ResponsiveImage`; Astro generates appropriately sized WebP/AVIF versions and reserves their dimensions.

## SEO, reviews and AI search

- **Search titles and descriptions**: in `src/content/pages.json`, `seoTitle` and `seoDescription` change only what search results show; `title` and `description` stay as the visible text. Keep titles under about 60 characters and descriptions between 110 and 160.
- **Structured data**: `src/components/site/SEO.astro` publishes one connected schema.org graph (person, business, website, page, breadcrumb, plus service, guide, article and FAQ details where they exist). Profile links come from `sameAs` in `src/data/reviews.ts`.
- **Client reviews**: `src/data/reviews.ts` holds the client quotes and review profiles used on the testimonials, service, guide and location pages. Add only real, documented feedback; never invent quotes, ratings or review counts.
- **Trust sections**: `src/components/trust/` contains the shared “At a glance” summary, client feedback, relevant work, “Who you will work with” and booking steps used on service and platform pages.
- **AI assistants**: `/llms.txt` is generated from the page data. `/robots.txt` welcomes search and AI crawlers once `indexable` is `true` in `src/config/site.json` (the preview stays `noindex`).
- **Location pages**: add a city in `src/data/locations.ts`. Each published entry becomes `/website-developer-<city>/` with its own sitemap, `llms.txt` and schema entries. Write genuinely local copy for every city and keep `draft: true` until it is reviewed.

## Prices

All starting prices live in `src/data/pricing.ts`: the price, what it includes, the pages or products included and the price of each extra. Change a number there and it updates the pricing page, the home and business-page pricing sections, the estimator and price list on every service and guide page, the structured data and `llms.txt`. Prices are starting estimates; the final price is confirmed in a written quotation.

## Contact delivery

`src/config/contact.json` contains the verified Formspree endpoint. It delivers enquiries to `Contact@oderindestephen.com`. The form uses native HTML validation, accessible field labels and direct submission to Formspree. No website server or database processes the message.

## Performance

- Static pages and metadata are generated during the build.
- No jQuery, theme scripts, plugin scripts, hydration framework or exported document parser is shipped.
- A small browser script handles the menu, FAQs and the optional workspace illustration.
- Images use responsive sizes; below-the-fold images load lazily.
- Fonts are hosted locally; icon fonts contain only the characters the site uses.
- The main Inter font file is preloaded so text renders in its final font sooner.
- `public/_headers` sets Cloudflare caching: hashed build files and fonts for a year, images and animations for 30 days.
- Build output is checked for unused assets, missing links, legacy dependencies and payload budgets.

`reports/performance.json` records the current homepage payload. `reports/performance-before.json` records the starting export for comparison. These measure file sizes; they are not Lighthouse scores or guarantees of network load time.

## Check and publish

```sh
npm run format:check
npm test
npm run validate
npm run deploy:preview
```

`npm test` builds first and tests the generated pages, content preservation, contact form, blog, FAQs and draft creation. The build generates optimized images and removes unreferenced generated assets. Its first image optimization pass takes longer; subsequent builds reuse the image cache. `npm run validate` audits internal links and local assets, then enforces the homepage budgets of 30 KB compressed HTML, 40 KB compressed stylesheets and 8 KB browser JavaScript.

For a single publishing command, `npm run deploy:preview` runs the build/tests and validation before deploying. Cloudflare CLI authentication is required. It updates the existing review project at https://oderinde-stephen-preview.pages.dev and does not change `oderindestephen.com`.

Source repository: https://github.com/pythonhero1/Oderinde-Stephen-Website. The GitHub Actions workflow at `.github/workflows/deploy-cloudflare-pages.yml` builds, tests, validates and deploys each push to `main` to the existing Direct Upload preview project. It requires the repository secrets `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`. The local `npm run deploy:preview` command remains available as a manual fallback.

The review build remains excluded from indexing through `src/config/site.json`. Enable indexing only with the approved main-domain launch. Existing WordPress installations and private migration backups are separate from this source and are not used by the site. Traffic analytics are not configured yet.

### Display and language preferences

The header provides light/dark mode and English, German, Italian, Spanish and French language choices. Light is the default. Choices are remembered on the visitor's device. Translation loads only after selection; the original English content, URLs, metadata and structured data remain the source for SEO. Automatically translated copy should be reviewed before relying on exact wording; this feature does not create separate indexed language pages.

Automatic translation uses Cloudflare Workers AI (`@cf/meta/m2m100-1.2b`) through the Pages `AI` binding in `wrangler.jsonc`. `npm run build` generates an allowlist of published text in `.generated/translation-strings.json`. The endpoint accepts only these keys, never contact form entries. Translated phrases are cached at the edge. If the free daily allowance is exhausted or the service fails, visitors see the original English with an explanatory message. No paid plan was enabled. The website and Formspree form work independently of translation.

Use `npm run build` before deploying or running the Pages Functions locally. Astro's development server supports theme testing; use `wrangler pages dev dist` for the translation function (the AI binding executes remotely). Production deploys use the existing `npm run deploy:preview` command.
