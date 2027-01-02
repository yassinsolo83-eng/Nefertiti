import type { SeoFields } from '@/lib/seo'
// ── Central data for the Nefertiti site ──

export const images = {
  logo: '/nefertiti-logo.png',
  logoDark: '/nefertiti-logo-dark.png',
  heroMain: '/hero-shirodhara.webp',
  hero: '/hero-yoga.webp',
  vision: '/vision-poster.webp',
  hammam: '/hammam.webp',
  founder: '/founder.webp',
  bellyDance: '/exp-belly-dance.webp',
  pyramids: '/exp-pyramids.webp',
  soundHealing: '/exp-sound-healing.webp',
  felucca: '/exp-felucca.webp',
  floatingYoga: '/exp-floating-yoga.webp',
  luxuryResort: '/exp-resort.webp',
  meditation: '/exp-meditation.webp',
  spa: '/exp-spa.webp',
  beauty: '/exp-beauty.webp',
  oils: '/exp-oils.webp',
  drums: '/exp-drums.webp',
  potteryShop: '/exp-pottery-shop.webp',
  pottery: '/exp-pottery.webp',
}

export const copy = {
  en: {
    nav: ['About', 'Why Egypt', 'Destinations', 'Experiences', 'Services', 'How It Works', 'Contact'],
    eyebrow: 'Luxury retreat producer · Egypt & beyond',
    hero: 'HOST YOUR DREAM RETREAT IN EGYPT',
    heroText: 'Bespoke retreat production for wellness coaches, facilitators and transformational leaders who want to create something their community will never forget.',
    heroSupport: 'From the Pyramids to the Red Sea, we design, plan and produce your retreat around your vision, your practice and your people.',
    explore: 'CREATE YOUR RETREAT',
    inquire: 'BOOK A DISCOVERY CALL',
    visionTitle: 'YOU HAVE THE VISION.\nWE HAVE EGYPT.',
    visionText: 'You already know how you want your guests to feel. You know your practice. You know your community. You know the transformation you want to create. What you need is a trusted team on the ground who understands retreats, events, hospitality and Egypt. That is where we come in.',
    visionSeo: 'Nefertiti is a retreat producer in Egypt. We organize yoga retreats, corporate wellness retreats and mindfulness retreats, from Cairo and the Pyramids to the Red Sea and the desert, with trusted venues, partners and logistics on the ground.',
    philosophy: 'DISCOVER OUR STORY',
    visionGuide: 'HOW TO PLAN A RETREAT IN EGYPT',
    visionCorporate: 'CORPORATE RETREATS IN EGYPT',
    statsHeadline: 'Retreats are deeply personal.\nThat\'s why we treat every one\nas if it were our own.',
    destinations: 'YOUR RETREAT. YOUR EGYPT.',
    destinationLabel: 'WHERE WE CREATE',
    destinationText: 'Choose one destination or let us create a multi-destination journey around your retreat concept.',
    destMoreLabel: 'EXPLORE MORE OF EGYPT',
    destCombosTitle: "Or don't choose just one.",
    destCombosSubtitle: 'Let Egypt become the journey.',
    destCombosText: "One of Egypt's greatest strengths as a retreat destination is the ability to combine completely different environments within one programme.",
    destCTA1: 'CREATE MY EGYPT RETREAT',
    destCTA2: 'HELP ME CHOOSE MY DESTINATIONS',
    experiences: 'MORE THAN ACTIVITIES. MOMENTS WITH MEANING.',
    experienceText: 'We select experiences according to your retreat\'s theme and objectives.',
    bespoke: 'You take care of your people.\nWe take care of the retreat.',
    bespokeLabel: 'HOW WE WORK',
    bespokeText: 'Choose the level of support that fits your experience.',
    process: 'FROM \'WHAT IF?\' TO \'WELCOME TO EGYPT.\'',
    founder: 'THE FOUNDER',
    founderText: 'I\'ve always believed retreats are deeply personal. After experiencing retreats myself, I began to understand the difference between taking a holiday and intentionally stepping away from everyday life. Egypt has always been part of my story. And after years of working around events, experiences and international communities, one question kept coming back to me: why aren\'t more wellness leaders bringing their communities here? That\'s why I created Nefertiti.',
    founderName: 'Azza',
    founderRole: 'Founder & Retreat Producer',
    cta: 'YOUR COMMUNITY IS READY.\nWHERE WILL YOU TAKE THEM NEXT?',
    ctaText: 'Tell us what you teach, who you serve and what you dream of creating. We\'ll show you what that could look like in Egypt.',
    contact: 'LET\'S CREATE YOUR RETREAT',
    formTitle: 'START YOUR RETREAT ENQUIRY',
    formSubmit: 'LET\'S CREATE IT',
    formAlt: 'or email us directly at hello@nefertitiretreats.com',
  },
  it: {
    nav: ['Chi siamo', 'Perché l\'Egitto', 'Destinazioni', 'Esperienze', 'Servizi', 'Come funziona', 'Contatti'],
    eyebrow: 'Produzione di ritiri di lusso · Egitto & oltre',
    hero: 'CREA IL TUO RITIRO IN EGITTO',
    heroText: 'Produzione di ritiri su misura per coach del benessere, facilitatori e leader trasformazionali che vogliono creare qualcosa di indimenticabile per la loro community.',
    heroSupport: 'Dalle Piramidi al Mar Rosso, progettiamo, pianifichiamo e produciamo il tuo ritiro intorno alla tua visione, alla tua pratica e alle tue persone.',
    explore: 'CREA IL TUO RITIRO',
    inquire: 'PRENOTA UNA CALL CONOSCITIVA',
    visionTitle: 'TU HAI LA VISIONE.\nNOI ABBIAMO L\'EGITTO.',
    visionText: 'Sai già come vuoi che si sentano i tuoi ospiti. Conosci la tua pratica. Conosci la tua community. Conosci la trasformazione che vuoi creare. Ciò di cui hai bisogno è un team fidato sul posto che comprenda ritiri, eventi, ospitalità e Egitto. Ed è qui che entriamo in gioco.',
    visionSeo: 'Nefertiti è un produttore di ritiri in Egitto. Organizziamo ritiri yoga, ritiri di benessere aziendale e ritiri di mindfulness, dal Cairo e dalle Piramidi al Mar Rosso e al deserto, con location, partner e logistica affidabili sul posto.',
    philosophy: 'SCOPRI LA NOSTRA STORIA',
    visionGuide: 'COME ORGANIZZARE UN RITIRO IN EGITTO',
    visionCorporate: 'RITIRI AZIENDALI IN EGITTO',
    statsHeadline: 'I ritiri sono profondamente personali.\nPer questo trattiamo ogni ritiro\ncome se fosse il nostro.',
    destinations: 'IL TUO RITIRO. IL TUO EGITTO.',
    destinationLabel: 'DOVE CREIAMO',
    destinationText: 'Scegli una destinazione o lasciaci creare un percorso multi-destinazione intorno al tuo concetto di ritiro.',
    destMoreLabel: "SCOPRI ALTRI ANGOLI D'EGITTO",
    destCombosTitle: 'O non sceglierne solo una.',
    destCombosSubtitle: "Lascia che l'Egitto diventi il viaggio.",
    destCombosText: "Uno dei grandi punti di forza dell'Egitto come destinazione per ritiri è la capacità di combinare ambienti completamente diversi in un unico programma.",
    destCTA1: 'CREA IL MIO RITIRO IN EGITTO',
    destCTA2: 'AIUTAMI A SCEGLIERE LE DESTINAZIONI',
    experiences: 'NON SEMPLICI ATTIVITÀ. MOMENTI CON SIGNIFICATO.',
    experienceText: 'Selezioniamo le esperienze in base al tema e agli obiettivi del tuo ritiro.',
    bespoke: 'Tu ti prendi cura delle tue persone.\nNoi ci prendiamo cura del ritiro.',
    bespokeLabel: 'COME LAVORIAMO',
    bespokeText: 'Scegli il livello di supporto che si adatta alla tua esperienza.',
    process: 'DA \'E SE?\' A \'BENVENUTI IN EGITTO.\'',
    founder: 'LA FONDATRICE',
    founderText: 'Ho sempre creduto che i ritiri siano profondamente personali. Dopo aver vissuto ritiri in prima persona, ho capito la differenza tra una vacanza e un distacco intenzionale dalla vita quotidiana. L\'Egitto è sempre stato parte della mia storia. E dopo anni di lavoro nel mondo degli eventi e delle esperienze internazionali, una domanda continuava a tornarmi: perché non più leader del benessere portano le loro community qui? Per questo ho creato Nefertiti.',
    founderName: 'Azza',
    founderRole: 'Fondatrice & Retreat Producer',
    cta: 'LA TUA COMMUNITY È PRONTA.\nDOVE LA PORTERAI?',
    ctaText: 'Raccontaci cosa insegni, chi servi e cosa sogni di creare. Ti mostreremo come potrebbe diventare realtà in Egitto.',
    contact: 'CREIAMO IL TUO RITIRO',
    formTitle: 'INIZIA LA TUA RICHIESTA',
    formSubmit: 'CREIAMOLO INSIEME',
    formAlt: 'oppure scrivici a hello@nefertitiretreats.com',
  },
}

