<template>
  <div class="page">
    <PageHero
      title="The process"
      subtitle="Four fittings. One signature."
      lead="No guesswork, no rushed corners. A clear path from first conversation to the moment you put it on — and can't stop looking in the mirror."
      eyebrow="03 — Process"
      :image="heroImage"
      :alt="heroAlt"
    />
    <ProcessSection />
    <CraftSection />
    <TestimonialsSection />
    <FaqSection />
    <BookingSection />
  </div>
</template>

<script setup lang="ts">
const heroImage = '/images/fabric-rolls.jpg'
const heroAlt = 'Library of colourful fabrics in the atelier'

useSeoMeta({
  title: 'The Process — Washford Wears',
  description: 'Four fittings, one signature. From conversation to measure, build to fit — bespoke tailoring with no guesswork.',
  ogTitle: 'The Process — Washford Wears',
  ogDescription: 'Four fittings. One signature. No guesswork, no rushed corners.',
  ogImage: heroImage,
  ogType: 'website'
})
</script>