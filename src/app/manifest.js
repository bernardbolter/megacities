/** @type {import('next').MetadataRoute.Manifest} */
export default function manifest() {
  return {
    name: 'Megacities',
    short_name: 'Megacities',
    start_url: '/',
    display: 'standalone',
    background_color: '#242526',
    theme_color: '#242526',
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  }
}
