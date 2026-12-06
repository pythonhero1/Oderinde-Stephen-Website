---
title: Why Is My Hero Image Still Slow After Compression? A Worked LCP Diagnosis
slug: why-hero-image-lcp-is-still-slow
description: Read a four-part LCP timing example, distinguish discovery delay from download time and request before-and-after evidence for the fix.
category: 'Design and Development'
readingTime: 3
image: why-hero-image-lcp-is-still-slow-cover.webp
imageAlt: 'Where did 2,400 ms go?. Server response: 600 milliseconds. Discovery delay: 900 milliseconds. Download: 250 milliseconds. Render delay: 650 milliseconds.'
draft: false
---

A homepage hero image shrinks from 900 KB to 150 KB. The speed test barely moves. Before spending another afternoon compressing it, inspect when the browser discovered it and when the page was able to display it.

Largest Contentful Paint (LCP) measures when the largest eligible image or text block visible in the initial viewport renders. For an image LCP, the total can include server response time, delay before the image request, download time and delay before rendering. Reducing the file improves only one part of that timeline.

## Diagnose from a waterfall, not the final score

Consider this illustrative mobile trace. Times are contributions to the LCP event for this example, not a benchmark or observed customer result.

| Phase                   | Example time | First question                                      |
| ----------------------- | -----------: | --------------------------------------------------- |
| Initial server response |       600 ms | Why did the first HTML byte arrive then?            |
| Resource load delay     |       900 ms | Why did the browser wait to request the image?      |
| Resource load duration  |       250 ms | Is the delivered asset appropriate for the display? |
| Element render delay    |       650 ms | What prevented the downloaded image from appearing? |

The total is 2,400 ms. Halving the download duration would save about 125 ms if everything else stayed equal. Finding the 900 ms discovery delay could be more valuable. First confirm the actual LCP element on the device and page variant you are testing. It can be text on one viewport and an image on another. [web.dev LCP optimisation guide](https://web.dev/articles/optimize-lcp)

## Match the fix to the phase

If an above-the-fold image is injected only after JavaScript runs, consider rendering the image element in the initial HTML. A CSS background or a late-discovered resource may require a different approach. If a preload is justified, make sure it matches the resource and responsive selection the page actually uses. A preload that fetches an unused desktop image wastes bandwidth.

For an initial LCP image, avoid lazy-loading it. Apply fetch priority selectively where it reflects a real priority. Marking every image high priority cannot make them all first. For a long download, inspect rendered dimensions, source selection, compression and format. For a long render delay, look for a hero deliberately kept invisible until a slider, font or animation is ready.

## Keep the measurement honest

Use the same page, viewport, network and device settings for repeated lab comparisons. Note cache state. Save the trace and the chosen LCP element, not just a score. Where field data exists, examine real-user experience over time and remember that different visits, devices and connections contribute to it. An individual lab run and an aggregate user metric answer different questions.

Try one change at a time if possible. If you replace the hero, remove a slider and change hosting in one release, a faster page is welcome but it becomes hard to know which investment mattered. Also test that layout remains stable and that the image still communicates the intended subject on mobile.

## What should I ask a developer to deliver?

Request the original and revised traces, the LCP element, the largest delay they identified, the specific change and remaining limitations. Ask to see the result on a representative lower-powered phone. A successful handover makes it clear what improved, why the evidence supports that explanation and what the next likely bottleneck would be.

## What if the LCP element is a heading instead of an image?

Inspect the actual text element and its font, rendering and visibility dependencies. Image download advice may have little effect on that run. Repeat across the viewport sizes your visitors use.

If download duration is the bottleneck, [check responsive image sizes and source selection](/responsive-images-mobile-art-direction/). For the wider business context, see [why website speed matters for customer trust](/why-website-speed-matters-for-seo-conversions-and-customer-trust/).

## Request a performance investigation

Send one slow page, the device you care about and the hero element you expect visitors to see first. For the implementation scope, see [website performance optimisation](/website-performance/).

[Request a development proposal](/proposal/)
