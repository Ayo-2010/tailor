<template>
  <section id="faq" class="section faq" aria-labelledby="faq-title">
    <div class="wrap faq__grid">
      <div class="faq__intro">
        <p class="eyebrow" data-reveal>Before you book</p>
        <h2 id="faq-title" class="display faq__title" data-reveal>
          Good questions.<br /><em>Straight answers.</em>
        </h2>
        <p class="lede faq__lede" data-reveal style="--delay: 120ms">
          Everything you need to know before we take the first measurement.
        </p>

        <div class="faq__contact" data-reveal style="--delay: 200ms">
          <p>Still wondering about something?</p>
          <a href="https://wa.me/2349034658485" target="_blank" rel="noopener">
            Ask on WhatsApp
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      <div class="faq__list">
        <details
          v-for="(item, index) in faqs"
          :key="item.q"
          class="faq__item"
          :open="index === 0"
          data-reveal
          :style="{ '--delay': `${index * 50}ms` }"
        >
          <summary>
            <span class="faq__no">{{ String(index + 1).padStart(2, '0') }}</span>
            <span class="faq__q">{{ item.q }}</span>
            <span class="faq__icon" aria-hidden="true">
              <i />
              <i />
            </span>
          </summary>
          <div class="faq__answer">
            <div>
              <p>{{ item.a }}</p>
            </div>
          </div>
        </details>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const faqs = [
  {
    q: 'How long does a bespoke piece take?',
    a: 'Most commissions take 7–14 days from your measurement session, depending on the design and level of handwork. If your date is close, ask about the express calendar before booking.'
  },
  {
    q: 'Do you provide fabric?',
    a: 'Yes. We source quality local cloth and imported fabrics on request, and you are welcome to bring your own. Fabric is quoted separately unless it is included in your package.'
  },
  {
    q: 'I’m not in Lagos. Can we still work together?',
    a: 'Absolutely. We can start with a video consultation and a guided self-measurement session, then confirm the fit at delivery or with a local tailor. We ship nationwide and internationally.'
  },
  {
    q: 'What is the payment structure?',
    a: 'A 60% deposit secures your slot and begins production; the balance is due before handover. Bank transfer and card payments are accepted.'
  },
  {
    q: 'Can you recreate an outfit I already own?',
    a: 'Yes. Bring the garment or clear photos and we will match the cut, details and finish — improving the fit where it matters.'
  },
  {
    q: 'What if the fit isn’t right?',
    a: 'Every commission includes a fitting, and minor alterations within 14 days of collection are complimentary. We would rather adjust than have you wear something less than right.'
  }
]
</script>

<style scoped>
.faq {
  overflow: clip;
}

.faq__grid {
  display: grid;
  grid-template-columns: minmax(0, 4.5fr) minmax(0, 7fr);
  gap: clamp(2rem, 6vw, 6rem);
  align-items: start;
}

.faq__intro {
  position: sticky;
  top: 7.5rem;
}

.faq__title {
  margin-top: 1.4rem;
}

.faq__lede {
  margin-top: 1.4rem;
  max-width: 34ch;
  font-size: 0.98rem;
}

.faq__contact {
  margin-top: 2.5rem;
  padding-top: 1.4rem;
  border-top: 1px solid var(--line);
}

.faq__contact p {
  font-size: 0.8rem;
  color: var(--muted);
}

.faq__contact a {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-top: 0.75rem;
  padding-bottom: 0.3rem;
  border-bottom: 1px solid var(--ink);
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  transition:
    color 0.4s var(--ease-soft),
    gap 0.4s var(--ease);
}

.faq__contact a:hover {
  gap: 0.75rem;
  color: var(--gold);
}

.faq__contact svg {
  width: 0.75rem;
  height: 0.75rem;
}

.faq__list {
  border-top: 1px solid var(--line);
}

.faq__item {
  border-bottom: 1px solid var(--line);
}

.faq__item summary {
  display: grid;
  grid-template-columns: 2.5rem minmax(0, 1fr) 2.1rem;
  align-items: center;
  gap: 0.75rem;
  padding: 1.2rem 0;
  cursor: pointer;
  list-style: none;
  transition: color 0.4s var(--ease-soft);
}

.faq__item summary::-webkit-details-marker {
  display: none;
}

.faq__item summary:hover {
  color: var(--gold);
}

.faq__no {
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--gold);
}

.faq__q {
  font-family: var(--font-display);
  font-size: clamp(1.08rem, 1.5vw, 1.28rem);
  line-height: 1.25;
  letter-spacing: -0.015em;
}

.faq__icon {
  position: relative;
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border: 1px solid var(--line);
  border-radius: 50%;
  transition:
    transform 0.55s var(--ease),
    background-color 0.4s var(--ease-soft),
    border-color 0.4s var(--ease-soft),
    color 0.4s var(--ease-soft);
}

.faq__icon i {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0.7rem;
  height: 1px;
  background: currentColor;
  transform: translate(-50%, -50%);
}

.faq__icon i:last-child {
  transform: translate(-50%, -50%) rotate(90deg);
}

.faq__item[open] .faq__icon {
  transform: rotate(45deg);
  border-color: var(--gold);
  background: var(--gold);
  color: var(--paper-soft);
}

.faq__item[open] .faq__icon i:last-child {
  opacity: 0;
}

.faq__answer {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.55s var(--ease);
}

.faq__item[open] .faq__answer {
  grid-template-rows: 1fr;
}

.faq__answer > div {
  overflow: hidden;
}

.faq__answer p {
  max-width: 62ch;
  padding: 0 3rem 1.4rem 3.25rem;
  font-size: 0.86rem;
  line-height: 1.75;
  color: var(--muted);
}

@media (max-width: 900px) {
  .faq__grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .faq__intro {
    position: static;
  }

  .faq__lede {
    max-width: 46ch;
  }

  .faq__contact {
    max-width: 360px;
  }
}

@media (max-width: 560px) {
  .faq__item summary {
    grid-template-columns: 1.8rem minmax(0, 1fr) 1.9rem;
    gap: 0.5rem;
  }

  .faq__icon {
    width: 1.75rem;
    height: 1.75rem;
  }

  .faq__answer p {
    padding: 0 1.5rem 1.25rem 2.3rem;
  }
}
</style>
