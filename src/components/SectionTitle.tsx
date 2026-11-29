import type { ComponentType, SVGProps } from 'react'
import { FadeUp } from './motion'

export function SectionTitle({
  icon: Icon,
  title,
  kicker,
  fig,
}: {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  title: string
  kicker?: string
  fig?: string
}) {
  return (
    <FadeUp className="relative z-10 mb-14 flex flex-col items-center text-center md:mb-20">
      <Icon className="mb-5 h-8 w-8 text-cobalt" />
      <h2 className="font-display text-[26px] font-semibold uppercase tracking-[0.18em] text-cobalt md:text-[34px]">
        {title}
      </h2>
      {kicker && (
        <p className="mt-3 text-[10px] uppercase tracking-[0.22em] text-stone md:text-[11px]">
          {kicker}
        </p>
      )}
      {fig && (
        <span className="mt-4 flex items-center gap-3 font-didone text-[12px] italic text-stone/70">
          <span className="h-px w-6 bg-hair" />
          fig. {fig}
          <span className="h-px w-6 bg-hair" />
        </span>
      )}
    </FadeUp>
  )
}
