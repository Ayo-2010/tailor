export default defineNuxtPlugin((nuxtApp) => {
  if (import.meta.server) return

  let observer: IntersectionObserver | null = null

  const run = () => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)')
    if (!els.length) return

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }

    observer ??= new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer?.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )

    els.forEach((el) => observer?.observe(el))
  }

  nuxtApp.hook('app:mounted', () => {
    requestAnimationFrame(run)
  })

  nuxtApp.hook('page:finish', () => {
    requestAnimationFrame(run)
  })
})
