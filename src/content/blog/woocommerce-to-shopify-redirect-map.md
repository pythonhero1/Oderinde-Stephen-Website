---
title: How to Build a WooCommerce to Shopify Redirect Map
slug: woocommerce-to-shopify-redirect-map
description: Download a WooCommerce to Shopify redirect map CSV template. Map products and categories, import 301 redirects in Shopify and test old URLs for 404 errors.
category: 'Website Migration'
readingTime: 10
image: woocommerce-to-shopify-redirect-map-editorial.webp
imageAlt: 'WooCommerce to Shopify redirects: the same leather bag product on WooCommerce and Shopify linked by a 301, above a redirect map of old and new URLs.'
draft: false
seoTitle: 'WooCommerce to Shopify Redirect Map: 301 CSV Template'
summary: Follow a stoneware mug from its old WooCommerce link to the right Shopify product. Download the CSV template, check restricted paths and test the move before customers do.
published: '2026-12-06'
updated: '2026-12-14'
socialImage: /images/blog/woocommerce-to-shopify-redirect-map.jpg
socialImageAlt: 'WooCommerce to Shopify redirects: the same leather bag product on WooCommerce and Shopify linked by a 301, above a redirect map of old and new URLs.'
---

A customer finds a link to your most popular mug in a two-year-old gift guide. After the store moves to Shopify, that link still points to the old WooCommerce address. The mug survived the import. The route that brought the customer to it did not.

To build a WooCommerce to Shopify redirect map, collect the old URLs, match each moved page to its final Shopify address and put the eligible pairs in a CSV with two headers, `Redirect from` and `Redirect to`. Import it under **Content → Menus → URL redirects → Import**. Test each moved link for a permanent redirect to the correct live page.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Shopify URL redirect CSV template</p>
  <p class="tm-download__meta">CSV · 2 columns · 5 example rows from an illustrative store</p>
  <p class="tm-download__note">Replace all five sample paths with your own before importing. Keep unchanged pages, retired URLs and unresolved decisions in your working sheet, not in this file.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/woocommerce-shopify-redirects.csv" download="woocommerce-shopify-redirects.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the CSV template</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## What belongs in a redirect map?

Start with the WooCommerce sitemap and a crawl of the live store. Add pages receiving organic clicks from Search Console, landing pages from analytics and URLs from important referral partners. Ask the owner for addresses used in packaging, emails or printed catalogues. A QR code on a box can matter to customers even when the page draws very little search traffic.

