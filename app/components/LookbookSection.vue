<template>
  <section id="lookbook" class="section section--sand lookbook" aria-labelledby="lookbook-title">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow section-head__eyebrow" data-reveal>05 — The lookbook</p>
        <h2 id="lookbook-title" class="display section-head__title" data-reveal>
          Worn, not<br /><em>just made.</em>
        </h2>
        <div class="section-head__aside" data-reveal style="--delay: 120ms">
          <p class="lede">
            A selection of recent commissions. Photographed in Lagos, made for real life.
          </p>
          <a
            class="link-line lookbook__insta"
            href="https://instagram.com/washford_wears"
            target="_blank"
            rel="noopener"
          >
            More on Instagram
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </div>

    <div class="lookbook__rail-wrap" data-reveal>
      <div ref="rail" class="lookbook__rail" tabindex="0" aria-label="Lookbook gallery, scroll horizontally">
        <figure v-for="(item, index) in items" :key="item.title" class="lookbook__item">
          <button
            type="button"
            class="lookbook__figure plate"
            :aria-label="`Open ${item.title} in the lightbox`"
            @click="openLightbox(index)"
          >
            <span class="plate__inner">
              <img
                :src="item.image"
                :alt="item.alt"
                :width="item.width"
                :height="item.height"
                loading="lazy"
                decoding="async"
              />
              <span class="lookbook__scrim" aria-hidden="true" />
              <span class="lookbook__view">View</span>
              <span class="lookbook__caption">
                <span class="lookbook__title">{{ item.title }}</span>
                <span class="lookbook__cat">{{ item.category }}</span>
              </span>
            </span>
          </button>
        </figure>
      </div>
    </div>

    <div class="wrap">
      <div class="lookbook__controls" data-reveal>
        <div class="lookbook__arrows">
          <button type="button" aria-label="Scroll gallery left" @click="scrollRail(-1)">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M19 12H5m0 0 6-6m-6 6 6 6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <button type="button" aria-label="Scroll gallery right" @click="scrollRail(1)">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
        <p>Drag, swipe or use the arrows</p>
      </div>
    </div>

    <dialog ref="lightbox" class="lightbox" aria-label="Lookbook image viewer" @close="onClose">
      <button type="button" class="lightbox__close" aria-label="Close viewer" @click="closeLightbox">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
        </svg>
      </button>
      <button type="button" class="lightbox__nav lightbox__nav--prev" aria-label="Previous image" @click="step(-1)">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M19 12H5m0 0 6-6m-6 6 6 6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <figure class="lightbox__figure">
        <img :src="active.image" :alt="active.alt" />
        <figcaption>
          <span>{{ active.title }}</span>
          <span>{{ active.category }}</span>
        </figcaption>
      </figure>
      <button type="button" class="lightbox__nav lightbox__nav--next" aria-label="Next image" @click="step(1)">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
    </dialog>
  </section>
</template>

<script setup lang="ts">
const items = [
  {
    title: 'The groom’s party',
    category: 'Native',
    image: asset('/images/native-duo.jpg'),
    alt: 'Two men in coordinated native outfits and caps',
    width: 1200,
    height: 900
  },
  {
    title: 'Ivory & silver',
    category: 'Agbada',
    image: asset('/images/agbada-white.jpg'),
    alt: 'A man wearing a white agbada with silver embroidery',
    width: 1000,
    height: 1300
  },
  {
    title: 'Earth & amber',
    category: 'Native',
    image: asset('/images/agbada-brown.jpg'),
    alt: 'A man wearing a brown textured agbada',
    width: 1000,
    height: 1300
  },
  {
    title: 'Sunlit kaftan',
    category: 'Kaftan',
    image: asset('/images/kaftan-yellow.jpg'),
    alt: 'A man wearing a yellow tailored kaftan',
    width: 1000,
    height: 1250
  },
  {
    title: 'Inside the workroom',
    category: 'Atelier',
    image: asset('/images/atelier-rack.jpg'),
    alt: 'Tailored garments hanging in the workroom',
    width: 1000,
    height: 1300
  },
  {
    title: 'The fabric library',
    category: 'Details',
    image: asset('/images/fabric-rolls.jpg'),
    alt: 'Rolls of fabric in rich greens, purples and earth tones',
    width: 1000,
    height: 1250
  }
]

const rail = ref<HTMLElement | null>(null)
const lightbox = ref<HTMLDialogElement | null>(null)
const activeIndex = ref(0)
const active = computed(() => items[activeIndex.value] ?? items[0]!)

const scrollRail = (direction: number) => {
  if (!rail.value) return
  const amount = rail.value.clientWidth * 0.72 * direction
  rail.value.scrollBy({
    left: amount,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  })
}

const openLightbox = (index: number) => {
  activeIndex.value = index
  lightbox.value?.showModal()
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  lightbox.value?.close()
}

const onClose = () => {
  document.body.style.overflow = ''
}

const step = (direction: number) => {
  activeIndex.value = (activeIndex.value + direction + items.length) % items.length
}

const onKey = (event: KeyboardEvent) => {
  if (!lightbox.value?.open) return
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    step(1)
  }
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    step(-1)
  }
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<style scoped>
.lookbook {
  overflow: clip;
}

.lookbook__insta {
  margin-top: 1.4rem;
}

.lookbook__rail-wrap {
  position: relative;
}

