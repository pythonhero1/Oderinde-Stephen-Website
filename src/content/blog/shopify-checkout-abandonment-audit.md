---
title: 'Shopify Checkout Abandonment: How to Find the Drop-Off'
slug: shopify-checkout-abandonment-audit
description: 'Calculate Shopify checkout abandonment from sessions, test delivery and payment issues on a phone and check recovery emails with a downloadable audit sheet.'
category: 'E-commerce'
readingTime: 8
image: shopify-checkout-abandonment-audit-editorial.webp
imageAlt: 'Shopify checkout abandonment: a Shopify checkout on a phone stopping at the payment step, with a complete your purchase reminder email, a cart and shopping bag.'
draft: false
seoTitle: 'Shopify Checkout Abandonment Rate and Audit Checklist'
summary: 'Trace a £42 order through delivery, payment and recovery. Find out what the abandoned checkout list can tell you.'
published: '2026-12-06'
updated: '2026-12-15'
socialImage: /images/blog/shopify-checkout-abandonment-audit.jpg
socialImageAlt: 'Shopify checkout abandonment: a Shopify checkout on a phone stopping at the payment step, with a complete your purchase reminder email, a cart and shopping bag.'
related:
  - where-should-shipping-and-returns-information-appear
  - shopify-collections-vs-filters-seo
  - why-website-speed-matters-for-seo-conversions-and-customer-trust
---

A shopper adds a £42 lamp to their basket and reaches the address screen. There they discover that delivery costs £8 and the lamp might arrive after the date they need it. Everything in the checkout worked. The store still lost a sale somewhere between the product page and the delivery promise.

To diagnose Shopify checkout abandonment, follow one shopper journey from product page to confirmed order. Measure where people leave, reproduce that journey on a phone, and fix the first surprise you can verify. A payment problem, an unclear delivery charge and a customer saving an item for later call for three different responses.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Shopify checkout audit sheet</p>
  <p class="tm-download__meta">CSV · 9 columns · 2 example rows with before and after periods from an illustrative store</p>
  <p class="tm-download__note">The session counts are examples. Replace them with your own figures for matching dates, devices and traffic, and recalculate the rates. Keep customer details out of the sheet.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/shopify-checkout-audit.csv" download="shopify-checkout-audit.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the Shopify checkout audit sheet</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Where are shoppers actually leaving?

A cart records interest. A checkout start means someone took another step. A completed order is a business outcome. Put those stages side by side for the same dates, device group and reporting definition. Use sessions consistently if your report counts sessions. Mixing units, or comparing all carts with orders from one campaign, can send a developer looking for a fault that never happened.

Consider this illustrative storefront. The rows represent a closed sequence of sessions passing through each step. Your reporting setup may also allow express routes that skip the cart.

| Shopping sessions    | Count | What you can calculate                |
| -------------------- | ----- | ------------------------------------- |
| Added to cart        | 400   | Starting group                        |
| Reached checkout     | 240   | 60% of cart sessions reached checkout |
| Completed a purchase | 144   | 60% of checkout sessions completed    |

