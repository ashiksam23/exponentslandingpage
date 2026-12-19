---
slug: change-quickbase-app-without-sandbox
title: How to change a live Quickbase app safely when you have no sandbox
seoTitle: No Quickbase Sandbox? Change a Live App Safely | ExponentOS
description: No Quickbase sandbox on your plan? Rules for changing a live app safely: record the before-state, write the undo, test on a verified copy and log every change.
eyebrow: Change safety
lede: The rules we use to change a business-critical Quickbase app every week without a built-in sandbox, written so a non-developer can follow them.
datePublished: 2027-01-19
related: [sol-ops-seat, customers]
---

If your Quickbase plan has no sandbox, you can still change a live app safely. Record the before-state, write down how you would undo the change before you make it, keep high-stakes tables off limits, test on a checked copy of the live app, and keep one dated folder per change. None of this needs code.

:::takeaways
- Whether you have a Quickbase sandbox depends on your plan, and Quickbase now points people to Solutions instead. Check what your account actually has.
- Without a sandbox, a full copy of the live app, checked against live before use, does most of the same job.
- Write the undo before the change, and save the before-state every time.
- Keep a short list of things you never touch without asking, and a dated folder for every change.
:::

## Does Quickbase have a sandbox?

It depends on your plan and on when you read this. Quickbase's help pages say access to the Sandbox feature "can change based on your Quickbase plan", and the plans page lists Sandbox among the Business plan features rather than Team. Where it is available, an app admin switches it on in the app's advanced settings, and you get one sandbox per live app.

There are two things to know before you rely on it:

- At the time of writing, Quickbase's own Sandbox page says the feature no longer receives new features or technical support after June 2026, and points to Solutions, its newer approach to application lifecycle management. Solution environments let you set up stages such as Development, Testing and Production, and Quickbase's help marks them as a beta feature.
- Even where Sandbox exists, Quickbase's help says changes to automations, actions and webhooks are not tracked or published through it, and API calls that write data to the sandbox are not supported.

So "do we have a sandbox?" is a question for your account settings and your Quickbase contact, not for a blog post. The app we run today sits on a plan with no built-in sandbox, no version history and no way to export the app's structure as code. Everything below is how we change it anyway. If you do have a sandbox or Solutions environments, most of these rules still apply on top.

## Why changing a live Quickbase app is risky

Most Quickbase apps grow one request at a time, built by one person. When that person leaves, whoever inherits the app makes changes on live data, often for the first time. Three things make that risky:

- **Changes are hard to reverse.** Quickbase keeps daily backups and can restore them on request, depending on plan, but a restore rolls back everything, including the good work your team did since.
- **One field feeds many others.** A formula, a lookup or a summary field can sit under reports and automations nobody remembers.
- **Some tables carry money.** Billing, invoicing, payroll and client reporting need far more care than a notes table.

The rules below deal with each of these. They are the same rules we follow on a live Quickbase app every day in our [operations seat](/solutions/operations-seat).

## Rule 1: record the before-state

Before you change anything, write down exactly how it looks now.

1. For a field or formula: copy the full formula text, the field type and its settings into a note.
2. For records: export the rows you are about to change to a spreadsheet, with their record IDs.
3. For a form or report: take a screenshot of every setting you will touch.

This takes minutes. It turns "I think it used to say" into a fact you can put back.

## Rule 2: write the undo before you make the change

An undo plan written after a mistake is a guess. One written before is a procedure. For every change, write one or two lines that say how you would put it back.

| Change | What to save first | How to undo |
|---|---|---|
| Edit records | Export of the rows, with record IDs | Re-import the saved values over the same IDs |
| Change a formula | Full formula text | Paste the old formula back |
| Add a field | Nothing, it is new | Hide it from forms and reports, or remove it if nothing depends on it yet |
| Edit a form or report | Screenshots of each setting | Set each one back from the screenshots |
| Edit an automation or pipeline | Its settings, or an export where the tool offers one | Restore the old settings, or switch it off |

In our seat, every write through the API produces an undo file automatically. You can get most of the benefit with a spreadsheet and a habit.

## Rule 3: keep a list of things you never touch without asking

Some actions are too costly to get wrong. Write them down and stick to them. Ours, now enforced by our own tools so they refuse rather than rely on memory:

- **Money tables.** Nothing writes to tables that feed billing or revenue without a named person saying yes.
- **Field definitions.** Changing a field's type or formula in live is on an ask-first list, because other fields, reports and automations may depend on it.
- **Deletes of records you did not create.** You can clean up your own mistakes. Anyone else's records stay put.

Your list will differ. The point is that it exists in writing before the pressure of a busy week.

## Rule 4: test on a verified copy of live

Without a sandbox, make your own. Quickbase lets an app admin copy an app with its data from the app's settings, if they have permission to. Quickbase's help says automated emails are copied but switched off in the new app.

A copy only helps if it matches live. Before you test on it, check it:

1. Count the tables in the copy and in live. They should match.
2. Count the records in your main tables in both. They should match.
3. Compare the highest record ID on your main tables. If they match, the copy is current.
4. Look at every webhook, automation and pipeline in the copy, and find out what it points at.

That last step is the one people skip. When we copied our client's app for a feature build, we found webhooks in the copy that still pointed at live tables. We left them all switched off and wrote "never activate them" into the task notes. If someone had switched them on to test, the test would have changed live data.

Then make your change on the copy, run through what users will do, and write down what you expected to see and what you saw. Only then repeat it on live.

## Rule 5: let screen changes stop at Save

