import { SITE_URL } from '@/lib/site'
import { localePath, type Locale } from '@/lib/i18n'

type Crumb = { name: string; path: string }

const HOME: Record<Locale, string> = { en: 'Home', it: 'Home' }

// Breadcrumb trail for a page: Home > section > page, in the page's language
export function breadcrumbJsonLd(locale: Locale, crumbs: Crumb[]) {
  const all = [{ name: HOME[locale], path: '/' }, ...crumbs]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${localePath(locale, c.path)}`,
    })),
  }
}

// FAQ markup built only from questions and answers that are shown on the page
export function faqJsonLd(items: { q: string; a: string }[]) {
  const clean = items.filter((i) => i.q.trim() && i.a.trim())
  if (clean.length === 0) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: clean.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  }
}

export function jsonLdHtml(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') }
}

export const SECTION_LABELS: Record<Locale, Record<'destinations' | 'partners' | 'retreats' | 'collaborations' | 'journal' | 'services', string>> = {
  en: { destinations: 'Destinations', partners: 'Partners', retreats: 'Retreats', collaborations: 'Collaborations', journal: 'Journal', services: 'Services' },
  it: { destinations: 'Destinazioni', partners: 'Partner', retreats: 'Ritiri', collaborations: 'Collaborazioni', journal: 'Journal', services: 'Servizi' },
}
