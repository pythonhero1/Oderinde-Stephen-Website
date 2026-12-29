---
title: How to Hand Off Figma Components So Developers Can Build Every State
slug: figma-developer-handoff-component-states
description: 'Hand off Figma components with a free state matrix. Specify focus, missing images, long labels, loading and error behaviour with a worked service card example.'
category: 'Agency and Freelance'
readingTime: 6
image: figma-developer-handoff-component-states-editorial.webp
imageAlt: 'Figma component handoff: a Figma component library linked to code, with a service card shown in default, focus, loading and error states.'
socialImage: /images/blog/figma-developer-handoff-component-states.jpg
socialImageAlt: 'Figma component handoff: a Figma component library linked to code, with a service card shown in default, focus, loading and error states.'
published: '2026-12-06'
draft: false
seoTitle: 'Figma Developer Handoff Checklist for Component States'
summary: 'Give a developer one awkward card and a short set of rules for what changes when its content or status changes.'
updated: '2026-12-16'
related:
  - how-to-design-useful-empty-and-loading-states
  - accessible-motion-design-reduced-motion
  - responsive-mobile-comparison-tables
---

A Figma frame shows a perfectly centred card with a two-line title, one image and one button. Production receives a 76-character title, no image, an expired offer and a translated button label. The implementation fails even though it matches the screenshot.

A useful design handoff describes how a component behaves as content, screen size and state change. Provide representative examples, layout rules, semantic intent and acceptance checks. A developer should be able to build the component without guessing what happens outside the ideal frame.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Component state matrix</p>
  <p class="tm-download__meta">CSV · 5 columns · 7 example rows</p>
  <p class="tm-download__note">Replace the fictional examples with your own data. Check any totals after editing.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/figma-component-states.csv" download="figma-component-states.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the component state matrix</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Hand off a component as a set of decisions

For a service card, identify which fields are required, which are optional and which element is the link. If the entire card is clickable, decide how independent controls inside it would work or remove them. Specify when the image occupies reserved space and what replaces it if the editor supplies none.

| State or input              | What the design should specify                                |
| --------------------------- | ------------------------------------------------------------- |
| Long title or translation   | Wrap behaviour, card growth and effect on adjacent cards      |
| Missing image               | Approved fallback or text-only design with spacing adjustment |
| Keyboard focus              | Which element receives focus and how the indicator appears    |
| Loading or empty collection | What the reader sees and what they can do next                |
| Narrow viewport             | Reading order and which elements stack                        |

Use real or representative project content. A dozen cards containing “Title goes here” will never reveal that one category name wraps to three lines. Include a particularly awkward record in the handoff and keep it as a regression example.

### Which Figma properties belong in the component?

Give the developer a small interface they can describe in words. For a service card, use text properties for the title and action label, a visibility control for an optional badge and a suitable nested instance for an interchangeable icon. Use a variant when the component needs a distinct presentation, such as an expired offer.

Keep the interaction state of the button on the button. If six button states are copied into every card size and every image combination, a small change becomes difficult to review. [Figma’s guide to variants](https://help.figma.com/hc/en-us/articles/360056440594-Create-and-use-variants) explains how related components can share named properties.

Show a focused action alongside the normal, hover, pressed and disabled examples. Write down why an action is disabled and whether another route remains available. A focus outline is a visual instruction. The control’s behaviour still needs an implementation note.

## Explain constraints instead of supplying endless frames

Provide a compact and a wide example, then state what changes between them. Does the grid wrap when a card falls below a readable width? Does the call to action follow the description or align to the bottom of a row? Which spacing values come from shared design tokens? A developer needs the rules behind the screen, especially at widths the designer never drew.

Figma Dev Mode can help developers inspect design information and work with handoff status. Treat its measurements as one source. It cannot infer the business rule for an expired offer or what an editor should be allowed to leave blank. Put those decisions in annotations or a component specification that travels with the design. [Figma Dev Mode guide](https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode-in-Figma)

### A handoff annotation a developer can test

> The card fills the available column. The title and action can wrap, and the card grows with them. With no image, remove the media slot and its gap. When the offer expires, replace the booking link with “Offer ended” and provide a link to current services. Keep that link reachable by keyboard.

In Auto Layout, show which layers fill the available width and which grow with their contents. Identify the spacing and colour variables used by the card and point to the corresponding implementation tokens if they exist. Include a narrow example with a long translated label. If dark mode is supported, check the focus indicator there too.

Give loading, failure and empty collections a separate [set of behaviour notes](/how-to-design-useful-empty-and-loading-states/). A list that has finished loading with no services needs a different action from a list whose request failed.

## Test the handoff before replicating it

Build one vertical slice with the real CMS data shape, then review it together. On a phone, activate the main link, enlarge text and check the reading order. Test the longest title and the no-image case side by side. If the design changes, record the decision once and update the source component.

Agree what counts as complete. “Looks like Figma” depends on the reviewer's screen. “With a long title the card grows, its link remains visible and keyboard focus is distinct in both themes” is observable. It also gives a future maintainer a reason to preserve those behaviours.

### Review one implemented card before signing off

Start with the long title, remove the image and expire the offer at the same time. Navigate by keyboard and check that the expired action has disappeared from the tab order, the replacement link is visible and the title remains readable. Repeat with enlarged text.

Record the component version, preview link and any mismatch. If the team resolves a question in chat, put the decision back into the handoff annotation. That way the next developer can reproduce the result without finding the original conversation.

## What should a freelance designer deliver without Dev Mode access?

A clearly named file, annotated states, approved assets, typography and spacing specifications, plus a short walkthrough of the difficult decisions. Confirm which design information the developer can actually access. A reassuring handoff is one they can use with their permissions on the day the project changes hands.

## How do I get out of Dev Mode in Figma?

Click the Dev Mode toggle in the toolbar, or press Shift+D, to switch back to Design Mode. If the toggle is missing or switching does not let you edit, check the file permissions and seat with the file owner.

## Do I need a separate design frame for every possible width?

Usually a few representative frames plus explicit layout rules are more informative. Include the widths or content conditions where behaviour changes, and test an intermediate size during implementation.

For animated components, [include the reduced-motion state](/accessible-motion-design-reduced-motion/) before marking the handoff ready.

## Scope a design-to-development handoff

Send a component that repeatedly breaks with real content and the screens where it appears. For the implementation scope, see [Figma website design and handoff](/platforms/figma/).

[Discuss a project with me](/proposal/)
