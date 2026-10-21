<template>
  <section id="top" class="hero hero--lookbook" aria-labelledby="lookbook-hero-title">
    <div class="wrap hero__grid">
      <div class="hero__visual" data-reveal style="--delay: 140ms">
        <figure class="hero__main-figure plate">
          <div class="plate__inner">
            <img
              :src="asset('/images/agbada-white.jpg')"
              alt="A man wearing a white agbada with silver embroidery"
              width="1000"
              height="1300"
              fetchpriority="high"
              decoding="async"
            />
          </div>
          <figcaption class="hero__figcaption">Ivory & silver agbada</figcaption>
        </figure>

        <figure class="hero__detail-figure plate" data-reveal style="--delay: 280ms">
          <div class="plate__inner">
            <img
              :src="asset('/images/kaftan-yellow.jpg')"
              alt="A man wearing a yellow tailored kaftan"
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
              <path id="stamp-circle-lb" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
            </defs>
            <text>
              <textPath href="#stamp-circle-lb" startOffset="0">
                Your tailor next door · Washford Wears ·
              </textPath>
            </text>
          </svg>
          <span class="hero__stamp-core">W</span>
        </div>
      </div>

      <div class="hero__copy">
        <p class="eyebrow" data-reveal>The lookbook</p>
        <h1 id="lookbook-hero-title" class="display display--xl hero__title" data-reveal style="--delay: 80ms">
          Worn, not<br /><em>just made.</em>
        </h1>
        <p class="hero__lede" data-reveal style="--delay: 180ms">
          Six recent commissions. Photographed in Lagos, on real people, in real light.
          No studio polish — just the fit, the drape, the way it lives.
        </p>

        <div class="hero__actions" data-reveal style="--delay: 260ms">
          <NuxtLink class="btn" to="/lookbook">
            Enter the gallery
            <span class="btn__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
          </NuxtLink>
          <a class="btn btn--ghost" href="https://instagram.com/washford_wears" target="_blank" rel="noopener">
            More on Instagram
          </a>
        </div>

        <div class="hero__tags" data-reveal style="--delay: 340ms">
          <span class="hero__tag" v-for="tag in tags" :key="tag">{{ tag }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const tags = [
  'Native',
  'Agbada',
  'Kaftan',
  'Corporate',
  'Wedding',
  'Atelier',
  'Details'
]
</script>

<style scoped>
.hero--lookbook {
  min-height: 100dvh;
  padding-top: clamp(7rem, 12vh, 9rem);
  padding-bottom: clamp(4rem, 8vh, 6rem);
  overflow: clip;
  background: var(--paper-deep);
  background-image: radial-gradient(900px 600px at 92% 8%, rgba(255, 255, 255, 0.32), transparent 60%);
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

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-top: 2.1rem;
}

.hero__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: clamp(2rem, 4vw, 3rem);
}

.hero__tag {
  padding: 0.35rem 0.75rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  font-size: 0.54rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
  transition:
    border-color 0.4s var(--ease-soft),
    color 0.4s var(--ease-soft),
    background-color 0.4s var(--ease-soft);
}

.hero__tag:hover {
  border-color: var(--gold);
  color: var(--gold);
  background: rgba(165, 115, 61, 0.08);
}

@media (max-width: 1180px) {
  .hero__stamp { display: none; }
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
}

@media (prefers-reduced-motion: reduce) {
  .hero__stamp-ring { animation: none; }
}
</style>