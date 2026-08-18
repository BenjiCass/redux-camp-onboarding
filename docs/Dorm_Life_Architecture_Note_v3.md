# Dorm Life Context — Architecture Note (v3)
**Redux: Camp Onboarding — Packing Challenge**
Status: **Signed off** — 12 Aug 2026
Supersedes: v2, drafted 9 Aug 2026, superseded without separate sign-off (see Change log below)

## Session context (added in v2)
Dorm Life is Round 2 of one linked session, following directly from Hike (Round 1). The suitcase UI resets to Default at the start of this round, no state carries over from Round 1, including for Rucksack and Trainers which were also correct there. No transition screen, the postcard carries the shift.

## Source
Same shared item pool as Hike: Rucksack, Hairdryer, Passport, Swimsuits, Tent, Hat & Gloves, Pets, Raincoat, Trainers, Adaptor/Charger. Pool is fixed, correctness is context-specific. Confirmed via the `BG-dormlife_A` and `BG-dormlife_B` frames in the Figma file.

## Premise
Postcard sets the scene: camper is settling into their dorm room and starting language classes, needs to work out what everyday essentials to pack for daily camp living, not for an activity or the weather.

## Correct set (4 items)

| Item | Why it's correct |
|---|---|
| Rucksack | Carries books and supplies to language class every day, same object as Hike, different job. |
| Adaptor/Charger | The dorm room has power. The one context where charging a device is actually true, direct flip from its Hike decoy role. |
| Hairdryer | Daily getting-ready routine in a shared dorm bathroom. Flip from Hike, where it was the weakest decoy. |
| Trainers | Comfortable everyday footwear for getting around camp and to class. Correct in both contexts, different reasoning each time (trail grip vs everyday wear). |

## Decoy set (6 items)

| Item | Why it's tempting, not just wrong |
|---|---|
| Passport | Same "travel = passport" instinct. Wrong here because it's checked in and kept safe once camp starts. |
| Tent | "You've got a dorm room already, no need to build your own shelter." |
| Hat & Gloves | Outdoor mountain-activity gear. The dorm is heated, the room does that job. |
| Raincoat | Same logic as Hat & Gloves: outdoor weather gear, no function indoors. |
| Swimsuits | True about camp in general, wrong for this specific day. "Swim days are their own thing, this is about your room and your classes." |
| Pets | Same reasoning as Hike, reused as-is. "Pets need somewhere safe while you're settling in." |

## State model
Inherited unchanged from Hike: same three-state components, same order-independence within the round.

**Reset behaviour (added in v2):** suitcase UI resets to Default at the start of this round. Round 1's results are already recorded and are not affected by this reset, only the visible pool for Round 2 starts fresh. This is deliberate: the point is testing recognition for this scenario, not carrying over items already packed.

**Decoy tracking:** tracked in the background for this round, non-penalising, no cap on attempts.

## Win condition
Round 2 complete when Rucksack, Adaptor/Charger, Hairdryer, and Trainers have all reached Selected state within this round. Order irrelevant, decoy drops irrelevant to completion.

## Contribution to combined checklist (added in v2)
Round 2 contributes Rucksack, Adaptor/Charger, Hairdryer, Trainers to the final deduped list. Rucksack and Trainers carry a "Hike + Dorm Life" tag, having already appeared from Round 1. Decoys dragged into the suitcase in this round feed the deduped "items you weren't sure about" section, tagged the same way if also dragged in Round 1.

---

## Change log
- **v3 (12 Aug 2026):** terminology pass, tap language replaced with drag-and-drop language throughout (Win condition, Contribution to combined checklist), matching the confirmed drag-and-drop mechanic. No change to item pool, correct set, decoy set, or win condition logic. Signed off 12 Aug 2026.
- **v2 (9 Aug 2026):** added Session context and Contribution to combined checklist sections, added explicit reset-behaviour note. Correct set, decoy set, and win condition unchanged from v1.
- **v1 (8 Aug 2026):** initial sign-off, written as a self-contained context spec.
