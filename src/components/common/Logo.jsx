'use client'

import Link from 'next/link'
import { useTranslation } from '@/app/i18n/client'
import Insta from '@/components/svg/Insta'
import TikTok from '@/components/svg/TikTok'

export default function Logo({ lng }) {
  const { t } = useTranslation(lng, 'common')

  return (
    <section className="absolute top-0 left-[14px] z-[2001] flex w-auto flex-row items-center justify-start">
      <Link
        href={`/${lng}`}
        className="mx-[15px] ms-[5px] flex w-full flex-col justify-center no-underline"
      >
        <h1 className="relative z-background m-0 cursor-pointer p-0 text-[30px] font-black uppercase tracking-[0.05em] text-light opacity-70">
          {t('megacities')}
        </h1>
        <h2 className="relative top-[-7px] left-1 z-background m-0 block p-0 text-[10px] font-normal tracking-[0.1em] text-light opacity-50">
          {t('compositeCountryPortaits')}
        </h2>
      </Link>
      <div className="relative flex flex-row items-center justify-center">
        <a
          href="https://instagram.com"
          className="mr-gutter flex h-[35px] w-[35px] items-center justify-center rounded-[15px] bg-white-50 opacity-50 transition-opacity duration-fast ease-default hover:opacity-70 [&>svg]:h-[22px] [&>svg]:w-[22px]"
          aria-label="Instagram"
        >
          <Insta />
        </a>
        <a
          href="https://tiktok.com"
          className="mr-gutter flex h-[35px] w-[35px] items-center justify-center rounded-[15px] bg-white-50 opacity-50 transition-opacity duration-fast ease-default hover:opacity-70 [&>svg]:h-[22px] [&>svg]:w-[22px]"
          aria-label="TikTok"
        >
          <TikTok />
        </a>
      </div>
    </section>
  )
}
