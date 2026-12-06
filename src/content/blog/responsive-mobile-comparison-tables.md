---
title: How to Design Comparison Tables That Still Work on Mobile
slug: responsive-mobile-comparison-tables
description: Preserve row and column meaning, choose when horizontal scrolling is appropriate, and test a pricing comparison with keyboard, zoom and screen reader.
category: 'Design and Development'
readingTime: 3
image: responsive-mobile-comparison-tables-editorial.webp
imageAlt: "Editorial illustration for How to Design Comparison Tables That Still Work on Mobile"
draft: false
---

A procurement manager comparing three support plans on a phone needs to answer one question: which plans include weekend support? Turning the table into three polished cards may make it easier to read each plan yet harder to compare the same feature across plans.

Design a mobile comparison around the decision the reader is making. Preserve the relationship between row labels, options and values. Use a semantic table for genuine two-dimensional comparisons, then choose a responsive treatment that keeps those relationships understandable.

## Start with the comparison task

| Feature         | Essentials  | Extended         | Enterprise                  |
| --------------- | ----------- | ---------------- | --------------------------- |
| Weekend support | No          | Add-on           | Included                    |
| Named contact   | Shared team | Assigned contact | Assigned contact and deputy |
| Review meeting  | On request  | Quarterly        | Monthly                     |

This fictional table lets a reader scan the weekend row once. A stack of three cards can still work if someone is choosing a plan one at a time. Ask a buyer to find the same condition across every option. If they have to memorise a feature from two screens ago, the layout has made the comparison harder.

## Give the table meaning before styling it

Use an informative caption where useful, header cells for column and row labels, and meaningful text for values. A tick by itself might mean included, available as an add-on or completed. State what it means and ensure the meaning is available to assistive technology. For a simple comparison, `scope="col"` and `scope="row"` help express the relationships. Complex tables may need explicit associations or a simpler structure. [W3C tables tutorial](https://www.w3.org/WAI/tutorials/tables/)

Keep pricing units and billing periods visible. “£40” beside “£400” communicates little if one is monthly and the other annual. When the terms differ, use explicit labels instead of hiding the distinction in a distant footnote.

## Choose a small-screen treatment deliberately

For a modest table, wrapping text and reducing nonessential columns can solve the problem. For a necessary wide table, confine horizontal scrolling to a clearly identifiable region and preserve an accessible route to all content. Keep the surrounding article within the viewport. If the first column stays visible, verify that it does not cover most of the screen at large text sizes.

Another approach is to let users select two plans for comparison while preserving an accessible full table. This is most useful when there are many options and readers shortlist a pair. Provide the critical values in the initial HTML, and check what remains when scripts are unavailable. W3C's reflow guidance discusses exceptions for content whose meaning requires two-dimensional layout; apply that narrowly to the table. [W3C guidance on reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow)

<figure class="insight-example">
  <img src="/images/insight-examples/responsive-mobile-comparison-tables.avif" alt="This narrow-screen comparison keeps plan names next to their values so the reader can compare the same feature across plans." width="720" height="500" loading="lazy" decoding="async" />
  <figcaption>Illustrative interface. This narrow-screen comparison keeps plan names next to their values so the reader can compare the same feature across plans.</figcaption>
</figure>

## How do I test the result?

Use a narrow mobile viewport, enlarged text, keyboard navigation and a screen reader. Ask someone to name the cheapest option that includes weekend support without an add-on. Then ask them to explain the difference between extended and enterprise contact arrangements. Note whether they can identify the row and column together.

A comparison succeeds when the reader can make the intended choice and explain why. Matching the desktop design at a smaller scale is only useful if that decision remains easy.

## Should I hide less popular plans on mobile?

Keep the buyer's decisions available. If you offer a shortlist, make the selection obvious and provide a route to all plans. Verify that important exclusions and fees remain visible in either view.

Record header, overflow and long-text behaviour in [the component handoff](/figma-developer-handoff-component-states/).

## Scope a mobile comparison component

Send the plans or specifications customers compare and one decision the table must help them make. For the implementation scope, see [business website development](/business-website-development/).

[Request a development proposal](/proposal/)
