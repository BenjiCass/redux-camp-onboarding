# Deliverables Note (v2)
Status: **Draft, pending sign-off** — updated 9 Aug 2026
Supersedes: v1 (see Change log below)

## Core build

1. **Interactive prototype** — the Packing Challenge, one linked session running both activity contexts in sequence (Hike, then Dorm Life), live and playable (GitHub Pages link)
2. **Personalised checklist mechanic (updated in v2)** — generated from the full two-round session, not a single context. Deduped item list across both rounds, with a tag showing which items were correct in both rounds (Rucksack, Trainers). Same dedupe-and-tag treatment applied to the "items you weren't sure about" section. Delivered as an interactive checkbox list in-session, and as a genuinely fillable checkbox PDF on download, not a static image
3. **Design system** — colour palette, type scale, component states (built in Claude Design, dropped into the project). Now includes a checklist component spec: checkbox rows, dual-context tag chip, live and print/PDF layouts

## Supporting documentation

4. **Architecture note(s) (updated in v2)** — one per round of the linked session (Hike = Round 1, Dorm Life = Round 2): item pool, correct set, decoy logic and reasoning, state model including the between-round reset behaviour, win condition, and each round's contribution to the combined checklist
5. **Rejection copy set** — every item × context combination, written to the reading-level constraint, with the "why" reasoning that hits Bloom's Understand level
6. **Wide-vision wireframe** — the four-level onboarding journey, placeholder content, annotated, 9–11 track only, presented as documented architecture rather than build

## Portfolio-facing output

7. **Case study write-up** — personal hook, design decisions made and rejected, reasoning behind the postcard-not-mascot call, the decoy/Understand-level logic, why two contexts and not four levels, and why the two rounds link into one session with a reset between them rather than persisting suitcase state
8. **A single portfolio entry point** — wherever this lives (Notion page, GitHub Pages landing, etc.) linking the playable prototype, the wireframe, and the write-up together as one coherent piece

## Explicitly not a deliverable

- 12–15 age variant
- Mascot/guide character concept
- Full build-out of all five activity contexts (aqua, dormlife, glacier, hike, rainy day), only two get built
- Account-linked or third-party sync for the checklist (e.g. Google Tasks). Downloadable checkbox PDF covers the "receiver gets a checkbox list" need without adding an account/auth layer

---

## Status tracker

| # | Deliverable | Status |
|---|---|---|
| 1 | Interactive prototype | Not started |
| 2 | Combined checklist mechanic | Not started |
| 3 | Design system | In progress (Claude Design) |
| 4 | Architecture note(s) | Draft v2 pending sign-off |
| 5 | Rejection copy set | Not started |
| 6 | Wide-vision wireframe | Not started |
| 7 | Case study write-up | Not started |
| 8 | Portfolio entry point | Not started |

*Update the status column as each item lands. Items 1, 2, 4, and 5 are load-bearing for the prototype itself; 6, 7, and 8 are what actually gets shown to a contact.*

---

## Change log
- **v2 (9 Aug 2026):** item 2 redefined from single-context to session-spanning, deduped, tagged checklist, with format changed from static image to interactive checkbox list plus fillable PDF. Item 4 redefined to cover linked rounds rather than independent contexts. Added explicit "not a deliverable" line ruling out account/third-party sync. Design system deliverable (item 3) updated to include the checklist component brief.
- **v1:** original 8-deliverable list, checklist and architecture notes framed around independent, self-contained contexts.
