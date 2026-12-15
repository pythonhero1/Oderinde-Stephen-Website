---
title: How to Design a Donation Page for One-Time and Monthly Giving
slug: nonprofit-recurring-donation-page
description: 'Design a donation page for one-time and monthly gifts. Check amount choices, receipts, failed payments and cancellation with a donor journey checklist.'
category: 'Industry Websites'
readingTime: 5
image: nonprofit-recurring-donation-page-editorial.webp
imageAlt: 'A miniature path past arches for gift amounts, a repeating calendar and a receipt, with a blocked card route and a confirmed tick, leading to a building with a heart and a donor settings panel'
draft: false
seoTitle: 'Nonprofit Donation Page Design for Monthly Giving'
summary: 'Follow a £20 gift through the form, receipt and cancellation route. Catch the moment a one-off gift could become monthly.'
published: '2026-12-06'
updated: '2026-12-15'
socialImage: /images/donation-page-checklist-social.jpg
socialImageAlt: 'A miniature donor path past arches for gift amounts, a monthly calendar and a receipt, with a blocked card route and a confirmation tick'
related:
  - accessible-form-error-messages
  - shopify-checkout-abandonment-audit
  - ga4-form-submission-tracking
---

A supporter wants to give £20 once. The form defaults to monthly, the payment button says only “Continue”, and the confirmation does not say when the next charge happens. Even if the charity can reverse a mistake, it has spent trust at the moment someone was trying to help.

Design a nonprofit donation page so a donor can identify the organisation, understand the purpose, choose an amount and frequency deliberately, and verify what happened afterwards. The clearest test is whether a donor can explain the commitment in their own words before submitting.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Donation page checklist</p>
  <p class="tm-download__meta">CSV · 7 columns · 6 example rows for a fictional charity appeal</p>
  <p class="tm-download__note">The amounts, dates and owners are examples, including the £1 contribution. Replace them with your own giving options and test each path in your payment provider’s sandbox, never with real donations.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/donation-page-checklist.csv" download="donation-page-checklist.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the donation page checklist</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Make the choice visible at three moments

| Moment  | What the donor should see                        | Example for a fictional charity          |
| ------- | ------------------------------------------------ | ---------------------------------------- |
| Choose  | Distinct once and recurring options              | “Give once” or “Give monthly”            |
| Confirm | Amount, currency and frequency beside the action | “Donate £20 monthly”                     |
| Receipt | Amount, timing, organisation and support route   | “Monthly gift of £20. Manage your gift…” |

Where you use suggested amounts, leave space for a custom amount. Tie an example amount to an outcome only if the organisation can substantiate it and explain how funds may be used. A simple statement of what a programme funds is more trustworthy than a precise impact claim built from guesswork.

### What goes at the top of a donation page?

Imagine a community library appeal. A plain opening could read “Help keep the reading room open after school.” A photo of the actual room, used with permission, can help someone recognise the project. Keep the amount and frequency controls within easy reach on a phone.

Offer a small set such as £10, £20 and £40 alongside “Other amount”. If you say what £20 buys, check the figure with the programme team and explain whether donations are pooled. Leave out any impact figure you cannot support.

| Form detail               | One-time choice                                      | Monthly choice                                  |
| ------------------------- | ---------------------------------------------------- | ----------------------------------------------- |
| Review                    | £20 today, once                                      | £20 today, then £20 each month                  |
| Final button              | Give £20 once                                        | Give £20 monthly                                |
| Example receipt for 5 May | £20 received on 5 May. No further payment scheduled. | £20 received on 5 May. Next payment due 5 June. |
| Help                      | Ask about this donation                              | Manage or stop monthly gifts                    |

These dates assume a provider that bills on the same day each month. Use the actual payment schedule. If an optional fee contribution adds £1, show £21 before submission and state whether that extra pound repeats.

<figure class="insight-example">
  <img src="/images/insight-examples/nonprofit-recurring-donation-page.avif" alt="The example makes the recurring amount clear in the frequency choice, the summary and the next action." width="720" height="500" loading="lazy" decoding="async" />
  <figcaption>The example makes the recurring amount clear in the frequency choice, the summary and the next action.</figcaption>
</figure>

## Give repeat donors a way to manage the relationship

Recurring giving introduces tasks beyond the first payment. Someone may need to update payment details, change an amount, obtain a receipt or stop future donations. Write those journeys down before choosing a provider. Check which actions a donor can complete personally and which the nonprofit handles. Where support is required, identify who receives the request and how they find the relevant record. Give’s donation product is one example to evaluate for recurring giving.

Verify the available donor-management and payment features of the plan under consideration. [Give donation platform overview](https://www.liquidweb.com/software/give/)

For a small organisation, draw the whole flow on one page: donor selects a frequency, provider handles payment, a receipt is issued, staff see the record, and the donor can return to manage the gift. If the payment has succeeded but the visitor closes the browser before the thank-you page loads, staff should still be able to identify the transaction. The payment provider’s confirmed record is stronger evidence than a page view.

### Try changing your mind before paying

Select monthly, enter a custom £17 and switch back to once. Read the final button aloud. Check that the payment provider also shows a single £17 gift. Repeat after using the browser’s Back button. A stale monthly setting can survive a perfectly clear change on the visible form.

Ask only for information the payment and receipt process needs. Let donors skip a dedication. Check that every advertised payment method supports the selected frequency. When an option disappears, explain why and leave the amount in place.

Test the management route in a sandbox with a fictional donor. [Stripe’s customer portal](https://docs.stripe.com/customer-management) is one example where available actions depend on configuration. If cancellations go through staff, show the contact method and expected handling time. Confirm what happens to the next scheduled charge before promising instant cancellation.

## Design the difficult moments as carefully as the happy path

Use an approved test environment for declined payments, repeated button presses and a donor returning to change a recurring gift. Check what the donor sees while the payment is processing and whether a retry could be mistaken for a second gift. On mobile, verify that a long project name or foreign currency label does not push the frequency off screen.

A receipt and a marketing subscription serve different purposes. Make communication preferences understandable and follow the organisation’s actual policies. Keep payment data inside the approved provider flow. The website should avoid collecting information staff have no operational reason to retain.

## What should a fundraiser measure?

Count confirmed gifts separately from clicks, and distinguish new recurring commitments from individual instalments. Compare the donation page with support questions and payment failures. If gifts rise but so do requests to reverse accidental recurring commitments, the form needs a clearer decision point. A fair checkout makes the right commitment easy for the donor to recognise and manage.

## Should monthly giving be preselected?

Make the initial selection clear and easy to change, and reflect it beside the final action. Check that first-time supporters can correctly explain the chosen frequency. Use that observation when deciding the default.

A donation form also needs [a usable error and recovery path](/accessible-form-error-messages/).

## Plan a clear donor journey

Send the giving page and the steps your staff use to reconcile payments or help donors change a gift. For the implementation scope, see [website solutions for organisations](/business-website-solutions/).

[Discuss this website project](/proposal/)
