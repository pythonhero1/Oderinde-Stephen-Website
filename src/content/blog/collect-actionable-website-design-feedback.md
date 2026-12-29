---
title: How to Collect Website Design Feedback a Developer Can Act On
slug: collect-actionable-website-design-feedback
description: 'Collect website design feedback in one review log. See how to describe a mobile issue, resolve conflicting comments and retest the fix on the right build.'
category: 'Agency and Freelance'
readingTime: 5
image: collect-actionable-website-design-feedback-editorial.webp
imageAlt: 'Website design feedback that works: an architecture site on a laptop and phone with sticky-note comments, beside a review log for layout, contrast and mobile consistency.'
socialImage: /images/blog/collect-actionable-website-design-feedback.jpg
socialImageAlt: 'Website design feedback that works: an architecture site on a laptop and phone with sticky-note comments, beside a review log for layout, contrast and mobile consistency.'
published: '2026-12-06'
draft: false
seoTitle: 'Website Design Feedback Template With Worked Examples'
summary: 'Turn a vague comment into a decision that a designer can explain and a developer can check.'
updated: '2026-12-16'
related:
  - website-project-change-requests
  - figma-developer-handoff-component-states
  - accessible-form-error-messages
---

“Make it pop” is hard to action. “On my phone, I cannot tell which button requests a quote” is useful immediately. A good design review helps stakeholders move from reactions to observable problems without requiring everyone to become a designer.

Collect feedback on a named version, around one agreed task and through one decision owner. Keep defects, content corrections, preference and new scope distinguishable. The goal is a decision the project team can implement and test.

<div class="tm-download">
  <span class="tm-download__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span>
  <p class="tm-download__title">Website design feedback log</p>
  <p class="tm-download__meta">CSV · 9 columns · 4 example rows</p>
  <p class="tm-download__note">Replace the fictional examples with your own data. Check any totals after editing.</p>
  <div class="tm-download__actions">
    <a class="rx-btn" href="/downloads/design-feedback-log.csv" download="design-feedback-log.csv" type="text/csv"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download the website design feedback log</a>
    <small>Free · no sign-up · opens in any spreadsheet app</small>
  </div>
</div>

## Give the reviewer a job

Before sending staging, say what the review covers. For example, “Use the service page to find out whether we cover your town, then request a quote on mobile.” Give reviewers enough context to recognise success, but let them find the path themselves. A guided tour can hide exactly the navigation problem you need to find. Nielsen Norman Group's design review process provides a reference for structured review. Give your project its own task, decision owner and retest. [Nielsen Norman Group design review process](https://media.nngroup.com/media/articles/attachments/DesignReviewProcess_letter.pdf)

| Feedback field | Poor entry       | Actionable entry                                             |
| -------------- | ---------------- | ------------------------------------------------------------ |
| Where          | “Homepage issue” | Mobile homepage, main enquiry button, reviewed build 3       |
| Observation    | “Looks odd”      | Button label wraps and the action drops below the image      |
| Consequence    | “I dislike it”   | I read the secondary link as the main next step              |
| Acceptance     | “Make better”    | Primary action is distinguishable at the agreed mobile width |

A screenshot is evidence about one moment. Add viewport, browser where relevant, page URL and the action that led to it. Keep private data out of captures.

### Send a review invitation people can use

“Please open preview 3 on your phone. Imagine you need a quote for an address outside the city centre. Work out if we cover it and stop just before sending the form. Where did you find the answer? If you had to guess, send the page address and the words you expected to see. Please add your notes to the shared log by Thursday at noon.”

One person should then repeat the task without the hint about coverage. That second pass can reveal whether the first reviewer succeeded only because the invitation gave away the answer.

## Resolve a disagreement through the brief

Imagine sales wants a phone button enlarged and marketing wants a guide download in the same position. Counting votes does not resolve which audience the page serves. Return to the page's approved objective. If this is a campaign for a scheduled consultation, prioritise that action and give the guide a supporting role where appropriate.

When evidence is thin, state the question and run a focused task with representative people. “Which treatment lets buyers find the quote action?” gives you a usable observation. A general preference poll can reward the most visually striking design even when it makes the task harder.

### Is a two line button a defect?

At 390 px a reviewer writes “Make the button smaller.” Ask for the full label and a screenshot. If both lines are visible and the next action is clear, wrapping may be fine. If the second line disappears beneath a fixed height, the developer has a reproducible problem. Shrinking the type could make it harder to read and still fail when someone enlarges text.

Give the designer a concrete acceptance check. The complete label must stay readable, keyboard focus must remain visible and the next link must have its own tap area. Test again with a longer label.

## Keep one review log

Assign each item an owner, severity or priority, decision and retest status. Merge duplicate comments while retaining distinct devices or contexts. Record a reason when a suggestion is declined. This helps the next reviewer understand why the design looks as it does and prevents the same discussion restarting every week.

Separate a defect such as a broken form from a preference such as warmer photography. Group content corrections for the editor. Route requests for a new checkout or language through scope review. A single unfiltered list of 90 comments makes all four kinds of work look equally urgent.

### Close the loop on build 4

Keep the original screenshot beside the new one. Record the width, browser and build used to repeat the task. If the same symptom remains on another device, leave that case open. Remove customer details from attachments before sharing.

Send an incorrect fee to the person who owns pricing. Log a warmer photograph as a preference. A new appointment calendar needs a [separate change request](/website-project-change-requests/) with cost and timing. That distinction lets the team release the corrected button while the calendar is still under discussion.

## Close the review with a retest

Ask the original reviewer to repeat the task on the revised version. If the primary button is now visible but the form opens the wrong location, the original aim is still incomplete. Leave a record of the accepted version and remaining exceptions. A good review finishes when the customer journey works and the people authorised to approve it know what they approved.

## How many feedback channels should I allow?

People may discuss work in calls or email, but agree one record for decisions. Copy the accepted observation, owner and outcome into that record so the developer can implement against a single version.

Put suggestions for new functionality through [a separate scope decision](/website-project-change-requests/).

## Plan a focused redesign review

Send one page, the action it should support and the comments your team has struggled to resolve. For the implementation scope, see [website redesign process](/website-redesign/).

[Discuss a project with me](/proposal/)
