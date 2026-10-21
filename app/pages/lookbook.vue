<template>
  <div class="page">
    <PageHero
      title="The lookbook"
      subtitle="Worn, not just made."
      lead="A selection of recent commissions. Photographed in Lagos, made for real life."
      eyebrow="04 — Lookbook"
      :image="heroImage"
      :alt="heroAlt"
    />
    <LookbookSection />
    <TestimonialsSection />
    <FaqSection />
    <BookingSection />
  </div>
</template>

<script setup lang="ts">
const heroImage = '/images/agbada-white.jpg'
const heroAlt = 'A man wearing a white agbada with silver embroidery'

useSeoMeta({
  title: 'Lookbook — Washford Wears',
  description: 'Recent commissions photographed in Lagos. Agbada, kaftan, native wear, corporate and wedding ensembles — real life, real fit.',
  ogTitle: 'Lookbook — Washford Wears',
  ogDescription: 'A selection of recent commissions. Photographed in Lagos, made for real life.',
  ogImage: heroImage,
  ogType: 'website'
})
</script>