---
title: 'Why Are Google Search Impressions Up but Clicks Down?'
slug: 'why-search-console-impressions-up-clicks-down'
description: 'Find out why Google impressions rose while clicks fell. Split brand and service queries, calculate CTR changes and identify which page deserves attention.'
category: 'SEO and Analytics'
readingTime: 5
image: why-search-console-impressions-up-clicks-down-editorial.webp
imageAlt: 'A balance scale weighing a rising bar chart against a falling one, beside a magnifying glass over search results and phone and tablet charts'
socialImage: /images/search-console-ctr-social.jpg
socialImageAlt: 'A balance scale weighing a rising bar chart against a falling one, beside a magnifying glass over search results and phone and tablet charts'
published: '2026-12-06'
draft: false
seoTitle: 'Search Console Impressions Up but Clicks Down? Check CTR'
summary: 'Use a worked Search Console example to separate changes in demand from changes in the share of searches that earn a click.'
updated: '2026-12-16'
related:
  - ultimate-guide-build-domain-authority-fast
  - wordpress-conversion-rate-optimisation
  - ga4-form-submission-tracking
---

A business website appears in more search results this month but gets fewer clicks. The first thing to check is whether the extra impressions came from the same pages, searches and devices. The sitewide numbers can combine continuing demand for one offer with thousands of new views for something else.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Search Console click change worksheet</p>
  <p class="tm-download__meta">CSV · 11 columns · 3 example rows</p>
  <p class="tm-download__note">Replace the fictional examples with your own data. Check any totals after editing.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/search-console-ctr.csv" download="search-console-ctr.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the search console click change worksheet</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Why is my website not getting clicks?

If Search Console shows impressions but no clicks, one of these is usually the reason:

- **The average position is too low.** A result that appears far down the list can earn an impression without attracting a click. Check the position column for each query before anything else.
- **The site is new.** A new site may appear for a changing set of queries. Impressions with no clicks are normal at this stage and say little about the final result.
- **The title and description do not match the search.** If someone searches for a price, a checklist or a fix, and your result promises something else, they skip it.
- **The search is answered on the results page.** Definitions, conversions and quick facts are often answered by Google’s own features or an AI overview, so fewer people click any result.
- **The searcher wants a different kind of page.** A product page shown for an informational question, or a long guide shown for a “near me” search, rarely earns the click.

Check which query group changed first. If the result promises something the page does not deliver, align the title and the answer with the actual offer.

## Split the total before changing a title

Consider this fictional comparison. Each row describes a defined group of queries.

| Search group                   | Previous impressions / clicks | Current impressions / clicks |
| ------------------------------ | ----------------------------: | ---------------------------: |
| Searches for the business name |                   1,000 / 240 |                    900 / 207 |
| General service questions      |                    3,000 / 90 |                  5,100 / 102 |
| Total                          |                   4,000 / 330 |                  6,000 / 309 |

<div class="ia-tool ia-gsc" role="group" aria-labelledby="ia-gsc-title">
<p class="ia-tool__title" id="ia-gsc-title">Switch between the example query groups</p>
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

### How many clicks did each change account for?

Hold each group’s earlier click through rate steady and apply it to the new impressions. That gives you a comparison point for the clicks you actually received.

1. **Business name.** At the previous 24% rate, 900 impressions would produce 216 clicks. Lower search exposure accounts for 24 fewer clicks than before. The change from 216 to 207 accounts for another nine.
2. **General service questions.** At the previous 3% rate, 5,100 impressions would produce 153 clicks. The extra exposure adds 63 expected clicks. The lower rate removes 51, leaving a gain of twelve.
3. **Together.** The old rates applied separately give 369 expected clicks. Compared with the original 330, exposure and the new mix add 39. The gap between 369 and the actual 309 removes 60. The net result is 21 fewer clicks.

In the worksheet, add the two expected click counts for the combined row. Multiplying 6,000 by the old overall 8.25% would give 495. That calculation assumes the original mix of searches still applies, which is precisely what changed.

## Recreate a meaningful comparison

Use equivalent dates and the same search type. Compare important pages, representative queries, devices and countries where useful. Review clicks, impressions and average position together. When the query mix changes, an overall average can move for reasons unrelated to the performance of a particular page. Search Console also withholds some query-level rows, so a grouped table may not reproduce the site total exactly.

If one high-value page lost impressions, check coverage, demand and which URLs appear for the query. If impressions and position look similar for a close group but click-through rate fell, search results may have changed or the title may no longer communicate the offer clearly. Inspect the results in the relevant market and record what you can observe. One manual search is a snapshot.

### Should you blame an AI Overview or rewrite the title?

Start with the business name searches that lost clicks. Compare two complete periods of equal length with the same weekday mix. Filter by country, device and query, then open the Pages view. Did a different URL start appearing? Did the usual page lose visibility? Check the title and result shown to a searcher in that market.

A current AI answer is useful context. It cannot establish what every searcher saw last month. Keep a dated example and record the other results competing for attention. For general queries, look for groups where visibility improved but the page answers only part of the question. Test a clearer answer or a more specific title on one page. Review [qualified enquiries](/how-to-plan-a-business-website-that-generates-qualified-leads/) alongside clicks before deciding whether to repeat the change.

## Choose an action with a measurable result

For a service page promising same-week availability that no longer exists, correct the message regardless of immediate click effects. For a growing article earning many impressions from a broader audience, see whether it serves a clearly defined question and offers a useful way to continue. Test one change against the pages and queries it is supposed to help.

Track qualified outcomes as well as visits. A page can attract fewer people and still send more useful enquiries. That conclusion requires accepted enquiry records and comparable definitions. Match the change to a reader's unmet need and give it a fair review period.

<div class="ia-next">
<a class="ia-next__service" href="/seo-ready-websites/">Explore the related service or site guidance →</a>
<a class="ia-next__cta" href="/proposal/">Investigate your search performance</a>
<p class="ia-next__read">Background reading: <a href="https://support.google.com/webmasters/answer/7576553" rel="noopener">Google Search Console Help on the Performance report</a></p>
</div>