Many Quickbase changes happen on screens: forms, reports, field settings. When we automate those, our browser tool fills in every setting, highlights the final Save button and waits. A person clicks Save.

You can apply the same idea without any tools. Make the change, then stop before Save and ask someone else to look at the screen with you for one minute. If you work alone, stop, reread your plan, and compare it with the screen. The pause catches more mistakes than you would expect.

## Rule 6: keep one dated folder per change

Every change gets a folder named with the date and a short description, for example "2027-01-12 Add region to invoice report". Inside it, four things:

1. **Plan:** what was asked, by whom, and what you will change.
2. **Check:** the before-state and what you tested on the copy.
3. **Result:** what changed in live, with screenshots.
4. **Undo note:** how to put it back.

This is the habit that does the most for the next person. Each folder answers "why is this field here?" months later. In our first weeks running a client's app, these folders became the real record of the handover.

{{proof:uc4-tasks}}

If your app is still in the hands of the person who built it, our [Quickbase handover checklist](/blog/quickbase-handover-checklist) covers what to capture before they leave.

## Rule 7: check your own work every day

Mistakes that make noise get fixed. Silent ones do the damage. A small daily check finds them.

Ours runs every tool the way it is actually used and flags anything that does not match. We built it after a mistake of our own: a live query was quietly returning only part of a table, so a channel report showed too few campaigns. The fix had been tested one way and used another, so the counts stayed wrong until we caught it.

{{proof:uc4-self-catch}}

For a non-developer, a daily check can be a short list:

- Do the record counts on your main reports match what you expect?
- Did yesterday's automations and pipelines run?
- Do the totals on one money report match the source, for one client you know well?

Write down what you checked and what you found, even when nothing is wrong. The day something is wrong, you will know when it started.

## What this looks like when someone runs it for you

These rules are how our seat works on a live Quickbase app every day: AI agents do the reading, planning and building, the tools refuse risky actions, and a person on the client's side approves anything that matters. The departing engineer's review method was captured as a checklist that runs on every plan, which we describe on our [expert knowledge capture](/solutions/expert-knowledge-capture) page. The same method applies to Airtable and Smartsheet, though our live seat today runs on Quickbase.

You can see the full process on [how we work](/how-we-work).

Not sure your app can be changed safely after its admin leaves? Book a call for a free handover check: a short call and a written risk list, with no access to your system.

## FAQ

### Does Quickbase have a sandbox on every plan?

No. Quickbase's help says sandbox access depends on your plan, and its plans page lists Sandbox under Business rather than Team. Quickbase also says Sandbox stops getting new features and technical support after June 2026 and points to Solutions instead, so check what your account has today.

### How do I test changes in Quickbase without a sandbox?

Copy the app with its data, check that the copy matches live (table counts, record counts, highest record IDs), and switch off anything in the copy that could reach live, such as webhooks. Make the change on the copy first, write down what you expected and what happened, and only then repeat it on live.

### How do I back up a Quickbase app before making a change?

Quickbase keeps daily backups and can restore them on request, depending on your plan, but a restore rolls back everything. For a single change, save the before-state yourself: export the affected records with their IDs, copy formulas into a note and screenshot settings. That lets you undo one change without losing other work.

### What is Quickbase change management?

It is the process of planning, testing, approving and recording changes to an app so they can be checked and reversed. Quickbase offers Sandbox and Solution environments for this, depending on plan. A simple version without them is a written plan, a test on a copy, a person's approval and a dated folder with an undo note for every change.

### Who should approve changes to a live Quickbase app?

A named person on the business side who owns the data being changed, usually in operations or finance. Routine, easily reversed record changes can go ahead on a clear request, but formula, field and form changes in live are worth an explicit yes.

<!-- LINKEDIN
The Quickbase app we run every day has no built-in sandbox. Whether you get one depends on your plan, and Quickbase now points people to Solutions instead.

So we make our own: a full copy of the live app. But a copy only helps if you check it first.

When we copied a client's app for a feature build, we counted tables and records against live, compared the highest record IDs, and then looked at every webhook in the copy. Some still pointed at live tables. If anyone had switched them on "just to test", the test would have changed real data.

We left them all off and wrote "never activate them" into the task notes.

That is the habit I would pass to any accidental admin: before you trust a test copy, ask what it is still connected to.

The other rules we follow: save the before-state, write the undo before the change, keep a short list of things you never touch without asking, stop screen changes at Save for a second pair of eyes, and keep one dated folder per change.

The full write-up, for non-developers:
https://www.exponentos.com/blog/change-quickbase-app-without-sandbox
-->
<!-- SOURCES
https://help.quickbase.com/docs/what-is-the-quickbase-sandbox : Sandbox is for change management; "will no longer receive new features or technical support after June 2026"; points to Solutions; data copies one way from live to sandbox
https://help.quickbase.com/docs/sandbox-limitations-and-details : access "can change based on your Quickbase plan"; one sandbox per live app; automations, actions and webhooks not tracked or published; API writes to sandbox not supported; 1 GB data note
https://help.quickbase.com/docs/enable-and-disable-a-sandbox : app admin enables sandbox in App Properties > Advanced Settings
https://www.quickbase.com/plans-and-pricing : Sandbox listed in Business feature list (not Team); daily backups kept 14 days and restored on request (we did not state the number); audit logs on all plans
https://help.quickbase.com/docs/application-lifecycle-management-with-solution-apis : Solution environments (Development, Testing, Production) for apps and pipelines; marked beta
https://help.quickbase.com/docs/copying-apps : Copy app with data from Settings > App management; requires permission; automated emails copied but deactivated
-->
