<template>
  <section id="services" class="section services" aria-labelledby="services-title">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow section-head__eyebrow" data-reveal>What we do</p>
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
        <NuxtLink
          v-for="item in signature"
          :key="item.name"
          class="service"
          :class="item.class"
          :to="item.href"
          :aria-label="`Explore ${item.name}`"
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
        </NuxtLink>
      </div>

      <div class="also" data-reveal>
        <div class="also__head">
          <p class="eyebrow">Also in the atelier</p>
        </div>
        <div class="also__grid">
          <NuxtLink
            v-for="(item, index) in also"
            :key="item.name"
            :to="item.href"
            class="also__item plate"
            data-reveal
            :style="{ '--delay': `${index * 70}ms` }"
            :aria-label="`Explore ${item.name}`"
          >
            <div class="plate__inner">
              <div class="also__media">
                <img :src="item.image" :alt="item.alt" :width="item.width" :height="item.height" loading="lazy" decoding="async" />
              </div>
              <div class="also__body">
                <span class="also__no">{{ item.no }}</span>
                <h3 class="serif">{{ item.name }}</h3>
                <p class="also__copy">{{ item.copy }}</p>
                <span class="also__price">{{ item.price }}</span>
              </div>
            </div>
          </NuxtLink>
        </div>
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
    image: asset('/images/native-grey.jpg'),
    alt: 'A man wearing a grey embroidered native outfit',
    width: 1000,
    height: 1250,
    class: 'service--native',
    href: '/services/native-wears'
  },
  {
    no: '02',
    name: 'Agbada',
    copy: 'Sculpted volume, hand embroidery and a drape that holds its own.',
    price: 'From ₦70,000',
    image: asset('/images/native-peach.jpg'),
    alt: 'A man wearing a peach agbada with gold embroidery',
    width: 1000,
    height: 1250,
    class: 'service--agbada',
    href: '/services/agbada'
  },
  {
    no: '03',
    name: 'Kaftan',
    copy: 'Quiet luxury for the days you want to look effortless.',
    price: 'From ₦45,000',
    image: asset('/images/kaftan-yellow.jpg'),
    alt: 'A man wearing a tailored yellow kaftan',
    width: 1000,
    height: 1250,
    class: 'service--kaftan',
    href: '/services/kaftan'
  },
  {
    no: '04',
    name: 'Corporate',
    copy: 'Shirts, trousers and two-piece suits with a sharper line.',
    price: 'From ₦30,000',
    image: asset('/images/suit-blue.jpg'),
    alt: 'A man in a tailored blue corporate outfit',
    width: 1000,
    height: 1300,
    class: 'service--corporate',
    href: '/services/corporate'
  },
  {
    no: '05',
    name: 'Wedding ensembles',
    copy: 'For grooms, groomsmen and the family who must match the moment.',
    price: 'Bespoke quote',
    image: asset('/images/suit-cream-duo.jpg'),
    alt: 'Two men wearing cream tailored suits',
    width: 1200,
    height: 900,
    class: 'service--wedding',
    href: '/services/wedding'
  }
]

const also = [
  {
    no: '06',
    name: 'Shirt & trousers',
    copy: 'Everyday tailoring, built around your posture.',
    price: 'From ₦30,000',
    image: asset('/images/shirt-cream.jpg'),
    alt: 'Cream patterned shirt',
    width: 1000,
    height: 1250,
    href: '/services/shirt-trousers'
  },
  {
    no: '07',
    name: 'Joggers & hoodie',
    copy: 'Relaxed pieces, precisely shaped.',
    price: 'On request',
    image: asset('/images/fitting.jpg'),
    alt: 'Tailor fitting a garment',
    width: 1200,
    height: 900,
    href: '/services/joggers-hoodie'
  },
  {
    no: '08',
    name: 'Fila Yoruba',
    copy: 'Hand-beaded or plain, made to finish the look.',
    price: 'From ₦7,500',
    image: asset('/images/native-duo.jpg'),
    alt: 'Men wearing fila caps',
    width: 1200,
    height: 900,
    href: '/services/fila-yoruba'
  },
  {
    no: '09',
    name: 'Ready to wear',
    copy: 'Limited pieces, available in standard sizes.',
    price: 'On request',
    image: asset('/images/atelier-rack.jpg'),
    alt: 'Garments on rack',
    width: 1000,
    height: 1300,
    href: '/services/ready-to-wear'
  },
  {
    no: '10',
    name: 'Style consultation',
    copy: 'A wardrobe review, honest advice, no obligation.',
    price: 'Complimentary',
    image: asset('/images/fabric-rolls.jpg'),
    alt: 'Fabric selection',
    width: 1000,
    height: 1250,
    href: '/services/style-consultation'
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
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.35rem 1rem;
}

.service__head h3 {
  min-width: 0;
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

/* ---------- also grid ---------- */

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

.also__grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: clamp(0.85rem, 1.5vw, 1.25rem);
  margin-top: clamp(1.5rem, 3vw, 2rem);
}

.also__item {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 300px;
  text-decoration: none;
  transition: box-shadow 0.6s var(--ease-soft);
}

.also__item:hover {
  box-shadow: 0 45px 80px -55px rgba(23, 18, 15, 0.75);
}

.also__item .plate__inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--paper-soft);
}

.also__media {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  background: var(--paper-deep);
}

.also__media::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(23, 18, 15, 0.3), transparent 45%);
  opacity: 0.6;
  transition: opacity 0.6s var(--ease-soft);
}

.also__item:hover .also__media::after {
  opacity: 0.25;
}

.also__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 1.1s var(--ease);
}

.also__item:hover .also__media img {
  transform: scale(1.045);
}

.also__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 1.15rem 1.25rem 1.25rem;
  justify-content: space-between;
}

.also__no {
  font-size: 0.54rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--gold);
}

.also__body h3 {
  margin-top: 0.45rem;
  font-size: 1.15rem;
  line-height: 1.1;
}

.also__copy {
  margin-top: 0.45rem;
  font-size: 0.76rem;
  line-height: 1.55;
  color: var(--muted);
}

.also__price {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: 0.85rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--line);
  font-size: 0.54rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--gold);
  transition: color 0.4s var(--ease-soft);
}

.also__item:hover .also__price {
  color: var(--ink);
}

@media (max-width: 1200px) {
  .also__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 800px) {
  .also__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .also__grid {
    grid-template-columns: 1fr;
  }
}

/* On phones the hero already presents the services, so hide the
   duplicated "What we do" block and signature grid. */
@media (max-width: 640px) {
  .services .section-head,
  .services__grid {
    display: none;
  }

  .also {
    margin-top: 0;
  }
}
</style>
