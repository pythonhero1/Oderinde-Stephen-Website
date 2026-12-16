---
title: 'WordPress and Google Drive: Share Files and Create Download Links That Expire'
slug: 'wordpress-google-drive'
description: 'Choose between a public Google Drive link, restricted sharing and expiring WordPress downloads. Check what buyers can open after their access ends.'
category: 'WordPress'
readingTime: 5
image: wordpress-google-drive-photo-editorial.webp
imageAlt: 'A laptop showing the expiration settings for a shared folder link.'
socialImage: /images/drive-access-checks-social.jpg
socialImageAlt: 'A laptop showing the expiration settings for a shared folder link.'
published: '2026-12-12'
draft: false
seoTitle: 'WordPress and Google Drive | Links, Access and Expiry'
summary: 'Decide who should be able to open a file, whether they can forward the link and when access should stop.'
updated: '2026-12-16'
related:
  - wordpress-backup-restore-rehearsal
  - who-should-own-your-website-accounts
  - wordpress-tips-and-tricks
---

Many businesses keep their files in Google Drive and want to offer them on a WordPress website: price lists, brochures, course materials or digital products.

Linking straight to Google Drive is quick, but it is not always the right choice. This guide explains how to share Google Drive files on WordPress, why Drive links sometimes stop working, and how to create download links that expire when you need more control.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">File access test sheet</p>
  <p class="tm-download__meta">CSV · 4 columns · 5 example rows</p>
  <p class="tm-download__note">Replace the fictional examples with your own data. Check any totals after editing.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/drive-access-checks.csv" download="drive-access-checks.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the file access test sheet</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Option 1: link or embed a Google Drive file

The simplest approach is to share the file from Google Drive and add the link to a WordPress page or button.

1. In Google Drive, open the file's **Share** settings.
2. Under general access, choose **Anyone with the link** and set the role to **Viewer**.
3. Copy the link and add it to a button or text link in WordPress.

To show a file inside the page, open it in Drive, choose the option to open in a new window, then use **More actions → Embed item** and paste the embed code into a Custom HTML block. Several WordPress plugins also connect a Drive account and let you browse and insert files from the dashboard.

This works well for public files that anyone may see, such as a brochure or a public price list.

### Choose the simplest connection that meets the sharing rule

For a public brochure, open the file’s sharing settings, choose the intended viewing audience and copy its link. In WordPress, select descriptive text such as “Download the wholesale catalogue (PDF)” and add the link. Preview it signed out. If the business restricts public sharing, ask the owner for an approved publishing location.

For a client draft, keep access restricted to named recipients. A private WordPress page cannot undo a public sharing setting on the file. Check [Google’s sharing guidance](https://support.google.com/drive/answer/2494822?hl=en) and try the link with an uninvited test account.

A plugin becomes useful when editors need to browse a folder or clients need separate upload areas. Connect only the approved account, review the permissions requested and try two fictional clients with different folders. Keep [site backups](/wordpress-backup-restore-rehearsal/) separate from files published to customers.

### Test the link after the deadline

For a sample paid guide with two downloads allowed over seven days, check the first and second downloads and a third attempt before expiry. Use a separate test purchase with an unused allowance to check expiry itself. Otherwise you cannot tell which rule stopped the download.

Check whether a copied source address still opens outside the buyer account. If it does, the store may be limiting its own link while the source remains public. Expiry also cannot recall a copy already saved by a buyer.

## Do Google Drive links expire?

A normal Google Drive sharing link does not expire on its own. When a link "stops working", it is usually for one of these reasons:

- **The file was deleted or moved to the bin.**
- **Sharing settings changed,** for example from "Anyone with the link" back to "Restricted".
- **The owner's account was removed,** which often happens when someone leaves a company.
- **Too many downloads.** Very popular files can show a temporary "download quota exceeded" message.

On eligible Google Workspace accounts, you can also set an **access expiration date** for people you share a file with directly. That is useful for named collaborators, but it is not designed for website visitors.

Because of these issues, Google Drive is best for convenience, not for files you sell or want to protect.

## Option 2: create download links that expire in WordPress

When you sell files or want to limit access, handle downloads inside WordPress instead of linking to Drive.

### WooCommerce downloadable products

WooCommerce supports downloadable products out of the box. For each product you can set:

- a **download limit,** the number of times a customer can download the file, and
- a **download expiry,** the number of days the link stays valid after purchase.

Depending on the order and account settings, buyers can receive links by email or in their account. The [WooCommerce delivery method](https://woocommerce.com/document/digital-downloadable-product-handling/) matters. Redirect only exposes the file URL. Ask your host to verify direct access protection even when using a protected delivery method.

### Easy Digital Downloads

Easy Digital Downloads is built for selling digital files. Its settings include a **download link expiration time,** so each link stops working after the number of hours you choose, plus file download limits per purchase.

### Membership and course plugins

If files belong to a course or a members' area, a membership or learning plugin can restrict them to logged-in members. See my [membership platforms](/membership-platforms/) and [learning platforms](/learning-platforms/) services.

## Can a download link expire by IP address?

Some plugins and custom solutions can tie a download link to the visitor's IP address. It sounds secure, but it often causes support problems: mobile networks and office VPNs change IP addresses, so genuine customers get blocked.

In most cases, a time limit plus a download limit gives enough protection with far fewer complaints. If you truly need IP or device rules, it is a job for a [custom WordPress plugin](/platforms/wordpress/custom-plugin-development/).

## Which option should you choose?

| Need                          | Best option                                                |
| ----------------------------- | ---------------------------------------------------------- |
| Public brochure or price list | Google Drive link or a file in the WordPress media library |
| Files for named collaborators | Google Drive with access expiration (Workspace)            |
| Files you sell                | WooCommerce or Easy Digital Downloads with expiring links  |
| Files for members or students | Membership or course plugin                                |

Whatever you choose, keep important files in an account owned by the business, not by one employee. Read [who should own your website accounts](/who-should-own-your-website-accounts/).

## Need help setting it up?

I set up WordPress stores, digital downloads and members' areas that protect files properly. See my [WooCommerce development](/platforms/wordpress/woocommerce/) and [WordPress development](/platforms/wordpress/) services, read more [WordPress tips and tricks](/wordpress-tips-and-tricks/), or [request a proposal](/proposal/).
