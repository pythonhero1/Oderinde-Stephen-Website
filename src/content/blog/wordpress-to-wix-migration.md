---
title: 'Moving From WordPress to Wix: What Transfers, What Must Be Rebuilt'
slug: 'wordpress-to-wix-migration'
description: 'Plan a WordPress to Wix move with a sample URL map. Check blog imports, attachments, forms, store data and business email before switching your domain.'
category: 'Website Migration'
readingTime: 6
image: wordpress-to-wix-migration-photo-editorial.webp
imageAlt: 'WordPress to Wix: a travel website moving from WordPress to Wix, with content, images and URLs feeding a migration plan.'
socialImage: /images/blog/wordpress-to-wix-migration.jpg
socialImageAlt: 'WordPress to Wix: a travel website moving from WordPress to Wix, with content, images and URLs feeding a migration plan.'
published: '2026-12-13'
draft: false
seoTitle: 'WordPress to Wix Migration Checklist | What Transfers'
summary: 'Follow one post, one service page and one download through the move before importing the full archive.'
updated: '2026-12-16'
related:
  - wix-website-maintenance-checklist
  - how-to-test-website-redirects-before-deployment
  - wix-studio-vs-wix-headless
---

Moving from WordPress to Wix usually happens for one reason: the business wants a website it can edit without worrying about hosting, plugin updates or security patches. Wix handles all three. The move itself is not a one-click transfer, though. WordPress and Wix store pages, designs and features in completely different ways, so most of the website is rebuilt in Wix while the content, images and search value are carried across.

This guide explains what transfers, what has to be rebuilt and how to switch without losing the visitors who find you through Google.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">WordPress to Wix migration map</p>
  <p class="tm-download__meta">CSV · 5 columns · 5 example rows</p>
  <p class="tm-download__note">Replace the fictional examples with your own data. Check any totals after editing.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/wordpress-wix-map.csv" download="wordpress-wix-map.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the wordpress to wix migration map</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Can you migrate a WordPress site to Wix?

Yes, but not automatically. There is no tool that recreates a WordPress site, with its theme, plugins and settings, inside Wix. A WordPress to Wix migration is a rebuild with a content transfer:

- **Content moves**: page text, blog posts, images, documents and SEO titles and descriptions.
- **Design is rebuilt**: the WordPress theme or page builder layout is recreated with Wix or Wix Studio sections.
- **Features are replaced**: each plugin is matched to a Wix app, a built-in Wix feature or a small piece of custom code.
- **Search value is protected**: every old address is redirected to its new Wix page.

## What transfers from WordPress to Wix

| WordPress item              | How it moves to Wix                                                       |
| --------------------------- | ------------------------------------------------------------------------- |
| Blog posts                  | Wix offers an importer for WordPress posts; test it and review formatting |
| Pages                       | Rebuilt in the Wix editor; text and images copied across                  |
| Images and files            | Uploaded to the Wix Media Manager                                         |
| SEO titles and descriptions | Copied into each page’s Wix SEO settings                                  |
| WooCommerce products        | Adapt the CSV to the Wix Stores template and verify variants              |
| Contact forms               | Rebuilt with Wix Forms                                                    |
| Bookings or events          | Rebuilt with Wix Bookings or Wix Events                                   |
| Members and logins          | Recreated; members usually set a new password                             |
| Custom plugins              | Replaced with a Wix app or custom code, or the workflow is redesigned     |

Wix’s blog importer is the main shortcut. Check Wix’s current help article for what it brings across, then review a few imported posts for broken formatting, missing images and internal links that still point to the old WordPress addresses.

### What does the Wix Blog importer leave behind?

