---
title: 'What Should I Check in the First 72 Hours After a Website Redesign?'
slug: 'first-72-hours-after-website-launch'
description: 'Check forms, redirects, campaign links and search settings after a redesign. Use a 72 hour launch log to assign urgent fixes and verify each recovery.'
category: 'Website Delivery'
readingTime: 5
image: first-72-hours-after-website-launch-editorial.webp
imageAlt: 'A paper-craft scene with a launched rocket, an hourglass and a clipboard checklist for forms, redirects, crawling and location pages, beside a board of team members with ticks'
socialImage: /images/launch-watch-social.jpg
socialImageAlt: 'A paper-craft scene with a launched rocket, an hourglass and a clipboard checklist for forms, redirects, crawling and location pages, beside a board of team members with ticks'
published: '2026-12-06'
draft: false
seoTitle: 'First 72 Hours After Website Launch | A Checklist'
summary: 'Follow a missing quote from a confirmation screen to the right inbox and decide when to escalate.'
updated: '2026-12-16'
related:
  - how-to-test-website-redirects-before-deployment
  - wordpress-backup-restore-rehearsal
  - ga4-form-submission-tracking
---

A redesigned site looks fine on the homepage. Meanwhile, an old price guide sends customers to an error page and the proposal form delivers to a former employee. Launch checks should follow the routes that earn money, answer customer questions and keep old links useful. Start with real customer tasks and assign an owner to each failure.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Launch monitoring log</p>
  <p class="tm-download__meta">CSV · 5 columns · 4 example rows</p>
  <p class="tm-download__note">Replace the fictional examples with your own data. Check any totals after editing.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/launch-watch.csv" download="launch-watch.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the launch monitoring log</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Build a launch watchlist before switching

Pick a handful of representative old landing pages, one route from a live campaign, an order or enquiry flow, and the pages staff update regularly. Keep the original URL, expected result and business owner in the same record. For a move with changed URLs, compare the list with Google's site-move guidance and the final redirect map.

| When               | Test                                                      | Record                                                |
| ------------------ | --------------------------------------------------------- | ----------------------------------------------------- |
| Immediately        | Open high-priority old URLs and follow their destinations | Response, final page and whether the task still works |
| Same day           | Submit a designated test enquiry or complete a test order | Confirmation and matching staff-side record           |
| Day one            | Check indexing directives and production canonical paths  | Representative URL results and sitemap status         |
| Days two and three | Review support reports and retest fixes                   | Issue, owner, decision and evidence                   |

<div class="ia-tool ia-check" role="group" aria-labelledby="ia-check-title">
<p class="ia-tool__title" id="ia-check-title">Launch checklist: tick each test and name its owner</p>
<p class="ia-tool__hint">Your ticks and names stay in this browser tab only. Use the text version below to print or copy.</p>
<div class="ia-check__stages">
<fieldset class="ia-stage"><legend><span>1</span>Launch day</legend>
<label class="ia-tick"><input type="checkbox" />Open high-priority old URLs and follow their destinations</label>
<label class="ia-tick"><input type="checkbox" />Submit a designated test enquiry or complete a test order</label>
<label class="ia-owner">Owner<input type="text" autocomplete="off" placeholder="Name" /></label>
</fieldset>
<fieldset class="ia-stage"><legend><span>2</span>Day one</legend>
<label class="ia-tick"><input type="checkbox" />Check indexing directives and production canonical paths</label>
<label class="ia-tick"><input type="checkbox" />Record representative URL results and sitemap status</label>
<label class="ia-owner">Owner<input type="text" autocomplete="off" placeholder="Name" /></label>
</fieldset>
<fieldset class="ia-stage"><legend><span>3</span>Days two and three</legend>
<label class="ia-tick"><input type="checkbox" />Review support reports and retest fixes</label>
<label class="ia-tick"><input type="checkbox" />Record issue, owner, decision and evidence</label>
<label class="ia-owner">Owner<input type="text" autocomplete="off" placeholder="Name" /></label>
</fieldset>
</div>
<details class="ia-print"><summary>Printable text version</summary>
<pre>LAUNCH CHECKLIST: FIRST 72 HOURS
----------------------------------------------------------
1. LAUNCH DAY                         Owner: ______________
[ ] Open high-priority old URLs and follow their destinations
    Record: response, final page and whether the task still works
[ ] Submit a designated test enquiry or complete a test order
    Record: confirmation and matching staff-side record
----------------------------------------------------------
2. DAY ONE                            Owner: ______________
[ ] Check indexing directives and production canonical paths
    Record: representative URL results and sitemap status
----------------------------------------------------------
3. DAYS TWO AND THREE                 Owner: ______________
[ ] Review support reports and retest fixes
    Record: issue, owner, decision and evidence</pre>
</details>
</div>

### Who should act when a quote goes missing?

At 09:05 the customer sees a confirmation. At 09:10 sales reports an empty inbox. Start by checking whether the enquiry exists in the approved submission record. If it does, preserve the reference, give the assigned team access through its usual process and investigate notification routing. Asking the customer to submit again could create a duplicate.

If no record exists, offer a working contact route and escalate immediately. Identify when delivery last worked and check the intervening requests. Before reverting a release, ask whether a rollback could overwrite orders received since launch. A routing correction may be safer.

### What evidence closes a launch issue?

For the old price guide, record the original address, response and final destination. Follow a tagged campaign link too. A successful response on the homepage still leaves a customer searching for the guide. Use the [redirect test procedure](/how-to-test-website-redirects-before-deployment/) to check the exact destination.

For the form, record a successful controlled receipt at the intended destination and confirm that staff reviewed any missed requests. For search, check that public pages use production canonicals, allow intended crawling and have no accidental indexing exclusions. Hand over unresolved items at hour 72 with a named owner and next review date. A ranking change by itself cannot diagnose a failed release.

## Test what the visitor actually sees

Open a saved old product link on a phone. The final page should contain the product or a genuine equivalent. A redirect can look healthy in a report while taking the visitor to a generic category. Open a campaign link as a signed-out customer and try the action all the way through. Use the appropriate test arrangement for payments and orders.

Inspect production, because a staging success can hide differences in access, routing or configuration. A production page that still carries a preview noindex directive deserves immediate review. Record the actual response and the exact page affected. Keep the preview controls appropriate to the preview environment.

## Decide what needs immediate attention

A widespread ordering failure, a form that loses genuine enquiries, and an outdated date in a low-traffic article need different responses. Put someone in charge of the launch decision and agree in advance when to temporarily switch a route or revert a release. After any intervention, repeat the customer's task and verify the corresponding staff record. For an ecommerce move, account for orders placed after cutover before restoring an old application or database.

## When should I judge search performance?

Use the first 72 hours to catch faults and establish records. Compare indexing and traffic over a period appropriate to the site and migration. A clean technical check on Tuesday cannot establish what customers will search for next month. Keep a dated log of fixes and major launch changes so the team can make sense of later reports.

<div class="ia-next">
<a class="ia-next__service" href="/website-redesign/">Explore the related service or site guidance →</a>
<a class="ia-next__cta" href="/proposal/">Plan your redesign launch</a>
<p class="ia-next__read">Background reading: <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" rel="noopener">Google Search Central on site moves with URL changes</a></p>
</div>
