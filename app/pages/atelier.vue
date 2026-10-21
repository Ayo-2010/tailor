<template>
  <div class="page">
    <HeroSection :is-page="true" />
    <AtelierSection />
    <TestimonialsSection />
    <FaqSection />
    <BookingSection />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'The Atelier — Washford Wears',
  description: 'Inside the Washford Wears atelier in Lagos. Where cloth meets craft, and every piece begins with a paper pattern drafted to your measurements.',
  ogTitle: 'The Atelier — Washford Wears',
  ogDescription: 'Inside the Lagos workroom. Old-world craft, new-world precision.',
  ogImage: '/images/atelier-table.jpg',
  ogType: 'website'
})
</script>