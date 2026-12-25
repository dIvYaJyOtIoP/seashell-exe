import { useCallback, useEffect, useState } from 'react'
import { Ambient } from '../../components/ocean/Ambient'
import { Motif } from '../../components/ocean/Motif'

const AUTO_ENTER_MS = 7000
const EXIT_MS = 600

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function Intro({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false)

  const enter = useCallback(() => {
    if (reducedMotion()) onDone()
    else setLeaving(true)
  }, [onDone])

  useEffect(() => {
    if (leaving) {
      const exit = window.setTimeout(onDone, EXIT_MS)
      return () => window.clearTimeout(exit)
    }
    // With reduced motion the screen is still and waits for the visitor.
    if (reducedMotion()) return
    const auto = window.setTimeout(enter, AUTO_ENTER_MS)
    return () => window.clearTimeout(auto)
  }, [leaving, enter, onDone])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onDone()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onDone])

  return (
    <main className={leaving ? 'intro intro-leaving' : 'intro'}>
      <Ambient scene="intro" />
      <div aria-hidden="true">
        <div className="intro-caustics" />
        <Motif name="coral" className="intro-coral intro-coral-a" />
        <Motif name="coral" className="intro-coral intro-coral-b" />
      </div>

      <div className="intro-content">
        <Motif name="shell" className="intro-rise size-16 text-shell" />
        <h1 className="intro-rise intro-title">SEASHELL.EXE</h1>
        <p className="intro-rise intro-tagline">A New Wave Begins.</p>
        <p className="intro-rise intro-dept">Department of Zoology</p>
        <button type="button" className="intro-enter" onClick={enter} autoFocus>
          Enter the ocean
        </button>
        <button type="button" className="intro-skip" onClick={onDone}>Skip intro</button>
      </div>
    </main>
  )
}
