import { ArrowUpRight } from 'lucide-react'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import Link from '@/components/LocLink'
import RelatedGuides from '@/components/RelatedGuides'
import CardDeck from '@/components/unified/CardDeck'
import PageHero from '@/components/unified/PageHero'
import s from '@/components/unified/layout.module.css'
import type { Guide } from '@/app/[lang]/journal/related'
import type { PageTexts } from '@/lib/data'

type Props = { experiences: { title: string; text: string; image: string }[]; label: string; heroImage: string; texts: PageTexts; guides?: Guide[] }

export default function ExperiencesPage({ experiences, label, heroImage, texts, guides }: Props) {
  return (
    <main className="inner-page">
      <SiteNav solid />

      <PageHero
        icon="sistrum"
        eyebrow={label}
        title={texts.experiencesTitle}
        sub={texts.experiencesSubtitle}
        lead={texts.experiencesLead}
        image={heroImage}
      >
        <Link href="/pre-call" className="button button-gold">
          {texts.experiencesButton} <ArrowUpRight size={14} />
        </Link>
      </PageHero>

      <section className={s.section}>
        <CardDeck cards={experiences} label={texts.experiencesTitle} />
      </section>

      <RelatedGuides guides={guides} />

      <SiteFooter />
    </main>
  )
}
