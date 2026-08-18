# Build Brief — Claude Code
**Redux: Camp Onboarding — Packing Challenge**
Status: Ready for build — 12 Aug 2026
Read this file first. Everything in it is locked and signed off. Where something genuinely isn't covered here or in the referenced docs, stop and ask rather than inventing a decision.

## What you're building
A linked two-round packing simulation for 9–11 year olds, most ESL/EAL. Postcard sets context, camper drags items from a shared pool into a suitcase, decoys bounce back with specific rejection copy, both rounds feed one combined checklist with a downloadable, genuinely fillable PDF. Portfolio piece, deployed as a standalone GitHub Pages prototype.

## Scope, hold this line
**In scope:** the Packing Challenge only. Two activity contexts, Hike and Dorm Life, run as one linked session, not two demos.

**Explicitly out of scope,** per Deliverables Note v2: the four-level onboarding journey (documented separately as a wireframe, never built here), any mascot or guide character, a 12–15 age variant, account-linked or third-party checklist sync. Don't reach for any of these even as a stretch goal.

## How to work
Phase-gated. Build one stage, stop, show it working, wait for review before the next. Don't build ahead of the current stage.

1. Scaffold + tokens + static components (ItemCard three states, SuitcaseDropZone both states, Postcard shell) — **stop, show**
2. Round 1 (Hike) wired end to end: postcard → pack → feedback — **stop, show**
3. Round 2 (Dorm Life) linked in, no transition screen, suitcase resets, Round 1 results still recorded — **stop, show**
4. Combined checklist, live/interactive — **stop, show**
5. PDF export, genuinely fillable, A4 — **stop, show**
6. Deploy to GitHub Pages — **stop, show**

## Tech stack
- React + Vite
- `@dnd-kit` for the drag mechanic
- `pdf-lib` for the fillable checklist PDF, real form fields, not drawn boxes
- Deploy via GitHub Pages, GitHub Actions workflow
- No backend, no auth, no database. Session state lives in memory for the duration of play.

## Source of truth
Markdown in `/docs` is authoritative, not Figma. Figma was the ideation and component-proofing tool; every decision that matters has already been carried into these files.

| File | Role |
|---|---|
| `Hike_Architecture_Note_v3.md` | Round 1 spec: item pool, correct/decoy sets, state model, win condition |
| `Dorm_Life_Architecture_Note_v3.md` | Round 2 spec, same shape, includes reset behaviour |
| `Copy_Set_v1.md` | All postcard and item feedback copy. Final. Do not rewrite or add strings. |
| `Decisions_Log.md` | Accessibility requirements (WCAG 2.2 AA), colour system, documented scope exceptions |
| `Checklist_Component_Brief.md` | Checklist row, dual-context tag chip, live and print layouts |
| `Deliverables_Note_v2.md` | Full deliverable list and explicit out-of-scope items |

## Design tokens
Locked, five tokens, no additions.

| Token | Value | Use |
|---|---|---|
| Primary red | `#C72C41` | Solid = primary actions, outline = secondary actions |
| Mint | `#A8D8B9` | Correct / Selected state. Dark text on this, never white. |
| Amber | `#E6AC3B` | Download checklist action exclusively, and the SuitcaseDropZone Active outline |
| Deep maroon | `#4A1015` | Incorrect/Decoy, outline and badge treatment only, never a full-surface wash |
| Off-white | `#F2F2F2` | Background |

Typeface: Inter Bold throughout. Button hierarchy: solid red primary, red outline secondary, amber reserved for the download action only.

## Components

**ItemCard**, three states:
- Default, Selected, Incorrect: one shared item illustration, sourced from `/assets/items/{slug}_default.png`. State is carried entirely in CSS — mint fill for Selected, deep maroon outline plus badge for Incorrect. See the 14 Aug 2026 change log entry.
- Incorrect carries a badge glyph, not colour alone. This is what satisfies SC 1.4.1 for that state.
- No Armed state. Drag-and-drop is the only input path, per the documented WCAG exception (SC 2.5.7) in the Decisions Log, no tap-fallback gets built.

**SuitcaseDropZone backdrop** (added 15 Aug 2026):
- The context photo (`bg-hike-backdrop.png` / `bg-dormlife-backdrop.png`) sits as a full-bleed washed/scrimmed backdrop behind the pool-panel and suitcase card on both suitcase screens (03/05), matching the Postcard's backdrop treatment.
- It does not touch the panel's own white surface — the panels stay opaque and the backdrop reads behind them.
- Decorative: empty alt / `aria-hidden`, same as the postcard image.
- Specified in the Wireframe Iteration Brief but dropped from the original draft of this brief; added back here.

**SuitcaseDropZone**, two states:
- Default: no highlight
- Active: amber outline. Triggers on drag-hover.

