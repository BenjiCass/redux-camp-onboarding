import { itemAsset } from '../data/items'
import './ItemCard.css'

/**
 * ItemCard — three states, per BUILD_BRIEF.
 *
 *   default   — white surface, neutral border
 *   selected  — mint fill, dark ink text (never white text on mint)
 *   incorrect — maroon outline + blush badge. NEVER a full-surface wash.
 *
 * There is no Armed state: drag-and-drop is the only input path, per the
 * documented SC 2.5.7 exception in the Decisions Log.
 *
 * Phase 1 is static — no handlers, no drag. The element is a plain
 * container, not a button, because no tap affordance gets built.
 *
 * One shared illustration per item; state lives entirely in CSS. The
 * per-state PNGs were dropped on 14 Aug 2026 (see the BUILD_BRIEF change
 * log) because they baked superseded colours into the pixels.
 *
 * SC 1.4.1: state is never signalled by colour alone. Incorrect carries a
 * badge glyph, and the state name is exposed to assistive tech via a
 * visually-hidden label.
 */
export default function ItemCard({ slug, label, state = 'default' }) {
  return (
    <div className={`item-card item-card--${state}`} data-state={state}>
      <div className="item-card__art">
        <img src={itemAsset(slug)} alt="" aria-hidden="true" />
        {state === 'incorrect' && (
          <span className="item-card__badge">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        )}
      </div>

      <p className="item-card__label">
        {label}
        {state !== 'default' && (
          <span className="visually-hidden">
            {state === 'selected' ? ' — packed' : ' — not for this activity'}
          </span>
        )}
      </p>
    </div>
  )
}
