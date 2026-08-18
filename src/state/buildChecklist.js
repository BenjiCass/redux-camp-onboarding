import { ITEMS } from '../data/items'
import { CHECKLIST } from '../data/copy'

/**
 * Build the four-section checklist.
 *
 * Deliberately a pure function of the item pool — it takes no arguments and
 * reads no session state.
 *
 * Two rounds of simplification got it here. On 17 Aug 2026 section membership
 * stopped being session-derived, and then tick-state was dropped too: every
 * checkbox now starts empty on every screen, live and PDF. The checklist is a
 * packing list the family fills in while actually packing, not a scoreboard
 * mirroring how the game went. Personalisation is the camper's name, nothing
 * else.
 *
 *   Must have       — the six items correct in either round. Always complete.
 *   Nice to have    — reasonable for camp generally, wrong for these two days.
 *   Don't need this — not needed at camp at all.
 *   Important       — needed, but handled separately from the packing bag.
 *
 * Suppression rule, unchanged: an item correct in either round appears only in
 * Must have, never in the other three sections.
 */

/** Must have = the right answer in either round. */
const isEssential = (item) => item.hike === 'correct' || item.dormlife === 'correct'

/**
 * Rows for one off-context section, ordered by the locked copy block rather
 * than pool order — those lists are authored, not derived. The suppression
 * rule is enforced here: essential items can never fall through.
 */
const section = (kind) =>
  CHECKLIST.order[kind]
    .map((slug) => ITEMS.find((i) => i.slug === slug))
    .filter((item) => item && !isEssential(item) && item.offContext === kind)
    .map((item) => ({ ...item, description: CHECKLIST.descriptions[item.slug] }))

export function buildChecklist() {
  return {
    mustHave: ITEMS.filter(isEssential).map((item) => ({
      ...item,
      dualContext: item.hike === 'correct' && item.dormlife === 'correct',
    })),
    niceToHave: section('nice'),
    dontNeed: section('no'),
    important: section('important'),
  }
}