Wix’s [WordPress import guide](https://support.wix.com/en/article/wix-blog-importing-blog-posts-from-wordpress-to-the-wix-blog) lists text, images, video, original publication dates, alt text and categories among the items it brings across. Author names, tags, forms, custom plugins, manually inserted code and PDF attachments need separate attention. The documented limit is 5,000 posts per import, with multiple XML batches available for larger archives.

Try a post containing an author credit, a photograph and a downloadable care sheet. Open the imported post and follow the download. If it still opens from the old server, the link works today but may fail as soon as the hosting ends. Upload the approved document, update the link and check whether customers have bookmarked the old file address.

For products, map the export to the [Wix Stores import format](https://support.wix.com/en/article/wix-stores-importing-products-to-wix-stores). Verify a product with variants before importing the rest. Keep order history and customer access as separate decisions.

## What must be rebuilt

Plan time for the parts that never transfer:

1. **The design.** Rebuild the layout on desktop, tablet and mobile. This is a good moment to fix anything that did not work on the old site.
2. **Plugins.** List every active plugin and what it actually does for the business. Many disappear because Wix covers them already: security, caching, backups, SEO basics and image optimisation.
3. **Forms and automations.** Each form needs rebuilding, along with where its submissions go and any automatic emails.
4. **Custom code and integrations.** Tracking scripts, CRM connections and payment setups are added again with Wix’s tools and tested.

## How to keep your Google rankings when moving to Wix

Keep working addresses wherever the new structure allows. Blog posts on Wix, for example, use a different address pattern from WordPress by default. Changed paths can leave visitors on error pages. Redirects help search engines discover replacements, although rankings can fluctuate.

1. **Export a list of every WordPress URL.** Use the sitemap, Google Search Console’s page report and any analytics data. Mark the pages that bring visitors.
2. **Match each old URL to its new Wix page.** Use the closest equivalent, not the homepage.
3. **Add 301 redirects in Wix’s URL Redirect Manager.** It accepts redirects one by one or as a bulk import.
4. **Copy titles, descriptions and headings.** Keep what worked; change what did not.
5. **After launch, submit the new sitemap in Search Console** and watch the page report for errors over the following weeks.

For more on why addresses matter, see [how to test website redirects before deployment](/how-to-test-website-redirects-before-deployment/).

### Write one row for every important address

Keep an unchanged service page at `/services/` if your setup allows it. If `/blog/care/` becomes `/post/care/`, send the old path directly to the published article. Verify the destination rather than assuming an imported title determines the URL. Follow [Google’s site move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) when addresses change.

Just before the switch, capture edits and transactions since the first export. Assign someone to check incoming and outgoing business email, and another person to reconcile enquiries. Keep the previous hosting available until those checks and the [first launch checks](/first-72-hours-after-website-launch/) are complete. A [Wix Headless project](/wix-studio-vs-wix-headless/) has its own development workflow. Confirm which route your quote covers.

## How to switch the domain to Wix

Build and test the whole Wix site on its free Wix address first. When it is ready, connect your domain, either by pointing it to Wix or transferring it. Before you change anything, write down the existing DNS records, especially the email (MX) records, so email keeps working after the switch. Check [who controls your business domain](/who-controls-my-business-domain/) if you are not sure where it is registered.

## Is moving from WordPress to Wix the right choice?

Wix is a good fit when the team wants to edit the website without technical help, the features the business needs exist as Wix apps, and nobody wants to manage hosting or updates. Stay on WordPress, or improve the current site, when you rely on plugins with no Wix equivalent, need full control of hosting and code, or publish large amounts of structured content.

If the real problem is an outdated design or a slow site, [improving the website without rebuilding it](/can-i-improve-my-website-without-rebuilding-it/) may cost less. Going the other way? Read [what moves from Wix to WordPress](/what-moves-wix-to-wordpress/).

## Plan your move

Send your WordPress address and the features your team uses every week. I will tell you what transfers, what needs rebuilding in Wix and the redirects your site needs. See [Wix website design](/platforms/wix/website-design/) and the reverse [Wix to WordPress migration service](/wix-to-wordpress-migration/) for how the work is done.

[Request a migration proposal](/proposal/)
