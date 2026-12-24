import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'
import { getUi } from '@/lib/ui'

import { ArrowUpRight } from 'lucide-react'
import Link from '@/components/LocLink'
import { currentLocale, getPartners, getPageTexts, getSiteSettings } from '@/sanity/lib/queries'
import { fitUrl } from '@/sanity/lib/image'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import PageHero from '@/components/unified/PageHero'
import MediaRows from '@/components/unified/MediaRows'
import IconFrame from '@/components/unified/IconFrame'
import s from '@/components/unified/layout.module.css'
import Img from '@/components/Img'

export async function generateMetadata(): Promise<Metadata> {
  const m = getUi(await currentLocale()).meta.partners
  const settings = await getSiteSettings()
  return buildMetadata({
    seo: settings.seo.partners,
    fallbackSeo: settings.seo.default,
    title: m.title,
    description: m.description,
    path: '/partners',
  })
}

export default async function PartnersPage() {
  const [partners, texts, locale] = await Promise.all([getPartners(), getPageTexts(), currentLocale()])
  const h = getUi(locale).home

  return (
    <main className="inner-page">
      <SiteNav solid />

      <PageHero icon="falcon" iconFrame eyebrow={texts.partnersEyebrow} title={texts.partnersTitle} />

      <section className={s.section}>
        <MediaRows
          rows={partners.map((p) => {
            const image = fitUrl(p.image, 640)
            const href = `/partners/${p.id}`
            const bio = p.bio?.split(/\n{2,}/)[0]
            return {
              key: p.id,
              media: image ? (
                <Link href={href} className={s.natural}>
                  <Img src={image} alt={p.name} sizes="(max-width: 860px) 90vw, 420px" />
                </Link>
              ) : (
                <IconFrame icon="falcon" />
              ),
              body: (
                <>
                  <h2 className={s.heading}><Link href={href}>{p.name}</Link></h2>
                  <p className={s.meta}>{p.category}</p>
                  {bio && <p className={`${s.desc} ${s.clamp}`}>{bio}</p>}
                  {(p.instagram || p.x || p.tiktok) && (
                    <div className={s.links}>
                      {p.instagram && <a href={`https://instagram.com/${p.instagram}`} target="_blank" rel="noopener noreferrer" aria-label={h.onInstagram(p.name)}>IN</a>}
                      {p.x && <a href={`https://x.com/${p.x}`} target="_blank" rel="noopener noreferrer" aria-label={h.onX(p.name)}>X</a>}
                      {p.tiktok && <a href={`https://tiktok.com/@${p.tiktok}`} target="_blank" rel="noopener noreferrer" aria-label={h.onTiktok(p.name)}>TT</a>}
                    </div>
                  )}
                </>
              ),
            }
          })}
        />

        <div className={s.after}>
          <Link href="/pre-call" className="button button-gold">
            {texts.partnersButton} <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
