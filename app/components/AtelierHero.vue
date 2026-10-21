<template>
  <section id="top" class="hero hero--atelier" aria-labelledby="atelier-hero-title">
    <div class="wrap hero__grid">
      <div class="hero__copy">
        <p class="eyebrow" data-reveal>The atelier</p>

        <h1 id="atelier-hero-title" class="display display--xl hero__title" data-reveal style="--delay: 80ms">
          Where cloth<br />meets <em>craft.</em>
        </h1>

        <p class="hero__lede" data-reveal style="--delay: 180ms">
          The Lagos workroom is quiet with purpose. Every piece begins here — on a paper
          pattern, at a cutting table, under the press. This is where the signature takes shape.
        </p>

        <div class="hero__actions" data-reveal style="--delay: 260ms">
          <NuxtLink class="btn" to="/visit">
            Visit the studio
            <span class="btn__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
          </NuxtLink>
          <NuxtLink class="btn btn--ghost" to="/services">What we make</NuxtLink>
        </div>

        <div class="hero__signals" data-reveal style="--delay: 340ms">
          <div class="signal">
            <span class="signal__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 2v20M2 12h20" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
              </svg>
            </span>
            <div>
              <span class="signal__value">1:1</span>
              <span class="signal__label">Private fittings</span>
            </div>
          </div>
          <div class="signal">
            <span class="signal__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
              </svg>
            </span>
            <div>
              <span class="signal__value">7–14</span>
              <span class="signal__label">Days to build</span>
            </div>
          </div>
          <div class="signal">
            <span class="signal__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
              </svg>
            </span>
            <div>
              <span class="signal__value">Kept</span>
              <span class="signal__label">Your pattern on file</span>
            </div>
          </div>
        </div>
      </div>

      <div class="hero__stage">
        <figure class="hero__main" data-reveal style="--delay: 140ms">
          <div class="plate hero__main-plate">
            <div class="plate__inner">
              <img
                :src="asset('/images/atelier-table.jpg')"
                alt="A tailor's worktable with fabric, thread, chalk and a paper pattern"
                width="1200"
                height="900"
                fetchpriority="high"
                decoding="async"
              />
            </div>
          </div>
          <figcaption class="hero__caption">The cutting table — Lagos</figcaption>
        </figure>

        <figure class="hero__detail" data-reveal style="--delay: 420ms">
          <div class="plate">
            <div class="plate__inner">
              <img
                :src="asset('/images/detail-cuff.jpg')"
                alt="Close-up of a hand-stitched buttonhole"
                width="1000"
                height="1250"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <figcaption class="hero__caption hero__caption--detail">Hand-finished buttonhole</figcaption>
        </figure>

        <div class="hero__dust" aria-hidden="true" data-reveal style="--delay: 500ms">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero--atelier {
  min-height: 100dvh;
  padding-top: clamp(7.5rem, 13vh, 10rem);
  padding-bottom: clamp(4.5rem, 9vh, 6.5rem);
  overflow: clip;
  background-image:
    radial-gradient(900px 600px at 88% -8%, rgba(201, 160, 107, 0.12), transparent 62%),
    radial-gradient(700px 500px at -12% 34%, rgba(165, 115, 61, 0.05), transparent 58%);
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

.hero__signals {
  display: flex;
  flex-wrap: wrap;
  gap: clamp(1rem, 2vw, 2rem);
  margin-top: clamp(2.5rem, 5vh, 3.5rem);
}

.signal {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  flex: 1;
  min-width: 140px;
}

.signal__icon {
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  width: 2.8rem;
  height: 2.8rem;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--gold);
}

.signal__icon svg {
  width: 1.2rem;
  height: 1.2rem;
}

.signal__value {
  display: block;
  font-family: var(--font-display);
  font-size: 1.3rem;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.signal__label {
  display: block;
  margin-top: 0.15rem;
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
}

/* ---------- image stage ---------- */

.hero__stage {
  position: relative;
  grid-column: 7 / -1;
  min-height: clamp(500px, 56vw, 720px);
}

.hero__main,
.hero__detail {
  position: absolute;
  margin: 0;
}

.hero__main {
  top: 0;
  right: 0;
  width: 76%;
}

.hero__main-plate {
  transform: rotate(1.6deg);
  transition: transform 0.9s var(--ease);
}

.hero__main:hover .hero__main-plate {
  transform: rotate(0.4deg) translateY(-6px);
}

.hero__main .plate__inner {
  aspect-ratio: 4 / 3;
}

.hero__detail {
  bottom: 0;
  left: 0;
  z-index: 2;
  width: 41%;
}

.hero__detail .plate {
  transform: rotate(-3.4deg);
  transition: transform 0.9s var(--ease);
}

.hero__detail:hover .plate {
  transform: rotate(-1.2deg) translateY(-5px);
}

.hero__detail .plate__inner {
  aspect-ratio: 3 / 4;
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

.hero__caption--detail {
  text-align: left;
  padding-right: 0;
  padding-left: 0.4rem;
}

.hero__dust {
  position: absolute;
  top: 12%;
  right: 8%;
  width: 8rem;
  height: 8rem;
  pointer-events: none;
}

.hero__dust span {
  position: absolute;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--gold);
  opacity: 0;
  animation: dust-float 8s ease-in-out infinite;
}

.hero__dust span:nth-child(1) { top: 10%; left: 15%; animation-delay: 0s; }
.hero__dust span:nth-child(2) { top: 60%; left: 80%; animation-delay: 1.6s; }
.hero__dust span:nth-child(3) { top: 30%; left: 45%; animation-delay: 3.2s; }
.hero__dust span:nth-child(4) { top: 80%; left: 20%; animation-delay: 4.8s; }
.hero__dust span:nth-child(5) { top: 45%; left: 70%; animation-delay: 6.4s; }

@keyframes dust-float {
  0%, 100% { opacity: 0; transform: translateY(0) scale(0.5); }
  20% { opacity: 0.6; }
  50% { opacity: 0.3; transform: translateY(-40px) scale(1); }
  80% { opacity: 0; transform: translateY(-80px) scale(0.5); }
}

@media (max-width: 1180px) {
  .hero__dust { display: none; }
}

@media (max-width: 960px) {
  .hero--atelier {
    padding-top: 8.5rem;
    padding-bottom: 5rem;
  }

  .hero__grid {
    grid-template-columns: 1fr;
    gap: 4rem;
  }

  .hero__copy,
  .hero__stage {
    grid-column: 1 / -1;
  }

  .hero__stage {
    min-height: 0;
    height: clamp(430px, 86vw, 620px);
    width: 100%;
    max-width: 620px;
    margin-inline: auto;
  }

  .hero__main {
    width: 72%;
  }

  .hero__detail {
    width: 40%;
    bottom: 0;
  }
}

@media (max-width: 560px) {
  .hero__title span { padding-left: 0; }
  .hero__signals { gap: 1rem; }
  .signal { min-width: 100%; }
  .hero__stage { height: 430px; }
  .hero__main { width: 77%; }
  .hero__detail { width: 43%; }
}

@media (prefers-reduced-motion: reduce) {
  .hero__dust span { animation: none; opacity: 0.2; }
}
</style>