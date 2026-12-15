---
title: What Can I Move from Wix to WordPress, and What Must Be Rebuilt?
slug: what-moves-wix-to-wordpress
description: Compare Wix to WordPress migration options for pages, posts, images, bookings and store data. Check RSS limits and plan redirects with a migration worksheet.
category: 'Business Systems'
readingTime: 6
image: what-moves-wix-to-wordpress-editorial.webp
imageAlt: 'Two laptops joined by an arrow, showing a website moving to a new layout, with a clipboard grid of pages, data and settings marked as moved, adjusted or pending'
draft: false
seoTitle: 'Move Wix to WordPress: What Transfers and What to Rebuild'
summary: Choose a migration route, count the posts it brings across and test a real booking journey before moving the domain.
published: '2026-12-06'
updated: '2026-12-15'
socialImage: /images/wix-migration-inventory-social.jpg
socialImageAlt: 'A website moving from one laptop to another along an arrow, beside a clipboard grid tracking pages, data and settings'
related:
  - who-controls-my-business-domain
  - how-to-test-website-redirects-before-deployment
  - woocommerce-to-shopify-redirect-map
---

You can move Wix to WordPress without starting every page from scratch. Text, images and some records can often be reused. How much of the layout, navigation and blog comes with them depends on the migration method. Test forms, bookings, member access and payments separately before you switch the domain.

A salon can have a perfect copy of its homepage and still lose its Monday appointments. The important distinction is between showing an appointment button and preserving the booking a customer already made.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Wix to WordPress migration worksheet</p>
  <p class="tm-download__meta">CSV · 13 columns · 12 example rows from templates to the final sync</p>
  <p class="tm-download__note">The rows are examples. Replace them with your own site’s templates, record groups and customer tasks. Record counts and test references rather than customer details.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/wix-migration-inventory.csv" download="wix-migration-inventory.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the Wix to WordPress migration worksheet</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Make a transfer, rebuild or replace worksheet

Inventory each type of content and function, then test a sample before agreeing the scope. Ask the owner which functions are rarely visible to a visitor, such as staff notifications, reminder emails, automations and downloads after a form. These are common places for a migration to look complete while a business process silently stops.

### Which WordPress destination are you using?

[Wix explains why its hosted site cannot simply be exported to another host](https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere). That does not rule out another platform reproducing the public design. Ask which of these routes your quote covers.

| Route                                      | What you can start with                                                                          | What to check                                                                                 |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| WordPress.com move with design (paid plan) | WordPress.com describes rebuilding pages, images, layout, fonts, colours, header, logo and menus | Inspect mobile layouts, blog completeness and features that depend on Wix apps                |
| WordPress.com dashboard Wix importer       | Pages, images, menus and site title, with a WordPress.com theme instead of the Wix design        | Plan a separate blog transfer and replace missing interactions                                |
| WordPress installed on your own hosting    | Manual content migration, selected exports or an appropriate migration tool                      | Test the chosen importer and builder on a representative page before estimating all templates |

