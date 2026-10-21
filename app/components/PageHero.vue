<template>
  <section
    :id="isPage ? 'top' : 'top'"
    class="hero hero--page"
    :aria-labelledby="isPage ? 'page-hero-title' : 'hero-title'"
  >
    <div class="wrap hero__grid">
      <div class="hero__copy">
        <p class="eyebrow" data-reveal>{{ eyebrow }}</p>

        <h1 :id="isPage ? 'page-hero-title' : 'hero-title'" class="display display--xl hero__title" data-reveal style="--delay: 80ms">
          {{ title }}
          <span v-if="subtitle"><em>{{ subtitle }}</em></span>
        </h1>

        <p class="hero__lede" data-reveal style="--delay: 180ms">
          {{ lead }}
        </p>

        <div class="hero__actions" data-reveal style="--delay: 260ms">
          <NuxtLink class="btn" to="/visit">
            Book a fitting
            <span class="btn__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
          </NuxtLink>
          <NuxtLink class="btn btn--ghost" to="/lookbook">View the lookbook</NuxtLink>
        </div>

        <dl class="hero__meta" data-reveal style="--delay: 340ms">
          <div>
            <dt>Atelier</dt>
            <dd>Lagos, NG</dd>
          </div>
          <div>
            <dt>Fittings</dt>
            <dd>By appointment</dd>
          </div>
          <div>
            <dt>Delivery</dt>
            <dd>Worldwide</dd>
          </div>
        </dl>
      </div>

      <div class="hero__stage">
        <figure class="hero__main" data-reveal style="--delay: 140ms">
          <div class="plate hero__main-plate">
            <div class="plate__inner">
              <img
                :src="image"
                :alt="alt"
                :width="width"
                :height="height"
                fetchpriority="high"
                decoding="async"
              />
            </div>
          </div>
          <figcaption class="hero__caption">{{ caption }}</figcaption>
        </figure>

        <div class="hero__stamp" data-reveal style="--delay: 420ms" aria-hidden="true">
          <svg class="hero__stamp-ring" viewBox="0 0 120 120">
            <defs>
              <path id="stamp-circle" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
            </defs>
            <text>
              <textPath href="#stamp-circle" startOffset="0">
                Your tailor next door · Washford Wears ·
              </textPath>
            </text>
          </svg>
          <span class="hero__stamp-core">W</span>
        </div>

        <span class="hero__side" aria-hidden="true">The signature of identity — est. Lagos</span>
      </div>
    </div>

    <a class="hero__scroll" href="#content" aria-label="Scroll to content">
      <span>Scroll</span>
      <i aria-hidden="true" />
    </a>
  </section>
</template>

<script setup lang="ts">
interface Props {
  title: string
  subtitle?: string
  lead: string
  eyebrow: string
  image: string
  alt: string
  width?: number
  height?: number
  caption?: string
  isPage?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  width: 1200,
  height: 1600,
  caption: 'Hand-crafted in Lagos',
  isPage: true
})
</script>

<style scoped>
.hero--page {
  min-height: 85dvh;
  padding-top: clamp(7rem, 12vh, 9rem);
  padding-bottom: clamp(3.5rem, 7vh, 5rem);
  overflow: clip;
}

.hero__grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  align-items: center;
  gap: clamp(2rem, 4vw, 4rem);
}

.hero__copy {
  grid-column: 1 / span 6;
}

.hero__title {
  margin-top: 1.5rem;
}

.hero__title span {
  display: block;
  padding-left: clamp(0rem, 3vw, 2.6rem);
}

.hero__lede {
  max-width: 45ch;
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

.hero__meta {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-top: clamp(2.4rem, 5vh, 3.4rem);
}

.hero__meta > div {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding-top: 0.9rem;
  border-top: 1px solid var(--line);
}

.hero__meta dt {
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--muted);
}

.hero__meta dd {
  font-family: var(--font-display);
  font-size: 0.98rem;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

/* ---------- image stage ---------- */

.hero__stage {
  position: relative;
  grid-column: 7 / -1;
  min-height: clamp(450px, 50vw, 650px);
}

.hero__main {
  position: absolute;
  top: 0;
  right: 0;
  width: 76%;
  margin: 0;
}

.hero__main-plate {
  transform: rotate(1.6deg);
  transition: transform 0.9s var(--ease);
}

.hero__main:hover .hero__main-plate {
  transform: rotate(0.4deg) translateY(-6px);
}

.hero__main .plate__inner {
  aspect-ratio: 4 / 5;
}

.hero__caption {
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

.hero__side {
  position: absolute;
  top: 42%;
  right: -2.1rem;
  writing-mode: vertical-rl;
  font-size: 0.56rem;
  font-weight: 600;
  letter-spacing: 0.26em;
  text-transform: uppercase;
  color: var(--muted);
}

@keyframes stamp-spin {
  to {
    transform: rotate(360deg);
  }
}

.hero__scroll {
  position: absolute;
  bottom: 1.4rem;
  left: 50%;
  display: flex;
  align-items: center;
  gap: 0.7rem;
  transform: translateX(-50%);
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--muted);
}

.hero__scroll i {
  display: block;
  width: 1px;
  height: 2.4rem;
  background: linear-gradient(to bottom, var(--line-strong), transparent);
  animation: scroll-pulse 2.6s var(--ease-soft) infinite;
}

@keyframes scroll-pulse {
  0%,
  100% {
    transform: scaleY(0.4);
    transform-origin: top;
    opacity: 0.4;
  }
  50% {
    transform: scaleY(1);
    transform-origin: top;
    opacity: 1;
  }
}

@media (max-width: 1180px) {
  .hero__side {
    display: none;
  }
}

@media (max-width: 960px) {
  .hero--page {
    padding-top: 8rem;
    padding-bottom: 4.5rem;
  }

  .hero__grid {
    grid-template-columns: 1fr;
    gap: 3.5rem;
  }

  .hero__copy,
  .hero__stage {
    grid-column: 1 / -1;
  }

  .hero__stage {
    min-height: 0;
    height: clamp(400px, 80vw, 580px);
    width: 100%;
    max-width: 600px;
    margin-inline: auto;
  }

  .hero__main {
    width: 72%;
  }

  .hero__scroll {
    display: none;
  }
}

@media (max-width: 560px) {
  .hero__title span {
    padding-left: 0;
  }

  .hero__meta {
    gap: 0.65rem;
  }

  .hero__meta dd {
    font-size: 0.86rem;
  }

  .hero__meta dt {
    font-size: 0.52rem;
    letter-spacing: 0.16em;
  }

  .hero__stage {
    height: 400px;
  }

  .hero__main {
    width: 77%;
  }

  .hero__stamp {
    width: 5.6rem;
    height: 5.6rem;
  }

  .hero__stamp-ring text {
    font-size: 9.6px;
  }

  .hero__stamp-core {
    font-size: 1.5rem;
  }

  .hero__caption {
    font-size: 0.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__stamp-ring {
    animation: none;
  }
}
</style>