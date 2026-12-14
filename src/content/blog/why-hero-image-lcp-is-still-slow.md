---
title: Why Is My Hero Image Still Slow After Compression? A Worked LCP Diagnosis
slug: why-hero-image-lcp-is-still-slow
description: Diagnose slow hero image LCP after compression. Use the calculator and Chrome DevTools to check TTFB, request delays, download time and render delay.
category: 'Design and Development'
readingTime: 8
image: why-hero-image-lcp-is-still-slow-editorial.webp
imageAlt: 'A blurry and a sharp mountain photograph joined by an arrow, above four wooden blocks marked with a stopwatch, a magnifying glass, a download cloud and an image'
draft: false
seoTitle: 'Slow Hero Image LCP After Compression? 4 Fixes to Test'
summary: A 110 KB hero can finish downloading at 3.1 seconds and still take another 1.3 seconds to appear. Enter your own timings to see where to start.
published: '2026-12-06'
updated: '2026-12-14'
socialImage: /images/hero-image-lcp-diagnosis.jpg
socialImageAlt: 'Four wooden blocks marked with a stopwatch, a magnifying glass, a download cloud and an image, below a blurry and a sharp mountain photograph joined by an arrow'
---

A homepage hero image shrinks from 900 KB to 150 KB. The speed test barely moves. Before spending another afternoon compressing it, check when the browser asked for the file and when visitors could actually see it.

A compressed hero image can still have a slow Largest Contentful Paint (LCP) because compression mainly shortens the download. The browser may spend much longer waiting for the HTML, starting the image request or displaying the finished image. The quickest way to decide whether another export is worthwhile is to subtract download time from LCP.

