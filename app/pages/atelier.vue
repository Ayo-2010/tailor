<template>
  <div class="page">
    <AtelierHero />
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
  ogImage: asset('/images/atelier-table.jpg'),
  ogType: 'website'
})
</script>