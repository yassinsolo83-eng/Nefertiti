import BackButton from '@/components/BackButton'
import Img from '@/components/Img'
import s from './unified.module.css'

type Props = { label: string; title: string; subtitle: string }

// The same page opening as the About page: small label, the turning lotus rosette, title
export default function PageHeader({ label, title, subtitle }: Props) {
  return (
    <section className={`dest-index-hero ${s.header}`}>
      <div className="dest-index-back"><BackButton /></div>
      <p className="eyebrow">{label}</p>
      <div className="ornament ornament-center" aria-hidden="true">
        <Img className={s.rosette} src="/brand/about-rosette.webp" alt="" width={96} height={96} priority />
      </div>
      <h1 className="dest-index-title">{title}</h1>
      <p className="dest-index-sub">{subtitle}</p>
    </section>
  )
}
