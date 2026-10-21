<template>
  <section id="top" class="service-hero" aria-labelledby="service-hero-title">
    <div class="wrap service-hero__grid">
      <div class="service-hero__visual">
        <figure class="service-hero__main plate" data-reveal>
          <div class="plate__inner">
            <img
              :src="service.heroImage"
              :alt="service.heroAlt"
              width="1200"
              height="900"
              fetchpriority="high"
              decoding="async"
            />
          </div>
          <figcaption class="service-hero__caption">{{ service.name }} — Lagos</figcaption>
        </figure>

        <figure class="service-hero__detail plate" data-reveal style="--delay: 180ms">
          <div class="plate__inner">
            <img
              :src="asset('/images/detail-cuff.jpg')"
              alt="Close-up of hand-stitched detail"
              width="1000"
              height="1250"
              loading="lazy"
              decoding="async"
            />
          </div>
        </figure>

        <div class="service-hero__badge" data-reveal style="--delay: 280ms" aria-hidden="true">
          <span>{{ service.kicker }}</span>
        </div>
      </div>

      <div class="service-hero__copy">
        <p class="eyebrow" data-reveal>{{ service.kicker }}</p>
        <h1 id="service-hero-title" class="display display--xl service-hero__title" data-reveal style="--delay: 80ms">
          {{ service.name }}<br /><em>{{ service.headline }}</em>
        </h1>
        <p class="service-hero__lede" data-reveal style="--delay: 180ms">
          {{ service.description }}
        </p>

        <div class="service-hero__tier-summary" data-reveal style="--delay: 260ms">
          <p class="service-hero__tier-label">Starting tiers</p>
          <div class="service-hero__tiers">
            <div v-for="tier in service.tiers" :key="tier.name" class="service-hero__tier">
              <span class="service-hero__tier-name">{{ tier.name }}</span>
              <span class="service-hero__tier-price">{{ tier.price }}</span>
            </div>
          </div>
        </div>

        <NuxtLink class="btn service-hero__cta" to="/visit" data-reveal style="--delay: 340ms">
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
</template>

<script setup lang="ts">
interface Service {
  key: string
  name: string
  heroImage: string
  heroAlt: string
  kicker: string
  description: string
  tiers: { name: string; price: string; details: string }[]
  details: { title: string; items: string[] }[]
  gallery: { image: string; alt: string }[]
}

const props = defineProps<{
  service: Service
}>()
</script>

<style scoped>
.service-hero {
  position: relative;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  min-height: 100dvh;
  padding-top: clamp(7rem, 12vh, 9rem);
  padding-bottom: clamp(4rem, 8vh, 6rem);
  overflow: clip;
}

.service-hero__grid {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  align-items: center;
  gap: clamp(2rem, 4vw, 4rem);
}

.service-hero__visual {
  grid-column: 1 / span 6;
  position: relative;
  min-height: clamp(500px, 56vw, 720px);
}

.service-hero__main,
.service-hero__detail {
  position: absolute;
  margin: 0;
}

.service-hero__main {
  top: 0;
  right: 0;
  width: 76%;
}

.service-hero__main .plate {
  transform: rotate(1.6deg);
  transition: transform 0.9s var(--ease);
}

.service-hero__main:hover .plate {
  transform: rotate(0.4deg) translateY(-6px);
}

.service-hero__main .plate__inner {
  aspect-ratio: 4 / 3;
}

.service-hero__detail {
  bottom: 0;
  left: 0;
  z-index: 2;
  width: 41%;
}

.service-hero__detail .plate {
  transform: rotate(-3.4deg);
  transition: transform 0.9s var(--ease);
}

.service-hero__detail:hover .plate {
  transform: rotate(-1.2deg) translateY(-5px);
}

.service-hero__detail .plate__inner {
  aspect-ratio: 3 / 4;
}

.service-hero__caption {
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

.service-hero__badge {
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

.service-hero__copy {
  grid-column: 7 / -1;
  max-width: 48ch;
}

.service-hero__title {
  margin-top: 1.5rem;
}

.service-hero__title span {
  display: block;
  padding-left: clamp(0rem, 3vw, 2.6rem);
}

.service-hero__lede {
  margin-top: 1.7rem;
  font-size: clamp(1rem, 1.15vw, 1.08rem);
  line-height: 1.72;
  color: var(--muted);
}

.service-hero__tier-summary {
  margin-top: clamp(2rem, 4vw, 3rem);
  padding: 1.5rem;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--paper-soft);
}

.service-hero__tier-label {
  font-size: 0.54rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 1rem;
}

.service-hero__tiers {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.service-hero__tier {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--line);
}

.service-hero__tier:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}

.service-hero__tier-name {
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.service-hero__tier-price {
  font-size: 0.7rem;
  font-weight: 700;
  white-space: nowrap;
}

.service-hero__cta {
  margin-top: clamp(1.5rem, 3vw, 2rem);
}

@media (max-width: 960px) {
  .service-hero__grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  .service-hero__visual,
  .service-hero__copy {
    grid-column: 1 / -1;
  }
  .service-hero__visual {
    min-height: 0;
    height: clamp(400px, 70vw, 550px);
    width: 100%;
    max-width: 600px;
    margin-inline: auto;
  }
  .service-hero__main { width: 72%; }
  .service-hero__detail { width: 40%; bottom: 0; }
}

@media (max-width: 560px) {
  .service-hero__title span { padding-left: 0; }
}
</style>