<template>
  <section id="top" class="hero hero--services" aria-labelledby="services-hero-title">
    <div class="wrap hero__grid">
      <div class="hero__visual" data-reveal style="--delay: 140ms">
        <figure class="hero__main-figure plate">
          <div class="plate__inner">
            <img
              :src="asset('/images/native-duo.jpg')"
              alt="Two men in coordinated native outfits and caps"
              width="1200"
              height="900"
              fetchpriority="high"
              decoding="async"
            />
          </div>
          <figcaption class="hero__figcaption">Native series — Lagos</figcaption>
        </figure>
        <figure class="hero__detail-figure plate" data-reveal style="--delay: 280ms">
          <div class="plate__inner">
            <img
              :src="asset('/images/detail-cuff.jpg')"
              alt="Close-up of hand-stitched buttonhole"
              width="1000"
              height="1250"
              loading="lazy"
              decoding="async"
            />
          </div>
        </figure>
        <div class="hero__stamp" aria-hidden="true" data-reveal style="--delay: 400ms">
          <svg class="hero__stamp-ring" viewBox="0 0 120 120">
            <defs>
              <path id="stamp-circle-s" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
            </defs>
            <text>
              <textPath href="#stamp-circle-s" startOffset="0">
                Your tailor next door · Washford Wears ·
              </textPath>
            </text>
          </svg>
          <span class="hero__stamp-core">W</span>
        </div>
      </div>

      <div class="hero__copy">
        <p class="eyebrow" data-reveal>What we do</p>
        <h1 id="services-hero-title" class="display display--xl hero__title" data-reveal style="--delay: 80ms">
          A wardrobe,<br /><em>considered.</em>
        </h1>
        <p class="hero__lede" data-reveal style="--delay: 180ms">
          Ten distinct offerings. Each one cut to its own logic — native volume, corporate
          structure, wedding occasion, everyday ease. Browse the family, then pick your path.
        </p>

        <div class="hero__highlights">
          <NuxtLink
            v-for="(item, index) in highlights"
            :key="item.name"
            :to="item.href"
            class="hero__highlight plate"
            data-reveal
            :style="{ '--delay': `${260 + index * 70}ms` }"
            :aria-label="`Explore ${item.name}`"
          >
            <div class="plate__inner">
              <div class="hero__highlight-media">
                <img :src="item.image" :alt="item.alt" width="800" height="600" loading="lazy" decoding="async" />
              </div>
              <div class="hero__highlight-body">
                <h3 class="serif">{{ item.name }}</h3>
                <p class="hero__highlight-copy">{{ item.copy }}</p>
                <span class="hero__highlight-price">{{ item.price }}</span>
              </div>
            </div>
          </NuxtLink>
        </div>

        <NuxtLink class="hero__cta link-line" to="/services" data-reveal style="--delay: 400ms">
          View all ten services
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const highlights = [
  {
    name: 'Native wears',
    copy: 'Agbada, kaftan and native sets, cut to your frame.',
    price: 'From ₦45,000',
    image: asset('/images/native-grey.jpg'),
    alt: 'Grey embroidered native outfit',
    href: '/services/native-wears'
  },
  {
    name: 'Agbada',
    copy: 'Sculpted volume, hand embroidery, drape that holds.',
    price: 'From ₦70,000',
    image: asset('/images/native-peach.jpg'),
    alt: 'Peach agbada with gold embroidery',
    href: '/services/agbada'
  },
  {
    name: 'Corporate',
    copy: 'Shirts, trousers and two-pieces with a sharper line.',
    price: 'From ₦30,000',
    image: asset('/images/suit-blue.jpg'),
    alt: 'Blue corporate suit',
    href: '/services/corporate'
  },
  {
    name: 'Wedding ensembles',
    copy: 'For grooms, groomsmen and the family who must match.',
    price: 'Bespoke quote',
    image: asset('/images/suit-cream-duo.jpg'),
    alt: 'Two men in cream suits',
    href: '/services/wedding'
  }
]
</script>

<style scoped>
.hero--services {
  min-height: 100dvh;
  padding-top: clamp(7rem, 12vh, 9rem);
  padding-bottom: clamp(4rem, 8vh, 6rem);
  overflow: clip;
}

.hero__grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  align-items: center;
  gap: clamp(2rem, 4vw, 4rem);
}

.hero__visual {
  grid-column: 1 / span 6;
  position: relative;
  min-height: clamp(500px, 56vw, 720px);
}

.hero__main-figure,
.hero__detail-figure {
  position: absolute;
  margin: 0;
}

.hero__main-figure {
  top: 0;
  right: 0;
  width: 76%;
}

.hero__main-figure .plate {
  transform: rotate(1.6deg);
  transition: transform 0.9s var(--ease);
}

