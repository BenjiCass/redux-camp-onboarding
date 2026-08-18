import { useId } from 'react'
import { itemAsset } from '../data/items'
import DualContextChip from './DualContextChip'
import './ChecklistRow.css'

/**
 * ChecklistRow — one item row on the combined checklist.
 *
 * Two variants, one component, per the reuse-not-redesign line in the
 * Checklist Component Brief:
 *
 *   checkbox — a real <input type="checkbox"> with a real <label>. Used by
 *              Must have. Keyboard-operable and announced; the mint checked
 *              state comes from the existing state system.
 *   info     — no checkbox at all. Used by Don't need this, and by Nice to
 *              have, which are informational rather than things to tick off.
 *
 * Both variants carry an optional description line. Must have rows don't use
 * it; the lower two sections explain why each item is where it is.
 *
 * The `info` variant renders no interactive element, so it gets no label and
 * no generated id — a <label> with nothing to control would be a lie to a
 * screen reader.
 */
export default function ChecklistRow({
  item,
  variant = 'checkbox',
  checked = false,
  onToggle,
}) {
  const id = useId()
  const isCheckbox = variant === 'checkbox'

  const content = (
    <>
      <img className="crow__art" src={itemAsset(item.slug)} alt="" aria-hidden="true" />
      <span className="crow__body">
        <span className="crow__name">
          {item.label}
          {item.dualContext && <DualContextChip />}
        </span>
        {item.description && <span className="crow__desc">{item.description}</span>}
      </span>
    </>
  )

  return (
    <li
      className={`crow crow--${variant}${checked ? ' crow--checked' : ''}`}
      data-variant={variant}
    >
      {isCheckbox ? (
        <>
          <input
            className="crow__box"
            type="checkbox"
            id={id}
            checked={checked}
            onChange={() => onToggle(item.slug)}
          />
          <label className="crow__label" htmlFor={id}>
            {content}
          </label>
        </>
      ) : (
        <span className="crow__label crow__label--static">{content}</span>
      )}
    </li>
  )
}
