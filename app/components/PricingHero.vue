<template>
  <section id="top" class="hero hero--pricing" aria-labelledby="pricing-hero-title">
    <div class="wrap hero__grid">
      <div class="hero__visual" data-reveal style="--delay: 140ms">
        <figure class="hero__main-figure plate">
          <div class="plate__inner">
            <img
              :src="asset('/images/detail-cuff.jpg')"
              alt="Close-up of hands fastening a tailored cuff"
              width="1000"
              height="1250"
              fetchpriority="high"
              decoding="async"
            />
          </div>
          <figcaption class="hero__figcaption">Hand-finished detail</figcaption>
        </figure>

        <figure class="hero__detail-figure plate" data-reveal style="--delay: 280ms">
          <div class="plate__inner">
            <img
              :src="asset('/images/fabric-rolls.jpg')"
              alt="Rolls of fabric in rich colours"
              width="1000"
              height="1250"
              loading="lazy"
              decoding="async"
            />
          </div>
        </figure>

        <div class="hero__badge" data-reveal style="--delay: 400ms" aria-hidden="true">
          <span>Transparent pricing</span>
        </div>
      </div>

      <div class="hero__copy">
        <p class="eyebrow" data-reveal>Price list</p>
        <h1 id="pricing-hero-title" class="display display--xl hero__title" data-reveal style="--delay: 80ms">
          Honest numbers.<br /><em>Bespoke results.</em>
        </h1>
        <p class="hero__lede" data-reveal style="--delay: 180ms">
          Transparent starting ranges for every category. Your final quote follows the
          consultation and reflects your fabric, detailing and timeline — no surprises.
        </p>

        <div class="hero__highlights">
          <div
            v-for="(item, index) in highlights"
            :key="item.name"
            class="hero__highlight plate"
            data-reveal
            :style="{ '--delay': `${260 + index * 70}ms` }"
          >
            <div class="plate__inner">
              <div class="hero__highlight-head">
                <span class="hero__highlight-kicker">{{ item.kicker }}</span>
                <h3 class="serif">{{ item.name }}</h3>
              </div>
              <div class="hero__highlight-tiers">
                <div
                  v-for="tier in item.tiers"
                  :key="tier.name"
                  class="hero__tier"
                >
                  <span class="hero__tier-name">{{ tier.name }}</span>
                  <span class="hero__tier-price">{{ tier.price }}</span>
                </div>
              </div>
              <NuxtLink :to="item.href" class="hero__highlight-link link-line">
                View details
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </NuxtLink>
            </div>
          </div>
        </div>

        <div class="hero__promise" data-reveal style="--delay: 340ms">
          <span class="hero__promise-mark" aria-hidden="true">✦</span>
          <p>
            <strong>Every commission includes:</strong> private measurement, fittings & alterations,
            hand-finishing, final press, garment bag and careful delivery.
          </p>
          <NuxtLink class="btn" to="/visit">
            Get a precise quote
            <span class="btn__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const highlights = [
  {
    kicker: 'The signature',
    name: 'Native outfit',
    tiers: [
      { name: 'Standard', price: '₦45,000 – ₦65,000' },
      { name: 'Premium', price: '₦70,000 – ₦120,000' },
      { name: 'VIP', price: '₦150,000 – ₦200,000' }
    ],
    href: '/pricing#native'
  },
  {
    kicker: 'The everyday',
    name: 'Corporate outfit',
    tiers: [
      { name: 'Standard', price: '₦30,000 – ₦60,000' },
      { name: 'Premium', price: '₦70,000 – ₦100,000' },
      { name: 'Bespoke', price: 'Quoted on request' }
    ],
    href: '/pricing#corporate'
  },
  {
    kicker: 'The finishing touch',
    name: 'Fila Yoruba',
    tiers: [
      { name: 'Standard', price: '₦7,500 – ₦10,000' },
      { name: 'Beaded', price: 'Quoted on request' }
    ],
    href: '/pricing#fila'
  }
]
</script>

<style scoped>
.hero--pricing {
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
  aspect-ratio: 3 / 4;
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

.hero__badge {
  position: absolute;
  top: 2%;
  left: 1%;
  padding: 0.4rem 0.85rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--paper-soft);
  font-size: 0.5rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--gold);
  box-shadow: 0 12px 28px -18px rgba(23, 18, 15, 0.5);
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
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(0.85rem, 1.5vw, 1.25rem);
  margin-top: clamp(2rem, 4vw, 3rem);
}

.hero__highlight {
  padding: 0.4rem;
}

.hero__highlight .plate__inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: clamp(1.5rem, 2.5vw, 2rem);
  background: var(--paper-soft);
}

.hero__highlight-head {
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--line);
}

.hero__highlight-kicker {
  display: block;
  font-size: 0.54rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--gold);
}

.hero__highlight-head h3 {
  margin-top: 0.55rem;
  font-size: 1.6rem;
  line-height: 1.05;
}

.hero__highlight-tiers {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.65rem;
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid var(--line);
}

.hero__tier {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
}

.hero__tier-name {
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.hero__tier-price {
  font-size: 0.7rem;
  font-weight: 700;
  white-space: nowrap;
}

.hero__highlight-link {
  align-self: flex-start;
  margin-top: 1.5rem;
  font-size: 0.58rem;
  color: var(--ink);
}

.hero__promise {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
  max-width: 58ch;
  margin-top: clamp(2rem, 4vw, 3rem);
  padding: 1.75rem 2rem;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--paper-soft);
}

.hero__promise-mark {
  font-size: 1.2rem;
  color: var(--gold);
}

.hero__promise p {
  font-size: 0.86rem;
  line-height: 1.65;
  color: var(--muted);
}

.hero__promise strong {
  color: var(--ink);
}

.hero__promise .btn {
  margin-top: 0.5rem;
}

@media (max-width: 1180px) {
  .hero__badge { display: none; }
}

@media (max-width: 960px) {
  .hero__grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .hero__visual,
  .hero__copy {
    grid-column: 1 / -1;
  }

  .hero__visual {
    min-height: 0;
    height: clamp(400px, 70vw, 550px);
    width: 100%;
    max-width: 600px;
    margin-inline: auto;
  }

  .hero__main-figure {
    width: 72%;
  }

  .hero__detail-figure {
    width: 40%;
    bottom: 0;
  }
}

@media (max-width: 640px) {
  .hero__title span { padding-left: 0; }
  .hero__highlights { grid-template-columns: 1fr; }
}

@media (max-width: 560px) {
  .hero__title span { padding-left: 0; }
  .hero__highlights { grid-template-columns: 1fr; }
  .hero__highlight .plate__inner { padding: 1.25rem; }
  .hero__promise { padding: 1.25rem; }
}
</style>