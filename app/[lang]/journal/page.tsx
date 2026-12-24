import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'
import { currentLocale, getSiteSettings } from '@/sanity/lib/queries'
import LegalPage from '@/components/LegalPage'
import Link from '@/components/LocLink'
import { breadcrumbJsonLd, jsonLdHtml, SECTION_LABELS } from '@/lib/jsonld'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import { localePath } from '@/lib/i18n'
import { listArticles } from './articles'

const COPY = {
  en: {
    metaTitle: 'Journal: Planning Wellness Retreats in Egypt | Nefertiti Retreats',
    metaDescription: 'Guides for yoga teachers, coaches and retreat leaders planning a wellness retreat in Egypt: destinations, seasons, venues and logistics.',
    eyebrow: 'Journal',
    title: 'Journal',
    intro: 'Practical guides for yoga teachers, coaches, companies and retreat leaders who are planning a wellness retreat in Egypt.',
    read: 'Read the guide',
  },
  it: {
    metaTitle: 'Journal: organizzare ritiri di benessere in Egitto | Nefertiti Retreats',
    metaDescription: 'Guide per insegnanti di yoga, coach e leader di ritiri che organizzano un ritiro di benessere in Egitto: destinazioni, stagioni, location e logistica.',
    eyebrow: 'Journal',
    title: 'Journal',
    intro: 'Guide pratiche per insegnanti di yoga, coach, aziende e leader di ritiri che stanno organizzando un ritiro di benessere in Egitto.',
    read: 'Leggi la guida',
  },
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, settings] = await Promise.all([currentLocale(), getSiteSettings()])
  const c = COPY[locale]
  return buildMetadata({
    fallbackSeo: settings.seo.default,
    title: c.metaTitle,
    description: c.metaDescription,
    path: '/journal',
    absoluteTitle: true,
  })
}

export default async function Page() {
  const locale = await currentLocale()
  const c = COPY[locale]
  const items = listArticles(locale)
  const latest = items[0]?.article

  const blog = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${SITE_NAME} ${c.title}`,
    url: `${SITE_URL}${localePath(locale, '/journal')}`,
    inLanguage: locale,
    blogPost: items.map(({ slug, article }) => ({
      '@type': 'BlogPosting',
      headline: article.title,
      url: `${SITE_URL}${localePath(locale, `/journal/${slug}`)}`,
      datePublished: article.published,
    })),
  }
  const crumbs = breadcrumbJsonLd(locale, [{ name: SECTION_LABELS[locale].journal, path: '/journal' }])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(blog)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(crumbs)} />
      <LegalPage
        icon="eye-of-horus"
        image="/brand/journal.webp"
        locale={locale}
        eyebrow={c.eyebrow}
        title={c.title}
        updated={latest?.updatedLabel || ''}
        intro={<p>{c.intro}</p>}
        sections={items.map(({ slug, article }) => ({
          id: slug,
          heading: article.title,
          body: (
            <>
              <p>{article.metaDescription}</p>
              <p>
                <Link href={`/journal/${slug}`}>{c.read}</Link>
              </p>
            </>
          ),
        }))}
      />
    </>
  )
}
