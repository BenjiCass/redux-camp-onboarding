import { assetUrl } from './assetUrl'

/**
 * The fixed 10-item pool.
 *
 * Inert data only — nothing in Phase 1 reads `hike` / `dormlife`. They are
 * transcribed from the BUILD_BRIEF's item table so the data model lives in
 * one place when Round 1 gets wired in Phase 2.
 *
 * Correctness flips by context; the pool itself is fixed.
 */

export const ITEM_STATES = ['default', 'selected', 'incorrect']

/**
 * `offContext` classifies the items that are decoys in *both* rounds, which
 * are the only ones that can reach the checklist's lower two sections:
 *
 *   'nice'      — reasonable to pack for camp generally, wrong for these two days
 *   'no'        — simply not needed at camp
 *   'important' — needed, but handled separately from the packing bag itself
 *
 * This is authored judgement, not something derivable from the per-round
 * correctness data, so it is stated explicitly rather than inferred.
 * Items correct in either round never carry it.
 */
export const ITEMS = [
  { slug: 'rucksack',        label: 'Rucksack',        hike: 'correct', dormlife: 'correct' },
  { slug: 'hat-gloves',      label: 'Hat & Gloves',    hike: 'correct', dormlife: 'decoy'   },
  { slug: 'raincoat',        label: 'Raincoat',        hike: 'correct', dormlife: 'decoy'   },
  { slug: 'trainers',        label: 'Trainers',        hike: 'correct', dormlife: 'correct' },
  { slug: 'passport',        label: 'Passport',        hike: 'decoy',   dormlife: 'decoy',   offContext: 'important' },
  { slug: 'adaptor-charger', label: 'Adaptor/Charger', hike: 'decoy',   dormlife: 'correct' },
  { slug: 'swimsuits',       label: 'Swimsuits',       hike: 'decoy',   dormlife: 'decoy',   offContext: 'nice' },
  { slug: 'hairdryer',       label: 'Hairdryer',       hike: 'decoy',   dormlife: 'correct' },
  { slug: 'pets',            label: 'Pets',            hike: 'decoy',   dormlife: 'decoy',   offContext: 'no'   },
  { slug: 'tent',            label: 'Tent',            hike: 'decoy',   dormlife: 'decoy',   offContext: 'no'   },
]

/**
 * Art path for an item.
 *
 * One illustration per item, shared across all three states — state is
 * carried in CSS, not in the asset. The `_selected` / `_incorrect` variants
 * were dropped on 14 Aug 2026 because they baked superseded colours
 * (#E0F0FF, #FFEAEA) into the pixels while the drawn artwork was identical.
 * See the BUILD_BRIEF change log.
 */
export const itemAsset = (slug) => assetUrl(`/assets/items/${slug}_default.png`)

export const SUITCASE_ASSET = assetUrl('/assets/suitcase/open_suitcase.png')
