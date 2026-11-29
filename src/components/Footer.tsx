import { useState } from 'react'
import { ArrowRight } from './Icons'
import { ConstructionMark } from './Monogram'
import { Wordmark } from './StoneWordmark'

const LINKS = ['About Us', 'Stockists', 'FAQ', 'Contact', 'Privacy']

export function Footer() {
  const [sent, setSent] = useState(false)
  return (
    <footer id="contact" className="relative z-10 overflow-hidden bg-cobalt text-white">
      <ConstructionMark className="absolute -right-24 -top-16 h-[620px] text-white opacity-[0.09]" />
      <div className="relative mx-auto max-w-[1200px] px-5 pb-12 pt-20 md:px-14 md:pt-24">
        <div className="grid gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <h2 className="font-display text-[22px] font-semibold uppercase tracking-[0.24em]">Newsletter</h2>
            <p className="mt-3 max-w-[320px] text-[12px] leading-relaxed text-white/70">
              Exhibition previews, artisan letters and first access to new objects — sent four times a year.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
              className="mt-8 flex max-w-[380px] items-center border-b border-white/60 transition-colors duration-500 focus-within:border-white"
            >
              <input
                type="email"
                required
                disabled={sent}
                placeholder={sent ? 'Thank you — you are on the list' : 'Enter your email'}
                aria-label="Email address"
                className="w-full bg-transparent py-3 text-[11px] uppercase tracking-[0.2em] text-white outline-none placeholder:text-white/60"
              />
              <button type="submit" aria-label="Subscribe" disabled={sent} className="group p-2">
                <ArrowRight className="h-5 w-5 transition-transform duration-700 ease-museum group-hover:translate-x-1" />
              </button>
            </form>
          </div>

          <nav className="md:col-span-2 md:col-start-7" aria-label="Footer">
            <h3 className="mb-5 text-[10px] uppercase tracking-[0.24em] text-white/60">House</h3>
            <ul className="space-y-3">
              {LINKS.map((l) => (
                <li key={l}>
                  <a href="#contact" className="group relative text-[11px] uppercase tracking-[0.18em]">
                    {l}
                    <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-700 ease-museum group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <h3 className="mb-5 text-[10px] uppercase tracking-[0.24em] text-white/60">Atelier</h3>
            <address className="space-y-1 text-[11px] not-italic uppercase leading-relaxed tracking-[0.16em]">
              <p>14 Rue de Lille</p>
              <p>75007 Paris</p>
              <p className="pt-3 text-white/60">Tue — Sat</p>
              <p>11:00 — 19:00</p>
            </address>
          </div>

          <div className="md:col-span-2">
            <h3 className="mb-5 text-[10px] uppercase tracking-[0.24em] text-white/60">Contact</h3>
            <div className="space-y-1 text-[11px] uppercase leading-relaxed tracking-[0.16em]">
              <p>+33 1 42 60 00 26</p>
              <p className="normal-case tracking-[0.08em]">studio@keramos.house</p>
              <p className="pt-3 text-white/60">Seoul — Athens</p>
              <p>By appointment</p>
            </div>
          </div>
        </div>

        <div className="mt-24 flex flex-col items-center border-t border-white/20 pt-12">
          <Wordmark className="h-12 text-white md:h-16" />
          <p className="mt-6 text-[9px] uppercase tracking-[0.22em] text-white/60">
            © 2026 Keramos — House of Curated Objects. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
