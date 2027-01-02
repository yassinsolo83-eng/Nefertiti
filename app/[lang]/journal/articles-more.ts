import type { Locale } from '@/lib/i18n'
import type { Article } from './articles'

// More Journal guides. Headings ending in "?" are also published as FAQ markup,
// with the first paragraph under them as the short answer.

const corporateRetreats: Record<Locale, Article> = {
  en: {
    metaTitle: 'Corporate Wellness Retreats in Egypt: A Planning Guide | Nefertiti',
    metaDescription: 'How companies plan a corporate wellness or leadership retreat in Egypt: goals, destinations, venues, programme, logistics and timeline.',
    title: 'Corporate wellness retreats in Egypt: a planning guide',
    eyebrow: 'Journal',
    updatedLabel: '2 January 2027',
    published: '2026-12-13',
    modified: '2027-01-02',
    intro: 'A corporate retreat in Egypt can bring a team together around the Red Sea, the desert, the Nile or the Pyramids. This guide is for HR leaders, founders and wellbeing teams planning a retreat that is calm, well organised and worth the time away from the office.',
    sections: [
      {
        id: 'what',
        heading: 'What is a corporate wellness retreat?',
        paragraphs: [
          'A corporate wellness retreat is a few days away from the office where a team rests, reconnects and works on a shared goal. The programme mixes wellbeing sessions such as yoga, breathwork or sound healing with team time, strategy sessions and experiences in the place itself.',
          'The balance depends on the goal. Some companies want a reward and a reset for the team, others want a leadership offsite with focused working sessions and wellbeing built around them.',
        ],
      },
      {
        id: 'why-egypt',
        heading: 'Why hold a corporate retreat in Egypt?',
        paragraphs: [
          'Egypt brings very different settings into one country: the Red Sea for calm days by the water, the desert for silence and clear thinking, and Cairo, Luxor and Aswan for history and culture. Teams can stay in one place or combine two destinations in a single programme.',
          'The mix of comfort and meaning is what makes it memorable. A sunrise session near the Pyramids or an evening under the desert sky gives a team something to talk about long after the retreat.',
        ],
        link: { href: '/destinations', label: 'Explore our destinations' },
      },
      {
        id: 'destination',
        heading: 'Which destination suits a company retreat?',
        paragraphs: [
          'The Red Sea suits most corporate retreats: resorts with meeting spaces, spa facilities and easy days by the sea. The desert suits small leadership groups who want quiet and focus. Cairo and Giza suit teams who want culture, fine dining and a city base.',
          'Start from your goal and your group size, then choose the place. We share what each destination does best before you decide.',
        ],
        link: { href: '/destinations/red-sea', label: 'See retreats on the Red Sea' },
      },
      {
        id: 'luxury',
        heading: 'What does a luxury corporate retreat in Egypt look like?',
        paragraphs: [
          'A luxury corporate retreat in Egypt combines a high-end resort or hotel with private experiences and a programme made for your team. That can mean a premium wellness resort with a thalasso spa in Soma Bay, private boat days on the Red Sea, or a luxury hotel in Cairo with rooftop dining.',
          'Luxury is also how the days feel. One team looks after venues, transfers, partners and on-site coordination, from airport to airport, so your people can simply be present. Tell us the level of comfort you have in mind and we shape the proposal around it.',
        ],
        link: { href: '/destinations/soma-bay', label: 'See retreats in Soma Bay' },
      },
      {
        id: 'programme',
        heading: 'What does a corporate retreat programme include?',
        paragraphs: [
          'A good programme gives each day a clear rhythm: a morning wellbeing session, focused team or strategy time, free time to rest, and one shared experience that belongs to the place. Common choices are sunrise yoga, breathwork, sound healing, a boat day or a desert evening.',
          'Leave space in the schedule. Teams come back with more energy when the days are not filled from early morning to late night.',
        ],
        link: { href: '/experiences', label: 'See the experiences we offer' },
      },
      {
        id: 'logistics',
        heading: 'Who handles the logistics?',
        paragraphs: [
          'With a retreat producer, you have one team for venues, airport transfers, local transport, partners, experiences and on-site coordination, from airport to airport. Your team only needs to arrive.',
          'Each guest should still check passport validity, visa requirements for their nationality and travel insurance before booking flights.',
        ],
        link: { href: '/services', label: 'See our services' },
      },
      {
        id: 'timeline',
        heading: 'How far ahead should a company start planning?',
        paragraphs: [
          'We usually recommend starting four to six months before your preferred dates. That leaves time to agree the goal and budget, secure the venue, confirm partners and share the plan with the team.',
          'Shorter timelines are sometimes possible. Tell us your dates and group size and we will tell you honestly what can be done.',
        ],
      },
      {
        id: 'start',
        heading: 'How do we start planning with Nefertiti?',
        paragraphs: [
          'Share your goal, your group size and your preferred dates in our pre-call form. We then plan a discovery call with you and come back with a proposal built around your team.',
        ],
        link: { href: '/pre-call', label: 'Book a discovery call' },
      },
    ],
  },
  it: {
    metaTitle: 'Ritiri aziendali di benessere in Egitto: la guida | Nefertiti',
    metaDescription: 'Come un\'azienda organizza un ritiro di benessere o di leadership in Egitto: obiettivi, destinazioni, location, programma, logistica e tempi.',
    title: 'Ritiri aziendali di benessere in Egitto: la guida',
    eyebrow: 'Journal',
    updatedLabel: '2 gennaio 2027',
    published: '2026-12-13',
    modified: '2027-01-02',
    intro: 'Un ritiro aziendale in Egitto può riunire un team sul Mar Rosso, nel deserto, sul Nilo o davanti alle Piramidi. Questa guida è pensata per responsabili HR, founder e team di wellbeing che vogliono un ritiro sereno, ben organizzato e che valga il tempo lontano dall\'ufficio.',
    sections: [
      {
        id: 'what',
        heading: 'Che cos\'è un ritiro aziendale di benessere?',
        paragraphs: [
          'Un ritiro aziendale di benessere è qualche giorno lontano dall\'ufficio in cui il team si riposa, si ritrova e lavora su un obiettivo comune. Il programma unisce sessioni di benessere come yoga, respiro o sound healing a momenti di team, sessioni di strategia ed esperienze legate al luogo.',
          'L\'equilibrio dipende dall\'obiettivo. Alcune aziende cercano un premio e un momento di reset per il team, altre un offsite di leadership con sessioni di lavoro mirate e il benessere costruito attorno.',
        ],
      },
      {
        id: 'why-egypt',
        heading: 'Perché organizzare un ritiro aziendale in Egitto?',
        paragraphs: [
          'L\'Egitto riunisce ambienti molto diversi in un solo Paese: il Mar Rosso per giornate tranquille sull\'acqua, il deserto per silenzio e chiarezza, e il Cairo, Luxor e Assuan per storia e cultura. Il team può restare in un solo luogo o unire due destinazioni nello stesso programma.',
          'È l\'unione di comfort e significato a renderlo memorabile. Una sessione all\'alba vicino alle Piramidi o una sera sotto il cielo del deserto restano nei ricordi del team a lungo.',
        ],
        link: { href: '/destinations', label: 'Scopri le nostre destinazioni' },
      },
      {
        id: 'destination',
        heading: 'Quale destinazione è adatta a un ritiro aziendale?',
        paragraphs: [
          'Il Mar Rosso è adatto alla maggior parte dei ritiri aziendali: resort con sale meeting, spa e giornate rilassate sul mare. Il deserto è ideale per piccoli gruppi di leadership che cercano quiete e concentrazione. Il Cairo e Giza sono perfetti per team che vogliono cultura, ottima cucina e una base in città.',
          'Parti dal tuo obiettivo e dalla dimensione del gruppo, poi scegli il luogo. Ti raccontiamo cosa offre di meglio ogni destinazione prima che tu decida.',
        ],
        link: { href: '/destinations/red-sea', label: 'Scopri i ritiri sul Mar Rosso' },
      },
      {
        id: 'luxury',
        heading: 'Com\'è un ritiro aziendale di lusso in Egitto?',
        paragraphs: [
          'Un ritiro aziendale di lusso in Egitto unisce un resort o un hotel di alto livello, esperienze private e un programma creato per il tuo team. Può essere un resort benessere con spa di talassoterapia a Soma Bay, giornate in barca privata sul Mar Rosso o un hotel di lusso al Cairo con cena in terrazza.',
          'Il lusso è anche il modo in cui si vivono le giornate. Un solo team si occupa di location, trasferimenti, partner e coordinamento sul posto, dall\'aeroporto all\'aeroporto, così le persone possono semplicemente essere presenti. Raccontaci il livello di comfort che immagini e costruiamo la proposta attorno a quello.',
        ],
        link: { href: '/destinations/soma-bay', label: 'Scopri i ritiri a Soma Bay' },
      },
      {
        id: 'programme',
        heading: 'Cosa include il programma di un ritiro aziendale?',
        paragraphs: [
          'Un buon programma dà a ogni giornata un ritmo chiaro: una sessione di benessere al mattino, tempo dedicato al team o alla strategia, tempo libero per riposare e un\'esperienza condivisa legata al luogo. Le scelte più comuni sono yoga all\'alba, respiro, sound healing, una giornata in barca o una serata nel deserto.',
          'Lascia spazio nel programma. I team tornano con più energia quando le giornate non sono piene dalla mattina presto a tarda sera.',
        ],
        link: { href: '/experiences', label: 'Scopri le esperienze che proponiamo' },
      },
      {
        id: 'logistics',
        heading: 'Chi si occupa della logistica?',
        paragraphs: [
          'Con un produttore di ritiri hai un solo team per location, trasferimenti aeroportuali, trasporti locali, partner, esperienze e coordinamento sul posto, dall\'aeroporto all\'aeroporto. Il tuo team deve solo arrivare.',
          'Ogni ospite deve comunque verificare la validità del passaporto, i requisiti di visto per la propria nazionalità e l\'assicurazione di viaggio prima di prenotare i voli.',
        ],
        link: { href: '/services', label: 'Scopri i nostri servizi' },
      },
      {
        id: 'timeline',
        heading: 'Con quanto anticipo un\'azienda dovrebbe iniziare a pianificare?',
        paragraphs: [
          'Di solito consigliamo di iniziare da quattro a sei mesi prima delle date desiderate. Così c\'è il tempo per definire obiettivo e budget, assicurarsi la location, confermare i partner e condividere il piano con il team.',
          'A volte sono possibili tempi più brevi. Raccontaci le date e la dimensione del gruppo e ti diremo onestamente cosa si può fare.',
        ],
      },
      {
        id: 'start',
        heading: 'Come iniziamo a pianificare con Nefertiti?',
        paragraphs: [
          'Condividi obiettivo, dimensione del gruppo e date preferite nel nostro modulo pre-call. Poi organizziamo con te una call conoscitiva e torniamo con una proposta costruita attorno al tuo team.',
        ],
        link: { href: '/pre-call', label: 'Prenota una call conoscitiva' },
      },
    ],
  },
}

