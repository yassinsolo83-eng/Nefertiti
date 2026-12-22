import Link from '@/components/LocLink'
import { ArrowUpRight } from 'lucide-react'
import type { Guide } from '@/app/[lang]/journal/related'
import s from './RelatedGuides.module.css'

/** Small list of Journal articles related to the current page. */
export default function RelatedGuides({ guides }: { guides?: Guide[] }) {
  if (!guides?.length) return null
  return (
    <nav className={s.guides} aria-label="Journal">
      <p className={s.label}>Journal</p>
      <ul className={s.list}>
        {guides.map((g) => (
          <li key={g.href}>
            <Link href={g.href} className={s.link}>{g.title} <ArrowUpRight size={14} /></Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
