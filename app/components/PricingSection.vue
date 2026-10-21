<template>
  <section id="pricing" class="section pricing" aria-labelledby="pricing-title">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow section-head__eyebrow" data-reveal>06 — Price list</p>
        <h2 id="pricing-title" class="display section-head__title" data-reveal>
          Honest numbers.<br /><em>Bespoke results.</em>
        </h2>
        <div class="section-head__aside" data-reveal style="--delay: 120ms">
          <p class="lede">
            Transparent starting ranges. Your final quote follows the consultation and
            reflects fabric, detailing and timeline.
          </p>
          <a class="link-line pricing__aside-link" href="#booking">
            Request a precise quote
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      <div class="pricing__grid">
        <article
          v-for="(group, index) in groups"
          :key="group.name"
          class="price-wrap plate"
          :class="{ 'price-wrap--featured': group.featured }"
          data-reveal
          :style="{ '--delay': `${index * 90}ms` }"
        >
          <div class="price-card">
            <div class="price-card__head">
              <p class="price-card__kicker">{{ group.kicker }}</p>
              <h3 class="serif">{{ group.name }}</h3>
              <p class="price-card__copy">{{ group.copy }}</p>
              <span v-if="group.featured" class="price-card__badge">Most requested</span>
            </div>

            <ul class="price-card__rows">
              <li v-for="tier in group.tiers" :key="tier.name">
                <div class="price-card__tier">
                  <span>{{ tier.name }}</span>
                  <small>{{ tier.detail }}</small>
                </div>
                <span class="price-card__amount">{{ tier.price }}</span>
              </li>
            </ul>

            <a class="price-card__cta link-line" href="#booking">
              Enquire
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </div>
        </article>
      </div>

      <div class="pricing__included" data-reveal>
        <p class="eyebrow">In every commission</p>
        <ul>
          <li v-for="(item, index) in included" :key="item">
            <span>{{ String(index + 1).padStart(2, '0') }}</span>
            <p>{{ item }}</p>
          </li>
        </ul>
      </div>

      <div class="pricing__note" data-reveal>
        <p>
          <strong>Good to know:</strong> Prices are guides in Nigerian Naira and exclude fabric
          unless agreed. Final quote follows your consultation.
        </p>
        <a class="btn" href="#booking">
          Get a precise quote
          <span class="btn__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const groups = [
  {
    kicker: 'The signature',
    name: 'Native outfit',
    copy: 'Agbada, kaftan and native sets, finished with intent.',
    featured: true,
    tiers: [
      {
        name: 'Standard',
        detail: 'Clean silhouette, quality local fabric, one fitting.',
        price: '₦45,000 – ₦65,000'
      },
      {
        name: 'Premium',
        detail: 'Imported fabric options, hand embroidery, two fittings.',
        price: '₦70,000 – ₦120,000'
      },
      {
        name: 'VIP',
        detail: 'Full bespoke, hand-beading, priority calendar, three fittings.',
        price: '₦150,000 – ₦200,000'
      }
    ]
  },
  {
    kicker: 'The everyday',
    name: 'Corporate outfit',
    copy: 'Shirts, trousers and two-piece suits for the working week.',
    featured: false,
    tiers: [
      {
        name: 'Standard',
        detail: 'Tailored shirt and trousers, or a simple two-piece.',
        price: '₦30,000 – ₦60,000'
      },
      {
        name: 'Premium',
        detail: 'Finer cloth, structured construction, two fittings.',
        price: '₦70,000 – ₦100,000'
      },
      {
        name: 'Bespoke',
        detail: 'Full suit commissions and occasion pieces.',
        price: 'Quoted on request'
      }
    ]
  },
  {
    kicker: 'The finishing touch',
    name: 'Fila Yoruba',
    copy: 'Hand-beaded or plain, made to complete the look.',
    featured: false,
    tiers: [
      {
        name: 'Standard',
        detail: 'Plain or lightly beaded, lined interior.',
        price: '₦7,500 – ₦10,000'
      },
      {
        name: 'Beaded',
        detail: 'Custom beading and embroidery to match your outfit.',
        price: 'Quoted on request'
      }
    ]
  }
]

const included = [
  'A private measurement session',
  'Fittings and alterations',
  'Hand-finishing and final press',
  'Garment bag and careful delivery'
]
</script>

<style scoped>
.pricing {
  overflow: clip;
}

.pricing__aside-link {
  margin-top: 1.4rem;
}

.pricing__grid {
  display: grid;
  grid-template-columns: 1.08fr 1fr 0.84fr;
  gap: clamp(0.85rem, 1.6vw, 1.35rem);
  align-items: stretch;
}

