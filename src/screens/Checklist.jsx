import { useId, useMemo, useState } from 'react'
import { buildChecklist } from '../state/buildChecklist'
import { buildChecklistPdf } from '../pdf/buildChecklistPdf'
import { CHECKLIST } from '../data/copy'
import ChecklistRow from '../components/ChecklistRow'
import Button from '../components/Button'
import './Checklist.css'

/**
 * Combined checklist — the live end of the session.
 *
 * Four sections, no session state. The checklist is a packing list for the
 * family to work through while actually packing, so every checkbox starts
 * empty and nothing here reflects how the game went. Personalisation is the
 * camper's name and nothing else.
 *
 * All copy comes verbatim from CHECKLIST, locked in Copy_Set_v2.md.
 */
export default function Checklist() {
  const { mustHave, niceToHave, dontNeed, important } = useMemo(buildChecklist, [])

  const [ticked, setTicked] = useState(() => new Set())
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(false)

  const nameId = useId()
  const hintId = useId()
  const nameEntered = name.trim().length > 0

  const toggle = (slug) =>
    setTicked((prev) => {
      const next = new Set(prev)
      next.has(slug) ? next.delete(slug) : next.add(slug)
      return next
    })

  const download = async () => {
    setBusy(true)
    try {
      const bytes = await buildChecklistPdf(name.trim())
      const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }))
      const a = document.createElement('a')
      a.href = url
      a.download = `${name.trim()} - Packing Checklist.pdf`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="checklist">
      <div className="checklist__inner">
        <h1 className="checklist__title">{CHECKLIST.screenHeading}</h1>

        <Section
          copy={CHECKLIST.sections.mustHave}
          items={mustHave}
          variant="checkbox"
          ticked={ticked}
          onToggle={toggle}
        />
        <Section copy={CHECKLIST.sections.niceToHave} items={niceToHave} variant="info" />
        <Section copy={CHECKLIST.sections.dontNeed} items={dontNeed} variant="info" />
        <Section copy={CHECKLIST.sections.important} items={important} variant="info" />

        <p className="checklist__footer">{CHECKLIST.footer}</p>

        <div className="checklist__actions">
          {/* Real visible label, not placeholder-only, per the Decisions Log
              requirement on any camper name-capture field. */}
          <div className="checklist__field">
            <label className="checklist__label" htmlFor={nameId}>
              {CHECKLIST.nameLabel}
            </label>
            <input
              className="checklist__input"
              id={nameId}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="given-name"
              aria-describedby={hintId}
            />
          </div>

          {/* The gate is deliberate. The hint is wired to both the field and
              the button so the reason is announced, not implied by a dead
              control. */}
          <Button
            variant="download"
            onClick={download}
            disabled={!nameEntered || busy}
            aria-describedby={hintId}
          >
            {CHECKLIST.download}
          </Button>

          <p className="checklist__hint" id={hintId}>
            {nameEntered
              ? 'Your name goes on the PDF. Checkboxes are fillable.'
              : 'Add your name to download your checklist.'}
          </p>
        </div>
      </div>
    </main>
  )
}

function Section({ copy, items, variant, ticked, onToggle }) {
  const headingId = useId()
  if (items.length === 0) return null

  return (
    <section className="checklist__section" aria-labelledby={headingId}>
      <h2 className="checklist__heading" id={headingId}>
        {copy.heading}
      </h2>
      <p className="checklist__sub">{copy.sub}</p>
      <ul className="checklist__list">
        {items.map((item) => (
          <ChecklistRow
            key={item.slug}
            item={item}
            variant={variant}
            checked={ticked ? ticked.has(item.slug) : false}
            onToggle={onToggle}
          />
        ))}
      </ul>
    </section>
  )
}
