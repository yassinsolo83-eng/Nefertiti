import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'
import { getUi } from '@/lib/ui'

import { ArrowUpRight } from 'lucide-react'
import Link from '@/components/LocLink'
import { currentLocale, getPartners, getPageTexts, getSiteSettings } from '@/sanity/lib/queries'
import { fitUrl } from '@/sanity/lib/image'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import BackButton from '@/components/BackButton'
import s from './partners.module.css'
import PageIcon from '@/components/PageIcon'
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

      <section className={s.partnersHero}>
        <div className="dest-index-back"><BackButton /></div>
        <p className="eyebrow">{texts.partnersEyebrow}</p>
<PageIcon name="falcon" center />
        <h1 className={s.partnersHeroTitle}>
          {texts.partnersTitle.split('\n').map((line, i, a) => (
            <span key={i}>{line}{i < a.length - 1 && <br />}</span>
          ))}
        </h1>
      </section>

      <section className="section inner-section">
        <div className="team-grid">
          {partners.map((p) => (
            <div className="team-card reveal is-in" key={p.id}>
              <Link href={`/partners/${p.id}`} className="team-card-media">
                <Img src={fitUrl(p.image, 640)} alt={p.name} />
              </Link>
              <Link href={`/partners/${p.id}`} className="team-card-name">{p.name}</Link>
              <p className="team-card-role">{p.category}</p>
              {(p.instagram || p.x || p.tiktok) && (
                <div className="team-card-socials">
                  {p.instagram && <a href={`https://instagram.com/${p.instagram}`} target="_blank" rel="noopener noreferrer" aria-label={h.onInstagram(p.name)}>IN</a>}
                  {p.x && <a href={`https://x.com/${p.x}`} target="_blank" rel="noopener noreferrer" aria-label={h.onX(p.name)}>X</a>}
                  {p.tiktok && <a href={`https://tiktok.com/@${p.tiktok}`} target="_blank" rel="noopener noreferrer" aria-label={h.onTiktok(p.name)}>TT</a>}
                </div>
              )}
            </div>
          ))}
        </div>

        <Link href="/pre-call" className="button button-gold inner-cta">
          {texts.partnersButton} <ArrowUpRight size={16} />
        </Link>
      </section>

      <SiteFooter />
    </main>
  )
}
