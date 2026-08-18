import { useEffect, useState } from 'react'
import ComponentGallery from './gallery/ComponentGallery'
import PostcardScreen from './screens/PostcardScreen'
import PackingScreen from './screens/PackingScreen'
import Checklist from './screens/Checklist'
import { useSession } from './state/useSession'

/**
 * Phase 4 scope: both rounds linked into one session, ending in the combined
 * checklist.
 *
 *   Hike postcard → pack → feedback → Dorm Life postcard → pack → feedback
 *   → combined checklist
 *
 * There is no transition screen between the rounds. The round-complete beat
 * shows in place, then the next context's postcard carries the shift.
 *
 * The PDF export is Phase 5 and is not wired here.
 * The Phase 1 component gallery stays reachable at #gallery for review.
 */
export default function App() {
  const [showGallery, setShowGallery] = useState(
    () => window.location.hash === '#gallery'
  )
  const session = useSession()

  useEffect(() => {
    const onHash = () => setShowGallery(window.location.hash === '#gallery')
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  if (showGallery) return <ComponentGallery />

  if (session.phase === 'postcard') {
    return <PostcardScreen context={session.context} onStart={session.startPacking} />
  }

  if (session.sessionComplete) return <Checklist />

  return <PackingScreen session={session} />
}
