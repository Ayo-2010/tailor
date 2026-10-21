export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  devtools: { enabled: false },
  css: [
    '@fontsource-variable/bodoni-moda/index.css',
    '@fontsource-variable/bodoni-moda/wght-italic.css',
    '@fontsource-variable/manrope/index.css',
    '~/assets/css/main.css'
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'theme-color', content: '#17120f' },
        { name: 'format-detection', content: 'telephone=no' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        {
          rel: 'preload',
          as: 'image',
          href: '/images/hero-agbada.jpg',
          fetchpriority: 'high'
        }
      ]
    }
  }
})
