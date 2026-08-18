import './FeedbackBubble.css'

/**
 * FeedbackBubble — shows the response to the last drop.
 *
 * Copy is passed in verbatim from the locked Copy Set; this component never
 * composes or alters a string.
 *
 *   correct — mint fill, dark ink text (never white on mint)
 *   decoy   — white surface, deep maroon outline and text, plus the same
 *             badge glyph the Incorrect ItemCard uses. Maroon stays an
 *             outline/badge treatment, never a full-surface wash.
 *
 * The wrapper is a live region so the feedback is announced, not just seen.
 */
export default function FeedbackBubble({ feedback }) {
  return (
    <div className="feedback" role="status" aria-live="polite" aria-atomic="true">
      {feedback && (
        <p className={`feedback__bubble feedback__bubble--${feedback.kind}`}>
          {feedback.kind === 'decoy' && (
            <span className="feedback__badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16" focusable="false">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          )}
          <span className="feedback__text">{feedback.text}</span>
        </p>
      )}
    </div>
  )
}
