import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'
import { getUi } from '@/lib/ui'

import { ArrowUpRight } from 'lucide-react'
import { currentLocale, getFeaturedDestinations, getMoreDestinations, getPageTexts, getSiteContent, getSiteSettings } from '@/sanity/lib/queries'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import DestinationsOverview from '@/components/DestinationsOverview'
import PageHero from '@/components/unified/PageHero'
import Link from '@/components/LocLink'

export async function generateMetadata(): Promise<Metadata> {
  const m = getUi(await currentLocale()).meta.destinations
  const settings = await getSiteSettings()
  return buildMetadata({
    seo: settings.seo.destinations,
    fallbackSeo: settings.seo.default,
    title: m.title,
    description: m.description,
    path: '/destinations',
  })
}

export default async function DestinationsPage() {
  const [featured, more, t, texts] = await Promise.all([getFeaturedDestinations(), getMoreDestinations(), getSiteContent(), getPageTexts()])

  return (
    <main className="inner-page">
      <SiteNav solid />

      <PageHero
        icon="felucca"
        iconFrame
        eyebrow={texts.destPageEyebrow}
        title={texts.destPageTitle}
        lead={texts.destPageSub}
        image={featured[0]?.image}
        imageAlt={featured[0]?.title}
      />

      <section className="section inner-section">
        <DestinationsOverview featured={featured} more={more} moreLabel={t.destMoreLabel} />
        <Link href="/pre-call" className="button button-gold inner-cta">
          {texts.destPageButton} <ArrowUpRight size={16} />
        </Link>
      </section>

      <SiteFooter />
    </main>
  )
}
