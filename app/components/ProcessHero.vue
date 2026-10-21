<template>
  <section id="top" class="hero hero--process" aria-labelledby="process-hero-title">
    <div class="wrap hero__grid">
      <div class="hero__head">
        <p class="eyebrow" data-reveal>The process</p>
        <h1 id="process-hero-title" class="display display--xl hero__title" data-reveal style="--delay: 80ms">
          Four fittings.<br /><em>One signature.</em>
        </h1>
        <p class="hero__lede" data-reveal style="--delay: 160ms">
          No guesswork. No rushed corners. A clear, documented path from first conversation
          to the moment you put it on — and can't stop looking in the mirror.
        </p>
      </div>

      <aside class="hero__visual" aria-hidden="true">
        <div class="hero__visual-inner" data-reveal style="--delay: 240ms">
          <img
            :src="asset('/images/fabric-rolls.jpg')"
            alt="Fabric library — the raw material of every commission"
            width="1000"
            height="1250"
            loading="lazy"
            decoding="async"
          />
          <div class="hero__visual-overlay">
            <span class="hero__visual-badge">Pattern library</span>
            <span class="hero__visual-badge">Kept on file</span>
            <span class="hero__visual-badge">Re-order ready</span>
          </div>
        </div>
        <p class="hero__visual-caption">The fabric library — raw material of every commission</p>
      </aside>

      <ol class="hero__timeline" role="list">
        <li
          v-for="(step, index) in steps"
          :key="step.title"
          class="hero__step"
          data-reveal
          :style="{ '--delay': `${140 + index * 90}ms` }"
        >
          <span class="hero__step-dot" aria-hidden="true" />
          <div class="hero__step-body">
            <h3 class="serif">{{ step.title }}</h3>
            <p>{{ step.copy }}</p>
          </div>
          <span class="hero__step-time">{{ step.time }}</span>
        </li>
      </ol>

      <div class="hero__note" data-reveal style="--delay: 420ms">
        <span class="hero__note-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
          </svg>
        </span>
        <div class="hero__note-body">
          <p class="hero__note-lead">On a deadline?</p>
          <p class="hero__note-copy">
            Express timelines are available on request — <NuxtLink class="link-line" to="/visit">ask us</NuxtLink>.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  {
    title: 'The conversation',
    copy: 'A sit-down in the studio or a call on WhatsApp. We talk occasion, references, budget and the version of you the outfit needs to serve.',
    time: '30–45 min'
  },
  {
    title: 'The measure',
    copy: 'Precise measurements, posture notes and fabric selection. Your pattern is drafted and kept on file for every commission that follows.',
    time: '45 min'
  },
  {
    title: 'The build',
    copy: 'Cutting, stitching and hand-finishing in the atelier, with progress updates at every milestone. You always know where your piece is.',
    time: '7–14 days'
  },
  {
    title: 'The fit',
    copy: 'A final fitting, small refinements, a proper press and handover. Then you walk out different.',
    time: '1–2 days'
  }
]
</script>

<style scoped>
.hero--process {
  position: relative;
  padding-top: clamp(7rem, 12vh, 9rem);
  padding-bottom: clamp(4.5rem, 9vh, 7rem);
  overflow: clip;
  background: var(--paper);
  color: var(--ink);
  background-image:
    radial-gradient(900px 600px at 88% -8%, rgba(201, 160, 107, 0.12), transparent 62%),
    radial-gradient(700px 500px at -12% 34%, rgba(165, 115, 61, 0.05), transparent 58%);
}

/* ---------- layout ---------- */

.hero__grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  align-items: start;
  column-gap: clamp(2rem, 4vw, 4rem);
  row-gap: clamp(2rem, 3.5vw, 3rem);
}

.hero__head {
  grid-column: 1 / span 7;
  max-width: 46ch;
}

.hero__title {
  margin-top: 1.4rem;
}

.hero__lede {
  margin-top: 1.6rem;
  font-size: clamp(1rem, 1.15vw, 1.08rem);
  line-height: 1.75;
  color: var(--muted);
}

/* ---------- timeline ---------- */

.hero__timeline {
  grid-column: 1 / span 7;
  position: relative;
  padding-left: 2rem;
}

.hero__timeline::before {
  content: '';
  position: absolute;
  left: 0.3rem;
  top: 1.9rem;
  bottom: 1.9rem;
  width: 1px;
  background: var(--line-strong);
}

.hero__step {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: start;
  gap: 0.5rem 2rem;
  padding-block: clamp(1.35rem, 2.4vw, 1.75rem);
  transition: transform 0.6s var(--ease);
}

