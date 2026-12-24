import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'
import { getUi } from '@/lib/ui'

import { currentLocale, getCollaborations, getPageTexts, getSiteSettings } from '@/sanity/lib/queries'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import { ArrowUpRight } from 'lucide-react'
import Link from '@/components/LocLink'
import Img from '@/components/Img'
import { fitUrl } from '@/sanity/lib/image'
import PageHero from '@/components/unified/PageHero'
import MediaRows from '@/components/unified/MediaRows'
import IconFrame from '@/components/unified/IconFrame'
import s from '@/components/unified/layout.module.css'
import styles from '@/components/Collaborations.module.css'

export async function generateMetadata(): Promise<Metadata> {
  const m = getUi(await currentLocale()).meta.collaborations
  const settings = await getSiteSettings()
  return buildMetadata({
    seo: null,
    fallbackSeo: settings.seo.default,
    title: m.title,
    description: m.description,
    path: '/collaborations',
  })
}

export default async function CollaborationsPage() {
  const [items, texts, locale] = await Promise.all([getCollaborations(), getPageTexts(), currentLocale()])
  const { detail: t, collab } = getUi(locale)

  return (
    <main className="inner-page">
      <SiteNav solid />

      <PageHero icon="knot" iconFrame eyebrow={texts.collaborationsEyebrow} title={texts.collaborationsTitle} lead={texts.collaborationsLead} />

      <section className={s.section}>
        {items.length > 0 ? (
          <MediaRows
            rows={items.map((c) => {
              const logo = c.logo ? fitUrl(c.logo, 640) : ''
              const href = `/collaborations/${c.id}`
              return {
                key: c.id,
                media: logo ? (
                  <Link href={href} className={`${s.frame} ${s.logo}`}>
                    <Img src={logo} alt={collab.logo(c.name)} sizes="(max-width: 860px) 60vw, 340px" />
                  </Link>
                ) : (
                  <IconFrame icon="knot" />
                ),
                body: (
                  <>
                    <h2 className={s.heading}><Link href={href}>{c.name}</Link></h2>
                    {c.country && <p className={s.meta}>{c.country}</p>}
                    {c.description && <p className={s.desc}>{c.description}</p>}
                    {c.website && (
                      <div className={s.links}>
                        <a href={c.website} target="_blank" rel="noopener noreferrer">
                          {collab.visit} <ArrowUpRight size={13} />
                        </a>
                      </div>
                    )}
                  </>
                ),
              }
            })}
          />
        ) : (
          <p className={styles.empty}>{t.collabsEmpty}</p>
        )}
      </section>

      <SiteFooter />
    </main>
  )
}