export const featuredDestinations = [
  {
    id: 'cairo',
    title: 'Cairo & Giza',
    tagline: 'Ancient Meets Contemporary',
    feeling: 'Rhythm · History · Connection',
    image: images.pyramids,
    video: '/cairo-giza.mp4',
    desc: 'For retreat leaders who want to combine wellness with history, culture, gastronomy and contemporary luxury.',
    experiences: [
      'Pyramids of Giza', 'Grand Egyptian Museum', 'Sunrise yoga & meditation',
      'Nile experiences', 'Historic Cairo', 'Al-Muizz Street', 'Traditional hammams',
      'Egyptian food experiences', 'Luxury hotels', 'Rooftop dining',
      'Art & cultural workshops', 'Local artisan experiences',
    ],
    idealFor: ['Cultural wellness', "Women's retreats", 'Personal development', 'Mindfulness', 'Leadership retreats', 'Multi-destination'],
  },
  {
    id: 'red-sea',
    title: 'The Red Sea',
    tagline: 'Space to Breathe',
    feeling: 'Salt · Light · Spaciousness',
    image: '/dest-red-sea.webp',
    video: '/red-sea.mp4',
    desc: 'El Gouna, Hurghada, Soma Bay and selected Red Sea destinations create a slower rhythm built around water, movement, nature and resort wellness.',
    experiences: [
      'Beach yoga', 'Sunrise meditation', 'Private boat days', 'Snorkeling & swimming',
      'Breathwork by the sea', 'Spa treatments', 'Sound healing', 'Water activities',
      'Luxury resort stays', 'Sunset sessions', 'Yacht experiences', 'Desert & sea combinations',
    ],
    idealFor: ['Yoga', 'Fitness', 'Pilates', 'Mindfulness', 'Breathwork', 'Luxury wellness', 'Corporate wellbeing'],
  },
  {
    id: 'luxor',
    title: 'Luxor',
    tagline: 'Where Time Stands Still',
    feeling: 'Ancient · Ceremonial · Timeless',
    image: '/dest-luxor.webp',
    video: '/luxor-aswan.mp4',
    desc: 'The world\'s greatest open-air museum. Temples, tombs and the West Bank create a profound backdrop for retreats built around history, ceremony and reflection. Morning practice. Days exploring. Quiet afternoons on the Nile.',
    experiences: [
      'Sunrise hot-air balloon', 'Karnak & Luxor Temple', 'Valley of the Kings',
      'Yoga overlooking the Nile', 'West Bank experiences', 'Temple meditations',
      'Private dinners', 'Sunset river sessions', 'Cultural storytelling',
    ],
    idealFor: ['Cultural immersion', 'Mindfulness', 'Personal development', 'Yoga', 'Transformational journeys', 'Premium retreats'],
  },
  {
    id: 'siwa',
    title: 'Siwa Oasis',
    tagline: 'Disconnect to Reconnect',
    feeling: 'Silence · Surrender · Timeless',
    image: images.soundHealing,
    video: '/siwa.mp4',
    desc: 'Surrounded by desert, palm groves, natural springs and salt lakes, Siwa offers an intimate environment for smaller groups seeking privacy and deep immersion.',
    experiences: [
      'Salt lake experiences', 'Desert excursions', 'Natural springs', 'Meditation & breathwork',
      'Stargazing', 'Local food & culture', 'Palm grove sessions', 'Desert sunsets',
      'Journaling', 'Small group circles', 'Traditional crafts',
    ],
    idealFor: ['Intimate retreats', 'Mindfulness', "Women's retreats", 'Creative retreats', 'Digital detox', 'Slowing down'],
  },
  {
    id: 'desert',
    title: 'The Desert',
    tagline: 'Silence Has Its Own Language',
    feeling: 'Stillness · Stars · Space',
    image: '/dest-desert.webp',
    video: '/desert.mp4',
    desc: "Egypt's desert gives retreat leaders something completely different from a conventional resort. Open space and fewer distractions create an extraordinary setting for reflection, creativity and connection.",
    experiences: [
      'Meditation & breathwork', 'Journaling', 'Sound ceremonies', "Women's circles",
      'Mindful walking', 'Stargazing', 'Desert dining', 'Sunrise practices',
      'Overnight desert experiences', 'Private ceremonies', 'Digital detox',
    ],
    idealFor: ['Meditation', 'Mindfulness', 'Spiritual retreats', "Women's circles", 'Creative retreats', 'Personal development'],
  },
]

