import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'
import { getUi } from '@/lib/ui'

import { currentLocale, getExperiences, getPageTexts, getSiteContent, getSiteSettings } from '@/sanity/lib/queries'
import ExperiencesPage from '@/components/ExperiencesPage'
import { pageGuides } from '../journal/related'

export async function generateMetadata(): Promise<Metadata> {
  const m = getUi(await currentLocale()).meta.experiences
  const settings = await getSiteSettings()
  return buildMetadata({
    seo: settings.seo.experiences,
    fallbackSeo: settings.seo.default,
    title: m.title,
    description: m.description,
    path: '/experiences',
  })
}

export default async function Page() {
  const [experiences, content, texts, locale] = await Promise.all([getExperiences(), getSiteContent(), getPageTexts(), currentLocale()])
  return <ExperiencesPage experiences={experiences} label={content.experiences} texts={texts} guides={pageGuides('experiences', locale)} />
}
