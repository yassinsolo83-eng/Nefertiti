import { defineField, defineType } from 'sanity'

// Nefertiti's own retreats, shown on /retreats.
// A retreat moves to "Past Retreats" automatically once its end date has passed.
export const retreat = defineType({
  name: 'retreat',
  title: 'Retreats',
  type: 'document',
  groups: [
    { name: 'main', title: 'Main', default: true },
    { name: 'programme', title: 'Programme' },
    { name: 'story', title: 'Story, People & Venue' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Retreat Name',
      type: 'string',
      group: 'main',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      group: 'main',
      options: { source: 'title', maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      group: 'main',
      description: 'Ignored once the retreat has ended — it then shows under Past Retreats.',
      options: {
        list: [
          { title: 'Open for booking', value: 'open' },
          { title: 'Few spots left', value: 'few' },
          { title: 'Sold out', value: 'soldout' },
          { title: 'Coming soon', value: 'soon' },
        ],
        layout: 'radio',
      },
      initialValue: 'open',
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      group: 'main',
      options: { hotspot: true },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'gallery',
      title: 'Gallery',
      type: 'array',
      group: 'main',
      description: 'Extra photos shown on the retreat page, up to 8. Drag to reorder. Leave empty to hide the gallery.',
      of: [{ type: 'image', options: { hotspot: true } }],
      options: { layout: 'grid' },
      validation: (r) => r.max(8).warning('Up to 8 photos works best'),
    }),
    defineField({
      name: 'destination',
      title: 'Destination',
      type: 'reference',
      group: 'main',
      to: [{ type: 'destination' }],
    }),
    defineField({
      name: 'startDate',
      title: 'Start Date',
      type: 'date',
      group: 'main',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'endDate',
      title: 'End Date',
      type: 'date',
      group: 'main',
      validation: (r) =>
        r.required().custom((end, ctx) => {
          const start = (ctx.document as { startDate?: string })?.startDate
          if (start && end && end < start) return 'End date must be after the start date'
          return true
        }),
    }),
    defineField({
      name: 'summary',
      title: 'Short Summary',
      type: 'text',
      rows: 3,
      group: 'main',
      description: 'One or two sentences shown on the retreat card.',
      validation: (r) => r.max(260).warning('Keep it short — this appears on the card'),
    }),
    defineField({
      name: 'highlights',
      title: 'Highlights',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'main',
      description: 'Up to 6 short points shown in a bar under the banner, e.g. "Nile cruise", "Sunrise balloon ride". Leave empty to hide the bar.',
      validation: (r) => r.max(6),
    }),
    defineField({
      name: 'description',
      title: 'Full Description',
      type: 'text',
      rows: 8,
      group: 'programme',
      description: 'Shown at the top of the retreat page. Leave an empty line between paragraphs.',
    }),
    defineField({
      name: 'itinerary',
      title: 'Programme (day by day)',
      type: 'array',
      group: 'programme',
      of: [
        {
          type: 'object',
          name: 'itineraryDay',
          fields: [
            { name: 'day', title: 'Day Label', type: 'string', description: 'e.g. "Day 1" or "Days 2–3"' },
            { name: 'title', title: 'Title', type: 'string' },
            { name: 'description', title: 'Description', type: 'text', rows: 3 },
          ],
          preview: { select: { title: 'title', subtitle: 'day' } },
        },
      ],
    }),
    defineField({
      name: 'included',
      title: "What's Included",
      type: 'array',
      group: 'programme',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'facilitators',
      title: 'Facilitators',
      type: 'array',
      group: 'programme',
      of: [{ type: 'reference', to: [{ type: 'partner' }] }],
    }),
    defineField({
      name: 'points',
      title: 'What makes it special',
      type: 'array',
      group: 'story',
      description: 'Up to 4 short cards. Leave empty to hide.',
      of: [
        {
          type: 'object',
          name: 'retreatPoint',
          fields: [
            { name: 'title', title: 'Title', type: 'string' },
            { name: 'text', title: 'Text', type: 'text', rows: 3 },
          ],
          preview: { select: { title: 'title' } },
        },
      ],
      validation: (r) => r.max(4),
    }),
    defineField({
      name: 'hosts',
      title: 'Hosts and guests',
      type: 'array',
      group: 'story',
      description: 'People of this retreat only. They are not added to the Partners page.',
      of: [
        {
          type: 'object',
          name: 'retreatHost',
          fields: [
            { name: 'name', title: 'Name', type: 'string' },
            { name: 'role', title: 'Role', type: 'string' },
            { name: 'lead', title: 'Retreat host (shown large)', type: 'boolean' },
            { name: 'bio', title: 'Short introduction (host only)', type: 'text', rows: 4 },
            { name: 'url', title: 'Website or social link', type: 'url' },
            { name: 'photo', title: 'Photo', type: 'image', options: { hotspot: true } },
          ],
          preview: { select: { title: 'name', subtitle: 'role', media: 'photo' } },
        },
      ],
    }),
    defineField({
      name: 'venueName',
      title: 'Venue Name',
      type: 'string',
      group: 'story',
    }),
    defineField({
      name: 'venueText',
      title: 'About the Venue',
      type: 'text',
      rows: 5,
      group: 'story',
    }),
    defineField({
      name: 'venueImage',
      title: 'Venue Photo',
      type: 'image',
      group: 'story',
      options: { hotspot: true },
    }),
    defineField({
      name: 'quote',
      title: 'Closing Line',
      type: 'string',
      group: 'story',
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      group: 'seo',
    }),
  ],
  orderings: [
    { title: 'Start date (newest first)', name: 'startDesc', by: [{ field: 'startDate', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title', start: 'startDate', end: 'endDate', media: 'coverImage' },
    prepare({ title, start, end, media }) {
      return { title, subtitle: [start, end].filter(Boolean).join(' → '), media }
    },
  },
})
