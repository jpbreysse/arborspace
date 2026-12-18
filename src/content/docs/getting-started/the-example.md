---
title: The example used in this documentation
description: A fictional gas-fired power plant, Alder Creek, used throughout the docs so every step can be tried on the same assets.
audience: Everyone
order: 0
---

Rules, links and findings are easier to understand on real equipment than in the abstract. So this documentation follows one example from page to page: a power plant called Alder Creek.

Alder Creek does not exist. Its name, its equipment, its manufacturers and its figures are all fictional. It looks like a real plant on purpose, so that the checks you try on it are the ones you would make on a real one.

## The plant

Alder Creek is a combined-cycle gas plant in a 2x1 configuration:

- **two gas turbines** burn the gas and drive their generators;
- the hot exhaust of each gas turbine goes through a **heat recovery steam generator**, which produces steam;
- that steam drives **one steam turbine**, which produces more power from the same fuel.

“2x1” means two gas turbines for one steam turbine.

## What you will find in ArborSpace

| What | In the example |
|---|---|
| Assets | The plant and its equipment. The gas turbines are `ALDER-B1-GT1` and `ALDER-B1-GT2`, in the `TURBINE-GAS` class. |
| Operating data | Fields such as the number of starts, in the **Operations** group of each turbine. |
| Maintenance | Maintenance activities, triggered either by operating hours or by a number of starts. |
| Performance | The plant’s output and heat rate. |

## Why a power plant

A power plant is a good test for ArborSpace. It is an asset that buyers, lenders and engineers have to judge without operating it, from data that is incomplete and sometimes contradictory. Its equipment wears according to how it is run: a gas turbine that starts and stops often ages faster than one that runs continuously. These are exactly the checks that rules are made for.

## Where the example appears

- [Importing a rule](/docs/rules/importing-a-rule): a rule that flags a gas turbine with too many starts, tried on `ALDER-B1-GT2`.

If you have access to a demo environment, you can open the same assets and try each step yourself.
