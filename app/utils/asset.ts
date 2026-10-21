/**
 * Prefix a public asset path with the app base URL, so images keep
 * working when the site is served from a sub-path — for example
 * GitHub Pages project sites at /tailor/.
 */
export const asset = (path: string) => {
  const base = useRuntimeConfig().app.baseURL || '/'
  const normalised = path.startsWith('/') ? path : `/${path}`
  return `${base.replace(/\/+$/, '')}${normalised}`
}
