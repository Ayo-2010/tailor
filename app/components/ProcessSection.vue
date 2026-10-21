<template>
  <section id="process" class="section section--ink process" aria-labelledby="process-title">
    <div class="wrap">
      <div class="process__head">
        <div>
          <p class="eyebrow" data-reveal>03 — The process</p>
          <h2 id="process-title" class="display process__title" data-reveal style="--delay: 80ms">
            Four fittings.<br /><em>One signature.</em>
          </h2>
        </div>
        <p class="lede" data-reveal style="--delay: 160ms">
          No guesswork, no rushed corners. A clear path from first conversation to the moment
          you put it on — and can't stop looking in the mirror.
        </p>
      </div>

      <ol class="process__list">
        <li v-for="(step, index) in steps" :key="step.no" data-reveal :style="{ '--delay': `${index * 70}ms` }">
          <span class="process__no" aria-hidden="true">{{ step.no }}</span>
          <div class="process__body">
            <h3 class="serif">{{ step.title }}</h3>
            <p>{{ step.copy }}</p>
          </div>
          <span class="process__time">{{ step.time }}</span>
        </li>
      </ol>

      <div class="process__note" data-reveal>
        <span>On a deadline?</span>
        <p>Express timelines are available on request.</p>
        <a class="link-line" href="#booking">
          Ask us
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  {
    no: '01',
    title: 'The conversation',
    copy: 'A sit-down in the studio or a call on WhatsApp. We talk occasion, references, budget and the version of you the outfit needs to serve.',
    time: '30–45 min'
  },
  {
    no: '02',
    title: 'The measure',
    copy: 'Precise measurements, posture notes and fabric selection. Your pattern is drafted and kept on file for every commission that follows.',
    time: '45 min'
  },
  {
    no: '03',
    title: 'The build',
    copy: 'Cutting, stitching and hand-finishing in the atelier, with progress updates at every milestone. You always know where your piece is.',
    time: '7–14 days'
  },
  {
    no: '04',
    title: 'The fit',
    copy: 'A final fitting, small refinements, a proper press and handover. Then you walk out different.',
    time: '1–2 days'
  }
]
</script>

<style scoped>
.process {
  overflow: clip;
}

.process__head {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 2rem;
  align-items: end;
  margin-bottom: clamp(3rem, 6vw, 5rem);
}

.process__head > div {
  grid-column: 1 / span 7;
}

.process__head .lede {
  grid-column: 9 / -1;
  padding-bottom: 0.4rem;
  font-size: 0.96rem;
}

.process__title {
  margin-top: 1.4rem;
}

.process__list {
  border-top: 1px solid var(--line-light);
}

.process__list li {
  display: grid;
  grid-template-columns: clamp(4rem, 7vw, 6.5rem) minmax(0, 1fr) auto;
  align-items: start;
  gap: clamp(1rem, 3vw, 3rem);
  padding: clamp(1.4rem, 2.5vw, 2rem) 0;
  border-bottom: 1px solid var(--line-light);
  transition:
    background-color 0.6s var(--ease-soft),
    padding 0.6s var(--ease);
}

.process__list li:hover {
  padding-inline: 1.2rem;
  background: rgba(250, 247, 240, 0.035);
}

.process__no {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 3vw, 2.6rem);
  font-style: italic;
  line-height: 0.9;
  letter-spacing: -0.04em;
  color: var(--gold-soft);
}

.process__body h3 {
  font-size: clamp(1.35rem, 2vw, 1.7rem);
  line-height: 1.1;
}

.process__body p {
  max-width: 58ch;
  margin-top: 0.5rem;
  font-size: 0.88rem;
  line-height: 1.7;
  color: var(--muted-light);
}

.process__time {
  padding-top: 0.5rem;
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(241, 235, 225, 0.42);
  white-space: nowrap;
}

.process__note {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem 1rem;
  margin-top: 1.75rem;
  font-size: 0.78rem;
  color: var(--muted-light);
}

.process__note > span {
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--gold-soft);
  font-size: 0.6rem;
}

.process__note .link-line {
  margin-left: auto;
  color: var(--paper);
  font-size: 0.62rem;
}

@media (max-width: 900px) {
  .process__head {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .process__head > div,
  .process__head .lede {
    grid-column: 1 / -1;
  }

  .process__head .lede {
    max-width: 46ch;
  }
}

@media (max-width: 700px) {
  .process__list li {
    grid-template-columns: 2.6rem minmax(0, 1fr);
    gap: 0.75rem 1.25rem;
  }

  .process__time {
    grid-column: 2;
    padding-top: 0;
  }

  .process__body p {
    font-size: 0.84rem;
  }

  .process__note .link-line {
    margin-left: 0;
  }
}
</style>