.hero__step + .hero__step {
  border-top: 1px solid var(--line);
}

.hero__step-dot {
  position: absolute;
  left: -2rem;
  top: clamp(1.95rem, 3vw, 2.35rem);
  width: 0.66rem;
  height: 0.66rem;
  margin-left: 0.025rem;
  border: 1.5px solid var(--gold);
  border-radius: 50%;
  background: var(--paper);
  transition:
    background-color 0.45s var(--ease-soft),
    transform 0.45s var(--ease);
}

.hero__step:hover .hero__step-dot {
  background: var(--gold);
  transform: scale(1.18);
}

.hero__step-body h3 {
  font-size: clamp(1.3rem, 1.7vw, 1.5rem);
  line-height: 1.12;
  letter-spacing: -0.01em;
}

.hero__step-body p {
  margin-top: 0.5rem;
  max-width: 54ch;
  font-size: 0.86rem;
  line-height: 1.7;
  color: var(--muted);
}

.hero__step-time {
  padding: 0.35rem 0.7rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--paper-soft);
  font-size: 0.54rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  line-height: 1;
  text-transform: uppercase;
  color: var(--muted);
  white-space: nowrap;
  transition:
    border-color 0.45s var(--ease-soft),
    color 0.45s var(--ease-soft);
}

.hero__step:hover .hero__step-time {
  border-color: var(--gold);
  color: var(--gold);
}

/* ---------- note ---------- */

.hero__note {
  grid-column: 1 / span 7;
  display: flex;
  align-items: center;
  gap: 1.1rem;
  padding: 1.25rem 1.4rem;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--paper-soft);
  box-shadow: 0 34px 70px -60px rgba(23, 18, 15, 0.6);
}

.hero__note-icon {
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  width: 2.7rem;
  height: 2.7rem;
  border: 1px solid var(--gold);
  border-radius: 50%;
  color: var(--gold);
}

.hero__note-icon svg {
  width: 1.05rem;
  height: 1.05rem;
}

.hero__note-lead {
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--gold);
}

.hero__note-copy {
  margin-top: 0.3rem;
  font-size: 0.84rem;
  line-height: 1.6;
  color: var(--muted);
}

.hero__note-copy .link-line {
  color: var(--ink);
  font-size: 0.58rem;
}

/* ---------- visual ---------- */

.hero__visual {
  grid-column: 9 / -1;
  grid-row: 1 / span 3;
  position: sticky;
  top: 7.5rem;
  align-self: start;
}

.hero__visual-inner {
  position: relative;
  aspect-ratio: 4 / 5;
  max-height: 68vh;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--paper-deep);
  box-shadow: 0 50px 100px -60px rgba(23, 18, 15, 0.6);
}

.hero__visual-inner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 1.2s var(--ease);
}

.hero__visual-inner:hover img {
  transform: scale(1.03);
}

.hero__visual-inner::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(23, 18, 15, 0.42), transparent 52%);
  pointer-events: none;
}

.hero__visual-overlay {
  position: absolute;
  bottom: 1.25rem;
  left: 1.25rem;
  right: 1.25rem;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.hero__visual-badge {
  padding: 0.38rem 0.75rem;
  border: 1px solid rgba(241, 235, 225, 0.4);
  border-radius: 999px;
  background: rgba(23, 18, 15, 0.36);
  font-size: 0.5rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  line-height: 1.2;
  text-transform: uppercase;
  color: var(--paper-soft);
  backdrop-filter: blur(8px);
}

.hero__visual-caption {
  margin-top: 0.9rem;
  font-size: 0.56rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  line-height: 1.5;
  text-transform: uppercase;
  color: var(--muted);
}

/* ---------- responsive ---------- */

@media (max-width: 1024px) {
  .hero__grid {
    grid-template-columns: 1fr;
    row-gap: 2.5rem;
  }

  .hero__head,
  .hero__timeline,
  .hero__note {
    grid-column: 1 / -1;
  }

  .hero__visual {
    display: none;
  }
}

@media (max-width: 560px) {
  .hero__head {
    max-width: none;
  }

  .hero__timeline {
    padding-left: 1.6rem;
  }

  .hero__timeline::before {
    left: 0.22rem;
  }

  .hero__step {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.65rem;
  }

  .hero__step-dot {
    left: -1.6rem;
    top: 1.85rem;
  }

  .hero__step-body h3 {
    font-size: 1.22rem;
  }

  .hero__step-body p {
    font-size: 0.82rem;
  }

  .hero__step-time {
    justify-self: start;
  }

  .hero__note {
    align-items: flex-start;
    padding: 1.1rem;
  }
}
</style>
