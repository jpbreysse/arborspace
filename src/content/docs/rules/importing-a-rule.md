---
title: Importing a rule
description: Create a rule from JSON, see it fire on a gas turbine, and check that bad rules are refused.
audience: Analysts
order: 2
---

This page walks through a complete example: you import a rule, make it fire, then check that the import refuses rules that are wrong. It takes about ten minutes. For what each part of a rule means, see [Writing a rule](/docs/rules/writing-a-rule).

You need the admin role: the import screen is on the **Domain** page (`/domain`), which only administrators can open.

## The example rule

Gas turbines wear faster when they start and stop often. Past a certain number of starts, the maintenance intervals should be reviewed against the manufacturer’s cycling limits. The rule below turns that check into a finding:

> When `starts_count` changes and `starts_count` >= 5000 → propose `frequent_starts_review`.

It applies only to the `TURBINE-GAS` class, and the finding type it produces does not exist yet: the rule creates it.

## 1. Import the rule

On the **Domain** page, go to the **Import rule (JSON)** section and paste:

```json
{
  "id": "R-gt-starts-high",
  "version": 1,
  "enforcement": "reasoning",
  "severity": "high",
  "class_code": "TURBINE-GAS",
  "domain": "gas-turbine",
  "domain_version": 1,
  "definition": {
    "trigger": { "event": "record_updated", "entity": "asset",
                 "condition": "record.class = 'TURBINE-GAS' AND field_changed = 'starts_count'" },
    "query": { "plain": "The gas turbine whose starts count is at or above 5000.",
               "predicates": ["asset.starts_count >= 5000"] },
    "action": { "kind": "derive", "finding_type": "frequent_starts_review",
                "plain": "Derive a finding — cycling duty this high calls for a maintenance-interval review." }
  },
  "finding_type": {
    "description": "Starts count at or above 5000 — cycling duty review.",
    "guidance": "Review the maintenance intervals against the OEM cycling limits.",
    "default_severity": "high",
    "title_template": "Frequent starts review for {tag} ({starts_count} starts)",
    "required_fields": ["title"]
  }
}
```

The `finding_type` block is what creates the new type of finding. Without it, the import would refuse a rule that produces a type missing from the vocabulary.

Click **Preview**. Nothing is saved yet. You should see:

- the rule in one sentence: *When starts_count changes and starts_count >= 5000 → propose 'frequent_starts_review'*;
- a purple note: *Will create finding type frequent_starts_review*;
- the normalised version of the rule, as it will be stored.

Then click **Import**. The rule appears at once under **Active rules**, and the new type appears in the vocabulary at the bottom of the page.

## 2. Make it fire

Open a gas turbine. In the demo data, use `ALDER-B1-GT1` or `ALDER-B1-GT2`, the two gas turbines of [Alder Creek](/docs/getting-started/the-example). In the **Operations** group, set **Starts count** to `6200` and save.

A few seconds later, a purple proposal appears in the Inbox: *Frequent starts review for ALDER-B1-GT2 (6200 starts)*, with severity `high`. You can accept or reject it.

Two more things to try:

- **No duplicate.** Change the count to `6300`. No second proposal appears: the pending one is updated instead.
- **Below the threshold.** A value under 5000 triggers nothing.

## 3. Check that bad rules are refused

This step is optional and changes nothing: every check happens at **Preview**, before anything is saved.

| Change in the JSON | What Preview answers |
|---|---|
| Set `default_severity` to `"major"` | Refused: `major` is not a severity. The accepted values are `low`, `medium`, `high` and `critical`. |
| After the import, change `5000` to `4000` and leave `version` as it is | Refused with a 409: a rule cannot change under the same version. Set `"version": 2` and the preview goes through. |
| Set `event` to `"bizarre"` and `enforcement` to `"transaction"` | Refused: the rule cannot be interpreted. |

The second check is what guarantees that a finding always says exactly which version of a rule produced it.

## 4. Clean up

Reject the test proposal in the Inbox, or accept it if the rule suits you: it is a legitimate rule.

There is no screen yet to deactivate an imported rule. Importing the same rule again reactivates it, but deactivating it is currently done by an administrator, directly in the database. If you want to remove `R-gt-starts-high` after the test, ask your administrator.
