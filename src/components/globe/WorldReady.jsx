'use client'

import { useTranslation } from '@/app/i18n/client'
import Switch from '@/components/svg/Switch'

export default function WorldReady({ lng, ready, megaGlobe, onToggle }) {
  const { t } = useTranslation(lng, 'common')

  if (!ready) return null

  return (
    <>
      <div className="pointer-events-none fixed bottom-5 z-[200] w-full text-center max-[600px]:bottom-[10px]">
        <p className="m-0 text-[40px] font-extrabold uppercase text-light opacity-50 max-[800px]:text-[30px] max-[700px]:text-[25px] max-[600px]:text-[20px]">
          {megaGlobe ? t('weAreTheWorld') : t('weSkateTheWorld')}
        </p>
      </div>

      <button
        type="button"
        className="fixed bottom-5 left-5 z-[1001] flex cursor-pointer flex-row items-center justify-center rounded-[3px] border border-white-50 bg-white-20 px-[5px] py-[5px] max-[600px]:bottom-[45px]"
        onClick={onToggle}
      >
        <span className="mr-2 inline-flex h-5 w-5 opacity-50 [&>svg]:h-5 [&>svg]:w-5 [&>svg]:fill-light max-[600px]:h-[15px] max-[600px]:w-[15px]">
          <Switch />
        </span>
        <span className="text-[16px] font-bold uppercase text-light opacity-50 max-[600px]:text-[13px]">
          {megaGlobe ? t('skateWorld') : t('megacities')}
        </span>
      </button>
    </>
  )
}
