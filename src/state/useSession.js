import { useCallback, useEffect, useRef, useState } from 'react'
import { ITEMS } from '../data/items'
import { FEEDBACK, ROUND_COMPLETE } from '../data/copy'

/**
 * Session state across both rounds.
 *
 * One linked session, not two demos. Round 1 is Hike, Round 2 is Dorm Life.
 *
 * Order-independent by construction: an item's state depends only on whether
 * it has been correctly placed in the *current* round. `packed` is a Set, so
 * there is nowhere for order to hide.
 *
 * Reset behaviour: at the start of Round 2 the visible suitcase state resets
 * to Default for every item — including Rucksack and Trainers, which are also
 * correct in Round 2. This is deliberate. The challenge tests per-scenario
 * recognition, not inventory carry-over.
 *
 * Nothing is carried out of a round. Round completion is detected purely from
 * item state — the win check tests the current round's `packed` set — and the
 * checklist is built from the fixed item pool, so the session has no results
 * to hand on. Decoy-tap tracking went on 17 Aug 2026 and per-round result
 * recording followed it on the same grounds: written, never read.
 *
 * Decoy drops stay non-penalising: no cap, no score, no fail state. They show
 * their rejection copy and bounce back, and nothing is recorded.
 */

const ROUNDS = ['hike', 'dormlife']

/** How long an item stays visibly Incorrect before bouncing back. */
const INCORRECT_MS = 1800

/** How long the round-complete line shows before the next context begins. */
const COMPLETE_MS = 2200

export function useSession() {
  const [roundIndex, setRoundIndex] = useState(0)
  const [phase, setPhase] = useState('postcard') // postcard | packing | complete

  // Per-round visible state. Cleared on every round transition.
  const [packed, setPacked] = useState(() => new Set())
  const [rejecting, setRejecting] = useState(null)
  const [feedback, setFeedback] = useState(null)

  const context = ROUNDS[roundIndex]
  const isLastRound = roundIndex === ROUNDS.length - 1
  const correctSlugs = ITEMS.filter((i) => i[context] === 'correct').map((i) => i.slug)

  const rejectTimer = useRef(null)
  const advanceTimer = useRef(null)
  useEffect(
    () => () => {
      clearTimeout(rejectTimer.current)
      clearTimeout(advanceTimer.current)
    },
    []
  )

  const startPacking = useCallback(() => setPhase('packing'), [])

  const dropItem = useCallback(
    (slug) => {
      const item = ITEMS.find((i) => i.slug === slug)
      if (!item || packed.has(slug) || phase !== 'packing') return

      const isCorrect = item[context] === 'correct'
      const text = FEEDBACK[context][slug]

      if (isCorrect) {
        const nextPacked = new Set(packed).add(slug)
        setPacked(nextPacked)
        setFeedback({ slug, kind: 'correct', text })

        // Win condition: all four correct items reached Selected this round.
        // Detected from item state alone — no session record is kept.
        if (correctSlugs.every((s) => nextPacked.has(s))) {
          setPhase('complete')
          setFeedback({ kind: 'complete', text: ROUND_COMPLETE[context] })

          clearTimeout(advanceTimer.current)
          advanceTimer.current = setTimeout(() => {
            if (isLastRound) return // Phase 4 picks up from here
            // No transition screen: the next postcard carries the context shift.
            setRoundIndex((i) => i + 1)
            setPacked(new Set())
            setRejecting(null)
            setFeedback(null)
            setPhase('postcard')
          }, COMPLETE_MS)
        }
        return
      }

      // Decoy: non-penalising, no cap, no score, no fail state. Shows its
      // rejection copy and bounces back; nothing is recorded.
      setFeedback({ slug, kind: 'decoy', text })

      setRejecting(slug)
      clearTimeout(rejectTimer.current)
      rejectTimer.current = setTimeout(() => setRejecting(null), INCORRECT_MS)
    },
    [context, packed, phase, correctSlugs, isLastRound]
  )

  const stateFor = useCallback(
    (slug) => {
      if (packed.has(slug)) return 'selected'
      if (rejecting === slug) return 'incorrect'
      return 'default'
    },
    [packed, rejecting]
  )

  return {
    context,
    round: roundIndex + 1,
    phase,
    startPacking,
    dropItem,
    stateFor,
    packed,
    feedback,
    packedCount: packed.size,
    correctTotal: correctSlugs.length,
    sessionComplete: phase === 'complete' && isLastRound,
  }
}
