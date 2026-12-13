'use client'

import { useEffect, useState } from 'react'

const STORAGE_KEY = 'megacities-globe-drag-hint'

function readDismissed() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

function writeDismissed() {
  try {
    window.localStorage.setItem(STORAGE_KEY, '1')
  } catch {
    // ignore quota / private mode
  }
}

/** Animated hand/drag icon — no text. Fades after interaction or ~4s. */
export default function DragHint({ active, onDone }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!active) return undefined
    if (readDismissed()) {
      onDone?.()
      return undefined
    }
    setVisible(true)
    const timer = window.setTimeout(() => {
      setVisible(false)
      writeDismissed()
      onDone?.()
    }, 4000)
    return () => window.clearTimeout(timer)
  }, [active, onDone])

  useEffect(() => {
    if (!active || !visible) return undefined
    const dismiss = () => {
      setVisible(false)
      writeDismissed()
      onDone?.()
    }
    window.addEventListener('pointerdown', dismiss, { once: true })
    return () => window.removeEventListener('pointerdown', dismiss)
  }, [active, visible, onDone])

  if (!visible) return null

  return (
    <div
      className="pointer-events-none absolute inset-0 z-[250] flex items-center justify-center"
      aria-label="Drag to rotate the globe"
      role="img"
    >
      <svg
        className="drag-hint-icon h-12 w-12 text-light opacity-70"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M28 18v16c0 2 1.2 3.5 3 3.5s3-1.5 3-3.5V22"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M34 24v12c0 2 1.2 3.5 3 3.5s3-1.5 3-3.5V26"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M40 28v10c0 2 1.2 3.5 3 3.5s3-1.5 3-3.5V30"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M22 30c0-4 2.5-8 6-10"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M18 38h10c3 0 5 2 5 5v3c0 5-3.5 9-8.5 9H22c-4 0-7-3-7-7v-4c0-3.5 2.5-6 5-6z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          className="drag-hint-arrow"
          d="M44 16h10m0 0-3-3m3 3-3 3"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
