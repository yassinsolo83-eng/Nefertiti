import { defineField, defineType } from 'sanity'

// One single document holding the fixed images of each page.
// Any field left empty keeps the site's original image.
const img = (name: string, title: string, group: string, description?: string) =>
  defineField({
    name,
    title,
    type: 'image',
    group,
    options: { hotspot: true },
    description: description || 'Leave empty to keep the original image.',
  })

export const pageImages = defineType({
  name: 'pageImages',
  title: 'Page Images',
  type: 'document',
  groups: [
    { name: 'about', title: 'About', default: true },
    { name: 'services', title: 'Services' },
    { name: 'experiences', title: 'Experiences' },
    { name: 'howItWorks', title: 'How It Works' },
    { name: 'retreats', title: 'Retreats' },
    { name: 'contact', title: 'Contact' },
  ],
  fields: [
    // Not shown any more: the About page opens with its title. Kept so the stored image stays valid.
    { ...img('aboutHero', 'About — Top banner', 'about'), hidden: true },
    img('founderPhoto', 'About — Founder photo', 'about'),
    ...[2, 3, 4, 5].map((n) =>
      img(`aboutPhoto${n}`, `About — Chapter ${n} photo`, 'about', 'Photo beside this chapter of the founder story. Leave empty to show the chapter without a photo.'),
    ),
    img('servicesHero', 'Services — Top banner', 'services', 'Wide image at the top of the Services page. Tier images are edited in Service Tiers.'),
    img('experiencesHero', 'Experiences — Top banner', 'experiences', 'Wide image at the top of the Experiences page. Each experience image is edited in Experiences.'),
    img('howItWorksHero', 'How It Works — Top banner', 'howItWorks', 'Wide image at the top of the How It Works page. Step images are edited in How It Works — Steps.'),
    img('retreatsHero', 'Retreats — Top image', 'retreats'),
    img('contactHero', 'Contact — Top image', 'contact'),
    img('contactSide', 'Contact — Image next to WhatsApp', 'contact'),
    img('contactFaq', 'Contact — Image next to FAQs', 'contact'),
  ],
  preview: {
    prepare: () => ({ title: 'Page Images' }),
  },
})
