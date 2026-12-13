'use client'

import { useEffect } from 'react'
import i18next from 'i18next'
import { initReactI18next, useTranslation as useTranslationOrg } from 'react-i18next'
import { useCookies } from 'react-cookie'
import resourcesToBackend from 'i18next-resources-to-backend'
import { cookieName, getOptions, languages } from './settings'

i18next
  .use(initReactI18next)
  .use(
    resourcesToBackend(
      (language, namespace) => import(`./locales/${language}/${namespace}.json`),
    ),
  )
  .init({
    ...getOptions(),
    // Path lng is the source of truth — do not use LanguageDetector / cookie
    // for resolution (that caused #418 hydration mismatches and German
    // loader text on /zh when the cookie lagged behind the URL).
    lng: undefined,
    // Preload every locale on client too (tiny JSON) so getFixedT(routeLng)
    // matches SSR on first paint — no flash / no #418 from missing bundles.
    preload: languages,
  })

export function useTranslation(lng, ns, options) {
  const [cookies, setCookie] = useCookies([cookieName])
  const { i18n } = useTranslationOrg(ns, options)
  const namespace = Array.isArray(ns) ? ns[0] : ns

  // Keep i18n instance in sync with the route (server + client).
  if (lng && i18n.resolvedLanguage !== lng) {
    i18n.changeLanguage(lng)
  }

  useEffect(() => {
    if (cookies.i18next === lng) return
    setCookie(cookieName, lng, { path: '/' })
  }, [lng, cookies.i18next, setCookie])

  // Always translate with the route lng so first client paint matches SSR
  // even if changeLanguage has not finished resolving yet.
  return {
    i18n,
    t: i18n.getFixedT(lng, namespace, options?.keyPrefix),
  }
}
