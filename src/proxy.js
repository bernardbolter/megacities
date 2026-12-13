import { NextResponse } from 'next/server'
import acceptLanguage from 'accept-language'
import { cookieName, fallbackLng, languages } from '@/config/locales'

acceptLanguage.languages(languages)

export const config = {
  // Exclude static / brand assets so locale redirect does not eat them.
  // `.*\\..*` covers extensioned paths (icon.svg, favicon.ico, apple-icon.png,
  // manifest.webmanifest, /icons/*.png). Explicit names kept for clarity.
  matcher: [
    '/((?!api|_next/static|_next/image|images|assets|icons|favicon\\.ico|icon\\.svg|apple-icon\\.png|manifest\\.webmanifest|sw\\.js|.*\\..*).*)',
  ],
}

function pathnameHasLocale(pathname) {
  // Exact segment match — bare startsWith(`/${loc}`) false-positives
  // (e.g. /design-system matched /de in megacities24 middleware).
  return languages.some(
    (loc) => pathname.startsWith(`/${loc}/`) || pathname === `/${loc}`,
  )
}

/**
 * Locale redirect — ported from megacities24 middleware.js.
 * Next.js 16 renamed the middleware file convention to proxy.js.
 */
export function proxy(req) {
  let lng
  if (req.cookies.has(cookieName)) {
    lng = acceptLanguage.get(req.cookies.get(cookieName).value)
  }
  if (!lng) lng = acceptLanguage.get(req.headers.get('Accept-Language'))
  if (!lng) lng = fallbackLng

  const { pathname } = req.nextUrl

  if (!pathnameHasLocale(pathname) && !pathname.startsWith('/_next')) {
    return NextResponse.redirect(new URL(`/${lng}${pathname}`, req.url))
  }

  if (req.headers.has('referer')) {
    const refererUrl = new URL(req.headers.get('referer'))
    const lngInReferer = languages.find(
      (l) =>
        refererUrl.pathname.startsWith(`/${l}/`) ||
        refererUrl.pathname === `/${l}`,
    )
    const response = NextResponse.next()
    if (lngInReferer) response.cookies.set(cookieName, lngInReferer)
    return response
  }

  return NextResponse.next()
}