export const moreDestinations = [
  {
    id: 'aswan',
    title: 'Aswan',
    tagline: 'The Soul of the Nile',
    feeling: 'Nubian · Serene · Golden',
    image: '/dest-aswan.webp',
    desc: 'Egypt\'s most peaceful stretch of the Nile — Nubian villages, felucca sailing and golden light. A slower, soulful setting for retreats built around water, culture and stillness.',
    experiences: ['Felucca & dahabiya sailing', 'Nubian villages & culture', 'Meditation by the river', 'Philae Temple visits', 'Sunset river sessions', 'Yoga overlooking the Nile', 'Cultural storytelling'],
    idealFor: ['Cultural immersion', 'Mindfulness', 'Transformational journeys', 'Yoga', 'Premium retreats'],
  },
  {
    id: 'countryside',
    title: 'Cairo Countryside & Farms',
    tagline: 'Slow Down. Come Back to Nature.',
    feeling: 'Green · Grounded · Restorative',
    image: images.hammam,
    desc: 'Just beyond Cairo, working farms, gardens and agricultural estates offer a grounded, nourishing setting — close to the city yet a world away.',
    experiences: ['Farm-to-table dining', 'Garden yoga', 'Nutrition workshops', 'Nature walks', 'Digital detox', 'Slow living rituals', 'Herbal & wellness sessions'],
    idealFor: ['Nutrition retreats', 'Digital detox', 'Creative retreats', 'Team retreats'],
  },
  {
    id: 'fayoum',
    title: 'Fayoum',
    tagline: 'Nature Within Reach',
    feeling: 'Lakes · Desert · Ease',
    image: '/dest-fayoum.webp',
    desc: 'Lakes, waterfalls, desert and pottery villages just a short drive from Cairo — an accessible escape for weekend and short-format retreats.',
    experiences: ['Lakeside yoga', 'Desert meditation', 'Pottery workshops', 'Waterfall visits', 'Sunset sessions', 'Creative circles', 'Nature immersion'],
    idealFor: ['Weekend retreats', 'Creativity', 'Yoga', 'Nature programmes'],
  },
  {
    id: 'dahab',
    title: 'Dahab & South Sinai',
    tagline: 'Mountains. Sea. Simplicity.',
    feeling: 'Raw · Free · Elemental',
    image: '/dest-dahab.webp',
    desc: 'A laid-back coastal town framed by mountains and the Red Sea — relaxed, elemental and perfect for adventure-led wellness.',
    experiences: ['Beach yoga', 'Freediving & snorkeling', 'Mountain hikes', 'Breathwork by the sea', 'Bedouin experiences', 'Stargazing', 'Sound healing'],
    idealFor: ['Adventure wellness', 'Yoga', 'Breathwork', 'Fitness'],
  },
  {
    id: 'marsa-alam',
    title: 'Marsa Alam',
    tagline: 'Wild Red Sea',
    feeling: 'Untouched · Quiet · Blue',
    image: '/dest-marsa-alam.webp',
    desc: 'One of the Red Sea\'s most untouched stretches — pristine reefs, quiet resorts and space to disconnect completely.',
    experiences: ['Private reef days', 'Beach meditation', 'Snorkeling & diving', 'Yoga by the water', 'Nature immersion', 'Sunset breathwork', 'Digital detox'],
    idealFor: ['Nature retreats', 'Mindfulness', 'Yoga', 'Digital detox'],
  },
  {
    id: 'sharm',
    title: 'Sharm El Sheikh',
    tagline: 'Resort Wellness Meets Sinai',
    feeling: 'Comfort · Sea · Ease',
    image: '/dest-sharm.webp',
    desc: 'World-class resorts, easy international access and the Sinai coastline — ideal for larger groups and corporate wellbeing.',
    experiences: ['Resort spa days', 'Group yoga', 'Boat excursions', 'Wellness programming', 'Team activities', 'Sunset sessions', 'Sea & desert combinations'],
    idealFor: ['Larger groups', 'Corporate wellness', 'Luxury wellness'],
  },
  {
    id: 'soma-bay',
    title: 'Soma Bay',
    tagline: 'Wellness by the Water',
    feeling: 'Calm · Premium · Spacious',
    image: '/dest-soma-bay.webp',
    desc: 'A serene peninsula known for premium wellness resorts, thalasso spas and a slower, more refined pace by the sea.',
    experiences: ['Thalasso spa', 'Beach yoga', 'Breathwork', 'Private wellness sessions', 'Golf & movement', 'Sound healing', 'Executive retreats'],
    idealFor: ['Premium wellness', 'Yoga', 'Executive wellbeing'],
  },
  {
    id: 'north-coast',
    title: 'North Coast',
    tagline: 'Mediterranean Egypt',
    feeling: 'Bright · Breezy · Social',
    image: '/dest-north-coast.webp',
    desc: 'Egypt\'s Mediterranean coastline — bright, breezy and social, at its best for summer wellness and active retreats.',
    experiences: ['Beach fitness', 'Morning yoga', 'Sea swimming', 'Social wellness', 'Sunset movement', 'Group programming', 'Summer sessions'],
    idealFor: ['Summer wellness', 'Fitness', 'Corporate retreats'],
  },
]

