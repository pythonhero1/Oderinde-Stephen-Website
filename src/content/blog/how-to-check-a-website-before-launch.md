---
title: 'How to Check a Website Before Launch With One Free Command'
slug: 'how-to-check-a-website-before-launch'
description: 'Run one free command on your built website to find staging addresses, hidden pages, broken links and missing security headers before visitors do. Includes the results from my own 284-page site.'
seoDescription: 'Check a website before launch with one free command: find staging addresses, hidden pages, broken links, weak titles and missing security headers.'
category: 'Design and Development'
readingTime: 5
image: how-to-check-a-website-before-launch-editorial.webp
imageAlt: 'Paper-craft illustration of a laptop showing a pre-launch report with checks for broken links, search indexing, staging addresses, page titles and security headers, beside a magnifying glass, a notepad and a pen'
published: '2026-12-25'
updated: '2026-12-25'
draft: false
seoTitle: 'How to Check a Website Before Launch: Free Pre-Launch Audit'
summary: 'Build your site, then run npx prelaunch-audit on the output folder. It reads every page and lists the launch mistakes that are easy to miss, such as a forgotten noindex tag or a canonical link to the staging site.'
related:
  - how-to-test-website-redirects-before-deployment
  - first-72-hours-after-website-launch
  - what-should-an-enterprise-website-launch-rehearsal-cover
---

**Short answer:** build your website, then run `npx prelaunch-audit dist --site https://example.com` with your own folder and address. It reads every page in the build and lists broken internal links, pages hidden from search, leftover staging addresses, weak titles and missing security headers. It is free, open source and needs Node.js 20 or newer.

Most launch problems are not hard to fix. They are hard to notice. A canonical link that still points to the staging site looks the same in a browser as a correct one. So does a page that tells Google to stay away. Clicking around a few pages will not find them, and on a large site nobody opens every page.

That is why I made [prelaunch-audit](https://github.com/pythonhero1/prelaunch-audit), a small command-line tool that opens every page for you.

## What it looks for

| Area             | Examples of what it finds                                                                                       |
| ---------------- | --------------------------------------------------------------------------------------------------------------- |
| Launch mistakes  | Staging addresses in canonical tags or the sitemap, `noindex` tags, broken internal links, leftover filler text |
| Search basics    | Missing, very long or repeated titles and descriptions, invalid structured data, missing social sharing tags    |
| Page basics      | No main heading, no language set, no mobile viewport, images without an `alt` attribute                         |
| Site files       | A missing sitemap or 404 page, or a `robots.txt` that blocks search engines or AI crawlers                      |
| Security headers | HSTS, Content Security Policy, clickjacking protection and others, read from a Cloudflare Pages or Netlify file |

## How to run it

1. Build your site as you normally would, for example with `npm run build`.
2. Find the output folder. In Astro it is usually `dist`, in Hugo `public`, in Eleventy `_site` and in a Next.js static export `out`.
3. Run the check, using your live address:

```sh
npx prelaunch-audit dist --site https://example.com
```

The report groups results by problem, so one mistake in a template reads as one line and not as hundreds. Fix the lines marked **FAIL** first, because those can stop people or search engines from using a page. Lines marked **WARN** are worth a look, but some may be deliberate. A thank-you page, for example, is often hidden from search on purpose.

If your site is not a folder of files, as with WordPress, Shopify or Wix, you can check one live page at a time:

```sh
npx prelaunch-audit https://example.com
```

## What it found on my own site

I ran it on this website before sharing it. The build had 284 pages and the check took about five seconds. It found no failures and 75 warnings:

1. **63 descriptions** outside the length I aim for. All but one were too long, so search results could cut them short.
2. **7 titles** that were slightly too long.
3. **3 missing security headers**: HSTS, a Content Security Policy and clickjacking protection.
4. **2 preview buttons** that started with an empty link.

None of these showed up in normal browsing. After the fixes, the same check reported no failures and no warnings.

The first run also taught me something about the tool. It said almost every page was hidden from search, which was wrong. My hosting file hides only the preview addresses, and the tool had applied that rule to the whole site. I corrected it and added a test so it does not come back. If a report surprises you, check the page before you change it.

## Run it before every launch

A check you have to remember is a check you will skip. If you build with GitHub Actions, add it after the build step and a failure will stop the launch:

```yaml
- run: npm run build
- run: npx prelaunch-audit dist --site https://example.com
```

Three options help it fit your project:

1. `--ignore` skips a check you do not need, such as `--ignore ai-crawlers`.
2. `--exclude` skips a part of the site, such as `--exclude /api`.
3. `--fail-on warn` makes it stricter, so warnings stop the launch too.

## What it cannot tell you

The tool reads HTML files. It does not run JavaScript, so content added in the browser is not seen. It does not check links to other websites, submit your forms or judge whether your page makes sense to a customer. Title and description lengths are guidelines, not rules from Google.

You still need to send a test enquiry, open the site on a real phone and [test your redirects](/how-to-test-website-redirects-before-deployment/). After the site is live, follow the plan for the [first 72 hours](/first-72-hours-after-website-launch/).

## Help make it better

The code is on [GitHub](https://github.com/pythonhero1/prelaunch-audit) under the MIT license, so you can use it in client work. If it reports something that is not a problem, [open an issue](https://github.com/pythonhero1/prelaunch-audit/issues) with a small piece of the HTML. False alarms on real sites are the most useful reports I can get.

Would you prefer someone else to handle the launch? See my [website migration service](/website-migration/) or [get a free proposal](/proposal/).
