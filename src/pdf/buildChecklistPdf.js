import { PDFDocument, rgb } from 'pdf-lib'
import fontkit from '@pdf-lib/fontkit'
import { buildChecklist } from '../state/buildChecklist'
import { CHECKLIST } from '../data/copy'
import { assetUrl } from '../data/assetUrl'

/**
 * Generate the downloadable checklist PDF.
 *
 * Genuinely fillable: every checkbox is a real AcroForm field created through
 * `form.createCheckBox`, not a drawn square. A parent can tick them in any PDF
 * reader and the state persists in the file.
 *
 * Mirrors the live screen exactly — same four sections, same order, same
 * suppression rule (it calls the same `buildChecklist`), same footer. All
 * checkboxes start empty, matching the screen.
 *
 * **PDF/UA tagging is deliberately out of scope**, documented as an exception
 * in the Decisions Log on 17 Aug 2026: pdf-lib has no structure-tree API, and
 * hand-rolling one was explicitly ruled out. This produces a fillable PDF, not
 * a tagged/accessible one.
 *
 * Typography is Inter, embedded via fontkit, so the download matches the
 * on-screen design system rather than diverging to a PDF base font. The TTFs
 * in /assets/fonts are converted from the very same @fontsource/inter woff2
 * files the app renders with, so screen and PDF are the same cut of Inter,
 * not two lookalikes.
 */

const FONTS = {
  regular: assetUrl('/assets/fonts/Inter-Regular.ttf'),
  bold: assetUrl('/assets/fonts/Inter-Bold.ttf'),
}

async function loadFont(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Could not load PDF font: ${url} (${res.status})`)
  return res.arrayBuffer()
}

// A4 in PDF points.
const A4 = [595.28, 841.89]
const MARGIN = 56

// Tokens, converted to pdf-lib's 0–1 rgb.
const INK = rgb(0.102, 0.102, 0.102) //  #1a1a1a
const SOFT = rgb(0.357, 0.322, 0.4) //   --ink-soft
const RED = rgb(0.78, 0.173, 0.255) //   #C72C41
const RULE = rgb(0.886, 0.863, 0.91) //  --border

export async function buildChecklistPdf(camperName) {
  const { mustHave, niceToHave, dontNeed, important } = buildChecklist()

  const [regularBytes, boldBytes] = await Promise.all([
    loadFont(FONTS.regular),
    loadFont(FONTS.bold),
  ])

  const pdf = await PDFDocument.create()
  pdf.registerFontkit(fontkit)

  // `subset: true` embeds only the glyphs actually used, which keeps the
  // download small — the full face is ~66KB per weight.
  const bold = await pdf.embedFont(boldBytes, { subset: true })
  const body = await pdf.embedFont(regularBytes, { subset: true })

  const form = pdf.getForm()

  let page = pdf.addPage(A4)
  const { width, height } = page.getSize()
  const right = width - MARGIN
  let y = height - MARGIN

  pdf.setTitle(`${camperName}'s Packing Checklist`)
  pdf.setSubject('Redux: Camp Onboarding — Packing Challenge')

  /** Start a fresh page when the next block wouldn't fit. */
  const ensure = (needed) => {
    if (y - needed >= MARGIN) return
    page = pdf.addPage(A4)
    y = height - MARGIN
  }

  // ---- Title ------------------------------------------------------------
  const title = `${camperName}'s Packing Checklist`
  page.drawText(title, { x: MARGIN, y: y - 26, size: 22, font: bold, color: INK })
  y -= 26 + 14

  page.drawText(CHECKLIST.screenHeading, {
    x: MARGIN, y: y - 13, size: 12, font: body, color: SOFT,
  })
  y -= 13 + 18

  page.drawLine({
    start: { x: MARGIN, y }, end: { x: right, y }, thickness: 1.5, color: RED,
  })
  y -= 24

  // ---- Sections ---------------------------------------------------------
  let fieldIndex = 0

  const drawSection = (copy, items, withCheckboxes) => {
    if (items.length === 0) return
    ensure(70)

    page.drawText(copy.heading, { x: MARGIN, y: y - 14, size: 14, font: bold, color: INK })
    y -= 14 + 6
    page.drawText(copy.sub, { x: MARGIN, y: y - 11, size: 10.5, font: body, color: SOFT })
    y -= 11 + 16

    for (const item of items) {
      const hasDesc = Boolean(item.description)
      ensure(hasDesc ? 44 : 30)

      const rowTop = y
      const boxSize = 14

      if (withCheckboxes) {
        // A real form field, not a drawn box.
        const box = form.createCheckBox(`item.${fieldIndex++}.${item.slug}`)
        box.addToPage(page, {
          x: MARGIN,
          y: rowTop - boxSize,
          width: boxSize,
          height: boxSize,
          borderWidth: 1.5,
          borderColor: INK,
          backgroundColor: rgb(1, 1, 1),
        })
      }

      const textX = MARGIN + (withCheckboxes ? boxSize + 12 : 0)
      const label = item.dualContext ? `${item.label}  (Hike + Dorm Life)` : item.label
      page.drawText(label, { x: textX, y: rowTop - 11, size: 12, font: bold, color: INK })

      if (hasDesc) {
        page.drawText(item.description, {
          x: textX, y: rowTop - 11 - 14, size: 10, font: body, color: SOFT,
        })
        y = rowTop - 11 - 14 - 14
      } else {
        y = rowTop - 11 - 14
      }
    }

    y -= 12
  }

  // Only Must have carries checkboxes; the other three are informational,
  // matching the live screen's `info` rows.
  drawSection(CHECKLIST.sections.mustHave, mustHave, true)
  drawSection(CHECKLIST.sections.niceToHave, niceToHave, false)
  drawSection(CHECKLIST.sections.dontNeed, dontNeed, false)
  drawSection(CHECKLIST.sections.important, important, false)

  // ---- Footer disclaimer ------------------------------------------------
  ensure(60)
  y -= 6
  page.drawLine({
    start: { x: MARGIN, y }, end: { x: right, y }, thickness: 1, color: RULE,
  })
  y -= 20

  for (const line of wrap(CHECKLIST.footer, body, 10.5, right - MARGIN)) {
    page.drawText(line, { x: MARGIN, y, size: 10.5, font: body, color: INK })
    y -= 15
  }

  // Run after the fields exist, so widget appearances resolve against the
  // embedded font rather than a base-14 fallback.
  form.updateFieldAppearances(body)

  return pdf.save()
}

/** Greedy wrap against the real measured width of the embedded font. */
function wrap(text, font, size, maxWidth) {
  const words = text.split(' ')
  const lines = []
  let line = ''

  for (const word of words) {
    const next = line ? `${line} ${word}` : word
    if (font.widthOfTextAtSize(next, size) > maxWidth && line) {
      lines.push(line)
      line = word
    } else {
      line = next
    }
  }
  if (line) lines.push(line)
  return lines
}
