import type { ReactNode } from 'react'
import BackButton from '@/components/BackButton'
import PageIcon, { type PageIconName } from '@/components/PageIcon'
import Img from '@/components/Img'
import s from './layout.module.css'

type Props = {
  icon?: PageIconName
  // A page with its own artwork (About's rosette) passes it here instead of an icon name
  emblem?: ReactNode
  className?: string
  title: string
  eyebrow?: string
  sub?: string
  lead?: ReactNode
  image?: string
  imageAlt?: string
  children?: ReactNode
}

// The one opening every page shares (the Retreats page layout): text on the left, picture on the right
export default function PageHero({ icon, emblem, className = '', title, eyebrow, sub, lead, image, imageAlt = '', children }: Props) {
  return (
    <section className={`page-hero ${s.hero}${image ? '' : ' page-hero-single'} ${className}`}>
      <div className="page-hero-text">
        <BackButton />
        {eyebrow && <p className="eyebrow">◆ {eyebrow.replace(/^◆\s*/, '')}</p>}
        {emblem}
        {icon && <PageIcon name={icon} />}
        <h1 className="page-title">{title.split('\n').join(' ')}</h1>
        {sub && <p className="page-sub">{sub}</p>}
        {lead && <p className="page-lead">{lead}</p>}
        {children && <div className={s.action}>{children}</div>}
      </div>
      {image && (
        <div className="page-hero-image">
          <Img priority src={image} alt={imageAlt} sizes="(max-width: 860px) 90vw, 42vw" />
        </div>
      )}
    </section>
  )
}
