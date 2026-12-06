---
title: How to Set Up a B2B Website for Trade Pricing and Wholesale Orders
slug: b2b-wholesale-website-catalogue-pricing
description: Map trade accounts, location-specific catalogues, carton quantities and order totals. Use a sample order to test the buyer, invoice and warehouse views.
category: 'Business Systems'
readingTime: 3
image: b2b-wholesale-website-catalogue-pricing-editorial.webp
imageAlt: "Editorial illustration for How to Set Up a B2B Website for Trade Pricing and Wholesale Orders"
draft: false
---

A distributor sees a retail price of £18 and asks why their negotiated rate disappeared. A retail customer sees a carton price and assumes it covers one item. Both issues can arise when a merchant turns on wholesale purchasing before defining the buying context.

A B2B store needs rules for who is buying, which catalogue applies, what constitutes an orderable unit and how the order will be paid and approved. Document those rules before deciding whether wholesale and retail should share a storefront.

## Model an account, not just a discount

Suppose a fictional beverage supplier sells individual bottles to consumers and cartons of 12 to hospitality customers. A restaurant group has two purchasing locations, different delivery instructions and a negotiated selection of products. A generic discount code does not describe which products each branch can order, the minimum quantity or who can commit the organisation.

| Context                    | What should the buyer see?                            | Test                                  |
| -------------------------- | ----------------------------------------------------- | ------------------------------------- |
| Public retail              | Individual bottle, public price and consumer delivery | Browse and buy while signed out       |
| Approved trade customer    | Eligible cartons, unit basis and minimums             | Place the smallest permitted order    |
| Trade buyer with two sites | Correct location, catalogue and shipping details      | Switch site and review the cart again |
| Unapproved applicant       | Application process and explanation                   | Apply without seeing restricted terms |

Shopify documents B2B catalogues and assignments for supported arrangements. Confirm the store's plan, markets configuration and account model before promising a feature. Similar business requirements can lead to different implementations on other platforms. [Shopify B2B catalogues](https://help.shopify.com/en/manual/b2b/markets/catalogs)

## Write the price so a buyer can reproduce it

Show whether the displayed figure is per unit, per pack or per case. For an illustrative price of £36 per carton of 12, the equivalent unit price is £3. An order of three cartons contains 36 bottles and has a £108 merchandise subtotal before any applicable charges. Displaying “quantity 3” without the word “cartons” invites a warehouse problem.

Agree how mixed baskets, volume breaks, back orders and taxes are represented for the actual market. Have finance and fulfilment review a sample order confirmation. The buyer, invoice and picking list should describe the same units even if those documents present them differently.

<figure class="insight-example">
  <img src="/images/insight-examples/b2b-wholesale-website-catalogue-pricing.avif" alt="A wholesale product example shows price basis, pack size and minimum order together." width="720" height="500" loading="lazy" decoding="async" />
  <figcaption>Illustrative interface. A wholesale product example shows price basis, pack size and minimum order together.</figcaption>
</figure>

## Decide whether to share a storefront

A shared catalogue may suit overlapping products and a common inventory operation. Separate storefronts may suit different brands, product data, trading arrangements or internal responsibilities. Compare who maintains images and stock, which prices are private and whether the buying journeys can still be understood when managed together.

Test the boundary on a real customer journey. Start signed out, sign in to a test trade account, add products, switch company location if supported and review the shipping and payment choices. Then sign out and revisit the same public pages. A sales demo that shows only the correct logged-in customer cannot reveal all the context mistakes.

## What is the smallest useful first release?

Start with a representative account, a handful of products with different pack sizes and one complete order. Reconcile displayed price, ordered quantity and fulfilment quantity. Add more customer groups after sales and warehouse staff agree that the first order is unambiguous.

## Should public visitors see a negotiated wholesale price?

Follow the business's actual trading agreement. When terms are customer-specific, verify what is visible while signed out and under another approved account. Also inspect confirmation documents and price units.

For buyers needing custom quantities or engineering review, [offer an RFQ route](/manufacturing-rfq-website-form/). If the hard part is browsing the range, compare [permanent collections and temporary filters](/shopify-collections-vs-filters-seo/).

## Scope a B2B ordering pilot

Send an anonymised price list, a pack-size example and the rules for one trade account. For the implementation scope, see [Shopify store development](/shopify-development/).

[Request an implementation proposal](/proposal/)