const redSeaRetreats: Record<Locale, Article> = {
  en: {
    metaTitle: 'Wellness & Mindfulness Retreats on the Red Sea, Egypt | Nefertiti',
    metaDescription: 'Planning a wellness, yoga or mindfulness retreat on Egypt\'s Red Sea: El Gouna, Hurghada, Soma Bay, Marsa Alam, Sharm El Sheikh and Dahab compared.',
    title: 'Wellness and mindfulness retreats on the Red Sea',
    eyebrow: 'Journal',
    updatedLabel: '13 December 2026',
    published: '2026-12-13',
    intro: 'The Red Sea is one of the easiest places in Egypt to hold a wellness retreat: warm water, long sunny days and calm resorts with space to practise. This guide helps retreat leaders choose the right part of the coast and plan the days.',
    sections: [
      {
        id: 'why',
        heading: 'Why choose the Red Sea for a wellness retreat?',
        paragraphs: [
          'The Red Sea gives a retreat a natural rhythm: practice at sunrise, slow days by the water and quiet evenings. Resorts along the coast offer space for yoga and meditation, spa facilities and room for groups, so guests can rest while you teach.',
          'It also works across much of the year, which makes it a flexible choice for teachers who run several retreats.',
        ],
        link: { href: '/destinations/red-sea', label: 'Explore the Red Sea' },
      },
      {
        id: 'where',
        heading: 'Which part of the Red Sea coast should you choose?',
        paragraphs: [
          'El Gouna, Hurghada and Soma Bay offer a wide choice of resorts and easy access. Marsa Alam is quieter and closer to unspoiled reefs. On the Sinai side, Sharm El Sheikh offers resorts and the sea, and Dahab has a relaxed, bohemian feel close to the mountains.',
          'Choose by the mood of your retreat: polished comfort, quiet nature or a laid-back village feel.',
        ],
        link: { href: '/destinations', label: 'See all our destinations' },
      },
      {
        id: 'when',
        heading: 'When is the best time for a Red Sea retreat?',
        paragraphs: [
          'Retreats on the Red Sea run year-round, with the most comfortable weather from March to May and from September to November. In summer, plan practice early in the morning and late in the afternoon, and keep the middle of the day for rest and the sea.',
        ],
      },
      {
        id: 'practice',
        heading: 'What can a mindfulness retreat on the Red Sea include?',
        paragraphs: [
          'Beach yoga and movement, meditation and breathwork, sunset sessions, private boat days, spa time and reef or water activities all fit naturally on the coast. Floating yoga and sound healing add something guests rarely try at home.',
          'Keep a few hours free each day. On the Red Sea, rest is part of the programme.',
        ],
        link: { href: '/experiences', label: 'See the experiences we offer' },
      },
      {
        id: 'who',
        heading: 'Who is a Red Sea retreat for?',
        paragraphs: [
          'The coast suits yoga, pilates, breathwork and mindfulness retreats, luxury wellness groups and corporate wellbeing programmes. It also suits first-time hosts, because the resorts make the days simple to run.',
        ],
      },
      {
        id: 'plan',
        heading: 'How does Nefertiti plan a Red Sea retreat?',
        paragraphs: [
          'We help you choose the right town and venue, design the daily rhythm, arrange the experiences and handle transfers and on-site coordination, from airport to airport. You focus on your guests and your teaching.',
        ],
        link: { href: '/pre-call', label: 'Book a discovery call' },
      },
    ],
  },
  it: {
    metaTitle: 'Ritiri di benessere e mindfulness sul Mar Rosso | Nefertiti',
    metaDescription: 'Organizzare un ritiro di benessere, yoga o mindfulness sul Mar Rosso: El Gouna, Hurghada, Soma Bay, Marsa Alam, Sharm El Sheikh e Dahab a confronto.',
    title: 'Ritiri di benessere e mindfulness sul Mar Rosso',
    eyebrow: 'Journal',
    updatedLabel: '13 dicembre 2026',
    published: '2026-12-13',
    intro: 'Il Mar Rosso è uno dei luoghi più semplici in Egitto per un ritiro di benessere: acqua calda, lunghe giornate di sole e resort tranquilli con spazio per la pratica. Questa guida aiuta i leader di ritiri a scegliere il tratto di costa giusto e a pianificare le giornate.',
    sections: [
      {
        id: 'why',
        heading: 'Perché scegliere il Mar Rosso per un ritiro di benessere?',
        paragraphs: [
          'Il Mar Rosso dà al ritiro un ritmo naturale: pratica all\'alba, giornate lente sull\'acqua e serate tranquille. I resort lungo la costa offrono spazi per yoga e meditazione, spa e ambienti adatti ai gruppi, così gli ospiti riposano mentre tu insegni.',
          'Funziona inoltre per buona parte dell\'anno, ed è quindi una scelta flessibile per chi organizza più ritiri.',
        ],
        link: { href: '/destinations/red-sea', label: 'Scopri il Mar Rosso' },
      },
      {
        id: 'where',
        heading: 'Quale tratto di costa del Mar Rosso scegliere?',
        paragraphs: [
          'El Gouna, Hurghada e Soma Bay offrono un\'ampia scelta di resort e un accesso facile. Marsa Alam è più tranquilla e vicina a barriere coralline incontaminate. Sul lato del Sinai, Sharm El Sheikh offre resort e mare, mentre Dahab ha un\'atmosfera rilassata e bohémien vicino alle montagne.',
          'Scegli in base allo spirito del ritiro: comfort curato, natura silenziosa o l\'atmosfera di un villaggio rilassato.',
        ],
        link: { href: '/destinations', label: 'Scopri tutte le destinazioni' },
      },
      {
        id: 'when',
        heading: 'Qual è il periodo migliore per un ritiro sul Mar Rosso?',
        paragraphs: [
          'I ritiri sul Mar Rosso si svolgono tutto l\'anno, con il clima più piacevole da marzo a maggio e da settembre a novembre. In estate, pianifica la pratica al mattino presto e nel tardo pomeriggio, lasciando la parte centrale della giornata al riposo e al mare.',
        ],
      },
      {
        id: 'practice',
        heading: 'Cosa può includere un ritiro di mindfulness sul Mar Rosso?',
        paragraphs: [
          'Yoga e movimento in spiaggia, meditazione e respiro, sessioni al tramonto, giornate in barca private, spa e attività sul mare e sulla barriera corallina si inseriscono in modo naturale sulla costa. Floating yoga e sound healing aggiungono qualcosa che gli ospiti raramente provano a casa.',
          'Lascia qualche ora libera ogni giorno. Sul Mar Rosso, il riposo fa parte del programma.',
        ],
        link: { href: '/experiences', label: 'Scopri le esperienze che proponiamo' },
      },
      {
        id: 'who',
        heading: 'Per chi è un ritiro sul Mar Rosso?',
        paragraphs: [
          'La costa è adatta a ritiri di yoga, pilates, respiro e mindfulness, a gruppi di luxury wellness e a programmi di benessere aziendale. È adatta anche a chi organizza il suo primo ritiro, perché i resort rendono le giornate semplici da gestire.',
        ],
      },
      {
        id: 'plan',
        heading: 'Come organizza Nefertiti un ritiro sul Mar Rosso?',
        paragraphs: [
          'Ti aiutiamo a scegliere la località e la struttura giuste, a progettare il ritmo delle giornate, a organizzare le esperienze e a gestire trasferimenti e coordinamento sul posto, dall\'aeroporto all\'aeroporto. Tu ti concentri sui tuoi ospiti e sull\'insegnamento.',
        ],
        link: { href: '/pre-call', label: 'Prenota una call conoscitiva' },
      },
    ],
  },
}

