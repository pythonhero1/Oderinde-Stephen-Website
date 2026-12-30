---
title: 'How to Find Out What CMS a Website Uses (and What It Is Built With)'
slug: 'how-to-find-out-what-cms-a-website-uses'
description: 'Four ways to find out what CMS or platform a website is built with: a free CMS detector, the page source, the generator tag and response headers, plus how to tell if a site is WordPress, its version and theme.'
category: 'Design and Development'
readingTime: 7
image: how-to-find-out-what-cms-a-website-uses-editorial.webp
imageAlt: 'What CMS does it use: a magnifying glass over an architecture website revealing its CMS, theme and platform layers and code.'
socialImage: /images/blog/how-to-find-out-what-cms-a-website-uses.jpg
socialImageAlt: 'What CMS does it use: a magnifying glass over an architecture website revealing its CMS, theme and platform layers and code.'
published: '2026-12-21'
updated: '2026-12-21'
draft: false
seoTitle: 'What CMS Is This Website Using? 4 Ways to Find Out (Free)'
summary: 'The quickest way to see what CMS a website uses is a free CMS detector. To check by hand, view the page source and look for a generator tag and platform file paths such as /wp-content/ or cdn.shopify.com.'
related:
  - wordpress-vs-shopify-vs-wix-which-platform-fits-your-business
  - what-moves-wix-to-wordpress
  - who-should-own-your-website-accounts
---

**Short answer:** the fastest way to find out what CMS a website uses is to paste its address into a free [CMS detector](/website-technology-detector/). It reads the page's public code and shows the platform, store, page builder, analytics and hosting, with the evidence for each match. To check by hand, open the page source (Ctrl+U, or Cmd+Option+U on a Mac) and search for **generator** and for platform file paths such as **/wp-content/** (WordPress) or **cdn.shopify.com** (Shopify).

A CMS (content management system) is the software a website is built and edited with, such as WordPress, Shopify, Wix, Squarespace or Webflow. Knowing which one a site uses helps when you are choosing a platform for your own business, researching a competitor, quoting for work on someone else's site or planning a move to a new platform.

<figure class="tm-youtube">
  <iframe src="https://www.youtube-nocookie.com/embed/00K0rJLMrvE" srcdoc="<style>*{margin:0;padding:0}html,body,a{display:block;height:100%;overflow:hidden;background:#0f172a}a{background:url(/images/blog/how-to-find-out-what-cms-a-website-uses-video.webp) center/cover}span{position:absolute;inset:0;margin:auto;width:68px;height:48px;border-radius:14px;background:#ff0033;box-shadow:0 6px 24px rgba(0,0,0,.35)}span::after{content:'';position:absolute;left:27px;top:14px;border-style:solid;border-width:10px 0 10px 17px;border-color:transparent transparent transparent #fff}a:hover span{background:#cc0029}</style><a href='https://www.youtube-nocookie.com/embed/00K0rJLMrvE?autoplay=1' aria-label='Play the video: How to Find Out What CMS a Website Is Using (4 Free Ways). Thumbnail: a magnifying glass showing a fingerprint over a website and its code.'><span></span></a>" title="How to Find Out What CMS a Website Is Using (4 Free Ways)" width="560" height="315" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
  <figcaption>Watch: the four free ways to find out what CMS a website uses, step by step.</figcaption>
</figure>

## 1. Use a free CMS detector

A CMS detector, sometimes called a website technology checker, does the detective work for you. Enter the address, run the check and read the report.

My free [website technology detector](/website-technology-detector/) fetches the page once and checks its HTML and response headers against more than 110 signatures. The report shows:

- **The platform it is built with**, such as WordPress, Shopify, Wix, Squarespace, Webflow, Framer, Drupal, Joomla or a headless CMS such as Contentful or Sanity.
- **The store, page builder and framework**, such as WooCommerce, Elementor, Divi, Next.js or Astro.
- **The wider tech stack**: analytics and tracking tags, marketing and chat tools, payment scripts, cookie consent tools, fonts, hosting and the CDN.
- **The evidence** behind each result, with the matched text and how strong it is.
- **Quick SEO, AI-readiness and security checks** for the page, which you can download as a CSV.

Every detector only sees what a public page shows, so treat the result as strong evidence, not proof. If a site hides its traces, no tool can name the platform with certainty.

## 2. View the page source

Every platform leaves fingerprints in the files a page loads. To see them:

