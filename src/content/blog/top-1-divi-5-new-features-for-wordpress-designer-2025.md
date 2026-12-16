---
title: 'Divi 5 New Features: What WordPress Designers Need to Know'
slug: 'top-1-divi-5-new-features-for-wordpress-designer-2025'
description: 'Explore eight Divi 5 changes with a service card example. See where variables, presets, loops and Flexbox fit, then check a Divi 4 migration on staging.'
category: 'WordPress'
readingTime: 5
image: top-1-divi-5-new-features-for-wordpress-designer-2025-photo-editorial.webp
imageAlt: 'An overhead view of a visual page builder on a tablet, with printed wireframes and colour swatches on the desk.'
socialImage: /images/divi-component-review-social.jpg
socialImageAlt: 'An overhead view of a visual page builder on a tablet, with printed wireframes and colour swatches on the desk.'
published: '2026-12-12'
draft: false
seoTitle: 'Divi 5 Features | 8 Design Tools and a Migration Test'
summary: 'Build a reusable service card and decide which settings should change across the site and which belong to one card.'
updated: '2026-12-16'
related:
  - elementor-pro
  - wordpress-backup-restore-rehearsal
  - wordpress-tips-and-tricks
---

Divi 5 is the biggest change to the Divi theme and builder since it launched. Elegant Themes rebuilt it from the ground up, ran a long public alpha and beta, and announced the official release for 26 February 2026.

For WordPress designers, Divi 5 is not just a faster editor. It changes how you plan a design system. Here are the new features that matter most, and how to approach a move from Divi 4.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Divi 5 component and migration checks</p>
  <p class="tm-download__meta">CSV · 4 columns · 4 example rows</p>
  <p class="tm-download__note">Replace the fictional examples with your own data. Check any totals after editing.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/divi-component-review.csv" download="divi-component-review.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the divi 5 component and migration checks</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## 1. A rebuilt framework without shortcodes

Divi 4 stored layouts as shortcodes. If you ever switched off Divi, pages filled up with shortcode clutter. Divi 5 replaces that with a new block-based data format and a rewritten builder.

Why it matters:

- **Better performance** in the editor and on the front end.
- **A change in storage format.** Check how the content appears outside Divi before promising portability.
- **A stronger base** for the new design features below.

## 2. A faster Visual Builder

The rebuilt Visual Builder is noticeably more responsive, especially on long pages with many modules. Editing, dragging and switching between devices feels much closer to working in a design tool.

## 3. Design Variables

Design Variables let you define colours, fonts, numbers, images and text once, then reuse them across the site. Change a variable and every place that uses it updates.

For designers this is the foundation of a real design system in Divi: brand colours, spacing scales and type sizes all in one place.

## 4. Option Group Presets

Divi 4 presets applied to a whole module. Divi 5 adds presets for groups of options, such as a set of spacing, border or typography settings. You can mix and stack them across different modules.

The result is less repetition and much more consistent styling, which is exactly what made the reusable [Divi 5 template for midwives](/case-studies/midwife-divi-template-system/) quick to adapt for each new client.

### Which settings belong in a variable, a preset or the content?

Picture three service cards. They use the same accent colour, button shape and spacing. Each needs its own title, description and destination. A seasonal offer also needs a different button treatment.

| Decision                                     | Where to start                        | Test a change                                              |
| -------------------------------------------- | ------------------------------------- | ---------------------------------------------------------- |
| Brand accent across buttons and headings     | Design variable                       | Change the value in a draft and inspect every intended use |
| Padding, border and type on repeated buttons | Preset                                | Edit the shared style and check the seasonal exception     |
| Service name and destination                 | Individual content or a dynamic field | Edit one service and check its neighbours                  |

Use the [Elegant Themes feature overview](https://www.elegantthemes.com/blog/divi-resources/divi-5-exclusive-features-so-far) alongside your installed version. Before making a preset the default, try it on a second page with a different background. A button can inherit the right colour and still become difficult to read.

## 5. Nested Modules

Modules can now sit inside other modules. You can place buttons, icons or text inside a card-style module without workarounds or custom code. Complex components become much easier to build and maintain.

## 6. Loop Builder

The Loop Builder lets you repeat a design for a list of posts, products or custom post types. It brings dynamic, data-driven layouts into Divi, which previously often needed extra plugins or code.

## 7. Flexbox layouts

Divi 5 adds a flexbox-based layout system for sections, rows and columns. Alignment, wrapping and spacing behave much more like modern CSS, which makes responsive layouts easier to control.

## 8. Migration help from Divi 4

Divi 5 includes tools to convert Divi 4 content. Modules that have been rebuilt are converted to the new format. Content from third-party Divi 4 modules can still run through a compatibility mode, although sites that rely heavily on those extensions should be tested carefully.

### Stress test the layout before migrating it

Use the longest service name, remove one optional image and add a fourth record. For a dynamic listing, check which records the loop includes and where each button leads. Narrow the preview until the cards wrap. Follow the links with the keyboard and compare that sequence with the visual order.

On a Divi 4 copy, record which template supplies the header and which extension supplies the form. After migration, open the page outside the builder. Check a validation error and a successful test delivery in isolation. A module that looks identical may still need its original extension. Keep that dependency in the [client handover](/who-should-own-your-website-accounts/) until its replacement passes the same test.

## Should you upgrade a Divi 4 site to Divi 5?

Upgrade when the templates and extensions you rely on pass a staging rehearsal. A safe approach:

1. **Back up** the site and confirm the backup can be restored. See [how to rehearse a WordPress backup restore](/wordpress-backup-restore-rehearsal/).
2. **Make a staging copy** and run the Divi 5 migration there.
3. **List third-party Divi modules and child-theme code,** and check that each has a Divi 5 version or still works.
4. **Check every page template** on desktop and mobile, including headers, footers, forms and dynamic content.
5. **Set up Design Variables and presets** before building new pages, so the site benefits from the new system.
6. **Go live at a quiet time** and monitor forms and key pages.

If the site is old or heavily customised, a planned [website redesign](/website-redesign/) can be cheaper than migrating years of inconsistent layouts.

## Where to get Divi 5

Get Divi only from Elegant Themes, through your account or your WordPress dashboard with an active membership. Avoid "free Divi" or nulled downloads: they can contain malware and never receive official security updates. The same applies to every premium WordPress product, as explained in my [Elementor Pro guide](/elementor-pro/).

## Need help with Divi 5?

I design and build Divi websites and reusable Divi 5 template systems. See my [Divi website development service](/platforms/wordpress/divi/), read more [WordPress tips and tricks](/wordpress-tips-and-tricks/), or [request a proposal](/proposal/).
