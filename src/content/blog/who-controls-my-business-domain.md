---
title: Who Controls My Business Domain and Where Can I Check?
slug: who-controls-my-business-domain
description: Find your domain registrar, read a public lookup and check who controls DNS, renewals and email before changing web designers or moving your website.
category: 'Website Planning'
readingTime: 5
image: who-controls-my-business-domain-editorial.webp
imageAlt: 'A laptop and globe under a glass dome, linked by glowing lines to a contact card, site map, server and email icons, beside a clipboard of checks and a hand passing over a set of keys'
draft: false
seoTitle: 'Who Controls My Domain? Check Registrar and DNS Access'
summary: A renewal invoice, a public registration record and a working website each tell you something different. Find out who can act before you change providers.
published: '2026-12-06'
updated: '2026-12-15'
socialImage: /images/domain-control-check-social.jpg
socialImageAlt: 'A laptop under a glass dome connected to contact, site map, server and email icons, with a checklist clipboard and a hand handing over keys'
related:
  - who-should-own-your-website-accounts
  - what-moves-wix-to-wordpress
  - what-should-an-enterprise-website-launch-rehearsal-cover
---

To find out who controls your business domain, check the registrar account that manages renewal and the DNS account that directs website and email traffic. A public lookup can identify providers. You still need an authorised person to confirm access inside each account.

A renewal notice sent to a former employee can be the first warning. The homepage still works, your designer can change it and the accounts team has a receipt. None of those facts tells you who could renew the domain tomorrow.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Domain control checklist</p>
  <p class="tm-download__meta">CSV · 9 columns · 10 example checks from registrar to cutover</p>
  <p class="tm-download__note">The questions and evidence are examples. Replace them with your own providers, roles and dates. Record who can act and where the proof is kept, never the login details themselves.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/domain-control-check.csv" download="domain-control-check.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the domain control checklist</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Trace four responsibilities

Registration, DNS, web hosting and email can sit with four different companies. Work through them in order and record the provider, the responsible role and the next action for each.

### 1. Find the registrar with ICANN Lookup

Open [ICANN Lookup](https://lookup.icann.org/en) and enter the bare domain name, such as example.com. Leave out the protocol, page path and www. For a supported domain, look for the registrar, nameservers, registration status and relevant dates. If a country extension is missing, consult its registry’s official lookup.

Public registration results may hide the registrant’s name and email. A redacted entry does not tell you whether your business or supplier is listed. Read the contact details in the authorised account or ask the provider what evidence it requires.

### 2. Match the result to a renewal invoice

Search company records for the domain name alongside “registration”, “renewal” and “transfer”. A registrar may sell through a reseller. In that case, the public registrar and the company you pay can have different names. [Google’s registrar identification guide](https://knowledge.workspace.google.com/admin/domains/identify-your-domain-registrar) explains where to look, including the reseller entry in the raw registry response.

Use the provider’s known website to open the business account. Confirm that the exact domain appears there. Check the registrant, upcoming billing date, renewal setting and the people authorised to recover access. A registry expiry date and the date your provider charges you may differ.

### 3. Find who manages DNS

Nameservers are a clue to where the active DNS zone lives. The registrar shown in a lookup is not necessarily where the records are managed, and nameservers rarely identify the individual who can edit them. Ask the administrator to open the active zone and confirm their role. Check which records serve the website and which direct mail. Do not change a record simply to demonstrate access.

### 4. Identify the web host and email administrator

A clinic might pay a reseller for its domain, use Cloudflare for DNS, have its site hosted by Agency A and use a separate business email provider. Agency B can rebuild the site without taking over the clinic’s mail or becoming its registrar.

| Evidence                | What it establishes                     | Remaining question              |
| ----------------------- | --------------------------------------- | ------------------------------- |
| Public registrar result | Which company sponsors the registration | Which account manages it?       |
| Paid invoice            | Who paid a supplier                     | Can the payer renew?            |
| Active DNS dashboard    | Where records are managed               | Who can approve a change?       |
| CMS administrator login | Who can edit the site                   | Who controls hosting and email? |

## Run a handover without disrupting the website

Ask the outgoing supplier for a short written schedule. It should name the current provider, the person authorising the change, what will remain untouched and who will check the result. Save the existing configuration privately and agree how to recover if the change fails.

Some agencies manage many client registrations in one account. Ask for the provider’s process for giving your business control of its own domain rather than access to the supplier’s whole client account.

Before moving anything, confirm there is an authorised recovery route that will still work if mail on the domain becomes unavailable. Keep authentication and recovery material in the organisation’s approved password manager, and note where to find it rather than the secrets themselves. Include this in your [wider website account register](/who-should-own-your-website-accounts/).

## A change of designer is a useful test

Ask the new designer to finish this sentence. “To publish the new site I need permission to change ___, and ___ will stay where it is.” If the request is for everything, ask what each access level is needed for. A hosting change and a transfer of registration are separate decisions. Moving the registration, changing nameservers and switching mail on the same afternoon adds risk to an otherwise straightforward redesign.

## What if the previous supplier is unavailable?

Gather the last invoice, engagement agreement and business records. Contact the registrar or reseller through its official support route and request the authorised recovery process. Mention an imminent expiry immediately. For a country code domain, check the registry’s own procedures. If the registered holder is disputed, ask what formal resolution process applies. Payment evidence alone may not settle that question. [ICANN’s registrant resources](https://www.icann.org/registrants) explain the rights and options available to domain holders.

A good outcome is measurable. Two authorised business contacts know the registrar, the renewal date, the recovery route and the person responsible for payment.

## Will changing website hosting automatically move business email?

No. A nameserver change can still interrupt email if the new zone omits mail routing or authentication records. Have the mail administrator compare them and test incoming and outgoing mail after the move.

For a platform change, check [what moves from Wix to WordPress](/what-moves-wix-to-wordpress/) before changing the domain.

## Prepare a website handover

I can help map the providers and the change you need as part of [website maintenance](/website-maintenance/). Send provider names and your deadline without credentials.

[Request a handover plan](/proposal/)
