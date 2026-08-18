# Checklist Component Brief
For: Claude Design
Context: Redux: Camp Onboarding — Packing Challenge
Date: 9 Aug 2026

## What's new
The checklist is a session-spanning summary across both rounds (Hike, Dorm Life), not a single-context static image. It needs to be built as a real, live UI component, not a mockup screen.

## Requirements

**1. Checkbox row, not static graphic**
Each item is a row with a real checkbox/tick element, item name, and correct/checked state using the existing mint fill from the state system. This needs its own component spec.

**2. Dual-context tag chip (new element)**
Small, low-emphasis chip next to the item name, shown when an item is correct in both rounds (e.g. "Hike + Dorm Life"). Needs a default style that reads clearly against both the correct-item mint background and the "unsure about" amber callout, since decoy items get the same tag treatment when tapped as a decoy in both rounds.

**3. Two output layouts, same content**
- **Live/in-browser** — interactive, matches the rest of the app's visual language.
- **Print/PDF** — genuinely fillable checkbox PDF, not a picture of the screen. Needs its own layout treatment suited to print/download.

**4. No new item states**
Still just Default, Selected, Incorrect. Nothing here changes the state model, this is a new screen-level component, not a new state.

## Not needed for this brief
Item pool, decoy reasoning, win conditions, round sequencing, build phasing. All logic, none of it visual.

---

## Delta — 17 Aug 2026

**`ChecklistRow` needs two changes, not one.**

1. A `variant` prop — `"checkbox"` (default) and `"info"` for Nice to have and Don't need this, which render no checkbox at all.
2. A description slot — Nice to have, Don't need this and Important each carry a per-item explanation line; Must have doesn't. The component needs somewhere for that text regardless of variant.

Reuse over redesign: one component with two variants, not a second component.

**Section order, live and print/PDF, identical:** Must have → Nice to have → Don't need this → Important → footer disclaimer → camper name field → download button.

**Dual-context tag chip logic unchanged** — still applies only within Must have (Rucksack, Trainers).

**Camper name field:** visible label, not placeholder-only, per the Decisions Log requirement. Gates the download button, which stays disabled until the field holds a value. Feeds the name into the PDF as the personalisation point.

**Print/PDF layout is in scope**, mirroring the live screen structure exactly. `pdf-lib` to be added as a build step.

### Amendment 2 — 17 Aug 2026

**Tick-state removed entirely.** Must have's checkbox no longer reads session data. There is
no performance logic left anywhere in the checklist: `buildChecklist` takes no arguments and
is a pure function of the item pool. Every checkbox starts empty and interactive, on screen
and in the PDF.

**Fourth section: Important**, for items handled separately from the packing bag. Currently
Passport only.

**Print/PDF built** with `pdf-lib`. Real AcroForm checkboxes, A4, personalised title, set in
embedded **Inter** via `@pdf-lib/fontkit` — the same cut the screen uses, converted from the
project's own `@fontsource/inter` woff2 files. PDF/UA tagging deliberately not attempted —
see the Decisions Log exception.
