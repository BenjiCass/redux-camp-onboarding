import './DualContextChip.css'

/**
 * DualContextChip — low-emphasis "Hike + Dorm Life" tag.
 *
 * Shown when an item is correct in both rounds, and with the same treatment
 * in the "items you weren't sure about" list when a decoy was attempted in
 * both rounds.
 *
 * Per the Checklist Component Brief it needs one default style that reads
 * clearly against both backgrounds it can land on: the mint packed row and
 * the amber unsure callout. It therefore carries its own white surface and
 * ink border rather than borrowing the row's colour — one style, both
 * contexts, no variants to keep in sync.
 */
export default function DualContextChip() {
  return <span className="chip">Hike + Dorm Life</span>
}
