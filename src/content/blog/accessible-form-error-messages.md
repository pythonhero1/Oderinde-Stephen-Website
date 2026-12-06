---
title: How to Write Accessible Form Errors That Help People Finish
slug: accessible-form-error-messages
description: Write clear field-level corrections, preserve valid inputs and test recovery with a keyboard and assistive technology. Includes a worked error-message table.
category: 'Design and Development'
readingTime: 3
image: accessible-form-error-messages-editorial.webp
imageAlt: "Editorial illustration for How to Write Accessible Form Errors That Help People Finish"
draft: false
---

A buyer completes a proposal form, presses Send and sees a red border halfway up the page. Their typed project description is gone. The team records a form abandonment. The buyer experienced a form that offered no path to recovery.

An accessible error message identifies the affected field, explains what went wrong and tells the person how to fix it. Keep valid entries, associate each message with its field and make the submission outcome perceivable to keyboard and assistive-technology users.

## Write the correction a person can act on

| Situation                          | Unhelpful wording    | A useful message                                                    |
| ---------------------------------- | -------------------- | ------------------------------------------------------------------- |
| Email missing                      | Invalid input        | Enter an email address so I can reply.                              |
| Invalid date range                 | Error 12             | Choose an end date on or after the start date.                      |
| File exceeds the actual 5 MB limit | Upload failed        | Choose a file smaller than 5 MB, or continue without an attachment. |
| Service cannot accept the request  | Something went wrong | Your request has not been sent. Keep this page open and try again.  |

Only offer “continue without” or “try again” if the form really supports it. A network failure can also leave the status uncertain. In that case, say that confirmation was unavailable and give a way to check it, instead of asserting the request was lost and inviting duplicates.

## Connect the message to the control

Give each field a visible label. When validation fails, add descriptive text next to the field and associate it programmatically, for example through an error element referenced by the input's `aria-describedby`. Mark a failed control appropriately, such as with `aria-invalid="true"`, and remove the invalid state after correction. A red outline alone leaves out people who cannot distinguish it or cannot see the display. W3C's forms tutorial covers notification, identifying errors and helping users correct them. Test the guidance on the actual submission pathway. [W3C form notifications tutorial](https://www.w3.org/WAI/tutorials/forms/notifications/)

For a long form, an error summary near the top can link directly to each invalid field. Use a tested focus or announcement strategy that tells the user what happened after submission. Avoid moving focus unpredictably on every keystroke or announcing the same error several times through competing mechanisms. Keep the field instructions available while someone is typing.

<figure class="insight-example">
  <img src="/images/insight-examples/accessible-form-error-messages.avif" alt="The email correction appears directly below the field while the rest of the enquiry stays filled in." width="720" height="500" loading="lazy" decoding="async" />
  <figcaption>Illustrative interface. The email correction appears directly below the field while the rest of the enquiry stays filled in.</figcaption>
</figure>

## Try the recovery path with realistic data

Enter a valid name, a detailed project brief and an invalid email. Submit with a keyboard. Can you find the problem, change only the email and send the same brief? Repeat with two errors far apart. Ask a screen-reader user or tester to check that the summary, field label and correction are intelligible in sequence.

Then test the server response. Client-side validation can improve speed, but a server may reject an attachment, discover an expired session or fail to confirm a request. Decide what should be preserved and how the person can recover. Do not redisplay sensitive fields merely for convenience. For an application that accepts real orders or enquiries, verify what the system recorded before presenting final success.

## Where should the success message go?

Put confirmation where it can be perceived and explain the next step in ordinary language. If the team replies within a real service window, state it. If someone should receive an email, say who sends it and provide a contact route if it never arrives.

Use the form yourself after a validation failure has occurred. Counting only the successful path during QA misses the exact experience that people with complex inputs, slow connections or assistive technology are more likely to encounter.

## Is a red asterisk enough to explain a required-field error?

No. Identify required inputs before submission and name the correction when validation fails. A visual symbol can supplement labels and text, but a user must be able to recognise the issue and recover without relying on colour.

For a service business, [review which quote fields are actually necessary](/trade-website-quote-request-form/) before refining the validation.

## Review an enquiry form

Send the form URL and one failure customers struggle to recover from. I can scope the fixes and the retest. For the implementation scope, see [enquiry form and lead systems](/lead-generation-systems/).

[Request a development proposal](/proposal/)
