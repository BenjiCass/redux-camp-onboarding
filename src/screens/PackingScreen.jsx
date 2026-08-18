import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  useDroppable,
  pointerWithin,
  rectIntersection,
} from '@dnd-kit/core'
import { ITEMS } from '../data/items'
import { POSTCARDS } from '../data/copy'
import ItemCard from '../components/ItemCard'
import DraggableItemCard from '../components/DraggableItemCard'
import SuitcaseDropZone from '../components/SuitcaseDropZone'
import FeedbackBubble from '../components/FeedbackBubble'
import './PackingScreen.css'

const SUITCASE_ID = 'suitcase'

/**
 * Collision detection that works for both input paths.
 *
 * `pointerWithin` needs a live pointer position, which a keyboard drag never
 * has — on its own it makes every keyboard drop resolve to nothing. Fall back
 * to rect intersection so a keyboard-moved item still registers over the
 * suitcase.
 */
function collisionDetection(args) {
  const byPointer = pointerWithin(args)
  return byPointer.length > 0 ? byPointer : rectIntersection(args)
}

/**
 * Keyboard movement for the packing drag.
 *
 * Steps the lifted item in the arrow direction. @dnd-kit's default step is
 * 25px, which would take ~18 presses to cross from the pool to the suitcase;
 * 120px covers the same distance in about four and keeps every press visible.
 *
 * Deliberately steps rather than jumping straight onto the suitcase: a single
 * large jump gets absorbed by @dnd-kit's scroll compensation, which moves the
 * item's collision box without moving what's on screen. The drop still
 * registers, but a sighted keyboard user sees nothing happen — so the item
 * has to travel.
 */
const KEY_STEP = 120

function keyboardCoordinates(event, { currentCoordinates }) {
  switch (event.key) {
    case 'ArrowUp':    return { ...currentCoordinates, y: currentCoordinates.y - KEY_STEP }
    case 'ArrowDown':  return { ...currentCoordinates, y: currentCoordinates.y + KEY_STEP }
    case 'ArrowLeft':  return { ...currentCoordinates, x: currentCoordinates.x - KEY_STEP }
    case 'ArrowRight': return { ...currentCoordinates, x: currentCoordinates.x + KEY_STEP }
    default: return undefined
  }
}

/** Droppable wrapper — keeps SuitcaseDropZone itself presentational. */
function SuitcaseTarget({ children }) {
  const { setNodeRef, isOver } = useDroppable({ id: SUITCASE_ID })
  return (
    <SuitcaseDropZone dropRef={setNodeRef} active={isOver}>
      {children}
    </SuitcaseDropZone>
  )
}

export default function PackingScreen({ session }) {
  const { stateFor, dropItem, feedback, packed, packedCount, correctTotal, phase, context } =
    session
  const [dragging, setDragging] = useState(null)
  const backdrop = POSTCARDS[context].background

  // Once the round is complete the pool locks: the completion beat is showing
  // and the next postcard is about to take over.
  const roundOver = phase === 'complete'

  // Pointer and keyboard.
  //
  // The documented exception in the Decisions Log is scoped to SC 2.5.7
  // (Dragging Movements) — no single-pointer/tap alternative gets built, and
  // that still holds. SC 2.1.1 (Keyboard, Level A) is a separate criterion
  // with no exception on record, so the drag is keyboard-operable.
  // Added 14 Aug 2026; see the Decisions Log accessibility section.
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: keyboardCoordinates })
  )

  const handleDragEnd = ({ over, active }) => {
    setDragging(null)
    if (over?.id === SUITCASE_ID) dropItem(active.id)
  }

  const draggedItem = dragging ? ITEMS.find((i) => i.slug === dragging) : null

  return (
    <DndContext
      sensors={sensors}
      onDragStart={({ active }) => setDragging(active.id)}
      onDragCancel={() => setDragging(null)}
      collisionDetection={collisionDetection}
      onDragEnd={handleDragEnd}
    >
      <main className="packing">
        {/* Full-bleed washed context photo behind the panels, matching the
            Postcard's backdrop treatment. Decorative only — the panels keep
            their own opaque surfaces, so nothing reads through them. */}
        <img
          className="packing__backdrop"
          src={backdrop}
          alt=""
          aria-hidden="true"
        />

        <div className="packing__stage">
          <SuitcaseTarget>
            <p className="packing__count">
              <span className="visually-hidden">Packed: </span>
              {packedCount} / {correctTotal}
            </p>
          </SuitcaseTarget>

          <FeedbackBubble feedback={feedback} />
        </div>

        <section className="packing__pool" aria-label="Items to choose from">
          {ITEMS.map((item) => (
            <DraggableItemCard
              key={item.slug}
              slug={item.slug}
              label={item.label}
              state={stateFor(item.slug)}
              locked={packed.has(item.slug) || roundOver}
            />
          ))}
        </section>
      </main>

      {/* Follows the pointer so the pool never reflows mid-drag. */}
      <DragOverlay dropAnimation={null}>
        {draggedItem && (
          <div className="packing__overlay">
            <ItemCard slug={draggedItem.slug} label={draggedItem.label} state="default" />
          </div>
        )}
      </DragOverlay>
    </DndContext>
  )
}
