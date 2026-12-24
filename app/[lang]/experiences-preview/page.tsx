import type { Metadata } from 'next'
import { localePath } from '@/lib/i18n'
import { currentLocale, getExperiences, getPageTexts, getSiteContent } from '@/sanity/lib/queries'
import ExperiencesPreview from '@/components/unified/ExperiencesPreview'
import { pageGuides } from '../journal/related'

// Unlisted trial of the new page design, for review by direct link only:
// not in the menu, footer, sitemap or site search, and hidden from search engines.
export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Experiences Preview',
    robots: { index: false, follow: false },
    alternates: { canonical: localePath(await currentLocale(), '/experiences-preview') },
  }
}

export default async function Page() {
  const [experiences, content, texts, locale] = await Promise.all([getExperiences(), getSiteContent(), getPageTexts(), currentLocale()])
  return <ExperiencesPreview experiences={experiences} label={content.experiences} texts={texts} guides={pageGuides('experiences', locale)} />
}
