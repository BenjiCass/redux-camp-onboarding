# Hike Context — Architecture Note (v3)
**Redux: Camp Onboarding — Packing Challenge**
Status: **Signed off** — 12 Aug 2026
Supersedes: v2, drafted 9 Aug 2026, superseded without separate sign-off (see Change log below)

## Session context (added in v2)
The build is one linked session, not two independent demos. Flow: postcard (hike) → pack → feedback → postcard (dorm life) → pack → feedback → one combined checklist. Hike is Round 1. No transition screen between rounds, the postcard itself carries the shift in context. This section is otherwise unchanged from v2.

## Source
Item pool pulled directly from Figma: `PackingChallenge_V2_Branching_System`. Ten shared item components (Rucksack, Hairdryer, Passport, Swimsuits, Tent, Hat & Gloves, Pets, Raincoat, Trainers, Adaptor/Charger), each built in three states — Default, Selected, Incorrect. Correctness is context-specific; the pool itself is fixed.

## Premise
Postcard sets the scene: camper is told tomorrow's activity is a day hike, and needs to pack the suitcase for it. No mascot, no narrator.

## Correct set (4 items)

| Item | Why it's correct |
|---|---|
| Rucksack | Carries everything else, functionally required for any activity. |
| Hat & Gloves | Mountain temperature drop, even in summer. Understand-level: why layers matter. |
| Raincoat | Alpine weather is unpredictable. Same Understand-level logic. |
| Trainers | Sturdy, closed footwear for trail conditions. Doing the job of "hiking boots," which isn't a separate item in the pool. |

## Decoy set (6 items)

| Item | Why it's tempting, not just wrong |
|---|---|
| Passport | "Travel = passport" instinct. True in general, wrong for this specific activity. |
| Adaptor/Charger | Real kid-logic ("I need to charge my phone"). Wrong: no power on a trail, point of the activity is being off-screen. |
| Swimsuits | True about camp in general, wrong for this specific day. Teaches "check today's plan, not your general idea of what camp involves." |
| Hairdryer | Pack-weight logic. You carry your own rucksack on the trail, bulky non-essentials get left behind. |
| Pets | Very plausible to a 9–11 year old. "Pets need to stay somewhere safe while you're out exploring." |
| Tent | Day hike, camp is home base tonight. "You're back before dark, no need to carry a whole tent." |

## State model
Three-state components: Default, Selected (dragged into the suitcase correctly, locks in for this round), Incorrect (dragged into the suitcase incorrectly, shows rejection copy, bounces back to Default, transient, can be retried). Order-independent within the round.

**Reset behaviour (added in v2):** at the start of Round 2 (Dorm Life), the suitcase UI resets to Default for all items, including Rucksack and Trainers which are also correct in Round 2. This is deliberate: the learning objective is recognising what's needed per scenario, not inventory carry-over. Round 1's outcome is still recorded in session data for the combined checklist, the reset only affects the visible suitcase state.

**Decoy tracking:** tracked in the background per round for the combined checklist, non-penalising, no cap on attempts.

## Win condition
Round 1 complete when Rucksack, Hat & Gloves, Raincoat, and Trainers have all reached Selected state within this round. Order irrelevant, decoy drops irrelevant to completion.

## Contribution to combined checklist (added in v2)
Round 1 contributes Rucksack, Hat & Gloves, Raincoat, Trainers to the final deduped list. Rucksack and Trainers carry a "Hike + Dorm Life" tag if also achieved in Round 2. Any decoys dragged into the suitcase in this round feed the deduped "items you weren't sure about" section, tagged the same way if also dragged in Round 2.

---

## Change log
- **v3 (12 Aug 2026):** terminology pass, tap language replaced with drag-and-drop language throughout (State model, Win condition, Contribution to combined checklist), matching the confirmed drag-and-drop mechanic. No change to item pool, correct set, decoy set, or win condition logic. Signed off 12 Aug 2026.
- **v2 (9 Aug 2026):** added Session context and Contribution to combined checklist sections, added explicit reset-behaviour note. Correct set, decoy set, and win condition unchanged from v1.
- **v1 (8 Aug 2026):** initial sign-off, written as a self-contained context spec.