Record the full source URL, including hostname and any meaningful language path. Keep the original export untouched and do your grouping in a working copy. Group campaign parameters if they lead to the same content. Preserve parameters that determine a genuinely different product, variation or language until you have tested what they do. Review product categories, buying guides, images with inbound links and PDFs alongside the products themselves. WordPress posts and pages are outside WooCommerce product exports. [Shopify's WooCommerce migration guide](https://help.shopify.com/en/manual/migrating-to-shopify/migrating-from-woocommerce)

Check the sitemap listed in your old site's `/robots.txt`. WordPress often uses `/wp-sitemap.xml` ([built in since WordPress 5.5](https://make.wordpress.org/core/2020/07/22/new-xml-sitemaps-functionality-in-wordpress-5-5/)), while Yoast or Rank Math may use `/sitemap_index.xml`. Open each child sitemap and compare its URLs with your crawl. Add old redirect sources from your WordPress redirect plugin too. A gift guide might still link to a product slug you changed two years ago.

In your working sheet, give each source one decision. Keep it, redirect it, retire it or investigate it. Filter for "redirect" only when building the import. If two rows share a source but disagree on the destination, resolve the conflict before exporting.

## How do you choose the right destination?

Read the old page as a buyer. Someone following a link for mug care expects instructions. Sending them to a mug collection opens the shop, but loses the answer. Separate the mapping decision from the work needed to create a suitable destination.

The table below maps WooCommerce products, product categories, pages and posts to their Shopify equivalents in one illustrative store. Product categories usually become Shopify collections, but only when the new collection holds the same range.

| Old path in an illustrative store                  | Destination or response                 | Reason                                                     |
| -------------------------------------------------- | --------------------------------------- | ---------------------------------------------------------- |
| `/product/stoneware-mug/`                          | `/products/stoneware-mug`               | Same model and purchase task                               |
| `/product-category/mugs/`                          | `/collections/mugs`                     | Equivalent browseable assortment                           |
| `/blog/how-to-care-for-stoneware/`                 | `/blogs/guides/stoneware-care`          | Rebuilt care instructions, including the old answer        |
| `/product-category/kitchen/travel-mugs/`           | `/collections/travel-mugs`              | The new collection covers the same travel mugs             |
| `/about/`                                          | `/pages/about-us`                       | The Shopify page has a different handle                    |
| `/product-tag/handmade/`                           | Review before import                    | Use a handmade collection only if it covers the same range |
| `/product/stoneware-mug/?attribute_pa_colour=blue` | Test separately                         | Check whether the buyer can still select blue              |
| `/winter-giveaway-2022/`                           | Genuine 404 or 410 when supported       | Expired promotion with no continuing equivalent            |
| `/pages/trade`                                     | Keep the URL and serve the correct page | Existing address can still work directly                   |

For each row, add priority, destination owner, expected status, actual status and date tested. Prioritise a page with sales, links or an essential support function. Give the owner a short list of disputed decisions. "Retired blue mug: does the new design fit the same lid?" is a better question than "approve all redirects."

### What if two categories end in the same slug?

A rule that takes the last part of every URL turns both `/product-category/coffee/gifts/` and `/product-category/tea/gifts/` into `/collections/gifts`. Open each old page. If they offered different gift sets, match them to separate published collections such as `/collections/coffee-gifts` and `/collections/tea-gifts`. Merge them only if the combined page still helps both shoppers. When several old categories point to the same destination, use the [collection and filter decision guide](/shopify-collections-vs-filters-seo/) to decide which landing pages the new store actually needs.

For products, compare the SKU with the imported item and copy its published handle. A plausible handle is not always the real one: if the import created `/products/stoneware-mug-1` because a draft already used the original handle, a rule pointing at `/products/stoneware-mug` will end on a missing page. For posts, check the blog handle too. The example uses `guides` because that is where the care article lives. A store using `news` needs a different address.

## What is different about redirects on Shopify?

Shopify's URL redirect feature handles eligible old paths that would otherwise be broken. A source URL that still serves a valid page will continue to serve it. Shopify also reserves certain paths. For example, its native redirect tool cannot redirect the fixed path `/collections/all`. Review restrictions against the actual source paths before promising one rule will catch everything. [Shopify URL redirect rules](https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect)

Use the two-column format in Shopify's redirect import template and keep your richer QA columns in a separate sheet.

### Why won't Shopify redirect /shop/?

Shopify reserves paths beginning with `/shop`. If WooCommerce used `/shop/stoneware-mug/`, flag the entire group before import. Changing the destination won't remove a restriction on the source. Update your menus, advertising links and product feeds directly. Ask referral partners to replace old links. For printed links, check whether a separate old host you control can issue a permanent redirect before the request reaches Shopify. Test that route before promising coverage.

Other blocked prefixes include `/apps`, `/application`, `/cart`, `/carts`, `/orders` and `/services`. Fixed paths such as `/products`, `/collections` and `/collections/all` cannot be redirect sources. You can still link shoppers directly to `/collections/all` when they want the full catalogue.

Query strings can behave unpredictably. Test the complete link from the original campaign or variation selector. For multilingual stores, check each market path against the right language and currency. [Shopify currently allows](https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect) 100,000 redirects per store or 200 million on Shopify Plus.

### How to bulk import 301 redirects with a Shopify URL redirect CSV template

Keep the full audit sheet for your records. For links on the same domain, export just these two columns as a UTF-8 CSV. This is the same file as the [CSV template](/downloads/woocommerce-shopify-redirects.csv) above.

```csv
Redirect from,Redirect to
/product/stoneware-mug/,/products/stoneware-mug
/product-category/mugs/,/collections/mugs
/product-category/kitchen/travel-mugs/,/collections/travel-mugs
/about/,/pages/about-us
/blog/how-to-care-for-stoneware/,/blogs/guides/stoneware-care
```

1. Export existing Shopify redirects as a backup. Check each planned destination on the storefront and remove duplicates, loops and any row where both paths are identical.
2. In Shopify admin, open **Content → Menus → URL redirects**. Select **Import**.
3. Choose **Add file**, select a small test CSV and click **Upload file**. Check the preview carefully. The WooCommerce path belongs on the left.
4. Select **Import redirects**. Inspect the imported rows and test them on the Shopify storefront. Resolve errors before importing the remaining rows.
5. Compare the accepted rows with your approved list. Record rejected sources and the reason beside each one. Recheck the public domain after launch.

If a row's source matches a redirect that already exists, Shopify updates that redirect's destination instead of adding a second one, so the backup from step 1 is your way back.

## Test the whole journey before switching traffic

Choose one best seller, one deep category, one editorial guide, one retired product and one URL used outside your site. Inspect the initial HTTP response, follow it, and read the page that actually loads. A permanent server-side redirect should usually take a moved page directly to the final equivalent URL. A redirect ending at an error, a password screen or a generic homepage fails the customer test even if the first response looks right.

For the mug, also select the old bestselling variant, check stock and add it to the basket. For the care guide, read the paragraph about dishwasher use and look for the route back to the product. This finds content losses a status-code report cannot detect. Update internal navigation to link directly to new addresses. Check that the destination's canonical URL points where intended and that the production sitemap contains the final URLs. [Google's site-move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)

