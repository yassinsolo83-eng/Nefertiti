import { ArrowUpRight } from 'lucide-react'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import Link from '@/components/LocLink'
import Img from '@/components/Img'
import RelatedGuides from '@/components/RelatedGuides'
import PageHeader from '@/components/unified/PageHeader'
import s from '@/components/unified/unified.module.css'
import type { Guide } from '@/app/[lang]/journal/related'
import type { PageTexts } from '@/lib/data'

type Props = { experiences: { title: string; text: string; image: string }[]; label: string; texts: PageTexts; guides?: Guide[] }

const two = (n: number) => String(n).padStart(2, '0')

export default function ExperiencesPreview({ experiences, label, texts, guides }: Props) {
  return (
    <main className="inner-page">
      <SiteNav solid />

      <PageHeader label={label} title={texts.experiencesTitle} subtitle={texts.experiencesSubtitle} />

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

          <ul className={s.cards} tabIndex={0} aria-label={texts.experiencesTitle}>
            {experiences.map((item, i) => (
              <li key={item.title} className={s.card}>
                <div className={s.frame}>
                  <Img
                    src={item.image}
                    alt={item.title}
                    sizes="(max-width: 600px) 82vw, (max-width: 900px) 45vw, 360px"
                    priority={i === 0}
                  />
                </div>
                <span className={s.count}>{two(i + 1)} / {two(experiences.length)}</span>
                <h2 className={s.title}>{item.title}</h2>
                <p className={s.text}>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RelatedGuides guides={guides} />

      <SiteFooter />
    </main>
  )
}
