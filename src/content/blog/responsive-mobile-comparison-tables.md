---
title: How to Design Comparison Tables That Still Work on Mobile
slug: responsive-mobile-comparison-tables
description: 'Compare sticky columns, cards and switchers for mobile pricing tables. Test a table generator on desktop and phone with a keyboard and zoom checklist.'
category: 'Design and Development'
readingTime: 5
image: responsive-mobile-comparison-tables-editorial.webp
imageAlt: 'A laptop showing a three-plan comparison table with ticks, a phone showing the same table one plan at a time, and a clipboard of keyboard, zoom and screen reader checks'
draft: false
seoTitle: 'Responsive Comparison Tables for Mobile and Desktop'
summary: 'Can you find the plan with weekend support on a phone? Give two table builders the same test before you choose.'
published: '2026-12-06'
updated: '2026-12-15'
socialImage: /images/mobile-table-test-social.jpg
socialImageAlt: 'A three-plan comparison table on a laptop and the same table on a phone, with a checklist for keyboard, zoom and audio tests'
related:
  - figma-developer-handoff-component-states
  - small-business-website-accessibility-check
  - responsive-images-mobile-art-direction
---

A procurement manager comparing three support plans on a phone needs to answer one question: which plans include weekend support? Turning the table into three polished cards may make it easier to read each plan yet harder to compare the same feature across plans.

Design a mobile comparison around the decision the reader is making. Preserve the relationship between row labels, options and values. Use a semantic table for genuine two-dimensional comparisons, then choose a responsive treatment that keeps those relationships understandable.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Mobile comparison table test sheet</p>
  <p class="tm-download__meta">CSV · 8 columns · 5 example rows comparing two table tools</p>
  <p class="tm-download__note">The tools and tasks are examples. Replace them with the builders you are comparing and record your own timings and results.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/mobile-table-test.csv" download="mobile-table-test.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the mobile comparison table test sheet</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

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

Another approach is to let users select two plans for comparison while preserving an accessible full table. This is most useful when there are many options and readers shortlist a pair. Provide the critical values in the initial HTML, and check what remains when scripts are unavailable. W3C’s reflow guidance discusses exceptions for content whose meaning requires two-dimensional layout; apply that narrowly to the table. [W3C guidance on reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow)

<figure class="insight-example">
  <img src="/images/insight-examples/responsive-mobile-comparison-tables.avif" alt="This narrow-screen comparison keeps plan names next to their values so the reader can compare the same feature across plans." width="720" height="500" loading="lazy" decoding="async" />
  <figcaption>This narrow-screen comparison keeps plan names next to their values so the reader can compare the same feature across plans.</figcaption>
</figure>

### Which table generator works better on mobile and desktop?

Give both tools the same three plans above. Switch off decorative highlights and ask someone to find the cheapest plan that includes weekend help as standard. There are no prices in the example, so a careful reviewer should ask for prices. A second question has a definite answer. Only Enterprise includes weekend support as standard. Extended charges extra.

| Layout              | Best task                                       | Failure to watch for                                        |
| ------------------- | ----------------------------------------------- | ----------------------------------------------------------- |
| Cards               | Read one plan in full                           | The same feature moves to a different position on each card |
| Pinned first column | Compare one feature across plans                | The label covers the last value at high zoom                |
| Plan switcher       | Check one alternative against a fixed reference | The reader loses their place when switching                 |
| Expandable groups   | Read occasional detail                          | A crucial extra charge stays hidden                         |

Start on desktop and repeat on a phone with enlarged text. Time the answer, record wrong selections and ask which feature belongs to the last cell. Reject a layout that silently drops the add-on condition, even if it wins on speed.

## How do I test the result?

Use a narrow mobile viewport, enlarged text, keyboard navigation and a screen reader. Ask someone to name the cheapest option that includes weekend support without an add-on. Then ask them to explain the difference between extended and enterprise contact arrangements. Note whether they can identify the row and column together.

A comparison succeeds when the reader can make the intended choice and explain why. Matching the desktop design at a smaller scale is only useful if that decision remains easy.

### A small HTML and CSS example

This version keeps the scrolling area inside the page. Use the visible instruction where the table overflows. The caption names the data and the focus outline shows where keyboard input goes.

```html
<p id="plan-hint">Scroll across to compare all three plans.</p>
<div
  class="plan-scroll"
  role="region"
  aria-label="Compare support"
  aria-describedby="plan-hint"
  tabindex="0"
>
  <table>
    <caption>
      Support included in each plan
    </caption>
    <thead>
      <tr>
        <th scope="col">Feature</th>
        <th scope="col">Essentials</th>
        <th scope="col">Extended</th>
        <th scope="col">Enterprise</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Weekend support</th>
        <td>No</td>
        <td>Add-on</td>
        <td>Included</td>
      </tr>
    </tbody>
  </table>
</div>
```

```css
.plan-scroll {
  max-width: 100%;
  overflow-x: auto;
}
.plan-scroll:focus-visible {
  outline: 3px solid currentColor;
}
.plan-scroll table {
  min-width: 32rem;
  width: 100%;
}
.plan-scroll th,
.plan-scroll td {
  padding: 0.5rem;
  text-align: start;
}
@media (min-width: 24rem) {
  .plan-scroll tr > :first-child {
    position: sticky;
    inset-inline-start: 0;
    background: Canvas;
    color: CanvasText;
    width: 8rem;
  }
}
```

Tab to the region, move sideways with arrow keys and tab out again. Check the final column with a screen reader and verify that the plan and feature are announced with the value. When adding actions, use names such as “Choose Extended” so the button still makes sense on its own.

## Should I hide less popular plans on mobile?

Keep the buyer’s decisions available. If you offer a shortlist, make the selection obvious and provide a route to all plans. Verify that important exclusions and fees remain visible in either view.

Record header, overflow and long-text behaviour in [the component handoff](/figma-developer-handoff-component-states/).

## Scope a mobile comparison component

Send the plans or specifications customers compare and one decision the table must help them make. For the implementation scope, see [business website development](/business-website-development/).

[Request a development proposal](/proposal/)
