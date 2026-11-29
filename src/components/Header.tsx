import { useEffect, useRef, useState } from 'react'
import { CloseIcon, SearchIcon } from './Icons'
import { Wordmark } from './StoneWordmark'
import { scrollToId } from './motion'

export const NAV = [
  { label: 'New Arrivals', id: 'stage' },
  { label: 'Exhibitions', id: 'edit' },
  { label: 'Artisans', id: 'artisans' },
  { label: 'Collection', id: 'collection' },
  { label: 'Journal', id: 'journal' },
  { label: 'Atelier', id: 'focus' },
  { label: 'Our Story', id: 'contact' },
]

const SUGGESTIONS = ['Moon jars', 'Celadon', 'Marble fragments', 'Henrik Aalto', 'Wood-fired']

export function Header({ bag }: { bag: number }) {
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    document.body.dataset.scrollLock = String(open)
    if (open) setTimeout(() => inputRef.current?.focus(), 250)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="relative z-30 bg-white">
      <div className="mx-auto grid max-w-[1200px] grid-cols-[1fr_auto_1fr] items-center px-5 pb-6 pt-7 md:px-8 xl:px-0 md:pt-9">
        <p className="hidden text-[10px] uppercase tracking-[0.2em] text-stone md:block">
          Seoul <span className="mx-2 text-hair">/</span> Paris <span className="mx-2 text-hair">/</span> Athens
        </p>
        <span className="md:hidden" />
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            scrollToId('top')
          }}
          className="group flex flex-col items-center text-ink-warm"
          aria-label="Keramos — home"
        >
          <Wordmark className="h-7 text-ink-warm transition-opacity duration-700 ease-museum group-hover:opacity-70 md:h-9" />
          <span className="mt-2.5 mr-[-0.36em] font-inscription text-[9px] font-light uppercase tracking-[0.36em] text-stone md:text-[10px]">
            house of curated objects
          </span>
        </a>
        <div className="flex items-center justify-end gap-5 text-[10px] uppercase tracking-[0.18em] md:gap-7 md:text-[11px]">
          <button
            onClick={() => setOpen(true)}
            className="group flex items-center gap-2 transition-colors duration-500 ease-museum hover:text-cobalt"
            aria-label="Open search"
          >
            <SearchIcon className="h-4 w-4" />
            <span className="hidden md:inline">Search</span>
          </button>
          <span className="tabular-nums">
            Bag <span className="text-cobalt">({bag})</span>
          </span>
        </div>
      </div>

      <nav className="border-y border-hair" aria-label="Primary">
        <ul className="no-scrollbar mx-auto flex max-w-[1200px] items-center gap-8 overflow-x-auto px-5 md:justify-center md:gap-11 md:px-8 xl:px-0">
          {NAV.map((n) => (
            <li key={n.id} className="shrink-0">
              <a
                href={`#${n.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId(n.id)
                }}
                className="group relative block py-4 text-[10px] font-medium uppercase tracking-[0.16em] text-ink transition-colors duration-500 ease-museum hover:text-cobalt md:text-[11px]"
              >
                {n.label}
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-cobalt transition-transform duration-700 ease-museum group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Search overlay */}
      <div
        className={`fixed inset-0 z-50 transition-[visibility] duration-700 ${open ? 'visible' : 'invisible delay-700'}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-white/70 backdrop-blur-sm transition-opacity duration-700 ease-museum ${open ? 'opacity-100' : 'opacity-0'}`}
        />
        <div
          className={`relative border-b border-hair bg-white transition-transform duration-700 ease-museum ${open ? 'translate-y-0' : '-translate-y-full'}`}
        >
          <div className="mx-auto max-w-[1200px] px-5 py-10 md:px-8 md:py-16 xl:px-0">
            <div className="mb-8 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-stone">
              <span>Search the archive</span>
              <button onClick={() => setOpen(false)} className="text-ink hover:text-cobalt" aria-label="Close search">
                <CloseIcon className="h-6 w-6" />
              </button>
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="flex items-end gap-4 border-b border-ink pb-3">
              <input
                ref={inputRef}
                placeholder="Objects, artisans, exhibitions"
                className="w-full bg-transparent font-display text-3xl uppercase tracking-[0.08em] text-cobalt outline-none placeholder:text-hair md:text-5xl"
              />
              <SearchIcon className="mb-2 h-6 w-6 shrink-0 text-cobalt" />
            </form>
            <div className="mt-6 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => inputRef.current && (inputRef.current.value = s)}
                  className="border border-hair px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-stone transition-colors duration-500 ease-museum hover:border-cobalt hover:text-cobalt"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