export const combinations = [
  'Cairo + Red Sea',
  'Cairo + Fayoum',
  'Cairo + Siwa',
  'Cairo + Luxor + Aswan',
  'Luxor + Nile Journey + Aswan',
  'Cairo + Countryside + Red Sea',
  'Cairo + Desert + Red Sea',
  'Cairo + Luxor + Red Sea',
]

export const experiences = [
  { title: 'Hammam rituals', text: 'Traditional Egyptian purification rituals, steam and ancient beauty practices.', image: images.hammam },
  { title: 'Sound healing', text: 'Gongs, singing bowls and breath in spaces designed for deep listening.', image: images.soundHealing },
  { title: 'Felucca sunsets', text: 'Private sailing on the Nile as the sky turns gold.', image: images.felucca },
  { title: 'Sunrise yoga', text: 'Movement at dawn, beside the Pyramids, the sea or the desert.', image: images.hero },
  { title: 'Desert breathwork', text: 'Open sky, silence and breath in Egypt\'s most ancient landscape.', image: images.vision },
  { title: 'Egyptian beauty workshops', text: 'Natural oils, herbs and traditional skincare rituals.', image: images.beauty },
  { title: 'Belly dancing', text: 'Authentic Egyptian oriental dance — expressive, joyful and rooted in centuries of tradition.', image: images.bellyDance },
  { title: 'Floating yoga', text: 'Yoga practiced on water — balance, breath and stillness held gently by the surface.', image: images.floatingYoga },
]

export const serviceTiers = [
  {
    num: 'I',
    title: 'RETREAT CONSULTATION',
    image: '/srv-hero.webp',
    desc: 'For coaches who have an idea but need help turning it into a viable retreat.',
    items: ['Discovery session', 'Destination consultation', 'Concept development', 'Preliminary itinerary', 'Venue recommendations', 'Budget framework'],
  },
  {
    num: 'II',
    title: 'RETREAT DESIGN & PLANNING',
    image: '/srv-yoga.webp',
    desc: 'For coaches who want us to develop the complete retreat with them.',
    items: ['Everything in Consultation', 'Detailed itinerary', 'Accommodation sourcing', 'Hotel negotiations', 'Transportation', 'Activity sourcing', 'Wellness suppliers', 'Budget management'],
  },
  {
    num: 'III',
    title: 'FULL RETREAT PRODUCTION',
    image: '/exp-spa.webp',
    desc: 'Our complete end-to-end service. You arrive and lead. We manage the experience.',
    items: ['Complete design', 'Hotel management', 'Airport transfers', 'Supplier management', 'On-site production', 'Photography coordination', 'Multilingual support'],
  },
]

export const steps = [
  ["LET'S TALK", 'Tell us about your practice, community, preferred dates, group size and budget.'],
  ['WE UNDERSTAND YOUR VISION', 'We explore what you want your guests to feel, learn and experience.'],
  ['WE CREATE THE CONCEPT', 'We recommend destinations, accommodation and experiences that fit your retreat.'],
  ['YOU RECEIVE YOUR PROPOSAL', 'A tailored retreat concept including itinerary, logistics and budget.'],
  ['WE BUILD IT', 'Once approved, we begin bookings, negotiations and production.'],
  ['YOU BRING YOUR COMMUNITY', 'You focus on preparing your programme and your guests.'],
  ['WELCOME TO EGYPT', 'Our team receives you and manages the retreat on the ground.'],
  ['YOU LEAD. WE PRODUCE.', 'You focus on what you do best. We remain behind the scenes.'],
]

// Default image for each How It Works step (same order as `steps`).
// Used until an image is uploaded to the step in the Studio.
export const stepImages = [
  '/exp-sound-healing.webp',
  '/exp-meditation.webp',
  '/cta-cairo.webp',
  '/exp-beauty.webp',
  '/srv-hero.webp',
  '/exp-felucca.webp',
  '/cta-luxor.webp',
  '/srv-yoga.webp',
]

// Home "Why Egypt" numbers. Editable in Studio → Site Content → Home — Why Egypt.
// autoDestinations: the value is the number of destinations on the site, counted automatically.
export type HomeStat = { value: string; label: string; autoDestinations?: boolean }
export const homeStats: HomeStat[] = [
  { value: '20+', label: 'Years of event production' },
  { value: '', label: 'Destinations across Egypt', autoDestinations: true },
  { value: '100%', label: 'Bespoke — no two retreats alike' },
  { value: '∞', label: 'Possibilities for your retreat' },
]

// Client testimonials (from Sanity only — no built-in ones)
export type Testimonial = { id: string; quote: string; name: string; role: string; image: string }

// Default page images. Each one can be replaced from Studio → Page Images.
export const pageImageDefaults = {
  aboutHero: '/about-hero.webp',
  founderPhoto: images.founder,
  servicesHero: '/srv-hero.webp',
  experiencesHero: '/exp-hero.webp',
  howItWorksHero: '/cta-siwa.webp',
  retreatsHero: '/retreats-hero.webp',
  contactHero: images.hammam,
  contactSide: images.felucca,
  contactFaq: images.hammam,
}
export type PageImages = typeof pageImageDefaults

