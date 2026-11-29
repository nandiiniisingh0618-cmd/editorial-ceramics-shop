import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight } from './Icons'
import { Bracket } from './Bracket'
import { asset } from '../asset'

const SLIDES = [
  {
    img: asset('img/hero-1.jpg'),
    title: 'The Art of Stillness',
    sub: 'Autumn Collection',
    stamp: 'Edition 01 — 09.2026 / 12.2026',
    caption: 'Ember Vessel on travertine — Villa Ammos, Paros',
  },
  {
    img: asset('img/hero-2.jpg'),
    title: 'Fragments of Olympus',
    sub: 'Marble & Memory',
    stamp: 'Edition 02 — 10.2026 / 01.2027',
    caption: 'Selene Horse, Pentelic marble — Kolonaki, Athens',
  },
  {
    img: asset('img/hero-3.jpg'),
    title: 'Celadon Hours',
    sub: 'Studies in Glaze',
    stamp: 'Edition 03 — 11.2026 / 02.2027',
    caption: 'The Celadon Table — Bukchon, Seoul',
  },
]

export function Hero() {
  const [i, setI] = useState(0)
  const go = (d: number) => setI((v) => (v + d + SLIDES.length) % SLIDES.length)

  useEffect(() => {
    const t = setTimeout(() => go(1), 7000)
    return () => clearTimeout(t)
  }, [i])

  const s = SLIDES[i]

  return (
    <section id="stage" className="relative pt-10 md:pt-16" aria-roledescription="carousel">
      <Bracket shape="T" w={150} h={170} className="-right-6 top-0 md:-right-14 md:-top-4" />
      <Bracket shape="tr" w={90} h={230} className="right-24 top-28 hidden md:block" range={18} />

      <div className="relative z-10 mx-5 md:mx-14">
        <div className="relative">
        {/* construction points at the stage corners — a quiet nod to the monogram */}
        {[
          ['A', '-left-5 -top-5'],
          ['B', '-right-5 -top-5'],
          ['C', '-left-5 -bottom-5'],
          ['D', '-right-5 -bottom-5'],
        ].map(([l, pos]) => (
          <span key={l} aria-hidden className={`pointer-events-none absolute hidden font-didone text-[11px] italic text-stone/60 md:block ${pos}`}>
            {l}
          </span>
        ))}
        <span aria-hidden className="pointer-events-none absolute -top-3 left-1/2 hidden h-3 w-px bg-hair md:block" />
        <span aria-hidden className="pointer-events-none absolute -bottom-3 left-1/2 hidden h-3 w-px bg-hair md:block" />
        <div className="relative aspect-[4/5] overflow-hidden bg-stage sm:aspect-[16/9] lg:aspect-[16/8]">
          {SLIDES.map((sl, k) => (
            <img
              key={sl.img}
              src={sl.img}
              alt={sl.caption}
              className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] ease-museum ${
                k === i ? 'scale-100 opacity-100 duration-[2400ms]' : 'scale-[1.06] opacity-0 duration-[1600ms]'
              }`}
            />
          ))}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cobalt-deep/40 via-transparent to-cobalt-deep/10" />
          <p className="absolute right-5 top-5 text-[9px] uppercase tracking-[0.2em] text-white md:right-8 md:top-7 md:text-[10px]">
            {String(i + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
          </p>
          <p
            key={s.caption}
            className="title-in absolute bottom-5 right-5 max-w-[60%] text-right text-[9px] uppercase tracking-[0.2em] text-white md:bottom-7 md:right-8 md:text-[10px]"
          >
            {s.caption}
          </p>
        </div>

        <button
          onClick={() => go(-1)}
          aria-label="Previous exhibition"
          className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-cobalt text-white transition-[background-color,transform] duration-500 ease-museum hover:scale-105 hover:bg-cobalt-deep md:-left-6 md:h-14 md:w-14"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => go(1)}
          aria-label="Next exhibition"
          className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-hair bg-white text-ink transition-[border-color,color,transform] duration-500 ease-museum hover:scale-105 hover:border-cobalt hover:text-cobalt md:-right-6 md:h-14 md:w-14"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
        </div>

        {/* Overlapping title block */}
        <div className="relative -mt-12 w-[88%] bg-white pr-6 pt-7 md:-mt-20 md:w-auto md:max-w-[560px] md:pr-12 md:pt-10">
          <div key={i} className="title-in">
            <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-stone">Now on view</p>
            <h1 className="font-display text-[30px] font-semibold uppercase leading-[1.05] tracking-[0.1em] text-cobalt md:text-[46px]">
              {s.title}
              <span className="block text-[18px] font-medium tracking-[0.18em] md:text-[22px]">— {s.sub}</span>
            </h1>
            <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-cobalt md:text-[11px]">{s.stamp}</p>
          </div>
        </div>

        <div className="mt-10 flex justify-center gap-3" role="tablist">
          {SLIDES.map((sl, k) => (
            <button
              key={sl.img}
              role="tab"
              aria-selected={k === i}
              aria-label={`Show ${sl.title}`}
              onClick={() => setI(k)}
              className="p-1"
            >
              <span
                className={`block h-[6px] w-[6px] transition-colors duration-500 ease-museum ${k === i ? 'bg-cobalt' : 'bg-hair hover:bg-stone'}`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
