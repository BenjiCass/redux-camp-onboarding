import { ITEMS, ITEM_STATES } from '../data/items'
import ItemCard from '../components/ItemCard'
import SuitcaseDropZone from '../components/SuitcaseDropZone'
import Postcard from '../components/Postcard'
import Button from '../components/Button'
import './ComponentGallery.css'

/**
 * Phase 1 review surface. Not a product screen — it exists so every static
 * component and state can be checked at the phase gate.
 */

const TOKENS = [
  { name: 'Primary red', value: '#C72C41', use: 'Solid = primary action, outline = secondary' },
  { name: 'Mint',        value: '#A8D8B9', use: 'Correct / Selected. Dark text, never white' },
  { name: 'Amber',       value: '#E6AC3B', use: 'Download action + SuitcaseDropZone Active outline' },
  { name: 'Deep maroon', value: '#4A1015', use: 'Incorrect/Decoy. Outline + badge only, never a wash' },
  { name: 'Off-white',   value: '#F2F2F2', use: 'Background' },
]

export default function ComponentGallery() {
  return (
    <main className="gallery">
      <header className="gallery__header">
        <p className="gallery__eyebrow">Redux: Camp Onboarding — Packing Challenge</p>
        <h1 className="gallery__title">Phase 1 — Tokens &amp; static components</h1>
        <p className="gallery__note">
          Static and prop-driven only. No drag mechanic, no round state, no checklist, no PDF.
        </p>
      </header>

      <section className="gallery__section">
        <h2 className="gallery__h2">Design tokens</h2>
        <p className="gallery__sub">Five locked tokens, no additions.</p>
        <ul className="swatches">
          {TOKENS.map((t) => (
            <li key={t.value} className="swatch">
              <span className="swatch__chip" style={{ background: t.value }} />
              <span className="swatch__name">{t.name}</span>
              <code className="swatch__value">{t.value}</code>
              <span className="swatch__use">{t.use}</span>
            </li>
          ))}
        </ul>
        <p className="gallery__sub gallery__sub--tight">
          Support values from the Decisions Log contrast table, not new brand colours:
          {' '}<code>#1a1a1a</code> ink, <code>#FFEAEA</code> badge fill.
        </p>
      </section>

      <section className="gallery__section">
        <h2 className="gallery__h2">ItemCard — three states</h2>
        <p className="gallery__sub">
          One shared illustration per item — state is carried entirely in CSS. No Armed state.
          Incorrect is a maroon outline plus a badge glyph, never a full-surface wash.
        </p>

        {ITEM_STATES.map((state) => (
          <div key={state} className="gallery__stateblock">
            <h3 className="gallery__h3">{state}</h3>
            <div className="gallery__grid">
              {ITEMS.map((item) => (
                <ItemCard
                  key={`${item.slug}-${state}`}
                  slug={item.slug}
                  label={item.label}
                  state={state}
                />
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="gallery__section">
        <h2 className="gallery__h2">SuitcaseDropZone — two states</h2>
        <p className="gallery__sub">
          Active triggers on drag-hover in Phase 2. Border width is reserved in both states,
          so arming the zone never shifts layout.
        </p>
        <div className="gallery__row">
          <figure className="gallery__figure">
            <SuitcaseDropZone active={false} />
            <figcaption className="gallery__caption">Default — no highlight</figcaption>
          </figure>
          <figure className="gallery__figure">
            <SuitcaseDropZone active />
            <figcaption className="gallery__caption">Active — amber outline</figcaption>
          </figure>
        </div>
      </section>

      <section className="gallery__section">
        <h2 className="gallery__h2">Postcard — shell</h2>
        <p className="gallery__sub">
          Decorative two-column composition plus live coded text, positioned into the artwork&rsquo;s
          blank message region. Body copy verbatim from the locked Copy Set, Inter Bold on white.
          No heading — the Copy Set supplies one body line per round and none gets invented.
        </p>
        <div className="gallery__row gallery__row--postcards">
          <figure className="gallery__figure">
            <Postcard context="hike" />
            <figcaption className="gallery__caption">Round 1 — Hike</figcaption>
          </figure>
          <figure className="gallery__figure">
            <Postcard context="dormlife" />
            <figcaption className="gallery__caption">Round 2 — Dorm Life</figcaption>
          </figure>
        </div>
      </section>

      <section className="gallery__section">
        <h2 className="gallery__h2">Button hierarchy</h2>
        <p className="gallery__sub">Amber is reserved for the download action only.</p>
        <div className="gallery__row gallery__row--buttons">
          <Button variant="primary">Let's pack</Button>
          <Button variant="secondary">Check my bag</Button>
          <Button variant="download">Download checklist</Button>
        </div>
      </section>
    </main>
  )
}