// ── FAQ (home page) ──
export const faqs: [question: string, answer: string][] = [
  [
    'Do I need to have hosted a retreat before?',
    'Not at all. Many of our hosts are running their first retreat. We guide you through every decision — from concept and destination to the smallest detail on the ground.',
  ],
  [
    'What kind of retreats do you produce?',
    'Yoga, meditation, breathwork, sound healing, women\'s circles, coaching intensives, corporate wellbeing and more. If your practice creates transformation, we can build a retreat around it.',
  ],
  [
    'How far in advance should we start planning?',
    'Ideally four to six months before your preferred dates. That said, we\'ve produced beautiful retreats on shorter timelines — reach out and we\'ll tell you honestly what\'s possible.',
  ],
  [
    'Can you handle everything, or only parts of it?',
    'Both. Choose full production and we manage every element, or select support for specific pieces — venues, experiences, logistics — while you keep control of the rest.',
  ],
  [
    'What does a retreat with Nefertiti cost?',
    'Every retreat is bespoke, so pricing depends on destination, group size, duration and the experiences you choose. Tell us your vision and we\'ll build a transparent proposal around it.',
  ],
]

// ── Appointment page ──
export const appointmentServices = [
  'Retreat Consultation',
  'Retreat Design & Planning',
  'Full Retreat Production',
  'Destination Scouting',
  'Multi-destination Journey',
  'Corporate Wellbeing Retreat',
  'Not sure yet',
]

// ── Contact page ──
export const socialLinks = [
  ['Instagram', 'https://instagram.com'],
  ['X (Twitter)', 'https://x.com'],
  ['Facebook', 'https://facebook.com'],
  ['TikTok', 'https://tiktok.com'],
  ['LinkedIn', 'https://www.linkedin.com/company/nefertiti-retreats/'],
]

// Default message for the WhatsApp buttons. The number itself comes from the Studio (Site Settings).
export const whatsappMessage = 'Hi Nefertiti! I\'d love to book a discovery call about hosting a retreat in Egypt.'

// Egypt-centred map (no fixed pin) — OpenStreetMap embed, licence-free
export const egyptMapEmbed =
  'https://www.openstreetmap.org/export/embed.html?bbox=24.5%2C22.0%2C36.9%2C31.7&layer=mapnik'
export const egyptMapLink = 'https://www.openstreetmap.org/#map=6/26.8/30.8'

// ── Shared types ──
export type Destination = {
  id: string
  title: string
  tagline: string
  feeling: string
  image: string
  video?: string
  desc: string
  experiences: string[]
  idealFor: string[]
  seo?: SeoFields
  /** Map position. When empty, the default for this destination (below) is used. */
  lat?: number
  lng?: number
  /** Travel time from Cairo, shown on the map card. Falls back to the default below. */
  fromCairo?: string
}

// Where each destination sits on the Egypt map: [latitude, longitude].
// A destination can override this from the Studio (Map position fields).
export const destinationCoords: Record<string, [number, number]> = {
  cairo: [30.0, 31.2],
  countryside: [30.35, 30.95],
  'red-sea': [27.26, 33.81],
  'soma-bay': [26.85, 34.0],
  'marsa-alam': [25.07, 34.88],
  luxor: [25.69, 32.64],
  aswan: [24.09, 32.9],
  siwa: [29.2, 25.52],
  desert: [27.3, 28.2],
  fayoum: [29.31, 30.84],
  dahab: [28.51, 34.51],
  sharm: [27.92, 34.33],
  'north-coast': [30.9, 28.8],
}

// Approximate travel time from Cairo (shown on the map). Editable per destination in Sanity.
export const destinationTravel: Record<string, string> = {
  countryside: '~1 hr by road',
  fayoum: '~1.5 to 2 hrs by road',
  'north-coast': '~3 hrs by road',
  siwa: '~8 hrs by road',
  desert: '~6 to 7 hrs by road',
  'red-sea': '~1 hr flight · ~5 hrs by road',
  'soma-bay': '~1 hr flight · ~5.5 hrs by road',
  'marsa-alam': '~1.25 hr flight · ~8 hrs by road',
  luxor: '~1.25 hr flight · ~10 hrs by road · ~10 hrs sleeper train',
  aswan: '~1.5 hr flight · ~13.5 hrs sleeper train',
  sharm: '~1 hr flight · ~6 hrs by road',
  dahab: '~1 hr flight to Sharm + ~1.25 hr transfer',
}

// ── Destination detail pages — highlights for the accordion strip + activity grid ──
export type DestHighlight = {
  title: string
  image?: string
  icon?: string    // used when there is no photo
  desc: string
}

export type DestDetail = {
  overview: string
  highlights: DestHighlight[]
  bestTime: string
  parallaxImage: string
}

// ── Partners ──
// Placeholder data — Azza will replace names, images and details later
// (structured to map cleanly onto a future admin/DB).
// A Sanity image object (with hotspot/crop) when it comes from the Studio,
// or a plain URL string for the built-in fallback images.
export type PartnerImage = string | { asset?: unknown; hotspot?: unknown; crop?: unknown; _type?: string }

export type Collaboration = {
  id: string
  name: string
  logo: PartnerImage | null   // Sanity image object from the Studio
  country: string
  description: string
  website: string
}

export type Partner = {
  id: string
  name: string
  category: string          // e.g. 'Accommodation', 'Wellness', 'Photography'
  tagline: string
  image: PartnerImage
  bio: string               // longer description shown on the detail page
  services: string[]        // what they offer
  showServices?: boolean    // false hides the "What they offer" list on the detail page
  location?: string
  website?: string          // external link (optional)
  instagram?: string        // handle without @ (optional)
  x?: string                // X/Twitter handle without @ (optional)
  tiktok?: string           // TikTok handle without @ (optional)
  seo?: SeoFields
}

