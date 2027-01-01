---
title: 'How to Back Up a WordPress Site (3 Reliable Ways)'
slug: 'how-to-back-up-a-wordpress-site'
description: 'How to back up a WordPress site: with a plugin, through your host, or by hand. What a full backup includes, where to store it, how often, and how to test a restore.'
category: 'Website Maintenance'
readingTime: 7
image: how-to-back-up-a-wordpress-site-editorial.webp
imageAlt: 'Paper-craft illustration of a laptop showing a WordPress backup schedule with restore points and a passed restore test, beside a paper cloud, a clock and a padlock.'
socialImage: /images/blog/how-to-back-up-a-wordpress-site.jpg
socialImageAlt: 'Paper-craft illustration of a laptop showing a WordPress backup schedule with restore points and a passed restore test, beside a paper cloud, a clock and a padlock.'
published: '2027-01-02'
updated: '2027-01-02'
draft: false
seoTitle: 'How to Back Up a WordPress Site: 3 Reliable Ways'
summary: "To back up a WordPress site, use a backup plugin, your host's backup tool, or do it by hand. A full backup includes the files and the database, stored off the server, on a schedule — and tested with a real restore. Here is how to do each."
related:
  - wordpress-backup-restore-rehearsal
  - how-to-secure-a-wordpress-site
  - wordpress-tips-and-tricks
---

**Short answer:** to back up a WordPress site, use a backup plugin (the easiest way), your host's backup tool, or do it by hand over SFTP and the database. A real backup includes **both** the files and the database, is stored **off the server**, runs on a **schedule**, and has been **tested with a restore**. A backup you have never restored is only a hope.

I keep backups running on every [WordPress site](/platforms/wordpress/) I maintain. Here are the three reliable methods and when to use each.

## What a WordPress backup must include

A complete backup has two parts. Miss one and you cannot fully restore:

- **The files:** your theme, plugins, uploads (images and documents) and WordPress core.
- **The database:** your posts, pages, settings, users and comments — everything you typed lives here.

Many "backups" that fail were files only, or database only. You need both.

## Method 1: Back up with a plugin (easiest)

A backup plugin is the simplest route for most owners. Popular, reliable ones include UpdraftPlus, Solid Backups and Jetpack VaultPress.

1. **Install one backup plugin.**
2. **Connect off-site storage** — Google Drive, Dropbox, Amazon S3 or the plugin's own cloud. This is the key step: don't store backups only on the same server as the site.
3. **Set a schedule** — daily for active sites, weekly for rarely changed ones.
4. **Keep several copies** (for example the last 7–14), so you can go back past a problem you didn't notice straight away.
5. **Run one now** and check it completes.

## Method 2: Use your host's backup tool

Many good hosts back up your site automatically and let you restore with one click from the hosting dashboard.

- **Check how far back** their backups go, and how often they run.
- **Check you can download** a copy, not only restore in place.
- **Don't rely on it alone** if it lives on the same infrastructure as your site. A second, independent backup is wise.

Host backups are a great safety net, best paired with your own off-site copy.

## Method 3: Back up manually (full control)

If you are comfortable with the technical side:

1. **Download the files** over SFTP from `wp-content` and the rest of the WordPress folder.
2. **Export the database** from phpMyAdmin (or your host's database tool) as a `.sql` file.
3. **Store both together**, dated, somewhere off the server.

This gives full control but is easy to forget, so it suits one-off snapshots (for example before a big change) rather than your only routine.

## Where and how long to keep backups

- **Off the server.** If the server fails or is hacked, backups stored on it can be lost too.
- **More than one copy.** A common rule is three copies, on two types of storage, with one off-site.
- **Several points in time.** Keep enough history to go back past a problem you spot late.

## Always test a restore

This is the step almost everyone skips, and the one that matters most. A backup is only proven when you have restored it.

- **Restore to a staging site** and check the pages, images and forms work.
- **Do this occasionally**, not just when disaster strikes.

[Why you should rehearse a backup restore](/wordpress-backup-restore-rehearsal/) walks through a proper restore test.

## When to back up

- **On a schedule:** daily for active sites, weekly for static ones.
- **Before every change:** updates, a new plugin, theme changes or edits to code.
- **Before a migration** to a new host or domain.

## How to back up a WordPress site: FAQs

### What is the easiest way to back up WordPress?

A backup plugin such as UpdraftPlus. Install it, connect off-site storage like Google Drive or Dropbox, set a daily or weekly schedule, and keep several copies. It runs automatically after that.

### Does WordPress back up automatically?

WordPress itself does not. Some hosts back up automatically, and a backup plugin can schedule it. Check what your host actually does and how far back its copies go — don't assume you are covered.

### Where should I store WordPress backups?

Off the server the site runs on — cloud storage like Google Drive, Dropbox or Amazon S3. Keep more than one copy and several points in time, so a server failure or a late-noticed problem doesn't wipe out your only backup.

### How often should I back up my WordPress site?

Daily for sites that change often, weekly for static ones, and always before updates or big changes. Keep enough history (say the last 7–14 backups) to roll back past a problem you didn't catch immediately.

### Do I need to test my backups?

Yes. A backup you have never restored is unproven. Restore to a staging site occasionally and check pages, images and forms work, so you know the backup will actually save you when it counts.

## Never lose your site

If you would rather not manage this, my [website maintenance](/website-maintenance/) plans include scheduled off-site backups, tested restores, updates and security, from £60 a month. Send me your site and I will set it up.
