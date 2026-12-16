---
title: How to Set a Third-Party Script Budget for a Landing Page
slug: how-to-set-a-third-party-script-budget-for-a-landing-page
description: 'Set a third-party JavaScript budget for a landing page. Compare requests, transferred bytes and main-thread time with a CSV for booking, chat and analytics.'
category: 'Design and Development'
readingTime: 4
image: how-to-set-a-third-party-script-budget-for-a-landing-page-editorial.webp
imageAlt: 'A clipboard checklist of script icons with small coin stacks, beside a laptop, a calculator and glowing icons for analytics, chat and tracking'
socialImage: /images/landing-page-script-budget-social.jpg
socialImageAlt: 'A clipboard checklist of script icons with small coin stacks, beside a laptop, a calculator and glowing icons for analytics, chat and tracking'
published: '2026-12-06'
draft: false
seoTitle: 'Third-Party Script Budget for Landing Pages With Example'
summary: 'A chat widget fits the download limit but still makes a booking page miss its processing budget.'
updated: '2026-12-16'
related:
  - why-hero-image-lcp-is-still-slow
  - how-to-design-useful-empty-and-loading-states
  - how-to-set-a-website-budget-for-year-two
---

Start a script budget by listing the services a landing page loads and what business outcome each supports. Review the work the scripts cause on a representative device, including requests and main-thread time.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Landing page script register</p>
  <p class="tm-download__meta">CSV · 7 columns · 4 example rows</p>
  <p class="tm-download__note">Replace the fictional examples with your own data. Check any totals after editing.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/landing-page-script-budget.csv" download="landing-page-script-budget.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the landing page script register</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Compare two traces

A campaign page loads a booking widget, chat, analytics and a testimonial carousel. Capture a trace with the ordinary configuration. Then disable one optional integration in a safe test and compare the same conditions. Check that booking and any required measurement still work.

### What belongs in a landing page performance budget?

For a worked example, imagine a returning visitor who has already allowed analytics. Count the first five seconds after navigation with no interaction. Use a cold cache and the same device profile throughout. Count all vendor requests, the compressed JavaScript transferred and the time spent on attributable main-thread work in that window.

| Service      | Requests | JS transferred | Main-thread work |
| ------------ | -------: | -------------: | ---------------: |
| Booking      |        4 |          42 KB |            85 ms |
| Analytics    |        2 |          18 KB |            20 ms |
| Chat         |        3 |          19 KB |           110 ms |
| Testimonials |        2 |          12 KB |            35 ms |
| Total        |       11 |          91 KB |           250 ms |

The campaign team chooses limits of eight requests, 80 KB and 180 ms for this example. Removing the carousel leaves nine requests, 79 KB and 215 ms. Bytes pass. The other two limits still fail. Moving chat behind its own button as well leaves a projected six requests, 60 KB and 105 ms. Measure again because integrations can load shared dependencies.

These figures illustrate a decision. They are neither industry limits nor measurements of a particular vendor. Total processing time cannot tell you how long a single tap waited.

## Agree a decision rule

Put the largest costs beside the value of each integration. A click-to-load embed may suit a secondary testimonial panel. A central booking action needs a deliberate performance and failure plan. Verify consent and loading behaviour under the site's actual settings.

### How to tell which tag caused the delay

1. In the browser’s Network panel, inspect the initiator of requests made by the tag manager. Record the service that ultimately uses each request. Count shared resources once.
2. In a Performance recording, find the first tap on Book and follow the work until the next visible response. Note whether the button responds while the calendar loads.
3. Repeat with one optional service removed. Keep the same page, cache state, network conditions and consent choice. Compare several runs.
4. Repeat the journey before a consent choice and after rejection. Check that the booking route still works and optional tags respect those choices.

A deferred script can still run just as someone taps. If chat now waits for a click, check the first chat interaction too. Show that the request is underway and offer an alternative contact route if the provider fails.

## How do I keep the budget working?

Give each script an owner and review trigger. Record dependency changes in release notes. Recheck a mobile trace after adding a campaign tool so a previously fast page does not accumulate unrelated work unnoticed.

For each new tag, ask what decision its data will change, which existing tag it replaces and when the owner will review it. A marketing team can change a container without a website release. Include that route in the approval process.

If the delay appears before anyone touches the page, [identify the largest visible element](/why-hero-image-lcp-is-still-slow/) separately. A slow first view and a slow response to Book can have different causes.

## Need help applying this to your website?

See the [related website service](/website-performance/) or [request a proposal](/proposal/).
