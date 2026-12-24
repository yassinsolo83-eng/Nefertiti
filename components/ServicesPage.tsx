import { ArrowUpRight, Check } from 'lucide-react'
import type { ServiceTier } from '@/sanity/lib/queries'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import Link from '@/components/LocLink'
import Img from '@/components/Img'
import RelatedGuides from '@/components/RelatedGuides'
import PageHero from '@/components/unified/PageHero'
import MediaRows from '@/components/unified/MediaRows'
import s from '@/components/unified/layout.module.css'
import type { Guide } from '@/app/[lang]/journal/related'
import type { PageTexts } from '@/lib/data'

type Props = { serviceTiers: ServiceTier[]; heroImage: string; texts: PageTexts; guides?: Guide[] }

export default function ServicesPage({ serviceTiers, heroImage, texts, guides }: Props) {
  return (
    <main className="inner-page">
      <SiteNav solid />

      <PageHero
        icon="scarab"
        title={texts.servicesTitle}
        sub={texts.servicesSubtitle}
        lead={texts.servicesLead}
        image={heroImage}
      >
        <Link href="/pre-call" className="button button-gold">
          {texts.servicesButton} <ArrowUpRight size={14} />
        </Link>
      </PageHero>

      <section className={s.section}>
        <MediaRows
          rows={serviceTiers.map((tier) => ({
            key: `${tier.num}-${tier.title}`,
            media: (
              <div className={s.photo}>
                <Img src={tier.image} alt={tier.title} sizes="(max-width: 860px) 90vw, 500px" />
              </div>
            ),
            body: (
              <>
                <span className={s.num}>{tier.num}</span>
                <h2 className={s.heading}>{tier.title}</h2>
                <p className={s.desc}>{tier.desc}</p>
                <ul className={s.list}>
                  {tier.items.map((item) => (
                    <li key={item}><Check size={14} /> {item}</li>
                  ))}
                </ul>
              </>
            ),
          }))}
        />
      </section>

      <RelatedGuides guides={guides} />

      <SiteFooter />
    </main>
  )
}
