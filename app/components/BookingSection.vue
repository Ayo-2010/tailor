<template>
  <section id="booking" class="section section--ink booking" aria-labelledby="booking-title">
    <div class="wrap booking__grid">
      <div class="booking__intro">
        <p class="eyebrow" data-reveal>07 — Visit / Book</p>
        <h2 id="booking-title" class="display booking__title" data-reveal>
          Let's make something<br /><em>that fits.</em>
        </h2>
        <p class="lede booking__lede" data-reveal style="--delay: 120ms">
          A garment starts with a conversation. Tell us the occasion, the reference, the
          version of you you're dressing for — we'll take it from there.
        </p>

        <ul class="booking__contacts" data-reveal style="--delay: 200ms">
          <li>
            <span>WhatsApp</span>
            <a href="https://wa.me/2349034658485" target="_blank" rel="noopener">
              +234 903 465 8485
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </li>
          <li>
            <span>Instagram</span>
            <a href="https://instagram.com/washford_wears" target="_blank" rel="noopener">
              @washford_wears
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </li>
          <li>
            <span>Studio</span>
            <p>Lagos, Nigeria — visits by appointment</p>
          </li>
          <li>
            <span>Hours</span>
            <p>Monday – Saturday, 9:00 – 18:00</p>
          </li>
        </ul>

        <div class="booking__badge" data-reveal style="--delay: 280ms">
          <span aria-hidden="true" />
          By appointment only
        </div>
      </div>

      <div class="booking__panel plate plate--ink" data-reveal style="--delay: 120ms">
        <div class="booking__panel-inner">
          <p class="booking__kicker">Fitting request</p>
          <h3 class="serif">Start with a conversation.</h3>
          <p class="booking__panel-copy">
            Share a few details and we'll continue on WhatsApp. No payment is required to
            enquire.
          </p>

          <form class="booking__form" @submit.prevent="submit">
            <div class="field-row">
              <label class="field">
                <span>Your name</span>
                <input v-model.trim="form.name" type="text" name="name" autocomplete="name" placeholder="Full name" required />
              </label>
              <label class="field">
                <span>Phone / WhatsApp</span>
                <input v-model.trim="form.phone" type="tel" name="phone" autocomplete="tel" placeholder="+234 000 000 0000" required />
              </label>
            </div>

            <div class="field-row">
              <label class="field field--select">
                <span>What are we making?</span>
                <select v-model="form.service" name="service" required>
                  <option v-for="service in services" :key="service" :value="service">{{ service }}</option>
                </select>
              </label>
              <label class="field">
                <span>Preferred fitting date</span>
                <input v-model="form.date" type="date" name="date" />
              </label>
            </div>

            <div class="field-row">
              <label class="field field--select">
                <span>Budget</span>
                <select v-model="form.budget" name="budget">
                  <option v-for="budget in budgets" :key="budget" :value="budget">{{ budget }}</option>
                </select>
              </label>
              <label class="field field--select">
                <span>Timeline</span>
                <select v-model="form.timeline" name="timeline">
                  <option v-for="timeline in timelines" :key="timeline" :value="timeline">{{ timeline }}</option>
                </select>
              </label>
            </div>

            <label class="field field--full">
              <span>Tell us about the occasion <em>(optional)</em></span>
              <textarea
                v-model.trim="form.notes"
                name="notes"
                rows="3"
                placeholder="Wedding in December, ivory agbada, hand embroidery…"
              />
            </label>

            <button class="btn btn--light btn--block booking__submit" type="submit">
              Send request on WhatsApp
              <span class="btn__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
            </button>

            <p class="booking__fine">
              Opens WhatsApp with your details pre-filled. Nothing is stored on this site.
            </p>
            <p v-if="sent" class="booking__sent" role="status">
              WhatsApp is opening in a new tab. If it doesn't,
              <a :href="lastLink" target="_blank" rel="noopener">tap here to continue</a>.
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const services = [
  'Native outfit',
  'Agbada',
  'Kaftan',
  'Corporate outfit',
  'Wedding ensemble',
  'Shirt & trousers',
  'Joggers & hoodie',
  'Fila Yoruba',
  'Ready to wear',
  'Style consultation',
  'Something else'
]

const budgets = ['Not sure yet', 'Standard', 'Premium', 'VIP']
const timelines = ['Flexible', 'Within 2 weeks', 'Within a month', 'Specific date']

const form = reactive({
  name: '',
  phone: '',
  service: services[0],
  date: '',
  budget: budgets[0],
  timeline: timelines[0],
  notes: ''
})

const sent = ref(false)
const lastLink = ref('')

const submit = () => {
  const lines = [
    'Hello Washford Wears, I would like to book a fitting.',
    '',
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Service: ${form.service}`,
    form.date ? `Preferred fitting date: ${form.date}` : '',
    `Budget: ${form.budget}`,
    `Timeline: ${form.timeline}`,
    form.notes ? `Occasion / notes: ${form.notes}` : ''
  ].filter(Boolean)

  const link = `https://wa.me/2349034658485?text=${encodeURIComponent(lines.join('\n'))}`
  lastLink.value = link
  sent.value = true
  window.open(link, '_blank', 'noopener')
}
</script>

<style scoped>
.booking {
  overflow: clip;
}

.booking__grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: clamp(2.5rem, 5vw, 5rem);
  align-items: start;
}

