<template>
  <div class="page">
    <PageHero
      title="Visit / Book"
      subtitle="Let's make something that fits."
      lead="A garment starts with a conversation. Tell us the occasion, the reference, the version of you you're dressing for — we'll take it from there."
      eyebrow="06 — Visit"
      :image="heroImage"
      :alt="heroAlt"
    />
    <BookingSection />
    <FaqSection />
  </div>
</template>

<script setup lang="ts">
const heroImage = '/images/atelier-rack.jpg'
const heroAlt = 'Garments hanging in the atelier'

useSeoMeta({
  title: 'Visit / Book — Washford Wears',
  description: 'Book a fitting at the Lagos studio or start on WhatsApp. By appointment only. Monday–Saturday, 9:00–18:00.',
  ogTitle: 'Visit / Book — Washford Wears',
  ogDescription: 'Book a fitting. Lagos studio, WhatsApp, or use our form to start a conversation.',
  ogImage: heroImage,
  ogType: 'website'
})
</script>