<template>
  <section class="section service-detail" aria-labelledby="service-detail-title">
    <div class="wrap">
      <header class="service-detail__head">
        <h2 id="service-detail-title" class="display service-detail__title">
          The <em>details</em> of {{ service.name }}
        </h2>
        <p class="lede service-detail__lede">
          Every choice matters. Here is what goes into each piece.
        </p>
      </header>

      <div class="service-detail__grid">
        <div class="service-detail__specs">
          <div
            v-for="(spec, index) in service.details"
            :key="spec.title"
            class="service-spec plate"
            data-reveal
            :style="{ '--delay': `${index * 80}ms` }"
          >
            <div class="plate__inner">
              <h3 class="service-spec__title">{{ spec.title }}</h3>
              <ul class="service-spec__list">
                <li v-for="item in spec.items" :key="item">
                  <span class="service-spec__bullet" aria-hidden="true" />
                  {{ item }}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div class="service-detail__gallery">
          <h3 class="service-detail__gallery-title">In the workroom</h3>
          <div class="service-detail__gallery-grid">
            <figure
              v-for="(img, index) in service.gallery"
              :key="img.image"
              class="service-gallery__item plate"
              data-reveal
              :style="{ '--delay': `${index * 80}ms` }"
            >
              <div class="plate__inner">
                <img :src="img.image" :alt="img.alt" width="800" height="600" loading="lazy" decoding="async" />
              </div>
            </figure>
          </div>
        </div>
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
.service-detail {
  overflow: clip;
}

.service-detail__head {
  margin-bottom: clamp(2.5rem, 5vw, 4rem);
  max-width: 52ch;
}

.service-detail__title {
  margin-top: 1.5rem;
}

.service-detail__title span {
  display: block;
  padding-left: clamp(0rem, 3vw, 2.6rem);
}

.service-detail__lede {
  margin-top: 1.5rem;
  font-size: 1rem;
  line-height: 1.72;
  color: var(--muted);
}

.service-detail__grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: clamp(2rem, 4vw, 4rem);
}

.service-detail__specs {
  grid-column: 1 / span 6;
  display: flex;
  flex-direction: column;
  gap: clamp(1rem, 2vw, 1.5rem);
}

.service-spec .plate__inner {
  padding: 1.5rem;
  background: var(--paper-soft);
}

.service-spec__title {
  font-family: var(--font-display);
  font-size: 1.35rem;
  line-height: 1.15;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--line);
}

.service-spec__list {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.service-spec__list li {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  font-size: 0.84rem;
  line-height: 1.6;
}

.service-spec__bullet {
  flex: 0 0 auto;
  width: 0.4rem;
  height: 0.4rem;
  margin-top: 0.5rem;
  border-radius: 50%;
  background: var(--gold);
}

.service-detail__gallery {
  grid-column: 7 / -1;
}

.service-detail__gallery-title {
  font-family: var(--font-display);
  font-size: 1.6rem;
  line-height: 1.1;
  margin-bottom: 1.25rem;
}

.service-detail__gallery-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(0.85rem, 1.5vw, 1.25rem);
}

.service-gallery__item {
  margin: 0;
}

.service-gallery__item .plate__inner {
  aspect-ratio: 4 / 3;
  overflow: hidden;
}

.service-gallery__item img {
  transition: transform 1.1s var(--ease);
}

.service-gallery__item:hover img {
  transform: scale(1.04);
}

@media (max-width: 960px) {
  .service-detail__specs,
  .service-detail__gallery {
    grid-column: 1 / -1;
  }
  .service-detail__gallery-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .service-detail__title span { padding-left: 0; }
}
</style>