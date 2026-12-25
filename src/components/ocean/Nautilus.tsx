// Logarithmic spiral with chamber walls, drawn like a museum plate.
const at = (t: number, k = 1) => {
  const r = 4 * Math.exp(0.17 * t) * k
  return `${(100 + r * Math.cos(t)).toFixed(1)} ${(100 + r * Math.sin(t)).toFixed(1)}`
}
const spiral = 'M' + Array.from({ length: 220 }, (_, i) => at(i * 0.09)).join('L')
const chambers = Array.from({ length: 26 }, (_, i) => {
  const t = 7 + i * 0.5
  return `M${at(t)}Q${at(t + 0.45, 0.7)} ${at(t, Math.exp(-0.17 * 2 * Math.PI))}`
}).join('')

export function Nautilus() {
  return (
    <svg viewBox="-10 -10 220 220" fill="none" stroke="currentColor" strokeWidth="0.8" aria-hidden="true" className="nautilus">
      <path d={spiral} pathLength="1" />
      <path d={chambers} opacity="0.55" />
    </svg>
  )
}
