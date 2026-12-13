'use client'

import { useEffect, useState } from 'react'
import { locales } from '@/config/locales'
import { useTranslation } from '@/app/i18n/client'

/**
 * Cycles “Megacities” through each locale’s word. Reduced motion → current locale only.
 */
export default function TitleCycle({ lng, compact = false }) {
  const { t, i18n } = useTranslation(lng, 'common')
  const [index, setIndex] = useState(() =>
    Math.max(
      0,
      locales.findIndex((locale) => locale.code === lng),
    ),
  )
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduceMotion(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (reduceMotion) {
      setIndex(Math.max(0, locales.findIndex((locale) => locale.code === lng)))
      return undefined
    }
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % locales.length)
    }, 3200)
    return () => window.clearInterval(id)
  }, [lng, reduceMotion])

  const locale = locales[index] ?? locales[0]
  const word = i18n.getFixedT(locale.code, 'common')('megacities')

  return (
    <p
      className={`pointer-events-none m-0 text-center font-extrabold uppercase tracking-[0.04em] text-light opacity-50 transition-opacity duration-slow ease-default ${
        compact
          ? 'text-[clamp(14px,3.6vw,28px)] leading-none'
          : 'text-[clamp(22px,5vw,40px)]'
      }`}
      lang={locale.code}
      aria-live="polite"
    >
      {reduceMotion ? t('megacities') : word}
    </p>
  )
}
