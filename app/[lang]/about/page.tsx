import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'
import { getUi } from '@/lib/ui'

import { ArrowUpRight } from 'lucide-react'
import { currentLocale, getAboutPhotos, getPageImages, getPageTexts, getSiteContent, getSiteSettings } from '@/sanity/lib/queries'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import BackButton from '@/components/BackButton'
import styles from './about.module.css'
import { Ornament, type MotifName } from '@/components/Motif'
import Link from '@/components/LocLink'
import Img from '@/components/Img'
import { toChapters } from '@/lib/aboutStory'

// The motif that opens each chapter after the first
const MOTIFS: MotifName[] = ['lotus', 'sun', 'ankh', 'cartouche']

export async function generateMetadata(): Promise<Metadata> {
  const m = getUi(await currentLocale()).meta.about
  const settings = await getSiteSettings()
  return buildMetadata({
    seo: settings.seo.about,
    fallbackSeo: settings.seo.default,
    title: m.title,
    description: m.description,
    path: '/about',
  })
}

export default async function AboutPage() {
  const [t, pageImages, aboutPhotos, texts, locale] = await Promise.all([getSiteContent(), getPageImages(), getAboutPhotos(), getPageTexts(), currentLocale()])
  const m = getUi(locale).meta.about
  const chapters = toChapters(t.founderText, [texts.aboutQuote1, texts.aboutQuote2, texts.aboutQuote3, texts.aboutQuote4, texts.aboutQuote5])
  const photos = [pageImages.founderPhoto, ...aboutPhotos]

  return (
    <main className="inner-page">
      <SiteNav solid />

      <section className={`dest-index-hero ${styles.header}`}>
        <div className="dest-index-back"><BackButton /></div>
        <p className="eyebrow">{texts.aboutEyebrow}</p>
        <div className="ornament ornament-center" aria-hidden="true">
          <Img className={styles.rosette} src="/brand/about-rosette.webp" alt="" width={96} height={96} priority />
        </div>
        <h1 className="dest-index-title">{texts.aboutTitle}</h1>
        <p className="dest-index-sub">{texts.aboutSubtitle}</p>
      </section>

      {chapters.map((chapter, i) => {
        const photo = photos[i]
        const last = i === chapters.length - 1
        return (
          <section key={i} className={`${styles.chapter} ${i === 0 ? styles.first : ''} ${i % 2 ? styles.tinted : ''}`}>
            <div className={photo ? `${styles.split} ${i % 2 ? styles.flip : ''}` : styles.single}>
              {photo && (
                <figure className={styles.photo}>
                  <Img
                    src={photo}
                    alt={i === 0 ? m.founderAlt(t.founderName) : chapter.title}
                    sizes="(max-width: 900px) 100vw, 40vw"
                  />
                  {i === 0 && (
                    <figcaption className={styles.caption}>
                      {t.founderName}<span>{t.founderRole}</span>
                    </figcaption>
                  )}
                </figure>
              )}
              <div className={styles.text}>
                {i > 0 && <Ornament name={MOTIFS[(i - 1) % MOTIFS.length]} center={!photo} />}
                {chapter.title && (
                  <header className={styles.head}>
                    <h2 className={styles.title}>{chapter.title}</h2>
                    {chapter.subtitle && <p className={styles.subtitle}>{chapter.subtitle}</p>}
                  </header>
                )}
                {chapter.blocks.map((block, j) =>
                  block.type === 'quote' ? (
                    <blockquote key={j} className={styles.quote}>{block.text}</blockquote>
                  ) : (
                    <p key={j} className={block.type === 'sign' ? styles.sign : styles.paragraph}>{block.text}</p>
                  ),
                )}
                {last && (
                  <div className={styles.action}>
                    <Link href="/pre-call" className="button button-gold">
                      {m.talk} <ArrowUpRight size={14} />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </section>
        )
      })}

      <SiteFooter />
    </main>
  )
}
