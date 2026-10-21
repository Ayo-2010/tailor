<template>
  <section id="atelier" class="section atelier" aria-labelledby="atelier-title">
    <div class="wrap">
      <div class="atelier__grid">
        <aside class="atelier__aside">
          <p class="eyebrow" data-reveal>01 — The atelier</p>

          <figure class="atelier__portrait plate" data-reveal style="--delay: 120ms">
            <div class="plate__inner">
              <img
                :src="asset('/images/fabric-rolls.jpg')"
                alt="A library of colourful fabrics stacked in the Washford Wears atelier"
                width="1000"
                height="1250"
                loading="lazy"
                decoding="async"
              />
            </div>
          </figure>
          <p class="atelier__caption" data-reveal style="--delay: 200ms">
            The fabric library — Lagos
          </p>
        </aside>

        <div class="atelier__body">
          <h2 id="atelier-title" class="display atelier__title" data-reveal>
            We don't just<br />
            make clothes.<br />
            <em>We craft confidence.</em>
          </h2>

          <div class="atelier__text">
            <p class="lede" data-reveal style="--delay: 100ms">
              Bespoke is a conversation between what you want to say and how you want to be
              seen. We listen first — then we cut.
            </p>
            <p data-reveal style="--delay: 180ms">
              From timeless native wears to sharp corporate silhouettes, classic agbada to
              bespoke wedding ensembles, every stitch tells a story. Your measurements, your
              posture, your taste: all of it is considered, then turned into something that
              belongs to no one else.
            </p>
          </div>

          <blockquote class="atelier__quote" data-reveal style="--delay: 240ms">
            <span aria-hidden="true">“</span>
            Fashion is more than what you wear. It is how you express who you are without
            saying a word.
          </blockquote>

          <div class="atelier__stats" data-reveal style="--delay: 300ms">
            <div class="stat">
              <span class="stat__value">10</span>
              <span class="stat__label">Signature styles</span>
            </div>
            <div class="stat">
              <span class="stat__value">3</span>
              <span class="stat__label">Tailoring tiers</span>
            </div>
            <div class="stat">
              <span class="stat__value">1:1</span>
              <span class="stat__label">Private fittings</span>
            </div>
          </div>
        </div>
      </div>

      <div class="atelier__tech">
        <figure class="atelier__tech-media plate" data-reveal>
          <div class="plate__inner">
            <img
              :src="asset('/images/atelier-table.jpg')"
              alt="A tailor's worktable with fabric, thread and a paper pattern"
              width="1200"
              height="900"
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>Inside the workroom — cut, stitch, press</figcaption>
        </figure>

        <div class="atelier__tech-card" data-reveal style="--delay: 140ms">
          <p class="eyebrow">The tech tailor</p>
          <h3 class="serif atelier__tech-title">Old-world craft.<br />New-world precision.</h3>
          <p class="atelier__tech-copy">
            Pattern-making meets precision engineering. Every measurement is recorded and
            every pattern kept on file — so the fit you love today can be repeated, refined
            and rebuilt years from now.
          </p>
          <ul class="atelier__tech-list">
            <li>
              <span>01</span>
              <p>Your pattern kept on file, ready for the next commission.</p>
            </li>
            <li>
              <span>02</span>
              <p>Hand-finished details, checked one by one before handover.</p>
            </li>
            <li>
              <span>03</span>
              <p>Progress updates at every milestone — cut, stitch, press.</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.atelier {
  overflow: clip;
}

.atelier__grid {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
  gap: clamp(2rem, 5vw, 6rem);
  align-items: start;
}

.atelier__aside {
  position: sticky;
  top: 7.5rem;
}

.atelier__portrait {
  margin-top: 1.5rem;
}

.atelier__portrait .plate__inner {
  aspect-ratio: 3 / 4;
}

.atelier__caption {
  margin-top: 0.9rem;
  font-size: 0.58rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
}

.atelier__title {
  max-width: 13ch;
}

.atelier__text {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1.25rem, 2.5vw, 2.5rem);
  margin-top: clamp(2rem, 4vw, 3rem);
}

