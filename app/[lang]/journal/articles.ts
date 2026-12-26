import type { Locale } from '@/lib/i18n'
import { moreArticles } from './articles-more'
import { firstRetreat } from './first-retreat'

type Section = { id: string; heading: string; paragraphs: string[]; bullets?: string[]; afterList?: string[]; link?: { href: string; label: string } }
export type Article = {
  metaTitle: string
  metaDescription: string
  title: string
  eyebrow: string
  updatedLabel: string
  published: string
  modified?: string
  intro: string
  lead?: string[]
  sections: Section[]
}

const yogaRetreatEgypt: Record<Locale, Article> = {
  en: {
    metaTitle: 'How to Plan a Yoga Retreat in Egypt | Nefertiti Retreats',
    metaDescription: 'A practical guide for yoga teachers, coaches and wellness leaders on planning a retreat in Egypt: destination, season, venue, logistics and timeline.',
    title: 'How to plan a yoga retreat in Egypt',
    eyebrow: 'Journal',
    updatedLabel: '2 December 2026',
    published: '2026-12-02',
    intro: 'Egypt offers the Red Sea, the desert, the Nile and the Pyramids in one country. This guide walks yoga teachers, coaches and wellness leaders through the decisions that shape a successful retreat, in the order we usually make them.',
    sections: [
      {
        id: 'concept',
        heading: 'Start with your concept and your group',
        paragraphs: [
          'Before you look at venues, define who the retreat is for and how you want your guests to feel. A gentle week of yoga and breathwork, a corporate wellbeing programme and a coaching intensive each need a different rhythm, room setup and pace.',
          'Decide the group size, the length of the stay and the level of comfort your guests expect. These three answers shape almost every choice that follows.',
        ],
      },
      {
        id: 'destination',
        heading: 'Choose the right destination',
        paragraphs: [
          'The Red Sea suits retreats built around the sea, sunrise practice and slow days. The desert and Siwa suit silence, stargazing and deep reset. Cairo and the Pyramids add history and culture, and Luxor and Aswan bring the Nile.',
          'Many retreats combine two destinations, for example a few days at the Pyramids followed by a week by the Red Sea, so guests experience more than one side of Egypt.',
        ],
        link: { href: '/destinations', label: 'Explore our destinations' },
      },
      {
        id: 'season',
        heading: 'Pick the best time of year',
        paragraphs: [
          'Autumn, winter and spring are the most comfortable seasons for outdoor practice in most of Egypt. Summers are hot, especially in the desert and in Upper Egypt, so a summer retreat works best by the Red Sea with practice scheduled early and late in the day.',
          'Check school holidays and major festivals in your guests\' home countries as well, because they affect flights and availability.',
        ],
      },
      {
        id: 'venue',
        heading: 'Select the venue and the practice space',
        paragraphs: [
          'Look beyond the room photos. Ask where you will teach, whether the space is quiet, shaded or indoors, how many guests it holds comfortably, and what the food offer is for dietary needs.',
          'A venue that has hosted wellness groups before will understand your schedule, your equipment and your need for calm.',
        ],
      },
      {
        id: 'logistics',
        heading: 'Plan the logistics early',
        paragraphs: [
          'Airport transfers, internal flights or road transfers, group arrival times and local transport all need to be organised before guests book. Ask each guest to check passport validity and visa requirements for their nationality, and to arrange travel insurance.',
          'A single point of contact on the ground makes arrival day, schedule changes and emergencies much easier to handle.',
        ],
      },
      {
        id: 'experiences',
        heading: 'Add experiences that fit your theme',
        paragraphs: [
          'The best retreats include a few experiences that belong to the place: a sunrise session at the Pyramids, a desert evening under the stars, a boat day on the sea or the Nile, or time with local practitioners.',
          'Keep the programme spacious. Guests remember the quality of the pauses as much as the activities.',
        ],
        link: { href: '/experiences', label: 'See our experiences' },
      },
      {
        id: 'timeline',
        heading: 'Build a realistic timeline',
        paragraphs: [
          'We usually recommend starting four to six months before your preferred dates. This leaves time to secure the venue, confirm partners, open bookings and promote the retreat to your community.',
          'Shorter timelines are possible. Tell us your dates and we will say honestly what can be done.',
        ],
      },
      {
        id: 'producer',
        heading: 'Work with a retreat producer in Egypt',
        paragraphs: [
          'A retreat producer handles venues, partners, transport, experiences and on-the-ground coordination so you can focus on your teaching and your guests. Nefertiti Retreats designs, plans and produces retreats in Egypt for yoga teachers, coaches and wellness leaders, from the first idea to the day guests arrive.',
        ],
        link: { href: '/pre-call', label: 'Book a discovery call' },
      },
    ],
  },
  it: {
    metaTitle: 'Come organizzare un ritiro yoga in Egitto | Nefertiti Retreats',
    metaDescription: 'Una guida pratica per insegnanti di yoga, coach e leader del benessere su come organizzare un ritiro in Egitto: destinazione, stagione, location, logistica e tempi.',
    title: 'Come organizzare un ritiro yoga in Egitto',
    eyebrow: 'Journal',
    updatedLabel: '2 dicembre 2026',
    published: '2026-12-02',
    intro: 'L\'Egitto riunisce in un solo Paese il Mar Rosso, il deserto, il Nilo e le Piramidi. Questa guida accompagna insegnanti di yoga, coach e leader del benessere nelle decisioni che rendono riuscito un ritiro, nell\'ordine in cui di solito le prendiamo.',
    sections: [
      {
        id: 'concept',
        heading: 'Parti dal concept e dal tuo gruppo',
        paragraphs: [
          'Prima di guardare le location, definisci per chi è il ritiro e come vuoi che si sentano i tuoi ospiti. Una settimana dolce di yoga e respiro, un programma di benessere aziendale e un intensivo di coaching richiedono ritmi, spazi e andamento diversi.',
          'Decidi la dimensione del gruppo, la durata del soggiorno e il livello di comfort che i tuoi ospiti si aspettano. Queste tre risposte guidano quasi tutte le scelte successive.',
        ],
      },
      {
        id: 'destination',
        heading: 'Scegli la destinazione giusta',
        paragraphs: [
          'Il Mar Rosso è adatto ai ritiri costruiti attorno al mare, alla pratica all\'alba e a giornate lente. Il deserto e Siwa sono ideali per silenzio, cieli stellati e un reset profondo. Il Cairo e le Piramidi aggiungono storia e cultura, mentre Luxor e Assuan portano con sé il Nilo.',
          'Molti ritiri uniscono due destinazioni, per esempio qualche giorno alle Piramidi seguito da una settimana sul Mar Rosso, così gli ospiti scoprono più di un volto dell\'Egitto.',
        ],
        link: { href: '/destinations', label: 'Scopri le nostre destinazioni' },
      },
      {
        id: 'season',
        heading: 'Scegli il periodo migliore dell\'anno',
        paragraphs: [
          'Autunno, inverno e primavera sono le stagioni più confortevoli per praticare all\'aperto nella maggior parte dell\'Egitto. L\'estate è calda, soprattutto nel deserto e nell\'Alto Egitto, quindi un ritiro estivo funziona meglio sul Mar Rosso, con la pratica al mattino presto e a fine giornata.',
          'Controlla anche le vacanze scolastiche e le grandi festività nei Paesi di provenienza dei tuoi ospiti, perché influenzano voli e disponibilità.',
        ],
      },
      {
        id: 'venue',
        heading: 'Seleziona la location e lo spazio per la pratica',
        paragraphs: [
          'Guarda oltre le foto delle camere. Chiedi dove insegnerai, se lo spazio è silenzioso, ombreggiato o al chiuso, quante persone ospita comodamente e quale proposta di cucina esiste per le esigenze alimentari.',
          'Una struttura che ha già ospitato gruppi di benessere comprenderà i tuoi orari, la tua attrezzatura e il bisogno di calma.',
        ],
      },
      {
        id: 'logistics',
        heading: 'Pianifica per tempo la logistica',
        paragraphs: [
          'Trasferimenti aeroportuali, voli interni o trasferimenti su strada, orari di arrivo del gruppo e trasporti locali vanno organizzati prima che gli ospiti prenotino. Chiedi a ogni ospite di verificare la validità del passaporto e i requisiti di visto per la propria nazionalità e di stipulare un\'assicurazione di viaggio.',
          'Un unico referente sul posto rende molto più semplici il giorno di arrivo, i cambi di programma e le emergenze.',
        ],
      },
      {
        id: 'experiences',
        heading: 'Aggiungi esperienze in linea con il tuo tema',
        paragraphs: [
          'I migliori ritiri includono alcune esperienze che appartengono al luogo: una sessione all\'alba alle Piramidi, una serata nel deserto sotto le stelle, una giornata in barca sul mare o sul Nilo, o del tempo con professionisti locali.',
          'Lascia respiro al programma. Gli ospiti ricordano la qualità delle pause tanto quanto le attività.',
        ],
        link: { href: '/experiences', label: 'Scopri le nostre esperienze' },
      },
      {
        id: 'timeline',
        heading: 'Costruisci tempi realistici',
        paragraphs: [
          'Di solito consigliamo di iniziare da quattro a sei mesi prima delle date desiderate. Così c\'è il tempo per assicurarsi la location, confermare i partner, aprire le prenotazioni e promuovere il ritiro alla tua community.',
          'Tempi più brevi sono possibili. Raccontaci le tue date e ti diremo onestamente cosa si può fare.',
        ],
      },
      {
        id: 'producer',
        heading: 'Lavora con un produttore di ritiri in Egitto',
        paragraphs: [
          'Un produttore di ritiri si occupa di location, partner, trasporti, esperienze e coordinamento sul posto, così tu puoi concentrarti sull\'insegnamento e sui tuoi ospiti. Nefertiti Retreats progetta, pianifica e produce ritiri in Egitto per insegnanti di yoga, coach e leader del benessere, dalla prima idea al giorno dell\'arrivo.',
        ],
        link: { href: '/pre-call', label: 'Prenota una call conoscitiva' },
      },
    ],
  },
}

const articles: Record<string, Record<Locale, Article>> = {
  'how-to-plan-a-yoga-retreat-in-egypt': yogaRetreatEgypt,
  ...moreArticles,
  'your-first-retreat-without-stress': firstRetreat,
}

export const articleSlugs = Object.keys(articles)

export function listArticles(locale: Locale) {
  return articleSlugs
    .map((slug) => ({ slug, article: articles[slug][locale] }))
    .sort((a, b) => b.article.published.localeCompare(a.article.published))
}

export function getArticle(slug: string, locale: Locale): Article | null {
  return articles[slug]?.[locale] ?? null
}
