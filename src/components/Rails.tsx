import { useScrollProgress } from './motion'

/** Vertically rotated margin metadata that tracks scroll progress. */
export function Rails() {
  const p = useScrollProgress()
  const pct = String(Math.round(p * 100)).padStart(3, '0')
  const Track = () => (
    <span className="relative block h-px w-20 bg-hair">
      <span className="absolute inset-y-0 left-0 bg-cobalt" style={{ width: `${p * 100}%` }} />
    </span>
  )
  return (
    <div aria-hidden className="pointer-events-none fixed inset-y-0 left-0 right-0 z-20 hidden xl:block">
      <div className="absolute left-0 top-0 flex h-full w-16 items-center justify-center">
        <div className="flex -rotate-90 items-center gap-4 whitespace-nowrap text-[9px] uppercase tracking-[0.28em] text-stone">
          <span>Curated Objects — Series 01</span>
          <Track />
          <span className="tabular-nums text-cobalt">{pct}</span>
        </div>
      </div>
      <div className="absolute right-0 top-0 flex h-full w-16 items-center justify-center">
        <div className="flex rotate-90 items-center gap-4 whitespace-nowrap text-[9px] uppercase tracking-[0.28em] text-stone">
          <span>Est. 2026 — Archive</span>
          <Track />
          <span className="tabular-nums text-cobalt">{pct}</span>
        </div>
      </div>
    </div>
  )
}
