---
title: 'How Can I Run a First Accessibility Check on My Business Website?'
slug: 'small-business-website-accessibility-check'
description: 'Use a short keyboard and mobile walkthrough to find barriers in navigation, headings, forms and content before commissioning a fuller review.'
category: 'Design and Development'
readingTime: 2
image: small-business-website-accessibility-check-editorial.webp
imageAlt: 'Editorial illustration for How Can I Run a First Accessibility Check on My Business Website?'
updated: '2026-12-06'
published: '2026-12-06'
draft: false
---

A homepage may look polished while a keyboard user cannot find the menu button or a customer enlarging text cannot reach the booking action. Start a website accessibility review with a few important journeys. Record the page, input method, observed behaviour and the task affected. W3C's Easy Checks guidance is a starting point for a preliminary review.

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
