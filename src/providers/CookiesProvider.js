'use client'

import { CookiesProvider as ReactCookiesProvider } from 'react-cookie'

export default function CookiesProvider({ children }) {
  return <ReactCookiesProvider>{children}</ReactCookiesProvider>
}
