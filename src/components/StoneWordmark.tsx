import { useId, type CSSProperties } from 'react'
import { asset } from '../asset'

const SRC = asset('img/keramos-letters.png')
const W = 1664
const H = 404

/**
 * The name as a plaster bas-relief: the custom liquid-serif lettering's alpha
 * becomes a rounded height map lit from the upper left, so the glyphs share the
 * wall colour and read only through highlight and shade, like a carved frieze.
 */
export function StoneWordmark({ className = '' }: { className?: string }) {
  const id = `relief-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`overflow-visible ${className}`} role="img" aria-label="Keramos">
      <defs>
        <filter id={id} x="-4%" y="-12%" width="108%" height="130%" colorInterpolationFilters="sRGB">
          {/* faint plaster tooth */}
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="4" result="noise" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.6 0" result="grainA" />
          {/* rounded relief height from the letter alpha */}
          <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="soft" />
          <feComposite in="soft" in2="grainA" operator="arithmetic" k2="1" k3="0.05" result="height" />
          <feDiffuseLighting in="height" surfaceScale="4.5" diffuseConstant="1.08" lightingColor="#fffefb" result="light">
            <feDistantLight azimuth="225" elevation="62" />
          </feDiffuseLighting>
          <feComposite in="light" in2="SourceAlpha" operator="in" result="relief" />
          {/* very soft contact shadow onto the wall */}
          <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="sb" />
          <feOffset in="sb" dx="4" dy="7" result="so" />
          <feFlood floodColor="#4a4c55" floodOpacity="0.1" />
          <feComposite in2="so" operator="in" result="shadow" />
          <feMerge>
            <feMergeNode in="shadow" />
            <feMergeNode in="relief" />
          </feMerge>
        </filter>
      </defs>
      <image href={SRC} width={W} height={H} filter={`url(#${id})`} />
    </svg>
  )
}

/** Flat version of the same lettering, tinted with the current text colour. */
export function Wordmark({ className = '', style }: { className?: string; style?: CSSProperties }) {
  const mask = `url(${SRC}) center / contain no-repeat`
  return (
    <span
      role="img"
      aria-label="Keramos"
      className={`inline-block bg-current ${className}`}
      style={{ aspectRatio: `${W} / ${H}`, WebkitMask: mask, mask, ...style }}
    />
  )
}

/** Tone-on-tone embossed text style for small HTML type on the plaster wall. */
export const embossSmall: CSSProperties = {
  color: '#a9a7a0',
  textShadow: '-0.6px -0.6px 0 rgba(255,255,255,0.95), 0.7px 0.9px 0.8px rgba(60,62,70,0.28)',
}