**ChecklistRow**: real checkbox element, item name, dual-context tag chip when correct in both rounds. Two layouts, live/interactive and print/PDF, same content, per Checklist Component Brief.

**Postcard**: background image layer plus live coded text. Never a single flat composite image, text must stay editable.

## Item pool and per-round status
Fixed 10-item pool, correctness flips by context. Full reasoning lives in the architecture notes; this table is the quick-reference data model.

| Item | Hike (Round 1) | Dorm Life (Round 2) |
|---|---|---|
| Rucksack | Correct | Correct |
| Hat & Gloves | Correct | Decoy |
| Raincoat | Correct | Decoy |
| Trainers | Correct | Correct |
| Passport | Decoy | Decoy |
| Adaptor/Charger | Decoy | Correct |
| Swimsuits | Decoy | Decoy |
| Hairdryer | Decoy | Correct |
| Pets | Decoy | Decoy |
| Tent | Decoy | Decoy |

## Session flow and state logic
- Order-independent within each round: an item's state depends only on whether that item has been correctly placed, never on sequence or on any other item's state.
- Suitcase UI resets to Default at the start of Round 2, for every item, including Rucksack and Trainers which are correct in both rounds. Round 1's results are already recorded and unaffected by this reset. This is deliberate, the challenge tests per-scenario recognition, not inventory carry-over. Don't persist visible suitcase state across the round transition.
- Decoy attempts are non-penalising, no cap, no score, no fail state. **Background tracking removed 17 Aug 2026** — a decoy still shows its rejection copy and bounces back, but nothing is recorded, since the restructured checklist derives its sections from the fixed item pool rather than from session history.
- Win condition per round: all four correct items reach Selected. Decoy attempts and order are irrelevant to completion.
- No transition screen between rounds. The Round 2 postcard carries the context shift.

