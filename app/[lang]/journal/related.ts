import type { Locale } from '@/lib/i18n'
import { getArticle } from './articles'

export type Guide = { href: string; title: string }

const PLAN = 'how-to-plan-a-yoga-retreat-in-egypt'
const CORPORATE = 'corporate-wellness-retreats-in-egypt'
const RED_SEA = 'wellness-and-mindfulness-retreats-on-the-red-sea'
const BEST_TIME = 'best-time-for-a-retreat-in-egypt'
const WHY_EGYPT = 'why-host-your-retreat-in-egypt'
const MEDITATION = 'meditation-retreats-in-egypt'

const DESTINATIONS: Record<string, string[]> = {
  'red-sea': [RED_SEA, MEDITATION, PLAN],
  cairo: [WHY_EGYPT, BEST_TIME, CORPORATE],
  siwa: [MEDITATION, BEST_TIME, PLAN],
  desert: [MEDITATION, BEST_TIME, PLAN],
  sharm: [CORPORATE, BEST_TIME, PLAN],
  'soma-bay': [CORPORATE, BEST_TIME, PLAN],
  'north-coast': [CORPORATE, BEST_TIME, PLAN],
}

const PAGES = {
  services: [CORPORATE, PLAN, MEDITATION],
  experiences: [MEDITATION, PLAN, RED_SEA],
  howItWorks: [CORPORATE, PLAN],
  about: [CORPORATE, WHY_EGYPT],
}

const ARTICLES: Record<string, string[]> = {
  'your-first-retreat-without-stress': [PLAN, WHY_EGYPT, BEST_TIME],
  [PLAN]: [MEDITATION, BEST_TIME, RED_SEA],
  [CORPORATE]: [WHY_EGYPT, RED_SEA, BEST_TIME],
  [RED_SEA]: [MEDITATION, CORPORATE, BEST_TIME],
  [BEST_TIME]: [PLAN, RED_SEA, WHY_EGYPT],
  [WHY_EGYPT]: [CORPORATE, PLAN, BEST_TIME],
  [MEDITATION]: [PLAN, RED_SEA, BEST_TIME],
}

function guides(slugs: string[], locale: Locale): Guide[] {
  return slugs.flatMap((slug) => {
    const article = getArticle(slug, locale)
    return article ? [{ href: `/journal/${slug}`, title: article.title }] : []
  })
}

export const destinationGuides = (slug: string, locale: Locale) => guides(DESTINATIONS[slug] ?? [BEST_TIME, PLAN], locale)
export const pageGuides = (page: keyof typeof PAGES, locale: Locale) => guides(PAGES[page], locale)
export const articleGuides = (slug: string, locale: Locale) => guides(ARTICLES[slug] ?? [], locale)
