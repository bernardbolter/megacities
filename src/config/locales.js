/**
 * Single source of truth for locales.
 *
 * To add a language (e.g. when a new artwork ships with its country's language):
 *   1. Append one entry to `locales` below
 *   2. Add `src/app/i18n/locales/{code}/` with the JSON namespaces
 *
 * fontKey maps to a font family loaded per-locale in the layout.
 *   - 'sans'   → Noto Sans via next/font (Latin / Latin-ext / Cyrillic / Greek)
 *   - 'sc'     → self-hosted Noto Sans SC (/fonts/noto-sans-sc.css)
 *   - 'arabic' → self-hosted Noto Sans Arabic (/fonts/noto-sans-arabic.css)
 */

export const fallbackLng = 'en'
export const cookieName = 'i18next'
export const defaultNS = 'common'

/**
 * @type {{
 *   code: string,
 *   fontKey: 'sans' | 'sc' | 'arabic',
 *   nativeName: string,
 *   shortLabel: string,
 * }[]}
 */
export const locales = [
  { code: 'en', fontKey: 'sans', nativeName: 'English', shortLabel: 'EN' },
  { code: 'de', fontKey: 'sans', nativeName: 'Deutsch', shortLabel: 'DE' },
  { code: 'zh', fontKey: 'sc', nativeName: '中文', shortLabel: '中文' },
  // { code: 'ar', fontKey: 'arabic', nativeName: 'العربية', shortLabel: 'ع' },
]

export const languages = locales.map((locale) => locale.code)

export const localeFontMap = Object.fromEntries(
  locales.map((locale) => [locale.code, locale.fontKey]),
)

export function getFontKey(lng) {
  return localeFontMap[lng] ?? 'sans'
}

export function getNativeName(lng) {
  return locales.find((locale) => locale.code === lng)?.nativeName ?? lng
}

export function getShortLabel(lng) {
  return locales.find((locale) => locale.code === lng)?.shortLabel ?? lng.toUpperCase()
}

export function getOptions(lng = fallbackLng, ns = defaultNS) {
  return {
    supportedLngs: languages,
    fallbackLng,
    lng,
    fallbackNS: defaultNS,
    defaultNS,
    ns,
  }
}
