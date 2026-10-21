<template>
  <div class="page">
    <PageHero
      title="What we do"
      subtitle="A wardrobe, considered."
      lead="Ten ways to be unmistakably yourself — from the boardroom to the bridegroom's line-up."
      eyebrow="02 — Services"
      :image="heroImage"
      :alt="heroAlt"
    />
    <ServicesSection />
    <ProcessSection />
    <PricingSection />
    <TestimonialsSection />
    <FaqSection />
    <BookingSection />
  </div>
</template>

<script setup lang="ts">
const heroImage = '/images/native-grey.jpg'
const heroAlt = 'A man wearing a grey embroidered native outfit'

useSeoMeta({
  title: 'Services — Washford Wears',
  description: 'Agbada, kaftan, native wears, corporate tailoring, wedding ensembles, Fila Yoruba and ready to wear. Bespoke tailoring in Lagos, Nigeria.',
  ogTitle: 'Services — Washford Wears',
  ogDescription: 'Ten ways to be unmistakably yourself. Agbada, kaftan, native, corporate, wedding and more.',
  ogImage: heroImage,
  ogType: 'website'
})
</script>