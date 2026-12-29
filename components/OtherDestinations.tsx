'use client'

import Link from '@/components/LocLink'
import { ArrowUpRight } from 'lucide-react'
import { useUi } from '@/components/LocaleProvider'
import s from './RelatedGuides.module.css'

export type OtherDestination = { id: string; title: string }

/** Links to the remaining destinations, at the end of a destination page. */
export default function OtherDestinations({ items }: { items?: OtherDestination[] }) {
  const t = useUi().detail
  if (!items?.length) return null
  return (
    <nav className={s.guides} aria-label={t.otherDestinations}>
      <p className={s.label}>{t.otherDestinations}</p>
      <ul className={s.list}>
        {items.map((d) => (
          <li key={d.id}>
            <Link href={`/destinations/${d.id}`} className={s.link}>{d.title} <ArrowUpRight size={14} /></Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
