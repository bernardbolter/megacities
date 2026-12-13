import { dir } from 'i18next'
import { notFound } from 'next/navigation'
import { languages, getFontKey } from '@/config/locales'
import { notoSans, notoSansMono } from '@/fonts/base'
import { scriptFonts } from '@/fonts/scriptFonts'
import CookiesProvider from '@/providers/CookiesProvider'
import '../globals.css'

export async function generateStaticParams() {
  return languages.map((lng) => ({ lng }))
}

export const metadata = {
  title: 'Megacities',
  description: 'Composite country portraits',
}

export const viewport = {
  themeColor: '#242526',
}

export default async function LngLayout({ children, params }) {
  const { lng } = await params
  if (!languages.includes(lng)) notFound()

  const fontKey = getFontKey(lng)
  const script = scriptFonts[fontKey] ?? null

  const htmlClassName = [notoSans.variable, notoSansMono.variable]
    .filter(Boolean)
    .join(' ')

  return (
    <html lang={lng} dir={dir(lng)} className={htmlClassName}>
      {/* Tiny title-glyph subsets — every page, titles only */}
      <link rel="stylesheet" href="/fonts/title-glyphs.css" />
      {script ? <link rel="stylesheet" href={script.href} /> : null}
      <body
        className={`${notoSans.className} antialiased`}
        style={script ? { fontFamily: script.family } : undefined}
      >
        <CookiesProvider>{children}</CookiesProvider>
      </body>
    </html>
  )
}
