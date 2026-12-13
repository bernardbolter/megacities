'use client'

import { useState, useCallback } from 'react'
import { useTranslation } from '@/app/i18n/client'
import Logo from '@/components/common/Logo'
import Nav from '@/components/common/Nav'
import SwitchLang from '@/components/common/SwitchLang'
import Loader from '@/components/common/Loader'
import WorldReady from '@/components/globe/WorldReady'
import WrappedGlobe from '@/components/globe/GlobeWrapper'

export default function HomeShell({ lng }) {
  const { t } = useTranslation(lng, 'common')
  const [worldReady, setWorldReady] = useState(false)
  const [megaGlobe, setMegaGlobe] = useState(true)

  const handleReady = useCallback(() => {
    setWorldReady(true)
  }, [])

  return (
    <main className="fixed inset-0 z-[1] m-0 flex h-dvh w-full items-center justify-center bg-photobox-70 p-0">
      <Logo lng={lng} />
      <Nav lng={lng} />
      <SwitchLang lng={lng} />

      {/* Loader stays behind the globe (old site z-index -1), hides when ready */}
      {!worldReady && <Loader text={t('loadingWorld')} />}

      <div className="absolute inset-0 z-image">
        <WrappedGlobe lng={lng} megaGlobe={megaGlobe} onReady={handleReady} />
      </div>

      <WorldReady
        lng={lng}
        ready={worldReady}
        megaGlobe={megaGlobe}
        onToggle={() => setMegaGlobe((v) => !v)}
      />
    </main>
  )
}
