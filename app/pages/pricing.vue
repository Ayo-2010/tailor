<template>
  <div class="page">
    <PageHero
      title="Pricing"
      subtitle="Honest numbers. Bespoke results."
      lead="Transparent starting ranges. Your final quote follows the consultation and reflects fabric, detailing and timeline."
      eyebrow="05 — Price list"
      :image="heroImage"
      :alt="heroAlt"
    />
    <PricingSection />
    <TestimonialsSection />
    <FaqSection />
    <BookingSection />
  </div>
</template>

<script setup lang="ts">
const heroImage = '/images/detail-cuff.jpg'
const heroAlt = 'Close-up of hands fastening a tailored cuff'

useSeoMeta({
  title: 'Pricing — Washford Wears',
  description: 'Transparent starting ranges for native outfits, corporate wear, and Fila Yoruba. Bespoke tailoring in Lagos from ₦7,500.',
  ogTitle: 'Pricing — Washford Wears',
  ogDescription: 'Honest numbers. Bespoke results. Transparent starting ranges for every commission.',
  ogImage: heroImage,
  ogType: 'website'
})
</script>