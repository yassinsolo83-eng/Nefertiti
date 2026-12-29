'use client'

import LazyVideo from '@/components/LazyVideo'
import { useMemo } from 'react'
import Link from '@/components/LocLink'
import { ArrowUpRight } from 'lucide-react'
import type { Destination } from '@/lib/data'
import EgyptMap from '@/components/EgyptMap'
import s from '@/app/home.module.css'
import Img from '@/components/Img'
import { useUi } from '@/components/LocaleProvider'

type Props = {
  featured: Destination[]
  more: Destination[]
  moreLabel: string
}

// Videos that have a small copy for the phone cards, e.g. /siwa.mp4 -> /siwa-card.mp4
const PHONE_VIDEOS = ['/cairo-giza.mp4', '/red-sea.mp4', '/luxor-aswan.mp4', '/siwa.mp4', '/desert.mp4']
const phoneVideo = (src: string) => (PHONE_VIDEOS.includes(src) ? src.replace('.mp4', '-card.mp4') : undefined)

// /destinations: the interactive map first, then every destination as a card.
export default function DestinationsOverview({ featured, more, moreLabel }: Props) {
  const t = useUi().destinations
  const all = useMemo(() => [...featured, ...more], [featured, more])
  const featuredIds = useMemo(() => featured.map((d) => d.id), [featured])

  return (
    <>
      <div className="egm-wrap">
        <EgyptMap destinations={all} featuredIds={featuredIds} />
        <p className="egm-hint">{t.hint}</p>
      </div>

      <div className={s.destGrid}>
        {featured.map((dest, i) => (
          <Link key={dest.id} href={`/destinations/${dest.id}`} className={`${s.destCard} reveal is-in delay-${Math.min(i + 1, 4)}`}>
            {dest.video ? (
              <LazyVideo src={dest.video} phoneSrc={phoneVideo(dest.video)} poster={dest.image} aria-label={dest.title} />
            ) : (
              <Img src={dest.image} alt={dest.title} />
            )}
            <div className={s.destCardBody}>
              <p className={s.destCardFeeling}>{dest.feeling}</p>
              <h3>{dest.title}</h3>
              <p className={s.destCardTagline}>{dest.tagline}</p>
              <span className={s.destCardExplore}>{t.explore} <ArrowUpRight size={13} /></span>
            </div>
          </Link>
        ))}
      </div>

      {more.length > 0 && (
        <div className={s.destMoreSection}>
          <p className={s.destMoreLabel}>{moreLabel}</p>
          <div className={s.destMoreGrid}>
            {more.map((dest, i) => (
              <Link key={dest.id} href={`/destinations/${dest.id}`} className={`${s.destMoreCard} reveal is-in delay-${(i % 3) + 1}`}>
                <Img src={dest.image} alt={dest.title} />
                <div className={s.destMoreBody}>
                  <h3>{dest.title}</h3>
                  <span className={s.destMoreLink}>{t.viewDetails} <ArrowUpRight size={13} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
