---
title: How to Design Useful Empty and Loading States
slug: how-to-design-useful-empty-and-loading-states
description: Design the state a visitor reaches when there is no result, data is loading or the operation failed. Show what the application knows and what the user can do.
category: 'Design and Development'
readingTime: 1
image: how-to-design-useful-empty-and-loading-states-editorial.webp
imageAlt: "Editorial illustration for How to Design Useful Empty and Loading States"
draft: false
---

Design the state a visitor reaches when there is no result, data is loading or the operation failed. Each state should communicate what the application knows and provide the appropriate next action.

## Map a booking example

While a calendar loads, retain the chosen location and dates. If there are no appointments, let the visitor choose a different date. If the request fails, preserve selections and show a retry or support route. If a booking may have gone through, explain how to verify its status before inviting another submission.

<figure class="insight-example">
  <img src="/images/insight-examples/how-to-design-useful-empty-and-loading-states.avif" alt="An empty booking state keeps the chosen service and branch while offering the next available day." width="720" height="500" loading="lazy" decoding="async" />
  <figcaption>Illustrative interface. An empty booking state keeps the chosen service and branch while offering the next available day.</figcaption>
</figure>

## Put states into the component handoff

Specify the visible text, action and keyboard behaviour. Keep any loading animation supplementary to a usable status message. Ask what should remain visible when the network is slow or movement is reduced.

## How do I know the example works?

Force each condition on a test build and ask someone what happened and what they would do next. Record whether the resulting action solves the situation. Update the component for a recurring problem.

## Need help applying this to your website?

See the [related website service](/figma-website-design/) or [request a proposal](/proposal/).
