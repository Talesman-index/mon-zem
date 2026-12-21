import tailwindcss from '@tailwindcss/vite'

const site = 'https://mon-zem.vercel.app/'
const title = 'Mon Zem – Taxis-motos à Cotonou'
const description = 'Vérifiez le numéro du maillot de votre Zémidjan et comparez sa plaque avant de monter. Essayez le signalement d’incident en mode démo.'
const image = site + 'mon-zem.png'
const alt = 'Mon Zem – Un Zémidjan en maillot jaune dans une rue de Cotonou.'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  ssr: false,
  css: ['@fontsource-variable/dm-sans', '@fontsource-variable/manrope', '~/style.css'],
  vite: { plugins: [tailwindcss()] },
  modules: ['@vite-pwa/nuxt'],
  pwa: {
    registerType: 'autoUpdate',
    client: { installPrompt: true },
    manifest: {
      name: 'Mon Zem', short_name: 'Mon Zem', description, lang: 'fr',
      id: '/', start_url: '/', scope: '/', display: 'standalone',
      theme_color: '#faf9f5', background_color: '#faf9f5',
      icons: [
        {src:'/icon-192.png', sizes:'192x192', type:'image/png'},
        {src:'/icon-512.png', sizes:'512x512', type:'image/png'},
        {src:'/maskable-512.png', sizes:'512x512', type:'image/png', purpose:'maskable'}
      ]
    },
    // Nitro serves the SPA shell dynamically, outside Workbox's file glob.
    additionalManifestEntries: [{ url: '/', revision: crypto.randomUUID() }],
    generateSW: {
      globPatterns: ['**/*.{js,css,woff2,webp,svg,png,json}'],
      globIgnores: ['mon-zem.png'],
      navigateFallback: '/'
    }
  },
  app: { head: {
    htmlAttrs: { lang: 'fr' },
    title,
    link: [
      {rel:'canonical', href:site},
      {rel:'icon', type:'image/png', sizes:'32x32', href:'/favicon.png'},
      {rel:'icon', type:'image/svg+xml', href:'/casque.svg'},
      {rel:'apple-touch-icon', sizes:'180x180', href:'/apple-touch-icon.png'},
      {rel:'manifest', href:'/manifest.webmanifest'}
    ],
    meta: [
      {name:'description', content:description},
      {name:'theme-color', content:'#faf9f5'},
      {name:'apple-mobile-web-app-title', content:'Mon Zem'},
      {name:'mobile-web-app-capable', content:'yes'},
      {property:'og:type', content:'website'},
      {property:'og:site_name', content:'Mon Zem'},
      {property:'og:locale', content:'fr_BJ'},
      {property:'og:url', content:site},
      {property:'og:title', content:title},
      {property:'og:description', content:description},
      {property:'og:image', content:image},
      {property:'og:image:type', content:'image/png'},
      {property:'og:image:width', content:'1200'},
      {property:'og:image:height', content:'630'},
      {property:'og:image:alt', content:alt},
      {name:'twitter:card', content:'summary_large_image'},
      {name:'twitter:title', content:title},
      {name:'twitter:description', content:description},
      {name:'twitter:image', content:image},
      {name:'twitter:image:alt', content:alt}
    ]
  }}
})
