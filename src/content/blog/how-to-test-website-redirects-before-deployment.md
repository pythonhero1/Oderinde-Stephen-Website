---
title: How to Test Website Redirects Before Deployment
slug: how-to-test-website-redirects-before-deployment
description: 'Test 301 and 308 redirects on staging with curl. Check the first response, final URL, chains, loops and wrong pages using a downloadable redirect test sheet.'
category: 'Design and Development'
readingTime: 4
image: how-to-test-website-redirects-before-deployment-editorial.webp
imageAlt: 'Test website redirects: an old URL showing a 404 sent by a 301 redirect to a new URL, with chain, loop and final URL checks and a curl terminal.'
draft: false
seoTitle: 'How to Test Website Redirects Before Launch With curl'
summary: 'Follow an old product link through its first response and final page. Catch a wrong destination even when the status is 200.'
published: '2026-12-06'
updated: '2026-12-15'
socialImage: /images/blog/how-to-test-website-redirects-before-deployment.jpg
socialImageAlt: 'Test website redirects: an old URL showing a 404 sent by a 301 redirect to a new URL, with chain, loop and final URL checks and a curl terminal.'
related:
  - woocommerce-to-shopify-redirect-map
  - first-72-hours-after-website-launch
  - what-should-an-enterprise-website-launch-rehearsal-cover
---

Automate a small set of representative redirect checks so a theme or routing change cannot silently break important old links. Record each old path, intended final address and expected response. Run the checks against an environment that actually serves the new routing rules.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Redirect test sheet</p>
  <p class="tm-download__meta">CSV · 11 columns · 6 example rows with expected and observed results</p>
  <p class="tm-download__note">The paths and results are examples. Replace them with your own expected routes. This is a test log, not a redirect configuration, so never import it as routing rules.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/redirect-test-cases.csv" download="redirect-test-cases.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the redirect test sheet</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Choose useful fixtures

Include an old product, a punctuation variation where relevant, a locale path and a retired page intended to return a missing response. Follow candidates that should redirect and assert the final URL and status. Use a stable page marker when final content matters to the customer.

### Set up a preview that actually runs the redirects

Choose one known move and one deliberately missing path. If both show the homepage with a 200 status, stop and check the environment. A server that only displays static files may ignore the rules used in production. Confirm whether your host, application or CDN owns each redirect. [Cloudflare Pages documents its redirect rules here](https://developers.cloudflare.com/pages/configuration/redirects/). Rules in a Pages `_redirects` file do not apply to requests handled by Pages Functions, so test those routes separately.

Use the approved preview host for the old paths. Decide which destinations should remain in preview and which legitimately point to an external service. Keep unpublished URLs and private query strings out of public checkers.

### Check the first response and the final address with curl

Replace the reserved example address with your own preview URL. This first GET request prints the response headers and discards the body.

```sh
curl -sS -D - -o /dev/null 'https://preview.example.com/old-lamp/'
```

Look for the status and the Location header. A relative Location such as `/lighting/desk-lamp/` resolves against the current URL. A permanent move normally uses 301 or 308. A temporary destination may deliberately use 302 or 307. Compare the response with [Google’s redirect guidance](https://developers.google.com/search/docs/crawling-indexing/301-redirects) and the reason for the move.

The second request follows the redirects and prints every response header followed by the final status, hop count and address.

```sh
curl -sS -L --max-redirs 8 -D - -o /dev/null \
  -w '\n%{http_code} %{num_redirects} %{url_effective}\n' \
  'https://preview.example.com/old-lamp/'
```

A result of `200 1 https://preview.example.com/lighting/desk-lamp/` matches a single hop to that page. The limit of eight stops a redirect loop sooner than curl’s default of 50. Reaching it calls for inspection of the sequence. A long chain can hit the limit without being a loop. The [curl manual](https://curl.se/docs/manpage.html) explains the options.

## Look for failures the first response can hide

A permanent redirect can lead to another redirect, the wrong locale or a generic page. Report the chain and the final result. Keep intentional exceptions with their rationale. After deployment, rerun priority cases on the approved public hostname to catch differences in edge settings.

### Read the results like a customer

| Old path      | Observed result                             | Decision                                       |
| ------------- | ------------------------------------------- | ---------------------------------------------- |
| `/old-lamp/`  | 301 then 200 on the right lamp              | Pass if the product reference matches          |
| `/sale-old/`  | 302 to a permanent replacement              | Review the temporary status                    |
| `/de/lampe/`  | 301 then 200 on the English page            | Fail the language check                        |
| `/catalogue/` | 301 to an intermediate path, then 301 again | Point directly to the final URL where possible |
| `/withdrawn/` | 410 with no replacement                     | Pass if retirement was agreed                  |

For a large list, import the old URLs into a crawler in list mode. Export the first response, hops, final address and final status. Join those results to your expected paths using the original URL. Keep rows with missing results visible. Investigate timeouts separately from genuine missing pages.

In a private browser window open Network, preserve the log and visit an old address. Inspect the document requests, then check the final page heading, language and action. Test case, trailing slash and query parameters where they matter. After launch repeat the HTTP, HTTPS, www and bare-domain variants on the real host. Preview may never exercise those rules.

If you are still choosing the destinations, start with a [migration redirect map](/woocommerce-to-shopify-redirect-map/). Use the test sheet for verification only.

## Do automated results replace launch review?

Use checks to establish routing behaviour. Have a person follow a valuable old link and complete the intended task. PDFs, campaign links and product variants can deserve their own review.

## Need help applying this to your website?

See my [website migration service](/website-migration/) or [request a proposal](/proposal/).