const bestTime: Record<Locale, Article> = {
  en: {
    metaTitle: 'The Best Time of Year for a Retreat in Egypt | Nefertiti Retreats',
    metaDescription: 'When to hold a yoga or wellness retreat in Egypt, destination by destination: Cairo, the Red Sea, Luxor, Aswan, Siwa and the desert.',
    title: 'The best time of year for a retreat in Egypt',
    eyebrow: 'Journal',
    updatedLabel: '13 December 2026',
    published: '2026-12-13',
    intro: 'Egypt is a year-round destination, but the right season depends on where your retreat takes place. This guide gives retreat leaders a simple view of when each destination is at its best.',
    sections: [
      {
        id: 'overall',
        heading: 'When is the best time for a retreat in Egypt?',
        paragraphs: [
          'For most of Egypt, the best time for a retreat is from October to April, when days are warm and comfortable for outdoor practice. The Red Sea works year-round, with its most pleasant weather from March to May and from September to November.',
        ],
      },
      {
        id: 'cairo',
        heading: 'When should you visit Cairo and Giza?',
        paragraphs: [
          'October to April is the best time for a retreat in Cairo and Giza. Mornings near the Pyramids are cool enough for sunrise practice, and the city is comfortable for cultural visits during the day.',
        ],
        link: { href: '/destinations/cairo', label: 'Explore Cairo and Giza' },
      },
      {
        id: 'red-sea',
        heading: 'When is the Red Sea at its best?',
        paragraphs: [
          'The Red Sea welcomes retreats all year, with peak seasons from March to May and from September to November. Summer retreats work well with practice early in the morning and late in the day.',
        ],
        link: { href: '/destinations/red-sea', label: 'Explore the Red Sea' },
      },
      {
        id: 'nile',
        heading: 'When should you plan a retreat in Luxor or Aswan?',
        paragraphs: [
          'October to April is the time for Luxor and Aswan. Upper Egypt gets very hot in summer, so the cooler months are best for temple meditations, yoga overlooking the Nile and sunset sessions on the river.',
        ],
        link: { href: '/destinations/luxor', label: 'Explore Luxor' },
      },
      {
        id: 'desert',
        heading: 'When is the desert or Siwa best for a retreat?',
        paragraphs: [
          'Plan desert and Siwa retreats from October to April. Days are pleasant for excursions and natural springs, and the nights are ideal for stargazing and ceremonies. Pack warm layers, because desert nights can be cold in winter.',
        ],
        link: { href: '/destinations/siwa', label: 'Explore Siwa Oasis' },
      },
      {
        id: 'also',
        heading: 'What else should you check before choosing dates?',
        paragraphs: [
          'Check school holidays and major festivals in your guests\' home countries, since they affect flights and availability. Then start planning four to six months ahead, so you can secure the venue before your guests book.',
        ],
        link: { href: '/journal/how-to-plan-a-yoga-retreat-in-egypt', label: 'Read: how to plan a yoga retreat in Egypt' },
      },
    ],
  },
  it: {
    metaTitle: 'Il periodo migliore per un ritiro in Egitto | Nefertiti Retreats',
    metaDescription: 'Quando organizzare un ritiro di yoga o benessere in Egitto, destinazione per destinazione: Cairo, Mar Rosso, Luxor, Assuan, Siwa e il deserto.',
    title: 'Il periodo migliore per un ritiro in Egitto',
    eyebrow: 'Journal',
    updatedLabel: '13 dicembre 2026',
    published: '2026-12-13',
    intro: 'L\'Egitto è una destinazione per tutto l\'anno, ma la stagione giusta dipende da dove si svolge il tuo ritiro. Questa guida offre ai leader di ritiri una visione semplice di quando ogni destinazione dà il meglio di sé.',
    sections: [
      {
        id: 'overall',
        heading: 'Qual è il periodo migliore per un ritiro in Egitto?',
        paragraphs: [
          'Per gran parte dell\'Egitto, il periodo migliore per un ritiro va da ottobre ad aprile, quando le giornate sono calde e piacevoli per la pratica all\'aperto. Il Mar Rosso funziona tutto l\'anno, con il clima più piacevole da marzo a maggio e da settembre a novembre.',
        ],
      },
      {
        id: 'cairo',
        heading: 'Quando andare al Cairo e a Giza?',
        paragraphs: [
          'Da ottobre ad aprile è il periodo migliore per un ritiro al Cairo e a Giza. Le mattine vicino alle Piramidi sono abbastanza fresche per la pratica all\'alba e durante il giorno la città è piacevole per le visite culturali.',
        ],
        link: { href: '/destinations/cairo', label: 'Scopri il Cairo e Giza' },
      },
      {
        id: 'red-sea',
        heading: 'Quando il Mar Rosso dà il meglio di sé?',
        paragraphs: [
          'Il Mar Rosso accoglie ritiri tutto l\'anno, con alta stagione da marzo a maggio e da settembre a novembre. I ritiri estivi funzionano bene con la pratica al mattino presto e a fine giornata.',
        ],
        link: { href: '/destinations/red-sea', label: 'Scopri il Mar Rosso' },
      },
      {
        id: 'nile',
        heading: 'Quando organizzare un ritiro a Luxor o ad Assuan?',
        paragraphs: [
          'Da ottobre ad aprile è il periodo per Luxor e Assuan. In estate l\'Alto Egitto è molto caldo, quindi i mesi più freschi sono i migliori per meditazioni nei templi, yoga con vista sul Nilo e sessioni al tramonto sul fiume.',
        ],
        link: { href: '/destinations/luxor', label: 'Scopri Luxor' },
      },
      {
        id: 'desert',
        heading: 'Quando il deserto o Siwa sono ideali per un ritiro?',
        paragraphs: [
          'Pianifica i ritiri nel deserto e a Siwa da ottobre ad aprile. Le giornate sono piacevoli per escursioni e sorgenti naturali e le notti sono ideali per osservare le stelle e per le cerimonie. Porta strati caldi, perché in inverno le notti nel deserto possono essere fredde.',
        ],
        link: { href: '/destinations/siwa', label: 'Scopri l\'oasi di Siwa' },
      },
      {
        id: 'also',
        heading: 'Cos\'altro verificare prima di scegliere le date?',
        paragraphs: [
          'Controlla le vacanze scolastiche e le grandi festività nei Paesi di provenienza dei tuoi ospiti, perché influenzano voli e disponibilità. Poi inizia a pianificare da quattro a sei mesi prima, così puoi assicurarti la location prima che gli ospiti prenotino.',
        ],
        link: { href: '/journal/how-to-plan-a-yoga-retreat-in-egypt', label: 'Leggi: come organizzare un ritiro yoga in Egitto' },
      },
    ],
  },
}

