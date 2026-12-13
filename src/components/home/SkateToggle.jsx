'use client'

import { useTranslation } from '@/app/i18n/client'
import Switch from '@/components/svg/Switch'

/** Skate World / Megacities globe mode toggle — same behaviour as megacities24. */
export default function SkateToggle({ lng, megaGlobe, onToggle }) {
  const { t } = useTranslation(lng, 'common')

  return (
    <button
      type="button"
      className="home-band__toggle flex max-w-full cursor-pointer flex-row items-center justify-center rounded-[3px] border border-white-50 bg-white-20 px-[5px] py-[5px]"
      onClick={onToggle}
    >
      <span className="mr-2 inline-flex h-4 w-4 shrink-0 opacity-50 mobile:h-5 mobile:w-5 [&>svg]:h-full [&>svg]:w-full [&>svg]:fill-light">
        <Switch />
      </span>
      <span className="truncate text-[11px] font-bold uppercase text-light opacity-50 mobile:text-[13px] tablet:text-[16px]">
        {megaGlobe ? t('skateWorld') : t('megacities')}
      </span>
    </button>
  )
}
