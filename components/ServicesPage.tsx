'use client'

import { useState, useRef } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import type { ServiceTier } from '@/sanity/lib/queries'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import BackButton from '@/components/BackButton'
import styles from '@/app/[lang]/services/services.module.css'
import PageIcon from '@/components/PageIcon'
import Link from '@/components/LocLink'
import Img from '@/components/Img'
import RelatedGuides from '@/components/RelatedGuides'
import type { Guide } from '@/app/[lang]/journal/related'
import type { PageTexts } from '@/lib/data'

type Props = { serviceTiers: ServiceTier[]; heroImage: string; texts: PageTexts; guides?: Guide[] }

export default function ServicesPage({ serviceTiers, heroImage, texts, guides }: Props) {
  const [activeIdx, setActiveIdx] = useState(0)
  const listRef = useRef<HTMLDivElement>(null)
  const [imgY, setImgY] = useState(0)

  const handleHover = (i: number) => {
    setActiveIdx(i)
    if (listRef.current) {
      const rows = listRef.current.children
      if (rows[i]) {
        const listTop = listRef.current.getBoundingClientRect().top
        const rowTop = (rows[i] as HTMLElement).getBoundingClientRect().top
        setImgY(rowTop - listTop)
      }
    }
  }

  return (
    <main className="inner-page">
      <SiteNav overHero />

      {/* The banner carries its own wordmark, so the text sits under the picture, never on it */}
      <section className={`phero ${styles.banner}`}>
        <div className="phero-back hero-back">
          <BackButton />
        </div>
        <div className={styles.bannerImage}>
          <Img src={heroImage} alt="" priority />
        </div>
        <div className={`phero-content ${styles.bannerContent}`}>
          <PageIcon name="scarab" />
          <h1>{texts.servicesTitle}</h1>
          <p className="phero-sub">{texts.servicesSubtitle}</p>
          <p className="phero-lead">{texts.servicesLead}</p>
          <Link href="/pre-call" className="button button-gold">
            {texts.servicesButton} <ArrowUpRight size={14} />
          </Link>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.layout}>
          <div className={styles.listWrap}>
            <div
              className={styles.floatingImg}
              style={{ transform: `translateY(${imgY}px)` }}
            >
              <Img
                src={serviceTiers[activeIdx].image}
                alt={serviceTiers[activeIdx].title}
                key={activeIdx}
              />
            </div>

            <div className={styles.list} ref={listRef}>
              {serviceTiers.map((tier, i) => (
                <div
                  key={`${tier.num}-${tier.title}`}
                  className={`${styles.row} ${i === activeIdx ? styles.rowActive : ''}`}
                  onMouseEnter={() => handleHover(i)}
                  onClick={() => handleHover(i)}
                >
                  <div className={styles.rowContent}>
                    <span className={styles.rowTitle}>{tier.title}</span>
                    <span className={styles.rowNum}>{tier.num}</span>
                  </div>
                  {i === activeIdx && (
                    <div className={styles.rowDetails}>
                      <Img src={tier.image} alt={tier.title} className={styles.rowImg} />
                      <p className={styles.rowDesc}>{tier.desc}</p>
                      <ul className={styles.rowItems}>
                        {tier.items.map((item) => (
                          <li key={item}><Check size={14} /> {item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <RelatedGuides guides={guides} />

      <SiteFooter />
    </main>
  )
}
