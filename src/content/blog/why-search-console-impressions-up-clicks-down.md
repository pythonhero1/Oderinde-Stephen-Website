---
title: 'Why Are Google Search Impressions Up but Clicks Down?'
slug: 'why-search-console-impressions-up-clicks-down'
description: 'Use Search Console page, query and device breakdowns to diagnose falling clicks and choose a change backed by evidence.'
category: 'SEO and Analytics'
readingTime: 2
image: why-search-console-impressions-up-clicks-down-editorial.webp
imageAlt: "Editorial illustration for Why Are Google Search Impressions Up but Clicks Down?"
updated: '2026-12-06'
draft: false
---

A business website appears in more search results this month but gets fewer clicks. The first thing to check is whether the extra impressions came from the same pages, searches and devices. The sitewide numbers can combine continuing demand for one offer with thousands of new views for something else.

## Split the total before changing a title

Consider this fictional comparison. Each row describes a defined group of queries.

| Search group                   | Previous impressions / clicks | Current impressions / clicks |
| ------------------------------ | ----------------------------: | ---------------------------: |
| Searches for the business name |                   1,000 / 240 |                    900 / 207 |
| General service questions      |                    3,000 / 90 |                  5,100 / 102 |
| Total                          |                   4,000 / 330 |                  6,000 / 309 |

<div class="ia-tool ia-gsc" role="group" aria-labelledby="ia-gsc-title">
<p class="ia-tool__title" id="ia-gsc-title">Switch between the fictional query groups</p>
<div class="ia-seg" role="radiogroup" aria-label="Query group">
<label><input type="radio" name="ia-gsc" value="total" checked />Total</label>
<label><input type="radio" name="ia-gsc" value="name" />Business name</label>
<label><input type="radio" name="ia-gsc" value="general" />General service</label>
</div>
<div class="ia-out" data-v="total"><div class="ia-stats"><p><span>Impressions</span><b>4,000 → 6,000</b><i class="is-pos">+2,000</i></p><p><span>Clicks</span><b>330 → 309</b><i class="is-neg">−21</i></p><p><span>Click-through rate</span><b>8.25% → 5.15%</b><i class="is-neg">down</i></p></div><p class="ia-gsc__note">The total hides two different stories. Pick a group to see them.</p></div>
<div class="ia-out" data-v="name"><div class="ia-stats"><p><span>Impressions</span><b>1,000 → 900</b><i class="is-neg">−100</i></p><p><span>Clicks</span><b>240 → 207</b><i class="is-neg">−33</i></p><p><span>Click-through rate</span><b>24.0% → 23.0%</b><i class="is-neg">down</i></p></div><p class="ia-gsc__note">Business-name searches lost 33 clicks: more than the whole decline.</p></div>
<div class="ia-out" data-v="general"><div class="ia-stats"><p><span>Impressions</span><b>3,000 → 5,100</b><i class="is-pos">+2,100</i></p><p><span>Clicks</span><b>90 → 102</b><i class="is-pos">+12</i></p><p><span>Click-through rate</span><b>3.0% → 2.0%</b><i class="is-neg">down</i></p></div><p class="ia-gsc__note">General questions added clicks, while their lower rate pulls the sitewide average down.</p></div>
</div>

Overall click-through rate fell from 8.25% to 5.15%. The general service group added clicks while the name group lost more than that increase. The groups deserve separate investigations. A new title on an informational article is unlikely to settle the loss on business-name searches.

## Recreate a meaningful comparison

Use equivalent dates and the same search type. Compare important pages, representative queries, devices and countries where useful. Review clicks, impressions and average position together. When the query mix changes, an overall average can move for reasons unrelated to the performance of a particular page. Search Console also withholds some query-level rows, so a grouped table may not reproduce the site total exactly.

If one high-value page lost impressions, check coverage, demand and which URLs appear for the query. If impressions and position look similar for a close group but click-through rate fell, search results may have changed or the title may no longer communicate the offer clearly. Inspect the results in the relevant market and record what you can observe. One manual search is a snapshot.

## Choose an action with a measurable result

For a service page promising same-week availability that no longer exists, correct the message regardless of immediate click effects. For a growing article earning many impressions from a broader audience, see whether it serves a clearly defined question and offers a useful way to continue. Test one change against the pages and queries it is supposed to help.

Track qualified outcomes as well as visits. A page can attract fewer people and still send more useful enquiries. That conclusion requires accepted enquiry records and comparable definitions. Match the change to a reader's unmet need and give it a fair review period.

<div class="ia-next">
<a class="ia-next__service" href="/seo-ready-websites/">Explore the related service or site guidance →</a>
<a class="ia-next__cta" href="/proposal/">Investigate your search performance</a>
<p class="ia-next__read">Background reading: <a href="https://support.google.com/webmasters/answer/7576553" rel="noopener">Google Search Console Help on the Performance report</a></p>
</div>
