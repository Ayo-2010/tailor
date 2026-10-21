<template>
  <div class="page">
    <ServiceHero :service="service" />
    <ServiceDetail :service="service" />
    <ProcessSection />
    <PricingSection />
    <TestimonialsSection />
    <FaqSection />
    <BookingSection />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const serviceKey = route.params.slug as string

const allServices: Record<string, Service> = {
  'native-wears': {
    key: 'native-wears',
    name: 'Native wears',
    heroImage: '/images/native-grey.jpg',
    heroAlt: 'A man wearing a grey embroidered native outfit',
    kicker: 'The signature',
    description: 'Agbada, kaftan and native sets, cut to your frame and finished with intent.',
    details: [
      { title: 'What\'s included', items: ['Private measurement session', 'Fabric consultation (local cloths included)', 'One fitting with alterations', 'Hand-finishing and final press', 'Garment bag and delivery'] },
      { title: 'Fabric options', items: ['Premium Nigerian cotton', 'Aso-oke (hand-woven)', 'Adire (tie-dye)', 'Imported linens and silks on request'] },
      { title: 'Styles available', items: ['Classic agbada with embroidery', 'Modern kaftan', 'Native shirt and trousers', 'Senator style', 'Matching fila cap'] }
    ],
    tiers: [
      { name: 'Standard', price: '₦45,000 – ₦65,000', details: 'Clean silhouette, quality local fabric, one fitting.' },
      { name: 'Premium', price: '₦70,000 – ₦120,000', details: 'Imported fabric options, hand embroidery, two fittings.' },
      { name: 'VIP', price: '₦150,000 – ₦200,000', details: 'Full bespoke, hand-beading, priority calendar, three fittings.' }
    ],
    gallery: [
      { image: '/images/native-grey.jpg', alt: 'Grey embroidered native outfit' },
      { image: '/images/native-peach.jpg', alt: 'Peach agbada with gold embroidery' },
      { image: '/images/native-duo.jpg', alt: 'Two men in coordinated native outfits' }
    ]
  },
  'agbada': {
    key: 'agbada',
    name: 'Agbada',
    heroImage: '/images/native-peach.jpg',
    heroAlt: 'A man wearing a peach agbada with gold embroidery',
    kicker: 'The statement',
    description: 'Sculpted volume, hand embroidery and a drape that holds its own — the agbada is our most ceremonial piece.',
    details: [
      { title: 'What\'s included', items: ['Private measurement session', 'Fabric consultation (premium cloths)', 'Two fittings with alterations', 'Hand-embroidery on chest and sleeves', 'Matching fila cap', 'Garment bag and delivery'] },
      { title: 'Fabric options', items: ['Aso-oke (hand-woven, traditional)', 'Damask (rich, structured)', 'Velvet (ceremonial)', 'Brocade (metallic threads)', 'Imported silks on request'] },
      { title: 'Embroidery styles', items: ['Classic Yoruba motifs', 'Geometric modern', 'Personalized monogram', 'Family crest'] }
    ],
    tiers: [
      { name: 'Standard', price: '₦70,000 – ₦90,000', details: 'Aso-oke or damask, standard embroidery, two fittings.' },
      { name: 'Premium', price: '₦100,000 – ₦150,000', details: 'Premium cloth, custom embroidery density, three fittings.' },
      { name: 'VIP', price: '₦180,000 – ₦250,000', details: 'Luxury fabric (velvet/brocade), full hand-embroidery, priority.' }
    ],
    gallery: [
      { image: '/images/native-peach.jpg', alt: 'Peach agbada with gold embroidery' },
      { image: '/images/agbada-white.jpg', alt: 'White agbada with silver embroidery' },
      { image: '/images/agbada-brown.jpg', alt: 'Brown textured agbada' }
    ]
  },
  'corporate': {
    key: 'corporate',
    name: 'Corporate',
    heroImage: '/images/suit-blue.jpg',
    heroAlt: 'A man in a tailored blue corporate outfit',
    kicker: 'The everyday',
    description: 'Shirts, trousers and two-piece suits for the working week — sharp structure, all-day comfort.',
    details: [
      { title: 'What\'s included', items: ['Private measurement session', 'Fabric consultation (wools, cottons, blends)', 'Two fittings with alterations', 'Hand-finishing and final press', 'Garment bag and delivery'] },
      { title: 'Fabric options', items: ['Super 120s–150s wool', 'Wool-silk-linen blends', 'Cotton stretch', 'Tropical weight wool', 'Flannel (cool season)'] },
      { title: 'Styles available', items: ['Two-piece suit (jacket + trousers)', 'Three-piece suit (add waistcoat)', 'Dress shirt (spread/cutaway collar)', 'Trousers (flat-front or pleated)', 'Blazer (sport coat)'] }
    ],
    tiers: [
      { name: 'Standard', price: '₦30,000 – ₦60,000', details: 'Tailored shirt and trousers, or a simple two-piece.' },
      { name: 'Premium', price: '₦70,000 – ₦100,000', details: 'Finer cloth, structured construction, two fittings.' },
      { name: 'Bespoke', price: 'Quoted on request', details: 'Full suit commissions, three-piece, occasion pieces.' }
    ],
    gallery: [
      { image: '/images/suit-blue.jpg', alt: 'Blue corporate suit' },
      { image: '/images/suit-cream-duo.jpg', alt: 'Two men in cream suits' },
      { image: '/images/shirt-cream.jpg', alt: 'Cream patterned shirt' }
    ]
  },
  'wedding': {
    key: 'wedding',
    name: 'Wedding ensembles',
    heroImage: '/images/suit-cream-duo.jpg',
    heroAlt: 'Two men wearing cream tailored suits',
    kicker: 'The occasion',
    description: 'For grooms, groomsmen and the family who must match the moment — coordinated, memorable, yours.',
    details: [
      { title: 'What\'s included', items: ['Private measurement session (groom + party)', 'Fabric consultation & swatch matching', 'Three fittings per person', 'Coordinated accessories (pocket squares, cufflinks)', 'Hand-finishing and final press', 'Garment bags and grouped delivery'] },
      { title: 'Fabric options', items: ['Groom: velvet, brocade, silk-wool', 'Groomsmen: matching wool or cotton-linen', 'Family: coordinated colour palette', 'Traditional: aso-oke, damask, lace'] },
      { title: 'Coordination', items: ['Groom distinct, party harmonized', 'Colour palette across all pieces', 'Matching fila caps available', 'Timeline management for large parties'] }
    ],
    tiers: [
      { name: 'Groom only', price: 'Quoted on request', details: 'Full bespoke agbada or suit, three fittings, premium fabric.' },
      { name: 'Groom + 4 groomsmen', price: 'Quoted on request', details: 'Groom bespoke + 4 coordinated suits/agbadas, group fitting day.' },
      { name: 'Full wedding party', price: 'Quoted on request', details: 'Groom, groomsmen, parents, ushers — full coordination.' }
    ],
    gallery: [
      { image: '/images/suit-cream-duo.jpg', alt: 'Two men in cream suits' },
      { image: '/images/native-duo.jpg', alt: 'Coordinated native wedding party' },
      { image: '/images/agbada-white.jpg', alt: 'White agbada for groom' }
    ]
  }
} as const

type Service = typeof allServices['native-wears']

const service = computed(() => allServices[serviceKey] ?? allServices['native-wears'])
</script>

<style scoped>
.page {
  /* layout handled by components */
}
</style>