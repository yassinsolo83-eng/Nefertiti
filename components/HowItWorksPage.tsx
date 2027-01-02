import { ArrowUpRight } from 'lucide-react'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import Link from '@/components/LocLink'
import Img from '@/components/Img'
import RelatedGuides from '@/components/RelatedGuides'
import PageHero from '@/components/unified/PageHero'
import MediaRows from '@/components/unified/MediaRows'
import s from '@/components/unified/layout.module.css'
import type { Step } from '@/sanity/lib/queries'
import type { PageTexts } from '@/lib/data'
import type { Guide } from '@/app/[lang]/journal/related'

type Props = { steps: Step[]; heroImage: string; texts: PageTexts; guides?: Guide[] }

export default function HowItWorksPage({ steps, heroImage, texts, guides }: Props) {
  return (
    <main className="inner-page">
      <SiteNav solid />

      <PageHero
        icon="anubis"
        title={texts.howItWorksPageTitle}
        sub={texts.howItWorksPageSubtitle}
        lead={texts.howItWorksPageLead}
        image={heroImage}
      >
        <Link href="/pre-call" className="button button-gold">
          {texts.howItWorksPageButton} <ArrowUpRight size={14} />
        </Link>
      </PageHero>

      <section className={s.section}>
        {/* The step pictures carry their own lettering, so they are never cropped */}
        <MediaRows
          rows={steps.map(({ title, description, image }, i) => ({
            key: `${i}-${title}`,
            media: (
              <div className={s.natural}>
                <Img src={image} alt={title} sizes="(max-width: 860px) 90vw, 420px" />
              </div>
            ),
            body: (
              <>
                <span className={s.num}>{String(i + 1).padStart(2, '0')}</span>
                <h2 className={s.heading}>{title}</h2>
                <p className={s.desc}>{description}</p>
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
