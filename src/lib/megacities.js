import megacitiesData from '@/data/megacities/megacities.json'
import allWorld from '@/data/world/allWorld.json'
import skateWorld from '@/data/world/skateWorld.json'
import greetingsData from '@/data/greetings/greetings.json'

/**
 * Asset root (trailing slash). CDN currently 404s many paths — flags are also
 * mirrored under `public/images/flags/` for local/dev. Prefer local for flags.
 */
export const ASSET_BASE_URL = 'https://digitalcityseries.com/art/megacities/'

/** All megacity artworks. Later: Payload fetch. */
export function getMegacities() {
  return megacitiesData
}

/** Published / live on the site (`completed: true`). */
export function getPublishedMegacities() {
  return getMegacities().filter((m) => m.completed === true)
}

/** Single megacity by slug, or null. */
export function getMegacity(slug) {
  return megacitiesData.find((m) => m.slug === slug) ?? null
}

/**
 * Flag image URL. Shape matches old repo: `${baseUrl}flags/${flag}`
 * (flag field is e.g. `de.png`, `arab.png`, `yu.png`).
 * Served from `/images/flags/` locally while the CDN is unavailable.
 */
export function getFlagUrl(flag) {
  if (!flag) return null
  return `/images/flags/${flag}`
}

/**
 * Published artworks whose `lng` matches a site locale, ordered by `seriesOrder`.
 * (Normalises legacy `cn` → `zh` if any remain.)
 */
export function getArtworksForLocale(lng) {
  const code = lng === 'cn' ? 'zh' : lng
  return getPublishedMegacities()
    .filter((m) => {
      const artworkLng = m.lng === 'cn' ? 'zh' : m.lng
      return artworkLng === code
    })
    .slice()
    .sort((a, b) => (a.seriesOrder ?? 999) - (b.seriesOrder ?? 999))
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
 * Merge megacity records with matching globe geo for polygon rendering.
 * Cities mode excludes skate-city; skate mode is type === 'skateboarding'.
 */
export function getGlobePolygons(mode = 'cities') {
  const megacities = getMegacities()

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

export function formatPopulation(total, lng) {
  return new Intl.NumberFormat(lng).format(total)
}
