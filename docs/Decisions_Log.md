# Decisions Log
**Redux: Camp Onboarding — Packing Challenge**
Status: Consolidated for build handoff — 12 Aug 2026
This is a cleaned consolidation of the working Decisions Log. Superseded entries removed so it stops contradicting itself. If a master copy lives elsewhere (Notion or similar), update it to match.

## Core scope
- Flagship build: Packing Challenge only, four-level journey is a documented wireframe, not built.
- Audience: 9–11 throughout, no 12–15 variant.
- Mechanic: postcard → suitcase packing challenge → personalised PDF checklist. No mascot.
- State model: order-independent combination system.
- Decoys: bounce back on incorrect drop, rejection copy specific to the item chosen, Bloom's Understand level, short/concrete/literal. No separate icon needed alongside rejection text, the item's own Incorrect-state asset already carries the visual support.
- Scope: two full contexts built, Hike and Dorm Life.
- Evidence layer: personalised PDF checklist. Item set and section membership are fixed, derived from the item pool's correctness data, not from session performance. Checkboxes start empty across every section and every screen, live and PDF, for the camper and parent to complete while actually packing, not a mirror of game performance. Personalisation is the camper's name, nothing else.
- Checklist structure: four sections, confirmed 17 Aug 2026.
  - **Must have** — deduped correct-item set (6 items), always shown, checkbox starts empty, for the family's own use while packing.
  - **Nice to have** — decoys reasonable for camp generally, wrong context. Currently: Swimsuits.
  - **Don't need this** — decoys simply not needed. Currently: Pets, Tent.
  - **Important** — items that need handling separately from the packing bag itself. Currently: Passport, hand luggage.
  - Suppression rule unchanged: any item correct in either round appears only in Must have, never in the other three sections.

- Checklist scope disclaimer: one line, standard body copy weight, no icon or warning styling, sits beneath the three sections: "This list covers today's activities. Ask your parent for the full camp packing list." Addresses the two-context prototype only covering a subset of a real camp kit list. Also a documented "decisions made" line for the case study write-up, not a gap to apologise for.
- Decoy-tap tracking (`results[round].decoys`) removed. Section membership now derives entirely from each item's fixed correctness data across the pool, not from what the camper did in a given session, so the data had nothing left to feed. Removed rather than kept dormant.
- Per-round result recording (`useSession.results`) removed, 17 Aug 2026. Checked before deleting: round completion is detected purely from item state — the win check tests the current round's `packed` set, and checklist entry is gated on `phase`/`isLastRound` — so nothing read `results` for logic. It was written on every correct drop and exported to no consumer once tick-state was dropped. The session now carries no record of what the camper did; it doesn't need one.
- Storytelling lives in the artefact, design rationale lives in the separate write-up.

## Colour system
Current and final. An earlier purple-primary candidate and a later `#8A1450` decoy correction were both superseded once the palette settled on the system below, removed here to stop the contradiction.
- Primary red `#C72C41`: solid = primary actions, outline = secondary
- Off-white `#F2F2F2`: background/neutral
- Mint `#A8D8B9`: Correct/Selected state
- Deep maroon `#4A1015`: Incorrect/Decoy state, outline/badge treatment only, never a full-surface wash
- Amber `#E6AC3B`: secondary accent, checklist download action only
- Text on mint or amber fills must be dark, never white
- Inter Bold and the existing pill-button shape carry over unchanged from Figma

## Accessibility
WCAG 2.2 AA target, applies to the Packing Challenge build. The Wide-Vision wireframe gets an annotation-consistency check only, not a full audit, it's documentation, not production.

- **Dragging Movements (SC 2.5.7): unchanged, exception stands.** 2.5.7 requires a single-pointer, non-dragging alternative; keyboard operability doesn't provide that, it satisfies a different criterion. The available remedy is `Tap_Fallback_Interaction_Spec.md` (tap-open → tap-confirm), the closest thing to a fix on file, deliberately left unbuilt in this scope. Standing decision since 12 Aug 2026, reconfirmed 17 Aug.
- **Keyboard operability (SC 2.1.1): reinstated** via `@dnd-kit`'s native `KeyboardSensor`. Tab moves focus, Space/Enter picks up and drops, arrow keys move the picked-up item across the screen toward the suitcase drop zone (one target, 120px per press). Escape cancels mid-pickup. Items expose `role="button"`, `tabindex="0"` and `aria-roledescription="draggable"`, with @dnd-kit's screen-reader instructions wired via `aria-describedby`. Physically verified 17 Aug 2026 — see the sign-off log below.
- **Target size (SC 2.5.8):** item cards and interactive controls, 24×24px CSS minimum. This is the stated reasoning behind pool-panel layout 1a over the scattered variant, confirm built dimensions hit the number.
- **Use of colour (SC 1.4.1):** satisfied, Incorrect state uses icon/motion treatment, not fill colour alone.
- **Contrast (SC 1.4.3),** checked against locked tokens on `#F2F2F2`:
  - Primary red `#C72C41`: 4.85:1, fine for bold/large button text, don't extend to small non-bold body copy without rechecking
  - Mint `#A8D8B9` with `#1a1a1a` text: 10.9:1
  - Amber `#E6AC3B` with `#1a1a1a` text: 8.6:1
  - Deep maroon `#4A1015` on `#FFEAEA` badge fill: 13.2:1
