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
          <a
            v-for="item in teasers"
            :key="item.slug"
            :href="item.slug"
            class="teaser plate"
            :class="item.variant"
            :aria-label="`Explore ${item.title}`"
          >
            <div class="plate__inner">
              <div class="teaser__media">
                <img :src="item.image" :alt="item.alt" width="800" height="600" loading="lazy" decoding="async" />
              </div>
              <div class="teaser__body">
                <p class="eyebrow teaser__kicker">{{ item.kicker }}</p>
                <h3 class="serif">{{ item.title }}</h3>
                <p class="teaser__copy">{{ item.copy }}</p>
                <span class="teaser__arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>

    <section class="section cta-band" aria-labelledby="cta-title">
      <div class="wrap">
        <div class="cta plate">
          <div class="plate__inner">
            <h2 id="cta-title" class="display cta__title">
              Ready to start<br /><em>the conversation?</em>
            </h2>
            <p class="lede cta__copy">
              A garment begins with a conversation. Tell us the occasion — we'll take it from there.
            </p>
            <a class="btn cta__btn" href="/visit">
              Book a fitting
              <span class="btn__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const teasers = [
  {
    slug: '/atelier',
    title: 'The Atelier',
    kicker: '01 — Space',
    copy: 'Where cloth meets craft. A look inside the Lagos workroom.',
    image: '/images/atelier-table.jpg',
    alt: 'Tailor worktable with fabric and patterns',
    variant: 'teaser--wide'
  },
  {
    slug: '/services',
    title: 'Services',
    kicker: '02 — Offering',
    copy: 'Agbada, kaftan, native, corporate, wedding — ten ways to be unmistakably you.',
    image: '/images/native-duo.jpg',
    alt: 'Two men in coordinated native outfits',
    variant: ''
  },
  {
    slug: '/process',
    title: 'The Process',
    kicker: '03 — Journey',
    copy: 'Four fittings. One signature. No guesswork, no rushed corners.',
    image: '/images/fabric-rolls.jpg',
    alt: 'Library of colourful fabrics',
    variant: ''
  },
  {
    slug: '/lookbook',
    title: 'Lookbook',
    kicker: '04 — Gallery',
    copy: 'Recent commissions worn in Lagos. Real life, real fit.',
    image: '/images/agbada-white.jpg',
    alt: 'White agbada with silver embroidery',
    variant: ''
  },
  {
    slug: '/pricing',
    title: 'Pricing',
    kicker: '05 — Numbers',
    copy: 'Transparent starting ranges. Your final quote follows the consultation.',
    image: '/images/detail-cuff.jpg',
    alt: 'Close-up of tailored cuff detail',
    variant: ''
  },
  {
    slug: '/visit',
    title: 'Visit / Book',
    kicker: '06 — Contact',
    copy: 'Lagos studio, WhatsApp, and a form that opens a chat with your details pre-filled.',
    image: '/images/atelier-rack.jpg',
    alt: 'Garments hanging in the atelier',
    variant: 'teaser--tall'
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
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: clamp(0.85rem, 1.5vw, 1.25rem);
}

.teaser {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 320px;
  text-decoration: none;
  transition:
    transform 0.75s var(--ease),
    box-shadow 0.75s var(--ease-soft);
}

.teaser:hover {
  transform: translateY(-6px);
  box-shadow: 0 45px 80px -55px rgba(23, 18, 15, 0.75);
}

.teaser--wide {
  grid-column: span 4;
}

.teaser--tall {
  grid-column: span 2;
  min-height: 420px;
}

.teaser__media {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  background: var(--paper-deep);
}

.teaser--tall .teaser__media {
  aspect-ratio: 3 / 4;
}

.teaser__media::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(23, 18, 15, 0.28), transparent 45%);
  opacity: 0.6;
  transition: opacity 0.6s var(--ease-soft);
}

.teaser:hover .teaser__media::after {
  opacity: 0.25;
}

.teaser__media img {
  transition: transform 1.1s var(--ease);
}

.teaser:hover .teaser__media img {
  transform: scale(1.045);
}

.teaser__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 1.35rem 1.5rem 1.5rem;
  justify-content: space-between;
}

.teaser__kicker {
  color: var(--gold);
}

.teaser__body h3 {
  margin-top: 0.5rem;
  font-size: clamp(1.25rem, 1.6vw, 1.5rem);
  line-height: 1.1;
}

.teaser__copy {
  margin-top: 0.5rem;
  max-width: 36ch;
  font-size: 0.82rem;
  line-height: 1.65;
  color: var(--muted);
}

.teaser__arrow {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: 1rem;
  padding-top: 0.85rem;
  border-top: 1px solid var(--line);
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
  transition:
    color 0.4s var(--ease-soft),
    gap 0.4s var(--ease);
}

.teaser__arrow svg {
  width: 0.72rem;
  height: 0.72rem;
  transition: transform 0.5s var(--ease);
}

.teaser:hover .teaser__arrow {
  color: var(--gold);
  gap: 0.65rem;
}

.teaser:hover .teaser__arrow svg {
  transform: translate(2px, -2px);
}

/* ---------- CTA band ---------- */

.cta-band {
  background-image: radial-gradient(900px 500px at 90% 10%, rgba(201, 160, 107, 0.14), transparent 60%);
}

.cta {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: clamp(2.5rem, 5vw, 4.5rem) clamp(1.5rem, 3vw, 3rem);
}

.cta__title {
  max-width: 18ch;
}

.cta__copy {
  max-width: 46ch;
  margin-top: 1.25rem;
  font-size: 0.98rem;
}

.cta__btn {
  margin-top: 2rem;
}

@media (max-width: 1100px) {
  .teaser--wide {
    grid-column: span 6;
  }

  .teaser--tall {
    grid-column: span 6;
    min-height: 360px;
  }
}

@media (max-width: 720px) {
  .teasers__title,
  .teasers__lede {
    grid-column: 1 / -1;
  }

  .teasers__lede {
    max-width: 46ch;
  }

  .teaser--wide,
  .teaser--tall {
    grid-column: span 12;
  }

  .teaser__body h3 {
    font-size: 1.3rem;
  }
}
</style>