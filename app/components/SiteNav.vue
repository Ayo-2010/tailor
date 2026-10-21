<script setup lang="ts">
const open = ref(false)
const scrolled = ref(false)

const links = [
  { label: 'Atelier', href: '/atelier' },
  { label: 'Services', href: '/services' },
  { label: 'Process', href: '/process' },
  { label: 'Lookbook', href: '/lookbook' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Visit', href: '/visit' }
]

let ticking = false

const onScroll = () => {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    scrolled.value = window.scrollY > 24
    ticking = false
  })
}

const close = () => {
  open.value = false
}

const onKey = (event: KeyboardEvent) => {
  if (event.key === 'Escape') close()
}

const onResize = () => {
  if (window.innerWidth > 1120) close()
}

watch(open, (value) => {
  if (import.meta.client) document.body.classList.toggle('menu-open', value)
})

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
  window.addEventListener('resize', onResize, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', onResize)
  document.body.classList.remove('menu-open')
})
</script>

<template>
  <header class="nav" :class="{ 'is-scrolled': scrolled, 'is-open': open }">
    <NuxtLink class="nav__brand" to="/" aria-label="Washford Wears — home">
      <span class="nav__monogram" aria-hidden="true">W</span>
      <span class="nav__brand-text">
        <strong>Washford Wears</strong>
        <small>The Tech Tailor</small>
      </span>
    </NuxtLink>

    <nav class="nav__links" aria-label="Primary">
      <NuxtLink v-for="link in links" :key="link.href" :to="link.href">{{ link.label }}</NuxtLink>
    </nav>

    <div class="nav__actions">
      <NuxtLink class="nav__book" to="/visit" @click="close">
        <span>Book a fitting</span>
        <span class="nav__book-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
      </NuxtLink>
      <button
        class="nav__burger"
        type="button"
        :aria-expanded="open"
        aria-controls="site-menu"
        :aria-label="open ? 'Close menu' : 'Open menu'"
        @click="open = !open"
      >
        <span />
        <span />
      </button>
    </div>
  </header>

  <div
    id="site-menu"
    class="menu"
    :class="{ 'is-open': open }"
    :aria-hidden="open ? undefined : 'true'"
    :inert="open ? undefined : true"
  >
    <div class="menu__glow" aria-hidden="true" />
    <div class="menu__inner">
      <p class="menu__eyebrow">Menu — Washford Wears</p>
      <nav class="menu__nav" aria-label="Mobile">
        <NuxtLink
          v-for="(link, index) in links"
          :key="link.href"
          :to="link.href"
          :style="{ '--i': index }"
          @click="close"
        >
          <span class="menu__no">{{ String(index + 1).padStart(2, '0') }}</span>
          <span class="menu__label">{{ link.label }}</span>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 18 18 6M8 6h10v10" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </NuxtLink>
      </nav>

      <div class="menu__foot">
        <a href="https://wa.me/2349034658485" target="_blank" rel="noopener">+234 903 465 8485</a>
        <a href="https://instagram.com/washford_wears" target="_blank" rel="noopener">@washford_wears</a>
        <span>Lagos, Nigeria · By appointment</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.nav {
  position: fixed;
  top: 1.1rem;
  left: 50%;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: min(1240px, calc(100% - 2rem));
  padding: 0.5rem 0.5rem 0.5rem 1rem;
  transform: translateX(-50%);
  border: 1px solid rgba(23, 18, 15, 0.09);
  border-radius: 999px;
  background: rgba(250, 247, 240, 0.72);
  box-shadow: 0 18px 50px -32px rgba(23, 18, 15, 0.45);
  backdrop-filter: blur(20px) saturate(140%);
  -webkit-backdrop-filter: blur(20px) saturate(140%);
  transition:
    background-color 0.6s var(--ease-soft),
    box-shadow 0.6s var(--ease-soft);
}

.nav.is-scrolled {
  background: rgba(250, 247, 240, 0.92);
  box-shadow: 0 20px 55px -30px rgba(23, 18, 15, 0.5);
}

.nav__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  min-width: 0;
}

.nav__monogram {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 2.3rem;
  height: 2.3rem;
  border-radius: 50%;
  background: var(--ink);
  color: var(--paper);
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-style: italic;
  line-height: 1;
  letter-spacing: -0.04em;
  transition: background-color 0.5s var(--ease-soft);
}

.nav__brand:hover .nav__monogram {
  background: var(--gold);
}

.nav__brand-text {
  display: flex;
  flex-direction: column;
  gap: 0.05rem;
  min-width: 0;
}

.nav__brand-text strong {
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  line-height: 1.1;
  white-space: nowrap;
}

.nav__brand-text small {
  font-size: 0.52rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  line-height: 1.2;
  text-transform: uppercase;
  color: var(--muted);
}

.nav__links {
  display: flex;
  align-items: center;
  gap: clamp(0.85rem, 1.9vw, 1.8rem);
}

