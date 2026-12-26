import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { buildMetadata } from '@/lib/seo'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import { localePath } from '@/lib/i18n'
import { currentLocale, getSiteSettings } from '@/sanity/lib/queries'
import LegalPage from '@/components/LegalPage'
import RelatedGuides from '@/components/RelatedGuides'
import { articleGuides } from '../related'
import Link from '@/components/LocLink'
import { getArticle, articleSlugs } from '../articles'
import { breadcrumbJsonLd, faqJsonLd, jsonLdHtml, SECTION_LABELS } from '@/lib/jsonld'

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return articleSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const [locale, settings] = await Promise.all([currentLocale(), getSiteSettings()])
  const article = getArticle(slug, locale)
  if (!article) return { title: 'Not found', robots: { index: false } }
  return buildMetadata({
    fallbackSeo: settings.seo.default,
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/journal/${slug}`,
    absoluteTitle: true,
  })
}

export default async function Page({ params }: Params) {
  const { slug } = await params
  const locale = await currentLocale()
  const article = getArticle(slug, locale)
  if (!article) return notFound()

  // Question-style headings with their first paragraph as the short answer (shown on the page)
  const faq = faqJsonLd(article.sections.filter((s) => s.heading.trim().endsWith('?')).map((s) => ({ q: s.heading, a: s.paragraphs[0] || '' })))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    inLanguage: locale,
    datePublished: article.published,
    dateModified: article.modified || article.published,
    image: `${SITE_URL}/og-image.jpg`,
    mainEntityOfPage: `${SITE_URL}${localePath(locale, `/journal/${slug}`)}`,
    author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(breadcrumbJsonLd(locale, [
        { name: SECTION_LABELS[locale].journal, path: '/journal' },
        { name: article.title, path: `/journal/${slug}` },
      ]))} />
      {faq && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(faq)} />}
      <LegalPage
        after={<RelatedGuides guides={articleGuides(slug, locale)} />}
        locale={locale}
        eyebrow={article.eyebrow}
        title={article.title}
        updated={article.updatedLabel}
        intro={<p>{article.intro}</p>}
        lead={article.lead?.map((text) => <p key={text}>{text}</p>)}
        sections={article.sections.map((s) => ({
          id: s.id,
          heading: s.heading,
          body: (
            <>
              {s.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {s.bullets && <ul>{s.bullets.map((text) => <li key={text}>{text}</li>)}</ul>}
              {s.afterList?.map((text) => <p key={text}>{text}</p>)}
              {s.link && (
                <p>
                  <Link href={s.link.href}>{s.link.label}</Link>
                </p>
              )}
            </>
          ),
        }))}
      />
    </>
  )
}
