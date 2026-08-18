import Postcard from '../components/Postcard'
import Button from '../components/Button'
import './PostcardScreen.css'

/**
 * Context intro. The postcard carries the scene-setting; there is no mascot
 * and no narrator. Copy comes verbatim from the locked Copy Set.
 *
 * The CTA is passed into the Postcard so it sits in the message column
 * alongside the body — the blank region of the artwork is the postcard's
 * message area, and the button belongs with the words rather than floating
 * under the card. It stays a real <button> in the live layer: focusable,
 * keyboard-operable, unaffected by the decorative image.
 */
export default function PostcardScreen({ context, onStart }) {
  return (
    <main className="screen screen--postcard">
      <div className="screen__inner">
        <Postcard context={context}>
          <Button variant="primary" onClick={onStart}>
            Let&rsquo;s pack
          </Button>
        </Postcard>
      </div>
    </main>
  )
}
