import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'
import { getUi } from '@/lib/ui'

import { ArrowUpRight } from 'lucide-react'
import { currentLocale, getAboutPhotos, getPageImages, getPageTexts, getSiteContent, getSiteSettings } from '@/sanity/lib/queries'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import RelatedGuides from '@/components/RelatedGuides'
import { pageGuides } from '../journal/related'
import PageHero from '@/components/unified/PageHero'
import styles from './about.module.css'
import { Ornament, type MotifName } from '@/components/Motif'
import Link from '@/components/LocLink'
import Img from '@/components/Img'
import { toChapters, type StoryBlock } from '@/lib/aboutStory'

// The motif that opens each chapter after the first
const MOTIFS: MotifName[] = ['lotus', 'sun', 'ankh', 'cartouche']

// The red heart she types after "Salam" is shown as the Nefertiti emblem
const HEART = /\s*\u2764\uFE0F?/

function withEmblem(line: string) {
  if (!HEART.test(line)) return line
  const [before, after] = line.split(HEART)
  return (
    <>
      {before}
      <span className={styles.emblem} role="img" aria-label="Nefertiti" />
      {after}
    </>
  )
}

// Her sign-off ("Salam", her name, her role) is shown as one small block
function Story({ blocks }: { blocks: StoryBlock[] }) {
  return blocks.map((block, i) => {
    if (block.type === 'quote') return <blockquote key={i} className={styles.quote}>{block.text}</blockquote>
    if (block.type === 'text') return <p key={i} className={styles.paragraph}>{block.text}</p>
    if (blocks[i - 1]?.type === 'sign') return null
    const end = blocks.findIndex((b, j) => j > i && b.type !== 'sign')
    const lines = blocks.slice(i, end === -1 ? undefined : end).flatMap((b) => b.text.split('\n'))
    return (
      <div key={i} className={styles.signature}>
        {lines.map((line, j) => (
          <p key={j} className={line.split(' ').length > 2 ? styles.signRole : styles.signLine}>{withEmblem(line)}</p>
        ))}
      </div>
    )
  })
}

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

      <PageHero
        className={styles.header}
        eyebrow={texts.aboutEyebrow}
        emblem={
          <div className="ornament page-icon" aria-hidden="true">
            <Img className={styles.rosette} src="/brand/about-rosette.webp" alt="" width={96} height={96} priority />
          </div>
        }
        title={texts.aboutTitle}
        sub={texts.aboutSubtitle}
      />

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
                {i > 0 && <Ornament name={MOTIFS[(i - 1) % MOTIFS.length]} />}
                {chapter.title && (
                  <header className={styles.head}>
                    <h2 className={styles.title}>{chapter.title}</h2>
                    {chapter.subtitle && <p className={styles.subtitle}>{chapter.subtitle}</p>}
                  </header>
                )}
                <Story blocks={chapter.blocks} />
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

      <RelatedGuides guides={pageGuides('about', locale)} />

      <SiteFooter />
    </main>
  )
}