[Largest Contentful Paint](https://web.dev/articles/lcp) measures when the largest eligible image, video or text block in the viewport renders. Google considers an LCP of 2.5 seconds or less good, over 2.5 to 4 seconds in need of improvement and over 4 seconds poor. To assess real visitors, look at the 75th percentile of page loads separately for mobile and desktop. One fast test on your laptop cannot tell you what most mobile customers experience.

## Diagnose from a waterfall, not the final score

### How can a 110 KB WebP take 4.4 seconds to appear?

Imagine a mobile product page with a small WebP banner. The browser finishes downloading the image at 3.1 seconds. The customer sees it at 4.4 seconds. This illustrative trace shows where the time went.

| LCP phase                 | Time since navigation | Duration | First question                           |
| ------------------------- | --------------------- | -------: | ---------------------------------------- |
| Time to first byte (TTFB) | 0 to 1.2 s            | 1,200 ms | When did the first byte of HTML arrive?  |
| Resource load delay       | 1.2 to 2.7 s          | 1,500 ms | Why did the image request start so late? |
| Resource load duration    | 2.7 to 3.1 s          |   400 ms | Which file did the browser download?     |
| Element render delay      | 3.1 to 4.4 s          | 1,300 ms | What was keeping the image off screen?   |

The transfer accounts for about 9% of LCP. Halving its duration would bring 4.4 seconds down to 4.2 seconds if everything else stayed fixed. Even an instant transfer would leave 4 seconds. Reaching 2.5 seconds requires saving 1.9 seconds overall.

Start with the 1.5 second wait before the request. Even eliminating that entire wait would leave 2.9 seconds if the other phases stayed the same. The next place to look is the 1.3 seconds between download and paint. In a real trace, an earlier download can simply increase the time spent waiting for a slider to reveal the image.

<div data-insight-tool="lcp-calculator"></div>

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">LCP trace log worksheet</p>
  <p class="tm-download__meta">CSV · 16 columns · 2 example rows</p>
  <p class="tm-download__note">Compare your tests in one place. The first two rows are separate illustrations, not measurements: replace them with one row per recording, noting the viewport, device pixel ratio, CPU and network settings, cache state and the single change you tested.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/lcp-trace-log.csv" download="lcp-trace-log.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the LCP trace log (CSV)</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

For comparison, consider a separate 150 KB hero with 600 ms TTFB, 900 ms load delay, 250 ms download and 650 ms render delay. That adds up to 2.4 seconds. The larger file appears sooner in this example. Halving its download time would save only 125 ms. These examples describe different pages and do not represent a measured improvement.

### How to find the LCP element in Chrome DevTools

1. Open [PageSpeed Insights](https://pagespeed.web.dev/) and test the exact page customers visit. Start with mobile. Check whether the real user panel describes this URL or the whole origin.
2. Open the same URL in Chrome. In DevTools, select **Performance**, choose a mobile viewport and note your CPU and network settings. Record a reload without clicking or scrolling inside the page until it settles.
3. Select the LCP marker and inspect the related element. Open [LCP breakdown](https://developer.chrome.com/docs/performance/insights/lcp-breakdown) in Insights. Copy the four phase durations from this recording. If the element is a heading, skip to the text checks below.
4. For an image, locate its request in the network track. In the Network panel, enable the Priority and Initiator columns and reload under matching conditions if needed. Inspect the requested URL and the file or script that triggered it. Keep each run's timings separate.
5. Repeat on desktop. A headline may occupy most of a small phone screen while the photograph wins on a laptop. Record both candidates before changing the template.

### What testing this page showed

When I tested this article in a controlled lab run, using Chrome on a local build at 390, 820 and 1280 pixels wide, the LCP element changed with the screen. On a phone and on a desktop, the H1 heading was the LCP element. On a tablet, the hero image was.

The layout explains it. On a phone the heading wraps across five lines, while part of the illustration sits below the fold. On a desktop the image sits beside the heading at about 430 pixels wide. On a tablet it spans the full column and covers roughly twice the heading's area.

A lab run does not tell you what your visitors experience. It does show why compressing the hero image could not have improved this page's LCP on phones or desktops. Identify the actual LCP element on each device before you optimise an image.

## Match the fix to the phase

### 1. High TTFB — inspect the first document request

Open the HTML document in the Network panel and look at Timing. TTFB includes the trip to the server, redirects and connection setup as well as server processing. If a campaign link goes through multiple redirects, compare it with the final address directly. If only the first visit is slow, compare a cache miss with a cache hit.

On WordPress, check whether anonymous visitors get cached HTML and whether a plugin rebuilds the page for every request. On a static site, check the document's delivery path. A fast image CDN alone cannot make late HTML arrive sooner. Keep personalised account and checkout pages out of shared public caches.

### 2. Long resource load delay — find what starts the request

Start with the initial HTML response. Search for the hero's filename or one of its responsive candidates. If the image only appears in the Elements panel after JavaScript runs, a slider or page builder may be inserting it late. Render the first slide in the initial HTML and enhance it with controls afterwards.

For a photograph that fills the viewport width up to 1,200 pixels, the markup could look like this.

```html
<img
  src="/images/workshop-1200.webp"
  srcset="
    /images/workshop-600.webp   600w,
    /images/workshop-1200.webp 1200w,
    /images/workshop-1800.webp 1800w
  "
  sizes="(max-width: 1200px) 100vw, 1200px"
  width="1200"
  height="675"
  loading="eager"
  fetchpriority="high"
  alt="A potter shaping a stoneware mug at a wheel"
/>
```

The file paths are examples. Use your actual image widths and layout. Eager loading removes the instruction to wait until the image approaches the viewport. High fetch priority hints that this particular request matters. Neither setting helps the browser discover markup that a script has yet to create.

If a WordPress optimisation plugin replaces the real source with a placeholder or moves it into a data attribute, exclude just the first visible hero from that behaviour. Leave lower images lazy loaded. Test normal scrolling and the next slide too.

#### Should I preload a CSS background image?

A CSS background can be discovered late because the browser needs to fetch and apply a stylesheet first. If the trace confirms that delay and the background must stay in CSS, test a preload in the document head. This example assumes a single fixed asset.

```html
<link
  rel="preload"
  as="image"
  href="/images/workshop-banner.webp"
  type="image/webp"
  fetchpriority="high"
/>
```

The CSS must use the same asset. For a responsive hero, make sure the hint matches the selected resource and applicable viewport. Check the waterfall for an unused desktop download on mobile. Remove the hint if the browser already starts the correct request early or if the hint creates competing downloads.

### 3. Long resource load duration — check the file the phone received

A small file on your computer tells you little about the file delivered to a customer. Inspect the requested URL, transfer size and rendered width. A photo displayed at 390 CSS pixels on a phone with a device pixel ratio of 2 may need roughly 780 source pixels. A 2,400 pixel candidate warrants a closer look.

Check whether the sizes attribute describes the actual layout and whether a suitable smaller candidate exists. Compare WebP and AVIF at the same display size and visual quality. Look at text, faces and fine details before accepting a smaller export. [Check responsive image sizes and mobile cropping](/responsive-images-mobile-art-direction/) if the browser chooses the wrong file.

### 4. Long element render delay — check what hides the finished image

Look between the image response and the LCP marker in the Performance recording. A long task on the main thread, an unfinished stylesheet or a hidden first slide can hold up the paint. Use the filmstrip to see whether the page shows an empty banner while the navigation is already visible.

For a slider, try a local version with the first slide visible before the script starts. Keep the same photograph. If the request finishes at the same time but the image appears earlier, you have evidence that the reveal logic contributed to the delay. Test essential controls afterwards. Width and height reserve layout space, but they cannot reveal an element that the theme keeps hidden.

## Keep the measurement honest

Run at least three tests per version under matching conditions. Compare the middle LCP result and keep its actual trace. Avoid adding together four phase medians from unrelated runs. Record the browser, viewport, device pixel ratio, CPU and network settings, cache state, LCP element and selected file.

Change one thing at a time. If the image starts earlier but LCP barely changes, check whether render delay grew or a different element became the largest. If the number improves, check that the page still looks stable and that the mobile crop shows the product.

[PageSpeed Insights field data](https://developers.google.com/speed/docs/insights/v5/about) reflects a rolling 28 day period when enough eligible visits are available. A single Lighthouse test describes a simulated visit. A fresh deployment can improve the next lab run while older visits still influence the field result. If only origin data is available, label it as a site level result.

## What should I ask a developer to deliver?

Ask for the original and revised recordings, the element selected on each device and the exact change that moved its timing. A useful handover answers four questions.

1. Which image or text block was the LCP element on mobile?
2. When did its request start and finish, and when did it appear?
3. Which delay changed after the fix, and did another delay grow?
4. What still needs checking on a real phone or in field data?

The [web.dev guide to optimising LCP](https://web.dev/articles/optimize-lcp) explains how these phases interact. For the business context, see [how website speed affects customer trust](/why-website-speed-matters-for-seo-conversions-and-customer-trust/).

## What if the LCP element is a heading instead of an image?

Start with the headline in the initial HTML. Check when its styling becomes available and whether the text waits for a web font, an animation or JavaScript. Try a system font in a local comparison and keep the same viewport. Check whether the text appears earlier and whether the line breaks change. A system font heading can have zero image loading time, so the image calculator is unnecessary for that trace.

If the candidate is a video, check whether the poster or the first displayed frame determines the timing. Identify the resource the browser actually used before prioritising a background photograph.

## Request a performance investigation

Send me the slow URL, the device your customers use and a screenshot of the LCP breakdown if you have one. I’ll use that information to scope the investigation. See what [website performance optimisation](/website-performance/) covers.

[Request a development proposal](/proposal/)
