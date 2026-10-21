<template>
  <section id="services" class="section services" aria-labelledby="services-title">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow section-head__eyebrow" data-reveal>02 — What we do</p>
        <h2 id="services-title" class="display section-head__title" data-reveal>
          A wardrobe,<br /><em>considered.</em>
        </h2>
        <div class="section-head__aside" data-reveal style="--delay: 120ms">
          <p class="lede">
            Ten ways to be unmistakably yourself — from the boardroom to the bridegroom's
            line-up.
          </p>
          <a class="link-line services__link" href="#pricing">
            See the price list
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      <div class="services__grid">
        <a
          v-for="item in signature"
          :key="item.name"
          class="service"
          :class="item.class"
          href="#booking"
          :aria-label="`Enquire about ${item.name}`"
          data-reveal
        >
          <div class="plate service__plate">
            <div class="plate__inner">
              <div class="service__media">
                <img
                  :src="item.image"
                  :alt="item.alt"
                  :width="item.width"
                  :height="item.height"
                  loading="lazy"
                  decoding="async"
                />
                <span class="service__no">{{ item.no }}</span>
              </div>
              <div class="service__body">
                <div class="service__head">
                  <h3 class="serif">{{ item.name }}</h3>
                  <span class="service__price">{{ item.price }}</span>
                </div>
                <p class="service__copy">{{ item.copy }}</p>
                <span class="service__more">
                  Enquire
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </a>
      </div>

      <div class="also" data-reveal>
        <div class="also__head">
          <p class="eyebrow">Also in the atelier</p>
          <span>06 — 10</span>
        </div>
        <ul class="also__list">
          <li v-for="item in also" :key="item.name">
            <a href="#booking" :aria-label="`Enquire about ${item.name}`">
              <span class="also__no">{{ item.no }}</span>
              <span class="also__name">{{ item.name }}</span>
              <span class="also__copy">{{ item.copy }}</span>
              <span class="also__price">{{ item.price }}</span>
              <span class="also__arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const signature = [
  {
    no: '01',
    name: 'Native wears',
    copy: 'Agbada, kaftan and native sets, cut to your frame and finished with intent.',
    price: 'From ₦45,000',
    image: '/images/native-grey.jpg',
    alt: 'A man wearing a grey embroidered native outfit',
    width: 1000,
    height: 1250,
    class: 'service--native'
  },
  {
    no: '02',
    name: 'Agbada',
    copy: 'Sculpted volume, hand embroidery and a drape that holds its own.',
    price: 'From ₦70,000',
    image: '/images/native-peach.jpg',
    alt: 'A man wearing a peach agbada with gold embroidery',
    width: 1000,
    height: 1250,
    class: 'service--agbada'
  },
  {
    no: '03',
    name: 'Kaftan',
    copy: 'Quiet luxury for the days you want to look effortless.',
    price: 'From ₦45,000',
    image: '/images/kaftan-yellow.jpg',
    alt: 'A man wearing a tailored yellow kaftan',
    width: 1000,
    height: 1250,
    class: 'service--kaftan'
  },
  {
    no: '04',
    name: 'Corporate',
    copy: 'Shirts, trousers and two-piece suits with a sharper line.',
    price: 'From ₦30,000',
    image: '/images/suit-blue.jpg',
    alt: 'A man in a tailored blue corporate outfit',
    width: 1000,
    height: 1300,
    class: 'service--corporate'
  },
  {
    no: '05',
    name: 'Wedding ensembles',
    copy: 'For grooms, groomsmen and the family who must match the moment.',
    price: 'Bespoke quote',
    image: '/images/suit-cream-duo.jpg',
    alt: 'Two men wearing cream tailored suits',
    width: 1200,
    height: 900,
    class: 'service--wedding'
  }
]

const also = [
  {
    no: '06',
    name: 'Shirt & trousers',
    copy: 'Everyday tailoring, built around your posture.',
    price: 'From ₦30,000'
  },
  {
    no: '07',
    name: 'Joggers & hoodie',
    copy: 'Relaxed pieces, precisely shaped.',
    price: 'On request'
  },
  {
    no: '08',
    name: 'Fila Yoruba',
    copy: 'Hand-beaded or plain, made to finish the look.',
    price: 'From ₦7,500'
  },
  {
    no: '09',
    name: 'Ready to wear',
    copy: 'Limited pieces, available in standard sizes.',
    price: 'On request'
  },
  {
    no: '10',
    name: 'Style consultation',
    copy: 'A wardrobe review, honest advice, no obligation.',
    price: 'Complimentary'
  }
]
</script>

<style scoped>
.services {
  overflow: clip;
}

.services__link {
  margin-top: 1.4rem;
}

.services__grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: clamp(1rem, 2vw, 1.75rem);
}

.service {
  display: block;
}

.service--native {
  grid-column: span 7;
}

.service--agbada {
  grid-column: span 5;
}

.service--kaftan,
.service--corporate,
.service--wedding {
  grid-column: span 4;
}

.service__plate {
  height: 100%;
  transition:
    transform 0.75s var(--ease),
    box-shadow 0.75s var(--ease-soft);
}

.service:hover .service__plate {
  transform: translateY(-5px);
  box-shadow: 0 45px 80px -55px rgba(23, 18, 15, 0.75);
}

