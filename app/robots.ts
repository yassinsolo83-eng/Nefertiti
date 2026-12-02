import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// Same rules for every crawler. AI assistants' crawlers are listed by name so it is explicit
// that they may read the site and recommend it in their answers.
const DISALLOW = ['/studio', '/api/']
const AI_CRAWLERS = [
  'OAI-SearchBot',   // ChatGPT search
  'ChatGPT-User',    // ChatGPT opening a page for a user
  'GPTBot',          // OpenAI
  'PerplexityBot',   // Perplexity
  'Perplexity-User',
  'ClaudeBot',       // Claude
  'Claude-SearchBot',
  'Claude-User',
  'Google-Extended', // Gemini
  'Applebot-Extended',
  'Bingbot',         // Bing / Copilot (and ChatGPT search results)
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: DISALLOW },
      { userAgent: AI_CRAWLERS, allow: '/', disallow: DISALLOW },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
