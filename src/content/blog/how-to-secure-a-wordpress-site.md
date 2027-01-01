---
title: 'How to Secure a WordPress Site: A Step-by-Step Guide'
slug: 'how-to-secure-a-wordpress-site'
description: 'How to secure a WordPress site: strong logins and two-factor sign-in, updates, a security plugin and firewall, backups and hardening — in order, from the fixes that matter most.'
category: 'WordPress'
readingTime: 8
image: how-to-secure-a-wordpress-site-editorial.webp
imageAlt: 'Paper-craft illustration of a laptop showing a WordPress security dashboard with two-factor sign-in, a firewall and a protected shield, beside a gold padlock, a key and a potted plant.'
socialImage: /images/blog/how-to-secure-a-wordpress-site.jpg
socialImageAlt: 'Paper-craft illustration of a laptop showing a WordPress security dashboard with two-factor sign-in, a firewall and a protected shield, beside a gold padlock, a key and a potted plant.'
published: '2027-01-02'
updated: '2027-01-02'
draft: false
seoTitle: 'How to Secure a WordPress Site: Step-by-Step Guide'
summary: 'To secure a WordPress site, use strong logins with two-factor sign-in, keep WordPress, themes and plugins updated, install a security plugin with a firewall, take regular off-site backups, and remove anything you do not use. Here is each step, most important first.'
related:
  - wordpress-backup-restore-rehearsal
  - who-should-own-your-website-accounts
  - wordpress-tips-and-tricks
---

**Short answer:** to secure a WordPress site, use strong passwords with two-factor sign-in, keep WordPress core, themes and plugins updated, install one security plugin with a firewall, take regular off-site backups, and remove plugins, themes and user accounts you do not use. Most WordPress sites are broken into through weak logins and out-of-date plugins — fix those two first and you have closed the common doors.

I build and maintain [WordPress sites](/platforms/wordpress/), and this is the routine I apply to every one, in order of impact.

## 1. Strong logins and two-factor sign-in

Most break-ins are not clever hacks — they are guessed or reused passwords. So start here:

- **Use a long, unique password** for every admin account, stored in a password manager.
- **Turn on two-factor authentication (2FA)** so a password alone is not enough. A security plugin or a free authenticator app adds this.
- **Avoid the username "admin".** Create a new administrator with a different name and delete the old one.
- **Limit login attempts** so bots can't guess endlessly.

## 2. Keep everything updated

Out-of-date software is the other main way sites are compromised. Updates often fix security holes.

- **Update WordPress core, themes and plugins** promptly.
- **Turn on automatic updates** for trusted plugins, or check weekly.
- **Test major updates on a staging copy first** so an update can't break the live site.

Fewer plugins means fewer things to update and fewer risks — keep only what you use.

## 3. Install a security plugin with a firewall

A reputable security plugin (such as Wordfence, Sucuri or Solid Security) adds:

- A **firewall** that blocks malicious traffic before it reaches your site.
- **Malware scanning** to catch problems early.
- **Login protection** and 2FA.
- **Alerts** when something changes.

Install **one**, not several. They overlap and conflict.

## 4. Take regular, off-site backups

A backup is what turns a disaster into an inconvenience. If a site is ever hacked, a clean recent backup gets you back fast.

- **Back up files and database** on a schedule — daily for active sites.
- **Store copies off the server** (cloud storage), not only on the same host.
- **Test a restore.** A backup you have never restored is a guess. [Why you should rehearse a backup restore](/wordpress-backup-restore-rehearsal/) explains how.

## 5. Use HTTPS everywhere

Every site should load over **https** with a valid SSL certificate. Most hosts provide one free. It encrypts data between visitors and your site and is expected by browsers and search engines alike.

## 6. Lock down access and permissions

- **Give each person the lowest role they need** — not everyone should be an administrator.
- **Remove old user accounts** when someone leaves.
- **Keep your domain, hosting and email in your own name**, so you are never locked out. [Who should own your website accounts](/who-should-own-your-website-accounts/) covers this.
- **Secure the hosting account** itself with a strong password and 2FA.

## 7. Harden the site

A few extra steps close less common doors:

- **Disable file editing** in the dashboard (so a stolen login can't edit code).
- **Protect the `wp-admin` and login page** with the security plugin's tools.
- **Choose quality hosting** — good hosts add server-level protection and isolation.
- **Remove unused themes and plugins** completely, don't just deactivate them.

## What to do if your WordPress site is hacked

1. **Take the site offline** or into maintenance mode.
2. **Change all passwords** — WordPress, hosting, database and email.
3. **Restore a clean backup** from before the problem.
4. **Update everything** and run a full malware scan.
5. **Find how it got in** (usually an outdated plugin or weak login) and close that gap.

If you are not confident, get help quickly — the longer a compromised site stays up, the more damage it does to visitors and your search rankings.

## How to secure a WordPress site: FAQs

### Is WordPress secure?

WordPress core is secure and well-maintained. Most problems come from weak passwords, out-of-date plugins and poor hosting — all within your control. Strong logins, updates and a security plugin remove the common risks.

### What is the most important WordPress security step?

Strong, unique logins with two-factor authentication, closely followed by keeping WordPress, themes and plugins updated. Together these close the two most common ways sites are broken into.

### Do I need a security plugin for WordPress?

It is strongly recommended. One reputable security plugin adds a firewall, malware scanning, login protection and alerts in one place. Install only one to avoid conflicts.

### How often should I back up my WordPress site?

Daily for active sites, and always store copies off the server. Test a restore occasionally — a backup you have never restored is not a guarantee. A maintenance plan can handle this for you.

### Can I secure WordPress myself?

Yes — the steps here are doable without a developer. A specialist or a maintenance plan helps if you would rather not manage updates, backups and scans, or if a site has already been compromised.

## Let someone watch your site

If you would rather not manage security yourself, my [website maintenance](/website-maintenance/) plans cover updates, backups, security scans and fixes each month, from £60. Send me your site and I will tell you what it needs.
