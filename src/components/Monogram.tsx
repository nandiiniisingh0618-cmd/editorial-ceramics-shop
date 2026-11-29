import type { CSSProperties } from 'react'

/*
 * Renaissance letter construction (after Pacioli / Dürer): a Roman capital K
 * built on a square, its inscribed circle, axes, extended stroke lines and
 * serif circles, annotated with italic point labels. Coordinates use a
 * 100×100 em-square.
 */

const GUIDES: { d?: string; c?: [number, number, number]; r?: true }[] = [
  { r: true },
  { c: [50, 50, 50] },
  { d: 'M50 -8V108' },
  { d: 'M-8 50H108' },
  { d: 'M-12 100H112' },
  { d: 'M-6 0H106' },
  { d: 'M18 -6V106' },
  { d: 'M30 -6V106' },
  { d: 'M-3 101.5L86.6 -8' }, // arm, extended
  { d: 'M19.7 0L95 110' }, // leg, extended
  { d: 'M0 0L50 50' },
  { d: 'M8 100L50 50' },
  { c: [12, 6, 6] },
  { c: [36, 6, 6] },
  { c: [12, 94, 6] },
  { c: [36, 94, 6] },
  { c: [70, 6, 5] },
  { c: [91, 6, 5] },
  { c: [74, 94, 6] },
  { c: [100, 94, 6] },
  { c: [3, 96, 10] },
  { c: [104, 96, 10] },
  { c: [50, 103, 5] },
]

const LABELS: [string, number, number][] = [
  ['A', -7, -3],
  ['G', 51.5, -4],
  ['B', 104, -3],
  ['E', -11, 49],
  ['I', 52.5, 47.5],
  ['F', 106, 49],
  ['R', 37.5, 39],
  ['S', 20, 79],
  ['C', -7, 109],
  ['H', 51.5, 112],
  ['D', 104, 109],
]

export function ConstructionLines({
  labels = true,
  strokeWidth = 0.35,
  hairline = false,
  draw = false,
  only,
}: {
  labels?: boolean
  strokeWidth?: number
  /** keep 1 device-pixel strokes regardless of scale */
  hairline?: boolean
  draw?: boolean
  /** render only the first N guides */
  only?: number
}) {
  const ve = hairline ? ('non-scaling-stroke' as const) : undefined
  const list = only ? GUIDES.slice(0, only) : GUIDES
  return (
    <>
      <g fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={draw ? 'construct-draw' : ''}>
        {list.map((g, i) => {
          const style = { '--i': i } as CSSProperties
          if (g.r) return <rect key={i} x="0" y="0" width="100" height="100" pathLength={1} vectorEffect={ve} style={style} />
          if (g.c) return <circle key={i} cx={g.c[0]} cy={g.c[1]} r={g.c[2]} pathLength={1} vectorEffect={ve} style={style} />
          return <path key={i} d={g.d} pathLength={1} vectorEffect={ve} style={style} />
        })}
      </g>
      {labels && (
        <g fill="currentColor" className={`font-didone italic ${draw ? 'construct-fade' : ''}`} fontSize="5" stroke="none">
          {LABELS.map(([t, x, y]) => (
            <text key={t} x={x} y={y}>
              {t}
            </text>
          ))}
        </g>
      )}
    </>
  )
}

/** The solid Roman K: cupped serifs, hairline arm, thick leg. */
function Letter({ className = '' }: { className?: string }) {
  return (
    <g fill="currentColor" className={className}>
      <path d="M9 0H39Q30.5 0.4 30 8V92Q30.5 99.6 39 100H9Q17.5 99.6 18 92V8Q17.5 0.4 9 0Z" />
      <path d="M30 59.5L78.6 2.2Q76 0.6 70 0H95Q87.5 0.5 81.6 2.6L30 63.6Z" />
      <path d="M50.8 36.4L93.6 98Q95.4 99.8 101 100H73Q78.6 99.6 79.6 98L44 46.6Z" />
    </g>
  )
}

export function Monogram({
  className = '',
  detail = 'mark',
  draw = false,
}: {
  className?: string
  /** mark: square + circle only (small sizes). full: complete construction. */
  detail?: 'mark' | 'full'
  draw?: boolean
}) {
  const full = detail === 'full'
  return (
    <svg viewBox="-16 -14 134 132" className={`aspect-[134/132] w-auto overflow-visible ${className}`} aria-hidden>
      <g opacity={full ? 0.5 : 0.38}>
        {full ? (
          <ConstructionLines draw={draw} strokeWidth={0.3} />
        ) : (
          <ConstructionLines only={4} labels={false} hairline strokeWidth={0.6} />
        )}
      </g>
      <Letter className={draw ? 'construct-ink' : ''} />
    </svg>
  )
}

/** Faint full-construction watermark used as a background hint. */
export function ConstructionMark({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="-16 -14 134 132" className={`pointer-events-none overflow-visible ${className}`} style={style} aria-hidden>
      <ConstructionLines hairline strokeWidth={0.6} />
    </svg>
  )
}
