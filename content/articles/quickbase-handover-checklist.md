---
slug: quickbase-handover-checklist
title: Your Quickbase admin is leaving: the handover checklist
seoTitle: Quickbase Admin Leaving? The Handover Checklist | ExponentOS
description: Your Quickbase builder is leaving. A handover checklist: secure access, write the app down, plan the undo, capture their method and test on a copy first.
eyebrow: Handover
lede: What to do between the notice and the last day, written for the person who inherits the app.
datePublished: 2026-12-22
dateModified: 2026-12-24
related: [handover-check, sol-ops-seat]
---

The person who built your Quickbase app, the one who knows which automation feeds the billing table, has handed in their notice. Or they have moved to another business unit, and the app has moved to you. You are now the accidental admin of a system the business runs on.

This checklist is for the weeks between the notice and the last day. In short: secure access first, write down how the app works, plan how to undo a bad change, capture how the builder checks their work, and test everything on a copy before you touch live. It is written for the person who inherits the app, not for a developer. If the builder has already gone, skip to the section at the end.

:::takeaways
- Secure admin access and find anything that runs under the departing person's own account before their last day.
- Write the app down: tables, formulas, reports, automations and permissions, in plain English.
- Capture how the builder checks a change. It is the part most handovers lose.
- Replay recent changes on a copy without the builder's help. Gaps show up while they can still fill them.
:::

## Why a Quickbase handover is harder than it looks

Most business apps built in Quickbase, Airtable or Smartsheet grow one request at a time. Each change made sense when it was made, and the reason for it lived in one person's head. Three things make the handover risky:

- **The app is undocumented.** The structure is visible, but the reasons are not: why a field exists, which reports people rely on, which automations must never be switched off.
- **There may be no safe place to test.** Depending on your plan and setup, there may be no sandbox and little version history, so every change is made on live data.
- **The method leaves with the person.** How the builder checked a change before saving it is rarely written down, and it is the part that kept the app working.

The steps below deal with all three, in order.

## Step 1: secure access before anything else

Before the knowledge, secure the keys.

- List everyone with admin rights on the app and on the account. Make sure at least one person who is staying has full admin access, and test it.
- Find out which integrations, API tokens and scheduled jobs run under the departing person's own user. If their account is switched off on their last day, those can stop without warning.
- Note who owns the account with the vendor and who receives billing and security emails.

If nobody with admin rights will be left, sort that out with the vendor now, while the builder can still help.

## Step 2: write the app down

We call this the App Manual: a written description of the whole app that someone new could read in an afternoon. It should cover:

- **Tables and relationships:** what each table holds and how the tables connect.
- **Fields that matter:** formulas, lookups and summary fields, with a line on what each one is for.
- **Reports and dashboards:** which ones people actually use, and who uses them.
- **Automations, pipelines and webhooks:** what triggers each one and what it changes.
- **Roles and permissions:** who can see and edit what.

Ask the builder to walk you through a draft, not to write it from scratch. Their time is better spent correcting a draft than typing one. In our own seat, AI agents read the app's whole structure through its API and wrote the first draft, so the builder only had to correct it. Keep the manual somewhere the company owns, and date it, because it starts going out of date the day after you write it.

## Step 3: back up, and plan the undo

Before the builder leaves, agree how you would reverse a change that goes wrong.

- Take a full export or copy of the app and its data, and check that you can open it.
- Write down which tables are high-stakes: anything that feeds billing, payroll, invoicing or reporting to clients. Changes there need more care than anywhere else.
- For each kind of change you expect to make (a new field, a changed formula, a new report, an edited automation), write one line on how you would undo it.

An undo plan written in advance is worth far more than one improvised after a mistake.

## Step 4: capture the builder's method

This is the step most handovers skip, and the one that matters most. The map tells you what the app is. The method tells you how to change it safely.

Sit with the builder for two or three real changes and ask them to think aloud:

- What do you check before you save?
- Which tables or fields do you never touch without asking someone?
- How do you know a change worked?
- What has gone wrong before, and how did you notice?

Turn the answers into a short checklist that runs on every change. This is knowledge transfer from a leaving employee in its most useful form: not a long document nobody reads, but a list of checks that someone else can follow. We describe how we turn an expert's method into a reusable checklist on our [expert knowledge capture](/solutions/expert-knowledge-capture) page.

{{proof:uc8-engineer-skill}}

## Step 5: replay past requests on a copy

Once you have the manual, the backup and the checklist, test them. Take a handful of changes the builder made in recent months, and redo them on a copy of the app without their help.

- If you can make the change and the checklist catches what it should, the handover is working.
- If you get stuck, you have found a gap while the builder is still around to fill it.

Make this the rule from now on: changes are tried on a verified copy first, and only then made on live.

## Step 6: decide who runs the app from here

With the handover done, someone still has to run the app every week: answer questions, make the changes the business asks for and investigate when numbers look wrong. The usual options are:

- **Hire or train a new admin.** The key-person risk comes back with the new hire.
- **Bring in a Quickbase consultant for a project.** Good for a rebuild; afterwards the running comes back to you.
- **Hand the seat to a managed service.** Someone takes over the running, with every change logged and reversible.

The third option is what our [operations seat](/solutions/operations-seat) does. We step in before the person leaves, write the App Manual, capture their method and replay past requests on a copy before making any live change. AI agents do the work, each change has a log and an undo note, and a person on your side approves anything that matters. You can read how it went for one US company in our [customer stories](/customer-stories).

{{proof:uc4-tasks}}

## If the builder has already gone

You can still do most of this list. Start with access (step 1), then write the app down from what it shows you: its structure, its history and whatever notes exist. Steps 3 and 5 matter even more, because you have no one to ask. It takes longer than a handover with the person still around, so build in the time.

Want to see where you stand first? The [handover risk check](/handover-risk-check) turns this list into ten questions and shows what to fix first.

Not sure who should run your app after the handover? Book a free handover check: in 20 minutes we will give you a written list of the risks and tell you whether we can take the seat.

## FAQ

### Our Quickbase admin left. What do we do first?

Check who still has admin rights on the app and the account, and make sure at least one person who is staying keeps full access. Then check which integrations or scheduled jobs ran under the person who left, because those may stop when their account is switched off.

### What is an accidental admin?

Someone who ends up responsible for a business app without having built it, often because the builder left or the app moved over from another team. Most accidental admins are operations or finance people, not developers, which is why a written map and a change checklist matter more than technical training.

### How long before the person leaves should the handover start?

As early as you can. Capturing the method (step 4) and replaying past requests (step 5) both need the builder in the room, and these are the steps that are hardest to do after they have gone.

### Do we need a Quickbase consultant for a handover?

Not necessarily: your own team can run this checklist. A consultant helps with projects such as a rebuild; for someone to run the app every week, look at a managed seat.

### Does this work for Airtable or Smartsheet?

Yes. The steps are the same for any business app one person built and runs: secure access, write it down, plan the undo, capture the method and test on a copy before changing live. Our live seat runs a Quickbase app; Airtable and Smartsheet apps are run with the same method.
