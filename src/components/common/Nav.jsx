'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTranslation } from '@/app/i18n/client'
import Globe from '@/components/svg/Globe'
import Cancel from '@/components/svg/Cancel'

const LINKS = ['series', 'prints', 'about']

export default function Nav({ lng, isMegacity = false }) {
  const [navOpen, setNavOpen] = useState(true)
  const pathname = usePathname()
  const { t } = useTranslation(lng, 'common')

  const rest = pathname.replace(new RegExp(`^/${lng}`), '') || '/'
  const isActive = (href) => rest === href || rest.startsWith(`${href}/`)

  return (
    <div className="contents">
      {/* Desktop cancel — tablet+; always on megacity pages */}
      <button
        type="button"
        className={`fixed top-5 right-[17px] z-[1001] h-[25px] w-[25px] cursor-pointer opacity-50 transition-opacity duration-fast ease-default hover:opacity-70 ${
          isMegacity ? 'block' : 'hidden tablet:block'
        }`}
        onClick={() => setNavOpen((open) => !open)}
        aria-label={navOpen ? 'Close navigation' : 'Open navigation'}
      >
        <Cancel navOpen={navOpen} />
      </button>

      {/* Desktop diagonal nav — tablet+ */}
      <section
        className={`fixed top-[-124px] right-[-104px] z-[201] hidden w-[140px] flex-col items-start justify-start border-l border-light-50 bg-white-15 py-[95px] pb-[330px] transition-transform duration-fast ease-default tablet:flex ${
          navOpen
            ? '-rotate-[30deg]'
            : '-rotate-45 translate-x-[90px]'
        }`}
      >
        {LINKS.map((link) => (
          <Link
            key={link}
            href={`/${lng}/${link}`}
            className={`w-auto bg-transparent py-1 pe-0 ps-[14px] text-[13px] font-normal text-light no-underline opacity-70 hover:underline ${
              !navOpen ? 'invisible opacity-0 transition-all duration-[300ms] ease-default' : ''
            }`}
          >
            {t(link)}
          </Link>
        ))}
        <Link
          href={`/${lng}`}
          className={`globe flex items-center justify-center border-0 fill-light ${
            !navOpen ? 'invisible opacity-0' : ''
          }`}
          aria-label={t('megacities')}
        >
          <span className="inline-flex h-5 w-10 ps-[14px] opacity-70 [&>svg]:h-5 [&>svg]:w-10">
            <Globe />
          </span>
        </Link>
      </section>

      <div
        className={`pointer-events-none fixed top-[-75px] right-[-82px] z-nav hidden h-[440px] w-[130px] -rotate-[30deg] flex-col justify-start bg-photobox-70 p-0 transition-all duration-fast ease-default tablet:flex ${
          navOpen ? '' : 'top-0 z-[202] -rotate-45 translate-x-[142px] translate-y-[-30px] bg-white-5'
        }`}
      />

      {/* Mobile horizontal nav — below tablet (and on megacity when open) */}
      <section
        className={`absolute top-0 right-auto left-0 z-[401] flex h-[85px] w-full items-end justify-start bg-med tablet:hidden ${
          isMegacity && !navOpen ? 'hidden' : ''
        }`}
      >
        {LINKS.map((link) => {
          const href = `/${link}`
          const on = isActive(href)
          return (
            <Link
              key={link}
              href={`/${lng}/${link}`}
              className={`flex h-[30px] w-1/4 items-center justify-center border-r-2 border-photobox bg-med p-0 text-[15px] font-normal text-light no-underline transition-all duration-fast ease-in-out ${
                on
                  ? 'relative top-[6px] bg-photobox opacity-100'
                  : 'opacity-70 hover:bg-photobox hover:opacity-100'
              }`}
            >
              {t(link)}
            </Link>
          )
        })}
        <Link
          href={`/${lng}`}
          className={`globe flex h-[30px] w-1/4 items-center justify-center border-r-0 bg-med fill-light transition-all duration-fast ease-in-out ${
            isActive('/')
              ? 'relative top-[6px] bg-photobox opacity-100'
              : 'opacity-70 hover:bg-photobox hover:opacity-100'
          }`}
          aria-label={t('megacities')}
        >
          <span className="inline-flex h-5 w-10 [&>svg]:h-5 [&>svg]:w-10">
            <Globe />
          </span>
        </Link>
      </section>
    </div>
  )
}
