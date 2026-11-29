import { useState, type SVGProps } from 'react'
import { SectionTitle } from './SectionTitle'
import { RevealImage } from './motion'
import { asset } from '../asset'

const IMG = asset('img/living.jpg')

// Positions are percentages of the 16:9 photograph.
const SPOTS = [
  { x: 4.7, y: 70, name: 'Tenmoku Moon Jar', meta: 'Stoneware, H. 42 cm', price: '€1,280' },
  { x: 13.8, y: 64, name: 'Faience Column', meta: 'Crackle glaze, H. 58 cm', price: '€1,150' },
  { x: 17.4, y: 63, name: 'Kouros Head, Plaster', meta: 'Cast after the Archaic', price: '€2,100' },
  { x: 52.6, y: 81, name: 'Hearth Bowl', meta: 'Blackened stoneware, Ø 38 cm', price: '€690' },
]

export function Living({ onAdd }: { onAdd: () => void }) {
  const [active, setActive] = useState<number | null>(null)
  const [added, setAdded] = useState<number[]>([])

  const add = (k: number) => {
    if (added.includes(k)) return
    onAdd()
    setAdded((a) => [...a, k])
  }

  return (
    <section id="living" className="relative py-24 md:py-36">
      <div className="px-5 md:px-14">
        <SectionTitle icon={RoomIcon} title="Living With Objects" kicker="Shop the Room — The Salon at Villa Ammos" fig="IV" />
      </div>

      {/* full-bleed beyond the 1200px grid */}
      <div className="relative z-10 mx-[calc(50%-50vw)]">
        <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/9]" onMouseLeave={() => setActive(null)}>
          <RevealImage className="absolute inset-0">
            <img src={IMG} alt="Double-height salon with plaster walls, linen sofa and a curated arrangement of ceramics" className="h-full w-full object-cover object-[12%_50%] sm:object-center" />
          </RevealImage>

          {SPOTS.map((s, k) => {
            const open = active === k
            const flip = s.x > 60
            return (
              <div
                key={s.name}
                className={`absolute hidden sm:block ${open ? 'z-20' : 'z-10'}`}
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
              >
                <button
                  onMouseEnter={() => setActive(k)}
                  onFocus={() => setActive(k)}
                  onClick={() => setActive(open ? null : k)}
                  aria-label={`${s.name}, ${s.price}`}
                  aria-expanded={open}
                  className="relative -ml-4 -mt-4 flex h-8 w-8 items-center justify-center"
                >
                  <span className="absolute inset-0 animate-ping rounded-full bg-white/50 [animation-duration:2.4s]" />
                  <span
                    className={`relative flex h-8 w-8 items-center justify-center rounded-full border text-[9px] font-medium tabular-nums transition-colors duration-500 ease-museum ${
                      open ? 'border-cobalt bg-cobalt text-white' : 'border-white bg-white/85 text-cobalt backdrop-blur'
                    }`}
                  >
                    {String(k + 1).padStart(2, '0')}
                  </span>
                </button>

                <div
                  className={`absolute top-1/2 w-64 -translate-y-1/2 bg-white p-3 shadow-[0_30px_60px_-25px_rgba(14,25,64,0.4)] transition-[opacity,transform] duration-700 ease-museum ${
                    flip ? 'right-8' : 'left-8'
                  } ${open ? 'pointer-events-auto translate-x-0 opacity-100' : `pointer-events-none opacity-0 ${flip ? 'translate-x-3' : '-translate-x-3'}`}`}
                >
                  <div className="flex gap-3">
                    {/* thumbnail cropped from the room photograph itself */}
                    <span
                      className="h-20 w-16 shrink-0 bg-plaster"
                      style={{ backgroundImage: `url(${IMG})`, backgroundSize: '900%', backgroundPosition: `${s.x}% ${s.y - 4}%` }}
                    />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="font-display text-[15px] font-semibold uppercase leading-tight tracking-[0.1em]">{s.name}</p>
                      <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-stone">{s.meta}</p>
                      <p className="mt-auto text-[11px] text-cobalt">{s.price}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => add(k)}
                    className="mt-3 w-full bg-cobalt py-2.5 text-[9px] font-medium uppercase tracking-[0.2em] text-white transition-colors duration-500 hover:bg-cobalt-deep"
                  >
                    {added.includes(k) ? 'Added to bag' : 'Add to bag +'}
                  </button>
                </div>
              </div>
            )
          })}

          <p className="pointer-events-none absolute bottom-5 left-5 text-[9px] uppercase tracking-[0.22em] text-white/90 md:bottom-8 md:left-14 md:text-[10px]">
            Photographed at Villa Ammos, Paros — Golden hour
          </p>
        </div>
      </div>

      {/* shop-the-room ledger */}
      <ol className="relative z-10 mx-5 mt-0 grid grid-cols-1 border-b border-hair sm:grid-cols-2 md:mx-14 lg:grid-cols-4">
        {SPOTS.map((s, k) => (
          <li
            key={s.name}
            onMouseEnter={() => setActive(k)}
            onMouseLeave={() => setActive(null)}
            className={`group flex items-center justify-between gap-4 border-hair bg-white px-1 py-5 transition-colors duration-500 sm:px-5 lg:border-l lg:last:border-r ${
              active === k ? 'text-cobalt' : ''
            }`}
          >
            <span className="flex items-baseline gap-4">
              <span className="text-[10px] tabular-nums text-cobalt">{String(k + 1).padStart(2, '0')}</span>
              <span className="font-display text-[15px] font-semibold uppercase tracking-[0.1em]">{s.name}</span>
            </span>
            <button onClick={() => add(k)} className="text-[10px] uppercase tracking-[0.16em] text-stone transition-colors hover:text-cobalt">
              {added.includes(k) ? 'Added' : s.price}
            </button>
          </li>
        ))}
      </ol>
    </section>
  )
}

function RoomIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 28V12a11 11 0 0 1 22 0v16" />
      <path d="M2.5 28h27" />
      <path d="M12 28v-6.5a4 4 0 0 1 8 0V28" />
    </svg>
  )
}
