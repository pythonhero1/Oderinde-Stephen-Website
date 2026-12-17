---
title: 'How to Add WooCommerce to an Existing WordPress Site Without Breaking It'
slug: 'add-woocommerce-to-existing-wordpress-site'
description: 'Add a shop to the WordPress website you already have. A step-by-step checklist: back up, use staging, check your theme and plugins, test a real order, then go live.'
category: 'E-commerce'
readingTime: 9
image: add-woocommerce-to-existing-wordpress-site-editorial.webp
imageAlt: 'Paper-craft illustration of a laptop showing a staging checklist for adding a shop to an existing WordPress website, with a new Shop page beside Home, Services, Blog and Contact, next to a shopping bag and a security shield'
socialImage: /images/add-woocommerce-existing-site-social.jpg
socialImageAlt: 'Paper-craft illustration of a laptop showing a staging checklist for adding a shop to an existing WordPress website'
published: '2026-12-17'
updated: '2026-12-17'
draft: false
seoTitle: 'How to Add WooCommerce to an Existing WordPress Site'
summary: 'Back up first, add WooCommerce on a staging copy, check your theme, plugins and caching, place and refund a real test order, then move the shop live without overwriting new content.'
related:
  - how-much-does-a-woocommerce-store-cost
  - wordpress-backup-restore-rehearsal
  - ecommerce-product-page-specification-checklist
---

**Short answer:** install the WooCommerce plugin from **Plugins → Add New**, run its set-up steps, add your products and a payment method, and test an order. The install takes minutes. The care is in doing it on a **staging copy** first, so your existing pages, theme, forms and search rankings keep working while the shop is built.

This guide is the order I follow when adding a shop to a WordPress site that is already live and already bringing in enquiries.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Add a shop to WordPress checklist</p>
  <p class="tm-download__meta">CSV · 4 columns · 24 checks</p>
  <p class="tm-download__note">Tick each check on staging, then again on the live site after launch.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/add-woocommerce-checklist.csv" download="add-woocommerce-checklist.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the add a shop checklist</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Can you add WooCommerce to an existing WordPress site?

Yes. WooCommerce is a plugin, so it installs into the WordPress site you already have. Your pages, posts, menus and design stay where they are. WooCommerce adds products, a shop page, a cart, a checkout and a customer account area alongside them.

It works on self-hosted WordPress and on WordPress.com plans that allow plugins. It is free to install. For what a store costs to run, see [how much a WooCommerce store costs](/how-much-does-a-woocommerce-store-cost/).

## 1. Back up the whole site

Before anything else, take a full backup: the database and the files, including uploads, theme and plugins. Then check you can actually restore it. A backup you have never restored is a hope, not a plan. The [backup restore rehearsal](/wordpress-backup-restore-rehearsal/) walks through a safe test.

## 2. Build the shop on a staging copy

A staging site is a private copy of your website. Many hosts create one in a click. Build and test the shop there, so visitors and search engines never see a half-finished store.

While you work on staging, note anything that changes on the live site: new blog posts, comments, form entries or orders from another system. You will need them later (see step 9).

## 3. Check WordPress, PHP and your theme

- **Versions.** Update WordPress, your theme and plugins on staging first, and check WooCommerce's current requirements for WordPress and PHP versions.
- **Theme support.** Some themes include shop templates and styling, others leave products looking unstyled. Open a product page, the shop page, the cart and the checkout and judge them on desktop and mobile.
- **Page builders.** If the site uses a page builder, check whether it has WooCommerce widgets or templates, and whether they need a paid version.

## 4. Check your existing plugins

Every plugin on the site now has to work with a store. Pay most attention to:

- **Caching and speed plugins.** Cart, checkout and account pages must not be cached for everyone, or customers can see the wrong basket. Most caching tools detect WooCommerce and exclude these pages, but check.
- **Security and firewall plugins.** Make sure they do not block the payment provider's callbacks.
- **Form, SEO and membership plugins.** Look for duplicate features or conflicts.
- **Order storage.** New WooCommerce installs store orders in their own database tables (High-Performance Order Storage). WooCommerce flags active plugins that have not declared they are compatible with it. Read that notice before you go further.

Remove plugins you no longer use. A shop is a good moment to tidy up.

## 5. Install WooCommerce and run the set-up

Go to **Plugins → Add New**, search for **WooCommerce**, then install and activate it. The set-up steps ask for your store address, currency and what you sell, and create the Shop, Cart, Checkout and My account pages.

Two things to check straight away:

- **Address clashes.** If your site already has a page at `/shop/`, decide which one keeps that address before the new shop page takes it.
- **Permalinks.** Choose your product and category URL structure now. Changing it after launch means redirects.

## 6. Set up payments, shipping and tax

- **Payments.** Connect a payment provider such as WooPayments, Stripe or PayPal, and keep it in **test mode** on staging.
- **Shipping.** Set zones, methods and rates that match what you actually charge.
- **Tax.** Set prices to include or exclude tax and add the rates that apply to you. Ask your accountant if you are unsure.
- **Emails.** Customise the order emails and make sure they arrive. Many sites send them through an email delivery service so they do not land in spam.

## 7. Add products and connect the shop to the site

Add a few real products first, including at least one with variations if you sell sizes or colours. Then make the shop part of the website, not a separate corner of it:

- Add the shop to the main menu, and a cart link to the header
- Link from relevant service pages and blog posts to the products they mention
- Add terms, returns, delivery and privacy information, and link them from the checkout

The [product page specification checklist](/ecommerce-product-page-specification-checklist/) helps make each product page answer the questions buyers ask.

## 8. Test a real order, then refund it

In test mode, go through the whole journey as a customer on a phone and a desktop: find a product, add it to the cart, apply a coupon, check out, receive the email, log in to the account. Then refund the order and check the stock and emails update.

Before launch, switch payments to live and repeat with one small real order using your own card, then refund it. This is the only way to know the money arrives.

## 9. Go live without losing new content

This is where most problems happen. Pushing a staging copy over the live site replaces the live database. Anything added to the live site since you made the copy, such as posts, comments, form entries or users, can be lost.

Choose one:

- **Freeze changes** on the live site for the short launch window, then push staging live.
- **Repeat the set-up** on the live site, using your staging notes, if the live site changes too often to freeze.
- **Merge carefully** with a migration tool that can move only selected tables. This needs experience.

Take a fresh backup of the live site immediately before you launch.

## 10. Check the live site after launch

- Place and refund one real order
- Check the existing pages, forms and menus still work
- Check speed on the homepage and a product page
- Check the cart and checkout are not cached
- Submit the updated sitemap in Google Search Console
- Watch new orders and error logs closely for the first few days

## When to ask a developer

Adding WooCommerce yourself is realistic for a small catalogue on a simple, well-kept site. It is worth bringing in help when the site is earning money already and cannot go down, when the theme or page builder fights the shop design, when you need custom product options or checkout fields, or when the site is slow before you even start.

I add shops to existing WordPress sites as part of my [WooCommerce development](/platforms/wordpress/woocommerce/) service, with a fixed price in writing before work starts. If your site needs repairs or updates first, [WordPress maintenance](/platforms/wordpress/maintenance/) covers that, and [WordPress speed optimisation](/platforms/wordpress/speed-optimisation/) helps a slow site before the shop adds to the load.
