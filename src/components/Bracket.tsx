import type { CSSProperties } from 'react'
import { useParallax } from './motion'

type Shape = 'tl' | 'tr' | 'bl' | 'br' | 'T' | 'bar'

/** Solid cobalt architectural corner frame with a gentle scroll parallax. */
export function Bracket({
  shape,
  w = 120,
  h = 180,
  className = '',
  range = 25,
}: {
  shape: Shape
  w?: number
  h?: number
  className?: string
  range?: number
}) {
  const ref = useParallax<HTMLDivElement>(range)
  const s = 'var(--stroke)'
  const bars: CSSProperties[] = []
  if (shape === 'T') {
    bars.push({ top: 0, left: 0, width: '100%', height: s })
    bars.push({ top: 0, left: `calc(50% - ${s} / 2)`, width: s, height: '100%' })
  } else if (shape === 'bar') {
    bars.push({ top: 0, left: 0, width: s, height: '100%' })
  } else {
    const vert = shape[1] === 'l' ? { left: 0 } : { right: 0 }
    const horiz = shape[0] === 't' ? { top: 0 } : { bottom: 0 }
    bars.push({ ...vert, top: 0, width: s, height: '100%' })
    bars.push({ ...horiz, left: 0, width: '100%', height: s })
  }
  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute z-0 [--stroke:18px] md:[--stroke:28px] will-change-transform ${className}`}
    >
      <div className="relative" style={{ width: w, height: h }}>
        {bars.map((b, i) => (
          <span key={i} className="absolute bg-cobalt" style={b} />
        ))}
      </div>
    </div>
  )
}
