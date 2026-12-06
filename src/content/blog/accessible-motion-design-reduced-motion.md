---
title: How to Add Website Motion That Respects Reduced-Motion Preferences
slug: accessible-motion-design-reduced-motion
description: Audit animations by purpose, build a static fallback and test menus and SVGs with reduced motion enabled. Includes a compact CSS example.
category: 'Design and Development'
readingTime: 3
image: accessible-motion-design-reduced-motion-cover.webp
imageAlt: 'Two ways to communicate state. Standard preference: Optional restrained movement. Reduced motion: Stable, visible final state.'
draft: false
---

A hero opens with a headline that slides into view, the product cards tilt under the pointer and an illustration follows the scroll. When motion is reduced, the same page should still explain the offer, reveal the cards and allow every action. Turning off an animation while leaving its content at zero opacity is a surprisingly easy design mistake.

Start with a complete static experience. Add motion where it explains a transition, gives feedback or helps someone orient themselves. Respect the user's reduced-motion preference and replace nonessential movement with a stable or simpler treatment.

## Audit motion by its job

| Pattern                  | What the user needs                | Reduced-motion treatment                                |
| ------------------------ | ---------------------------------- | ------------------------------------------------------- |
| Scroll-reveal paragraph  | Read the paragraph                 | Render it visible immediately                           |
| Expanding section        | Know whether extra content is open | Change state and label without a slide                  |
| Animated process diagram | Understand the stages              | Show labelled stages together                           |
| Hover tilt on cards      | Recognise the active card          | Use a border or colour treatment with adequate contrast |
| Progress animation       | Know work is in progress           | Retain a clear textual status                           |

Do this review with a designer and developer together. A designer can explain the intended meaning. A developer can identify whether the state change, event handling and styling have become accidentally dependent on the animation completing.

## Make motion an enhancement in the implementation

For a simple card lift, the default state can be static. Enable the transform only when the user has not requested reduced motion and the input supports hovering. W3C documents using the reduced-motion media query to suppress nonessential motion. Check the underlying interaction independently of the animation. [W3C reduced-motion technique](https://www.w3.org/WAI/WCAG22/Techniques/css/C39)

```css
.service-card:focus-visible {
  outline: 0.2rem solid currentColor;
  outline-offset: 0.2rem;
}
@media (prefers-reduced-motion: no-preference) and (hover: hover) {
  .service-card {
    transition: transform 160ms ease-out;
  }
  .service-card:hover {
    transform: translateY(-0.2rem);
  }
}
```

The focus indicator works when the card is a focusable element, such as a link. If the link is inside the card, style that actual link or its appropriate container. A motion preference concerns movement, not whether somebody can use a keyboard.

For an SVG or animation library, check the preference in the layer responsible for playback. A CSS rule on the wrapper may leave an internal player running. Supply the final still frame or a static illustration. If the visitor can change the operating-system preference while the site is open, test whether the component responds appropriately.

## Test state, meaning and controls

Run the page with reduced motion active before it loads. Check menus, drawers, carousels, validation messages, counters and scroll-driven sections. Navigate with a keyboard. Does a menu actually open and close? Is the active item still discernible? Does an animated counter expose its final, accurate number?

For automatically moving content, separately evaluate whether a pause or stop control is needed. A reduced-motion media query is useful, but it does not answer every accessibility question about autoplaying content. Where moving media is decorative, shipping a still can also reduce unnecessary work on a mobile device.

## What should the designer supply?

For every substantial animation, provide the trigger, its meaning, a static alternative and the required final state. Include a screenshot of the reduced-motion version in the review. A site can feel expressive through typography, layout and feedback while letting each visitor decide how much movement to experience.

## Should a reduced-motion version remove progress feedback?

Keep the feedback. Replace unnecessary movement with a clear static label, state change or another accessible signal. Someone waiting for a submission still needs to know whether it is processing or complete.

Use [a task-based design review](/collect-actionable-website-design-feedback/) to test the static version as well as the animation.

## Scope a motion component with a static alternative

Send one animation, what it communicates and the interaction that must still work with motion reduced. For the implementation scope, see [motion-led website development](/framer-development/).

[Request a development proposal](/proposal/)
