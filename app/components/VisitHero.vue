<template>
  <section id="top" class="hero hero--visit" aria-labelledby="visit-hero-title">
    <div class="wrap hero__grid">
      <div class="hero__copy">
        <p class="eyebrow" data-reveal>Visit / Book</p>
        <h1 id="visit-hero-title" class="display display--xl hero__title" data-reveal style="--delay: 80ms">
          Let's make<br />something <em>that fits.</em>
        </h1>
        <p class="hero__lede" data-reveal style="--delay: 180ms">
          A garment starts with a conversation. Tell us the occasion, the reference, the
          version of you you're dressing for — we'll take it from there.
        </p>

        <div class="hero__contacts" data-reveal style="--delay: 260ms">
          <div class="hero__contact">
            <span class="hero__contact-label">WhatsApp</span>
            <a href="https://wa.me/2349034658485" target="_blank" rel="noopener" class="hero__contact-value">
              +234 903 465 8485
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </div>
          <div class="hero__contact">
            <span class="hero__contact-label">Instagram</span>
            <a href="https://instagram.com/washford_wears" target="_blank" rel="noopener" class="hero__contact-value">
              @washford_wears
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </div>
          <div class="hero__contact">
            <span class="hero__contact-label">Studio</span>
            <address class="hero__contact-value">Lagos, Nigeria — visits by appointment</address>
          </div>
          <div class="hero__contact">
            <span class="hero__contact-label">Hours</span>
            <span class="hero__contact-value">Mon – Sat · 9:00 – 18:00</span>
          </div>
        </div>

        <div class="hero__badge" data-reveal style="--delay: 340ms">
          <span aria-hidden="true" />
          By appointment only
        </div>
      </div>

      <div class="hero__form-wrap plate plate--ink" data-reveal style="--delay: 140ms">
        <div class="hero__form-inner">
          <p class="hero__form-kicker">Fitting request</p>
          <h2 class="serif hero__form-title">Start with a conversation.</h2>
          <p class="hero__form-copy">
            Share a few details and we'll continue on WhatsApp. No payment is required to enquire.
          </p>

          <form class="hero__form" @submit.prevent="submit">
            <div class="hero__field-row">
              <label class="hero__field">
                <span>Your name</span>
                <input v-model.trim="form.name" type="text" name="name" autocomplete="name" placeholder="Full name" required />
              </label>
              <label class="hero__field">
                <span>Phone / WhatsApp</span>
                <input v-model.trim="form.phone" type="tel" name="phone" autocomplete="tel" placeholder="+234 000 000 0000" required />
              </label>
            </div>

            <div class="hero__field-row">
              <label class="hero__field hero__field--select">
                <span>What are we making?</span>
                <select v-model="form.service" name="service" required>
                  <option v-for="service in services" :key="service" :value="service">{{ service }}</option>
                </select>
              </label>
              <label class="hero__field">
                <span>Preferred fitting date</span>
                <input v-model="form.date" type="date" name="date" />
              </label>
            </div>

            <div class="hero__field-row">
              <label class="hero__field hero__field--select">
                <span>Budget</span>
                <select v-model="form.budget" name="budget">
                  <option v-for="budget in budgets" :key="budget" :value="budget">{{ budget }}</option>
                </select>
              </label>
              <label class="hero__field hero__field--select">
                <span>Timeline</span>
                <select v-model="form.timeline" name="timeline">
                  <option v-for="timeline in timelines" :key="timeline" :value="timeline">{{ timeline }}</option>
                </select>
              </label>
            </div>

            <label class="hero__field hero__field--full">
              <span>Tell us about the occasion <em>(optional)</em></span>
              <textarea
                v-model.trim="form.notes"
                name="notes"
                rows="3"
                placeholder="Wedding in December, ivory agbada, hand embroidery…"
              />
            </label>

            <button class="btn btn--light btn--block hero__submit" type="submit">
              Send request on WhatsApp
              <span class="btn__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
            </button>

            <p class="hero__fine">Opens WhatsApp with your details pre-filled. Nothing is stored on this site.</p>
            <p v-if="sent" class="hero__sent" role="status">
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
.hero--visit {
  min-height: 100dvh;
  padding-top: clamp(7rem, 12vh, 9rem);
  padding-bottom: clamp(4rem, 8vh, 6rem);
  overflow: clip;
  background: var(--ink);
  color: var(--paper);
  background-image:
    radial-gradient(900px 600px at 90% 0%, rgba(165, 115, 61, 0.14), transparent 62%),
    radial-gradient(700px 500px at 0% 90%, rgba(201, 160, 107, 0.05), transparent 60%);
}

.hero__grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: clamp(2.5rem, 5vw, 5rem);
  align-items: start;
}

