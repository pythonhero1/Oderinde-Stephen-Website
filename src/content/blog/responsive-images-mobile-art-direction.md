---
title: How to Choose Mobile Image Crops Using Picture, Srcset and Sizes
slug: responsive-images-mobile-art-direction
description: 'Choose picture or srcset for mobile images. Work out the image slot width, plan crops for high density screens and check currentSrc in Chrome DevTools.'
category: 'Design and Development'
readingTime: 5
image: responsive-images-mobile-art-direction-editorial.webp
imageAlt: 'A mountain photograph shown in wide, medium and tall crops on a laptop, a phone and printed proofs, with a camera and a magnifying glass over a tablet'
draft: false
seoTitle: 'Responsive Images for Mobile Crops With srcset and sizes'
summary: 'Keep the chef’s hands in frame on a narrow phone, then check which file the browser actually chose.'
published: '2026-12-06'
updated: '2026-12-15'
socialImage: /images/responsive-image-test-social.jpg
socialImageAlt: 'One mountain photograph in wide, medium and tall crops on a laptop, phone and prints, with a camera and magnifying glass'
related:
  - why-hero-image-lcp-is-still-slow
  - where-to-find-business-website-images
  - responsive-mobile-comparison-tables
---

A photographer delivers a wide image of a chef plating food. It looks right across a desktop hero. On a narrow phone, the automatic crop leaves the plate and removes the chef's hands. Sending a smaller copy of the same composition saves bytes while preserving the wrong picture.

Use responsive image selection for two separate editorial jobs. For the same composition at different resolutions, provide suitable candidates with `srcset` and an accurate `sizes` description when using width descriptors. When the composition itself must change, use art direction with `picture` and appropriate source conditions.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Responsive image test log</p>
  <p class="tm-download__meta">CSV · 9 columns · 5 example rows from the chef example</p>
  <p class="tm-download__note">The widths and densities are examples. Replace them with your own breakpoints and record the file each browser actually chose.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/responsive-image-test.csv" download="responsive-image-test.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the responsive image test log</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Decide what the image must communicate

Write a one-sentence purpose before choosing crops. “Show the chef’s hands finishing the dish” tells an editor what must survive. “Set an upscale mood” is looser and might allow an abstract crop. If the subject conveys essential information, inspect the actual narrow layout. A desktop screenshot scaled down in a design file is a poor substitute.

| Placement                                      | Editorial decision                    | Implementation cue                                         |
| ---------------------------------------------- | ------------------------------------- | ---------------------------------------------------------- |
| Article photo with the same subject everywhere | Offer several resolution candidates   | `img` with `srcset` and layout-aware `sizes`               |
| Hero whose subject needs a closer mobile crop  | Produce a distinct mobile composition | `picture` with a matching source condition                 |
| Card with a fixed shape                        | Choose a safe crop or focal position  | Test object fitting against actual card ratios             |
| Pure decoration                                | Keep the asset unobtrusive            | Use an appropriate empty text alternative where applicable |

## Start with a small, readable implementation

This illustrative example chooses a tight composition on smaller screens. Replace the filenames and widths with the assets actually exported for the project.

```html
<picture class="chef">
  <source
    media="(max-width: 640px)"
    srcset="
      /images/chef-close-480.webp   480w,
      /images/chef-close-800.webp   800w,
      /images/chef-close-1280.webp 1280w
    "
    sizes="calc(100vw - 32px)"
    width="1280"
    height="1280"
  />
  <img
    src="/images/chef-wide-1152.webp"
    srcset="
      /images/chef-wide-800.webp   800w,
      /images/chef-wide-1152.webp 1152w,
      /images/chef-wide-2304.webp 2304w
    "
    sizes="(min-width: 1184px) 1152px, calc(100vw - 32px)"
    width="2304"
    height="1296"
    alt="A chef finishes a plate of vegetables with fresh herbs."
  />
</picture>
```

Give the narrow composition its own reserved aspect ratio if it differs from the desktop version. The `img` is the fallback and supplies the text alternative describing the shared meaning. Make sure the published files actually have the widths listed in their descriptors. If the container is half the viewport on desktop, declaring it full viewport can encourage an unnecessarily large selection. [MDN responsive images guide](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images)

### Match sizes to the space the image occupies

Suppose the page has 16 pixels of padding on each side and the picture stops growing at 1,152 pixels. The image has 358 CSS pixels available on a 390 pixel screen. At a device pixel ratio of two, a useful target is 716 source pixels. The browser may pick the 800 pixel version. It can also take caching and other conditions into account.

Use the following CSS with the example above. It assumes the picture sits in a full viewport width parent without extra padding.

```css
.chef {
  display: block;
  width: min(1152px, calc(100vw - 32px));
  margin-inline: auto;
}
.chef img {
  display: block;
  width: 100%;
  height: auto;
}
```

| Viewport | Rendered width | Density | Target width | Composition |
| -------- | -------------: | ------: | -----------: | ----------- |
| 390px    |          358px |       2 |        716px | Close       |
| 640px    |          608px |       2 |       1216px | Close       |
| 820px    |          788px |       1 |        788px | Wide        |
| 1440px   |         1152px |       2 |       2304px | Wide        |

If the same framing works everywhere, use the fallback image and its width candidates on their own. For a fixed-height card, try `object-fit: cover` with `object-position: 55% 40%` and inspect the hands at both extremes. CSS positioning changes the visible area of the file already selected.

## Inspect what the browser really loaded

Open a fresh test page at a narrow width, inspect the current selected image and check the network request. Repeat for desktop with a clean cache or separate run. A high-density screen may legitimately select a larger candidate. A browser can keep an already downloaded larger asset after a resize, so resizing the same tab is not a clean transfer-size experiment.

Test with the actual heading or button over the image if the design uses one. Bright highlights, faces and sharp detail can cause legibility problems even when the crop is correct. Provide a reliable text treatment and verify contrast where it will actually render.

### How to check currentSrc

In Chrome DevTools, set the viewport and device pixel ratio before reloading. Disable cache with DevTools open. Select the actual img element in Elements and run the following in the Console.

```js
({
  chosen: $0.currentSrc,
  slot: $0.getBoundingClientRect().width,
  density: window.devicePixelRatio,
});
```

Compare the filename with the Network image request and note the transferred bytes. A larger candidate can be sensible on a dense screen. If the wrong scene appears, inspect the source order and media conditions first. If the crop is right but the file is unexpectedly large, compare the slot with the sizes attribute.

Repeat just below and above 640 pixels. Check that the page reserves the correct shape while loading. Avoid lazy loading the main image already in view. Save lazy loading for images farther down the page.

## What should designers hand over?

Supply approved wide and narrow crops, source dimensions, subject or focal-point notes, the intended aspect ratios, and the meaning for the alt text. A reusable asset brief can prevent a developer from repeatedly guessing what matters in a photograph. It also lets future editors replace the image without losing the reason for the original crop.

## Should the mobile and desktop crops have different alt text?

In a single picture element the fallback image supplies one alternative. Create crops that preserve the same core meaning. If the two assets communicate different information, rethink how that information is presented in the page.

For a slow above-the-fold image, [measure LCP discovery and render delay](/why-hero-image-lcp-is-still-slow/) as well as file size.

## Scope your responsive image templates

Send the wide and narrow layouts plus the subject that must remain visible in both. For the implementation scope, see [responsive website design](/platforms/figma/).

[Request a development proposal](/proposal/)
