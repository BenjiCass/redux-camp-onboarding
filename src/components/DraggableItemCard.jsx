import { useDraggable } from '@dnd-kit/core'
import ItemCard from './ItemCard'
import './DraggableItemCard.css'

/**
 * ItemCard wrapped as a @dnd-kit draggable.
 *
 * Drag-and-drop is the only input path, per the documented SC 2.5.7
 * exception in the Decisions Log. No tap or click handler is attached, and
 * no single-pointer alternative is provided.
 *
 * Items already packed are locked for the round and stop being draggable.
 */
export default function DraggableItemCard({ slug, label, state, locked }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: slug,
    disabled: locked,
  })

  return (
    <div
      ref={setNodeRef}
      className={`draggable${isDragging ? ' draggable--dragging' : ''}${
        locked ? ' draggable--locked' : ''
      }`}
      {...(locked ? {} : listeners)}
      {...attributes}
    >
      <ItemCard slug={slug} label={label} state={state} />
    </div>
  )
}