const whyEgypt: Record<Locale, Article> = {
  en: {
    metaTitle: 'Why Host Your Retreat in Egypt? A Guide for Retreat Leaders | Nefertiti',
    metaDescription: 'Why yoga teachers, coaches and companies choose Egypt for wellness retreats: varied destinations, meaningful experiences and full support on the ground.',
    title: 'Why host your retreat in Egypt?',
    eyebrow: 'Journal',
    updatedLabel: '13 December 2026',
    published: '2026-12-13',
    intro: 'Retreat leaders choose Egypt because it offers something rare: the sea, the desert, the Nile and the Pyramids in one country, with experiences your guests will never forget. Here is what to know before you decide.',
    sections: [
      {
        id: 'why',
        heading: 'Why are more retreats being held in Egypt?',
        paragraphs: [
          'Egypt combines very different landscapes in one trip, a long history that gives each day meaning, and a warm climate for much of the year. A single retreat can move from sunrise yoga by the Pyramids to quiet days on the Red Sea or nights under the desert sky.',
        ],
      },
      {
        id: 'where',
        heading: 'Where in Egypt can you hold a retreat?',
        paragraphs: [
          'The main retreat destinations are Cairo and Giza, the Red Sea coast, Luxor and Aswan on the Nile, Siwa Oasis, the White Desert, Fayoum, Dahab and South Sinai, Marsa Alam, Sharm El Sheikh, Soma Bay and the North Coast. Many retreats combine two of them.',
        ],
        link: { href: '/destinations', label: 'Explore our destinations' },
      },
      {
        id: 'types',
        heading: 'What kinds of retreats work well in Egypt?',
        paragraphs: [
          'Yoga, meditation, breathwork and sound healing retreats, women\'s circles, coaching intensives, leadership retreats and corporate wellbeing programmes all work well in Egypt. Each destination suits some formats better than others, which is why the place is chosen around your concept.',
        ],
        link: { href: '/journal/corporate-wellness-retreats-in-egypt', label: 'Read: corporate wellness retreats in Egypt' },
      },
      {
        id: 'experiences',
        heading: 'What experiences make a retreat in Egypt special?',
        paragraphs: [
          'Sunrise yoga beside the Pyramids, felucca sails on the Nile at sunset, hammam rituals, desert breathwork, sound healing and floating yoga are some of the moments that make guests feel the place, not just visit it.',
        ],
        link: { href: '/experiences', label: 'See the experiences we offer' },
      },
      {
        id: 'support',
        heading: 'Do you need a local partner to run a retreat in Egypt?',
        paragraphs: [
          'A local retreat producer makes the difference between a stressful trip and a calm one. One team handles venues, partners, transport, experiences and on-site coordination, from airport to airport, so you can focus on your guests.',
        ],
        link: { href: '/services', label: 'See our services' },
      },
      {
        id: 'start',
        heading: 'How do you start planning a retreat in Egypt?',
        paragraphs: [
          'Start with your concept, your group and your preferred dates, then choose the destination and season. When you are ready, share your vision in our pre-call form and we will plan a discovery call with you.',
        ],
        link: { href: '/pre-call', label: 'Book a discovery call' },
      },
    ],
  },
  it: {
    metaTitle: 'Perché organizzare il tuo ritiro in Egitto? La guida | Nefertiti',
    metaDescription: 'Perché insegnanti di yoga, coach e aziende scelgono l\'Egitto per i ritiri di benessere: destinazioni varie, esperienze significative e supporto completo sul posto.',
    title: 'Perché organizzare il tuo ritiro in Egitto?',
    eyebrow: 'Journal',
    updatedLabel: '13 dicembre 2026',
    published: '2026-12-13',
    intro: 'I leader di ritiri scelgono l\'Egitto perché offre qualcosa di raro: il mare, il deserto, il Nilo e le Piramidi in un solo Paese, con esperienze che i tuoi ospiti non dimenticheranno. Ecco cosa sapere prima di decidere.',
    sections: [
      {
        id: 'why',
        heading: 'Perché sempre più ritiri si svolgono in Egitto?',
        paragraphs: [
          'L\'Egitto unisce paesaggi molto diversi in un solo viaggio, una lunga storia che dà significato a ogni giornata e un clima caldo per gran parte dell\'anno. Un solo ritiro può passare dallo yoga all\'alba davanti alle Piramidi a giornate tranquille sul Mar Rosso o a notti sotto il cielo del deserto.',
        ],
      },
      {
        id: 'where',
        heading: 'Dove si può organizzare un ritiro in Egitto?',
        paragraphs: [
          'Le principali destinazioni per i ritiri sono il Cairo e Giza, la costa del Mar Rosso, Luxor e Assuan sul Nilo, l\'oasi di Siwa, il Deserto Bianco, il Fayoum, Dahab e il Sinai del Sud, Marsa Alam, Sharm El Sheikh, Soma Bay e la Costa Nord. Molti ritiri ne uniscono due.',
        ],
        link: { href: '/destinations', label: 'Scopri le nostre destinazioni' },
      },
      {
        id: 'types',
        heading: 'Quali tipi di ritiro funzionano bene in Egitto?',
        paragraphs: [
          'Ritiri di yoga, meditazione, respiro e sound healing, cerchi di donne, intensivi di coaching, ritiri di leadership e programmi di benessere aziendale funzionano bene in Egitto. Ogni destinazione si adatta meglio ad alcuni formati, per questo il luogo si sceglie attorno al tuo concept.',
        ],
        link: { href: '/journal/corporate-wellness-retreats-in-egypt', label: 'Leggi: ritiri aziendali di benessere in Egitto' },
      },
      {
        id: 'experiences',
        heading: 'Quali esperienze rendono speciale un ritiro in Egitto?',
        paragraphs: [
          'Yoga all\'alba accanto alle Piramidi, felucca sul Nilo al tramonto, rituali di hammam, respiro nel deserto, sound healing e floating yoga sono alcuni dei momenti che fanno vivere il luogo agli ospiti, non solo visitarlo.',
        ],
        link: { href: '/experiences', label: 'Scopri le esperienze che proponiamo' },
      },
      {
        id: 'support',
        heading: 'Serve un partner locale per un ritiro in Egitto?',
        paragraphs: [
          'Un produttore di ritiri locale fa la differenza tra un viaggio stressante e uno sereno. Un solo team gestisce location, partner, trasporti, esperienze e coordinamento sul posto, dall\'aeroporto all\'aeroporto, così tu puoi concentrarti sui tuoi ospiti.',
        ],
        link: { href: '/services', label: 'Scopri i nostri servizi' },
      },
      {
        id: 'start',
        heading: 'Come iniziare a pianificare un ritiro in Egitto?',
        paragraphs: [
          'Parti dal concept, dal gruppo e dalle date preferite, poi scegli destinazione e stagione. Quando sei pronto, condividi la tua visione nel nostro modulo pre-call e organizzeremo con te una call conoscitiva.',
        ],
        link: { href: '/pre-call', label: 'Prenota una call conoscitiva' },
      },
    ],
  },
}

