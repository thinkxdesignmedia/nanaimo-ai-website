---
title: "AI for Property Maintenance Requests"
description: "Use AI to sort and log tenant repair requests without breaking BC's emergency repair rules. Emergencies stay on the phone. Routine repairs go in writing."
pubDate: 2026-12-22
category: "Professional Services"
primaryKeyword: "property maintenance requests AI"
serviceLink: "/services/automation"
serviceLabel: "AI workflow automation"
faq:
  - question: "Can a tenant report an emergency repair through an online form?"
    answer: "Not on its own. Under section 33 of the Residential Tenancy Act, a tenant can arrange an emergency repair only after at least two phone attempts to the emergency contact and a reasonable wait for the landlord to act. A form can log the problem, but it doesn't replace those calls. Post the emergency number where tenants can see it, because the landlord has to keep it posted."
  - question: "Do regular repair requests have to be in writing?"
    answer: "The BC government's repairs page says tenants must request regular repairs in writing. A form or email works as long as it leaves a record with a date and time. If the repair isn't made, the tenant can apply for dispute resolution."
  - question: "Who pays when a tenant arranges an emergency repair?"
    answer: "If the landlord or emergency contact can't be reached and the section 33 conditions are met, the landlord must reimburse the tenant. The tenant has to give a written account and receipts. The Act also sets exceptions, such as a tenant who acts before the conditions are met, so read section 33 before you decide a claim."
  - question: "Can AI decide whether a repair is an emergency?"
    answer: "It can flag words like leak or no heat so a person reviews them sooner. It shouldn't make the final call. The Act's test asks whether a repair is urgent and needed for health, safety, or protecting property, and a person has to judge that."
---

**Short answer:** Let AI sort and log tenant repair requests, but keep emergencies on the phone. Under BC's Residential Tenancy Act, a tenant can arrange an emergency repair only after at least two phone attempts to the emergency contact. A form can't replace those calls. Routine repairs can come in through a written form, and a person decides what counts as urgent.

Most property managers handle maintenance through a mix of texts, voicemails, emails and calls to a technician's cell. The requests are real, but the record is thin. When a dispute comes up later, nobody can show what was reported, when, or what was done. A simple intake setup fixes most of that. It also needs to respect the difference between an emergency and a regular repair, because the Act treats them differently.

## Start with the two routes

The BC government's repairs page says a repair counts as an emergency only if it meets all of three conditions. It has to be urgent. It has to be necessary for the health or safety of people, or to protect property. And it has to be one of the kinds of repair the Act lists. Anything that doesn't meet all three is a regular repair.

Regular repairs must be requested in writing. Emergencies go to the emergency contact by phone first. A single generic form that sends both to the same inbox is how a tenant ends up waiting overnight for a leak that needed a call.

## What section 33 requires your system to respect

Section 33 of the Act sets three rules that any routing system has to follow:

- **The emergency number is posted.** The landlord must post and maintain the name and phone number of the emergency contact where it's easy to see (s. 33(2)).
- **Two calls come first.** A tenant may have emergency repairs made only after at least two attempts to telephone the emergency contact, and after giving the landlord reasonable time to make the repairs (s. 33(3)).
- **Reimbursement needs paperwork.** To claim back emergency repair costs, the tenant gives the landlord a written account and a receipt for each amount (s. 33(5)).

The telephone attempts are the rule that matters most for your intake design. The Act names telephone calls, so a form submission doesn't satisfy that step. A form can record the problem, but the tenant still has to make the calls.

## A routing setup that fits the Act

| Request | How it arrives | First action | Who decides |
|---|---|---|---|
| Emergency: meets all three conditions | Phone to the posted emergency contact, logged in the form | On-call person calls back and dispatches | A person, during the call |
| Urgent, but not an emergency | Written form or email | Suggested: confirm within one business day | Coordinator |
| Routine | Written form or tenant portal | Scheduled in the next maintenance run | Coordinator |

Keep the table visible to staff. The most common error isn't a wrong label on a request. It's a tenant who never got the right number.

## Where automation earns its place

Good jobs for automation:

- Turning each form submission into a time-stamped record with the unit, the category, and any photos.
- Sending the tenant an acknowledgment that says what happens next. Only promise a response time you can keep. For a sense of how quickly a first reply matters, see [our post on speed to lead](/resources/speed-to-lead-website-forms/).
- Sending a phone alert to the on-call person when a request contains words like "leak," "no heat," or "smell gas." The alert is a prompt for a person, not a diagnosis.
- Showing a line on the form that says to call 911 for immediate danger.
- Reminding the coordinator about written requests that haven't been answered.

Jobs to keep with a person:

- Deciding whether a problem is an emergency.
- Deciding who caused damage. The Act makes a tenant responsible for damage they or their guests cause, and says a tenant doesn't have to repair reasonable wear and tear (s. 32(3) and (4)). That's a judgment, and it should be recorded by a person.
- Approving reimbursement claims.

## An example

This is an example, not a real client. Suppose a three-person office manages 40 units. It sets up one intake form with three categories, a phone alert for the emergency words, and the emergency number printed in every unit's welcome package. The coordinator reviews written requests each morning. The form saves retyping, and the process still follows the Act. It doesn't speed up a repair the Act makes conditional.

## Where this goes wrong

- **The form quietly becomes the emergency route.** The emergency number is removed from the notice, or changes when a contractor leaves, and nobody updates the form. Check the posted number every quarter, and whenever staff change.
- **Automatic replies promise more than you can deliver.** "A technician will be at your door within the hour" is a promise you'll break on the first busy night.
- **The classifier makes the decisions.** If an AI tool labels a request as tenant damage, that label can drive a deduction or a dispute. Let it tag, and have a person write the decision on the file.
- **Tenant photos and details sit in a shared folder for years.** Property managers that handle tenant information generally fall under BC's private-sector privacy law, PIPA, which asks you to limit what you collect and protect what you keep. Set a retention period and write it down. The BC government's guide on protecting personal information is a good starting point.
- **The rules change.** The repairs page was last updated on December 14, 2026, and the Act was current to December 15, 2026. Check both again before you change your process.

## What to do this week

- [ ] Find the emergency contact notice in every unit, and call the number to confirm it reaches someone.
- [ ] Write the three emergency conditions on a card for staff, using the wording from the repairs page.
- [ ] Set up a form with three categories: emergency (call first), urgent, and routine.
- [ ] Add a line to the form: "For an emergency, call the number on your notice. Call 911 for immediate danger."
- [ ] Keep a timestamp on every written request, and check the log each morning.
- [ ] Have a lawyer or the Residential Tenancy Branch look over your form wording if you manage a large portfolio.
- [ ] Write down who on your team may use the tenant data and who may not. Our [AI policy template](/resources/ai-policy-small-business/) covers the basics.

If you'd like a second look at your intake process, [book a free audit](/contact/). We'll tell you what's worth automating and what should stay with your team.

## Sources and last checked

Last checked: December 22, 2026.

- BC Government, [Repairs and maintenance](https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies/during-a-tenancy/repairs-and-maintenance). Last updated December 14, 2026.
- BC Laws, [Residential Tenancy Act, sections 32 and 33](https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/02078_01). Current to December 15, 2026.
- BC Government, [Protect personal information](https://www2.gov.bc.ca/gov/content/employment-business/business/managing-a-business/running-a-business/protect-personal-information).
