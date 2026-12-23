import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  groups: [
    { name: 'general', title: 'General', default: true },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'whatsappNumber',
      title: 'WhatsApp Number',
      type: 'string',
      group: 'general',
      description: 'Country code + number, digits only — no +, spaces or dashes (e.g. 393314486876).',
      validation: (r) =>
        r.custom<string>((v) => !v || /^\d+$/.test(v) || 'Digits only — remove the +, spaces and dashes.').warning(),
    }),
    defineField({
      name: 'whatsappMessage',
      title: 'WhatsApp Default Message',
      type: 'string',
      group: 'general',
    }),
    defineField({
      name: 'notifyWhatsappNumber',
      title: 'Notifications → WhatsApp Number',
      type: 'string',
      group: 'general',
      description:
        'Form submissions are sent to this WhatsApp number. Country code + number, digits only — no +, spaces or dashes (e.g. 393314486876).',
      validation: (r) =>
        r.custom<string>((v) => !v || /^\d+$/.test(v) || 'Digits only — remove the +, spaces and dashes.').warning(),
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'array',
      group: 'general',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', title: 'Label', type: 'string' },
            { name: 'url', title: 'URL', type: 'url' },
          ],
          preview: {
            select: { title: 'label', subtitle: 'url' },
          },
        },
      ],
    }),
    defineField({
      name: 'menuItems',
      title: 'Menu (side menu, footer and search)',
      type: 'array',
      group: 'general',
      description: 'Rename, reorder, add or remove menu links. Leave the list empty to keep the original menu.',
      of: [
        {
          type: 'object',
          name: 'menuItem',
          fields: [
            { name: 'label', title: 'Text', type: 'string', validation: (r: any) => r.required() },
            {
              name: 'page',
              title: 'Opens',
              type: 'string',
              validation: (r: any) => r.required(),
              options: {
                list: [
                  { title: 'Home', value: 'home' },
                  { title: 'About', value: 'about' },
                  { title: 'Why Egypt (not shown in the menu)', value: 'whyEgypt' },
                  { title: 'Destinations', value: 'destinations' },
                  { title: 'Retreats', value: 'retreats' },
                  { title: 'Experiences', value: 'experiences' },
                  { title: 'Services', value: 'services' },
                  { title: 'Partners', value: 'partners' },
                  { title: 'Collaborations', value: 'collaborations' },
                  { title: 'How It Works', value: 'howItWorks' },
                  { title: 'Journal', value: 'journal' },
                  { title: 'Contact', value: 'contact' },
                  { title: 'Pre-Call form', value: 'preCall' },
                ],
              },
            },
          ],
          preview: { select: { title: 'label', subtitle: 'page' } },
        },
      ],
    }),
    defineField({
      name: 'appointmentServices',
      title: 'Appointment Services (dropdown options)',
      type: 'array',
      group: 'general',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'combinations',
      title: 'Multi-Destination Combinations',
      type: 'array',
      group: 'general',
      of: [{ type: 'string' }],
      description: 'e.g. "Cairo + Red Sea", "Luxor + Nile Journey + Aswan"',
    }),
    defineField({
      name: 'contactEmail',
      title: 'Contact Email',
      type: 'string',
      group: 'general',
    }),
    defineField({
      name: 'showRetreatBar',
      title: 'Show "Next retreat" bar',
      type: 'boolean',
      group: 'general',
      description: 'Thin bar at the top of the site linking to the next upcoming retreat.',
      initialValue: true,
    }),
    defineField({
      name: 'showVisitorCounter',
      title: 'Show visitor counter',
      type: 'boolean',
      group: 'general',
      description: 'Small live counter at the top of the home page.',
      initialValue: true,
    }),
    defineField({
      name: 'visitorCounterStart',
      title: 'Visitor counter — starting number',
      type: 'number',
      group: 'general',
      description: 'The number shown on the site = this starting number + the home page visits the site has counted.',
      initialValue: 1000,
      validation: (r) => r.min(0).integer(),
    }),
    defineField({
      name: 'defaultSeo',
      title: 'Default SEO (whole site)',
      type: 'seo',
      group: 'seo',
      description: 'Used for the home page and as a fallback for any page without its own SEO.',
    }),
    defineField({
      name: 'aboutSeo',
      title: 'About page SEO',
      type: 'seo',
      group: 'seo',
    }),
    defineField({
      name: 'servicesSeo',
      title: 'Services page SEO',
      type: 'seo',
      group: 'seo',
    }),
    defineField({
      name: 'experiencesSeo',
      title: 'Experiences page SEO',
      type: 'seo',
      group: 'seo',
    }),
    defineField({
      name: 'howItWorksSeo',
      title: 'How It Works page SEO',
      type: 'seo',
      group: 'seo',
    }),
    defineField({
      name: 'partnersSeo',
      title: 'Partners page SEO',
      type: 'seo',
      group: 'seo',
    }),
    defineField({
      name: 'retreatsSeo',
      title: 'Retreats page SEO',
      type: 'seo',
      group: 'seo',
    }),
    defineField({
      name: 'destinationsSeo',
      title: 'Destinations page SEO',
      type: 'seo',
      group: 'seo',
    }),
    defineField({
      name: 'preCallSeo',
      title: 'Pre-Call form page SEO',
      type: 'seo',
      group: 'seo',
    }),
    defineField({
      name: 'contactSeo',
      title: 'Contact page SEO',
      type: 'seo',
      group: 'seo',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Site Settings' }),
  },
})
