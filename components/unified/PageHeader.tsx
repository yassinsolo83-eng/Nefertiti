import BackButton from '@/components/BackButton'
import PageIcon, { type PageIconName } from '@/components/PageIcon'
import s from './unified.module.css'

type Props = { label: string; title: string; subtitle: string; icon: PageIconName }

// The same page opening as the About page: small label, the page emblem, title
export default function PageHeader({ label, title, subtitle, icon }: Props) {
  return (
    <section className={`dest-index-hero ${s.header}`}>
      <div className="dest-index-back"><BackButton /></div>
      <p className="eyebrow">{label}</p>
      <PageIcon name={icon} center />
      <h1 className="dest-index-title">{title}</h1>
      <p className="dest-index-sub">{subtitle}</p>
    </section>
  )
}
