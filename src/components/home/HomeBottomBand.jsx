'use client'

import { useEffect, useState } from 'react'
import SkateToggle from '@/components/home/SkateToggle'
import TitleCycle from '@/components/home/TitleCycle'
import ScrollArrow from '@/components/svg/ScrollArrow'

/**
 * Bottom band on the first viewport: skate toggle (left) + title/chevron (centre).
 * Grid keeps the three zones from overlapping at 360–1920px.
 */
export default function HomeBottomBand({
  lng,
  megaGlobe,
  onToggle,
  showChevron,
}) {
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduceMotion(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return (
    <div className="home-band pointer-events-none absolute inset-x-0 bottom-0 z-[230] px-gutter pb-[8px] pt-2">
      <div className="home-band__grid pointer-events-none grid w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-x-2">
        <div className="pointer-events-auto justify-self-start">
          <SkateToggle lng={lng} megaGlobe={megaGlobe} onToggle={onToggle} />
        </div>

        <div className="flex min-w-0 max-w-[min(70vw,420px)] flex-col items-center justify-end px-1">
          <TitleCycle lng={lng} compact />
          <div
            className={`mt-1 flex h-5 items-center justify-center transition-opacity duration-slow ease-default ${
              showChevron ? 'opacity-50' : 'opacity-0'
            }`}
            aria-hidden={!showChevron}
          >
            {showChevron ? (
              <ScrollArrow
                className={`h-3 w-7 origin-center -rotate-90 fill-light ${
                  reduceMotion ? '' : 'scroll-chevron'
                }`}
              />
            ) : null}
          </div>
        </div>

        {/* Balance column — mirrors toggle width so the title stays centred */}
        <div className="pointer-events-none justify-self-end" aria-hidden="true">
          <div className="invisible" inert>
            <SkateToggle lng={lng} megaGlobe={megaGlobe} onToggle={() => {}} />
          </div>
        </div>
      </div>
    </div>
  )
}
