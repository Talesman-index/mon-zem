import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  ssr: false,
  css: ['@fontsource-variable/dm-sans', '@fontsource-variable/manrope', '~/style.css'],
  vite: { plugins: [tailwindcss()] },
  app: { head: {
    htmlAttrs: { lang: 'fr' },
    title: 'Mon Zem – Cotonou',
    link: [{rel:'icon', href:'/casque.svg'}],
    meta: [{ name:'theme-color', content:'#faf9f5' }]
  }}
})
