import type { ReactNode } from 'react'
import BackButton from '@/components/BackButton'
import PageIcon, { type PageIconName } from '@/components/PageIcon'
import Img from '@/components/Img'
import IconFrame from './IconFrame'
import s from './layout.module.css'

type Props = {
  icon: PageIconName
  title: string
  eyebrow?: string
  sub?: string
  lead?: ReactNode
  image?: string
  imageAlt?: string
  /** No photo for this page: the page emblem, large, takes the photo's place. */
  iconFrame?: boolean
  children?: ReactNode
}

// The one opening every page shares (the Retreats page layout): text on the left, picture on the right
export default function PageHero({ icon, title, eyebrow, sub, lead, image, imageAlt = '', iconFrame, children }: Props) {
  const media = image ? (
    <div className="page-hero-image">
      <Img priority src={image} alt={imageAlt} sizes="(max-width: 860px) 90vw, 42vw" />
    </div>
  ) : iconFrame ? (
    <IconFrame icon={icon} className={s.heroFrame} />
  ) : null

  return (
    <section className={`page-hero ${s.hero}${media ? '' : ' page-hero-single'}`}>
      <div className="page-hero-text">
        <BackButton />
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {(image || !iconFrame) && <PageIcon name={icon} />}
        <h1 className={`page-title ${s.title}`}>{title.split('\n').join(' ')}</h1>
        {sub && <p className={s.sub}>{sub}</p>}
        {lead && <p className="page-lead">{lead}</p>}
        {children && <div className={s.action}>{children}</div>}
      </div>
      {media}
    </section>
  )
}
