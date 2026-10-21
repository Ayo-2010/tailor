<template>
  <div class="page">
    <LookbookHero />
    <LookbookSection />
    <TestimonialsSection />
    <FaqSection />
    <BookingSection />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Lookbook — Washford Wears',
  description: 'Recent commissions photographed in Lagos. Agbada, kaftan, native wear, corporate and wedding ensembles — real life, real fit.',
  ogTitle: 'Lookbook — Washford Wears',
  ogDescription: 'A selection of recent commissions. Photographed in Lagos, made for real life.',
  ogImage: asset('/images/agbada-white.jpg'),
  ogType: 'website'
})
</script>