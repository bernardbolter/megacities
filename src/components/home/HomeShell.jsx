'use client'

import { useState, useCallback, useEffect } from 'react'
import { useTranslation } from '@/app/i18n/client'
import Logo from '@/components/common/Logo'
import Nav from '@/components/common/Nav'
import SwitchLang from '@/components/common/SwitchLang'
import Loader from '@/components/common/Loader'
import WrappedGlobe from '@/components/globe/GlobeWrapper'
import GlobeLegend from '@/components/globe/GlobeLegend'
import DragHint from '@/components/globe/DragHint'
import HomeBottomBand from '@/components/home/HomeBottomBand'
import TitleCycle from '@/components/home/TitleCycle'
import PortraitRow from '@/components/home/PortraitRow'
import SiteFooter from '@/components/home/SiteFooter'
import { useCanRenderGlobe } from '@/hooks/useCanRenderGlobe'

const PEEK_PX = 52

export default function HomeShell({ lng }) {
  const { t } = useTranslation(lng, 'common')
  const canRenderGlobe = useCanRenderGlobe()
  const [worldReady, setWorldReady] = useState(false)
  const [hintActive, setHintActive] = useState(true)
  const [megaGlobe, setMegaGlobe] = useState(true)
  const [showChevron, setShowChevron] = useState(true)

  const handleReady = useCallback(() => {
    setWorldReady(true)
  }, [])

  const handleInteract = useCallback(() => {
    setHintActive(false)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 8) setShowChevron(false)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const showGlobe = canRenderGlobe === true
  const globePending = canRenderGlobe === null
  const portraitLarge = canRenderGlobe === false

  return (
    <main className="relative z-[1] m-0 w-full bg-photobox">
      <Logo lng={lng} />
      <Nav lng={lng} />
      <SwitchLang lng={lng} />

      {globePending ? (
        <div className="flex h-dvh w-full items-center justify-center">
          <Loader text={t('loadingWorld')} />
        </div>
      ) : null}

      {showGlobe ? (
        <>
          {/* First screen: globe only + bottom band; portrait peeks under the band */}
          <section className="relative h-dvh w-full">
            {!worldReady && <Loader text={t('loadingWorld')} />}
            <div className="absolute inset-0 z-image">
              <WrappedGlobe
                lng={lng}
                megaGlobe={megaGlobe}
                onReady={handleReady}
                onInteract={handleInteract}
              />
            </div>
            <GlobeLegend />
            <DragHint
              active={hintActive && worldReady}
              onDone={() => setHintActive(false)}
            />
            <HomeBottomBand
              lng={lng}
              megaGlobe={megaGlobe}
              onToggle={() => setMegaGlobe((v) => !v)}
              showChevron={showChevron}
            />
          </section>

          <div
            className="relative z-[220] w-full"
            style={{ marginTop: `-${PEEK_PX}px` }}
          >
            <PortraitRow lng={lng} large={false} />
            <SiteFooter lng={lng} />
          </div>
        </>
      ) : null}

      {portraitLarge ? (
        <div className="relative z-[220] flex min-h-dvh w-full flex-col justify-center pt-[88px]">
          <div className="px-gutter pb-4">
            <TitleCycle lng={lng} />
          </div>
          <PortraitRow lng={lng} large />
          <SiteFooter lng={lng} />
        </div>
      ) : null}
    </main>
  )
}