.lookbook__rail {
  display: flex;
  gap: clamp(1rem, 2vw, 1.5rem);
  padding: 0.5rem var(--gutter) 1.25rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  overscroll-behavior-x: contain;
}

.lookbook__rail::-webkit-scrollbar {
  display: none;
}

.lookbook__item {
  position: relative;
  flex: 0 0 clamp(250px, 29vw, 380px);
  scroll-snap-align: start;
}

.lookbook__figure {
  display: block;
  width: 100%;
  padding: 0.4rem;
  background: rgba(255, 255, 255, 0.42);
  cursor: pointer;
  text-align: left;
  transition:
    transform 0.75s var(--ease),
    box-shadow 0.75s var(--ease-soft);
}

.lookbook__figure .plate__inner {
  display: block;
  aspect-ratio: 3 / 4;
}

.lookbook__figure img {
  transition: transform 1.1s var(--ease);
}

.lookbook__figure:hover {
  transform: translateY(-6px);
  box-shadow: 0 40px 70px -50px rgba(23, 18, 15, 0.7);
}

.lookbook__figure:hover img {
  transform: scale(1.04);
}

.lookbook__scrim {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
    to top,
    rgba(18, 13, 10, 0.88) 0%,
    rgba(18, 13, 10, 0.38) 34%,
    rgba(18, 13, 10, 0) 62%
  );
  pointer-events: none;
  transition: opacity 0.5s var(--ease-soft);
}

.lookbook__figure:hover .lookbook__scrim {
  opacity: 0.82;
}

.lookbook__view {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 2;
  padding: 0.35rem 0.7rem;
  border: 1px solid rgba(250, 247, 240, 0.34);
  border-radius: 999px;
  background: rgba(23, 18, 15, 0.3);
  color: var(--paper-soft);
  font-size: 0.5rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  transition:
    background-color 0.45s var(--ease-soft),
    border-color 0.45s var(--ease-soft),
    color 0.45s var(--ease-soft);
}

.lookbook__figure:hover .lookbook__view {
  border-color: var(--paper-soft);
  background: var(--paper-soft);
  color: var(--ink);
}

.lookbook__caption {
  position: absolute;
  left: 0.95rem;
  right: 0.95rem;
  bottom: 0.85rem;
  z-index: 3;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  pointer-events: none;
}

.lookbook__title {
  font-family: var(--font-display);
  font-size: 1.1rem;
  line-height: 1.15;
  letter-spacing: -0.01em;
  color: var(--paper-soft);
}

.lookbook__cat {
  flex: 0 0 auto;
  font-family: var(--font-sans);
  font-size: 0.5rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--gold-soft);
}

.lookbook__controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 1.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--line);
}

.lookbook__arrows {
  display: flex;
  gap: 0.5rem;
}

.lookbook__arrows button {
  display: grid;
  place-items: center;
  width: 2.6rem;
  height: 2.6rem;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  background: transparent;
  color: var(--ink);
  transition:
    background-color 0.45s var(--ease-soft),
    border-color 0.45s var(--ease-soft),
    color 0.4s var(--ease-soft),
    transform 0.45s var(--ease);
}

.lookbook__arrows button:hover {
  border-color: var(--ink);
  background: var(--ink);
  color: var(--paper);
  transform: translateY(-2px);
}

.lookbook__arrows svg {
  width: 1rem;
  height: 1rem;
}

.lookbook__controls p {
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
}

/* ---------- lightbox ---------- */

.lightbox {
  width: min(1000px, calc(100vw - 2rem));
  max-width: none;
  max-height: calc(100dvh - 2rem);
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--paper);
  outline: none;
}

.lightbox::backdrop {
  background: rgba(15, 11, 9, 0.92);
}

.lightbox__figure {
  margin: 0;
}

.lightbox__figure img {
  width: 100%;
  max-height: calc(100dvh - 8rem);
  object-fit: contain;
  border-radius: 0.5rem;
}

.lightbox__figure figcaption {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.9rem 0.25rem 0;
  font-family: var(--font-display);
  font-size: 1.15rem;
}

.lightbox__figure figcaption span:last-child {
  font-family: var(--font-sans);
  font-size: 0.55rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--gold-soft);
}

.lightbox__close,
.lightbox__nav {
  position: fixed;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid rgba(241, 235, 225, 0.26);
  border-radius: 50%;
  background: rgba(23, 18, 15, 0.55);
  color: var(--paper);
  transition:
    background-color 0.4s var(--ease-soft),
    border-color 0.4s var(--ease-soft);
}

.lightbox__close:hover,
.lightbox__nav:hover {
  border-color: var(--gold-soft);
  background: var(--gold);
}

.lightbox__close {
  top: 1.25rem;
  right: 1.25rem;
}

.lightbox__nav {
  top: 50%;
  transform: translateY(-50%);
}

.lightbox__nav--prev {
  left: 1.25rem;
}

.lightbox__nav--next {
  right: 1.25rem;
}

.lightbox svg {
  width: 1.05rem;
  height: 1.05rem;
}

@media (max-width: 640px) {
  .lookbook__item {
    flex-basis: 74vw;
  }

  .lookbook__controls p {
    display: none;
  }

  .lightbox__nav--prev {
    left: 0.5rem;
  }

  .lightbox__nav--next {
    right: 0.5rem;
  }

  .lightbox__close {
    top: 0.5rem;
    right: 0.5rem;
  }
}
</style>
