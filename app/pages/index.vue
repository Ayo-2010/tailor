<template>
  <div class="home">
    <HeroSection />

    <MarqueeStrip />

    <section class="section teasers" aria-labelledby="teasers-title">
      <div class="wrap">
        <header class="teasers__head">
          <p class="eyebrow">Explore Washford</p>
          <h2 id="teasers-title" class="display teasers__title">
            The house,<br /><em>room by room.</em>
          </h2>
          <p class="lede teasers__lede">
            Each space tells part of the story. Step inside whichever calls you.
          </p>
        </header>

        <div class="teasers__grid">
          <NuxtLink
            v-for="(item, index) in teasers"
            :key="item.slug"
            :to="item.slug"
            class="teaser plate"
            :class="item.variant"
            data-reveal
            :style="{ '--delay': `${index * 70}ms` }"
            :aria-label="`Explore ${item.title}`"
          >
            <div class="plate__inner teaser__inner">
              <img :src="item.image" :alt="item.alt" width="800" height="600" loading="lazy" decoding="async" />
              <div class="teaser__overlay">
                <p class="teaser__kicker">{{ item.kicker }}</p>
                <h3 class="serif teaser__title">{{ item.title }}</h3>
                <p class="teaser__copy">{{ item.copy }}</p>
                <span class="teaser__arrow">
                  <span>Step inside</span>
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
              </div>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="section cta-band" aria-labelledby="cta-title">
      <div class="wrap cta-band__grid">
        <div class="cta-band__visual" data-reveal style="--delay: 140ms">
          <figure class="cta-band__figure plate">
            <div class="plate__inner">
              <img
                :src="asset('/images/atelier-table.jpg')"
                alt="Tailor's worktable with tools and fabric"
                width="1000"
                height="1250"
                fetchpriority="high"
                decoding="async"
              />
            </div>
          </figure>
        </div>

        <div class="cta-band__copy">
          <h2 id="cta-title" class="display cta-band__title" data-reveal>
            Ready to start<br /><em>the conversation?</em>
          </h2>
          <p class="lede cta-band__copy" data-reveal style="--delay: 180ms">
            A garment begins with a conversation. Tell us the occasion — we'll take it from there.
          </p>
          <NuxtLink class="btn cta-band__btn" to="/visit" data-reveal style="--delay: 260ms">
            Book a fitting
            <span class="btn__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Washford Wears — The Tech Tailor | Lagos',
  description: 'Bespoke native wear, agbada, kaftan, corporate and wedding ensembles, made to measure in Lagos. Book a fitting with Washford Wears.',
  ogTitle: 'Washford Wears — The Tech Tailor',
  ogDescription: 'Bespoke native wear, agbada, kaftan, corporate and wedding ensembles, made to measure in Lagos.',
  ogImage: asset('/images/hero-agbada.jpg'),
  ogType: 'website'
})

const teasers = [
  {
    slug: '/atelier',
    title: 'The Atelier',
    kicker: 'Space',
    copy: 'Where cloth meets craft. A look inside the Lagos workroom — the table, the tools, the quiet hours before a fitting.',
    image: asset('/images/atelier-table.jpg'),
    alt: 'Tailor worktable with fabric and patterns',
    variant: 'teaser--atelier'
  },
  {
    slug: '/services',
    title: 'Services',
    kicker: 'Offering',
    copy: 'Agbada, kaftan, native, corporate, wedding — ten ways to be unmistakably you.',
    image: asset('/images/native-duo.jpg'),
    alt: 'Two men in coordinated native outfits',
    variant: 'teaser--offering'
  },
  {
    slug: '/process',
    title: 'The Process',
    kicker: 'Journey',
    copy: 'Four fittings. One signature. No guesswork, no rushed corners.',
    image: asset('/images/fabric-rolls.jpg'),
    alt: 'Library of colourful fabrics',
    variant: 'teaser--journey'
  },
  {
    slug: '/lookbook',
    title: 'Lookbook',
    kicker: 'Gallery',
    copy: 'Recent commissions worn in Lagos. Real life, real fit.',
    image: asset('/images/agbada-white.jpg'),
    alt: 'White agbada with silver embroidery',
    variant: 'teaser--lookbook'
  },
  {
    slug: '/pricing',
    title: 'Pricing',
    kicker: 'Numbers',
    copy: 'Transparent starting ranges. Your final quote follows the consultation.',
    image: asset('/images/detail-cuff.jpg'),
    alt: 'Close-up of tailored cuff detail',
    variant: 'teaser--pricing'
  },
  {
    slug: '/visit',
    title: 'Visit / Book',
    kicker: 'Contact',
    copy: 'Lagos studio, WhatsApp, and a form that opens a chat with your details pre-filled.',
    image: asset('/images/atelier-rack.jpg'),
    alt: 'Garments hanging in the atelier',
    variant: 'teaser--visit'
  }
]
</script>

<style scoped>
.teasers {
  overflow: clip;
}

.teasers__head {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 1.5rem 2rem;
  align-items: end;
  margin-bottom: clamp(2.5rem, 5vw, 4rem);
}

.teasers__head .eyebrow {
  grid-column: 1 / -1;
}

.teasers__title {
  grid-column: 1 / span 7;
}

.teasers__lede {
  grid-column: 9 / -1;
  padding-bottom: 0.4rem;
  font-size: 0.98rem;
}