export const destinationDetails: Record<string, DestDetail> = {
  cairo: {
    overview:
      'Cairo is a city that never stands still — but within its rhythm, there is depth. Your retreat here moves between ancient monuments, intimate cultural encounters and refined luxury. This is where history and transformation converge.',
    highlights: [
      {
        title: 'Pyramids at Sunrise',
        image: images.pyramids,
        desc: 'Begin the day with movement and meditation at the foot of the last standing ancient wonder.',
      },
      {
        title: 'Nile Experiences',
        image: images.felucca,
        desc: 'Private felucca sailing, sunset river sessions and dinner on the water — the Nile as your retreat backdrop.',
      },
      {
        title: 'Traditional Hammams',
        image: images.hammam,
        desc: 'Ancient bathing rituals in historic settings — purification, warmth and stillness.',
      },
      {
        title: 'Luxury Hotels & Dining',
        image: images.luxuryResort,
        desc: 'World-class accommodations with rooftop dining, private wellness suites and views over the city.',
      },
      {
        title: 'Art & Cultural Workshops',
        image: images.drums,
        desc: 'Local artisan experiences, calligraphy, Egyptian food workshops and contemporary gallery visits.',
      },
    ],
    bestTime: 'October – April',
    parallaxImage: '/cta-cairo.webp',
  },
  'red-sea': {
    overview:
      'The Red Sea creates a rhythm built around water, light and open space. Whether your retreat is centred on yoga, breathwork, fitness or simply slowing down, the coastline provides the perfect container.',
    highlights: [
      {
        title: 'Beach Yoga & Movement',
        image: images.heroMain,
        desc: 'Daily practice by the shore — the sound of waves, salt air and morning light.',
      },
      {
        title: 'Private Boat Days',
        image: images.felucca,
        desc: 'Yacht and boat experiences — snorkeling, swimming, breathwork sessions on the open water.',
      },
      {
        title: 'Spa & Wellness',
        image: images.spa,
        desc: 'Thalasso spa, treatments, sound healing and private wellness sessions in resort settings.',
      },
      {
        title: 'Sunset Sessions',
        image: '/dest-soma-bay.webp',
        desc: 'Golden hour by the sea — meditation, journaling, group circles as the sky turns.',
      },
      {
        title: 'Reef & Water Activities',
        image: '/dest-marsa-alam.webp',
        desc: 'Snorkeling, diving and swimming in some of the world\'s clearest waters.',
      },
    ],
    bestTime: 'Year-round (peak: March – May, September – November)',
    parallaxImage: '/cta-redsea.webp',
  },
  luxor: {
    overview:
      'Luxor is not just a destination — it is a threshold. Temples built for transformation, a river that has witnessed millennia, and light that changes everything it touches. Retreats here carry a weight and a beauty unlike anywhere else.',
    highlights: [
      {
        title: 'Sunrise Hot-Air Balloon',
        image: '/dest-luxor.webp',
        desc: 'Float above the Valley of the Kings at dawn — one of the most powerful openings to a retreat day.',
      },
      {
        title: 'Temple Meditations',
        image: '/dest-luxor-aswan.webp',
        desc: 'Practice in spaces designed for ritual — Karnak, Luxor Temple, the West Bank.',
      },
      {
        title: 'Yoga Overlooking the Nile',
        image: images.hero,
        desc: 'Morning movement at boutique properties with uninterrupted river views.',
      },
      {
        title: 'Sunset River Sessions',
        image: images.felucca,
        desc: 'Felucca sailing, breathwork and group circles on the Nile as the light fades.',
      },
    ],
    bestTime: 'October – April',
    parallaxImage: '/cta-luxor.webp',
  },
  siwa: {
    overview:
      'Siwa is where Egypt becomes a whisper. Surrounded by desert, palm groves, natural springs and salt lakes, this remote oasis strips everything back. Retreats here are intimate, unhurried and deeply immersive.',
    highlights: [
      {
        title: 'Salt Lake Experiences',
        image: images.soundHealing,
        desc: 'Float in Siwa\'s mineral-rich salt lakes — a natural reset for body and mind.',
      },
      {
        title: 'Desert Excursions',
        image: '/dest-desert.webp',
        desc: 'Journey into the Great Sand Sea — dunes, silence, stargazing and overnight desert camps.',
      },
      {
        title: 'Natural Springs',
        image: images.oils,
        desc: 'Warm and cold springs hidden among the palms — ancient, restorative, private.',
      },
      {
        title: 'Stargazing & Night Ceremonies',
        image: images.potteryShop,
        desc: 'Zero light pollution — the Saharan sky becomes the ceiling for evening practice.',
      },
    ],
    bestTime: 'October – April',
    parallaxImage: '/cta-siwa.webp',
  },
  desert: {
    overview:
      'The desert does not compete for your attention — it holds space. Open sky, elemental silence and a landscape unchanged for thousands of years. Retreats here are stripped of distraction and filled with meaning.',
    highlights: [
      {
        title: 'Meditation & Breathwork',
        image: images.meditation,
        desc: 'Practice in open space — no walls, no noise, no distractions. Just breath and sky.',
      },
      {
        title: 'Sound Ceremonies',
        image: images.soundHealing,
        desc: 'Singing bowls, gongs and voice carry differently in the desert — deep, resonant, unforgettable.',
      },
      {
        title: 'Overnight Desert Camps',
        image: '/dest-desert.webp',
        desc: 'Sleep under the stars in curated desert camps — luxury meets wilderness.',
      },
      {
        title: 'Desert Dining',
        image: images.luxuryResort,
        desc: 'Private dining under the stars — fire-cooked food, lanterns, long tables in the sand.',
      },
    ],
    bestTime: 'October – April',
    parallaxImage: '/cta-desert.webp',
  },
  fayoum: {
    overview:
      'Fayoum is where the pace drops without going far. Lakes, waterfalls, open desert and pottery villages sit a short drive from Cairo, making it an easy, grounding setting for weekend and short-format retreats.',
    highlights: [
      { title: 'Lakeside yoga', icon: 'yoga', desc: 'Morning practice beside the water, with birdsong and wide, quiet horizons.' },
      { title: 'Desert meditation', icon: 'sun', desc: 'Stillness on open sand, a short drive from the lake.' },
      { title: 'Pottery workshops', icon: 'pottery', desc: 'Work with clay in village studios and take home something made by hand.' },
      { title: 'Waterfall visits', icon: 'waves', desc: 'A day out to the Wadi El Rayan falls, where water meets the desert.' },
    ],
    bestTime: 'October – April',
    parallaxImage: '',
  },
  aswan: {
    overview:
      'Aswan is the Nile at its most peaceful. Feluccas drift between granite islands, Nubian villages glow with colour and the light turns golden every evening. It is a slower, soulful setting for retreats built around water, culture and stillness.',
    highlights: [
      { title: 'Felucca & dahabiya sailing', icon: 'sail', desc: 'Unhurried hours under sail, moving with the wind and the current.' },
      { title: 'Nubian villages & culture', icon: 'home', desc: 'Colourful homes, warm welcomes, food and music shared with local hosts.' },
      { title: 'Meditation by the river', icon: 'sun', desc: 'Quiet sitting practice beside the Nile as the day begins.' },
      { title: 'Philae Temple visits', icon: 'temple', desc: 'Cross by boat to the island temple of Isis.' },
    ],
    bestTime: 'October – April',
    parallaxImage: '',
  },
  countryside: {
    overview:
      'The Egyptian countryside offers space to slow down just beyond Cairo. Working farms, gardens and agricultural estates create a grounded, nourishing setting, close to the city yet a world away.',
    highlights: [
      { title: 'Farm-to-table dining', icon: 'food', desc: 'Seasonal produce picked nearby and served at long shared tables.' },
      { title: 'Garden yoga', icon: 'yoga', desc: 'Practice on the grass, shaded by palms and fruit trees.' },
      { title: 'Nutrition workshops', icon: 'leaf', desc: 'Hands-on sessions about food, cooking and everyday nourishment.' },
      { title: 'Digital detox', icon: 'phone', desc: 'Put the screens away and let the days follow a natural rhythm.' },
    ],
    bestTime: 'October – April',
    parallaxImage: '',
  },
  dahab: {
    overview:
      'Dahab is raw and unpretentious: mountains behind you, the Red Sea in front and very little in between. Its relaxed, elemental character suits retreats built around movement, breath and adventure.',
    highlights: [
      { title: 'Beach yoga', icon: 'yoga', desc: 'Practice by the shore with the mountains of Sinai behind you.' },
      { title: 'Freediving & snorkeling', icon: 'waves', desc: 'Explore the reefs and learn to be calm on a single breath.' },
      { title: 'Mountain hikes', icon: 'mountain', desc: 'Guided walks through Sinai valleys and granite ridges.' },
      { title: 'Stargazing', icon: 'star', desc: 'Dark skies and Bedouin tea after the day is done.' },
    ],
    bestTime: 'March – May, September – November',
    parallaxImage: '',
  },
  'marsa-alam': {
    overview:
      'Marsa Alam is one of the most untouched stretches of the Red Sea. Clear reefs, quiet resorts and long empty horizons give groups the space to disconnect completely.',
    highlights: [
      { title: 'Private reef days', icon: 'sail', desc: 'A boat for your group, with time to swim and drift over the coral.' },
      { title: 'Beach meditation', icon: 'sun', desc: 'Sunrise sitting on quiet sand, with only the sound of the water.' },
      { title: 'Snorkeling & diving', icon: 'waves', desc: 'Meet the marine life that makes this coast so special.' },
      { title: 'Sunset breathwork', icon: 'wind', desc: 'Close the day with guided breathing as the sky changes colour.' },
    ],
    bestTime: 'March – May, September – November',
    parallaxImage: '',
  },
  sharm: {
    overview:
      'Sharm El Sheikh brings resort comfort to the Sinai coast. World-class hotels, easy international access and warm water make it a practical, generous base for larger groups and corporate wellbeing.',
    highlights: [
      { title: 'Resort spa days', icon: 'spa', desc: 'Treatments, pools and time to restore between sessions.' },
      { title: 'Group yoga', icon: 'users', desc: 'Shared practice with room for every level.' },
      { title: 'Boat excursions', icon: 'sail', desc: 'A day on the water with swimming and snorkeling stops.' },
      { title: 'Sea & desert combinations', icon: 'mountain', desc: 'Pair a morning by the sea with an evening in the Sinai desert.' },
    ],
    bestTime: 'October – May',
    parallaxImage: '',
  },
  'soma-bay': {
    overview:
      'Soma Bay is a calm peninsula on the Red Sea, known for premium resorts and thalasso spas. Its spacious, refined pace suits retreats that want comfort, privacy and the sea on every side.',
    highlights: [
      { title: 'Thalasso spa', icon: 'spa', desc: 'Seawater therapies designed to ease the body and quiet the mind.' },
      { title: 'Beach yoga', icon: 'yoga', desc: 'Morning practice on the sand with open water ahead.' },
      { title: 'Breathwork', icon: 'wind', desc: 'Guided sessions to reset energy and focus.' },
      { title: 'Sound healing', icon: 'sound', desc: 'Bowls and gongs for deep rest at the end of the day.' },
    ],
    bestTime: 'March – May, September – November',
    parallaxImage: '',
  },
  'north-coast': {
    overview:
      'Egypt\'s Mediterranean coast is bright, breezy and social. Turquoise water and long summer days make it a natural setting for active retreats that bring people together.',
    highlights: [
      { title: 'Beach fitness', icon: 'activity', desc: 'Training on the sand in the cool of the morning.' },
      { title: 'Morning yoga', icon: 'yoga', desc: 'A gentle start with the sea breeze.' },
      { title: 'Sea swimming', icon: 'waves', desc: 'Swim in the clear, refreshing Mediterranean.' },
      { title: 'Group programming', icon: 'users', desc: 'Shared sessions and evenings that build real connection.' },
    ],
    bestTime: 'June – September',
    parallaxImage: '',
  },
}

