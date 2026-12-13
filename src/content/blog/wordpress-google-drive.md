---
title: 'WordPress and Google Drive: Share Files and Create Download Links That Expire'
slug: 'wordpress-google-drive'
description: 'How to share Google Drive files on a WordPress website, why Google Drive links stop working, and how to create WordPress download links that expire after a time or a number of downloads.'
category: 'WordPress'
readingTime: 8
image: wordpress-google-drive-editorial.webp
imageAlt: 'Paper-craft illustration of a laptop showing shared client folders and a share-link window set to expire in seven days, beside a paper cloud, a padlock and a clock'
updated: '2026-12-12'
draft: false
---

Many businesses keep their files in Google Drive and want to offer them on a WordPress website: price lists, brochures, course materials or digital products.

Linking straight to Google Drive is quick, but it is not always the right choice. This guide explains how to share Google Drive files on WordPress, why Drive links sometimes stop working, and how to create download links that expire when you need more control.

## Option 1: link or embed a Google Drive file

The simplest approach is to share the file from Google Drive and add the link to a WordPress page or button.

1. In Google Drive, open the file's **Share** settings.
2. Under general access, choose **Anyone with the link** and set the role to **Viewer**.
3. Copy the link and add it to a button or text link in WordPress.

To show a file inside the page, open it in Drive, choose the option to open in a new window, then use **More actions → Embed item** and paste the embed code into a Custom HTML block. Several WordPress plugins also connect a Drive account and let you browse and insert files from the dashboard.

This works well for public files that anyone may see, such as a brochure or a public price list.

## Do Google Drive links expire?

A normal Google Drive sharing link does not expire on its own. When a link "stops working", it is usually for one of these reasons:

- **The file was deleted or moved to the bin.**
- **Sharing settings changed,** for example from "Anyone with the link" back to "Restricted".
- **The owner's account was removed,** which often happens when someone leaves a company.
- **Too many downloads.** Very popular files can show a temporary "download quota exceeded" message.

If you use Google Workspace, you can also set an **access expiration date** for people you share a file with directly. That is useful for named collaborators, but it is not designed for website visitors.

Because of these issues, Google Drive is best for convenience, not for files you sell or want to protect.

## Option 2: create download links that expire in WordPress

When you sell files or want to limit access, handle downloads inside WordPress instead of linking to Drive.

### WooCommerce downloadable products

WooCommerce supports downloadable products out of the box. For each product you can set:

- a **download limit,** the number of times a customer can download the file, and
- a **download expiry,** the number of days the link stays valid after purchase.

Customers get their links in the order email and their account, and the real file location stays hidden.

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