1. Open the website in your browser.
2. Right-click and choose **View page source**, or press Ctrl+U (Cmd+Option+U on a Mac).
3. Press Ctrl+F (Cmd+F) and search for the signs below.

| Platform    | Search the source for                 |
| ----------- | ------------------------------------- |
| WordPress   | `/wp-content/` or `/wp-includes/`     |
| WooCommerce | `/plugins/woocommerce/`               |
| Shopify     | `cdn.shopify.com` or `Shopify.theme`  |
| Wix         | `static.wixstatic.com`                |
| Squarespace | `static1.squarespace.com`             |
| Webflow     | `data-wf-site` or `website-files.com` |
| Framer      | `framerusercontent.com`               |
| Drupal      | `drupalSettings`                      |
| Next.js     | `/_next/static/`                      |

The download above lists more platforms and how reliable each sign is.

## 3. Look for the generator tag

Many platforms announce themselves in a meta tag near the top of the page. Search the source for **generator**. You may find lines such as:

- `<meta name="generator" content="WordPress 6.7">`
- `<meta name="generator" content="Joomla! - Open Source Content Management">`
- `<meta name="generator" content="Ghost 5.0">`

A generator tag is reliable when it is there, but many sites remove it for security, so a missing tag does not rule anything out.

## 4. Check the response headers

Some hosts and frameworks name themselves in the HTTP response headers, which you will not see in the page source. Open your browser's developer tools (F12), go to the **Network** tab, reload the page and select the first request. Look at the response headers for clues such as:

- `x-powered-by: PHP/8.2` (a PHP site, often WordPress)
- `x-kinsta-cache` (Kinsta hosting) or `wpe-backend` (WP Engine)
- `x-vercel-id` (Vercel) or `x-nf-request-id` (Netlify)

The detector reads these headers for you and lists them under Hosting, Server software and Network.

## How to tell if a website is WordPress

WordPress powers a large share of the web, so it is the most common answer to "what CMS is this site". Three quick checks:

- **Search the source for /wp-content/.** WordPress loads its theme and plugin files from this folder, so it is the most reliable sign.
- **Look for /wp-json/.** Many WordPress sites link to their REST API in the page head.
- **Try the detector.** It confirms WordPress and also lists the theme, plugins and page builder.

### How to check the WordPress version

Search the source for `content="WordPress`. If the site publishes its version, it appears there, for example WordPress 6.7. Core files may also carry a `?ver=` number. Many security plugins remove the version, which is good practice, so do not worry if you cannot find it. If it is your own site, the version shows at the bottom of the WordPress dashboard.

### How to find which WordPress theme a site is using

Search the source for `/wp-content/themes/`. The folder name straight after it is the theme, for example `/wp-content/themes/astra/` means Astra. A child theme shows under its own folder name, and some developers rename the folder, so the name may not match a theme you can buy. The plugins work the same way under `/wp-content/plugins/`.

## Why you sometimes cannot tell

A detector or a manual check can come up empty when:

- **The site is custom-built** on a framework without a CMS, or with a headless CMS that leaves no trace on the page.
- **The traces are hidden.** Generator tags removed, files renamed or served from a neutral CDN.
- **The content loads with JavaScript.** The server sends a nearly empty page and a script builds it in the browser, so the first HTML has few clues.
- **The site blocks automated checks**, or the page sits behind a login or a security challenge.

In those cases, try another page on the site (a blog post or the shop often shows more), or check the footer for a credit.

## Who built this website?

The platform tells you how a site was built, not who built it. To find the person or agency, check the footer for a "Website by" or "Designed by" credit, search the page source for an agency name in comments or the theme folder, or look up the site's case study on the agency's own portfolio. If there is no credit, contacting the business is usually the quickest route.

## What to do with the answer

Once you know what a site is built with, you can make better decisions:

- **Choosing a platform for your own site?** Compare the options in [WordPress vs Shopify vs Wix](/wordpress-vs-shopify-vs-wix-which-platform-fits-your-business/).
- **Planning to move platforms?** See [what moves from Wix to WordPress](/what-moves-wix-to-wordpress/) or my [website migration service](/website-migration/).
- **Need work on a site?** I build and look after [WordPress](/platforms/wordpress/), [Shopify](/platforms/shopify/), [Webflow](/platforms/webflow/) and [Framer](/platforms/framer/) sites.

[Run a free check with the website technology detector](/website-technology-detector/), or [get a free proposal](/proposal/) if you would like help with what you find.
