# Packing Challenge — Copy Set (v2)
**Redux: Camp Onboarding**
Status: **Locked** — 15 Aug 2026
Extends: `Copy_Set_v1.md`

## Relationship to v1

v1 remains the source of truth for **postcard copy**, **item feedback copy** (every item ×
context), and the **round-complete lines** added under sign-off on 14 Aug. None of it is
restated here, so there is only ever one copy of those strings to keep correct.

v2 supersedes v1 **only** for the strings listed below. v1's 12 Aug sign-off log recorded
checklist screen copy as out of scope for that pass; this version closes that gap.

---

## Checklist screen copy

**Screen heading:** What to pack for camp

### Superseded 17 Aug 2026

The two-section model locked on 15 Aug is replaced by the three-section structure below.
Recorded rather than silently overwritten:

| Position | Locked 15 Aug | Now |
|---|---|---|
| Packed-items section heading | `Items you packed` | `Must have` |
| Second section heading | `Items you weren't sure about` | split into `Nice to have`, `Don't need this` and `Important` |

The screen heading is unchanged.

### Four sections, locked 17 Aug 2026

**Must have** — *Pack these for camp.*

- Rucksack *(dual-context chip)*
- Hat & Gloves
- Raincoat
- Trainers *(dual-context chip)*
- Adaptor/Charger
- Hairdryer

**Nice to have** — *Good for camp in general, just not for these two days.*

- Swimsuits — Good for camp. Not needed for the hike or your dorm days.

**Don't need this** — *Not needed for camp at all.*

- Pets — Pets need to stay safely at home while you're at camp.
- Tent — You're staying in a dorm room, no tent needed.

**Important** — *Pack this separately.*

- Passport — Keep this in your hand luggage, not this bag.

**Footer** — standard body weight, no icon, below all four sections:

> This list covers today's activities. Ask your parent for the full camp packing list.

**Name field label:** Your name

`(Hike + Dorm Life)` renders as the `DualContextChip` component, not literal parenthetical
text. Row order in the two informational sections follows this block, not pool order — those
lists are authored rather than derived.

### Deviation from the v1 copywriting principles, noted not corrected

v1 sets reason clauses under 12 words and no idioms. Two lines here run longer or lean
idiomatic — the Swimsuits line and the footer. Both were authored and locked by Ben on
17 Aug 2026 with that trade-off visible, the same way the round-complete line was. Recorded
here so the principles and the copy don't silently disagree.

### What these replace

| Position | Was (build-time gap-fill) | Now (locked) |
|---|---|---|
| Screen heading | `Your packing list` | `What to pack for camp` |
| Packed-items section heading | `Packed` | `Items you packed` |

Both previous strings were written at build time to get Phase 4 on screen, not drawn from any
signed-off source. They were logged as an open item on 15 Aug 2026 for exactly this reason.

---

## Still unlocked on this screen

Two strings on the checklist screen remain outside any signed-off copy source:

- **`Download checklist`** — the amber action's label. Taken from the BUILD_BRIEF's own wording
  for that action rather than from a copy set, so it has provenance but no sign-off. Sits with
  the other button labels (`Let's pack`, `Check my bag`) in `Open_Items.md` item 1a.
- **`PDF export lands in Phase 5.`** — a build marker under the download button, not
  camper-facing copy. It is removed when Phase 5 lands and needs no sign-off.

---

## Change log

- **v2 (15 Aug 2026):** added checklist screen copy — screen heading and packed-items section
  heading — locked by Ben. Extends rather than replaces v1: postcard copy, item feedback copy
  and the round-complete lines all stay in v1 and are unchanged. Closes the checklist-copy gap
  that v1's sign-off log item 4 explicitly left open.

### Amendment 2 — 17 Aug 2026

Passport moved out of Don't need this into its own **Important** section ("Pack this
separately."), giving four sections rather than three. Membership is now 6 / 1 / 2 / 1.
Item copy is unchanged; only the section it sits under changed.