.hero__main-figure:hover .plate {
  transform: rotate(0.4deg) translateY(-6px);
}

.hero__main-figure .plate__inner {
  aspect-ratio: 4 / 3;
}

.hero__detail-figure {
  bottom: 0;
  left: 0;
  z-index: 2;
  width: 41%;
}

.hero__detail-figure .plate {
  transform: rotate(-3.4deg);
  transition: transform 0.9s var(--ease);
}

.hero__detail-figure:hover .plate {
  transform: rotate(-1.2deg) translateY(-5px);
}

.hero__detail-figure .plate__inner {
  aspect-ratio: 3 / 4;
}

.hero__figcaption {
  margin-top: 0.9rem;
  padding-right: 0.4rem;
  font-size: 0.58rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  line-height: 1.5;
  text-align: right;
  text-transform: uppercase;
  color: var(--muted);
}

.hero__stamp {
  position: absolute;
  top: 2%;
  left: 1%;
  z-index: 3;
  display: grid;
  place-items: center;
  width: 7rem;
  height: 7rem;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: rgba(250, 247, 240, 0.94);
  box-shadow: 0 18px 40px -26px rgba(23, 18, 15, 0.55);
}

.hero__stamp-ring {
  position: absolute;
  inset: 0.45rem;
  width: calc(100% - 0.9rem);
  height: calc(100% - 0.9rem);
  animation: stamp-spin 38s linear infinite;
}

.hero__stamp-ring text {
  fill: var(--gold);
  font-family: var(--font-sans);
  font-size: 8.6px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.hero__stamp-core {
  font-family: var(--font-display);
  font-size: 1.9rem;
  font-style: italic;
  line-height: 1;
  letter-spacing: -0.06em;
}

@keyframes stamp-spin {
  to { transform: rotate(360deg); }
}

.hero__copy {
  grid-column: 7 / -1;
  max-width: 48ch;
}

.hero__title {
  margin-top: 1.5rem;
}

.hero__title span {
  display: block;
  padding-left: clamp(0rem, 3vw, 2.6rem);
}

.hero__lede {
  margin-top: 1.7rem;
  font-size: clamp(1rem, 1.15vw, 1.08rem);
  line-height: 1.72;
  color: var(--muted);
}

/* ---------- highlights grid ---------- */

.hero__highlights {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(0.85rem, 1.5vw, 1.25rem);
  margin-top: clamp(2rem, 4vw, 3rem);
}

.hero__highlight {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 320px;
  text-decoration: none;
  transition: box-shadow 0.6s var(--ease-soft);
}

.hero__highlight:hover {
  box-shadow: 0 45px 80px -55px rgba(23, 18, 15, 0.75);
}

.hero__highlight .plate__inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--paper-soft);
}

.hero__highlight-media {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  background: var(--paper-deep);
}

.hero__highlight-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 1.1s var(--ease);
}

.hero__highlight:hover .hero__highlight-media img {
  transform: scale(1.045);
}

.hero__highlight-media::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(23, 18, 15, 0.3), transparent 45%);
  opacity: 0.6;
  transition: opacity 0.6s var(--ease-soft);
  pointer-events: none;
}

.hero__highlight:hover .hero__highlight-media::after {
  opacity: 0.25;
}

.hero__highlight-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 1.25rem 1.35rem 1.35rem;
  justify-content: space-between;
}

.hero__highlight-body h3 {
  margin-top: 0;
  font-size: 1.25rem;
  line-height: 1.1;
}

.hero__highlight-copy {
  margin-top: 0.5rem;
  font-size: 0.8rem;
  line-height: 1.6;
  color: var(--muted);
}

.hero__highlight-price {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: 1rem;
  padding-top: 0.85rem;
  border-top: 1px solid var(--line);
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--gold);
  transition: color 0.4s var(--ease-soft);
}

.hero__highlight:hover .hero__highlight-price {
  color: var(--ink);
}

.hero__cta {
  margin-top: clamp(2rem, 4vw, 3rem);
  font-size: 0.64rem;
}

@media (max-width: 1180px) {
  .hero__stamp { display: none; }
}

@media (max-width: 1024px) {
  .hero__grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  /* Hide the two stacked hero photographs on tablet and phone */
  .hero__visual {
    display: none;
  }

  .hero__copy {
    grid-column: 1 / -1;
    width: 100%;
    max-width: none;
  }
}

@media (max-width: 640px) {
  .hero__title span { padding-left: 0; }
  .hero__highlights { grid-template-columns: 1fr; }
  .hero__highlight { min-height: 280px; }
}

@media (prefers-reduced-motion: reduce) {
  .hero__stamp-ring { animation: none; }
}
</style>