.booking__intro {
  grid-column: 1 / span 5;
}

.booking__title {
  margin-top: 1.4rem;
}

.booking__lede {
  margin-top: 1.5rem;
  max-width: 40ch;
  font-size: 0.98rem;
}

.booking__contacts {
  margin-top: 2.5rem;
  border-top: 1px solid var(--line-light);
}

.booking__contacts li {
  display: grid;
  grid-template-columns: 5.5rem minmax(0, 1fr);
  gap: 1rem;
  align-items: baseline;
  padding: 0.9rem 0;
  border-bottom: 1px solid var(--line-light);
}

.booking__contacts span {
  font-size: 0.52rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--gold-soft);
}

.booking__contacts a,
.booking__contacts p {
  font-family: var(--font-display);
  font-size: 1.05rem;
  letter-spacing: -0.01em;
  line-height: 1.4;
}

.booking__contacts a {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  transition: color 0.4s var(--ease-soft);
}

.booking__contacts a:hover {
  color: var(--gold-soft);
}

.booking__contacts svg {
  width: 0.7rem;
  height: 0.7rem;
}

.booking__badge {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin-top: 2rem;
  padding: 0.55rem 0.9rem;
  border: 1px solid var(--line-light);
  border-radius: 999px;
  font-size: 0.54rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted-light);
}

.booking__badge span {
  width: 0.35rem;
  height: 0.35rem;
  border-radius: 50%;
  background: var(--gold-soft);
}

/* ---------- form ---------- */

.booking__panel {
  grid-column: 7 / -1;
}

.booking__panel-inner {
  padding: clamp(1.5rem, 3vw, 2.6rem);
}

.booking__kicker {
  font-size: 0.54rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--gold-soft);
}

.booking__panel h3 {
  margin-top: 0.7rem;
  font-size: clamp(1.7rem, 2.4vw, 2.2rem);
  line-height: 1.05;
}

.booking__panel-copy {
  margin-top: 0.6rem;
  max-width: 42ch;
  font-size: 0.82rem;
  line-height: 1.65;
  color: var(--muted-light);
}

.booking__form {
  margin-top: 1.75rem;
}

.field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.9rem;
  margin-bottom: 0.9rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  min-width: 0;
}

.field > span {
  font-size: 0.54rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted-light);
}

.field > span em {
  font-style: normal;
  opacity: 0.6;
  letter-spacing: 0.06em;
  text-transform: none;
}

.field input,
.field select,
.field textarea {
  width: 100%;
  padding: 0.8rem 0.9rem;
  border: 1px solid rgba(241, 235, 225, 0.18);
  border-radius: 0.65rem;
  background: rgba(250, 247, 240, 0.03);
  color: var(--paper);
  font-size: 0.85rem;
  line-height: 1.5;
  transition:
    border-color 0.4s var(--ease-soft),
    background-color 0.4s var(--ease-soft);
}

.field input::placeholder,
.field textarea::placeholder {
  color: rgba(241, 235, 225, 0.32);
}

.field input:focus,
.field select:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--gold-soft);
  background: rgba(250, 247, 240, 0.06);
}

.field input[type='date'] {
  color-scheme: dark;
}

.field select {
  appearance: none;
  padding-right: 2.2rem;
  cursor: pointer;
}

.field--select {
  position: relative;
}

.field--select::after {
  content: '';
  position: absolute;
  right: 1rem;
  bottom: 1.1rem;
  width: 0.42rem;
  height: 0.42rem;
  border-right: 1px solid var(--muted-light);
  border-bottom: 1px solid var(--muted-light);
  transform: rotate(45deg);
  pointer-events: none;
}

.field textarea {
  resize: vertical;
  min-height: 5rem;
}

.field--full {
  margin-bottom: 1.25rem;
}

.booking__submit {
  margin-top: 0.35rem;
  text-transform: uppercase;
  letter-spacing: 0.11em;
}

.booking__fine {
  margin-top: 0.8rem;
  font-size: 0.62rem;
  line-height: 1.55;
  color: rgba(241, 235, 225, 0.42);
}

.booking__sent {
  margin-top: 0.75rem;
  padding: 0.7rem 0.85rem;
  border: 1px solid rgba(201, 160, 107, 0.38);
  border-radius: 0.5rem;
  font-size: 0.72rem;
  line-height: 1.5;
  color: var(--gold-soft);
}

.booking__sent a {
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (max-width: 1000px) {
  .booking__grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  .booking__intro,
  .booking__panel {
    grid-column: 1 / -1;
  }

  .booking__intro {
    max-width: 640px;
  }

  .booking__contacts {
    max-width: 520px;
  }
}

@media (max-width: 560px) {
  .field-row {
    grid-template-columns: 1fr;
  }

  .booking__panel-inner {
    padding: 1.15rem;
  }

  .booking__contacts li {
    grid-template-columns: 4.5rem minmax(0, 1fr);
    gap: 0.75rem;
  }

  .booking__contacts a,
  .booking__contacts p {
    font-size: 0.95rem;
  }

  .booking__submit {
    font-size: 0.62rem;
  }
}
</style>
