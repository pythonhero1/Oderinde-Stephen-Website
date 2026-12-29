---
title: What Should an Enterprise Website Launch Rehearsal Cover?
slug: what-should-an-enterprise-website-launch-rehearsal-cover
description: Rehearse an enterprise website launch with a timed cutover plan, named decision makers, a CRM routing failure and rollback tests. Download the runbook.
category: 'Business Systems'
readingTime: 5
image: what-should-an-enterprise-website-launch-rehearsal-cover-editorial.webp
imageAlt: 'Rehearse your website launch: an enterprise website on a monitor beside a launch runbook for timeline, owners, CRM routing and rollback and a go or no-go card.'
draft: false
seoTitle: 'Enterprise Website Launch Rehearsal: Go or No Go Checklist'
summary: A form can show success while the enquiry goes to the wrong team. Use this timed exercise to test your launch decision.
published: '2026-12-06'
updated: '2026-12-15'
socialImage: /images/blog/what-should-an-enterprise-website-launch-rehearsal-cover.jpg
socialImageAlt: 'Rehearse your website launch: an enterprise website on a monitor beside a launch runbook for timeline, owners, CRM routing and rollback and a go or no-go card.'
related:
  - first-72-hours-after-website-launch
  - when-should-two-corporate-websites-merge
  - who-controls-my-business-domain
---

An enterprise launch rehearsal should test the people, decisions and systems involved in moving the site. Use a safe preview and work through representative customer tasks and one plausible failure. Record a decision owner rather than assuming a team will decide collectively under time pressure.

A customer sees “Thank you” after submitting a regional enquiry. The sales team never receives it. A project team that stops at the confirmation screen would call that a successful launch. The rehearsal should follow the enquiry until the intended recipient can find and act on it.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Launch rehearsal runbook</p>
  <p class="tm-download__meta">CSV · 13 columns · 9 example steps across a 45 minute exercise</p>
  <p class="tm-download__note">The roles and timings are examples. Replace them with real people, deputies and agreed deadlines. Use synthetic test records and isolated destinations, never the production site or real customers.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/launch-rehearsal.csv" download="launch-rehearsal.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the launch rehearsal runbook</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Run a tabletop scenario

Suppose a multinational business is releasing a new enquiry form. The preview sends a correctly completed French enquiry to the general UK test queue. The form looks fine, the thank you page loads and a record exists. The routing rule is wrong.

Ask the team three questions before suggesting a fix. Who can stop the release? Can the affected region be isolated without affecting other routes? Who will find enquiries received during the fault and ensure they are handled once?

| Role                | Decision or proof                                       | Deputy exercise                                     |
| ------------------- | ------------------------------------------------------- | --------------------------------------------------- |
| Release lead        | Approves launch, hold or rollback                       | Ask the deputy to make the decision halfway through |
| Platform owner      | Confirms the build, cutover sequence and recovery route | Locate the last tested release                      |
| Regional sales lead | Confirms queue, ownership and response path             | Find the same test reference independently          |
| QA lead             | Retests the full visitor journey                        | Reproduce the error on a second device              |
| Communications lead | Records impact and the next update time                 | Draft an internal status note                       |

### A 45 minute practice run

1. **Minutes 0 to 5.** Confirm the release identifier, preview address, contacts and decision time. Check that notifications, payments and integrations point to test destinations. Stop if a real customer could receive a test message.
2. **Minutes 5 to 15.** Run a normal enquiry and confirm its reference in the receiving queue. Test a missing required field, a long translated heading and a mobile retry. Include login, search or sandbox checkout if they are essential journeys.
3. **Minutes 15 to 25.** Introduce the routing failure in the exercise. Record expected and actual results, the affected market and the time detected. Ask the deputy to lead if the usual decision maker is unavailable.
4. **Minutes 25 to 35.** Choose a reversible response. Restore the last approved routing configuration in preview or rehearse a documented fallback. Repeat the failed route and one unaffected region.
5. **Minutes 35 to 45.** Reconcile test records, check for duplicate notifications, record the decision and assign each outstanding issue a deadline. Extend the exercise if evidence is incomplete.

## Rehearse the evidence

### What should the team check before cutover?

Confirm who controls the [domain, DNS and mail settings](/who-controls-my-business-domain/), hosting, TLS certificate, CDN and deployment. Identify the release snapshot and demonstrate that a restore works in isolation. A backup timestamp alone cannot tell the team how long recovery will take.

Check redirects for popular pages and important deep links. Inspect the final HTTP response, canonical URL, metadata and production sitemap. Keep staging private. Verify the production build will not inherit staging indexing restrictions. Review analytics and consent behaviour using a test property or approved test method.

For each issue, capture the build, time and time zone, viewport, region, steps, expected result, observed result and anonymised reference. A useful entry reads “FR form, mobile, rehearsal 17. Confirmation shown. Reference R17 appeared once in UK test queue and zero times in FR. Regional lead confirmed.” Avoid customer details in screenshots.

### When should we roll back?

Agree the decision rule before release, and note which changes need explicit release approval. For this exercise, a missing enquiry or an incorrect recipient blocks launch until corrected and verified. A wrapping heading may be accepted if the text is readable, controls work and an owner has a repair date. The consequences determine the decision.

If a fault appears after publication, returning to an older build may leave new data in a different system. Name the person who will preserve, reconcile and follow up those records. Check the restored journey from the front end to the receiving queue before announcing recovery. [Google’s launch engineering guidance](https://sre.google/sre-book/reliable-product-launches/) provides broader context for release reviews.

## When is the rehearsal finished?

Finish when the team can describe the failure, find the right owner, choose a reversible response and show what a successful retest looks like. They should be able to show which build was tested, who authorised the decision, what failed and which evidence closed the issue. If the fallback depends on an unavailable person or an untested restore, record a hold and repeat that part.

Transfer unresolved actions into the [first 72 hours after launch](/first-72-hours-after-website-launch/) with a named owner. Repeat critical checks on the live domain after an approved release.

## Need help applying this to your website?

Send the planned release window, the customer journey with the highest impact and the team that should receive the result. I can build the rehearsal into your [website migration plan](/website-migration/).

[Request a launch rehearsal](/proposal/)
