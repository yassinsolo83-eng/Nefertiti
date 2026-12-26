import type { ReactNode } from 'react'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import styles from './LegalPage.module.css'
import PageHero from '@/components/unified/PageHero'
import type { PageIconName } from '@/components/PageIcon'
import { getUi } from '@/lib/ui'
import type { Locale } from '@/lib/i18n'

export type LegalSection = {
  id: string
  heading: string
  body: ReactNode
}

type Props = {
  eyebrow: string
  title: string
  updated: string
  intro: ReactNode
  lead?: ReactNode
  sections: LegalSection[]
  locale: Locale
  after?: ReactNode
  icon?: PageIconName
  /** Photo beside the title; without one the page is a single text column. */
  image?: string
}

/**
 * Shared layout for the Terms & Conditions and Privacy Policy pages:
 * the shared page header, then one text column: table of contents and numbered sections.
 */
export default function LegalPage({ eyebrow, title, updated, intro, lead, sections, locale, after, icon, image }: Props) {
  const t = getUi(locale).legal
  return (
    <main className="inner-page">
      <SiteNav solid />

      <PageHero icon={icon || 'eye-of-horus'} eyebrow={eyebrow} title={title} image={image} imageAlt="">
        <p className={styles.updated}>{t.updatedLabel} {updated}</p>
        <div className={styles.intro}>{intro}</div>
      </PageHero>

      <section className={styles.layout}>
        <nav className={styles.toc} aria-label={t.onThisPage}>
          <p className={styles.tocLabel}>{t.onThisPage}</p>
          <ol>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.heading}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.content}>
          {lead && <div className={styles.block}>{lead}</div>}
          {sections.map((s, i) => (
            <article key={s.id} id={s.id} className={styles.block}>
              <h2>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {s.heading}
              </h2>
              {s.body}
            </article>
          ))}
        </div>
      </section>

      {after}

      <SiteFooter />
    </main>
  )
}
