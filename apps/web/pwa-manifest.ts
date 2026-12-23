import type { ManifestOptions } from 'vite-plugin-pwa'

const CANVAS_COLOR = '#e9ebef'

export const pwaManifest: Partial<ManifestOptions> = {
  name: 'Tối nay nấu gì?',
  short_name: 'Nấu gì?',
  description: 'Gợi ý bữa tối từ những món bạn nấu được',
  lang: 'vi',
  theme_color: CANVAS_COLOR,
  background_color: CANVAS_COLOR,
  display: 'standalone',
  id: '/',
  start_url: '/',
  icons: [
    { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}