## Combined checklist logic
**Superseded 17 Aug 2026** by the three-section structure (Must have / Nice to have / Don't need this) in the Decisions Log. The dedupe and suppression rules below still hold; the two-section framing and the decoy-attempt sourcing do not. Decoy-tap tracking has been removed from the build. Kept here for provenance.

- Deduped correct-items list across both rounds: Rucksack, Hat & Gloves, Raincoat, Trainers, Adaptor/Charger, Hairdryer, six unique items.
- Rucksack and Trainers carry the "Hike + Dorm Life" tag chip, correct in both rounds.
- "Items you weren't sure about" is the deduped set of decoy attempts, same tag treatment if a decoy was hit in both rounds.
- **Suppression rule:** if an item is correct in either round, it never appears in "items you weren't sure about," even if it was also decoy-attempted in the other round. It only ever shows in the main packed list. This affects Hat & Gloves and Hairdryer specifically, both flip between correct and decoy across rounds.

## Accessibility
WCAG 2.2 AA is the target for the Packing Challenge build. The Wide-Vision wireframe gets an annotation-consistency check only, not a full audit, it's documentation, not production.

- **Dragging Movements (SC 2.5.7):** documented exception. No single-pointer alternative to drag-and-drop. Portfolio piece, no production deployment, scope locked to two full contexts proving the system generalises, a second input modality for one interaction doesn't serve that goal. Name this explicitly in the case study, not a silent gap.
- **Target size (SC 2.5.8):** item cards and interactive controls, 24×24px CSS minimum. Confirm the built dimensions actually hit this.
- **Use of colour (SC 1.4.1):** satisfied by design, Incorrect state uses icon/motion treatment, not fill colour alone.
- **Contrast (SC 1.4.3):** checked against the locked tokens on `#F2F2F2`. Primary red at 4.85:1 is fine for bold/large button text, don't drop it to small non-bold body copy without rechecking. Mint, amber, and deep maroon combinations all clear 8:1+.
- **Labels (SC 1.3.1 / 3.3.2):** any camper name-capture field needs a real label, visually hidden is fine, not placeholder text as the only identifier. This field isn't defined in the architecture notes yet, flag it if the personalised PDF needs one.
- **PDF output:** fillable checkboxes are already specified. Needs PDF/UA tagging and a defined reading order at build time, a fillable field isn't automatically an accessible one.
- **Postcard background images:** decorative, not informative. Empty alt / `aria-hidden`, no descriptive alt copy. The live text overlay stays separately readable regardless.

## Assets
`/assets/items/{slug}_default.png`, 2x, transparent. Slugs: `rucksack`, `hairdryer`, `passport`, `swimsuits`, `tent`, `hat-gloves`, `pets`, `raincoat`, `trainers`, `adaptor-charger`. One illustration per item, ten files total — the `_selected` and `_incorrect` variants were dropped, see the 14 Aug 2026 change log entry.
`/assets/backgrounds/`, four files, renamed 14 Aug 2026:
- `bg-hike-backdrop.png`, `bg-dormlife-backdrop.png` — full-bleed washed/scrimmed image. Sits behind the Postcard panel on Screen 01 and behind the pool-panel/suitcase card on Screen 03. Decorative, `aria-hidden`. **In use.**
- `bg-hike-postcard.png`, `bg-dormlife-postcard.png` — the postcard composition itself: wavy-masked photo left, "POSTCARD" label, stamp and postmark, and a blank right-hand message region. Decorative, `aria-hidden`. **In use** — rebuilt and staged 15 Aug 2026.

Already supplied locally, not placeholders.

## What not to do
- Don't build the four-level onboarding journey, that's a separate documented wireframe, not this repo's job
- No mascot or guide character anywhere
- No new colours, no new item states beyond Default, Selected, Incorrect
- No single-pointer/tap alternative to drag-and-drop. Documented WCAG 2.2 exception (SC 2.5.7), not an oversight, don't add it back in
- No account system, no third-party sync
- Don't rewrite or add to the copy set
- Don't skip a phase checkpoint to keep building

## If something doesn't fit
Stop and flag it rather than resolving it silently. Every decision that matters has already been made and signed off across the referenced docs, if the build surfaces a genuine gap, that's worth a conversation, not an on-the-spot judgement call.

## Change log
- **15 Aug 2026:** added the **SuitcaseDropZone backdrop** spec to the Components section. The context photo was always meant to sit as a full-bleed washed backdrop behind the pool-panel and suitcase card on screens 03/05, matching the Postcard treatment; it was specified in the Wireframe Iteration Brief but dropped from the original draft of this brief. A wiring gap, not a new asset — `bg-{context}-backdrop.png` were already staged and in the repo, just unused after the Postcard moved to its own composition. Also removed the `--text-postcard-heading-*` tokens: the no-heading decision is settled, so they were dead CSS rather than a pending slot.
- **15 Aug 2026:** postcard artwork rebuilt and the Postcard component relaid out. The new `bg-{context}-postcard.png` files are full postcard compositions — wavy-masked photo left, label, stamp and postmark — with the right-hand message region left deliberately blank. **No body copy is baked in**, so the rule this brief sets ("never a single flat composite image, text must stay editable") still holds: the copy remains real DOM text positioned into the blank region. This unblocks the item flagged on 14 Aug, which was blocked precisely because the earlier files had copy baked into the pixels. Layout moves from text-overlaid-on-backdrop to photo-left/text-right. Message box inset measured from the artwork: divider at 49.83% of width, stamp bottom at 35.14% of height, so the box starts at 53% / 40%. Body renders Inter Bold on plain white at 17.4:1.
- **14 Aug 2026:** background assets renamed to `bg-{context}-backdrop.png` and `bg-{context}-postcard-photo.png`, four files. The backdrops are byte-identical renames of the former `_B` plates (md5 `ab470036…` / `5db7764a…`) and are wired in. The `-postcard-photo` files are **not** wired in: both are flat composites with the heading, body copy, "POSTCARD" label and stamp baked into the pixels, which the Components section of this brief rules out — *"Never a single flat composite image, text must stay editable."* Their baked copy also contradicts the locked Copy Set (they read "You're heading out on a mountain hike…" against the Copy Set's "Tomorrow's activity is a hike into the mountains…"). Flagged for decision rather than resolved; see `Open_Items.md`.
- **14 Aug 2026:** dropped the `_selected` and `_incorrect` item PNGs; ItemCard now uses one shared illustration per item with state carried in CSS. The build surfaced that all 10 `_selected` files had `#E0F0FF` sky-blue and all 10 `_incorrect` files had `#FFEAEA` blush baked into the pixels — both superseded `_ds` values, and the blush one a full-surface wash this brief explicitly rules out. The drawn artwork was identical across all three states (pixel-identical where dimensions matched), so the variants carried no information the CSS doesn't. This also corrects the Decisions Log's SC 1.4.1 reasoning: the Incorrect asset did *not* carry visual support beyond colour, so the badge glyph on ItemCard is what satisfies 1.4.1. Asset count for items drops 30 → 10. Approved by Ben 14 Aug 2026: baked colour variants are a staleness liability the moment a token changes.
- **14 Aug 2026:** struck "Armed" from the Amber token row, which now reads "the SuitcaseDropZone Active outline." The term had leaked in from `Tap_Fallback_Interaction_Spec.md`, where Armed is a tap-fallback item state whose visual treatment reuses "the amber Active language." That spec is superseded by the drag-only exception (SC 2.5.7) reconfirmed in the Decisions Log on 12 Aug 2026, so the only Armed/Active state in this build is the SuitcaseDropZone's own drag-hover state. "No Armed state" under ItemCard was already correct and is unchanged. No change to tokens, components, mechanics, or scope.
