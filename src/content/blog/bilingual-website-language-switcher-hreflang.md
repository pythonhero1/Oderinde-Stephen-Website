---
title: How Should English and German Pages Connect on a Bilingual Website?
slug: bilingual-website-language-switcher-hreflang
description: Pair English and German pages, plan missing translations and test a language switch from service page to enquiry. Includes a worked pairing sheet.
category: 'Business Systems'
readingTime: 3
image: bilingual-website-language-switcher-hreflang-editorial.webp
imageAlt: "Editorial illustration for How Should English and German Pages Connect on a Bilingual Website?"
draft: false
---

On the English page, a buyer is reading about a specific engineering service. They switch to German and arrive at the German homepage. The language has changed, but the buyer has lost the answer they were evaluating.

For a bilingual website, give each published language version a stable URL and pair pages that genuinely serve the same purpose. Use a visible language switcher that leads to the equivalent page, then implement consistent alternate-language annotations for search engines. Navigation and search annotations have different jobs and both deserve testing.

## Build a pairing sheet

| Content               | English example        | German example         | Editorial decision                                      |
| --------------------- | ---------------------- | ---------------------- | ------------------------------------------------------- |
| Production services   | `/en/services/`        | `/de/leistungen/`      | Pair after both versions are approved                   |
| One project story     | `/en/projects/studio/` | `/de/projekte/studio/` | Pair the matching case studies                          |
| English-only workshop | `/en/workshop/`        | No equivalent yet      | Explain availability where useful                       |
| Contact               | `/en/contact/`         | `/de/kontakt/`         | Test that the form and confirmation follow the language |

The addresses are illustrative. A translated slug does not need to be a literal translation, but it should remain associated with the correct underlying page. Assign a shared content identifier in the CMS or pairing sheet so editors can find both versions when one changes.

## What does hreflang actually do?

Hreflang tells Google about equivalent language or regional versions of a page. For an HTML implementation, use valid language tags and fully qualified alternate URLs. Each set should reference itself and the other versions, with reciprocal links. A language tag such as `en` is appropriate when the content targets English speakers generally. A regional tag such as `en-GB` has a different meaning. Choose it for a real regional distinction. [Google's localised versions guide](https://developers.google.com/search/docs/specialty/international/localized-versions)

Check canonicals separately. When English and German pages are genuine translated versions you want indexed, each typically identifies its own canonical URL. Pointing every translation's canonical to the English page while declaring the German page an alternative sends conflicting signals. A default selector or fallback can use `x-default` where it fits the actual setup.

## Translate the next action

The headings may be perfect while the enquiry form, validation messages or receipt remain in another language. Try the complete journey: open a case study, switch language, view its service, submit a test enquiry and read the response. Assign responsibility for translated button labels, image descriptions and emails alongside body copy.

On the Agentur Ostwest project, the public case study describes a DE/EN WordPress portfolio with a manageable editing workflow. It illustrates why the team maintaining both languages matters as much as the switcher design. A project story can demonstrate bilingual delivery without promising a search-performance uplift. [Agentur Ostwest bilingual project](/case-study/agentur-ostwest-turning-an-outdated-agency-site-into-a-clean-bilingual-portfolio/)

<figure class="insight-example">
  <img src="/images/insight-examples/bilingual-website-language-switcher-hreflang.avif" alt="A still from the Born Accelerators bilingual website homepage." width="960" height="480" loading="lazy" decoding="async" />
  <figcaption>Project example from Born Accelerators. Review the navigation and primary action when checking each locale, along with the technical page pairing.</figcaption>
</figure>

## What if a page has no translation?

Give the visitor an honest route. Label an English-only resource in the German interface if it is valuable. Avoid pairing an unrelated category or redirecting someone solely on assumed language when they have explicitly selected a version. Before launch, test one complete pair, one missing translation and one pair whose English URL changed. A bilingual release is ready when the customer can keep both their language and their place.

## Can every page link to the other language's homepage?

A home link may suit a missing translation if clearly labelled. Where an equivalent page exists, link directly to it. A visitor reading a detailed service page should be able to change language without restarting their search.

Give the implementation team [component states and content rules](/figma-developer-handoff-component-states/) for long translated labels.

## Plan a bilingual website rebuild

Send one English and German page pair, plus the editing and approval requirements for both versions. For the implementation scope, see [WordPress website development](/wordpress-development/).

[Request an implementation proposal](/proposal/)