The [WordPress.com Wix migration guide](https://wordpress.com/support/import/import-from-wix/) sets out its current options. A service that recreates the look of a site does not give you a portable copy of the Wix editor. Check what your team can edit in WordPress after the move.

### How do I move more than 20 Wix blog posts?

Wix says its [RSS feed](https://support.wix.com/en/article/wix-blog-adding-an-rss-button-to-your-site) can show up to the 20 most recent posts. The WordPress.com dashboard importer leaves blog posts out and points to that feed instead. Count published posts before importing. If you have 86 posts and a feed contains 20, at least 66 are outside that file. Running the same import twice will not uncover the rest.

Compare the original archive with the destination using slugs and dates. Check the oldest post, a recent post and one with galleries, buttons or embedded video. For a larger archive, choose a supported move that includes the blog, test a suitable migration tool or plan manual work for the missing articles. Check duplicates before reimporting.

### What happens to the rest of the website?

| Wix item              | Likely work                                                                           | Proof of completion                                                 |
| --------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Text and SEO settings | Copy or import content and review individual titles, descriptions and canonical links | A representative page has the right search snippet inputs and links |
| Images and PDFs       | Verify reuse rights, obtain available originals and attach them to the right pages    | The final resource loads without depending on a cancelled account   |
| Forms and automations | Rebuild validation, recipients, confirmations and follow up                           | A test enquiry reaches the right inbox or CRM once                  |
| Shop                  | Map eligible product CSV fields to the receiving store                                | SKU, option, price, image and inventory match                       |
| Bookings              | Select a replacement calendar and reconcile future appointments                       | An existing booking is present and its slot cannot be sold twice    |
| Members               | Map roles, private pages and account activation                                       | A test member can access only the appropriate content               |
| Subscriptions         | Confirm the provider’s plan for recurring billing                                     | Active plans reconcile without duplicate charges                    |

[Wix Stores product export guidance](https://support.wix.com/en/article/wix-stores-exporting-your-product-list) covers physical products and says digital products cannot be exported. Plan a separate route for downloads and customer entitlements. Do not assume a product CSV includes past orders, subscriptions or passwords. Reconcile contacts and consent records separately. If passwords cannot move, prepare a supported account activation process.

## Rebuild one representative page first

For the salon, choose a treatment page with a price, a practitioner, a gallery and a booking button. Test a long service name on a phone, an unavailable appointment, a confirmation message and a staff calendar entry. Ask a staff member to change the duration and verify the next available time.

This exercise tells you how much of the design survives and what each remaining service page will cost to prepare. If the page needs a different plugin, check its ownership, licence, renewal cost and who controls the account. A beautiful clone that staff cannot edit solves the visual problem and creates an operating one. Ask the developer to separate template work, record migration, plugin licences, support and final testing in the estimate.

## Keep the domain decision separate

You can often keep your registrar and point the website to its new host. First [identify who controls DNS and business email](/who-controls-my-business-domain/). Preserve mail records and test incoming and outgoing messages after cutover. Check transfer eligibility with the provider if changing registrar is also part of the project.

Keep working URLs where possible. If the old page at /services/colour moves to /treatments/colour, send it directly to its equivalent with a permanent redirect. A redirect to the homepage is little help to someone following a detailed service guide. Update navigation, canonical links and sitemaps. Follow [Google’s site move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) and [test the redirect list before deployment](/how-to-test-website-redirects-before-deployment/). For a store with many old product links, [this worked redirect map](/woocommerce-to-shopify-redirect-map/) shows how to choose equivalent destinations.

## What should the acceptance test include?

1. Compare page, post and product counts and explain every difference. Review an old campaign link and a linked PDF.
2. Submit a valid enquiry and try an invalid one. Check both the visitor message and the staff destination.
3. Use a test booking or sandbox order to verify availability, pricing and [shipping and return messages](/where-should-shipping-and-returns-information-appear/).
4. Agree a final change window. Reconcile new orders and bookings received since the first export before opening the new workflow.
5. Confirm the fallback, the person responsible for the switch and who watches the first live requests. Retain access to the old service until records, domain dependencies and billing have been reviewed.

## Do I need to transfer the domain registrar to move the website?

Usually you can change where the site resolves while leaving registration in place. Check the current account arrangement before cancelling any subscription. Website hosting, domain renewal and email may have different billing dates, and a domain transfer has different effects from a hosting change.

## Scope a Wix to WordPress move

A useful brief says “Eight templates, 86 blog posts, two booking calendars and one members area” rather than “copy my website”. Send the public address, approximate counts and the one workflow you cannot interrupt. Ask which assumptions were verified on the sample page. Keep personal records out of the initial enquiry.

[Review my Wix to WordPress migration service](/wix-to-wordpress-migration/) or [request a migration proposal](/proposal/).