.hero__copy {
  grid-column: 1 / span 5;
}

.hero__title {
  margin-top: 1.5rem;
}

.hero__title span {
  display: block;
  padding-left: clamp(0rem, 3vw, 2.6rem);
}

.hero__lede {
  max-width: 40ch;
  margin-top: 1.7rem;
  font-size: clamp(1rem, 1.15vw, 1.08rem);
  line-height: 1.72;
  color: var(--muted-light);
}

.hero__contacts {
  margin-top: 2.5rem;
  border-top: 1px solid var(--line-light);
}

.hero__contact {
  display: grid;
  grid-template-columns: 5.5rem minmax(0, 1fr);
  gap: 1rem;
  align-items: baseline;
  padding: 0.9rem 0;
  border-bottom: 1px solid var(--line-light);
}

.hero__contact-label {
  font-size: 0.52rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--gold-soft);
}

.hero__contact-value,
.hero__contact-value a {
  font-family: var(--font-display);
  font-size: 1.05rem;
  letter-spacing: -0.01em;
  line-height: 1.4;
  transition: color 0.4s var(--ease-soft);
}

.hero__contact-value a {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.hero__contact-value a:hover {
  color: var(--gold-soft);
}

.hero__contact-value svg {
  width: 0.7rem;
  height: 0.7rem;
}

.hero__badge {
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

.hero__badge span {
  width: 0.35rem;
  height: 0.35rem;
  border-radius: 50%;
  background: var(--gold-soft);
}

/* ---------- form ---------- */

.hero__form-wrap {
  grid-column: 7 / -1;
}

.hero__form-inner {
  padding: clamp(1.5rem, 3vw, 2.6rem);
}

.hero__form-kicker {
  font-size: 0.54rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--gold-soft);
}

.hero__form-title {
  margin-top: 0.7rem;
  font-size: clamp(1.7rem, 2.4vw, 2.2rem);
  line-height: 1.05;
}

.hero__form-copy {
  margin-top: 0.6rem;
  max-width: 42ch;
  font-size: 0.82rem;
  line-height: 1.65;
  color: var(--muted-light);
}

.hero__form {
  margin-top: 1.75rem;
}

.hero__field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.9rem;
  margin-bottom: 0.9rem;
}

.hero__field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  min-width: 0;
}

.hero__field > span {
  font-size: 0.54rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted-light);
}

.hero__field > span em {
  font-style: normal;
  opacity: 0.6;
  letter-spacing: 0.06em;
  text-transform: none;
}

.hero__field input,
.hero__field select,
.hero__field textarea {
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

.hero__field input::placeholder,
.hero__field textarea::placeholder {
  color: rgba(241, 235, 225, 0.32);
}

.hero__field input:focus,
.hero__field select:focus,
.hero__field textarea:focus {
  outline: none;
  border-color: var(--gold-soft);
  background: rgba(250, 247, 240, 0.06);
}

.hero__field input[type='date'] {
  color-scheme: dark;
}

.hero__field select {
  appearance: none;
  padding-right: 2.2rem;
  cursor: pointer;
}

.hero__field--select {
  position: relative;
}

.hero__field--select::after {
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

.hero__field textarea {
  resize: vertical;
  min-height: 5rem;
}

.hero__field--full {
  margin-bottom: 1.25rem;
}

.hero__submit {
  margin-top: 0.35rem;
  text-transform: uppercase;
  letter-spacing: 0.11em;
}

.hero__fine {
  margin-top: 0.8rem;
  font-size: 0.62rem;
  line-height: 1.55;
  color: rgba(241, 235, 225, 0.42);
}

.hero__sent {
  margin-top: 0.75rem;
  padding: 0.7rem 0.85rem;
  border: 1px solid rgba(201, 160, 107, 0.38);
  border-radius: 0.5rem;
  font-size: 0.72rem;
  line-height: 1.5;
  color: var(--gold-soft);
}

.hero__sent a {
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (max-width: 1000px) {
  .hero__grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  .hero__copy,
  .hero__form-wrap {
    grid-column: 1 / -1;
  }

  .hero__copy {
    max-width: 640px;
  }

  .hero__contacts {
    max-width: 520px;
  }
}

@media (max-width: 560px) {
  .hero__title span { padding-left: 0; }
  .hero__field-row { grid-template-columns: 1fr; }
  .hero__form-inner { padding: 1.15rem; }
  .hero__contacts li { grid-template-columns: 4.5rem minmax(0, 1fr); gap: 0.75rem; }
  .hero__contact-value, .hero__contact-value a { font-size: 0.95rem; }
  .hero__submit { font-size: 0.62rem; }
}
</style>