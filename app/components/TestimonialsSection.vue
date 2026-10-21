<template>
  <!-- PLACEHOLDER CONTENT: replace these quotes with real, permissioned client reviews before launch. -->
  <section class="section testimonials" aria-labelledby="testimonials-title">
    <div class="wrap">
      <div class="testimonials__head">
        <p class="eyebrow" data-reveal>Word of mouth</p>
        <h2 id="testimonials-title" class="display testimonials__title" data-reveal>
          You'll know it<br /><em>when you wear it.</em>
        </h2>
        <p class="lede testimonials__lede" data-reveal style="--delay: 120ms">
          The fit is the first thing people notice. The confidence is what they remember.
        </p>
      </div>

      <div class="quotes">
        <figure v-for="(quote, index) in quotes" :key="quote.name" class="quote" data-reveal :style="{ '--delay': `${index * 90}ms` }">
          <span class="quote__mark" aria-hidden="true">“</span>
          <blockquote>{{ quote.text }}</blockquote>
          <figcaption>
            <span class="quote__monogram" aria-hidden="true">{{ quote.initials }}</span>
            <span class="quote__who">
              <strong>{{ quote.name }}</strong>
              <small>{{ quote.meta }}</small>
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const quotes = [
  {
    text: 'I came in for one agbada and left with a new standard for how clothes should fit. The finishing is another level.',
    name: 'Tunde A.',
    meta: 'Groom · Lagos',
    initials: 'TA'
  },
  {
    text: 'He asked questions no tailor had ever asked me. The suit fits like it was drawn on me.',
    name: 'Chidi O.',
    meta: 'Corporate client · Victoria Island',
    initials: 'CO'
  },
  {
    text: 'Our whole groomsmen line-up wore Washford. We looked like we were cut from the same cloth — but each of us still looked like ourselves.',
    name: 'Femi K.',
    meta: 'Wedding party · Lekki',
    initials: 'FK'
  }
]
</script>

<style scoped>
.testimonials {
  overflow: clip;
  background-image: radial-gradient(900px 520px at 88% 12%, rgba(201, 160, 107, 0.16), transparent 66%);
}

.testimonials__head {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 1.5rem 2rem;
  align-items: end;
  margin-bottom: clamp(2.5rem, 5vw, 4rem);
}

.testimonials__head .eyebrow {
  grid-column: 1 / -1;
}

.testimonials__title {
  grid-column: 1 / span 7;
}

.testimonials__lede {
  grid-column: 9 / -1;
  padding-bottom: 0.4rem;
  font-size: 0.98rem;
}

.quotes {
  display: grid;
  grid-template-columns: 1.15fr 1fr 0.85fr;
  gap: clamp(1.25rem, 2.5vw, 2.5rem);
  align-items: start;
}

.quote {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100%;
  padding-top: 1.5rem;
  border-top: 1px solid var(--line);
}

.quote__mark {
  font-family: var(--font-display);
  font-size: 3.5rem;
  line-height: 0.7;
  color: var(--gold);
  opacity: 0.55;
}

.quote blockquote {
  margin-top: 0.75rem;
  font-family: var(--font-display);
  font-size: clamp(1.15rem, 1.6vw, 1.45rem);
  line-height: 1.32;
  letter-spacing: -0.015em;
  text-wrap: pretty;
}

.quote figcaption {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: 1.5rem;
  padding-top: 1.1rem;
  border-top: 1px solid var(--line);
}

.quote__monogram {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 2.4rem;
  height: 2.4rem;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-style: italic;
  letter-spacing: 0.02em;
}

.quote__who {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
}

.quote__who strong {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.quote__who small {
  font-size: 0.62rem;
  letter-spacing: 0.04em;
  color: var(--muted);
}

@media (max-width: 920px) {
  .testimonials__head {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .testimonials__title,
  .testimonials__lede {
    grid-column: 1 / -1;
  }

  .quotes {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .quote {
    max-width: 620px;
  }
}
</style>
