---
title: "Google Sheets Automation for Small Business: A Practical Start"
description: "Automate lead alerts and follow-up reminders with Google Sheets and Apps Script before you buy new software. Covers setup, limits, and when to stop."
pubDate: 2026-12-20
category: "Tools"
primaryKeyword: "google sheets automation for small business"
serviceLink: "/services/automation"
serviceLabel: "AI workflow automation"
---

**Short answer:** Google Sheets can handle a lead list, a follow-up tracker, and a set of email alerts for a small business, with no monthly software bill. Connect a Google Form to a sheet, add a small Apps Script that sends an alert on each new row, and set a daily trigger for reminders. Move to a proper CRM once several people edit the same data at once, or once the sheet holds sensitive records you need to audit.

Plenty of small businesses run on a spreadsheet, and that's fine. The problem starts when the spreadsheet is the only thing standing between a customer and a missed reply. Sheets can help with that, if you set it up with a few rules.

## When a spreadsheet is enough

A sheet works well when:

- Only two or three people edit it.
- The data is simple: names, dates, amounts, a status column.
- The workflow is linear: new, contacted, quoted, booked, closed.
- You can afford a few minutes of setup and occasional checking.

It starts to strain when several people need to see different views, when you need to record who changed what, or when you're handling health, financial, or identity information that needs tighter access control.

## Step 1: Connect a form to a sheet

Create a Google Form with the questions a lead needs to answer: name, phone, email, service needed, and preferred time. In the Responses tab, choose the green Sheets icon. Google creates a linked spreadsheet, and every submission adds a new row.

Add a column called **Status** at the end. Set its default value to "New" through a formula or a dropdown. That one column is what makes the rest of the system work, because it shows what still needs attention.

## Step 2: Send an alert for each new lead

In the spreadsheet, open **Extensions, then Apps Script**. Replace the default code with this:

```javascript
function sendNewLeadAlert(e) {
  const name = e.namedValues['Name'][0];
  const phone = e.namedValues['Phone'][0];
  const service = e.namedValues['Service needed'][0];

  MailApp.sendEmail(
    'owner@yourbusiness.example',
    'New lead: ' + name,
    'Service: ' + service + '\nPhone: ' + phone
  );
}
```

Match the names in quotes to your form's question titles, since the script reads them by name. Then open the clock icon for **Triggers**, add a trigger for `sendNewLeadAlert`, choose **From spreadsheet**, and pick **On form submit**. Google will ask you to authorize the script the first time. Use an account you control.

Submit a test entry to confirm the email arrives. If it doesn't, check the Executions log in Apps Script, which shows the error.

## Step 3: Add a daily reminder for stale leads

A second script can check the sheet every morning and email you any lead that has been "New" for more than a day. The logic is a loop over the rows, a date comparison, and one summary email. Keep it short. A reminder that lists three names is more useful than a report nobody reads.

Set this one on a **Time-driven** trigger, daily, early in the morning. Avoid running it every few minutes. Apps Script has daily quotas for how many emails you can send and how long scripts can run, and Google changes those numbers over time. Check the [current Apps Script quotas page](https://developers.google.com/apps-script/guides/services/quotas) before you rely on a high-volume setup, and note that consumer and Workspace accounts get different limits.

## Keeping the sheet safe

A sheet full of customer names and phone numbers is personal information. Under BC's private sector privacy law, you need a reason to collect it, you need to protect it, and you need to limit who can see it.

- **Share with named people, not "anyone with the link."** This is the most common mistake.
- **Use the least access.** Viewers can read, editors can change. Most staff need less than editor access.
- **Keep sensitive fields out.** Don't store payment card numbers or government ID in a sheet.
- **Remove old data.** Archive leads you no longer need, on a schedule you write down.

## When to stop and move to a CRM

Watch for these signs that the spreadsheet has outgrown its job:

1. Two people are overwriting each other's rows.
2. You need to know who changed a status and when.
3. You're using the sheet to send marketing emails to hundreds of people.
4. You're handing out access to contractors and can't keep track of it.
5. Missed follow-ups are still happening even with alerts in place.

At that point, a CRM or a small database is the right tool. A good sheet makes that move easier, because the columns already describe the workflow.

## Common questions

**Is Google Sheets automation the same as AI automation?**
Not exactly. The scripts here are rules: when X happens, do Y. They don't make decisions. That's often what a small business needs, and it's cheaper to run and easier to explain.

**Do I need to know how to code?**
You need to be comfortable copying a script, changing a few names, and reading an error message. If that sounds like too much, a no-code tool can do the same job with a visual builder.

**Will this break if someone renames a column?**
Yes. The script reads columns by their title, so renaming a question on the form can break the alert. Note that when you change the form, and test the alert afterward.

## What we checked

- [Google Apps Script quotas documentation](https://developers.google.com/apps-script/guides/services/quotas) for the existence of daily email and runtime limits. We didn't quote specific numbers, because Google lists different values for consumer and Workspace accounts and updates them.
- The form-submit trigger and the `namedValues` field of the event object, as described in the Apps Script reference. Test the script on a copy of your sheet before you rely on it.
