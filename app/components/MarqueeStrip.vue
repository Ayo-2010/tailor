<template>
  <div class="marquee">
    <p class="sr-only">
      Our specialities: agbada, kaftan, native wears, corporate tailoring, wedding ensembles,
      Fila Yoruba and ready to wear.
    </p>
    <div class="marquee__viewport" aria-hidden="true">
      <div class="marquee__track">
        <div v-for="copy in 2" :key="copy" class="marquee__group">
          <template v-for="item in items" :key="`${copy}-${item}`">
            <span class="marquee__item">{{ item }}</span>
            <span class="marquee__star">✦</span>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const items = [
  'Agbada',
  'Kaftan',
  'Native wears',
  'Corporate',
  'Wedding ensembles',
  'Fila Yoruba',
  'Ready to wear',
  'The signature of identity'
]
</script>

<style scoped>
.marquee {
  position: relative;
  overflow: hidden;
  padding-block: 1rem;
  border-top: 1px solid var(--line-light);
  border-bottom: 1px solid var(--line-light);
  background: var(--ink);
  color: var(--paper);
}

.marquee__viewport {
  overflow: hidden;
}

.marquee__track {
  display: flex;
  width: max-content;
  animation: marquee-scroll 46s linear infinite;
}

.marquee:hover .marquee__track {
  animation-play-state: paused;
}

.marquee__group {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 2rem;
  padding-right: 2rem;
}

.marquee__item {
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.26em;
  line-height: 1;
  text-transform: uppercase;
  white-space: nowrap;
}

.marquee__star {
  font-size: 0.55rem;
  color: var(--gold-soft);
}

@keyframes marquee-scroll {
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee__track {
    animation: none;
  }

  .marquee__viewport {
    overflow-x: auto;
  }
}
</style>
