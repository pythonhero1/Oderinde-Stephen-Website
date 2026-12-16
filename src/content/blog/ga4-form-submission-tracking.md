---
title: How to Track Form Submissions and Real Leads in GA4
slug: ga4-form-submission-tracking
description: 'Track successful form submissions in GA4 with generate_lead. Compare GTM triggers, prevent duplicate events and reconcile accepted forms with CRM records.'
category: 'Analytics and Automation'
readingTime: 8
image: ga4-form-submission-tracking-editorial.webp
imageAlt: 'A laptop showing an analytics chart and a form-to-event flow, beside a screen of ticked form checks and a sand timer'
socialImage: /images/ga4-form-tracking-tests-social.jpg
socialImageAlt: 'A laptop showing an analytics chart and a form-to-event flow, beside a screen of ticked form checks and a sand timer'
published: '2026-12-06'
draft: false
seoTitle: 'GA4 Form Submission Tracking for Confirmed Leads'
summary: 'Follow an inline proposal form from a successful response to a qualified enquiry, then check which records belong in the conversion rate.'
updated: '2026-12-16'
related:
  - how-to-set-a-third-party-script-budget-for-a-landing-page
  - how-to-audit-a-prospects-website-before-writing-a-proposal
  - shopify-checkout-abandonment-audit
---

Your monthly report shows 28 enquiries. Your inbox shows 17. Before changing the ad budget or rebuilding the form, answer one question: what did the website count? A visitor can press Send twice, leave a required field blank or submit successfully after declining analytics. Each produces a different trail.

In Google Analytics 4 (GA4), track a confirmed enquiry by sending the recommended `generate_lead` event after the form system accepts the submission. Keep form starts and submissions as diagnostic signals, then reconcile measured enquiries with accepted records and CRM outcomes. This lets a business see where people struggle and which enquiries its team can actually serve.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">GA4 form tracking test log</p>
  <p class="tm-download__meta">CSV · 5 columns · 6 example rows</p>
  <p class="tm-download__note">Replace the fictional examples with your own data. Check any totals after editing.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/ga4-form-tracking-tests.csv" download="ga4-form-tracking-tests.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the ga4 form tracking test log</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Agree what a lead means before configuring a tag

For a quotation form, write a plain-language definition. For example, “One accepted request for a new website quotation, recorded by the form system.” A repeated attempt that resends the same request counts once under this definition. A newsletter subscription, a support ticket and a click to open an email app serve different purposes. Give each action its own description before choosing what matters in reporting.

A successful form submission also differs from a qualified lead. Sales might require a suitable project, service area and timeframe before marking the enquiry qualified. That decision happens later. Agree where it is recorded and who updates it. The guide to [planning a website that generates qualified leads](/how-to-plan-a-business-website-that-generates-qualified-leads/) helps teams define fit before they decide how to measure it.

| Stage             | Observable signal                                          | What it tells the team                |
| ----------------- | ---------------------------------------------------------- | ------------------------------------- |
| Interest          | A booking or proposal link is selected                     | The visitor intends to explore        |
| Start             | The visitor begins interacting with the form               | The form was reached and used         |
| Accepted enquiry  | The application confirms the submission and keeps a record | A request reached the business system |
| Qualified enquiry | Sales marks that request as a genuine fit                  | The request met the agreed criteria   |

### Which event should count towards the enquiry target?

Imagine a visitor clicks Get a quote, begins the form and receives a validation error. Marketing has evidence of interest. Sales has nothing to follow up yet. The tracking plan should let both statements be true.

Keep a journey event such as `proposal_click` separate from the confirmed `generate_lead`. If the sales team later accepts the enquiry as a fit, a CRM integration can report `qualify_lead`. Reserve `close_convert_lead` for the agreed converted stage. A second stage describes the same opportunity. Adding every stage together would count the person repeatedly.

Give each stage an owner and a written condition. A CRM status change can be audited against the sales record. A browser generally cannot see that later decision.

## Choose a success signal the form can support

Google's enhanced measurement can collect `form_start` and `form_submit` for supported interactions. Inspect their behaviour on the actual website. A browser submission does not establish that the application accepted the data, created a CRM record or delivered a notification. Use those additional records to investigate the difference. [GA4 enhanced measurement events](https://support.google.com/analytics/answer/9216061)

For an inline form, ask the developer to use the form system's confirmed success callback. For a form that redirects, a dedicated confirmation page can work when only accepted requests reach it and reloading it cannot generate a second lead. With an embedded provider, use its documented success integration if available. If you can only observe the click that opens the provider, report that click separately until you can verify completion.

