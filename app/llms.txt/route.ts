import { SITE_URL, SITE_NAME, SITE_EMAIL } from '@/lib/site'
import { getUi } from '@/lib/ui'
import { articleSlugs, getArticle } from '@/app/[lang]/journal/articles'
import {
  localeOverride,
  getSiteContent,
  getSiteSettings,
  getFeaturedDestinations,
  getMoreDestinations,
  getServiceTiers,
  getFaqs,
  getRetreats,
  getCollaborations,
  getPartners,
} from '@/sanity/lib/queries'

// /llms.txt — a short plain-text summary of the site for AI assistants (llmstxt.org format).
// Built from the same Sanity content as the site, so it stays up to date on its own.
export const revalidate = 300

const oneLine = (s: string) => s.replace(/\s+/g, ' ').trim()

async function build() {
  const [content, settings, featured, more, tiers, faqs, retreats, collaborations, partners] = await Promise.all([
    getSiteContent(),
    getSiteSettings(),
    getFeaturedDestinations(),
    getMoreDestinations(),
    getServiceTiers(),
    getFaqs(),
    getRetreats(),
    getCollaborations(),
    getPartners(),
  ])
  const ui = getUi('en')
  const destinations = Array.from(new Map([...featured, ...more].map((d) => [d.id, d])).values())
  const email = settings.contactEmail || SITE_EMAIL

  const lines: string[] = []
  lines.push(`# ${SITE_NAME}`, '')
  lines.push(`> ${oneLine(ui.meta.siteDescription)}`, '')
  lines.push(oneLine(content.visionSeo), '')
  lines.push(
    `- Based in: Sheikh Zayed, Egypt`,
    `- Works with: wellness coaches, facilitators, retreat leaders and companies (group retreats, not individual travel)`,
    `- Languages: English (${SITE_URL}/) and Italian (${SITE_URL}/it)`,
    `- Contact: ${email}`,
    `- Start here: ${SITE_URL}/pre-call (discovery call form)`,
    '',
  )

  lines.push('## Main pages', '')
  lines.push(
    `- [Home](${SITE_URL}/): ${oneLine(content.heroText)}`,
    `- [About](${SITE_URL}/about): the founder and the story behind Nefertiti`,
    `- [Services](${SITE_URL}/services): how a retreat is designed, planned and produced`,
    `- [How it works](${SITE_URL}/how-it-works): the steps from first call to the retreat`,
    `- [Destinations](${SITE_URL}/destinations): places in Egypt where retreats are held`,
    `- [Experiences](${SITE_URL}/experiences): activities that can be added to a retreat`,
    ...(retreats.length ? [`- [Retreats](${SITE_URL}/retreats): Nefertiti's own upcoming and past retreats`] : []),
    ...(partners.length ? [`- [Partners](${SITE_URL}/partners): practitioners on the ground`] : []),
    ...(collaborations.length ? [`- [Collaborations](${SITE_URL}/collaborations): companies and brands Nefertiti works with`] : []),
    `- [Contact](${SITE_URL}/contact): contact details and frequently asked questions`,
    '',
  )

  if (tiers.length) {
    lines.push('## Services', '')
    for (const t of tiers) {
      const title = oneLine(t.title)
      lines.push(`- ${title.charAt(0) + title.slice(1).toLowerCase()}: ${oneLine(t.desc)}`)
    }
    lines.push('')
  }

  if (destinations.length) {
    lines.push('## Destinations in Egypt', '')
    for (const d of destinations) {
      lines.push(`- [${oneLine(d.title)}](${SITE_URL}/destinations/${d.id})${d.tagline ? `: ${oneLine(d.tagline)}` : ''}`)
    }
    lines.push('')
  }

  const articles = articleSlugs
    .map((slug) => ({ slug, a: getArticle(slug, 'en') }))
    .filter((x): x is { slug: string; a: NonNullable<ReturnType<typeof getArticle>> } => !!x.a)
  if (articles.length) {
    lines.push('## Guides', '')
    for (const { slug, a } of articles) lines.push(`- [${a.title}](${SITE_URL}/journal/${slug}): ${oneLine(a.metaDescription)}`)
    lines.push('')
  }

  if (faqs.length) {
    lines.push('## Frequently asked questions', '')
    for (const [q, a] of faqs) lines.push(`### ${oneLine(q)}`, '', oneLine(a), '')
  }

  return lines.join('\n').trim() + '\n'
}

export async function GET() {
  const body = await localeOverride.run('en', build)
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
