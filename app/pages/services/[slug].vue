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
    headline: 'cut to your frame.',
    heroImage: asset('/images/native-grey.jpg'),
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
      { image: asset('/images/native-grey.jpg'), alt: 'Grey embroidered native outfit' },
      { image: asset('/images/native-peach.jpg'), alt: 'Peach agbada with gold embroidery' },
      { image: asset('/images/native-duo.jpg'), alt: 'Two men in coordinated native outfits' }
    ]
  },
  'agbada': {
    key: 'agbada',
    name: 'Agbada',
    headline: 'for the ceremony.',
    heroImage: asset('/images/native-peach.jpg'),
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
      { image: asset('/images/native-peach.jpg'), alt: 'Peach agbada with gold embroidery' },
      { image: asset('/images/agbada-white.jpg'), alt: 'White agbada with silver embroidery' },
      { image: asset('/images/agbada-brown.jpg'), alt: 'Brown textured agbada' }
    ]
  },
  'corporate': {
    key: 'corporate',
    name: 'Corporate',
    headline: 'for the working week.',
    heroImage: asset('/images/suit-blue.jpg'),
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
      { image: asset('/images/suit-blue.jpg'), alt: 'Blue corporate suit' },
      { image: asset('/images/suit-cream-duo.jpg'), alt: 'Two men in cream suits' },
      { image: asset('/images/shirt-cream.jpg'), alt: 'Cream patterned shirt' }
    ]
  },
  'wedding': {
    key: 'wedding',
    name: 'Wedding ensembles',
    headline: 'for the whole party.',
    heroImage: asset('/images/suit-cream-duo.jpg'),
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
      { image: asset('/images/suit-cream-duo.jpg'), alt: 'Two men in cream suits' },
      { image: asset('/images/native-duo.jpg'), alt: 'Coordinated native wedding party' },
      { image: asset('/images/agbada-white.jpg'), alt: 'White agbada for groom' }
    ]
  },
  'kaftan': {
    key: 'kaftan',
    name: 'Kaftan',
    headline: 'quietly done.',
    heroImage: asset('/images/kaftan-yellow.jpg'),
    heroAlt: 'A man wearing a tailored yellow kaftan',
    kicker: 'The quiet one',
    description: 'A clean line, a considered collar and a drape that moves with you — quiet luxury, cut to your frame.',
    details: [
      { title: 'What\'s included', items: ['Private measurement session', 'Fabric consultation', 'One fitting with alterations', 'Hand-finishing and final press', 'Garment bag and delivery'] },
      { title: 'Fabric options', items: ['Premium Nigerian cotton', 'Linen and cotton-linen blends', 'Adire (tie-dye)', 'Aso-oke panels', 'Imported silks on request'] },
      { title: 'Styles available', items: ['Classic kaftan', 'Senator collar', 'Short-sleeve kaftan', 'Embroidered placket', 'Kaftan with matching trousers'] }
    ],
    tiers: [
      { name: 'Standard', price: '₦45,000 – ₦65,000', details: 'Clean silhouette, quality local fabric, one fitting.' },
      { name: 'Premium', price: '₦70,000 – ₦120,000', details: 'Imported cloth, hand embroidery, two fittings.' },
      { name: 'VIP', price: '₦150,000 – ₦200,000', details: 'Full bespoke, hand-beading, priority calendar, three fittings.' }
    ],
    gallery: [
      { image: asset('/images/kaftan-yellow.jpg'), alt: 'Yellow tailored kaftan' },
      { image: asset('/images/native-grey.jpg'), alt: 'Grey embroidered native outfit' },
      { image: asset('/images/detail-cuff.jpg'), alt: 'Close-up of hand-stitched cuff detail' }
    ]
  },
  'shirt-trousers': {
    key: 'shirt-trousers',
    name: 'Shirt & trousers',
    headline: 'for every day.',
    heroImage: asset('/images/shirt-cream.jpg'),
    heroAlt: 'A man wearing a cream patterned tailored shirt',
    kicker: 'The everyday',
    description: 'The pieces you reach for most, cut once and cut right — shirts and trousers that sit clean from morning to evening.',
    details: [
      { title: 'What\'s included', items: ['Private measurement session', 'Fabric consultation', 'One fitting with alterations', 'Hand-finishing and final press', 'Garment bag and delivery'] },
      { title: 'Fabric options', items: ['Cotton poplin and oxford', 'Linen and cotton-linen', 'Wool and wool-blend trousers', 'Stretch cotton', 'Seasonal prints'] },
      { title: 'Styles available', items: ['Dress shirt (spread or cutaway collar)', 'Casual shirt', 'Flat-front or pleated trousers', 'Chinos', 'Two-piece set'] }
    ],
    tiers: [
      { name: 'Standard', price: '₦30,000 – ₦60,000', details: 'Tailored shirt and trousers in quality cotton.' },
      { name: 'Premium', price: '₦70,000 – ₦100,000', details: 'Finer cloth, structured finishing, two fittings.' },
      { name: 'Bespoke', price: 'Quoted on request', details: 'Multiple pieces, occasion sets and full wardrobe builds.' }
    ],
    gallery: [
      { image: asset('/images/shirt-cream.jpg'), alt: 'Cream patterned shirt' },
      { image: asset('/images/suit-blue.jpg'), alt: 'Blue tailored trousers and blazer' },
      { image: asset('/images/detail-cuff.jpg'), alt: 'Hand-finished cuff detail' }
    ]
  },
  'joggers-hoodie': {
    key: 'joggers-hoodie',
    name: 'Joggers & hoodie',
    headline: 'off the clock.',
    heroImage: asset('/images/fitting.jpg'),
    heroAlt: 'A tailor fitting a relaxed garment',
    kicker: 'The off-duty',
    description: 'Relaxed tailoring with structure where it counts — loungewear that holds its shape and still looks considered.',
    details: [
      { title: 'What\'s included', items: ['Private measurement session', 'Fabric and weight consultation', 'One fitting with alterations', 'Reinforced seams and cuffs', 'Garment bag and delivery'] },
      { title: 'Fabric options', items: ['Heavyweight loopback cotton', 'Brushed fleece', 'French terry', 'Cotton-linen for warmer days', 'Ribbing matched to the cloth'] },
      { title: 'Styles available', items: ['Drawcord joggers', 'Zip-through hoodie', 'Crew sweatshirt', 'Matching two-piece set', 'Relaxed shorts'] }
    ],
    tiers: [
      { name: 'Essential', price: 'From ₦35,000', details: 'One piece in heavyweight cotton, clean finish.' },
      { name: 'Premium', price: '₦50,000 – ₦75,000', details: 'Upgraded fleece or terry, two fittings.' },
      { name: 'Matching set', price: 'Quoted on request', details: 'Joggers and hoodie cut together from the same bolt.' }
    ],
    gallery: [
      { image: asset('/images/fitting.jpg'), alt: 'Tailor fitting a relaxed garment' },
      { image: asset('/images/atelier-rack.jpg'), alt: 'Finished garments on a rail' },
      { image: asset('/images/detail-cuff.jpg'), alt: 'Ribbed cuff finishing' }
    ]
  },
  'fila-yoruba': {
    key: 'fila-yoruba',
    name: 'Fila Yoruba',
    headline: 'the final detail.',
    heroImage: asset('/images/native-duo.jpg'),
    heroAlt: 'Two men wearing coordinated fila caps',
    kicker: 'The finish',
    description: 'The cap that completes the look — hand-beaded or plain, shaped to sit right and stay right.',
    details: [
      { title: 'What\'s included', items: ['Head measurement', 'Fabric matched to your outfit', 'Hand-finishing', 'Shape set before delivery'] },
      { title: 'Options', items: ['Plain fila', 'Hand-beaded', 'Embroidered', 'Matching set for the party', 'Fabric supplied by you'] },
      { title: 'Care', items: ['Store on a form to hold the shape', 'Spot clean only', 'We can re-shape a tired fila'] }
    ],
    tiers: [
      { name: 'Single', price: '₦7,500 – ₦10,000', details: 'Plain or lightly embroidered, matched to your cloth.' },
      { name: 'Beaded', price: '₦12,000 – ₦18,000', details: 'Hand-beaded detailing, made to order.' },
      { name: 'Party set', price: 'Quoted on request', details: 'Five or more fila, coordinated for a wedding party.' }
    ],
    gallery: [
      { image: asset('/images/native-duo.jpg'), alt: 'Men wearing coordinated fila caps' },
      { image: asset('/images/agbada-brown.jpg'), alt: 'Brown agbada with a matching fila' },
      { image: asset('/images/detail-cuff.jpg'), alt: 'Hand-finished detail' }
    ]
  },
  'ready-to-wear': {
    key: 'ready-to-wear',
    name: 'Ready to wear',
    headline: 'ready today.',
    heroImage: asset('/images/atelier-rack.jpg'),
    heroAlt: 'Finished garments hanging on a rail in the workroom',
    kicker: 'The immediate',
    description: 'A small rail of finished pieces in standard sizes — the same finishing, ready to take home today.',
    details: [
      { title: 'What\'s included', items: ['Fitting on the day', 'Minor alterations included', 'Garment bag', 'Care guidance'] },
      { title: 'On the rail', items: ['Kaftans', 'Shirts', 'Trousers', 'Fila caps', 'Occasional one-off pieces'] },
      { title: 'Sizing', items: ['S–XXL in most pieces', 'Alterations to your measurements', 'Made to measure if your size is not on the rail'] }
    ],
    tiers: [
      { name: 'Off the rail', price: 'From ₦25,000', details: 'Finished piece in a standard size, fitted on the day.' },
      { name: 'Alterations', price: 'From ₦5,000', details: 'Take in, let out, shorten or adjust a piece you own.' },
      { name: 'Made to measure', price: 'From ₦45,000', details: 'Commission the same piece cut to your measurements.' }
    ],
    gallery: [
      { image: asset('/images/atelier-rack.jpg'), alt: 'Finished garments on a rail' },
      { image: asset('/images/shirt-cream.jpg'), alt: 'Cream patterned shirt' },
      { image: asset('/images/native-grey.jpg'), alt: 'Grey embroidered native outfit' }
    ]
  },
  'style-consultation': {
    key: 'style-consultation',
    name: 'Style consultation',
    headline: 'a conversation.',
    heroImage: asset('/images/fabric-rolls.jpg'),
    heroAlt: 'Rolls of fabric in rich greens, purples and earth tones',
    kicker: 'The conversation',
    description: 'A wardrobe review with the tailor — what works, what to keep and what to commission next. No obligation.',
    details: [
      { title: 'What\'s included', items: ['30-minute session', 'Wardrobe and fit review', 'Fabric and colour direction', 'Written recommendations to take away'] },
      { title: 'How it works', items: ['In the studio or by WhatsApp video', 'Bring two or three pieces you wear often', 'We talk fit, fabric and occasions', 'No obligation to commission'] },
      { title: 'Next steps', items: ['A short list of pieces worth making', 'Fabric swatches to consider', 'A timeline and budget outline'] }
    ],
    tiers: [
      { name: 'Intro call', price: 'Complimentary', details: 'A 15-minute call to talk through what you need.' },
      { name: 'Studio session', price: 'Complimentary', details: '30 minutes in the studio, free when you commission.' },
      { name: 'Wardrobe audit', price: 'Quoted on request', details: 'A deeper review across your full wardrobe.' }
    ],
    gallery: [
      { image: asset('/images/fabric-rolls.jpg'), alt: 'Rolls of fabric in the atelier' },
      { image: asset('/images/atelier-table.jpg'), alt: 'The atelier work table' },
      { image: asset('/images/fitting.jpg'), alt: 'A fitting in progress' }
    ]
  }
} as const

type Service = typeof allServices['native-wears']

const service = computed(() => allServices[serviceKey] ?? allServices['native-wears'])

if (!Object.prototype.hasOwnProperty.call(allServices, serviceKey)) {
  throw createError({ statusCode: 404, statusMessage: 'Service not found', fatal: true })
}

useSeoMeta({
  title: () => `${service.value.name} — Washford Wears`,
  description: () => service.value.description,
  ogTitle: () => `${service.value.name} — Washford Wears`,
  ogDescription: () => service.value.description,
  ogImage: () => service.value.heroImage,
  ogType: 'website'
})
</script>

<style scoped>
.page {
  /* layout handled by components */
}
</style>