---
title: How to Choose Mobile Image Crops Using Picture, Srcset and Sizes
slug: responsive-images-mobile-art-direction
description: Choose between resolution switching and art direction. Includes a responsive picture example and a test for the image a browser actually downloads.
category: 'Design and Development'
readingTime: 3
image: responsive-images-mobile-art-direction-cover.webp
imageAlt: 'Resize the image or change the crop?. Resolution switch: Same composition, fewer pixels. Art direction: New crop for a narrow viewport.'
draft: false
---

A photographer delivers a wide image of a chef plating food. It looks right across a desktop hero. On a narrow phone, the automatic crop leaves the plate and removes the chef's hands. Sending a smaller copy of the same composition saves bytes while preserving the wrong picture.

Use responsive image selection for two separate editorial jobs. For the same composition at different resolutions, provide suitable candidates with `srcset` and an accurate `sizes` description when using width descriptors. When the composition itself must change, use art direction with `picture` and appropriate source conditions.

## Decide what the image must communicate

Write a one-sentence purpose before choosing crops. “Show the chef's hands finishing the dish” tells an editor what must survive. “Set an upscale mood” is looser and might allow an abstract crop. If the subject conveys essential information, inspect the actual narrow layout. A desktop screenshot scaled down in a design file is a poor substitute.

| Placement                                      | Editorial decision                    | Implementation cue                                         |
| ---------------------------------------------- | ------------------------------------- | ---------------------------------------------------------- |
| Article photo with the same subject everywhere | Offer several resolution candidates   | `img` with `srcset` and layout-aware `sizes`               |
| Hero whose subject needs a closer mobile crop  | Produce a distinct mobile composition | `picture` with a matching source condition                 |
| Card with a fixed shape                        | Choose a safe crop or focal position  | Test object fitting against actual card ratios             |
| Pure decoration                                | Keep the asset unobtrusive            | Use an appropriate empty text alternative where applicable |

## Start with a small, readable implementation

This illustrative example chooses a tight composition on smaller screens. Replace the filenames and widths with the assets actually exported for the project.

```html
<picture>
  <source
    media="(max-width: 40rem)"
    srcset="/images/chef-close-480.webp 480w, /images/chef-close-800.webp 800w"
    sizes="100vw"
  />
  <img
    src="/images/chef-wide-960.webp"
    srcset="/images/chef-wide-960.webp 960w, /images/chef-wide-1440.webp 1440w"
    sizes="(min-width: 75rem) 72rem, 100vw"
    width="1440"
    height="810"
    alt="A chef finishes a plate of vegetables with fresh herbs."
  />
</picture>
```

Give the narrow composition its own reserved aspect ratio if it differs from the desktop version. The `img` is the fallback and supplies the text alternative describing the shared meaning. Make sure the published files actually have the widths listed in their descriptors. If the container is half the viewport on desktop, declaring it full viewport can encourage an unnecessarily large selection. [MDN responsive images guide](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images)

## Inspect what the browser really loaded

Open a fresh test page at a narrow width, inspect the current selected image and check the network request. Repeat for desktop with a clean cache or separate run. A high-density screen may legitimately select a larger candidate. A browser can keep an already downloaded larger asset after a resize, so resizing the same tab is not a clean transfer-size experiment.

Test with the actual heading or button over the image if the design uses one. Bright highlights, faces and sharp detail can cause legibility problems even when the crop is correct. Provide a reliable text treatment and verify contrast where it will actually render.

## What should designers hand over?

Supply approved wide and narrow crops, source dimensions, subject or focal-point notes, the intended aspect ratios, and the meaning for the alt text. A reusable asset brief can prevent a developer from repeatedly guessing what matters in a photograph. It also lets future editors replace the image without losing the reason for the original crop.

## Should the mobile and desktop crops have different alt text?

In a single picture element the fallback image supplies one alternative. Create crops that preserve the same core meaning. If the two assets communicate different information, rethink how that information is presented in the page.

For a slow above-the-fold image, [measure LCP discovery and render delay](/why-hero-image-lcp-is-still-slow/) as well as file size.

## Scope your responsive image templates

Send the wide and narrow layouts plus the subject that must remain visible in both. For the implementation scope, see [responsive website design](/figma-website-design/).

[Request a development proposal](/proposal/)
