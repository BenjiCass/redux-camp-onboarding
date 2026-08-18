import { SUITCASE_ASSET } from '../data/items'
import './SuitcaseDropZone.css'

/**
 * SuitcaseDropZone — two states, per BUILD_BRIEF.
 *
 *   default — no highlight
 *   active  — amber outline, triggered on drag-hover
 *
 * Presentational. The droppable wiring lives in the screen that uses it, so
 * this component stays reviewable in isolation in the gallery: pass `active`
 * directly there, and pass @dnd-kit's `isOver` plus `setNodeRef` in the round.
 *
 * The suitcase art is decorative; the zone's purpose is carried by the
 * accessible name on the region, not by the image.
 */
export default function SuitcaseDropZone({ active = false, dropRef, children }) {
  return (
    <div
      ref={dropRef}
      className={`dropzone${active ? ' dropzone--active' : ''}`}
      data-state={active ? 'active' : 'default'}
      role="region"
      aria-label="Suitcase"
    >
      <img src={SUITCASE_ASSET} alt="" aria-hidden="true" />
      {children}
    </div>
  )
}
