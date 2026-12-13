/**
 * Script fonts loaded via conditional <link> in the layout —
 * next/font CSS for these was being shared across all [lng] pages
 * even with dynamic import(), so woff2 @font-face rules leaked onto en/de.
 *
 * Self-hosted under /fonts/ (GDPR: no fonts.googleapis.com / fonts.gstatic.com).
 * Only the matching locale renders the <link>, so the browser only
 * fetches CSS + font files when needed.
 */
export const scriptFonts = {
  sc: {
    family: '"Noto Sans SC", "Noto Sans", sans-serif',
    href: '/fonts/noto-sans-sc.css',
  },
  arabic: {
    family: '"Noto Sans Arabic", "Noto Sans", sans-serif',
    href: '/fonts/noto-sans-arabic.css',
  },
}
