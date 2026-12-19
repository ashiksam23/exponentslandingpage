---
slug: airtable-smartsheet-admin-leaving
title: Airtable or Smartsheet admin leaving? A handover plan for both
seoTitle: Airtable or Smartsheet Admin Leaving? | ExponentOS
description: Your Airtable or Smartsheet admin is leaving. What to check on each platform: ownership, automations, tokens, snapshots, backups and safe copies.
eyebrow: Handover
lede: The handover method is the same on both platforms. The traps are not, and they sit in ownership, automations and the undo.
datePublished: 2027-02-02
related: [sol-ops-seat, customers]
---

If your Airtable or Smartsheet admin is leaving, secure ownership first, then map the app, plan the undo, capture their method and test on a copy. The steps match any handover. What differs is where each platform hides the risk: in Airtable, workspace ownership, tokens and integrated automations; in Smartsheet, item ownership, API tokens and what backups leave out.

:::takeaways
- Fix ownership before the last day. Both platforms tie key things to one person's account, and the rules for moving them depend on your plan.
- Integrations built on the leaver's own account are the most likely thing to break. Find them now.
- Neither platform gives you a full undo by default. Know what snapshots, revision history and backups do and do not keep.
- Test on a copy, but check the copy first: copied scripts and copy-row rules can still point at the live app.
:::

## What is the same in every handover?

The general method is in our [Quickbase handover checklist](/blog/quickbase-handover-checklist): secure access, write the manual, back up and plan the undo, capture the expert's method, replay past requests on a copy, and decide who runs the app from here. None of that changes for Airtable or Smartsheet.

What changes is the detail inside each step. This article covers only that detail. Platform facts below come from Airtable's and Smartsheet's own help pages, and many of them depend on your plan, so check what your plan includes before you rely on any one of them.

One plain statement before we start. Our live operations seat runs a Quickbase app. We run Airtable and Smartsheet apps with the same method, and on those platforms we map the app first, before we commit to running it.

## What to check in Airtable and in Smartsheet

Use this table as the short version. The sections after it explain each row.

| Area | What to check in Airtable | What to check in Smartsheet |
| --- | --- | --- |
| Ownership | Every workspace has at least two owners. On the Free plan the owner cannot be changed. | Who owns each sheet, report, dashboard and workspace. A System Admin can transfer them, depending on your plan. |
| Integrations | Personal access tokens and integrated automation steps tied to the leaver's account. | API access tokens the leaver generated. Deactivating a user revokes them. |
| Automations | Who gets failure alerts. Steps that use a connected account. | Workflows whose actions depend on the leaver, such as document generation mappings. |
| Undo | Base snapshots and record revision history, with retention set by plan. | Cell history, the activity log, and backups on Business or Enterprise plans. |
| Safe copy | Duplicate the base or, on some plans, use an app sandbox. | Save as New, choosing which parts to carry over. |
| Copy traps | Scripts with hard-coded IDs still point at the original base. | Copy and move row actions can still point at the original sheet. |

## Airtable: what to secure before the last day

**Workspace ownership.** Airtable recommends that every workspace has more than one owner, so that no workspace depends on one person's account. A workspace with a single owner must have ownership moved before that person can remove themselves. On the Free plan, changing the owner is not supported at all. If the owner has already gone, an admin on a Business or Enterprise Scale plan can grant owner rights from the admin panel. On Free or Team plans, Airtable support cannot do it for you, so the former owner would have to log back in. That is the strongest reason to do this first.

**Tokens and integrations.** A personal access token only reaches a base while its creator is a collaborator on that base. Remove the person and any script or integration running on their token loses access. Airtable's answer is a service account, built so that integrations keep working after a user leaves. Make a list of every external tool that writes to the base, and note whose token it uses.

**Automations.** Airtable says its native automation steps do not depend on one user's credentials. Steps that connect to an outside service through someone's account are different: they can fail once that account is deactivated, and need to be rebuilt or re-pointed to another account. Also check who receives failure alerts. Airtable notes they can keep going to a deactivated owner until someone toggles the automation off and on again.

**Interfaces.** Interfaces live inside a base and cannot be copied into a different base. If people use interfaces day to day, list them in the manual with who uses each one.

## Airtable: how to plan the undo and the safe copy

Airtable has two built-in ways back, and they are not the same thing.

1. **Record revision history** shows past changes to records. How far back it goes depends on your plan: about two weeks on Free, a year on Team, and longer on Business and Enterprise Scale.
2. **Base snapshots** capture the whole base. Restoring one creates a new base next to the current one. It does not overwrite anything, and the restored base gets a new base ID and does not keep revision history.

That new base ID matters. Anything that points at the base by ID (scripts, integrations, saved links) will not follow the restore. Write that into the undo plan.