The checkout abandonment rate here is 40%: 96 of 240 checkout sessions ended without a purchase. Cart abandonment is 64%: 256 of 400 cart sessions ended without a purchase. Changing the denominator changes the question. Baymard’s synthesis of 50 studies puts average cart abandonment at about seven in ten. Use that as context for browsing behaviour. Your own baseline is the one that can tell you whether a change helped. [Baymard cart abandonment research](https://baymard.com/blog/cart-abandonment-rate)

## Recreate the purchase on a phone

Start signed out, from the same landing page a new customer would see. Pick a real variant, read its delivery information and add it to the cart. Enter an address in a region the store serves. Repeat with a different postcode or basket value if your shipping rules change. Record what you expected to see, what appeared and where the difference first became visible.

| What you observe                                  | What to check first                                              | A change worth testing                                 |
| ------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------ |
| The total jumps after the address is entered      | Delivery policy, rate and free-shipping threshold                | Add a short delivery example beside the buy button     |
| A valid postcode produces no delivery option      | Shipping profile, product weight, fulfilment location and region | Correct the relevant rule and retest the exact basket  |
| A returning shopper succeeds but a new one stalls | Sign-in requirement and visibility of the guest path             | Make the supported purchase path clear before checkout |
| One payment method fails on one device            | Method eligibility, wallet setup and error message               | Test the affected method and a second supported method |

Take screenshots with test details only. A note that says “checkout broken” leaves a developer guessing. “One lamp to this supported postcode has no delivery rate, while two lamps do” gives them a reproducible starting point.

## Put the delivery promise where the buyer decides

A link called “Shipping” in the footer answers few questions while someone chooses a product. Beside the buy button, give the shortest accurate version of the terms. For our lamp example, if it matches the merchant’s real policy, that might read “Standard UK delivery £8. Free on orders of £60 or more. Dispatch in two working days.” If delivery time depends on location, distinguish dispatch time from arrival time.

Then check the awkward cases. Does the threshold apply before or after a discount? Can an oversized item ship together with a small accessory? What happens to the estimate for a back order? Have the person who fulfils orders read the wording and try one basket on either side of the threshold. This small exercise often reveals a mismatch between what the site promises and what the delivery settings actually do.

## Which Shopify changes can you make?

Separate what the customer sees in the theme from what happens inside hosted checkout. Product and cart messaging can often be improved in the storefront. Checkout apps that customise the information, shipping or payment steps are limited to Shopify Plus. Identify the exact screen and verify the store’s plan before commissioning a customisation. A clearer product-page delivery note may solve the uncertainty before a buyer ever reaches that screen. [Shopify checkout app availability](https://help.shopify.com/en/manual/checkout-settings/customize-checkout-configurations/checkout-apps)

Give guest and returning customers separate test runs. A customer who chooses an express wallet may see a different path. If the store sells to wholesale accounts as well, preserve the account controls required for that audience. For a wider rebuild, the [Shopify development service](/platforms/shopify/) explains how theme, catalogue and checkout work fit together.

## Run a test order and measure one change

Use a development or designated test store where practical. Shopify provides a test gateway and Shopify Payments test mode. Customers cannot make live purchases while the relevant payment provider is in test mode. If the live store is the only option, agree a test window with the merchant and verify normal payments afterwards. Check the confirmation email, order record, delivery selection and inventory effect. Simulated transactions do not appear in payouts or sales reports, but test orders can still count towards the store’s conversion rate, so note when they ran. [Shopify test order guidance](https://help.shopify.com/en/manual/checkout-settings/test-orders)

Write a one-sentence hypothesis before releasing the change. For example, “Showing the real shipping threshold beside the buy button will reduce delivery-related exits for UK standard items.” Compare like-for-like periods and record device, traffic source, promotions and order volume. A sale, stockout or shift to returning customers can change the mix.

On a low-volume store, several successful observed purchases and fewer delivery questions may be a better early signal than a percentage based on six checkouts.

### Calculate the rate again after a change

For a closed checkout funnel, subtract completed sessions from sessions reaching checkout, divide by sessions reaching checkout and multiply by 100. If nobody reached checkout the rate is undefined. If completions exceed starts, check the report definitions before drawing conclusions.

| Example period                  | Checkout sessions | Completed | Left without buying | Abandonment |
| ------------------------------- | ----------------: | --------: | ------------------: | ----------: |
| Before showing delivery earlier |               240 |       144 |                  96 |         40% |
| After showing delivery earlier  |               250 |       160 |                  90 |         36% |

That is a fall of four percentage points. A shift towards returning customers could also explain the result. Compare the same device, country, traffic source and number of trading days. Check overall purchases too. A clearer fee might move exits earlier in the journey.

For the lamp, £42 plus £8 delivery means £50 before any other adjustments. Check the [shipping and returns summary](/where-should-shipping-and-returns-information-appear/) against the rate for one ordinary postcode and one remote area. Try a new customer journey with guest checkout where permitted, then a supported wallet. Record the exact step at which the expected choice disappears.

## Questions store owners ask

### Should I offer free shipping to reduce abandonment?

First find out whether the problem is price, uncertainty or an unavailable delivery option. Displaying a clear charge can resolve uncertainty. Free shipping changes the economics of each order. Compare the shipping subsidy with order margin and run the numbers for a typical basket before promising it.

### Does a faster checkout always improve completion?

Speed helps a slow experience, but it cannot supply a missing delivery rate. If the page freezes or takes too long to respond on a specific phone, capture the step and device. The guide to [website speed and customer trust](/why-website-speed-matters-for-seo-conversions-and-customer-trust/) covers the performance side of the investigation.

### What should I send a developer?

Send the product URL, variant, device, delivery region, affected step and expected outcome. Include a redacted screenshot and say whether the issue affects guest, returning or express purchases. That is enough to start a focused investigation without sharing a customer’s order details.

If the problem began directly after moving platforms, also review the [store migration redirect map](/woocommerce-to-shopify-redirect-map/) for old product links leading to the wrong item.

### Why does Shopify show fewer abandoned checkouts?

A session can end before a shopper supplies contact details. The funnel counts sessions. The list in **Orders → Abandoned checkouts** contains individual records Shopify has captured. Shopify treats a checkout as abandoned when it stays incomplete for more than ten minutes after the customer has entered an email address. Use those records to look for payment events and patterns. Keep customer information out of the worksheet.

For stores using Shopify Messaging, open **Apps → Messaging → Automations** and inspect the abandoned checkout automation. Check the audience, delay, sender, message and whether another app already sends reminders. Follow [Shopify’s recovery instructions](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/abandoned-checkouts) for your setup.

With a permitted test address, verify that the link returns to the right products and that delivery still works. A recovered order can follow an independent return to the shop. Count recovery separately from the change in checkout completion, and avoid crediting every recovered sale to email.

## Find where your shoppers get stuck

Send me a product URL, the device and the checkout step that causes trouble. I can scope the fixes and how to verify them.

[Get a Shopify checkout proposal](/proposal/)