.price-wrap {
  padding: 0.4rem;
}

.price-wrap--featured {
  border-color: rgba(23, 18, 15, 0.22);
  background: rgba(23, 18, 15, 0.08);
}

.price-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: clamp(1.35rem, 2.2vw, 2rem);
  border-radius: calc(var(--radius) - 0.4rem);
  background: var(--paper-soft);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6);
}

.price-wrap--featured .price-card {
  background: var(--ink);
  color: var(--paper);
  background-image: radial-gradient(420px 300px at 100% 0%, rgba(165, 115, 61, 0.26), transparent 70%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.07);
}

.price-card__head {
  position: relative;
  padding-bottom: 1.4rem;
}

.price-card__kicker {
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--gold);
}

.price-wrap--featured .price-card__kicker {
  color: var(--gold-soft);
}

.price-card h3 {
  margin-top: 0.55rem;
  font-size: clamp(1.6rem, 2.2vw, 2.05rem);
  line-height: 1.05;
}

.price-card__copy {
  max-width: 32ch;
  margin-top: 0.5rem;
  font-size: 0.8rem;
  line-height: 1.6;
  color: var(--muted);
}

.price-wrap--featured .price-card__copy {
  color: var(--muted-light);
}

.price-card__badge {
  position: absolute;
  top: 0;
  right: 0;
  padding: 0.35rem 0.65rem;
  border: 1px solid rgba(201, 160, 107, 0.42);
  border-radius: 999px;
  font-size: 0.48rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--gold-soft);
  white-space: nowrap;
}

.price-card__rows {
  border-top: 1px solid var(--line);
}

.price-wrap--featured .price-card__rows {
  border-color: var(--line-light);
}

.price-card__rows li {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.85rem 0;
  border-bottom: 1px solid var(--line);
}

.price-wrap--featured .price-card__rows li {
  border-color: var(--line-light);
}

.price-card__tier {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
}

.price-card__tier > span {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.price-card__tier small {
  font-size: 0.74rem;
  line-height: 1.5;
  color: var(--muted);
}

.price-wrap--featured .price-card__tier small {
  color: var(--muted-light);
}

.price-card__amount {
  flex: 0 0 auto;
  padding-top: 0.1rem;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  line-height: 1.4;
  text-align: right;
  white-space: nowrap;
}

.price-wrap--featured .price-card__amount {
  color: var(--gold-soft);
}

.price-card__cta {
  align-self: flex-start;
  margin-top: auto;
  padding-top: 1.3rem;
  border-bottom: 0;
  font-size: 0.6rem;
  color: var(--gold);
}

.price-wrap--featured .price-card__cta {
  color: var(--gold-soft);
}

.price-card__cta::after {
  content: '';
  flex: 1;
}

/* ---------- included ---------- */

.pricing__included {
  margin-top: clamp(2.5rem, 5vw, 4rem);
  padding-top: 1.4rem;
  border-top: 1px solid var(--line);
}

.pricing__included ul {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
  margin-top: 1.4rem;
}

.pricing__included li {
  display: grid;
  grid-template-columns: 1.6rem 1fr;
  gap: 0.6rem;
  align-items: start;
}

.pricing__included li span {
  padding-top: 0.1rem;
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--gold);
}

.pricing__included li p {
  font-size: 0.8rem;
  line-height: 1.55;
}

.pricing__note {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  margin-top: clamp(2.5rem, 4vw, 3.5rem);
  padding-top: 1.5rem;
  border-top: 1px solid var(--line);
}

.pricing__note p {
  max-width: 62ch;
  font-size: 0.78rem;
  line-height: 1.65;
  color: var(--muted);
}

.pricing__note strong {
  color: var(--ink);
  font-weight: 700;
}

@media (max-width: 1050px) {
  .pricing__grid {
    grid-template-columns: 1fr 1fr;
  }

  .price-wrap--featured {
    grid-column: 1 / -1;
  }

  .price-wrap--featured .price-card__rows {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0 1.5rem;
  }

  .price-wrap--featured .price-card__rows li {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .price-wrap--featured .price-card__amount {
    text-align: left;
  }
}

@media (max-width: 780px) {
  .pricing__grid {
    grid-template-columns: 1fr;
  }

  .price-wrap--featured {
    grid-column: auto;
  }

  .price-wrap--featured .price-card__rows {
    display: block;
  }

  .price-wrap--featured .price-card__rows li {
    flex-direction: row;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .price-wrap--featured .price-card__amount {
    text-align: right;
  }

  .pricing__included ul {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }

  .pricing__note .btn {
    width: 100%;
    justify-content: space-between;
  }
}
</style>
