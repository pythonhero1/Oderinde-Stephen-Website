---
title: How Should English and German Pages Connect on a Bilingual Website?
slug: bilingual-website-language-switcher-hreflang
description: 'Pair English and German URLs, copy a reciprocal hreflang example and check the language switcher, canonicals and form messages before publishing translations.'
category: 'Business Systems'
readingTime: 5
image: bilingual-website-language-switcher-hreflang-editorial.webp
imageAlt: 'Two miniature houses flying British and German flags linked by a path, above a plan that pairs matching pages in each language'
socialImage: /images/language-pairs-social.jpg
socialImageAlt: 'Two miniature houses flying British and German flags linked by a path, above a plan that pairs matching pages in each language'
published: '2026-12-06'
draft: false
seoTitle: 'Bilingual Website SEO | Language Switcher and hreflang'
summary: 'Follow one visitor from an English service page to a German enquiry and check what happens when a translation is missing.'
updated: '2026-12-16'
related:
  - how-to-test-website-redirects-before-deployment
  - enterprise-website-content-approval-workflow
  - answer-ready-service-pages
---

On the English page, a buyer is reading about a specific engineering service. They switch to German and arrive at the German homepage. The language has changed, but the buyer has lost the answer they were evaluating.

For a bilingual website, give each published language version a stable URL and pair pages that genuinely serve the same purpose. Use a visible language switcher that leads to the equivalent page, then implement consistent alternate-language annotations for search engines. Navigation and search annotations have different jobs and both deserve testing.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Bilingual page pairing sheet</p>
  <p class="tm-download__meta">CSV · 5 columns · 4 example rows</p>
  <p class="tm-download__note">Replace the fictional examples with your own data. Check any totals after editing.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/language-pairs.csv" download="language-pairs.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the bilingual page pairing sheet</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Build a pairing sheet

| Content               | English example        | German example         | Editorial decision                                      |
| --------------------- | ---------------------- | ---------------------- | ------------------------------------------------------- |
| Production services   | `/en/services/`        | `/de/leistungen/`      | Pair after both versions are approved                   |
| One project story     | `/en/projects/studio/` | `/de/projekte/studio/` | Pair the matching case studies                          |
| English-only workshop | `/en/workshop/`        | No equivalent yet      | Explain availability where useful                       |
| Contact               | `/en/contact/`         | `/de/kontakt/`         | Test that the form and confirmation follow the language |

The addresses are illustrative. A translated slug does not need to be a literal translation, but it should remain associated with the correct underlying page. Assign a shared content identifier in the CMS or pairing sheet so editors can find both versions when one changes.

### What should Deutsch do on an untranslated page?

On the workshop page, offer a clearly labelled route such as “Zur deutschen Startseite” if a German starting point is useful. Explain that the workshop details are currently available in English. Keep that fallback out of the workshop’s alternate set. A German homepage and an English workshop answer different questions.

Use ordinary links with language names. Let someone using a German browser stay on the English page if they choose it. Preview the page by opening its address directly and check that a stored preference does not bounce the reader back.

## What does hreflang actually do?

Hreflang tells Google about equivalent language or regional versions of a page. For an HTML implementation, use valid language tags and fully qualified alternate URLs. Each set should reference itself and the other versions, with reciprocal links. A language tag such as `en` is appropriate when the content targets English speakers generally. A regional tag such as `en-GB` has a different meaning. Choose it for a real regional distinction. [Google's localised versions guide](https://developers.google.com/search/docs/specialty/international/localized-versions)

Check canonicals separately. When English and German pages are genuine translated versions you want indexed, each typically identifies its own canonical URL. Pointing every translation's canonical to the English page while declaring the German page an alternative sends conflicting signals. A default selector or fallback can use `x-default` where it fits the actual setup.

### A complete pair for the services pages

Place the same two alternate links in the head of both documents.

```html
<link rel="alternate" hreflang="en" href="https://example.com/en/services/" />
<link rel="alternate" hreflang="de" href="https://example.com/de/leistungen/" />
```

The canonical changes between documents. Use `https://example.com/en/services/` for the English version and `https://example.com/de/leistungen/` for German. Set the document language to `en` or `de` respectively. An optional `x-default` can point to the intended fallback for unmatched languages. This example needs only the two translations.

If a slug changes, update both documents and [check the redirect](/how-to-test-website-redirects-before-deployment/) from the old address. The alternate link should already point to the final page.

## Translate the next action

The headings may be perfect while the enquiry form, validation messages or receipt remain in another language. Try the complete journey: open a case study, switch language, view its service, submit a test enquiry and read the response. Assign responsibility for translated button labels, image descriptions and emails alongside body copy.

On the Agentur Ostwest project, the public case study describes a DE/EN WordPress portfolio with a manageable editing workflow. It illustrates why the team maintaining both languages matters as much as the switcher design. A project story can demonstrate bilingual delivery without promising a search-performance uplift. [Agentur Ostwest bilingual project](/case-studies/agentur-ostwest-agency-website-redesign/)

<figure class="insight-example">
  <img src="/images/insight-examples/bilingual-website-language-switcher-hreflang.avif" alt="A still from the Born Accelerators bilingual website homepage." width="960" height="480" loading="lazy" decoding="async" />
  <figcaption>Project example from Born Accelerators. Review the navigation and primary action when checking each locale, along with the technical page pairing.</figcaption>
</figure>

### Catch the first untranslated interruption

Open Leistungen and follow the contact link. Leave a required field empty in a preview. Check the error, the instructions for correcting it and the label on the next button. Then inspect a sample confirmation email. Assign the first English fragment to whoever controls that text. A form provider may own a message that the page editor cannot see in the CMS.

## What if a page has no translation?

Give the visitor an honest route. Label an English-only resource in the German interface if it is valuable. Avoid pairing an unrelated category or redirecting someone solely on assumed language when they have explicitly selected a version. Before launch, test one complete pair, one missing translation and one pair whose English URL changed. A bilingual release is ready when the customer can keep both their language and their place.

## Can every page link to the other language's homepage?

A home link may suit a missing translation if clearly labelled. Where an equivalent page exists, link directly to it. A visitor reading a detailed service page should be able to change language without restarting their search.

Give the implementation team [component states and content rules](/figma-developer-handoff-component-states/) for long translated labels.

## Plan a bilingual website rebuild

Send one English and German page pair, plus the editing and approval requirements for both versions. For the implementation scope, see [WordPress website development](/platforms/wordpress/).

[Request an implementation proposal](/proposal/)
