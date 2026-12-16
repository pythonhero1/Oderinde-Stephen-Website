---
title: How to Add Website Motion That Respects Reduced-Motion Preferences
slug: accessible-motion-design-reduced-motion
description: 'Use CSS and JavaScript to respect reduced motion. Check focus, animated media, automatic playback and live preference changes with a practical test sheet.'
category: 'Design and Development'
readingTime: 6
image: accessible-motion-design-reduced-motion-editorial.webp
imageAlt: 'Editorial illustration of website cards and a diagram that move gently, with a calm static version for reduced motion'
socialImage: /images/reduced-motion-tests-social.jpg
socialImageAlt: 'Editorial illustration of website cards and a diagram that move gently, with a calm static version for reduced motion'
published: '2026-12-06'
draft: false
seoTitle: 'Accessible Motion Design With prefers-reduced-motion'
summary: 'Keep every action understandable when movement stops, including when someone changes their preference mid task.'
updated: '2026-12-16'
related:
  - figma-developer-handoff-component-states
  - how-to-design-useful-empty-and-loading-states
  - accessible-form-error-messages
---

A hero opens with a headline that slides into view, the product cards tilt under the pointer and an illustration follows the scroll. When motion is reduced, the same page should still explain the offer, reveal the cards and allow every action. Turning off an animation while leaving its content at zero opacity is a surprisingly easy design mistake.

Start with a complete static experience. Add motion where it explains a transition, gives feedback or helps someone orient themselves. Respect the user's reduced-motion preference and replace nonessential movement with a stable or simpler treatment.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Reduced motion test sheet</p>
  <p class="tm-download__meta">CSV · 4 columns · 4 example rows</p>
  <p class="tm-download__note">Replace the fictional examples with your own data. Check any totals after editing.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/reduced-motion-tests.csv" download="reduced-motion-tests.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the reduced motion test sheet</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## How do I create responsive and accessible web animations?

Six rules cover most websites:

1. **Animate `transform` and `opacity`.** They run smoothly on phones; animating width, height or position causes jank on slower devices.
2. **Scale motion to the screen.** A slide of 200 pixels is subtle on a desktop and dramatic on a phone. Use relative distances and shorter durations on small screens.
3. **Honour `prefers-reduced-motion`.** This CSS media query reports when someone has asked their device for less motion. [MDN’s prefers-reduced-motion reference](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) lists the values and browser support.
4. **Give long motion a pause control.** WCAG asks for a way to pause, stop or hide anything that moves automatically for more than five seconds alongside other content.
5. **Never flash.** Content must not flash more than three times in any one second.
6. **Keep meaning without motion.** Every state the animation shows, such as open, selected or loading, must also be visible without it.

### Start with the final frame

Imagine a diagram where a parcel moves from an order desk to a van and then to a front door. Freeze the opening frame and the customer sees only the desk. A useful still version shows all three stages with numbered labels. The same description can accompany the animation so someone who misses the first few seconds can still follow it.

For an animated image, use a still image as the fallback inside `<picture>` and restrict the moving source to `(prefers-reduced-motion: no-preference)`. Use a controllable player when people need to pause playback.

## Audit motion by its job

| Pattern                  | What the user needs                | Reduced-motion treatment                                |
| ------------------------ | ---------------------------------- | ------------------------------------------------------- |
| Scroll-reveal paragraph  | Read the paragraph                 | Render it visible immediately                           |
| Expanding section        | Know whether extra content is open | Change state and label without a slide                  |
| Animated process diagram | Understand the stages              | Show labelled stages together                           |
| Hover tilt on cards      | Recognise the active card          | Use a border or colour treatment with adequate contrast |
| Progress animation       | Know work is in progress           | Retain a clear textual status                           |

Do this review with a designer and developer together. A designer can explain the intended meaning. A developer can identify whether the state change, event handling and styling have become accidentally dependent on the animation completing.

### Check automatic movement separately

A visitor who has never set a motion preference may still need to stop a rotating promotion to read it. The [W3C pause, stop, hide guidance](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) covers movement that starts automatically, lasts more than five seconds and appears alongside other content, subject to the essential activity exception. Auto updating information has a separate rule without that five second threshold.

Keep the pause control in a stable position as slides change. Test it by keyboard and make sure the carousel stays paused when focus moves away.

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

### Pause a playing preview when the preference changes

For a video with native controls and no autoplay, run this after the video exists. Keep the play decision with the viewer.

```js
const preview = document.querySelector('video[data-preview]');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
function respectMotion() {
  if (reduce.matches && preview) preview.pause();
}
respectMotion();
reduce.addEventListener('change', respectMotion);
```

Start playback, enable reduced motion and check that playback stops. Switch back and confirm the video stays paused until Play is pressed. For a component that gets removed and recreated, detach that listener on removal with `reduce.removeEventListener('change', respectMotion)`. Include this sequence in the [component handoff](/figma-developer-handoff-component-states/).

## Test state, meaning and controls

Run the page with reduced motion active before it loads. Check menus, drawers, carousels, validation messages, counters and scroll-driven sections. Navigate with a keyboard. Does a menu actually open and close? Is the active item still discernible? Does an animated counter expose its final, accurate number?

For automatically moving content, separately evaluate whether a pause or stop control is needed. A reduced-motion media query is useful, but it does not answer every accessibility question about autoplaying content. Where moving media is decorative, shipping a still can also reduce unnecessary work on a mobile device.

## What should the designer supply?

For every substantial animation, provide the trigger, its meaning, a static alternative and the required final state. Include a screenshot of the reduced-motion version in the review. A site can feel expressive through typography, layout and feedback while letting each visitor decide how much movement to experience.

## Should a reduced-motion version remove progress feedback?

Keep the feedback. Replace unnecessary movement with a clear static label, state change or another accessible signal. Someone waiting for a submission still needs to know whether it is processing or complete.

Use [a task-based design review](/collect-actionable-website-design-feedback/) to test the static version as well as the animation.

## Scope a motion component with a static alternative

Send one animation, what it communicates and the interaction that must still work with motion reduced. For the implementation scope, see [motion-led website development](/platforms/framer/).

[Request a development proposal](/proposal/)