.atelier__text p:not(.lede) {
  font-size: 0.94rem;
  line-height: 1.8;
  color: var(--muted);
}

.atelier__quote {
  position: relative;
  max-width: 30ch;
  margin-top: clamp(2.5rem, 5vw, 4rem);
  padding-left: 1.6rem;
  border-left: 1px solid var(--gold);
  font-family: var(--font-display);
  font-size: clamp(1.45rem, 2.2vw, 1.95rem);
  font-style: italic;
  line-height: 1.28;
  letter-spacing: -0.02em;
}

.atelier__quote span {
  position: absolute;
  top: -1.4rem;
  left: 1rem;
  font-size: 3rem;
  line-height: 1;
  color: var(--gold);
  opacity: 0.55;
}

.atelier__stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

/* ---------- tech band ---------- */

.atelier__tech {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  align-items: center;
  margin-top: clamp(4rem, 8vw, 7.5rem);
}

.atelier__tech-media {
  position: relative;
  margin: 0;
}

.atelier__tech-media .plate__inner {
  aspect-ratio: 16 / 10;
}

.atelier__tech-media figcaption {
  position: absolute;
  left: 1.5rem;
  bottom: 1.2rem;
  padding: 0.4rem 0.75rem;
  border-radius: 999px;
  background: rgba(23, 18, 15, 0.55);
  color: var(--paper);
  font-size: 0.54rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.atelier__tech-card {
  position: relative;
  z-index: 2;
  margin-left: clamp(-5rem, -3vw, -2rem);
  padding: clamp(1.75rem, 3vw, 2.75rem);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--paper-soft);
  box-shadow: 0 40px 80px -60px rgba(23, 18, 15, 0.7);
}

.atelier__tech-title {
  margin-top: 1.2rem;
  font-size: clamp(1.8rem, 2.6vw, 2.45rem);
  line-height: 1.02;
}

.atelier__tech-copy {
  margin-top: 1.1rem;
  font-size: 0.9rem;
  line-height: 1.78;
  color: var(--muted);
}

.atelier__tech-list {
  margin-top: 1.6rem;
}

.atelier__tech-list li {
  display: grid;
  grid-template-columns: 1.8rem 1fr;
  gap: 0.75rem;
  padding: 0.85rem 0;
  border-top: 1px solid var(--line);
}

.atelier__tech-list span {
  padding-top: 0.15rem;
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--gold);
}

.atelier__tech-list p {
  font-size: 0.82rem;
  line-height: 1.6;
}

@media (max-width: 1000px) {
  .atelier__grid {
    grid-template-columns: 1fr;
  }

  .atelier__aside {
    position: static;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
    align-items: end;
    gap: 1.5rem;
  }

  .atelier__portrait {
    grid-column: 2;
    grid-row: 1 / span 2;
    margin-top: 0;
  }

  .atelier__caption {
    grid-column: 1;
    margin-top: 0;
  }

  .atelier__tech {
    grid-template-columns: 1fr;
  }

  .atelier__tech-card {
    margin: -3rem 1rem 0;
  }
}

@media (max-width: 720px) {
  .atelier__aside {
    grid-template-columns: 1fr;
  }

  .atelier__portrait {
    grid-column: 1;
    grid-row: auto;
    max-width: 320px;
  }

  .atelier__text {
    grid-template-columns: 1fr;
  }

  .atelier__title {
    max-width: none;
  }

  .atelier__stats {
    gap: 0.75rem;
  }

  .stat__value {
    font-size: 1.8rem;
  }

  .stat__label {
    font-size: 0.56rem;
    letter-spacing: 0.12em;
  }

  .atelier__quote {
    font-size: 1.5rem;
  }

  .atelier__tech-card {
    margin: -2rem 0.5rem 0;
    padding: 1.5rem;
  }

  .atelier__tech-media .plate__inner {
    aspect-ratio: 4 / 3;
  }

  .atelier__tech-media figcaption {
    left: 0.8rem;
    bottom: 0.7rem;
    font-size: 0.48rem;
  }
}
</style>
