import { Noto_Sans, Noto_Sans_Mono } from 'next/font/google'

/** Default body font — Latin / Latin-ext / Cyrillic / Greek */
export const notoSans = Noto_Sans({
  subsets: ['latin', 'latin-ext', 'cyrillic', 'greek'],
  variable: '--font-noto-sans',
  display: 'swap',
})

/** Mono token — population figures, coordinates */
export const notoSansMono = Noto_Sans_Mono({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-noto-sans-mono',
  display: 'swap',
})
