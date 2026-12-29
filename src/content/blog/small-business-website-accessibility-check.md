---
title: 'How Can I Run a First Accessibility Check on My Business Website?'
slug: 'small-business-website-accessibility-check'
description: 'Check a customer journey with a keyboard, zoom and a free accessibility tool. Record blocked actions, assign fixes and repeat the checks after changes.'
category: 'Design and Development'
readingTime: 4
image: small-business-website-accessibility-check-editorial.webp
imageAlt: 'Your first accessibility check: a business website on a laptop beside a keyboard with the Tab key highlighted and keyboard, zoom and check badges.'
socialImage: /images/blog/small-business-website-accessibility-check.jpg
socialImageAlt: 'Your first accessibility check: a business website on a laptop beside a keyboard with the Tab key highlighted and keyboard, zoom and check badges.'
published: '2026-12-06'
draft: false
seoTitle: 'Small Business Website Accessibility Checklist'
summary: 'Follow a customer from the menu to a booking and record the first point where they need help.'
updated: '2026-12-16'
related:
  - accessible-form-error-messages
  - how-to-design-useful-empty-and-loading-states
  - trade-website-quote-request-form
---

A homepage may look polished while a keyboard user cannot find the menu button or a customer enlarging text cannot reach the booking action. Start a website accessibility review with a few important journeys. Record the page, input method, observed behaviour and the task affected. W3C's Easy Checks guidance is a starting point for a preliminary review.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Accessibility walkthrough log</p>
  <p class="tm-download__meta">CSV · 5 columns · 4 example rows</p>
  <p class="tm-download__note">Replace the fictional examples with your own data. Check any totals after editing.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/accessibility-walkthrough.csv" download="accessibility-walkthrough.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the accessibility walkthrough log</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Walk the same route your customer takes

Choose a page where an important task begins. Use the keyboard to reach the main menu, find the service and open the enquiry or booking route. Observe whether focus is visible and whether the sequence makes sense. If an overlay opens, check whether you can operate it and return to your previous place.

| Check               | Useful observation                                            |
| ------------------- | ------------------------------------------------------------- |
| Keyboard navigation | Which control receives focus and can the user see it?         |
| Headings            | Can someone tell what each section is about?                  |
| Image alternatives  | Does the text convey the information the picture contributes? |
| Text enlargement    | Can the visitor still read and act without losing controls?   |
| Form recovery       | Can an invalid entry be found and fixed?                      |

<div class="ia-tool ia-issue" role="group" aria-labelledby="ia-issue-title">
<p class="ia-tool__title" id="ia-issue-title">Sample issue report</p>
<ol class="ia-issue__track" aria-label="Status"><li class="is-done">Reported</li><li class="is-done">Fixed</li><li class="is-done">Retested</li></ol>
<dl class="ia-issue__fields">
<div><dt>Page</dt><dd>Mobile menu, Services submenu</dd></div>
<div><dt>Input method</dt><dd>Keyboard: Enter to open, Tab to move</dd></div>
<div><dt>Browser and viewport</dt><dd>Desktop browser, window narrowed to a phone-sized width</dd></div>
<div><dt>Observed result</dt><dd>After opening Services with Enter, Tab moves behind the visible overlay before reaching the first submenu link.</dd></div>
<div><dt>Impact</dt><dd>The user cannot reliably choose a service.</dd></div>
<div><dt>Retest</dt><dd>Original task repeated after the fix: focus stays inside the overlay. Another page using the same menu component behaves the same way.</dd></div>
</dl>
</div>

### A five minute check for a booking page

Start at the homepage with the mouse set aside. Use Tab to reach the menu and Shift plus Tab to go back. Activate links with Enter and buttons with Enter or Space. Open the booking dialog, close it with Escape and look for focus on the button that opened it. If you lose your place, write down the last control you could see.

Enlarge the page to 200%. Then try a 320 CSS pixel wide view, equivalent to 400% zoom from a 1,280 pixel content area. Can you read the appointment details and reach Continue without moving left and right? A calendar grid may need two dimensions. The surrounding instructions should still wrap.

On a private preview, leave the email field incomplete. Follow the [error message](/accessible-form-error-messages/) back to the field and check that the chosen appointment survives correction.

Run a free checker such as WAVE on the same public page. It may identify a missing label. It takes a reader to judge whether three buttons called “Select” identify their respective appointments. Fix the issue that prevents booking first, then repeat the same steps on another page using that component. Record the remaining untested states alongside the result.

## Record a problem a teammate can reproduce

“Keyboard does not work” leaves much to interpret. Try “On the mobile menu, after opening Services with Enter, Tab moves behind the visible overlay before reaching the first submenu link.” Include the page, browser and relevant viewport. Explain the impact: the user cannot reliably choose a service. Check whether another page using the same component behaves similarly.

Use a short scenario for each form. Enter two valid fields and one invalid value, then attempt to submit. Verify that the error is perceivable and the valid entries survive. For images, ask which information is missing when the image cannot be seen. The logo and a decorative background can serve different roles even when both are pictures.

## Does a quick check establish accessibility?

A preliminary check helps discover barriers and plan a fuller review. Automated scans can also find some issues. Representative manual tasks and testing with disabled users can reveal problems those methods miss. Record the scope you actually tested, and route recurring component failures to the people who can repair the shared implementation.

After a fix, repeat the original task and check another page using the same component. Keep a small log with an owner and a retest result. That gives the business a way to protect the change when a theme, plugin or design is updated.

<div class="ia-next">
<a class="ia-next__service" href="/accessibility/">Explore the related service or site guidance →</a>
<a class="ia-next__cta" href="/proposal/">Review a customer journey for accessibility</a>
<p class="ia-next__read">Background reading: <a href="https://www.w3.org/WAI/test-evaluate/preliminary/" rel="noopener">W3C Easy Checks: a first review of web accessibility</a></p>
</div>
