'use client'

import { useEffect, useState } from 'react'

function detectWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      canvas.getContext('webgl') || canvas.getContext('experimental-webgl'),
    )
  } catch {
    return false
  }
}

function isWeakDevice() {
  const cores = navigator.hardwareConcurrency || 4
  const memory = navigator.deviceMemory // Chrome-only; undefined elsewhere
  if (cores <= 2) return true
  if (typeof memory === 'number' && memory <= 2) return true
  return false
}

/**
 * Globe only when WebGL works, device is strong enough, and motion is OK.
 */
export function useCanRenderGlobe() {
  const [canRender, setCanRender] = useState(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
      .matches
    setCanRender(detectWebGL() && !isWeakDevice() && !reduceMotion)
  }, [])

  return canRender
}