Send `generate_lead` once from the integration you choose. Inspect existing plugins, the tag manager and custom code first. Two integrations can both be correctly configured in isolation and still count the same success twice. In GA4, verify whether the event is marked as a key event in the relevant property. Keep event names consistent, including case. [Google's recommended event definition](https://developers.google.com/analytics/devguides/collection/ga4/reference/events#generate_lead) · [GA4 key events](https://support.google.com/analytics/answer/13128484)

### Example GTM setup for an AJAX form

Suppose an inline proposal form stays on the same URL. Ask the developer to publish a single internal message after the service confirms a new accepted request. The form integration must suppress repeated callbacks for that request. This example illustrates the message only.

```js
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  event: 'proposal_accepted',
  form_name: 'proposal',
});
```

1. In Google Tag Manager, create a Custom Event trigger for `proposal_accepted`. Read `form_name` using a Data Layer Variable.
2. Configure one GA4 Event tag for the intended stream. Use `generate_lead` as the event name and pass the controlled form label. Apply the site’s consent requirements.
3. In Preview, confirm one firing after an accepted test and none after a rejected one. Verify the resulting event in DebugView using an isolated test setup.
4. If the form already sends `generate_lead` directly, keep a single implementation. Adding this example alongside it would duplicate the event.

For a form inside another provider’s frame, ask for its documented completion signal. A visible thank-you message can help with diagnosis, but a message retained from an earlier attempt can appear twice.

## What information belongs in the event?

A label such as `form_type = proposal` or `service_group = ecommerce` can distinguish forms without exposing the contents. Use a small approved list of values. Keep enquiry text, names, phone numbers and email addresses out of Analytics. Also check page URLs and titles. A confirmation URL containing an email address can pass personal data through ordinary page measurement. [Google Analytics guidance on personally identifiable information](https://support.google.com/analytics/answer/6366371)

If you pass a monetary value, document what it represents and supply the currency as specified by Google. A £5,000 project budget entered in a form is a prospect's estimate. It does not make that submission worth £5,000 in revenue. A small team without a defensible valuation can start by counting accepted and qualified enquiries.

Avoid copying the whole response into a data layer. Inspect the URL and page title as well as explicit event parameters. A form can omit the email field from the event yet expose it in a redirect URL. Use only an agreed, non-identifying label for the form.

Read the CSV counts as totals for one logical test journey. A receipt refresh after one accepted request should leave the total at one. The consent example assumes the site blocks analytics until acceptance. Keep test records out of production and check that tag changes respect the existing [script and consent rules](/how-to-set-a-third-party-script-budget-for-a-landing-page/).

## Test the failures as carefully as the successful submission

Use test details, a controlled form record and GA4 DebugView with debugging enabled. Write the expected outcome before trying each case. Test the desktop form and the mobile version, and test the site's configured consent choices. A successful submission must still reach the business when optional analytics collection is unavailable. [Verify events in GA4 DebugView](https://support.google.com/analytics/answer/7201382)

| Test action                                          | Expected business record | Expected measured lead with analytics enabled |
| ---------------------------------------------------- | ------------------------ | --------------------------------------------- |
| Leave a required field blank and press Send          | None                     | Zero                                          |
| Submit valid details and receive confirmation        | One accepted request     | One                                           |
| Refresh the thank-you screen                         | Same request             | No additional event                           |
| Simulate a failed submission in the test environment | None                     | Zero                                          |
| Double-tap Send on a slow connection                 | One logical request      | One for that request                          |

If the business record exists while the notification email is missing, investigate email delivery. If the form failed validation while Analytics recorded a lead, inspect the trigger. If the CRM contains duplicates, deduplicate the underlying submission as well as the reporting. A cleaner dashboard cannot fix two follow-up emails sent to the same person.

## Reconcile GA4, the inbox and the CRM

Suppose an illustrative week ends with 20 accepted form records, 16 observed GA4 lead events and eight qualified enquiries in the CRM. If all 20 accepted enquiries have been reviewed, the qualification rate for that group is 8 ÷ 20, or 40%. Dividing eight by the 16 GA4 events would mix a sales population with a measured subset and yield a misleading 50%.

Compare the same forms, dates and time zone. Exclude test entries consistently, allow time for sales review, and check whether spam was counted at submission and removed later. Analytics consent, browser restrictions and delivery issues can each produce gaps. You rarely need to force the totals into agreement. You do need a written explanation of what each total describes.

## Questions to ask when the numbers change

### Can I track a phone or WhatsApp click as a lead?

Track the click if it helps you understand intent. The site usually cannot tell whether a conversation took place. Count the enquiry at the point where your team can verify it, and label any click metric clearly.

### Why did leads double after a site redesign?

Compare accepted form records before and after launch. If records stayed flat, look for two success listeners, an old tag firing alongside a new plugin, repeat confirmation-page loads or a changed definition. If accepted records also rose, examine traffic sources and qualification before attributing the gain to the design.

### What does a useful dashboard show?

Show starts, accepted requests, observed lead events and qualified requests with their definitions and owners. Keep a change log alongside the chart. If you need a practical handover, [website analytics dashboards](/analytics-dashboards/) cover reporting and [CRM and email integrations](/crm-email-integrations/) cover the flow from form to follow-up.

If the form works but the enquiries are consistently a poor fit, try [rewriting the service page around the questions buyers ask](/answer-ready-service-pages/).

## Make your enquiry numbers explainable

Send me the form URL, the form provider and the name of the CRM or inbox that receives it. I can scope a tracking setup your team can verify.

[Get a tracking proposal](/proposal/)