.service__plate .plate__inner {
  display: flex;
  flex-direction: column;
  background: var(--paper-soft);
}

.service__media {
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 11;
  background: var(--paper-deep);
}

.service--kaftan .service__media,
.service--corporate .service__media,
.service--wedding .service__media {
  aspect-ratio: 4 / 5;
}

.service__media::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(23, 18, 15, 0.28), transparent 42%);
  opacity: 0.65;
  transition: opacity 0.6s var(--ease-soft);
}

.service:hover .service__media::after {
  opacity: 0.35;
}

.service__media img {
  transition: transform 1.1s var(--ease);
}

.service:hover .service__media img {
  transform: scale(1.045);
}

.service__no {
  position: absolute;
  top: 0.9rem;
  left: 0.9rem;
  z-index: 2;
  display: grid;
  place-items: center;
  min-width: 2.1rem;
  height: 2.1rem;
  padding-inline: 0.4rem;
  border: 1px solid rgba(250, 247, 240, 0.32);
  border-radius: 999px;
  background: rgba(23, 18, 15, 0.32);
  color: var(--paper-soft);
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.service__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 1.2rem 1.35rem 1.35rem;
}

.service__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
}

.service__head h3 {
  font-size: clamp(1.25rem, 1.5vw, 1.5rem);
  line-height: 1.1;
}

.service__price {
  flex: 0 0 auto;
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--gold);
  white-space: nowrap;
}

.service__copy {
  margin-top: 0.5rem;
  max-width: 40ch;
  font-size: 0.82rem;
  line-height: 1.65;
  color: var(--muted);
}

.service__more {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: 1rem;
  padding-top: 0.85rem;
  border-top: 1px solid var(--line);
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
  transition: color 0.4s var(--ease-soft);
}

.service__more svg {
  width: 0.72rem;
  height: 0.72rem;
  transition: transform 0.5s var(--ease);
}

.service:hover .service__more {
  color: var(--gold);
}

.service:hover .service__more svg {
  transform: translate(2px, -2px);
}

/* ---------- also list ---------- */

.also {
  margin-top: clamp(3rem, 6vw, 5rem);
}

.also__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 0.9rem;
}

.also__head > span {
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: var(--muted);
}

.also__list {
  border-top: 1px solid var(--line);
}

.also__list li {
  border-bottom: 1px solid var(--line);
}

.also__list a {
  display: grid;
  grid-template-columns: 2.5rem minmax(0, 1.1fr) minmax(0, 1.6fr) auto 2.25rem;
  align-items: center;
  gap: 1rem;
  padding: 1.05rem 0.85rem;
  border-radius: 0.75rem;
  transition:
    background-color 0.5s var(--ease-soft),
    padding 0.5s var(--ease);
}

.also__list a:hover {
  padding-inline: 1.25rem;
  background: rgba(255, 255, 255, 0.4);
}

.also__no {
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--gold);
}

.also__name {
  font-family: var(--font-display);
  font-size: clamp(1.15rem, 1.6vw, 1.45rem);
  line-height: 1.15;
  letter-spacing: -0.015em;
}

.also__copy {
  font-size: 0.8rem;
  color: var(--muted);
}

.also__price {
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
  white-space: nowrap;
}

.also__arrow {
  display: grid;
  place-items: center;
  width: 2.1rem;
  height: 2.1rem;
  border: 1px solid var(--line);
  border-radius: 50%;
  transition:
    background-color 0.5s var(--ease-soft),
    border-color 0.5s var(--ease-soft),
    color 0.4s var(--ease-soft),
    transform 0.5s var(--ease);
}

.also__arrow svg {
  width: 0.8rem;
  height: 0.8rem;
}

.also__list a:hover .also__arrow {
  transform: translate(2px, -2px);
  border-color: var(--ink);
  background: var(--ink);
  color: var(--paper);
}

@media (max-width: 1000px) {
  .service--native {
    grid-column: span 12;
  }

  .service--agbada,
  .service--kaftan,
  .service--corporate,
  .service--wedding {
    grid-column: span 6;
  }

  .service--native .service__media,
  .service--agbada .service__media {
    aspect-ratio: 16 / 10;
  }

  .service--kaftan .service__media,
  .service--corporate .service__media,
  .service--wedding .service__media {
    aspect-ratio: 4 / 3.4;
  }

  .also__list a {
    grid-template-columns: 2rem minmax(0, 1fr) auto 2rem;
  }

  .also__copy {
    display: none;
  }
}

@media (max-width: 640px) {
  .service--agbada,
  .service--kaftan,
  .service--corporate,
  .service--wedding {
    grid-column: span 12;
  }

  .service--kaftan .service__media,
  .service--corporate .service__media,
  .service--wedding .service__media {
    aspect-ratio: 16 / 11;
  }

  .service__head {
    gap: 0.6rem;
  }

  .service__head h3 {
    font-size: 1.3rem;
  }

  .service__price {
    font-size: 0.52rem;
  }

  .also__list a {
    grid-template-columns: 1.6rem minmax(0, 1fr) auto;
    gap: 0.6rem;
    padding-inline: 0.25rem;
  }

  .also__arrow {
    display: none;
  }

  .also__price {
    font-size: 0.52rem;
  }
}
</style>
