import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'
import { getUi } from '@/lib/ui'

import { currentLocale, getPageImages, getPageTexts, getServiceTiers, getSiteSettings } from '@/sanity/lib/queries'
import ServicesPage from '@/components/ServicesPage'
import { pageGuides } from '../journal/related'
import { faqJsonLd, jsonLdHtml } from '@/lib/jsonld'

export async function generateMetadata(): Promise<Metadata> {
  const m = getUi(await currentLocale()).meta.services
  const settings = await getSiteSettings()
  return buildMetadata({
    seo: settings.seo.services,
    fallbackSeo: settings.seo.default,
    title: m.title,
    description: m.description,
    path: '/services',
  })
}

export default async function Page() {
  const [serviceTiers, pageImages, texts, locale] = await Promise.all([getServiceTiers(), getPageImages(), getPageTexts(), currentLocale()])
  const name = (t: string) => t.toLowerCase().replace(/(^|[\s&-])\p{L}/gu, (c) => c.toUpperCase())
  // Each service shown on the page, asked as a question, answered with its own description and items
  const faq = faqJsonLd(
    serviceTiers.map((tier) => ({
      q: locale === 'it' ? `Cosa include ${name(tier.title)}?` : `What is included in ${name(tier.title)}?`,
      a: [tier.desc, tier.items.length ? `${tier.items.join(', ')}.` : ''].filter(Boolean).join(' '),
    })),
  )
  return (
    <>
      {faq && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(faq)} />}
      <ServicesPage serviceTiers={serviceTiers} heroImage={pageImages.servicesHero} texts={texts} guides={pageGuides('services', locale)} />
    </>
  )
}
