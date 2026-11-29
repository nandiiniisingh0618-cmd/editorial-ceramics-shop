import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { scrollToId } from './motion'
import { asset } from '../asset'

/** Low-key editorial spec type: small, tight, uppercase grotesk. */
const SPEC = 'font-grotesk text-[10px] font-medium uppercase leading-[1.15] tracking-[0.01em] md:text-[11px]'

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
const seg = (v: number, a: number, b: number) => clamp01((v - a) / (b - a))
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.55'/></svg>\")"

/**
 * Scroll-driven entrance: two marble statues flank a temple colonnade, turn
 * and part like doors as the camera pushes through, then dissolve in a soft
 * blur into the site. All motion is driven by CSS variables set per frame.
 */
export function Intro() {
  const ref = useRef<HTMLElement>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight
      const v = clamp01(-r.top / total)
      const s = el.style
      s.setProperty('--v', v.toFixed(4))
      s.setProperty('--p', easeInOut(seg(v, 0.04, 0.8)).toFixed(4))
      s.setProperty('--t', seg(v, 0, 0.2).toFixed(4))
      s.setProperty('--m', Math.min(seg(v, 0.26, 0.4), 1 - seg(v, 0.54, 0.66)).toFixed(4))
      s.setProperty('--e', easeInOut(seg(v, 0.66, 0.98)).toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const statueFilter = (side: 'l' | 'r') =>
    `grayscale(0.85) brightness(${side === 'l' ? 1.04 : 1.06}) contrast(0.96) drop-shadow(0 34px 44px rgba(60,62,70,0.2)) blur(calc(var(--p) * var(--p) * 9px))`

  const left: CSSProperties = {
    transform:
      'translate3d(calc(var(--p) * -52vw), calc(var(--p) * 8vh), 0) rotateY(calc(var(--p) * 42deg)) scale(calc(1 + var(--p) * 0.95))',
    transformOrigin: '50% 100%',
    filter: statueFilter('l'),
  }
  const right: CSSProperties = {
    transform:
      'translate3d(calc(var(--p) * 52vw), calc(var(--p) * 8vh), 0) rotateY(calc(var(--p) * -42deg)) scale(calc(1 + var(--p) * 0.95))',
    transformOrigin: '50% 100%',
    filter: statueFilter('r'),
  }

  return (
    <section
      ref={ref}
      aria-label="Entrance"
      className="relative h-[300vh] bg-[#ebeae6] md:h-[340vh]"
      style={{ '--v': 0, '--p': 0, '--t': 0, '--m': 0, '--e': 0 } as CSSProperties}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden [perspective:1400px]">
        {/* Solid plaster wall: a soft overhead wash and gentle falloff, no imagery */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 50% 30%, #f3f2ef 0%, #ebeae6 55%, #e1e0db 100%)',
            filter: 'brightness(calc(1 + var(--e) * 0.08))',
          }}
        />
        {/* light grows as the statues part */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 34% 46% at 50% 50%, rgba(255,255,255,0.9), rgba(255,255,255,0) 72%)',
            opacity: 'calc(var(--p) * 0.85)',
            transform: 'scale(calc(1 + var(--p) * 1.4))',
          }}
        />
        {/* a faint floor line where the wall meets the ground */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[18svh] bg-gradient-to-t from-[#dad9d3]/80 to-transparent" />

        {/* Giant cropped grotesk name, behind the statues; parts and fades on scroll */}
        <div
          className="absolute inset-0 z-[5] select-none font-grotesk font-black uppercase text-ink"
          style={{ opacity: 'calc(1 - var(--t) * 1.1)' }}
        >
          <h1 className="sr-only">Keramos</h1>
          {/* desktop: two horizontal rows bleeding off the edges */}
          <div aria-hidden className={`hidden transition-opacity duration-[1600ms] ease-museum md:block ${loaded ? 'opacity-100' : 'opacity-0'}`}>
            <span
              className="absolute left-[-0.035em] top-[-0.17em] leading-[0.8] tracking-[-0.055em]"
              style={{ fontSize: 'min(62svh, 35vw)', transform: 'translateX(calc(var(--t) * -18vw))' }}
            >
              Kera
            </span>
            <span
              className="absolute bottom-[-0.15em] right-[-0.03em] leading-[0.8] tracking-[-0.055em]"
              style={{ fontSize: 'min(62svh, 35vw)', transform: 'translateX(calc(var(--t) * 18vw))' }}
            >
              Mos
            </span>
          </div>
          {/* mobile: two rotated columns reading bottom-to-top, as on a poster */}
          <div aria-hidden className={`transition-opacity duration-[1600ms] ease-museum md:hidden ${loaded ? 'opacity-100' : 'opacity-0'}`}>
            <span
              className="absolute bottom-[-0.06em] left-[1vw] leading-[0.76] tracking-[-0.05em] [writing-mode:vertical-rl]"
              style={{ fontSize: '64vw', transform: 'rotate(180deg) translateY(calc(var(--t) * 20vh))' }}
            >
              Kera
            </span>
            <span
              className="absolute right-[1vw] top-[-0.04em] leading-[0.76] tracking-[-0.05em] [writing-mode:vertical-rl]"
              style={{ fontSize: '64vw', transform: 'rotate(180deg) translateY(calc(var(--t) * -20vh))' }}
            >
              Mos
            </span>
          </div>
        </div>

        {/* Spec sheet laid over everything; difference blend flips it light over the letters */}
        <div
          className={`${SPEC} pointer-events-none absolute inset-0 z-20 flex flex-col justify-between px-5 pb-24 pt-6 text-white mix-blend-difference md:px-10 md:pb-28 md:pt-9`}
          style={{
            opacity: 'calc(1 - var(--t))',
            filter: 'blur(calc(var(--t) * 8px))',
          }}
        >
          <div className={`grid grid-cols-2 gap-x-6 gap-y-5 transition-opacity delay-700 duration-[1400ms] md:grid-cols-4 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4">
              <dt>Object:</dt>
              <dd>Marble &amp; Clay</dd>
              <dt>Edition:</dt>
              <dd>Series 01</dd>
              <dt>Est.:</dt>
              <dd>MMXXVI</dd>
            </dl>
            <p className="text-right">
              The Hall of Stillness
              <br />
              Autumn 2026
              <br />
              By appointment
            </p>
            <dl className="hidden grid-cols-[auto_1fr] gap-x-4 md:grid">
              <dt>Origin:</dt>
              <dd>Athens — Seoul</dd>
              <dt>Atelier:</dt>
              <dd>Paris</dd>
            </dl>
            <p className="hidden text-right md:block">
              Archive No.:
              <br />
              KRM-2026-001
            </p>
          </div>

          <div className={`grid grid-cols-2 gap-x-6 transition-opacity delay-[900ms] duration-[1400ms] md:grid-cols-4 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
            <p>
              Keramos
              <br />
              House of Curated Objects
            </p>
            <p className="text-right md:col-start-2">
              14 Objects
              <br />3 Artisans
            </p>
            <dl className="hidden grid-cols-[auto_1fr] gap-x-4 md:grid">
              <dt>Item:</dt>
              <dd>Fig. A1</dd>
              <dt>Material:</dt>
              <dd>Pentelic marble</dd>
            </dl>
            <p className="hidden text-right md:block">
              Limited edition
              <br />
              Archive 2026
            </p>
          </div>

          <p className="self-center">A1</p>
        </div>

        {/* Statues */}
        <div className="pointer-events-none absolute inset-0 z-10">
          <div className="absolute bottom-[-6svh] left-[-14vw] h-[78svh] sm:left-[4vw] md:h-[92svh] lg:left-[10vw]" style={left}>
            <img
              src={asset('img/statue-left.webp')}
              alt="Marble statue of a draped goddess"
              className={`h-full w-auto max-w-none transition-[opacity,transform] duration-[2000ms] ease-museum ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-[6%] opacity-0'}`}
            />
          </div>
          <div className="absolute bottom-[-6svh] right-[-16vw] h-[80svh] sm:right-[3vw] md:h-[94svh] lg:right-[9vw]" style={right}>
            <img
              src={asset('img/statue-right.webp')}
              alt="Marble statue of Apollo with a lyre"
              className={`h-full w-auto max-w-none transition-[opacity,transform] delay-150 duration-[2000ms] ease-museum ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-[6%] opacity-0'}`}
            />
          </div>
        </div>

        {/* Interstitial spec block, appears as the statues part */}
        <div
          className="absolute inset-0 z-20 flex items-center justify-center px-6"
          style={{ opacity: 'var(--m)', transform: 'translateY(calc((1 - var(--m)) * 20px))' }}
        >
          <div className={`${SPEC} grid w-full max-w-[560px] grid-cols-2 gap-x-8 gap-y-5 text-ink/85`}>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4">
              <dt>Enter:</dt>
              <dd>The Archive</dd>
              <dt>Room:</dt>
              <dd>I — Stillness</dd>
            </dl>
            <p className="text-right">
              Where antiquity
              <br />
              meets the hand
            </p>
            <p>
              14 Objects
              <br />3 Artisans
            </p>
            <p className="text-right">
              Sheet
              <br />
              A2
            </p>
          </div>
        </div>

        {/* Film grain */}
        <div aria-hidden className="pointer-events-none absolute inset-0 z-30 opacity-[0.07] mix-blend-multiply" style={{ backgroundImage: GRAIN }} />

        {/* Bottom spec row: scroll cue + skip */}
        <div
          className={`${SPEC} absolute inset-x-0 bottom-0 z-30 grid grid-cols-3 items-end px-5 pb-6 text-white mix-blend-difference md:px-10 md:pb-9`}
          style={{ opacity: 'calc(1 - var(--e))' }}
        >
          <p style={{ opacity: 'calc(1 - var(--t) * 2)' }}>
            Scroll
            <br />
            to enter
          </p>
          <span className="flex justify-center" style={{ opacity: 'calc(1 - var(--t) * 2)' }}>
            <span className="relative h-10 w-px overflow-hidden bg-white/25">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[cue_2.2s_cubic-bezier(0.22,1,0.36,1)_infinite] bg-white" />
            </span>
          </span>
          <button onClick={() => scrollToId('site')} className="justify-self-end text-right uppercase transition-opacity duration-500 hover:opacity-50">
            Skip
            <br />
            intro
          </button>
        </div>

        {/* Soft dissolve into the site */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-40 bg-white"
          style={{ opacity: 'var(--e)', backdropFilter: 'blur(calc(var(--e) * 12px))' }}
        />
      </div>
    </section>
  )
}
