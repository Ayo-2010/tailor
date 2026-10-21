<template>
  <section id="craft" class="section craft" aria-labelledby="craft-title">
    <div class="wrap">
      <div class="craft__grid">
        <div class="craft__media">
          <figure class="craft__portrait plate" data-reveal>
            <div class="plate__inner">
              <img
                :src="asset('/images/detail-cuff.jpg')"
                alt="Hands adjusting the cuff of a tailored jacket"
                width="1000"
                height="1250"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption class="craft__caption">The finishing room — Lagos</figcaption>
          </figure>

          <figure class="craft__swatch plate" data-reveal style="--delay: 180ms">
            <div class="plate__inner">
              <img
                :src="asset('/images/atelier-rack.jpg')"
                alt="Garments hanging on a rail in the atelier"
                width="1000"
                height="1300"
                loading="lazy"
                decoding="async"
              />
            </div>
          </figure>

          <span class="craft__seal" data-reveal style="--delay: 300ms">
            <span>Hand-finished</span>
            <span>in Lagos</span>
          </span>
        </div>

        <div class="craft__body">
          <p class="eyebrow" data-reveal>04 — The craft</p>
          <h2 id="craft-title" class="display craft__title" data-reveal style="--delay: 80ms">
            The difference is in the details <em>you don't see.</em>
          </h2>
          <p class="lede craft__lede" data-reveal style="--delay: 150ms">
            A garment can look right on a hanger and wrong on a body. So we build from the
            inside out — structure first, silhouette second, statement last.
          </p>

          <ul class="craft__list">
            <li v-for="(item, index) in standards" :key="item.title" data-reveal :style="{ '--delay': `${index * 70}ms` }">
              <span class="craft__check" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="m5 12.5 4.5 4.5L19 6.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
              <div>
                <h3>{{ item.title }}</h3>
                <p>{{ item.copy }}</p>
              </div>
            </li>
          </ul>

          <div class="craft__signature" data-reveal>
            <p class="serif">“A garment should fit your body — and your ambition.”</p>
            <span>— The Washford standard</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const standards = [
  {
    title: 'Hand-cut, never mass-patterned',
    copy: 'Each piece begins with a paper pattern drafted to your measurements, not a size chart.'
  },
  {
    title: 'Built to hold its shape',
    copy: 'Structure where it matters, so the shoulders sit and the drape stays through the evening.'
  },
  {
    title: 'Finished by hand',
    copy: 'Buttonholes, hems and embroidery checked and finished one by one before handover.'
  },
  {
    title: 'Pressed and ready',
    copy: 'Delivered on a hanger or folded with care, ready to wear the moment it reaches you.'
  }
]
</script>

<style scoped>
.craft {
  overflow: clip;
}

.craft__grid {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
  gap: clamp(2rem, 6vw, 7rem);
  align-items: center;
}

.craft__media {
  position: relative;
  padding-bottom: 3.5rem;
}

.craft__portrait {
  width: 88%;
  margin: 0;
}

.craft__portrait .plate__inner {
  aspect-ratio: 4 / 5;
}

.craft__caption {
  margin-top: 0.9rem;
  font-size: 0.56rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
}

.craft__swatch {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 46%;
  transform: rotate(2.5deg);
  transition: transform 0.9s var(--ease);
}

.craft__swatch:hover {
  transform: rotate(0.5deg) translateY(-4px);
}

.craft__swatch .plate__inner {
  aspect-ratio: 1 / 1;
}

.craft__seal {
  position: absolute;
  top: 1.5rem;
  left: -1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.05rem;
  padding: 0.75rem 1rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--paper-soft);
  font-size: 0.5rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  line-height: 1.4;
  text-align: center;
  text-transform: uppercase;
  color: var(--gold);
  box-shadow: 0 18px 38px -28px rgba(23, 18, 15, 0.5);
}

.craft__title {
  max-width: 14ch;
  margin-top: 1.4rem;
}

.craft__lede {
  margin-top: 1.5rem;
  max-width: 48ch;
}

.craft__list {
  margin-top: clamp(2rem, 4vw, 3rem);
  border-top: 1px solid var(--line);
}

.craft__list li {
  display: grid;
  grid-template-columns: 1.4rem minmax(0, 1fr);
  gap: 0.9rem;
  padding: 1rem 0;
  border-bottom: 1px solid var(--line);
}

.craft__check {
  display: grid;
  place-items: center;
  width: 1.35rem;
  height: 1.35rem;
  margin-top: 0.15rem;
  border: 1px solid var(--gold);
  border-radius: 50%;
  color: var(--gold);
}

.craft__check svg {
  width: 0.72rem;
  height: 0.72rem;
}

.craft__list h3 {
  font-family: var(--font-sans);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 1.4;
}

.craft__list p {
  margin-top: 0.25rem;
  font-size: 0.82rem;
  line-height: 1.65;
  color: var(--muted);
}

.craft__signature {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--line);
}

.craft__signature p {
  max-width: 28ch;
  font-size: 1.25rem;
  font-style: italic;
  line-height: 1.3;
}

.craft__signature span {
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--gold);
}

@media (max-width: 960px) {
  .craft__grid {
    grid-template-columns: 1fr;
    gap: 4rem;
  }

  .craft__media {
    width: 100%;
    max-width: 560px;
  }

  .craft__title {
    max-width: none;
  }
}

@media (max-width: 560px) {
  .craft__seal {
    left: auto;
    right: 0;
    top: 1rem;
  }

  .craft__portrait {
    width: 92%;
  }

  .craft__swatch {
    width: 42%;
  }

  .craft__signature p {
    font-size: 1.15rem;
  }
}
</style>
