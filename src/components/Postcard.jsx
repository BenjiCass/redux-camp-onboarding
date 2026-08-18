import { POSTCARDS } from '../data/copy'
import './Postcard.css'

/**
 * Postcard — decorative composition plus live coded text.
 *
 * The artwork is a full postcard composition: wavy-masked photo on the left,
 * "POSTCARD" label, stamp and postmark, and a deliberately blank right-hand
 * region. Only the message area is blank — no body copy is baked in — so the
 * brief's rule still holds: the copy is real DOM text, never pixels.
 *
 * The live text block is positioned into that blank region, measured from the
 * artwork itself: the divider sits at 49.83% of width and the stamp bottoms
 * out at 35.14% of height, so the message box starts inside both.
 *
 * The image is decorative — empty alt + aria-hidden, per the Decisions Log.
 * Everything a reader needs is in the text layer, which stays selectable,
 * translatable and keyboard-reachable regardless of the image.
 *
 * Body copy comes verbatim from the locked Copy Set. There is no heading, and
 * this is settled rather than pending: confirmed 15 Aug 2026 that the photo,
 * body and CTA are self-explanatory for this audience and an extra line would
 * add reading load without adding clarity. The heading type tokens were
 * removed with it.
 *
 * Narrow viewports: the two-column composition is baked into the artwork and
 * cannot restack, so below the breakpoint the card renders whole and the
 * message flows underneath it instead of inside it. See Postcard.css.
 */
export default function Postcard({ context, children }) {
  const postcard = POSTCARDS[context]

  if (!postcard) return null

  return (
    <section className="postcard" data-context={context}>
      <div className="postcard__card">
        <img
          className="postcard__art"
          src={postcard.postcard}
          alt=""
          aria-hidden="true"
        />

        <div className="postcard__message">
          <p className="postcard__body">{postcard.body}</p>
          {children && <div className="postcard__actions">{children}</div>}
        </div>
      </div>
    </section>
  )
}
