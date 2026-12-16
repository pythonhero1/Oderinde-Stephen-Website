---
title: How to Set Up a B2B Website for Trade Pricing and Wholesale Orders
slug: b2b-wholesale-website-catalogue-pricing
description: 'Plan trade accounts, carton sizes, minimum orders and quantity discounts. Test a wholesale order from the buyer’s basket to the invoice and warehouse pick list.'
category: 'Business Systems'
readingTime: 5
image: b2b-wholesale-website-catalogue-pricing-editorial.webp
imageAlt: 'A laptop showing a wholesale order form with quantity steppers, beside a map of delivery points, stacked boxes and panels of buyers in an office and warehouse'
socialImage: /images/wholesale-order-checks-social.jpg
socialImageAlt: 'A laptop showing a wholesale order form with quantity steppers, beside a map of delivery points, stacked boxes and panels of buyers in an office and warehouse'
published: '2026-12-06'
draft: false
seoTitle: 'B2B Wholesale Website Pricing and Catalogue Checklist'
summary: 'Use a two branch order to check who sees trade prices, how cartons are counted and what happens on reorder.'
updated: '2026-12-16'
related:
  - manufacturing-rfq-website-form
  - fix-website-search-no-results
  - accessible-form-error-messages
---

A distributor sees a retail price of £18 and asks why their negotiated rate disappeared. A retail customer sees a carton price and assumes it covers one item. Both issues can arise when a merchant turns on wholesale purchasing before defining the buying context.

A B2B store needs rules for who is buying, which catalogue applies, what constitutes an orderable unit and how the order will be paid and approved. Document those rules before deciding whether wholesale and retail should share a storefront.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Wholesale order test sheet</p>
  <p class="tm-download__meta">CSV · 6 columns · 5 example rows</p>
  <p class="tm-download__note">Replace the fictional examples with your own data. Check any totals after editing.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/wholesale-order-checks.csv" download="wholesale-order-checks.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the wholesale order test sheet</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Model an account, not just a discount

Suppose a fictional beverage supplier sells individual bottles to consumers and cartons of 12 to hospitality customers. A restaurant group has two purchasing locations, different delivery instructions and a negotiated selection of products. A generic discount code does not describe which products each branch can order, the minimum quantity or who can commit the organisation.

| Context                    | What should the buyer see?                            | Test                                  |
| -------------------------- | ----------------------------------------------------- | ------------------------------------- |
| Public retail              | Individual bottle, public price and consumer delivery | Browse and buy while signed out       |
| Approved trade customer    | Eligible cartons, unit basis and minimums             | Place the smallest permitted order    |
| Trade buyer with two sites | Correct location, catalogue and shipping details      | Switch site and review the cart again |
| Unapproved applicant       | Application process and explanation                   | Apply without seeing restricted terms |

Shopify documents B2B catalogues and assignments for supported arrangements. Confirm the store's plan, markets configuration and account model before promising a feature. Similar business requirements can lead to different implementations on other platforms. [Shopify B2B catalogues](https://help.shopify.com/en/manual/b2b/markets/catalogs)

### Give two buyers different jobs

Let the restaurant manager draft an order for branch A and give a purchasing lead authority to approve it. Branch B has a different product list. Ask the lead to switch locations with a draft open. A safe design keeps the draft with A or asks the buyer to review every affected line before moving it.

Write down who owns each decision. Sales confirms the catalogue, finance confirms credit and the warehouse confirms the pack size. A successful login alone tells you very little about those three rules.

## Write the price so a buyer can reproduce it

Show whether the displayed figure is per unit, per pack or per case. For an illustrative price of £36 per carton of 12, the equivalent unit price is £3. An order of three cartons contains 36 bottles and has a £108 merchandise subtotal before any applicable charges. Displaying “quantity 3” without the word “cartons” invites a warehouse problem.

Agree how mixed baskets, volume breaks, back orders and taxes are represented for the actual market. Have finance and fulfilment review a sample order confirmation. The buyer, invoice and picking list should describe the same units even if those documents present them differently.

<figure class="insight-example">
  <img src="/images/insight-examples/b2b-wholesale-website-catalogue-pricing.avif" alt="A wholesale product example shows price basis, pack size and minimum order together." width="720" height="500" loading="lazy" decoding="async" />
  <figcaption>A wholesale product example shows price basis, pack size and minimum order together.</figcaption>
</figure>

### What happens when the fifth carton is removed?

Suppose the minimum is three cartons. Buyers can add one carton at a time. At five or more, every carton on this line costs £33. Five cartons cost £165 for 60 bottles, or £2.75 each. Remove one carton and the volume rate no longer applies, so all four remaining cartons return to the standard £36. Four cartons cost £144, only £21 less than five, even though the buyer receives 12 fewer bottles. The fifth carton effectively costs £21, or £1.75 a bottle, because it brings the other four down from £36 to £33. Explain that change beside the quantity control.

Two cartons should prompt the buyer to add one more. Avoid quietly increasing the order. Check the [quantity rules and volume pricing documentation](https://help.shopify.com/en/manual/b2b/catalogs/quantity-pricing) if implementing this on Shopify. Confirm the selling unit in the actual catalogue before entering a threshold.

## Decide whether to share a storefront

A shared catalogue may suit overlapping products and a common inventory operation. Separate storefronts may suit different brands, product data, trading arrangements or internal responsibilities. Compare who maintains images and stock, which prices are private and whether the buying journeys can still be understood when managed together.

Test the boundary on a real customer journey. Start signed out, sign in to a test trade account, add products, switch company location if supported and review the shipping and payment choices. Then sign out and revisit the same public pages. A sales demo that shows only the correct logged-in customer cannot reveal all the context mistakes.

### Read the order back from the warehouse

Follow purchase order A104 through the order export. If the warehouse counts bottles, five cartons must arrive as 60 bottles exactly once. Check the delivery branch, merchandise subtotal and payment terms against the confirmation. If the export stalls, establish who checks for an existing order before resending.

Repeat the order after the agreement changes. Keep the old invoice intact and show today’s price before the buyer commits. Route unusual pack sizes to a [request for quotation](/manufacturing-rfq-website-form/).

## What is the smallest useful first release?

Start with a representative account, a handful of products with different pack sizes and one complete order. Reconcile displayed price, ordered quantity and fulfilment quantity. Add more customer groups after sales and warehouse staff agree that the first order is unambiguous.

## Should public visitors see a negotiated wholesale price?

Follow the business's actual trading agreement. When terms are customer-specific, verify what is visible while signed out and under another approved account. Also inspect confirmation documents and price units.

For buyers needing custom quantities or engineering review, [offer an RFQ route](/manufacturing-rfq-website-form/). If the hard part is browsing the range, compare [permanent collections and temporary filters](/shopify-collections-vs-filters-seo/).

## Scope a B2B ordering pilot

Send an anonymised price list, a pack-size example and the rules for one trade account. For the implementation scope, see [Shopify store development](/platforms/shopify/).

[Request an implementation proposal](/proposal/)
