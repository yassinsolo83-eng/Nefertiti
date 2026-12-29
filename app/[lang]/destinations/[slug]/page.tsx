import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { currentLocale, getDestinationBySlug, getFeaturedDestinations, getMoreDestinations, getSiteSettings } from '@/sanity/lib/queries'
import { getUi } from '@/lib/ui'
import DestinationDetailPage from '@/components/DestinationDetailPage'
import { destinationGuides } from '../../journal/related'
import { SITE_URL } from '@/lib/site'
import { buildMetadata } from '@/lib/seo'
import { breadcrumbJsonLd, faqJsonLd, jsonLdHtml, SECTION_LABELS } from '@/lib/jsonld'

type Params = { params: Promise<{ slug: string }> }

function absolute(url: string) {
  if (!url) return undefined
  return url.startsWith('http') ? url : `${SITE_URL}${url}`
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const [result, settings, locale] = await Promise.all([getDestinationBySlug(slug), getSiteSettings(), currentLocale()])
  const m = getUi(locale).meta.destinations
  if (!result) return { title: m.notFound, robots: { index: false } }

  const { dest, detail } = result
  return buildMetadata({
    seo: dest.seo,
    fallbackSeo: settings.seo.default,
    title: m.detailTitle(dest.title),
    description: dest.desc || detail.overview || '',
    path: `/destinations/${slug}`,
    image: dest.image,
    imageAlt: dest.title,
  })
}

export default async function Page({ params }: Params) {
  const { slug } = await params
  const [result, locale, featured, more] = await Promise.all([getDestinationBySlug(slug), currentLocale(), getFeaturedDestinations(), getMoreDestinations()])

  // Real 404 status instead of a "not found" page with 200 (soft 404)
  if (!result) return notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    name: result.dest.title,
    description: result.detail.overview || result.dest.desc,
    url: `${SITE_URL}/destinations/${slug}`,
    image: absolute(result.dest.image),
    containedInPlace: { '@type': 'Country', name: 'Egypt' },
  }

  const { dest, detail } = result
  const others = [...featured, ...more].filter((d) => d.id !== slug).map(({ id, title }) => ({ id, title }))
  const t = getUi(locale).detail
  const list = (items: string[]) => items.filter(Boolean).join(', ')
  const seen = new Set<string>()
  const experiences = [...detail.highlights.map((h) => h.title), ...dest.experiences].filter((e) => {
    const key = e.toLowerCase().replace(/&/g, 'and').replace(/\s+/g, ' ').trim()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
  const place = dest.title.replace(/^The /, 'the ')
  const faq = faqJsonLd(
    locale === 'it'
      ? [
          { q: `${dest.title}: qual è il periodo migliore per un ritiro?`, a: detail.bestTime ? `${t.bestTime} ${detail.bestTime}.` : '' },
          { q: `${dest.title}: per quali ritiri è ideale?`, a: list(dest.idealFor) ? `${list(dest.idealFor)}.` : '' },
          { q: `${dest.title}: quali esperienze può includere un ritiro?`, a: list(experiences) ? `${list(experiences)}.` : '' },
          { q: `${dest.title}: Nefertiti può organizzare il mio ritiro?`, a: `Sì. ${t.createLead(dest.title)}` },
        ]
      : [
          { q: `When is the best time for a retreat in ${place}?`, a: detail.bestTime ? `${t.bestTime} ${detail.bestTime}.` : '' },
          { q: `What kind of retreat is ${place} ideal for?`, a: list(dest.idealFor) ? `${list(dest.idealFor)}.` : '' },
          { q: `What experiences can a retreat in ${place} include?`, a: list(experiences) ? `${list(experiences)}.` : '' },
          { q: `Can Nefertiti produce my retreat in ${place}?`, a: `Yes. ${t.createLead(dest.title)}` },
        ],
  )
  const crumbs = breadcrumbJsonLd(locale, [
    { name: SECTION_LABELS[locale].destinations, path: '/destinations' },
    { name: dest.title, path: `/destinations/${slug}` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(crumbs)} />
      {faq && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(faq)} />}
      <DestinationDetailPage guides={destinationGuides(slug, locale)} dest={dest} detail={detail} others={others} />
    </>
  )
}
