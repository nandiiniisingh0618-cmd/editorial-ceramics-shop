import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useInView<T extends Element>(threshold = 0.18) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      // The huge top margin counts anything already scrolled past as visible,
      // so content skipped by a nav jump is revealed rather than left hidden.
      { threshold, rootMargin: '100000px 0px -6% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, inView] as const
}

export function RevealImage({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const style: CSSProperties = { transitionDelay: `${delay}ms` }
  return (
    // The observed wrapper is never clipped: a fully clipped element reports as
    // non-intersecting, so the clip-path lives on an inner layer.
    <div ref={ref} className={`reveal-img ${inView ? 'is-in' : ''} ${className}`}>
      <div className="reveal-clip h-full w-full" style={style}>
        <div className="reveal-inner h-full w-full" style={style}>
          {children}
        </div>
      </div>
    </div>
  )
}

export function FadeUp({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const [ref, inView] = useInView<HTMLDivElement>(0.2)
  return (
    <div
      ref={ref}
      className={`fade-up ${inView ? 'is-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

/** Translates the element ±range px based on its parent's position in the viewport. */
export function useParallax<T extends HTMLElement>(range = 25) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReduced()) return
    const host = el.parentElement ?? el
    let raf = 0
    const update = () => {
      raf = 0
      const r = host.getBoundingClientRect()
      const vh = window.innerHeight
      const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)
      const clamped = Math.max(-1, Math.min(1, p))
      el.style.transform = `translate3d(0, ${(clamped * range).toFixed(2)}px, 0)`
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
  }, [range])
  return ref
}

/** Pulls the element toward the cursor when it is within `radius` px of its edge. */
export function useMagnetic<T extends HTMLElement>(radius = 30, strength = 0.35) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReduced()) return
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      // measure from untransformed center
      const cx = r.left + r.width / 2 - (Number(el.dataset.tx) || 0)
      const cy = r.top + r.height / 2 - (Number(el.dataset.ty) || 0)
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.hypot(dx, dy)
      const reach = r.width / 2 + radius
      let tx = 0
      let ty = 0
      if (dist < reach) {
        tx = dx * strength
        ty = dy * strength
      }
      el.dataset.tx = String(tx)
      el.dataset.ty = String(ty)
      el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [radius, strength])
  return ref
}

let smoothScrollTo: ((y: number) => void) | null = null

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const y = el.getBoundingClientRect().top + window.scrollY - 24
  if (smoothScrollTo) smoothScrollTo(y)
  else window.scrollTo({ top: y, behavior: 'smooth' })
}

/** Lenis-style inertial wheel scrolling. Touch and keyboard keep native behaviour. */
export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReduced()) return
    let target = window.scrollY
    let current = target
    let raf = 0
    let animating = false
    const max = () => document.documentElement.scrollHeight - window.innerHeight
    const clamp = (v: number) => Math.max(0, Math.min(max(), v))

    const tick = () => {
      current += (target - current) * 0.085
      if (Math.abs(target - current) < 0.4) {
        current = target
        animating = false
        window.scrollTo(0, current)
        return
      }
      window.scrollTo(0, current)
      raf = requestAnimationFrame(tick)
    }
    const start = () => {
      if (!animating) {
        animating = true
        raf = requestAnimationFrame(tick)
      }
    }
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || document.body.dataset.scrollLock === 'true') return
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
      e.preventDefault()
      let d = e.deltaY
      if (e.deltaMode === 1) d *= 16
      else if (e.deltaMode === 2) d *= window.innerHeight
      if (!animating) target = current = window.scrollY
      target = clamp(target + d)
      start()
    }
    const onScroll = () => {
      if (!animating) target = current = window.scrollY
    }
    smoothScrollTo = (y) => {
      if (!animating) current = window.scrollY
      target = clamp(y)
      start()
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      smoothScrollTo = null
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
}

export function useScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setP(max > 0 ? window.scrollY / max : 0)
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
  return p
}
