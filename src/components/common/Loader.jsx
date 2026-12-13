'use client'

import Image from 'next/image'

export default function Loader({ text }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-background flex flex-col items-center justify-center">
      <Image
        src="/images/globe.gif"
        alt=""
        width={150}
        height={150}
        className="h-[150px] w-[150px] opacity-50"
        unoptimized
        priority
      />
      <p className="mt-gutter text-[12px] font-normal uppercase tracking-wide text-light opacity-50">
        {text}…
      </p>
    </div>
  )
}
