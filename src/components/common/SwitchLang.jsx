'use client'

import { useMemo, useState } from 'react'
import { dir } from 'i18next'
import { usePathname, useRouter } from 'next/navigation'
import { locales, getShortLabel } from '@/config/locales'
import { getArtworksForLocale, getFlagUrl } from '@/lib/megacities'
import Lang from '@/components/svg/Lang'

const FLAG_CAP = 3

function pathWithoutLocale(pathname) {
  const parts = pathname.split('/')
  if (parts.length <= 2) return ''
  return `/${parts.slice(2).join('/')}`
}

export default function SwitchLang({ lng }) {
  const { push } = useRouter()
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const artworksByLocale = useMemo(() => {
    const map = {}
    for (const locale of locales) {
      map[locale.code] = getArtworksForLocale(locale.code)
    }
    return map
  }, [])

  const switchLanguage = (code) => {
    const rest = pathWithoutLocale(pathname)
    push(`/${code}${rest}`)
    setMenuOpen(false)
  }

  const goToArtwork = (code, slug) => {
    push(`/${code}/series#${slug}`)
    setMenuOpen(false)
  }

  return (
    <div className="absolute top-[90px] left-[10px] z-[1100] tablet:fixed tablet:top-[5px] tablet:left-[330px]">
      <button
        type="button"
        className="flex h-[30px] cursor-pointer items-center gap-[6px] opacity-50 transition-opacity duration-fast ease-default hover:opacity-70"
        onClick={() => setMenuOpen((open) => !open)}
        aria-expanded={menuOpen}
        aria-label="Change language"
      >
        <span className="inline-flex h-[22px] w-[22px] shrink-0 [&>svg]:h-full [&>svg]:w-full">
          <Lang />
        </span>
        <span
          className="text-[11px] font-bold tracking-wide text-light uppercase"
          lang={lng}
          dir={dir(lng)}
        >
          {getShortLabel(lng)}
        </span>
      </button>

      {menuOpen && (
        <ul className="absolute top-9 left-0 m-0 flex min-w-[160px] list-none flex-col gap-[5px] p-0">
          {locales.map((locale) => {
            const isCurrent = locale.code === lng
            const artworks = artworksByLocale[locale.code] ?? []

            return (
              <li key={locale.code}>
                <div
                  className={`flex items-center rounded-[5px] bg-white-20 px-[8px] py-[5px] ${
                    isCurrent ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  <button
                    type="button"
                    className="cursor-pointer bg-transparent p-0 text-left text-[12px] text-light disabled:cursor-default"
                    lang={locale.code}
                    dir={dir(locale.code)}
                    disabled={isCurrent}
                    onClick={() => switchLanguage(locale.code)}
                  >
                    {locale.nativeName}
                  </button>

                  {/* English is base — no artwork flags on that row */}
                  {locale.code !== 'en' && artworks.length > 0 && (
                    <span className="ms-2 flex items-center gap-[3px]">
                      {artworks.slice(0, FLAG_CAP).map((artwork) => {
                        const src = getFlagUrl(artwork.flag)
                        if (!src) return null
                        return (
                          <button
                            key={artwork.slug}
                            type="button"
                            className="inline-flex cursor-pointer opacity-50 transition-opacity duration-fast ease-default hover:opacity-90"
                            aria-label={artwork.name}
                            title={artwork.name}
                            onClick={() => goToArtwork(locale.code, artwork.slug)}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={src}
                              alt=""
                              width={18}
                              height={12}
                              className="h-[12px] w-[18px] rounded-[1px] object-cover"
                            />
                          </button>
                        )
                      })}
                      {artworks.length > FLAG_CAP && (
                        <span
                          className="font-mono text-[9px] text-white-50"
                          aria-hidden="true"
                        >
                          +{artworks.length - FLAG_CAP}
                        </span>
                      )}
                    </span>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
