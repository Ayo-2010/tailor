<template>
  <div class="page">
    <PricingHero />
    <PricingSection />
    <TestimonialsSection />
    <FaqSection />
    <BookingSection />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Pricing — Washford Wears',
  description: 'Transparent starting ranges for native outfits, corporate wear, and Fila Yoruba. Bespoke tailoring in Lagos from ₦7,500.',
  ogTitle: 'Pricing — Washford Wears',
  ogDescription: 'Honest numbers. Bespoke results. Transparent starting ranges for every commission.',
  ogImage: asset('/images/detail-cuff.jpg'),
  ogType: 'website'
})
</script>