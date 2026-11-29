import { useState } from 'react'
import { Bracket } from './Bracket'
import { SectionTitle } from './SectionTitle'
import { ArrowRight, BlockIcon, HalfBowlIcon, HexagonIcon, SemiCircleIcon, VesselIcon } from './Icons'
import { FadeUp, RevealImage, useMagnetic, useParallax } from './motion'
import { ConstructionMark } from './Monogram'
import { asset } from '../asset'

/** Faint Renaissance construction drawn behind a section, drifting on scroll. */
function Watermark({ className = '' }: { className?: string }) {
  const ref = useParallax<HTMLDivElement>(30)
  return (
    <div ref={ref} aria-hidden className={`pointer-events-none absolute z-0 ${className}`}>
      <ConstructionMark className="h-full w-full" />
    </div>
  )
}

const sectionCls = 'relative px-5 py-24 md:px-14 md:py-36'

/* ------------------------------------------------------------------ */

export function CuratedEdit() {
  const magnet = useMagnetic<HTMLAnchorElement>(30, 0.32)
  return (
    <section id="edit" className={sectionCls}>
      <Bracket shape="tl" w={110} h={210} className="-left-8 top-[46%] md:-left-16" />
      <SectionTitle icon={HexagonIcon} title="The Curated Edit" kicker="Web Exhibition — No. 07" fig="I" />
      <Watermark className="left-1/2 top-[22%] h-[min(92vw,720px)] w-[min(92vw,720px)] -translate-x-1/2 text-ink opacity-[0.07]" />

      <div className="relative z-10 grid items-center gap-12 md:grid-cols-[1fr_1.35fr_1fr] md:gap-10">
        <FadeUp className="order-2 md:order-1">
          <p className="text-[10px] uppercase tracking-[0.2em] text-stone">Signature Object</p>
          <h3 className="mt-4 font-display text-[28px] font-semibold uppercase leading-tight tracking-[0.12em] text-cobalt md:text-[32px]">
            The Heron
            <br />& The Hearth
          </h3>
          <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-cobalt">2026.09.04 — 2026.11.30</p>
          <p className="mt-6 max-w-[280px] font-display text-[19px] italic leading-relaxed text-ink">
            A single figure, poised between flight and stillness —
            <br className="hidden lg:block" /> shaped by fire, held by silence.
          </p>
        </FadeUp>

        <div className="order-1 md:order-2">
          <div className="relative">
            <RevealImage className="aspect-square bg-plaster">
              <img src={asset('img/bird-room.jpg')} alt="Ceramic heron on a stone mantel in a plaster-walled living room" className="h-full w-full object-cover" />
            </RevealImage>
            {/* studio cut-out inset, overlapping the lifestyle frame */}
            <RevealImage delay={350} className="absolute -bottom-8 -left-4 w-[34%] border-[6px] border-white bg-plaster shadow-[0_20px_40px_-20px_rgba(14,25,64,0.25)] md:-left-10">
              <img src={asset('img/bird.jpg')} alt="The Heron, studio view" className="aspect-[4/5] h-full w-full object-cover mix-blend-multiply" />
            </RevealImage>
          </div>
          <div className="mt-12 flex justify-between pl-[30%] text-[10px] uppercase tracking-[0.18em] text-stone md:pl-[26%]">
            <span>Wood-fired stoneware</span>
            <span>H. 64 cm</span>
          </div>
        </div>

        <div className="order-3 flex flex-col items-center gap-6">
          <a
            ref={magnet}
            href="#collection"
            className="group relative flex h-36 w-36 items-center justify-center transition-transform duration-700 ease-museum md:h-40 md:w-40"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible transition-transform duration-[1400ms] ease-museum group-hover:rotate-[24deg]" aria-hidden>
              <path
                d="M50 3.5 C63 5 77 9.5 86 20.5 C95 32 97.5 46 95 58 C92 72 83 84 70 91.5 C57 97.5 42 97 30 92 C16 85.5 6.5 73 4 59 C2 45 6.5 31 15.5 20.5 C24 10.5 37 3 50 3.5 Z"
                className="fill-transparent stroke-cobalt transition-[fill] duration-500 ease-museum group-hover:fill-cobalt/10"
                strokeWidth="1"
              />
              <path
                d="M50 9 L82 24 L91 57 L70 86 L32 88 L9 60 L18 25 Z"
                className="fill-none stroke-cobalt/40"
                strokeWidth="0.6"
              />
            </svg>
            <span className="relative text-[10px] font-medium uppercase tracking-[0.3em] text-cobalt">Explore</span>
          </a>
          <p className="text-center text-[10px] uppercase leading-relaxed tracking-[0.18em] text-stone">
            14 objects
            <br />3 artisans
          </p>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

const ARTISANS = [
  { name: 'Henrik Aalto', role: 'Stoneware & Wood Firing', img: asset('img/artisan1.jpg'), origin: 'Helsinki' },
  { name: 'Margaux Seo', role: 'Porcelain & Glaze Chemistry', img: asset('img/artisan2.jpg'), origin: 'Seoul' },
  { name: 'Ilias Marinos', role: 'Plaster & Classical Form', img: asset('img/artisan3.jpg'), origin: 'Athens' },
]

export function Artisans() {
  return (
    <section id="artisans" className={sectionCls}>
      <SectionTitle icon={HalfBowlIcon} title="Featured Artisans" kicker="Atelier & Collaborators" fig="II" />
      <div className="relative z-10 grid gap-14 sm:grid-cols-3 sm:gap-6 lg:gap-12">
        {ARTISANS.map((a, k) => (
          <article key={a.name} className="group text-center">
            <RevealImage delay={k * 120} className="relative aspect-[3/4] bg-plaster">
              <div className="relative h-full w-full overflow-hidden border border-transparent transition-colors duration-[450ms] ease-museum group-hover:border-cobalt">
                <img
                  src={a.img}
                  alt={`Portrait of ${a.name}`}
                  className="h-full w-full object-cover grayscale contrast-[1.1] transition-transform duration-[1200ms] ease-museum group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-cobalt opacity-0 mix-blend-multiply transition-opacity duration-[450ms] ease-museum group-hover:opacity-[0.85]" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-0 transition-opacity duration-[450ms] ease-museum group-hover:opacity-100 group-focus-within:opacity-100">
                  {['View Profile', 'Shop Pieces'].map((l, j) => (
                    <a
                      key={l}
                      href="#collection"
                      className="w-40 translate-y-3 border border-white bg-white py-3 text-[10px] font-medium uppercase tracking-[0.2em] text-cobalt transition-[transform,background-color,color] duration-700 ease-museum hover:bg-transparent hover:text-white group-hover:translate-y-0"
                      style={{ transitionDelay: `${j * 60}ms` }}
                    >
                      {l}
                    </a>
                  ))}
                </div>
                <span className="absolute left-4 top-4 text-[9px] uppercase tracking-[0.2em] text-white mix-blend-difference">
                  {a.origin}
                </span>
              </div>
            </RevealImage>
            <h3 className="mt-7 font-display text-[19px] font-semibold uppercase tracking-[0.16em] text-ink">{a.name}</h3>
            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-stone">{a.role}</p>
            <div className="mx-auto mt-5 h-px w-full bg-hair transition-colors duration-500 group-hover:bg-cobalt" />
            <a href="#artisans" className="mt-4 inline-block text-[10px] uppercase tracking-[0.24em] text-ink transition-colors duration-500 ease-museum hover:text-cobalt">
              More
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

type Product = { name: string; code: string; price: string; img: string; life: string; place: string }
const PRODUCTS: (Product | 'feature')[] = [
  { name: 'Tenmoku Moon Jar', code: 'KRM-0142', price: '€1,280', img: asset('img/jar.jpg'), life: asset('img/jar-life.jpg'), place: 'Provence' },
  { name: 'Celadon Fold No. 3', code: 'KRM-0131', price: '€2,400', img: asset('img/celadon.jpg'), life: asset('img/celadon-life.jpg'), place: 'Copenhagen' },
  'feature',
  { name: 'Selene Horse, Fragment', code: 'KRM-0087', price: '€4,900', img: asset('img/horse.jpg'), life: asset('img/horse-life.jpg'), place: 'The Library' },
  { name: 'Ash-Glazed Vessel', code: 'KRM-0156', price: '€860', img: asset('img/ashpot.jpg'), life: asset('img/ashpot-life.jpg'), place: 'The Salon' },
  { name: 'Linea Bottle', code: 'KRM-0119', price: '€540', img: asset('img/stripe.jpg'), life: asset('img/stripe-life.jpg'), place: 'Hotel Suite' },
  { name: 'Ochre Dove', code: 'KRM-0163', price: '€420', img: asset('img/ochrebird.jpg'), life: asset('img/ochrebird-life.jpg'), place: 'Santorini' },
  { name: 'Faience Column', code: 'KRM-0108', price: '€1,150', img: asset('img/turquoise.jpg'), life: asset('img/turquoise-life.jpg'), place: 'Paris' },
]

export function Collection({ onAdd }: { onAdd: () => void }) {
  const [added, setAdded] = useState<string | null>(null)
  return (
    <section id="collection" className={sectionCls}>
      <Bracket shape="tr" w={120} h={200} className="-right-6 top-16 md:-right-16" />
      <SectionTitle icon={VesselIcon} title="Collection" kicker="Autumn 2026 — Objects for Living" fig="III" />

      <div className="relative z-10 grid grid-cols-2 gap-x-4 gap-y-10 pb-10 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14 lg:pb-12">
        {PRODUCTS.map((p, k) =>
          p === 'feature' ? (
            <a key="feature" href="#journal" className="group block">
              <RevealImage delay={k * 80} className="aspect-square">
                <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-cobalt p-5 text-white md:p-7">
                  <img
                    src={asset('img/amphora-cobalt.jpg')}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-luminosity transition-[opacity,transform] duration-[1200ms] ease-museum group-hover:scale-[1.04] group-hover:opacity-55"
                  />
                  <span className="relative text-[9px] uppercase tracking-[0.22em] text-white/80 md:text-[10px]">Now on view</span>
                  <span className="relative font-display text-[20px] font-semibold uppercase leading-[1.15] tracking-[0.14em] md:text-[26px]">
                    See what's
                    <br />
                    on now
                  </span>
                  <span className="relative flex items-center justify-between border-t border-white/40 pt-3 text-[9px] uppercase tracking-[0.2em] md:text-[10px]">
                    Seasonal Archive
                    <ArrowRight className="h-4 w-4 transition-transform duration-700 ease-museum group-hover:translate-x-1.5" />
                  </span>
                </div>
              </RevealImage>
            </a>
          ) : (
            <article key={p.code} className="group even:translate-y-8 lg:even:translate-y-12">
              <RevealImage delay={k * 80} className="aspect-square">
                <div className="relative h-full w-full overflow-hidden border border-transparent bg-plaster transition-colors duration-[450ms] ease-museum group-hover:border-cobalt">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-contain p-2 mix-blend-multiply transition-transform duration-[900ms] ease-museum group-hover:scale-[0.97]"
                  />
                  {/* in-situ lifestyle view wipes up over the studio shot */}
                  <img
                    src={p.life}
                    alt={`${p.name} styled in an interior`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full scale-[1.06] object-cover transition-[clip-path,transform] duration-[900ms] ease-museum [clip-path:inset(100%_0_0_0)] group-hover:scale-100 group-hover:[clip-path:inset(0_0_0_0)]"
                  />
                  <span className="absolute left-3 top-3 bg-cobalt px-2 py-1 text-[8px] uppercase tracking-[0.2em] text-white opacity-0 transition-opacity delay-200 duration-500 group-hover:opacity-100 md:text-[9px]">
                    In situ — {p.place}
                  </span>
                  <button
                    onClick={() => {
                      onAdd()
                      setAdded(p.code)
                      setTimeout(() => setAdded((c) => (c === p.code ? null : c)), 1800)
                    }}
                    className="absolute inset-x-3 bottom-3 translate-y-[140%] bg-white py-2.5 text-[9px] font-medium uppercase tracking-[0.2em] text-cobalt transition-transform duration-700 ease-museum group-hover:translate-y-0 focus:translate-y-0 md:text-[10px]"
                  >
                    {added === p.code ? 'Added to bag' : 'Add to bag +'}
                  </button>
                </div>
              </RevealImage>
              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-[16px] font-semibold uppercase leading-tight tracking-[0.1em] md:text-[17px]">{p.name}</h3>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-stone md:text-[10px]">{p.code}</p>
                </div>
                <p className="text-[11px] tracking-[0.08em] text-cobalt">{p.price}</p>
              </div>
            </article>
          ),
        )}
      </div>

      <div className="relative z-10 mt-14 flex justify-center">
        <MoreButton label="More objects" />
      </div>
    </section>
  )
}

function MoreButton({ label }: { label: string }) {
  return (
    <button className="group relative overflow-hidden border border-ink px-12 py-4 text-[10px] font-medium uppercase tracking-[0.24em] transition-colors duration-700 ease-museum hover:border-cobalt hover:text-white">
      <span className="absolute inset-0 origin-bottom scale-y-0 bg-cobalt transition-transform duration-700 ease-museum group-hover:scale-y-100" />
      <span className="relative">{label}</span>
    </button>
  )
}

/* ------------------------------------------------------------------ */

const JOURNAL = [
  { cat: 'Essay — 12 min', title: 'Craftsmanship & Form', img: asset('img/porcelain.jpg'), date: '2026.09.18' },
  { cat: 'Archive — 08 min', title: 'The Studio Process', img: asset('img/studio.jpg'), date: '2026.08.29' },
  { cat: 'Research — 15 min', title: 'Material Studies', img: asset('img/minerals.jpg'), date: '2026.08.02' },
]

export function Journal() {
  return (
    <section id="journal" className={sectionCls}>
      <Bracket shape="br" w={130} h={190} className="-right-6 bottom-6 md:-right-16" />
      <SectionTitle icon={BlockIcon} title="The Library" kicker="Journal & Archive" fig="V" />
      <div className="relative z-10 grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-8">
        {JOURNAL.map((j, k) => (
          <a key={j.title} href="#journal" className="group block">
            <RevealImage delay={k * 120} className="aspect-[4/3] bg-plaster">
              <div className="h-full w-full overflow-hidden">
                <img
                  src={j.img}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-museum group-hover:scale-[1.03]"
                />
              </div>
            </RevealImage>
            <div className="relative overflow-hidden border-x border-b border-hair px-5 py-5 transition-colors duration-700 ease-museum group-hover:border-cobalt">
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-cobalt transition-transform duration-700 ease-museum group-hover:scale-y-100" />
              <div className="relative flex items-end justify-between gap-4 transition-colors duration-500 ease-museum group-hover:text-white">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-stone transition-colors duration-500 group-hover:text-white/70 md:text-[10px]">
                    {j.cat}
                  </p>
                  <h3 className="mt-2 font-display text-[19px] font-semibold uppercase tracking-[0.12em] text-cobalt transition-colors duration-500 group-hover:text-white">
                    {j.title}
                  </h3>
                </div>
                <span className="text-[9px] tracking-[0.16em] md:text-[10px]">{j.date}</span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

const FOCUS = [
  { img: asset('img/hands.jpg'), title: 'Hands at the Wheel', note: 'On patience as a material' },
  { img: asset('img/muses.jpg'), title: 'The Three Muses', note: 'Classical form, recast in blue', tint: true },
]

export function BrandFocus() {
  return (
    <section id="focus" className={`${sectionCls} md:pb-44`}>
      <SectionTitle icon={SemiCircleIcon} title="Brand Focus" kicker="House of Keramos" fig="VI" />
      <Watermark className="left-1/2 top-[30%] h-[520px] w-[520px] -translate-x-1/2 text-ink opacity-[0.06]" />
      <div className="relative z-10 grid items-center gap-8 md:grid-cols-[1fr_minmax(0,320px)_minmax(0,320px)_1fr] md:gap-8">
        <FadeUp className="text-center md:text-right">
          <p className="font-display text-[15px] font-semibold uppercase tracking-[0.32em] text-cobalt">The Craftsmanship</p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-stone">Read the essay</p>
        </FadeUp>
        {FOCUS.map((f, k) => (
          <a key={f.title} href="#journal" className="group block">
            <RevealImage delay={k * 140} className="aspect-square bg-plaster">
              <div className="relative h-full w-full overflow-hidden">
                <img
                  src={f.img}
                  alt={f.title}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-[1200ms] ease-museum group-hover:scale-[1.03] ${'tint' in f ? 'grayscale contrast-[1.15] brightness-[1.1]' : ''}`}
                />
                {'tint' in f && <div className="pointer-events-none absolute inset-0 bg-cobalt mix-blend-screen" />}
              </div>
            </RevealImage>
            <p className="mt-4 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-cobalt">{f.title}</p>
            <p className="mt-1 text-center font-display text-[15px] italic text-stone">{f.note}</p>
          </a>
        ))}
        <FadeUp className="text-center md:text-left" delay={120}>
          <p className="font-display text-[15px] font-semibold uppercase tracking-[0.32em] text-cobalt">The Story</p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-stone">Since 2026</p>
        </FadeUp>
      </div>
    </section>
  )
}