If the domain changes as well, the old hostname must still receive requests and direct them correctly. A redirect stored in the new shop cannot answer a request that never reaches it.

### How to test a 301 redirect and spot a chain

Open the [Network panel in your browser's developer tools](https://developer.chrome.com/docs/devtools/network), enable Preserve log and disable the cache. Paste the old HTTPS link into the address bar. Look at the document requests. Check the first status and Location header, then inspect the final page. These are illustrative results for the mug.

| Result                                 | Meaning                                 | Action                                                                     |
| -------------------------------------- | --------------------------------------- | -------------------------------------------------------------------------- |
| 301 → 200 at `/products/stoneware-mug` | One permanent move                      | Verify the mug and variant before signing off.                             |
| 301 → 301 → 200                        | An intermediate URL is still in the map | Change the first rule to target the final product directly where possible. |
| 301 → 404                              | The target is missing                   | Check publication status and the actual handle.                            |
| 200 at the old address                 | A live route may be taking priority     | Keep it if correct. Otherwise investigate what serves it.                  |
| 301 → 200 on the homepage              | The shopper lost the product            | Choose a genuine replacement or retire the address.                        |

For a large catalogue, run the approved source URLs through a crawler in list mode with redirect following enabled. Compare the final URL against the expected destination on every row. A successful status alone would miss a mug redirected to a teapot. The [redirect testing guide](/how-to-test-website-redirects-before-deployment/) covers a pre-launch test plan in more detail.

## What should the launch owner monitor?

Before launch, save a dated baseline for high-value landing pages, organic clicks, transactions and the inventory of addresses you tested. On launch day, retest the priority rows on the public hostname. During the first week, review newly reported missing URLs and actual customer support messages. A high-traffic broken product link deserves faster attention than a random malformed address.

On launch day, submit the live Shopify `/sitemap.xml` in Google Search Console. In the [Page indexing report](https://support.google.com/webmasters/answer/7440203), check **Not found (404)** and **Redirect error**. Reports can lag, so run direct tests too. A retired giveaway can stay on the 404 list. A linked best seller needs investigation.

During weeks two to four, review new errors weekly. Compare clicks for each old and new URL pair with the same weekdays before launch. If clicks fall, check the destination, canonical, indexing status and product availability before changing the rule. The checklist for the [first 72 hours after a website launch](/first-72-hours-after-website-launch/) helps organise the launch-week checks.

Keep a simple change log with the old path, correction and retest result. When comparing search performance, group each old page with its successor. Reporting only the old URLs can make a successful move look like a total loss. Google recommends retaining redirects as long as possible, generally for at least a year. Printed references and editorial links can remain useful for longer. If catalogue, design and domain all change together, document each change so that the team can investigate fluctuations with context. [Google's migration checklist](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)

## Questions to resolve before signing a migration proposal

### Can I send every discontinued product to the homepage?

Reserve a redirect for a destination that genuinely satisfies the old intent. A relevant successor or a useful consolidated guide can work. If no comparable destination exists, return a proper missing-page response and help visitors navigate from the error page. Google warns that irrelevant mass redirects can be treated as soft 404s.

### Is a redirect map enough to move the entire store?

The map protects routes. Historical orders, customer accounts, reviews, subscriptions, fulfilment integrations and payment settings are separate workstreams. Ask which records will be transferred, which will be recreated and how exceptions will be reconciled. The [WooCommerce and Shopify migration service](/woocommerce-shopify-migration/) sets out the broader project.

### What should the handover include?

Ask for the final redirect map, its test results, a record of intentional retirements and a named person to handle unexpected 404s. If the project includes a domain or host change, the [website migration service](/website-migration/) covers the wider cutover. Keep the audit sheet somewhere the store owner can use after the developer leaves.

## Scope your store migration

Send me your existing store URL, approximate catalogue size and an example of an old link customers still use. I can scope the migration and redirect testing together.

[Get a store migration proposal](/proposal/)