const meditationRetreats: Record<Locale, Article> = {
  en: {
    metaTitle: 'Meditation Retreats in Egypt: Desert and Red Sea | Nefertiti',
    metaDescription: 'How to plan a meditation retreat in Egypt: desert, Siwa, the Red Sea or the Nile, the daily rhythm, the best season and what to prepare.',
    title: 'Meditation retreats in Egypt',
    eyebrow: 'Journal',
    updatedLabel: '22 December 2026',
    published: '2026-12-22',
    intro: 'A meditation retreat needs quiet, space and a gentle rhythm. Egypt offers several very different settings for that. This guide is for meditation, yoga and breathwork teachers choosing where and how to hold a retreat.',
    sections: [
      {
        id: 'where',
        heading: 'Where can you hold a meditation retreat in Egypt?',
        paragraphs: [
          'The desert and Siwa suit silent and inward retreats, with open horizons and clear night skies. The Red Sea suits groups who want stillness with warm water and easy comfort. Luxor and Aswan add the calm of the Nile and the atmosphere of ancient places.',
          'Choose the setting by the kind of quiet your guests need.',
        ],
        link: { href: '/destinations', label: 'Explore our destinations' },
      },
      {
        id: 'red-sea',
        heading: 'Is the Red Sea good for a meditation retreat?',
        paragraphs: [
          'Yes. Sunrise sits by the water, slow days and quiet evenings give a natural structure to practice. Look for a venue with a calm, shaded or indoor practice space away from busy areas.',
        ],
        link: { href: '/destinations/red-sea', label: 'Explore the Red Sea' },
      },
      {
        id: 'day',
        heading: 'What does a day on a meditation retreat look like?',
        paragraphs: [
          'A simple rhythm works well: meditation at sunrise, breakfast, a longer morning practice, free time through the middle of the day, then a sunset sit or sound healing in the evening.',
          'Leave real gaps in the programme. Silence and rest are part of the practice.',
        ],
        link: { href: '/experiences', label: 'See our experiences' },
      },
      {
        id: 'when',
        heading: 'When is the best time for a meditation retreat in Egypt?',
        paragraphs: [
          'October to April is the most comfortable time for outdoor practice in most of Egypt. In summer, choose the Red Sea and practise early and late in the day. Desert nights can be cold in winter, so ask guests to bring warm layers.',
        ],
        link: { href: '/journal/best-time-for-a-retreat-in-egypt', label: 'Read: the best time of year for a retreat' },
      },
      {
        id: 'prepare',
        heading: 'What should you decide before booking?',
        paragraphs: [
          'Define your group size, the length of the stay, how much silence you want and the level of comfort your guests expect. Then share your dates with us so we can check venues and partners.',
        ],
        link: { href: '/pre-call', label: 'Book a discovery call' },
      },
    ],
  },
  it: {
    metaTitle: 'Ritiri di meditazione in Egitto: deserto e Mar Rosso | Nefertiti',
    metaDescription: 'Come organizzare un ritiro di meditazione in Egitto: deserto, Siwa, Mar Rosso o Nilo, il ritmo delle giornate, la stagione migliore e cosa preparare.',
    title: 'Ritiri di meditazione in Egitto',
    eyebrow: 'Journal',
    updatedLabel: '22 dicembre 2026',
    published: '2026-12-22',
    intro: 'Un ritiro di meditazione ha bisogno di quiete, spazio e un ritmo dolce. L\'Egitto offre ambienti molto diversi per tutto questo. Questa guida è pensata per insegnanti di meditazione, yoga e respiro che stanno scegliendo dove e come organizzare un ritiro.',
    sections: [
      {
        id: 'where',
        heading: 'Dove organizzare un ritiro di meditazione in Egitto?',
        paragraphs: [
          'Il deserto e Siwa sono adatti ai ritiri silenziosi e introspettivi, con orizzonti aperti e cieli limpidi di notte. Il Mar Rosso è adatto ai gruppi che cercano quiete con acqua calda e comfort. Luxor e Assuan aggiungono la calma del Nilo e l\'atmosfera dei luoghi antichi.',
          'Scegli in base al tipo di silenzio di cui hanno bisogno i tuoi ospiti.',
        ],
        link: { href: '/destinations', label: 'Scopri le nostre destinazioni' },
      },
      {
        id: 'red-sea',
        heading: 'Il Mar Rosso è adatto a un ritiro di meditazione?',
        paragraphs: [
          'Sì. La pratica all\'alba vicino all\'acqua, le giornate lente e le serate tranquille danno una struttura naturale. Cerca una struttura con uno spazio per la pratica silenzioso, ombreggiato o al chiuso, lontano dalle zone affollate.',
        ],
        link: { href: '/destinations/red-sea', label: 'Scopri il Mar Rosso' },
      },
      {
        id: 'day',
        heading: 'Com’è una giornata in un ritiro di meditazione?',
        paragraphs: [
          'Funziona un ritmo semplice: meditazione all\'alba, colazione, una pratica più lunga al mattino, tempo libero nelle ore centrali, poi una seduta al tramonto o un bagno sonoro la sera.',
          'Lascia vere pause nel programma. Silenzio e riposo fanno parte della pratica.',
        ],
        link: { href: '/experiences', label: 'Scopri le nostre esperienze' },
      },
      {
        id: 'when',
        heading: 'Qual è il periodo migliore per un ritiro di meditazione in Egitto?',
        paragraphs: [
          'Da ottobre ad aprile è il periodo più confortevole per praticare all\'aperto nella maggior parte dell\'Egitto. In estate scegli il Mar Rosso e pratica al mattino presto e a fine giornata. In inverno le notti nel deserto possono essere fredde, quindi chiedi agli ospiti di portare strati caldi.',
        ],
        link: { href: '/journal/best-time-for-a-retreat-in-egypt', label: 'Leggi: il periodo migliore per un ritiro' },
      },
      {
        id: 'prepare',
        heading: 'Cosa decidere prima di prenotare?',
        paragraphs: [
          'Definisci la dimensione del gruppo, la durata del soggiorno, quanto silenzio desideri e il livello di comfort che si aspettano i tuoi ospiti. Poi condividi con noi le date, così verifichiamo strutture e partner.',
        ],
        link: { href: '/pre-call', label: 'Prenota una call conoscitiva' },
      },
    ],
  },
}

export const moreArticles: Record<string, Record<Locale, Article>> = {
  'corporate-wellness-retreats-in-egypt': corporateRetreats,
  'wellness-and-mindfulness-retreats-on-the-red-sea': redSeaRetreats,
  'best-time-for-a-retreat-in-egypt': bestTime,
  'why-host-your-retreat-in-egypt': whyEgypt,
  'meditation-retreats-in-egypt': meditationRetreats,
}
