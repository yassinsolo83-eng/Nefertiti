'use client'

import { useState } from 'react'
import { useClient } from 'sanity'
import type { Tool } from 'sanity'
import { retreatPhotos } from './retreatPhotos'

const ID = 'retreat-the-space-between-2027'

const day = (n: number, label: string, labelIt: string, title: string, titleIt: string, text: string, textIt: string) => ({
  _type: 'itineraryDay',
  _key: `day-${n}`,
  day: label,
  day_it: labelIt,
  title,
  title_it: titleIt,
  description: text,
  description_it: textIt,
})

const point = (n: number, title: string, titleIt: string, text: string, textIt: string) => ({
  _type: 'retreatPoint',
  _key: `point-${n}`,
  title,
  title_it: titleIt,
  text,
  text_it: textIt,
})

/** Studio tool: creates the retreat with its photos in one click. Never overwrites an existing one. */
function AddRetreat() {
  const client = useClient({ apiVersion: '2025-06-01' })
  const [running, setRunning] = useState(false)
  const [status, setStatus] = useState('')

  async function photo(key: keyof typeof retreatPhotos) {
    const res = await fetch(`/api/import-image?photo=${key}`)
    if (!res.ok) throw new Error(`Could not load the "${key}" photo`)
    const asset = await client.assets.upload('image', await res.blob(), { filename: `space-between-${key}` })
    return { _type: 'image', asset: { _type: 'reference', _ref: asset._id } }
  }

  async function run() {
    setRunning(true)
    try {
      const exists = await client.fetch<number>('count(*[_id in [$id, "drafts." + $id]])', { id: ID })
      if (exists) {
        setStatus('This retreat is already in the Studio. Edit it under Retreats.')
        return
      }
      setStatus('Uploading the photos...')

      const guest = async (
        key: 'amina' | 'margreet' | 'nourhan' | 'maryam' | 'omran',
        name: string,
        role: string,
        roleIt: string,
        url: string,
      ) => ({ _type: 'retreatHost', _key: key, name, role, role_it: roleIt, url, photo: await photo(key) })

      const hosts = [
        {
          _type: 'retreatHost',
          _key: 'elisa',
          lead: true,
          name: 'Elisa Papi',
          role: 'Founder, The Inner Meridian',
          role_it: 'Fondatrice, The Inner Meridian',
          bio: 'A mentor and intercultural coach based in Switzerland, Elisa holds the Swiss Federal Diploma in Business Mentoring and is a certified SCA coach. Her own life across cultures shapes the way she guides this journey.',
          bio_it: 'Mentore e coach interculturale con base in Svizzera, Elisa ha il diploma federale svizzero in business mentoring ed è coach certificata SCA. La sua vita tra culture diverse ispira il modo in cui guida questo viaggio.',
          url: 'https://www.theinnermeridian.com/retreats',
          photo: await photo('elisa'),
        },
        await guest('amina', 'Amina Diab', 'Existential Therapist · Egypt, UK', 'Terapeuta esistenziale · Egitto, Regno Unito', 'https://www.instagram.com/aminadiab/'),
        await guest('margreet', 'Margreet Magdy', 'Ecosystem Strategist, Founder of You Are Seen · Egypt', 'Ecosystem strategist, fondatrice di You Are Seen · Egitto', 'https://www.instagram.com/youareseeninitiative/'),
        await guest('nourhan', 'Nourhan Maher', 'ICF Certified Positive Psychology and Embodiment Coach · Egypt', 'Coach ICF di psicologia positiva ed embodiment · Egitto', 'https://www.instagram.com/nourhanmaher_wellbeing/'),
        await guest('maryam', 'Maryam Javaid', 'TEDx Speaker, Intergenerational Healing · UK', 'TEDx speaker, guarigione intergenerazionale · Regno Unito', 'https://www.instagram.com/blackandbrownparenting/'),
        await guest('omran', 'Omran', 'Cultural Tour Guide, Cairo by Omran · Egypt', 'Guida culturale, Cairo by Omran · Egitto', 'https://www.facebook.com/CairobyOmran/'),
      ]

      await client.createIfNotExists({
        _id: ID,
        _type: 'retreat',
        title: 'The Space Between',
        slug: { _type: 'slug', current: 'the-space-between-fayoum' },
        status: 'open',
        startDate: '2027-04-29',
        endDate: '2027-05-03',
        destination: { _type: 'reference', _ref: 'dest-fayoum' },
        coverImage: await photo('cover'),
        summary: 'Five days in Fayoum for a small group of 20, where international and local participants meet as equals. Hosted by Elisa Papi with Nefertiti Retreats.',
        summary_it: 'Cinque giorni nel Fayoum per un piccolo gruppo di 20 persone, dove partecipanti internazionali e locali si incontrano alla pari. Con Elisa Papi e Nefertiti Retreats.',
        description: 'Some of the most meaningful journeys begin between one world and another. The Space Between is an intimate retreat in the oasis of Fayoum, created by The Inner Meridian with Nefertiti Retreats as its partner in Egypt.\n\nThrough intercultural coaching, embodied practices, cultural discovery and guest contributions, we explore identity, belonging and what becomes possible when different worlds meet.',
        description_it: 'Alcuni dei viaggi più significativi iniziano tra un mondo e l’altro. The Space Between è un ritiro raccolto nell’oasi del Fayoum, ideato da The Inner Meridian con Nefertiti Retreats come partner in Egitto.\n\nAttraverso coaching interculturale, pratiche corporee, scoperta culturale e contributi degli ospiti, esploriamo identità, appartenenza e ciò che diventa possibile quando mondi diversi si incontrano.',
        highlights: ['A group of 20', 'Lake Qarun at sunset', 'Giza Pyramids', 'Intercultural coaching', 'Embodied practices'],
        highlights_it: ['Un gruppo di 20 persone', 'Tramonto sul lago Qarun', 'Piramidi di Giza', 'Coaching interculturale', 'Pratiche corporee'],
        points: [
          point(1, 'Connection over consumption', 'Più incontri, meno consumo', 'People from different cultures come together as equals, with room for mutual learning and real connection.', 'Persone di culture diverse si incontrano alla pari, con spazio per imparare insieme e creare legami veri.'),
          point(2, 'Four dimensions of connection', 'Connessione su quattro livelli', 'Coaching, embodied practices, cultural discovery and meaningful encounters.', 'Coaching, pratiche corporee, scoperta culturale e incontri significativi.'),
          point(3, 'A shared journey, your own path', 'Un viaggio condiviso, il tuo percorso', 'Personal reflection and collective discovery, so each person finds their own meaning.', 'Riflessione personale e scoperta collettiva, perché ognuno trovi il proprio significato.'),
          point(4, 'Egypt as a space for discovery', 'L’Egitto come spazio di scoperta', 'From the quiet of Fayoum to the grandeur of the Giza Pyramids.', 'Dalla quiete del Fayoum alla grandezza delle Piramidi di Giza.'),
        ],
        itinerary: [
          day(1, 'Day 1 · Thu 29 April', 'Giorno 1 · Gio 29 aprile', 'The Space to Arrive', 'Lo spazio per arrivare',
            'Arriving in Fayoum, settling in and getting to know one another. A guided meditation to arrive fully and set intentions.',
            'Arriviamo nel Fayoum, ci sistemiamo e ci conosciamo. Una meditazione guidata per essere presenti e definire le intenzioni.'),
          day(2, 'Day 2 · Fri 30 April', 'Giorno 2 · Ven 30 aprile', 'The Space Within', 'Lo spazio dentro di noi',
            'Identity, belonging, visibility and the expectations that shape us, through intercultural coaching and shared reflection.\nWith Elisa Papi, Amina Diab and Margreet Magdy.',
            'Identità, appartenenza, visibilità e le aspettative che ci plasmano, con coaching interculturale e riflessione condivisa.\nCon Elisa Papi, Amina Diab e Margreet Magdy.'),
          day(3, 'Day 3 · Sat 1 May', 'Giorno 3 · Sab 1 maggio', 'The Space Around Us', 'Lo spazio intorno a noi',
            'Embodied practices, then an afternoon at Lake Qarun with a boat trip and sunset.\nWith Nourhan Maher.',
            'Pratiche corporee, poi un pomeriggio al lago Qarun con gita in barca e tramonto.\nCon Nourhan Maher.'),
          day(4, 'Day 4 · Sun 2 May', 'Giorno 4 · Dom 2 maggio', 'The Space Beyond Ourselves', 'Lo spazio oltre noi stessi',
            'A guided visit to the Giza Pyramids, intergenerational reflections and a closing dinner by the lake.\nWith Omran and Maryam Javaid.',
            'Visita guidata alle Piramidi di Giza, riflessioni intergenerazionali e cena conclusiva sul lago.\nCon Omran e Maryam Javaid.'),
          day(5, 'Day 5 · Mon 3 May', 'Giorno 5 · Lun 3 maggio', 'The Space We Create', 'Lo spazio che creiamo',
            'A closing reflection on ourselves and the person beside us, and an intention for life after the retreat.',
            'Una riflessione finale su noi stessi e su chi ci sta accanto, e un’intenzione per la vita dopo il ritiro.'),
        ],
        hosts,
        venueName: 'Kom El Dikka AgriLodge',
        venueText: 'Our home is a working organic farm above Tunis Village, looking over Lake Qarun. Earthen architecture, olive trees and open gardens give the group room to slow down and be together.',
        venueText_it: 'La nostra casa è un’azienda agricola biologica sopra il villaggio di Tunis, affacciata sul lago Qarun. Architettura in terra, ulivi e giardini aperti lasciano al gruppo il tempo di rallentare e stare insieme.',
        venueImage: await photo('venue'),
        quote: 'The space between worlds is not an emptiness. It is a place of possibility.',
        quote_it: 'Lo spazio tra i mondi non è un vuoto. È un luogo di possibilità.',
      })
      setStatus('Done. The retreat is published and will appear on the site within 5 minutes.')
    } catch (e) {
      setStatus(`Something went wrong: ${e instanceof Error ? e.message : String(e)}`)
    } finally {
      setRunning(false)
    }
  }

  return (
    <div style={{ padding: 32, maxWidth: 560, fontFamily: 'inherit' }}>
      <h2>Add the retreat: The Space Between</h2>
      <p>Creates the retreat with its programme, people, venue and photos, and publishes it on the website.</p>
      <button type="button" onClick={run} disabled={running} style={{ padding: '10px 18px', cursor: 'pointer' }}>
        {running ? 'Working...' : 'Publish this retreat'}
      </button>
      <p role="status">{status}</p>
    </div>
  )
}

export const addRetreatTool: Tool = {
  name: 'add-retreat',
  title: 'Add The Space Between',
  component: AddRetreat,
}