For a safe copy, you can duplicate the base. Airtable warns that a duplicated base gets new IDs, but a script inside it keeps whatever IDs were typed into its code. The script then runs without an error and reads or writes the original base. Synced tables also stop updating in a copy. On some higher plans, an app sandbox lets you make structural changes in a sandbox and then review and apply them to production.

## Smartsheet: what to secure before the last day

**Item ownership.** In Smartsheet, sheets, reports, dashboards and workspaces each have an owner. A System Admin can transfer all of a user's items to another person from the Admin Center, on Pro, Business and Enterprise plans. The transfer moves everything that user owns at once; you cannot pick single items. The new owner must be an active paid member.

Smartsheet has changed what happens when a user is removed. Their items now pass to the plan instead of being switched off, and stay active. Smartsheet also notes that a removed user can keep access to those sheets until a System Admin transfers ownership and removes their sharing. So removal on its own is not a handover. If you are not sure what the leaver owned, the Admin Center has a page listing abandoned items.

**API tokens.** Deactivating a Smartsheet user revokes every API access token they generated. Any integration built on their token stops on that day. Find these integrations before the account is touched.

**Workflows and forms.** Some automated workflow actions depend on a person. A workflow that generates documents stops if the person who created the mapping is unshared from the sheet. If a sheet owner stops being a paid user, conditional logic on that sheet's forms stops working. Smartsheet's advice is to make someone else in the organisation the owner.

## Smartsheet: how to plan the undo and the safe copy

Smartsheet's ways back are spread across several features, each with limits.

1. **Cell history** shows past values of a cell, including formulas.
2. **The activity log** lists sheet changes, for Business and Enterprise users. Owners and admins can request a sheet snapshot from a point in time.
3. **Backups**, one-off or weekly, are available on Business and Enterprise plans. They hold sheet data, comments and attachments, but not reports, dashboards, formulas, workflows or cross-sheet references.

That last point is the one to plan around. A backup gives you the data back, not the logic. The manual has to hold the formulas, workflows and report definitions, because no backup will.

For a safe copy, Save as New lets you choose what to carry over, including automations. Smartsheet notes that copied move and copy row actions can still target the original destination sheet, and that some actions, such as notifications and document generation, are not copied.

## Why the copy needs checking before you test on it

Both platforms share the same trap: a copy that still talks to live. An Airtable script with hard-coded IDs, or a Smartsheet copy-row rule pointed at the original sheet, turns a test into a live change.

We have seen the same thing on Quickbase. When our seat made its own copy of a live app to test a feature, the copy step found webhooks in the copied app still pointing at live tables. They stayed switched off, and "never activate them" went into the task notes. Since then, every copy is checked against live, and every outbound link is checked, before any test runs on it. The method is the same on Airtable and Smartsheet: list every script, rule and integration in the copy, and confirm where each one writes.

The other habit that carries across platforms is capturing how the expert checks a change, not only what the app contains.

{{proof:uc8-engineer-skill}}

That is the step most knowledge transfer from a leaving employee skips. Our [expert knowledge capture](/solutions/expert-knowledge-capture) page describes how we turn a person's checks into a step anyone can run.

## Who runs the Airtable or Smartsheet app after the handover?

Once the handover is done, someone still has to make the weekly changes. You can hire or train a new admin, bring in an Airtable consultant or Smartsheet consultant for a project, or hand the seat to a managed service. A consultant is a good fit for a rebuild. The weekly running then comes back to you.

Our [operations seat](/solutions/operations-seat) is the managed option. AI agents do the work, every change has a log and an undo note, and a person on your side approves anything that matters. To be clear again: our live seat today runs a Quickbase app. For Airtable and Smartsheet, we map your app first and tell you what we found before we commit to running it. You can read how a change moves through the seat on [how we work](/how-we-work).

Not sure who should run your Airtable or Smartsheet app after the handover? [Book a call](/solutions/operations-seat) for a free handover check: a short call and a written risk list, with no access to your systems.

## FAQ

### Our Airtable workspace owner left. Can we get ownership back?

On Business and Enterprise Scale plans, an admin can grant owner rights to an active collaborator from the admin panel. On Free and Team plans, Airtable says its support team cannot add or remove owners, so the former owner usually has to log back in and add a new one. This is why ownership should move before the last day.

### What happens to Smartsheet sheets when the owner leaves?

When a user is removed, Smartsheet now passes their items to the plan, so the sheets stay active. A System Admin should still transfer ownership to an active paid member and remove the leaver's sharing. Check the abandoned items list in the Admin Center to see everything they owned.

### Do Airtable automations stop when the person who built them leaves?

Native Airtable automation steps should keep running. Steps that connect to an outside service through the leaver's own account can fail and need re-pointing. Scripts and integrations using the leaver's personal access token lose access once they are removed from the base.

### Is a Smartsheet backup enough to undo a mistake?