- **Labels (SC 1.3.1 / 3.3.2):** any camper name-capture field needs a real label (can be visually hidden), not placeholder text as the only identifier.
- **PDF output:** fillable checkboxes already specified in the Checklist Component Brief. Needs PDF/UA tagging and a defined reading order at build time, a fillable field isn't automatically an accessible one.
- **PDF typography:** Inter, embedded via `@pdf-lib/fontkit`, matching the on-screen design system rather than falling back to a PDF base font. The TTFs in `/public/assets/fonts` are converted from the same `@fontsource/inter` woff2 files the app renders with, so screen and PDF are the same cut of Inter. Verified by parsing the output: both weights present as embedded Type0 subsets, no Helvetica in the file.
- **PDF/UA (fillable checklist download):** documented exception, 17 Aug 2026. `pdf-lib` has no structure-tree API; a genuinely tagged, reading-order-verified PDF is outside supported scope for this tool. This build demonstrates what a personalised checklist would look like, it isn't shipping full PDF accessibility compliance. Named explicitly in the write-up, same treatment as the SC 2.5.7 exception, not a silent gap. Note for the case study: scope discipline held here deliberately, same call as 2.5.7, both documented rather than chased.
- **Postcard background images:** decorative, not informative. Empty alt / `aria-hidden`, no descriptive alt copy needed. The live text overlay stays separately readable.

## Sign-off log — 17 Aug 2026

**Keyboard operability (SC 2.1.1):** verified via physical test, mouse disconnected.
Full pool tabbable with visible focus indicator, complete round played keyboard-only
(lift, move, drop, both correct and incorrect outcomes), Round 1 → Round 2 transition
and checklist download gate (camper name field) both functional without a pointer.
Marker cleared. Confirmed.

## Change log
- **18 Aug 2026:** fixed vertical centring on the packing screen. Cause was an axis mismatch, not a missing rule: the Postcard's `.screen` is a row-flex container where `align-items: center` centres vertically, whereas `.packing` is `flex-direction: column`, so its `align-items` was handling the horizontal axis (already correct) and the vertical axis fell to `justify-content`, which was unset and defaulted to `flex-start`. One-line container fix — `justify-content: safe center` on `.packing`, with an unprefixed `center` fallback for engines that don't parse `safe`. Confirmed a single shared wrapper serves both rounds (`App.jsx` renders one `PackingScreen`, no round-specific screen files), so the fix was applied once, not duplicated. Verified on Round 1 and Round 2, identical measurements, and at a short viewport where content stays fully reachable and scrolls cleanly. No changes to `SuitcaseDropZone`, `ItemCard`, or grid internals; horizontal centring untouched. Residual ~16px optical skew from the container's asymmetric padding is logged in `Open_Items.md` as will-not-fix.
- **17 Aug 2026:** SC 2.1.1 keyboard operability physically verified (mouse-disconnected test, both rounds, full flow). Marker cleared. Phase 5 closed.
- **17 Aug 2026 (amendment 3):** removed `useSession.results` after confirming round-completion and checklist gating read item state, not session records. Replaced Helvetica with embedded Inter in the PDF via fontkit, so the download matches the design system.
- **17 Aug 2026 (amendment 2):** checklist moved to four sections — Passport split out of Don't need this into its own **Important** section. Tick-state dropped entirely: every checkbox starts empty on every screen, live and PDF, and `buildChecklist` no longer reads session state at all. PDF/UA accepted as a documented exception, unblocking the print/PDF build.
- **17 Aug 2026:** checklist restructured from two-part to three-part (Must have / Nice to have / Don't need this); scope disclaimer footer added; decoy-tap tracking removed as unused once section membership became correctness-derived. Accessibility position restated in one place — 2.5.7 exception stands, 2.1.1 satisfied — with the verification line held open pending a physical keyboard test.
- **15 Aug 2026:** SC 2.1.1 confirmed satisfied via KeyboardSensor. SC 2.5.7 exception reconfirmed as standing, keyboard access does not substitute for a pointer alternative. Corrects the 15 Aug amendment originally drafted, which incorrectly claimed 2.5.7 was resolved.
- **14 Aug 2026:** closed an SC 2.1.1 (Keyboard, Level A) gap found during the Phase 2 build — the packing drag was pointer-only, which the SC 2.5.7 exception does not cover. Added `KeyboardSensor`; see the Keyboard entry under Accessibility. Also added a scope note to the 2.5.7 entry clarifying that the exception is specific to dragging movements and is not a general licence for pointer-only interaction. The tap-fallback decision is unchanged and remains out of scope.
- **12 Aug 2026:** consolidated for the Claude Code handoff. Removed the superseded purple-primary colour system and the `#8A1450` decoy-colour correction, both replaced by the red-primary/deep-maroon-decoy system already standing everywhere else in the project. Resolved two contradictory Dragging Movements entries down to one: documented exception, drag-only, reconfirmed 12 Aug 2026.
