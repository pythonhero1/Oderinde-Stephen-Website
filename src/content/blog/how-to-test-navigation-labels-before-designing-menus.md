---
title: How to Test Navigation Labels Before Designing Menus
slug: how-to-test-navigation-labels-before-designing-menus
description: 'Run a text-only tree test before designing your menu. Get sample tasks, a card sorting comparison and a worksheet for first choices, backtracking and success.'
category: 'Design and Development'
readingTime: 4
image: how-to-test-navigation-labels-before-designing-menus-editorial.webp
imageAlt: 'Test your navigation labels: a navigation tree test with home, services, about and support, a find opening hours task and choices, backtracking and success results.'
draft: false
seoTitle: 'How to Test Website Navigation Labels With Tree Testing'
summary: 'Five people look for the same information. Trace where they start, where they turn back and what to change first.'
published: '2026-12-06'
updated: '2026-12-15'
socialImage: /images/blog/how-to-test-navigation-labels-before-designing-menus.jpg
socialImageAlt: 'Test your navigation labels: a navigation tree test with home, services, about and support, a find opening hours task and choices, backtracking and success results.'
related:
  - how-to-improve-category-navigation-in-a-large-catalogue
  - figma-developer-handoff-component-states
  - prepare-website-content-before-design
---

Test navigation labels by asking people where they would go to complete a task in a simple text-based menu. The test isolates the meaning and grouping of labels before visual design starts.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Navigation tree test log</p>
  <p class="tm-download__meta">CSV · 9 columns · 5 example rows from a fictional five-person round</p>
  <p class="tm-download__note">The participants, task and results are examples. Replace them with your own sessions, and record first choices and final destinations separately.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/navigation-tree-test.csv" download="navigation-tree-test.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the navigation tree test log</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Prepare tasks without giving the answer away

Ask “Where would you find out whether this supplier serves your town?” without naming the proposed “Coverage” section. Record the first choice and where participants backtrack. Use a few tasks covering new visitors and returning customers.

### Build a text tree you can test in ten minutes

Write the headings and their children as a plain outline. Show only the first level to start. Reveal the next level when the participant picks a heading. A colleague can run this with paper cards or a simple slide deck.

- Services
  - Office cleaning
  - Coverage
- Existing customers
  - Change a visit
  - Request an invoice
- Contact
  - General enquiries
  - Complaints

Keep the answers on a separate moderator sheet. Give people one short scenario at a time and ask where they would stop. Let them turn back. A first choice alone tells you little about whether the second level worked.

| Prompt                                                                        | Intended destination                    | What to observe                                  |
| ----------------------------------------------------------------------------- | --------------------------------------- | ------------------------------------------------ |
| You are opening a shop in Bath. Can this supplier come to you?                | Services → Coverage                     | Does Contact attract the first choice?           |
| The building will be shut on Tuesday. You need the cleaner on Friday instead. | Existing customers → Change a visit     | Can a returning customer find the route?         |
| Your accounts team needs another copy of last month’s bill.                   | Existing customers → Request an invoice | Does the participant recognise the billing term? |

Decide in advance whether another destination also solves the task. If Contact includes a postcode checker, a visitor who uses it may have succeeded by a perfectly reasonable route. Record that separately from the route you expected.

## Try a rival label when you see a pattern

If people repeatedly choose Contact to find service areas, consider placing a coverage summary there or changing the navigation structure. Retest with a comparable task and record what improved. A card sort can help reveal how people group topics, while a tree test checks whether they find content in a proposed hierarchy.

### Score the first click and the destination separately

Suppose five people try the Bath task. Two go directly through Services to Coverage. Two start at Contact, turn back and reach Coverage. One stops at General enquiries. Assume it contains no coverage information.

- Direct success is 2 out of 5, or 40%.
- Eventual success is 4 out of 5, or 80%.
- Three people start at Contact, even though only one finishes there.

The 80% figure hides a repeated detour. Five people can reveal a pattern worth investigating. They cannot tell you how often every future customer will make the same choice.

### Should you rename the label or move the page?

Ask participants what they expect inside Services before revealing its children. If they never open Services, renaming the hidden child alone is unlikely to fix the first choice. Try a visible parent label such as “Services and areas” while keeping the children in place. Use fresh participants with the same task. Compare the first route, eventual outcome and reason for stopping.

If people disagree about the categories themselves, give them a set of topic cards. In an open sort they name their own groups. In a closed sort they use your proposed headings. Follow the sort with another tree test to see whether someone else can use the arrangement.

Use [GOV.UK’s moderated testing guidance](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing) to plan the session. Once the structure works, [record the menu states for development](/figma-developer-handoff-component-states/), including keyboard focus and the way back from a mobile submenu.

## When should visual design enter the process?

Once labels and grouping support the most important tasks, test the visible mobile and desktop menu. A successful text tree can still fail if the menu is hard to open or navigate.

## Need help applying this to your website?

See my [Figma design services](/platforms/figma/) or [request a proposal](/proposal/).
