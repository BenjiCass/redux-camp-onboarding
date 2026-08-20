# Open Items
**Redux: Camp Onboarding — Packing Challenge**
Opened: 14 Aug 2026 during the Phase 1 build.

Items surfaced by the build that are acceptable at their current phase gate but must not
ship as-is. Each names the gate by which it needs resolving.

---

## 1. Copy pass — resolve before Phase 4 sign-off

Two user-visible strings are currently filled from sources other than the locked Copy Set.
Both are fine for a Phase 1 component gallery; neither should survive into the final build
as an unreviewed inheritance.

### 1a. Button labels inherited from Figma component names

**Current state:** `Let's pack`, `Check my bag`, `Download checklist`.

**Where they came from:** `Let's pack` and `Check my bag` are the Figma/`_ds` component
names (`ButtonLetsPack`, `ButtonCheckMyBag`). `Download checklist` is the BUILD_BRIEF's own
wording for the amber action.

**Why it's open:** `Copy_Set_v1.md` covers postcard copy and item feedback only — button
labels are outside its scope, so these are a gap-fill, not a signed-off string. A component
name is a naming convention, not reviewed camper-facing copy, and the audience is 9–11 ESL/EAL
readers where every visible string should meet the same reading-level constraint as the rest
of the set.

**Decision needed:** confirm, revise, or replace as part of a copy pass. Accepted as-is for
Phase 1 by Ben, 14 Aug 2026.

### 1c. Round-completion screen has no copy (surfaced in Phase 2)

**Current state:** the Round 1 win screen shows the heading "Round 1 — Hike" and the four
packed items. Nothing else.

**Why it's open:** the Copy Set covers postcard and item feedback only. It has no completion
or celebration string, and the sign-off log explicitly parks checklist screen copy as out of
scope for that pass. I drafted "Your bag is packed." during the build and removed it before
committing — it was invented, not sourced. "Round 1 — Hike" is the round's own structural
label, not camper-facing narrative.

**Decision needed:** for a 9–11 audience, reaching the win state with no acknowledgement is
likely to read as flat. That's a copy call, not a build one. Either confirm the structural
label is enough, or add completion copy to the Copy Set under sign-off.

### 1b. Postcard has no heading copy

**Current state:** the Postcard renders body copy only. No heading is invented.

**Why it's open:** `Component_State_Inventory.md` and the `_ds` type scale both assume a
postcard heading *and* body, and the superseded composite art had
"You're heading out on a **mountain hike**." baked in. But Copy Set v1 supplies exactly one
body line per round, and the BUILD_BRIEF says "Don't rewrite or add to the copy set." So the
heading slot is unfilled by design rather than by oversight.

**Decision needed:** either confirm body-only is the final treatment, or add heading copy to
the Copy Set under sign-off. A `--text-postcard-heading-*` token already exists and is
currently unused, so adding one is a copy decision, not a build change.

---

## 2. Downscale the postcard backdrops — resolve before Phase 6 deploy

**Current state:** `bg-hike.png` is 2880×1800 / 2.9 MB and `bg-dormlife.png` is 2880×1800 / 2.3 MB.
Both ship at full resolution.

**Why it's open:** 5.2 MB of backdrop art is fine on localhost and wasteful on a GitHub Pages
deploy aimed at 9–11 year olds who may be on school or hotel wifi. The plates are heavily
washed out and sit behind text, so they carry very little detail that survives downscaling.

**Decision needed at Phase 6:** downscale to a sensible delivery width (1600px wide is likely
ample for the rendered size), and consider WebP with PNG fallback. Deferred deliberately —
flagged 14 Aug 2026, not actioned, so Phase 1 keeps the original art untouched.

---

## 3. Packing screen optical centring — will not fix

**18 Aug 2026.** `.packing` carries asymmetric vertical padding (`--space-6` top, `--space-8`
bottom), so once the container was vertically centred the content sits ~16px above true optical
centre — the flex centring is exact, the visual gap is not. Cosmetic nicety only.
**Ben has confirmed this does not need fixing. Do not action.** Recorded so the measurement
isn't rediscovered later and mistaken for a centring bug.

## Resolved

- **14 Aug 2026 — SC 2.1.1 (Keyboard, Level A) gap in the packing interaction.**
  Raised during the Phase 2 drag build: the interaction was pointer-only, and the documented
  SC 2.5.7 exception covers only the *single-pointer* alternative (the tap fallback), not
  keyboard operability. Ben approved the fix the same day rather than carrying a real
  compliance gap into Phases 3–5.

  Closed by registering `KeyboardSensor` alongside `PointerSensor`. Full entry in
  `Decisions_Log.md` under Accessibility. Two implementation details worth remembering:
  `pointerWithin` alone silently breaks every keyboard drop because there is no pointer
  position, so collision detection now falls back to `rectIntersection`; and a coordinate
  getter that jumps straight onto the target gets absorbed by @dnd-kit's scroll compensation,
  which moves the collision box without moving anything on screen — so movement is stepped
  (120px per press) and stays visible.

  The tap-fallback decision is unchanged and remains out of scope.

- **14 Aug 2026 — colon in the project path broke Vite's dev-server file guard.**
  The project previously sat under `…/LXD:ID Projects Portfolio/…`. That colon broke Vite's
  `server.fs.allow` path matching, so the dev server returned *"The request url … is outside
  of Vite serving allow list"* and refused to serve `index.html`, even though the file sat
  directly inside the allowed root. Diagnosed by running the identical project with the same
  `node_modules` from a colon-free path, where it served 200 unchanged.

  Carried a `server.fs.strict: false` workaround in `vite.config.js` for a few hours.
  **Ben renamed the directory to `LXD ID Projects Portfolio` on 14 Aug 2026, and the
  workaround was reverted the same day** — re-tested at the new path with a cleared
  optimizer cache: HTTP 200, zero allow-list errors, no config override. `vite.config.js`
  is back to a plain `server: { port: 5173 }`.

  Worth remembering beyond this build: colons in directory names break a lot of tooling,
  not just Vite.

- **14 Aug 2026 — stray "Armed" wording in BUILD_BRIEF.md.** Struck from the Amber token row;
  see the BUILD_BRIEF change log for the full entry and provenance.
