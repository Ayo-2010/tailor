<template>
  <div class="page">
    <ProcessHero />
    <ProcessSection />
    <CraftSection />
    <TestimonialsSection />
    <FaqSection />
    <BookingSection />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'The Process — Washford Wears',
  description: 'Four fittings, one signature. From conversation to measure, build to fit — bespoke tailoring with no guesswork.',
  ogTitle: 'The Process — Washford Wears',
  ogDescription: 'Four fittings. One signature. No guesswork, no rushed corners.',
  ogImage: asset('/images/fabric-rolls.jpg'),
  ogType: 'website'
})
</script>