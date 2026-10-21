const rawBase = process.env.NUXT_APP_BASE_URL || '/'
const baseURL = rawBase.endsWith('/') ? rawBase : `${rawBase}/`

export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  devtools: { enabled: false },
  css: [
    '@fontsource-variable/bodoni-moda/index.css',
    '@fontsource-variable/bodoni-moda/wght-italic.css',
    '@fontsource-variable/manrope/index.css',
    '~/assets/css/main.css'
  ],
  nitro: {
    // Windows can fail atomic cache renames during prerender when several
    // routes write their payload files at once.
    prerender: { concurrency: 1 }
  },
  app: {
    baseURL,
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'theme-color', content: '#17120f' },
        { name: 'format-detection', content: 'telephone=no' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: `${baseURL}favicon.svg` },
        { rel: 'icon', href: `${baseURL}favicon.ico`, sizes: 'any' },
        {
          rel: 'preload',
          as: 'image',
          href: `${baseURL}images/hero-agbada.jpg`,
          fetchpriority: 'high'
        }
      ]
    }
  }
})
