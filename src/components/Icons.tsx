import type { SVGProps } from 'react'

const base = {
  viewBox: '0 0 32 32',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export const HexagonIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <polygon points="16 3.5 27 9.75 27 22.25 16 28.5 5 22.25 5 9.75" />
    <polygon points="16 9.5 21.5 12.75 21.5 19.25 16 22.5 10.5 19.25 10.5 12.75" />
  </svg>
)

export const HalfBowlIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M4 12.5h24a12 12 0 0 1-24 0Z" />
    <path d="M12 27.5h8" />
  </svg>
)

export const VesselIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M12.5 4h7" />
    <path d="M13.5 4v4.2C10 10 8 13.3 8 17.5c0 5 3.4 9 8 10.5 4.6-1.5 8-5.5 8-10.5 0-4.2-2-7.5-5.5-9.3V4" />
    <path d="M9.4 14c-2.4-.4-3.4-2.8-1.9-4.6M22.6 14c2.4-.4 3.4-2.8 1.9-4.6" />
    <path d="M8.6 19h14.8" />
  </svg>
)

export const BlockIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M5 10 16 4.5 27 10v12L16 27.5 5 22Z" />
    <path d="m5 10 11 5.5L27 10M16 15.5v12" />
  </svg>
)

export const SemiCircleIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M4 20a12 12 0 0 1 24 0Z" />
    <path d="M4 25h24" />
  </svg>
)

export const ArrowRight = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.25} {...p}>
    <path d="M3 12h17M14 6l6 6-6 6" />
  </svg>
)

export const ArrowLeft = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.25} {...p}>
    <path d="M21 12H4M10 6l-6 6 6 6" />
  </svg>
)

export const SearchIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.25} {...p}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m15.5 15.5 5 5" />
  </svg>
)

export const CloseIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.25} {...p}>
    <path d="M5 5l14 14M19 5 5 19" />
  </svg>
)

