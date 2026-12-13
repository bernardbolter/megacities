'use client'

import { useState, useEffect, useRef, useMemo } from 'react'
import Globe from 'react-globe.gl'
import { useRouter } from 'next/navigation'
import { useTranslation } from '@/app/i18n/client'
import { useWindowSize } from '@/hooks/useWindowSize'
import {
  getGlobePolygons,
  totalPopulation,
  formatPopulation,
} from '@/lib/megacities'

// Hosted URLs on digitalcityseries.com currently 404 — use local copies
// from megacities24/public/images (same assets the old site shipped).
const NIGHT_SKY = '/images/night-sky.png'
const MEGA_GLOBE = '/images/megaGlobe.jpg'
const SKATE_GLOBE = '/images/skateGlobe.jpg'

function tokenColor(cssVar, fallback) {
  if (typeof window === 'undefined') return fallback
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(cssVar)
    .trim()
  return value || fallback
}

export default function MegaGlobe({ lng, megaGlobe = true, onReady }) {
  const globeEl = useRef()
  const [hoverD, setHoverD] = useState('noHover')
  const [firstLoad, setFirstLoad] = useState(true)
  const [sideColor, setSideColor] = useState('rgba(255, 255, 255, 0.1)')
  const size = useWindowSize()
  const { push } = useRouter()
  const { t } = useTranslation(lng, 'common')

  const globeGeo = useMemo(
    () => getGlobePolygons(megaGlobe ? 'cities' : 'skate'),
    [megaGlobe],
  )

  const globeImage = megaGlobe ? MEGA_GLOBE : SKATE_GLOBE

  useEffect(() => {
    // white-10 — three.js needs a resolved colour string
    setSideColor(tokenColor('--color-white-10', 'rgba(255, 255, 255, 0.1)'))
  }, [])

  useEffect(() => {
    if (globeEl.current != null && size.width !== 0) {
      const alt = size.width < 600 ? 3.5 : 2.5
      if (hoverD === 'noHover') {
        globeEl.current.controls().autoRotate = true
        globeEl.current.controls().autoRotateSpeed = 0.5
        if (firstLoad) {
          globeEl.current.pointOfView({ lat: 39.6, lng: -98.5, altitude: alt })
          setFirstLoad(false)
        }
      } else {
        globeEl.current.controls().autoRotate = false
      }
    }
  }, [hoverD, size.width, firstLoad])

  if (size.width === 0 || size.height === 0) return null

  return (
    <Globe
      ref={globeEl}
      width={size.width}
      height={size.height}
      onGlobeReady={() => {
        onReady?.()
      }}
      globeImageUrl={globeImage}
      backgroundImageUrl={NIGHT_SKY}
      lineHoverPrecision={0}
      polygonsData={globeGeo}
      polygonAltitude={0.01}
      polygonCapColor={() => 'transparent'}
      polygonSideColor={() => sideColor}
      polygonStrokeColor={() => 'transparent'}
      polygonLabel={({ name, cities, spots, type }) => {
        if (type === 'skateboarding') {
          const count = Array.isArray(spots) ? spots.length : 0
          return `
            <div class="globe-label">
              <h5>${name}</h5>
              <p>${t('skateSpots')}:</p>
              <h4>${formatPopulation(count, lng)}</h4>
            </div>
          `
        }
        const pop = formatPopulation(totalPopulation(cities), lng)
        return `
          <div class="globe-label">
            <h5>${name}</h5>
            <p>${t('population')}</p>
            <h4>${pop}</h4>
          </div>
        `
      }}
      onPolygonHover={(p) => {
        setHoverD(p === null ? 'noHover' : p)
      }}
      onPolygonClick={({ slug }) => {
        push(`/${lng}/series?country=${slug}`)
      }}
    />
  )
}
