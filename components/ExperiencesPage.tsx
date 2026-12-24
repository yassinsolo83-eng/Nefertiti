'use client'

import { useState, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import BackButton from '@/components/BackButton'
import styles from '@/app/[lang]/experiences/experiences.module.css'
import PageIcon from '@/components/PageIcon'
import Link from '@/components/LocLink'
import Img from '@/components/Img'
import RelatedGuides from '@/components/RelatedGuides'
import type { Guide } from '@/app/[lang]/journal/related'
import type { PageTexts } from '@/lib/data'

type Props = { experiences: { title: string; text: string; image: string }[]; heroImage: string; texts: PageTexts; guides?: Guide[] }

export default function ExperiencesPage({ experiences, heroImage, texts, guides }: Props) {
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

      <section className="phero" style={{ backgroundImage: `url('${heroImage}')`, backgroundPosition: 'center' }}>
        <div className="phero-shade" />
        <div className="phero-back hero-back">
          <BackButton />
        </div>
        <div className="phero-content">
          <PageIcon name="sistrum" />
          <h1>{texts.experiencesTitle}</h1>
          <p className="phero-sub">{texts.experiencesSubtitle}</p>
          <p className="phero-lead">{texts.experiencesLead}</p>
          <Link href="/pre-call" className="button button-gold">
            {texts.experiencesButton} <ArrowUpRight size={14} />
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
                src={experiences[activeIdx].image}
                alt={experiences[activeIdx].title}
                key={activeIdx}
              />
            </div>

            <div className={styles.list} ref={listRef}>
              {experiences.map((item, i) => (
                <div
                  key={item.title}
                  className={`${styles.row} ${i === activeIdx ? styles.rowActive : ''}`}
                  onMouseEnter={() => handleHover(i)}
                  onClick={() => handleHover(i)}
                >
                  <div className={styles.rowContent}>
                    <span className={styles.rowTitle}>{item.title}</span>
                    <span className={styles.rowNum}>{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  {i === activeIdx && (
                    <div className={styles.rowExpanded}>
                      <Img src={item.image} alt={item.title} className={styles.rowImg} />
                      <p className={styles.rowText}>{item.text}</p>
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
