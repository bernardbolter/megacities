'use client'

import { useState } from 'react'
import {
  getMegacitiesOrdered,
  getThumbUrl,
  getArtworkTitleLines,
  isInProduction,
  isFinished,
} from '@/lib/megacities'
import InProductionMark from '@/components/svg/InProductionMark'

function Thumb({ artwork, lng, large }) {
  const [missing, setMissing] = useState(false)
  const lines = getArtworkTitleLines(artwork, lng)
  const alt = lines.showLocalized
    ? `${lines.native} — ${lines.localized}`
    : lines.native
  const href = `/${lng}/series#${artwork.slug}`
  const inProd = isInProduction(artwork)
  const showImage = isFinished(artwork) && !missing

  return (
    <a
      href={href}
      className={`portrait-thumb group relative block shrink-0 overflow-hidden bg-photobox-70 ${
        large
          ? 'h-[140px] w-[105px] mobile:h-[160px] mobile:w-[120px]'
          : 'h-[72px] w-[54px] tablet:h-[88px] tablet:w-[66px]'
      }`}
      aria-label={alt}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={getThumbUrl(artwork.slug)}
          alt={alt}
          className="h-full w-full object-cover opacity-80 transition-opacity duration-fast ease-default group-hover:opacity-100"
          onError={() => setMissing(true)}
        />
      ) : (
        <span className="flex h-full w-full items-center justify-center text-light opacity-45">
          {inProd || missing ? (
            <InProductionMark
              className={large ? 'h-10 w-8' : 'h-7 w-5'}
              title={inProd ? 'In production' : ''}
            />
          ) : null}
        </span>
      )}
    </a>
  )
}

export default function PortraitRow({ lng, large = false }) {
  const artworks = getMegacitiesOrdered()

  return (
    <nav
      className="portrait-row w-full overflow-x-auto overflow-y-hidden"
      aria-label="Megacities series"
    >
      <div className="flex w-max min-w-full flex-row items-end justify-center gap-[3px] px-gutter pb-1">
        {artworks.map((artwork) => (
          <Thumb
            key={artwork.slug}
            artwork={artwork}
            lng={lng}
            large={large}
          />
        ))}
      </div>
    </nav>
  )
}
