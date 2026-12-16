---
title: How to Design Useful Empty and Loading States
slug: how-to-design-useful-empty-and-loading-states
description: 'Write empty, loading and error states for a booking calendar. Use sample UI copy, retry rules and a CSV checklist to prevent confusing or duplicate submissions.'
category: 'Design and Development'
readingTime: 4
image: how-to-design-useful-empty-and-loading-states-editorial.webp
imageAlt: 'Three glass domes on a dark desk holding a magnifying glass, a glowing hourglass and a cracked tile with tools, each above a status button'
socialImage: /images/booking-ui-states-social.jpg
socialImageAlt: 'Three glass domes on a dark desk holding a magnifying glass, a glowing hourglass and a cracked tile with tools, each above a status button'
published: '2026-12-06'
draft: false
seoTitle: 'Empty and Loading States UX With Booking UI Examples'
summary: 'A blank calendar can mean no slots, a slow response or a failed request. Each needs different wording and a different action.'
updated: '2026-12-16'
related:
  - how-to-structure-appointment-pages-for-a-healthcare-practice
  - how-to-design-property-filters-buyers-can-understand
  - how-to-test-navigation-labels-before-designing-menus
---

Design the state a visitor reaches when there is no result, data is loading or the operation failed. Each state should communicate what the application knows and provide the appropriate next action.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Booking interface state checklist</p>
  <p class="tm-download__meta">CSV · 5 columns · 6 example rows</p>
  <p class="tm-download__note">Replace the fictional examples with your own data. Check any totals after editing.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/booking-ui-states.csv" download="booking-ui-states.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the booking interface state checklist</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Map a booking example

While a calendar loads, retain the chosen location and dates. If there are no appointments, let the visitor choose a different date. If the request fails, preserve selections and show a retry or support route. If a booking may have gone through, explain how to verify its status before inviting another submission.

<figure class="insight-example">
  <img src="/images/insight-examples/how-to-design-useful-empty-and-loading-states.avif" alt="An empty booking state keeps the chosen service and branch while offering the next available day." width="720" height="500" loading="lazy" decoding="async" />
  <figcaption>An empty booking state keeps the chosen service and branch while offering the next available day.</figcaption>
</figure>

### What should the screen say while someone waits?

A visitor has chosen Tuesday at the Riverside branch. The browser has asked for times. Until the reply arrives, the only reliable fact is that the request is underway. Showing “No appointments” for half a second can send someone to a different branch.

| What the application knows     | Example message                                       | Useful action                  |
| ------------------------------ | ----------------------------------------------------- | ------------------------------ |
| Still waiting                  | Checking Tuesday at Riverside…                        | Keep the date picker available |
| Search completed with no slots | No times left here on Tuesday                         | Check Wednesday                |
| Search failed                  | We couldn’t load Tuesday’s times                      | Retry the search               |
| Sign-in expired                | Sign in to view your appointments                     | Sign in                        |
| Submission outcome unknown     | We couldn’t confirm whether your booking went through | Check my bookings              |
| Reservation confirmed          | You’re booked for Tuesday at 10 am                    | View booking                   |

The last two rows deserve different buttons. It is usually reasonable to repeat a search. Repeating a reservation after losing the response can produce two bookings. Check the saved record or provide a support route before offering another attempt.

## Put states into the component handoff

Specify the visible text, action and keyboard behaviour. Keep any loading animation supplementary to a usable status message. Ask what should remain visible when the network is slow or movement is reduced.

### When should you use a skeleton screen?

Use placeholder rows when the final layout is predictable. Reserve the height of the expected slots so the next control stays in place. A short status line may be enough for a small calendar. If the response arrives quickly, avoid flashing a large animated panel. Keep decorative placeholders out of the accessibility tree and respect reduced motion preferences.

Keep a status region in the page before changing its message. For example, a developer can update the text inside the following element when results arrive.

```html
<p role="status">Checking Tuesday at Riverside…</p>
```

Announce the useful result once. Keep focus on the control the visitor used where it still exists. If a retry button disappears, make sure the next meaningful control can be reached. See [W3C guidance on status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html).

For an account with no saved appointments, explain how to make the first one. For an existing list narrowed to zero, show the current filters and let the visitor remove one. The same empty layout can support both tasks with different copy.

## How do I know the example works?

Force each condition on a test build and ask someone what happened and what they would do next. Record whether the resulting action solves the situation. Update the component for a recurring problem.

### Test a reply that arrives out of order

Choose Tuesday and immediately switch to Wednesday. Let Wednesday return first with two times, then let Tuesday return with none. The heading, results and spoken update should still refer to Wednesday. Ignore an older response once a newer selection has replaced it.

Also try an interrupted connection after pressing Confirm. A useful [appointment page](/how-to-structure-appointment-pages-for-a-healthcare-practice/) gives the visitor a route to check the outcome without starting again. Use fictional bookings in a test environment.

## Need help applying this to your website?

See the [related website service](/platforms/figma/) or [request a proposal](/proposal/).
