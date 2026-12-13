'use client'

import { useState, useEffect, useRef, useMemo } from 'react'
import Globe from 'react-globe.gl'
import { useRouter } from 'next/navigation'
import { getGlobeFocus } from '@/config/locales'
import {
  getGlobePolygons,
  getArtworkTitleLines,
  getFlagUrl,
  getThumbUrl,
  artworkPopulation,
  formatPopulation,
  isFinished,
  isRtlLang,
} from '@/lib/megacities'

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

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function buildPolygonLabelHtml(artwork, pageLng) {
  const { native, localized, nativeLng, showLocalized } = getArtworkTitleLines(
    artwork,
    pageLng,
  )
  const flag = getFlagUrl(artwork.flag)
  const thumb = getThumbUrl(artwork.slug)
  const pop = formatPopulation(artworkPopulation(artwork), pageLng)
  const dir = isRtlLang(nativeLng) ? 'rtl' : 'ltr'
  const finished = isFinished(artwork)

  return `
    <div class="globe-label">
      <div class="globe-label__media">
        ${
          finished
            ? `<img class="globe-label__thumb" src="${escapeHtml(thumb)}" alt="" width="48" height="64" onerror="this.classList.add('is-missing')" />`
            : `<span class="globe-label__thumb globe-label__thumb--placeholder" aria-hidden="true"></span>`
        }
        ${
          flag
            ? `<img class="globe-label__flag" src="${escapeHtml(flag)}" alt="" width="18" height="12" />`
            : ''
        }
      </div>
      <div class="globe-label__text">
        <div class="artwork-title">
          <span class="artwork-title__native" lang="${escapeHtml(nativeLng)}" dir="${dir}">${escapeHtml(native)}</span>
          ${
            showLocalized
              ? `<span class="artwork-title__localized" lang="${escapeHtml(pageLng)}">${escapeHtml(localized)}</span>`
              : ''
          }
        </div>
        <p class="globe-label__pop">${escapeHtml(pop)}</p>
      </div>
    </div>
  `
}

export default function MegaGlobe({
  lng,
  megaGlobe = true,
  onReady,
  onInteract,
}) {
  const wrapRef = useRef(null)
  const globeEl = useRef()
  const hasAimed = useRef(false)
  const [hoverD, setHoverD] = useState(null)
  const [sideColor, setSideColor] = useState('rgba(255, 255, 255, 0.1)')
  const [sideColorDim, setSideColorDim] = useState('rgba(255, 255, 255, 0.04)')
  const [dashColor, setDashColor] = useState('rgba(237, 237, 237, 0.45)')
  const [size, setSize] = useState({ width: 0, height: 0 })
  const { push } = useRouter()

  const globeGeo = useMemo(
    () => getGlobePolygons(megaGlobe ? 'cities' : 'skate'),
    [megaGlobe],
  )
  const focus = useMemo(() => getGlobeFocus(lng), [lng])
  const globeImage = megaGlobe ? MEGA_GLOBE : SKATE_GLOBE

  useEffect(() => {
    setSideColor(tokenColor('--color-white-10', 'rgba(255, 255, 255, 0.1)'))
    setSideColorDim(tokenColor('--color-white-5', 'rgba(255, 255, 255, 0.04)'))
    setDashColor(tokenColor('--color-light-50', 'rgba(237, 237, 237, 0.45)'))
  }, [])

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return undefined

    const measure = () => {
      setSize({ width: el.clientWidth, height: el.clientHeight })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (globeEl.current == null || size.width === 0) return
    const alt = size.width < 600 ? 3.5 : 2.5
    const transitionMs = hasAimed.current ? 1200 : 0
    globeEl.current.pointOfView(
      { lat: focus.lat, lng: focus.lng, altitude: alt },
      transitionMs,
    )
    hasAimed.current = true
  }, [focus.lat, focus.lng, size.width])

  useEffect(() => {
    if (globeEl.current == null || size.width === 0) return
    if (!hoverD) {
      globeEl.current.controls().autoRotate = true
      globeEl.current.controls().autoRotateSpeed = 0.5
    } else {
      globeEl.current.controls().autoRotate = false
    }
  }, [hoverD, size.width])

  useEffect(() => {
    const node = globeEl.current
    if (!node) return undefined
    const canvas = node.renderer?.()?.domElement
    if (!canvas) return undefined
    const notify = () => onInteract?.()
    canvas.addEventListener('pointerdown', notify)
    canvas.addEventListener('wheel', notify, { passive: true })
    return () => {
      canvas.removeEventListener('pointerdown', notify)
      canvas.removeEventListener('wheel', notify)
    }
  }, [onInteract, size.width])

  return (
    <div ref={wrapRef} className="h-full w-full">
      {size.width > 0 && size.height > 0 ? (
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
          polygonAltitude={(d) => (isFinished(d) ? 0.012 : 0.006)}
          polygonCapColor={() => 'transparent'}
          polygonSideColor={(d) => (isFinished(d) ? sideColor : sideColorDim)}
          polygonStrokeColor={(d) => (isFinished(d) ? 'transparent' : dashColor)}
          polygonsTransitionDuration={0}
          polygonLabel={(d) => buildPolygonLabelHtml(d, lng)}
          onPolygonHover={(p) => {
            setHoverD(p)
            if (p) onInteract?.()
          }}
          onPolygonClick={({ slug }) => {
            onInteract?.()
            push(`/${lng}/series#${slug}`)
          }}
        />
      ) : null}
    </div>
  )
}
