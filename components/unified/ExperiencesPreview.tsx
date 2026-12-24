import { ArrowUpRight } from 'lucide-react'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import Link from '@/components/LocLink'
import RelatedGuides from '@/components/RelatedGuides'
import CardDeck from '@/components/unified/CardDeck'
import PageHeader from '@/components/unified/PageHeader'
import s from '@/components/unified/unified.module.css'
import type { Guide } from '@/app/[lang]/journal/related'
import type { PageTexts } from '@/lib/data'

type Props = { experiences: { title: string; text: string; image: string }[]; label: string; texts: PageTexts; guides?: Guide[] }

export default function ExperiencesPreview({ experiences, label, texts, guides }: Props) {
  return (
    <main className="inner-page">
      <SiteNav solid />

      <PageHeader icon="sistrum" label={label} title={texts.experiencesTitle} subtitle={texts.experiencesSubtitle} />

      <section className={s.body}>
        <div className={s.wrap}>
          <div className={s.intro}>
            <p className={s.lead}>{texts.experiencesLead}</p>
            <div className={s.action}>
              <Link href="/pre-call" className="button button-gold">
                {texts.experiencesButton} <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          <CardDeck cards={experiences} label={texts.experiencesTitle} />
        </div>
      </section>

      <RelatedGuides guides={guides} />

      <SiteFooter />
    </main>
  )
}