Not on its own. Smartsheet backups hold sheet data, comments and attachments, but not formulas, workflows, reports or dashboards. Pair backups with cell history and a written manual of the app's logic.

### Do we need an Airtable expert for hire or a Smartsheet consultant for the handover?

Not necessarily. Your own team can run the method in this article. Bring in help for a rebuild, or a managed seat if you need someone to run the app every week.

<!-- LINKEDIN
When an Airtable or Smartsheet admin leaves, most teams worry about documentation. The thing that breaks first is usually smaller: an integration running on the leaver's own account.

In Airtable, a personal access token only reaches a base while its creator is still a collaborator. In Smartsheet, deactivating a user revokes every API token they generated. Either way, the sync to your finance system can stop on their last day, and nobody notices until a number looks wrong.

The second trap is the "safe copy". In Airtable, a script in a duplicated base keeps the IDs typed into its code, so it can quietly write to the original. In Smartsheet, copied row rules can still target the original sheet. We have seen the same thing on Quickbase: a test copy whose webhooks still pointed at live tables. Check where every rule in a copy writes before you test on it.

I wrote up a handover plan for both platforms, with a side-by-side table of what to check in each.

https://www.exponentos.com/blog/airtable-smartsheet-admin-leaving
-->
<!-- SOURCES
https://support.airtable.com/articles/4729571682-transferring-airtable-workspace-base-and-interface-ownership-before-leaving-a-company-or-organization : multiple owners recommended; single owner must transfer before leaving; owner cannot be changed on Free plan
https://support.airtable.com/docs/transferring-ownership-in-airtable : admin panel can grant owner on Business/Enterprise Scale; support cannot add/remove owners on Free/Team
https://support.airtable.com/articles/9934989703-creating-personal-access-tokens : PAT requires user to be a collaborator on the base
https://support.airtable.com/articles/6811769763-third-party-integrations-via-oauth-overview : token loses access when user removed as collaborator
https://support.airtable.com/articles/7043107100-service-accounts-overview : service accounts keep integrations working after a user departs
https://support.airtable.com/articles/6756755850-troubleshooting-airtable-automations : native automations not tied to user credentials; integrated steps fail when owner deactivated; failure alerts to deactivated owner until toggled
https://support.airtable.com/articles/4255096925-managing-and-sharing-airtable-interfaces : interfaces cannot be duplicated into another base
https://support.airtable.com/articles/3516802427-record-level-revision-history-in-airtable : revision history retention by plan (Free 2 weeks, Team 1 year, Business 2 years, Enterprise Scale 3 years)
https://support.airtable.com/articles/2163132802-taking-and-restoring-snapshots-in-airtable : restoring a snapshot creates a new base, new base ID, no revision history, cannot overwrite
https://support.airtable.com/articles/7403739720-creating-and-managing-airtable-bases : duplicated base: interfaces and automations copied; scripts keep hard-coded IDs and write the original base; syncs do not carry over
https://support.airtable.com/articles/3301981644-app-sandbox-in-airtable : app sandbox on Business and Enterprise Scale; review and apply structural changes to production
https://help.smartsheet.com/articles/2482643-nondestructive-transfer : System Admin transfers all owner permissions (sheets, reports, dashboards, workspaces) in Admin Center; Pro/Business/Enterprise; all items at once; recipient must be active paid member; abandoned items page
https://help.smartsheet.com/articles/2483118-asset-ownership-overview : removed user's items pass to the plan and stay active; removed user may keep access until ownership transferred and sharing removed
https://help.smartsheet.com/articles/2483484-deactivate-or-reactivate-users : deactivating a user revokes all API access tokens they generated
https://help.smartsheet.com/articles/2482642-troubleshoot-document-automation-workflows : document generation workflow stops if mapping creator unshared from sheet
https://help.smartsheet.com/articles/2482754-FAQ-Smartsheet-Forms : form conditional logic stops if sheet owner stops being a paid user; make someone in the organisation owner
https://help.smartsheet.com/articles/2483635-view-cell-history : cell history tracks values including formulas
https://help.smartsheet.com/learning-track/view-and-organize-sheet-data/track-and-view-sheet-activity : activity log for Business and Enterprise users
https://help.smartsheet.com/articles/2482574-sheet-snapshot : owners/admins on Business/Enterprise can request a sheet snapshot from the activity log
https://help.smartsheet.com/articles/506499-back-up-your-data : backups on Business/Enterprise (one-time or weekly); include data, comments, attachments; exclude reports, dashboards, formulas, workflows, cross-sheet references
https://help.smartsheet.com/articles/803778-copying-a-sheet : Save as New lets you choose components including automations
https://help.smartsheet.com/articles/1782802-copying-folders-workspaces : copied move/copy row actions target the original destination sheet
https://help.smartsheet.com/articles/2481651-generate-documents-from-sheet-data : Save as New does not copy document generation or notification actions
-->
