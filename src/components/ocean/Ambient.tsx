import { useEffect, useRef, useSyncExternalStore, type CSSProperties } from 'react'
import './ambient.css'

export type Scene = 'intro' | 'home' | 'archive' | 'deep' | 'vault' | 'current' | 'lost'

// [bubbles, jellyfish, light rays, particles]
const scenes: Record<Scene, [number, number, number, number]> = {
  intro: [18, 3, 3, 18],
  home: [10, 2, 2, 8],
  archive: [5, 0, 0, 7],
  deep: [0, 1, 3, 5],
  vault: [8, 0, 1, 4],
  current: [3, 0, 0, 0],
  lost: [8, 1, 2, 8],
}

// Stable pseudo-random value from 0 to 1, so renders never reshuffle the water.
const rand = (n: number) => {
  const x = Math.sin(n * 91.73) * 43758.5453
  return x - Math.floor(x)
}
const items = (count: number) => Array.from({ length: count }, (_, i) => i)

// A wave travelling down one tentacle: each bend lags the one above it.
const tentacle = (x: number, length: number, sway: number) =>
  Array.from({ length: 5 }, (_, k) => {
    const bend = (lag: number) => (x + sway * Math.sin((k * Math.PI) / 2 - lag)).toFixed(1)
    return `M${x} 46C${bend(0)} ${46 + length * 0.33} ${bend(1.6)} ${46 + length * 0.66} ${bend(3.2)} ${46 + length}`
  })

const bell = (w: number, top: number) => {
  const step = (w * 2) / 4
  const hem = `q${-step / 2} -7 ${-step} 0`.concat(' ').repeat(4)
  return `M${40 - w} 46C${40 - w} ${top} ${40 + w} ${top} ${40 + w} 46${hem}Z`
}
const bellFrames = [bell(32, -8), bell(27, -14), bell(33, -6), bell(32, -8)].join(';')

// [x, length, sway, seconds, line width]
const tentacles = [
  [13, 62, 7, 4.2, 0.8], [22, 76, 9, 5.1, 1], [31, 58, 8, 3.7, 2.2], [37, 84, 10, 4.8, 1],
  [44, 66, 9, 4.1, 2.4], [51, 80, 8, 5.4, 1], [59, 60, 9, 3.9, 0.8], [67, 70, 7, 4.6, 1],
]

function Jellyfish({ index, still }: { index: number; still: boolean }) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const sync = () => (document.hidden ? ref.current?.pauseAnimations() : ref.current?.unpauseAnimations())
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [])

  return (
    <div className={`jelly jelly-${index + 1}`}>
      <svg ref={ref} viewBox="0 0 80 132" fill="none" stroke="currentColor" strokeLinecap="round">
        {tentacles.map(([x, length, sway, seconds, width]) => {
          const frames = tentacle(x, length, sway)
          return (
            <path key={x} d={frames[0]} strokeWidth={width} opacity="0.8">
              {!still && <animate attributeName="d" values={frames.join(';')} dur={`${seconds}s`} begin={`-${index * 1.7 + x / 20}s`} repeatCount="indefinite" />}
            </path>
          )
        })}
        <path d={bell(32, -8)} fill="currentColor" fillOpacity="0.22">
          {!still && <animate attributeName="d" values={bellFrames} keyTimes="0;0.3;0.7;1" dur="4s" begin={`-${index * 1.3}s`} repeatCount="indefinite" />}
        </path>
        <path d="M18 34C20 10 52 6 62 26M40 6q-3 18 0 34M27 12q-7 14-4 28M53 12q7 14 4 28" opacity="0.45" />
      </svg>
    </div>
  )
}

// SVG animation ignores the CSS motion setting, so read it here.
const motionQuery = '(prefers-reduced-motion: reduce)'
const watchMotion = (notify: () => void) => {
  const query = window.matchMedia(motionQuery)
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}

export function Ambient({ scene }: { scene: Scene }) {
  const ref = useRef<HTMLDivElement>(null)
  const [bubbles, jellies, rays, specks] = scenes[scene]
  const still = useSyncExternalStore(watchMotion, () => window.matchMedia(motionQuery).matches)

  useEffect(() => {
    // Pause in hidden tabs without re-rendering React.
    const sync = () => ref.current?.classList.toggle('is-paused', document.hidden)
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [])

  return (
    <div ref={ref} className={`ambient ambient-${scene}`} aria-hidden="true">
      {items(rays).map((i) => <span key={`r${i}`} className={`ray ray-${i + 1}`} />)}
      {items(jellies).map((i) => <Jellyfish key={`j${i}`} index={i} still={still} />)}
      {scene === 'deep' && (
        <svg className="shoal" viewBox="0 0 120 50" fill="currentColor">
          {[[0, 12], [38, 0], [46, 30], [86, 16]].map(([x, y]) => (
            <path key={x} d={`M${x} ${y + 8}q11-11 24 0l8-6v12l-8-6q-13 11-24 0Z`} />
          ))}
        </svg>
      )}
      {items(bubbles).map((i) => (
        <span key={`b${i}`} className="bubble" style={{
          left: `${(i * 61.8 + 4) % 96}%`,
          '--size': `${5 + rand(i + 1) * 13}px`,
          '--alpha': 0.25 + rand(i + 2) * 0.35,
          '--drift': `${(rand(i + 3) - 0.5) * 70}px`,
          animationDuration: `${14 + rand(i + 4) * 14}s, ${2 + rand(i + 6) * 2}s`,
          animationDelay: `${-rand(i + 5) * 28}s, ${-rand(i + 7) * 3}s`,
        } as CSSProperties} />
      ))}
      {items(specks).map((i) => (
        <span key={`s${i}`} className="speck" style={{
          left: `${rand(i + 20) * 98}%`,
          top: `${rand(i + 40) * 96}%`,
          animationDuration: `${5 + rand(i + 60) * 7}s`,
          animationDelay: `${-rand(i + 80) * 12}s`,
        }} />
      ))}
    </div>
  )
}
