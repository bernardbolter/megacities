import megacitiesData from '@/data/megacities/megacities.json'
import allWorld from '@/data/world/allWorld.json'
import skateWorld from '@/data/world/skateWorld.json'
import greetingsData from '@/data/greetings/greetings.json'
import { fallbackLng } from '@/config/locales'

/**
 * Asset root (trailing slash). CDN currently 404s many paths — flags/thumbs
 * are mirrored under `public/images/` for local/dev.
 */
export const ASSET_BASE_URL = 'https://digitalcityseries.com/art/megacities/'

const RTL_LANGS = new Set(['ar', 'fa', 'he', 'ur'])

/** Normalise legacy language codes. */
export function normalizeArtworkLng(lng) {
  if (lng === 'cn') return 'zh'
  return lng || fallbackLng
}

export function isRtlLang(lng) {
  return RTL_LANGS.has(normalizeArtworkLng(lng))
}

/** All megacity artworks (25). Later: Payload fetch. */
export function getMegacities() {
  return megacitiesData
}

/** Ordered by seriesOrder. */
export function getMegacitiesOrdered() {
  return getMegacities()
    .slice()
    .sort((a, b) => (a.seriesOrder ?? 999) - (b.seriesOrder ?? 999))
}

/** Finished artworks (`status === 'finished'`, falls back to legacy `completed`). */
export function getFinishedMegacities() {
  return getMegacities().filter((m) => isFinished(m))
}

/** @deprecated Prefer getFinishedMegacities */
export function getPublishedMegacities() {
  return getFinishedMegacities()
}

export function isFinished(artwork) {
  if (artwork?.status) return artwork.status === 'finished'
  return artwork?.completed === true
}

export function isInProduction(artwork) {
  if (artwork?.status) return artwork.status === 'in-production'
  return artwork?.completed === false
}

/** Single megacity by slug, or null. */
export function getMegacity(slug) {
  return megacitiesData.find((m) => m.slug === slug) ?? null
}

/**
 * Flag image URL. Served from `/images/flags/` locally while the CDN is unavailable.
 */
export function getFlagUrl(flag) {
  if (!flag) return null
  return `/images/flags/${flag}`
}

/** Thumbnail path — may 404 until files are added. */
export function getThumbUrl(slug) {
  if (!slug) return null
  return `/images/megacities/thumbs/${slug}.jpg`
}

/**
 * Title lines for UI / globe labels.
 * If artwork language == page locale → native only.
 * Else native + small localized line (page locale, fallback en).
 */
export function getArtworkTitleLines(artwork, pageLng) {
  const native = artwork?.titleNative || artwork?.name || ''
  const nativeLng = normalizeArtworkLng(artwork?.lng)
  const page = normalizeArtworkLng(pageLng)

  if (nativeLng === page) {
    return { native, localized: null, nativeLng, showLocalized: false }
  }

  const titles = artwork?.titles || {}
  const localized =
    titles[page]?.text || titles[fallbackLng]?.text || artwork?.englishName || null

  return {
    native,
    localized: localized && localized !== native ? localized : localized,
    nativeLng,
    showLocalized: Boolean(localized),
  }
}

/**
 * Finished artworks whose `lng` matches a site locale, ordered by `seriesOrder`.
 */
export function getArtworksForLocale(lng) {
  const code = normalizeArtworkLng(lng)
  return getFinishedMegacities()
    .filter((m) => normalizeArtworkLng(m.lng) === code)
    .slice()
    .sort((a, b) => (a.seriesOrder ?? 999) - (b.seriesOrder ?? 999))
}

/** Rough geographic centre of a country polygon (bbox mid). */
function flattenRingCoords(coords, out = []) {
  if (!Array.isArray(coords) || coords.length === 0) return out
  if (typeof coords[0] === 'number') {
    out.push(coords)
    return out
  }
  for (const child of coords) flattenRingCoords(child, out)
  return out
}

export function getCountryFocus(slug) {
  const entry = getCountryGeo(slug) || getSkateGeo(slug)
  const geometry = entry?.geometry
  if (!geometry?.coordinates) return null

  const points = flattenRingCoords(geometry.coordinates)
  if (points.length === 0) return null

  let minLat = Infinity
  let maxLat = -Infinity
  let minLng = Infinity
  let maxLng = -Infinity
  for (const [lon, lat] of points) {
    if (lat < minLat) minLat = lat
    if (lat > maxLat) maxLat = lat
    if (lon < minLng) minLng = lon
    if (lon > maxLng) maxLng = lon
  }

  return {
    lat: (minLat + maxLat) / 2,
    lng: (minLng + maxLng) / 2,
  }
}

/**
 * Country polygon geo for the globe.
 * @param {string} [slug] — if omitted, returns all country geo entries
 */
export function getCountryGeo(slug) {
  if (slug == null) return allWorld
  return allWorld.find((g) => g.slug === slug) ?? null
}

/**
 * Skate World polygon geo for the globe.
 * @param {string} [slug] — if omitted, returns all skate geo entries
 */
export function getSkateGeo(slug) {
  if (slug == null) return skateWorld
  return skateWorld.find((g) => g.slug === slug) ?? null
}

/** Greeting strings (used later). */
export function getGreetings() {
  return greetingsData
}

/**
 * Merge artworks with matching globe geo.
 * @param {'cities' | 'skate'} [mode='cities']
 *   cities — country composites (excludes skate-city)
 *   skate  — skateboarding works only
 */
export function getGlobePolygons(mode = 'cities') {
  const megacities = getMegacitiesOrdered()

  if (mode === 'skate') {
    const geo = getSkateGeo()
    return megacities
      .filter((m) => m.type === 'skateboarding')
      .map((m) => {
        const match = geo.find((g) => g.slug === m.slug)
        return match ? { ...m, ...match } : null
      })
      .filter(Boolean)
  }

  const geo = getCountryGeo()
  return megacities
    .filter((m) => m.slug !== 'skate-city' && m.type !== 'skateboarding')
    .map((m) => {
      const match = geo.find((g) => g.slug === m.slug)
      return match ? { ...m, ...match } : null
    })
    .filter(Boolean)
}

/** Sum city populations; accepts "3,520,031" strings from the JSON. */
export function totalPopulation(cities = []) {
  return cities.reduce((sum, city) => {
    const n = parseInt(String(city.population).replace(/,/g, ''), 10)
    return sum + (Number.isFinite(n) ? n : 0)
  }, 0)
}

export function artworkPopulation(artwork) {
  if (artwork?.type === 'skateboarding') {
    return Array.isArray(artwork.spots) ? artwork.spots.length : 0
  }
  return totalPopulation(artwork?.cities)
}

export function formatPopulation(total, lng) {
  return new Intl.NumberFormat(lng).format(total)
}