// ── Retreats ──
export type RetreatStatus = 'open' | 'few' | 'soldout' | 'soon'

export type RetreatDay = { day: string; title: string; description: string }

export type RetreatFacilitator = { id: string; name: string; category: string; image: string }

export type RetreatPoint = { title: string; text: string }

export type RetreatHost = { name: string; role: string; bio: string; url: string; image: string; lead: boolean }

export type Retreat = {
  id: string                 // slug used in the URL
  title: string
  image: string
  gallery: string[]          // extra photos from the Studio (may be empty)
  status: RetreatStatus
  startDate: string          // YYYY-MM-DD
  endDate: string            // YYYY-MM-DD
  destination?: { id: string; title: string } | null
  summary: string
  description: string
  itinerary: RetreatDay[]
  included: string[]
  highlights: string[]       // short bullet points shown under the banner
  facilitators: RetreatFacilitator[]
  points: RetreatPoint[]
  hosts: RetreatHost[]
  venue: { name: string; text: string; image: string } | null
  quote: string
  seo?: SeoFields
}


// ── Fixed page texts (editable in the Studio under "Page Texts") ──
export const pageTextDefaults = {
  taglineWhy: 'Find Your Peace Within',
  taglineDestinations: 'A Journey Back to Yourself',
  taglineRetreats: 'Beyond Escape Lies Renewal',
  taglineTestimonials: 'Peace & Spiritual',
  howItWorksTitle: 'From first idea to arrival.',
  retreatsTitle: 'JOIN A NEFERTITI RETREAT.',
  exploreTitle: "There's more to discover.",
  teamTitle: 'Our Team',
  testimonialsTitle: 'What retreat leaders say',
  experiencesTitle: 'Experiences',
  experiencesSubtitle: 'Curated moments woven around your retreat.',
  experiencesLead: 'Every experience is designed to deepen connection — with Egypt, with your practice, and with each other.',
  experiencesButton: 'Design My Experience',
  servicesTitle: 'Services',
  servicesSubtitle: 'Bespoke retreat production, tailored to your vision.',
  servicesLead: 'Choose the level of support that fits your experience.',
  servicesButton: 'Discuss Your Retreat',
  howItWorksPageTitle: 'How It Works',
  howItWorksPageSubtitle: 'A clear, guided path from idea to arrival.',
  howItWorksPageLead: 'Eight steps from your first message to standing in Egypt with your community.',
  howItWorksPageButton: 'Share your idea, then book a call',
  aboutTitle: 'About',
  aboutEyebrow: '◆ NEFERTITI RETREATS',
  aboutSubtitle: 'The story and the people behind Nefertiti.',
  aboutQuote1: 'I’ve always believed that some of the most beautiful things in life begin when we find the courage to start again.',
  aboutQuote2: 'We don’t always need someone to give us the answers. Sometimes we need someone to sit beside us while we find our own.',
  aboutQuote3: 'I wanted to connect these two worlds.',
  aboutQuote4: 'I want to create the kind of space I once searched for myself.',
  aboutQuote5: 'I want it to be remembered for how people felt.',
  footerTagline: 'Find your peace within.',
  footerLine1: 'You lead the transformation. We create the experience.',
  footerLine2: 'Based between Egypt & Italy.',
  footerLocation: 'Cairo',
  labelWhy: 'WHY EGYPT',
  labelWay: 'THE NEFERTITI WAY',
  labelHowItWorks: 'HOW IT WORKS',
  labelRetreats: 'OUR RETREATS',
  labelExplore: 'EXPLORE FURTHER',
  labelTeam: 'OUR TEAM',
  labelTestimonials: 'IN THEIR WORDS',
  partnersEyebrow: '◆ OUR TEAM',
  partnersTitle: 'Meet the Practitioners Behind\nYour Healing Journey',
  partnersButton: 'Become a Partner',
  collaborationsEyebrow: '◆ COLLABORATIONS',
  collaborationsTitle: 'The Companies and Brands\nWe Create With',
  collaborationsLead: 'Nefertiti works with companies and brands around the world to create retreats in Egypt.',
  labelCollaborations: 'COLLABORATIONS',
  collaborationsHomeTitle: 'Our Collaborations',
  retreatsEyebrow: '◆ NEFERTITI RETREATS',
  retreatsPageTitle: 'Retreats',
  retreatsLead: 'Our own retreats across Egypt — small groups, thoughtful programmes and places that stay with you long after you leave. Find your next journey below.',
  retreatsListLabel: 'UPCOMING RETREATS',
  retreatsEmptyText: 'New dates are being planned. Tell us what you are looking for and we will let you know first.',
  retreatsEmptyButton: 'Get in Touch',
  destPageEyebrow: '◆ DESTINATIONS',
  destPageTitle: 'Where we take your retreat',
  destPageSub: 'From the pyramids to the Red Sea, the oases to the White Desert: pick a place on the map and see what it makes possible.',
  destPageButton: 'Create a retreat in Egypt',
  footerSignoff: 'Made with presence',
  navButton: 'Book a call',
}
export type PageTexts = typeof pageTextDefaults


// ── Menu (editable in the Studio under Site Settings → Menu) ──
export const menuPages: Record<string, string> = {
  home: '/',
  about: '/about',
  whyEgypt: '/#vision',
  destinations: '/destinations',
  retreats: '/retreats',
  experiences: '/experiences',
  services: '/services',
  partners: '/partners',
  collaborations: '/collaborations',
  howItWorks: '/how-it-works',
  contact: '/contact',
  journal: '/journal',
  preCall: '/pre-call',
}
export const menuDefaults: [string, string][] = [
  ['About', '/about'],
  ['Destinations', '/destinations'],
  ['Retreats', '/retreats'],
  ['Experiences', '/experiences'],
  ['Services', '/services'],
  ['Partners', '/partners'],
  ['Collaborations', '/collaborations'],
  ['How It Works', '/how-it-works'],
  ['Journal', '/journal'],
  ['Contact', '/contact'],
]