.nav__links a {
  position: relative;
  padding: 0.4rem 0;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: rgba(23, 18, 15, 0.72);
  transition: color 0.4s var(--ease-soft);
}

.nav__links a::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0.15rem;
  height: 1px;
  background: var(--gold);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.55s var(--ease);
}

.nav__links a:hover {
  color: var(--ink);
}

.nav__links a:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}

.nav__actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.nav__book {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.45rem 0.45rem 0.45rem 0.95rem;
  border-radius: 999px;
  background: var(--ink);
  color: var(--paper-soft);
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  white-space: nowrap;
  transition:
    background-color 0.5s var(--ease-soft),
    transform 0.5s var(--ease);
}

.nav__book:hover {
  background: var(--ink-soft);
  transform: translateY(-1px);
}

.nav__book-icon {
  display: grid;
  place-items: center;
  width: 1.85rem;
  height: 1.85rem;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  transition:
    background-color 0.5s var(--ease-soft),
    transform 0.5s var(--ease);
}

.nav__book-icon svg {
  width: 0.78rem;
  height: 0.78rem;
}

.nav__book:hover .nav__book-icon {
  background: var(--gold);
  transform: translate(1px, -1px);
}

.nav__burger {
  display: none;
  position: relative;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--ink);
  color: var(--paper);
}

.nav__burger span {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 1.05rem;
  height: 1px;
  background: currentColor;
  transition:
    transform 0.55s var(--ease),
    opacity 0.4s var(--ease-soft);
}

.nav__burger span:first-child {
  transform: translate(-50%, calc(-50% - 3px));
}

.nav__burger span:last-child {
  transform: translate(-50%, calc(-50% + 3px));
}

.nav.is-open .nav__burger span:first-child {
  transform: translate(-50%, -50%) rotate(45deg);
}

.nav.is-open .nav__burger span:last-child {
  transform: translate(-50%, -50%) rotate(-45deg);
}

/* ---------- overlay menu ---------- */

.menu {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: flex;
  flex-direction: column;
  padding: 7rem var(--gutter) 2rem;
  background: var(--ink);
  color: var(--paper);
  visibility: hidden;
  pointer-events: none;
  transform: translateY(-102%);
  transition:
    transform 0.9s var(--ease),
    visibility 0.9s;
}

.menu.is-open {
  visibility: visible;
  pointer-events: auto;
  transform: translateY(0);
}

.menu__glow {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(700px 500px at 88% 8%, rgba(165, 115, 61, 0.24), transparent 62%),
    radial-gradient(500px 400px at 0% 100%, rgba(201, 160, 107, 0.08), transparent 60%);
  pointer-events: none;
}

.menu__inner {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  max-width: 900px;
  margin-inline: auto;
}

.menu__eyebrow {
  margin-bottom: 1.25rem;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--gold-soft);
}

.menu__nav {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--line-light);
}

.menu__nav a {
  display: grid;
  grid-template-columns: 2rem 1fr auto;
  align-items: center;
  gap: 0.65rem;
  padding: 0.8rem 0;
  border-bottom: 1px solid var(--line-light);
  opacity: 0;
  transform: translateY(18px);
  transition:
    opacity 0.6s var(--ease),
    transform 0.6s var(--ease),
    color 0.4s var(--ease-soft);
}

.menu.is-open .menu__nav a {
  opacity: 1;
  transform: translateY(0);
  transition-delay: calc(140ms + var(--i) * 55ms);
}

.menu__no {
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--gold-soft);
}

.menu__label {
  font-family: var(--font-display);
  font-size: clamp(1.1rem, 3.6vw, 1.75rem);
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.menu__nav a svg {
  width: 1.2rem;
  height: 1.2rem;
  color: var(--gold-soft);
  opacity: 0;
  transform: translate(-4px, 4px);
  transition:
    opacity 0.4s var(--ease-soft),
    transform 0.5s var(--ease);
}

.menu__nav a:hover {
  color: var(--gold-soft);
}

.menu__nav a:hover svg {
  opacity: 1;
  transform: translate(0, 0);
}

.menu__foot {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.75rem;
  margin-top: auto;
  padding-top: 1.5rem;
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  color: var(--muted-light);
}

.menu__foot a {
  transition: color 0.4s var(--ease-soft);
}

.menu__foot a:hover {
  color: var(--gold-soft);
}

@media (max-width: 1120px) {
  .nav__links {
    display: none;
  }

  .nav__burger {
    display: block;
  }
}

@media (max-width: 640px) {
  .nav {
    top: 0.7rem;
    width: calc(100% - 1.4rem);
    padding-left: 0.7rem;
  }

  .nav__book {
    display: none;
  }

  .nav__brand-text small {
    display: none;
  }

  .menu {
    padding-top: 6rem;
  }
}

@media (min-width: 1121px) {
  .menu {
    display: none;
  }
}
</style>
