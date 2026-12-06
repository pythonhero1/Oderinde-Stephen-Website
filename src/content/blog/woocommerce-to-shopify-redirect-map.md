---
title: How to Build a WooCommerce to Shopify Redirect Map
slug: woocommerce-to-shopify-redirect-map
description: Build a WooCommerce to Shopify redirect map with worked URL examples, Shopify restrictions, launch checks and a practical handover for the store owner.
category: 'Website Migration'
readingTime: 5
image: woocommerce-to-shopify-redirect-map-cover.webp
imageAlt: Three migration outcomes showing a product redirect, a retained trade page and a retired giveaway.
draft: false
---

A customer finds a link to your most popular mug in a two-year-old gift guide. After the store moves to Shopify, that link still points to the old WooCommerce address. The mug survived the import. The route that brought the customer to it did not.

Build a WooCommerce to Shopify redirect map before launch. Give each old public URL a decision: keep the address, permanently redirect it to an equivalent destination, or retire it with an appropriate missing-page response. Then test the actual response and the content at the end of the journey. A successful product import tells you little about what happens to an old link.

## What belongs in a redirect map?

Start with the WooCommerce sitemap and a crawl of the live store. Add pages receiving organic clicks from Search Console, landing pages from analytics and URLs from important referral partners. Ask the owner for addresses used in packaging, emails or printed catalogues. A QR code on a box can matter to customers even when the page draws very little search traffic.

Record the full source URL, including hostname and any meaningful language path. Keep the original export untouched and do your grouping in a working copy. Group campaign parameters if they lead to the same content. Preserve parameters that determine a genuinely different product, variation or language until you have tested what they do. Review product categories, buying guides, images with inbound links and PDFs alongside the products themselves. WordPress posts and pages are outside WooCommerce product exports. [Shopify's WooCommerce migration guide](https://help.shopify.com/en/manual/migrating-to-shopify/migrating-from-woocommerce)

## How do you choose the right destination?

Read the old page as a buyer. Someone following a link for mug care expects instructions. Sending them to a mug collection opens the shop, but loses the answer. Separate the mapping decision from the work needed to create a suitable destination.

| Old path in an illustrative store  | Destination or response                 | Reason                                              |
| ---------------------------------- | --------------------------------------- | --------------------------------------------------- |
| `/product/stoneware-mug/`          | `/products/stoneware-mug`               | Same model and purchase task                        |
| `/product-category/mugs/`          | `/collections/mugs`                     | Equivalent browseable assortment                    |
| `/blog/how-to-care-for-stoneware/` | `/blogs/guides/stoneware-care`          | Rebuilt care instructions, including the old answer |
| `/winter-giveaway-2022/`           | Genuine 404 or 410 when supported       | Expired promotion with no continuing equivalent     |
| `/pages/trade`                     | Keep the URL and serve the correct page | Existing address can still work directly            |

For each row, add priority, destination owner, expected status, actual status and date tested. Prioritise a page with sales, links or an essential support function. Give the owner a short list of disputed decisions. “Retired blue mug: does the new design fit the same lid?” is a better question than “approve all redirects.”

## What is different about redirects on Shopify?

Shopify's URL redirect feature handles eligible old paths that would otherwise be broken. A source URL that still serves a valid page will continue to serve it. Shopify also reserves certain paths. For example, its native redirect tool cannot redirect the fixed path `/collections/all`. Review restrictions against the actual source paths before promising one rule will catch everything. [Shopify URL redirect rules](https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect)

Use the two-column format in Shopify's redirect import template and keep your richer QA columns in a separate sheet. Test a small representative group first. Confirm that “from” and “to” are the right way round, the final shop hostname is correct and the destination is already available. If the domain changes as well, the old hostname must still receive requests and direct them correctly. A redirect stored in the new shop cannot answer a request that never reaches it.

## Test the whole journey before switching traffic

Choose one best seller, one deep category, one editorial guide, one retired product and one URL used outside your site. Inspect the initial HTTP response, follow it, and read the page that actually loads. A permanent server-side redirect should usually take a moved page directly to the final equivalent URL. A redirect ending at an error, a password screen or a generic homepage fails the customer test even if the first response looks right.

For the mug, also select the old bestselling variant, check stock and add it to the basket. For the care guide, read the paragraph about dishwasher use and look for the route back to the product. This finds content losses a status-code report cannot detect. Update internal navigation to link directly to new addresses. Check that the destination's canonical URL points where intended and that the production sitemap contains the final URLs. [Google's site-move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)

## What should the launch owner monitor?

Before launch, save a dated baseline for high-value landing pages, organic clicks, transactions and the inventory of addresses you tested. On launch day, retest the priority rows on the public hostname. During the first week, review newly reported missing URLs and actual customer support messages. A high-traffic broken product link deserves faster attention than a random malformed address.

Keep a simple change log with the old path, correction and retest result. When comparing search performance, group each old page with its successor. Reporting only the old URLs can make a successful move look like a total loss. Google recommends retaining redirects as long as possible, generally for at least a year. Printed references and editorial links can remain useful for longer. If catalogue, design and domain all change together, document each change so that the team can investigate fluctuations with context. [Google's migration checklist](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)

## Questions to resolve before signing a migration proposal

### Can I send every discontinued product to the homepage?

Reserve a redirect for a destination that genuinely satisfies the old intent. A relevant successor or a useful consolidated guide can work. If no comparable destination exists, return a proper missing-page response and help visitors navigate from the error page. Google warns that irrelevant mass redirects can be treated as soft 404s.

### Is a redirect map enough to move the entire store?

The map protects routes. Historical orders, customer accounts, reviews, subscriptions, fulfilment integrations and payment settings are separate workstreams. Ask which records will be transferred, which will be recreated and how exceptions will be reconciled. The [WooCommerce and Shopify migration service](/woocommerce-shopify-migration/) sets out the broader project.

### What should the handover include?

Ask for the final redirect map, its test results, a record of intentional retirements and a named person to handle unexpected 404s. If the project includes a domain or host change, the [website migration service](/website-migration/) covers the wider cutover. Keep the audit sheet somewhere the store owner can use after the developer leaves.

When several old categories point to the same destination, use the [collection and filter decision guide](/shopify-collections-vs-filters-seo/) to decide which landing pages the new store actually needs.

## Scope your store migration

Send me your existing store URL, approximate catalogue size and an example of an old link customers still use. I can scope the migration and redirect testing together.

[Get a store migration proposal](/proposal/)
