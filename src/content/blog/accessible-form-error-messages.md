---
title: How to Write Accessible Form Errors That Help People Finish
slug: accessible-form-error-messages
description: 'Write form errors that explain how to recover. See a linked HTML error summary, field hints, keyboard checks and what to say when submission is uncertain.'
category: 'Design and Development'
readingTime: 5
image: accessible-form-error-messages-editorial.webp
imageAlt: 'A person in a wheelchair with a guide dog using a keyboard in front of a form with one field flagged in red, beside a checklist of fixed and outstanding errors'
socialImage: /images/form-recovery-tests-social.jpg
socialImageAlt: 'A person in a wheelchair with a guide dog using a keyboard in front of a form with one field flagged in red, beside a checklist of fixed and outstanding errors'
published: '2026-12-06'
draft: false
seoTitle: 'Accessible Form Error Messages | HTML and Copy Examples'
summary: 'Follow an invalid email from the first error message through correction, resubmission and confirmation.'
updated: '2026-12-16'
related:
  - trade-website-quote-request-form
  - ga4-form-submission-tracking
  - how-to-design-useful-empty-and-loading-states
---

A buyer completes a proposal form, presses Send and sees a red border halfway up the page. Their typed project description is gone. The team records a form abandonment. The buyer experienced a form that offered no path to recovery.

An accessible error message identifies the affected field, explains what went wrong and tells the person how to fix it. Keep valid entries, associate each message with its field and make the submission outcome perceivable to keyboard and assistive-technology users.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Form error recovery sheet</p>
  <p class="tm-download__meta">CSV · 4 columns · 4 example rows</p>
  <p class="tm-download__note">Replace the fictional examples with your own data. Check any totals after editing.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/form-recovery-tests.csv" download="form-recovery-tests.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the form error recovery sheet</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Write the correction a person can act on

| Situation                          | Unhelpful wording    | A useful message                                                    |
| ---------------------------------- | -------------------- | ------------------------------------------------------------------- |
| Email missing                      | Invalid input        | Enter an email address so I can reply.                              |
| Invalid date range                 | Error 12             | Choose an end date on or after the start date.                      |
| File exceeds the actual 5 MB limit | Upload failed        | Choose a file smaller than 5 MB, or continue without an attachment. |
| Service cannot accept the request  | Something went wrong | Your request has not been sent. Keep this page open and try again.  |

Only offer “continue without” or “try again” if the form really supports it. A network failure can also leave the status uncertain. In that case, say that confirmation was unavailable and give a way to check it, instead of asserting the request was lost and inviting duplicates.

### Give a group one clear instruction

Suppose the question is “How should we reply?” and the options are phone and email. Put the question in a legend inside a fieldset. If neither option is selected, show “Choose phone or email so we know how to reply.” Associate the instruction with the group and test how it is announced when entering the first option.

If the visitor chooses phone, an empty email field may now be irrelevant. Remove that error from both the summary and the field before asking for the phone number.

## Connect the message to the control

Give each field a visible label. When validation fails, add descriptive text next to the field and associate it programmatically, for example through an error element referenced by the input's `aria-describedby`. Mark a failed control appropriately, such as with `aria-invalid="true"`, and remove the invalid state after correction. A red outline alone leaves out people who cannot distinguish it or cannot see the display. W3C's forms tutorial covers notification, identifying errors and helping users correct them. Test the guidance on the actual submission pathway. [W3C form notifications tutorial](https://www.w3.org/WAI/tutorials/forms/notifications/)

For a long form, an error summary near the top can link directly to each invalid field. Use a tested focus or announcement strategy that tells the user what happened after submission. Avoid moving focus unpredictably on every keystroke or announcing the same error several times through competing mechanisms. Keep the field instructions available while someone is typing.

<figure class="insight-example">
  <img src="/images/insight-examples/accessible-form-error-messages.avif" alt="The email correction appears directly below the field while the rest of the enquiry stays filled in." width="720" height="500" loading="lazy" decoding="async" />
  <figcaption>The email correction appears directly below the field while the rest of the enquiry stays filled in.</figcaption>
</figure>

### What the failed email field looks like in HTML

This fragment shows the rendered state after a failed submission. The example keeps the original hint available alongside the correction.

```html
<section id="errors" tabindex="-1" aria-labelledby="error-title">
  <h2 id="error-title">Check one answer</h2>
  <a href="#email">Enter a complete email address</a>
</section>
<label for="email">Email address</label>
<p id="hint">We will send the quote here.</p>
<input
  id="email"
  name="email"
  type="email"
  required
  value="sam@"
  aria-invalid="true"
  aria-describedby="error hint"
/>
<p id="error">Enter a complete address such as sam@example.com.</p>
```

Once the summary is in the document, move focus to it with `document.getElementById('errors').focus()`. Follow the link using Enter. Check that the email input receives focus and the correction is available. Listen for repeated announcements before adding a live region.

## Try the recovery path with realistic data

Enter a valid name, a detailed project brief and an invalid email. Submit with a keyboard. Can you find the problem, change only the email and send the same brief? Repeat with two errors far apart. Ask a screen-reader user or tester to check that the summary, field label and correction are intelligible in sequence.

Then test the server response. Client-side validation can improve speed, but a server may reject an attachment, discover an expired session or fail to confirm a request. Decide what should be preserved and how the person can recover. Do not redisplay sensitive fields merely for convenience. For an application that accepts real orders or enquiries, verify what the system recorded before presenting final success.

### Check what disappears after a fix

When the address passes validation, remove the error text and invalid state, keep `aria-describedby="hint"` and update the summary. If nothing else is wrong, remove the summary without disrupting typing. Check the server response too.

If delivery is uncertain, offer a way to check the request before sending again. A visitor who corrects three fields and retries once should still produce only one [confirmed lead](/ga4-form-submission-tracking/) for one accepted enquiry.

## Where should the success message go?

Put confirmation where it can be perceived and explain the next step in ordinary language. If the team replies within a real service window, state it. If someone should receive an email, say who sends it and provide a contact route if it never arrives.

Use the form yourself after a validation failure has occurred. Counting only the successful path during QA misses the exact experience that people with complex inputs, slow connections or assistive technology are more likely to encounter.

## Is a red asterisk enough to explain a required-field error?

No. Identify required inputs before submission and name the correction when validation fails. A visual symbol can supplement labels and text, but a user must be able to recognise the issue and recover without relying on colour.

For a service business, [review which quote fields are actually necessary](/trade-website-quote-request-form/) before refining the validation.

## Review an enquiry form

Send the form URL and one failure customers struggle to recover from. I can scope the fixes and the retest. For the implementation scope, see [enquiry form and lead systems](/lead-generation-systems/).

[Request a development proposal](/proposal/)
