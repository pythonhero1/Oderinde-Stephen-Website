---
title: How to Hand Off Figma Components So Developers Can Build Every State
slug: figma-developer-handoff-component-states
description: Specify content limits, missing assets, keyboard focus and responsive behaviour. Test one real component before replicating it across a website.
category: 'Agency and Freelance'
readingTime: 3
image: figma-developer-handoff-component-states-editorial.webp
imageAlt: 'Editorial illustration for How to Hand Off Figma Components So Developers Can Build Every State'
published: '2026-12-06'
draft: false
---

A Figma frame shows a perfectly centred card with a two-line title, one image and one button. Production receives a 76-character title, no image, an expired offer and a translated button label. The implementation fails even though it matches the screenshot.

A useful design handoff describes how a component behaves as content, screen size and state change. Provide representative examples, layout rules, semantic intent and acceptance checks. A developer should be able to build the component without guessing what happens outside the ideal frame.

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

## Explain constraints instead of supplying endless frames

Provide a compact and a wide example, then state what changes between them. Does the grid wrap when a card falls below a readable width? Does the call to action follow the description or align to the bottom of a row? Which spacing values come from shared design tokens? A developer needs the rules behind the screen, especially at widths the designer never drew.

Figma Dev Mode can help developers inspect design information and work with handoff status. Treat its measurements as one source. It cannot infer the business rule for an expired offer or what an editor should be allowed to leave blank. Put those decisions in annotations or a component specification that travels with the design. [Figma Dev Mode guide](https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode-in-Figma)

## Test the handoff before replicating it

Build one vertical slice with the real CMS data shape, then review it together. On a phone, activate the main link, enlarge text and check the reading order. Test the longest title and the no-image case side by side. If the design changes, record the decision once and update the source component.

Agree what counts as complete. “Looks like Figma” depends on the reviewer's screen. “With a long title the card grows, its link remains visible and keyboard focus is distinct in both themes” is observable. It also gives a future maintainer a reason to preserve those behaviours.

## What should a freelance designer deliver without Dev Mode access?

A clearly named file, annotated states, approved assets, typography and spacing specifications, plus a short walkthrough of the difficult decisions. Confirm which design information the developer can actually access. A reassuring handoff is one they can use with their permissions on the day the project changes hands.

## How do I get out of Dev Mode in Figma?

Click the Dev Mode toggle in the toolbar, or press Shift+D, to switch back to Design Mode. If the toggle is missing or switching does not let you edit, your seat or file permissions only allow viewing, so ask the file owner for edit access.

## Do I need a separate design frame for every possible width?

Usually a few representative frames plus explicit layout rules are more informative. Include the widths or content conditions where behaviour changes, and test an intermediate size during implementation.

For animated components, [include the reduced-motion state](/accessible-motion-design-reduced-motion/) before marking the handoff ready.

## Scope a design-to-development handoff

Send a component that repeatedly breaks with real content and the screens where it appears. For the implementation scope, see [Figma website design and handoff](/platforms/figma/).

[Discuss a project with me](/proposal/)