.teasers__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-auto-rows: clamp(200px, 16vw, 250px);
  gap: clamp(0.85rem, 1.5vw, 1.25rem);
}

/*
  Mosaic on a 3-column grid:
  1. Atelier — 2 columns × 2 rows (the feature)
  2. Services, Process — stacked in column 3
  3. Lookbook, Pricing, Visit — one row of three
*/

.teaser {
  position: relative;
  display: block;
  height: 100%;
  min-height: 0;
  text-decoration: none;
  transition:
    opacity 0.95s var(--ease),
    filter 0.95s var(--ease),
    transform 0.95s var(--ease),
    box-shadow 0.75s var(--ease-soft);
}

.teaser:hover {
  transform: translateY(-6px);
  box-shadow: 0 45px 80px -55px rgba(23, 18, 15, 0.75);
}

.teaser--atelier {
  grid-column: span 2;
  grid-row: span 2;
}

.teaser__inner {
  height: 100%;
}

.teaser__inner img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition:
    transform 1.2s var(--ease),
    filter 0.9s var(--ease-soft);
}

.teaser:hover .teaser__inner img {
  transform: scale(1.05);
}

.teaser__overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: clamp(1.1rem, 1.8vw, 1.6rem);
  color: var(--paper-soft);
  background: linear-gradient(
    to top,
    rgba(18, 13, 10, 0.9) 0%,
    rgba(18, 13, 10, 0.5) 38%,
    rgba(18, 13, 10, 0) 74%
  );
}

.teaser__kicker {
  font-size: 0.54rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--gold-soft);
}

.teaser__title {
  margin-top: 0.45rem;
  font-size: clamp(1.2rem, 1.7vw, 1.5rem);
  line-height: 1.08;
  letter-spacing: -0.015em;
  color: var(--paper-soft);
}

.teaser__copy {
  display: none;
  margin-top: 0.6rem;
  max-width: 34ch;
  font-size: 0.84rem;
  line-height: 1.6;
  color: rgba(241, 235, 225, 0.74);
}

.teaser--atelier .teaser__title {
  font-size: clamp(1.8rem, 3vw, 2.6rem);
}

.teaser--atelier .teaser__copy {
  display: block;
  max-width: 38ch;
}

.teaser__arrow {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.9rem;
  font-size: 0.52rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(241, 235, 225, 0.78);
  transition:
    color 0.4s var(--ease-soft),
    gap 0.4s var(--ease);
}

.teaser__arrow svg {
  width: 0.7rem;
  height: 0.7rem;
  transition: transform 0.5s var(--ease);
}

.teaser:hover .teaser__arrow {
  color: var(--paper-soft);
  gap: 0.7rem;
}

.teaser:hover .teaser__arrow svg {
  transform: translate(2px, -2px);
}

/* ---------- CTA band ---------- */

.cta-band {
  background-image: radial-gradient(900px 500px at 90% 10%, rgba(201, 160, 107, 0.14), transparent 60%);
}

.cta-band__grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  align-items: center;
  gap: clamp(2rem, 4vw, 4rem);
}

.cta-band__visual {
  grid-column: 1 / span 6;
  position: relative;
  min-height: clamp(350px, 40vw, 480px);
}

.cta-band__figure {
  position: absolute;
  top: 0;
  right: 0;
  width: 80%;
  margin: 0;
  transform: rotate(1.6deg);
  transition: transform 0.9s var(--ease);
}

.cta-band__figure:hover {
  transform: rotate(0.4deg) translateY(-6px);
}

.cta-band__figure .plate__inner {
  aspect-ratio: 4 / 5;
}

.cta-band__copy {
  grid-column: 7 / -1;
  max-width: 48ch;
}

.cta-band__title {
  margin-top: 1.5rem;
}

.cta-band__title span {
  display: block;
  padding-left: clamp(0rem, 3vw, 2.6rem);
}

.cta-band__copy {
  margin-top: 1.7rem;
  font-size: clamp(1rem, 1.15vw, 1.08rem);
  line-height: 1.72;
  color: var(--muted);
}

.cta-band__btn {
  margin-top: clamp(2rem, 4vw, 3rem);
}

@media (max-width: 960px) {
  .cta-band__grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .cta-band__visual,
  .cta-band__copy {
    grid-column: 1 / -1;
  }

  .cta-band__visual {
    min-height: 0;
    height: clamp(300px, 50vw, 400px);
    width: 100%;
    max-width: 500px;
    margin-inline: auto;
  }

  .cta-band__figure {
    width: 85%;
  }
}

@media (max-width: 560px) {
  .cta-band__title span { padding-left: 0; }
}

@media (max-width: 960px) {
  .teasers__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: clamp(190px, 26vw, 235px);
  }
}

@media (max-width: 720px) {
  .teasers__head {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }

  .teasers__title,
  .teasers__lede {
    grid-column: 1 / -1;
  }
  .teasers__lede {
    max-width: 46ch;
  }
}

@media (max-width: 620px) {
  .teasers__grid {
    grid-template-columns: 1fr;
    grid-auto-rows: clamp(215px, 62vw, 270px);
  }

  .teaser--atelier {
    grid-column: span 1;
    grid-row: span 2;
  }

  .teaser--atelier .teaser__title {
    font-size: clamp(1.6rem, 8vw, 2rem);
  }
}
</style>