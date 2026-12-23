// Lays the founder's story (Studio → Site Content → About — Founder → Body Text) out in chapters.
// The words are never rewritten. The text is only cut where it is already divided:
//   - a blank line starts a new paragraph
//   - a short line on its own, with no full stop, is a chapter title (a second one is its subtitle)
//   - a sentence listed in Page Texts → About is shown large, at the place where it stands
//   - a line written between quotation marks is shown large too

export type StoryBlock = { type: 'text' | 'quote' | 'sign'; text: string }
export type Chapter = { title: string; subtitle: string; blocks: StoryBlock[] }

const OPENS_QUOTE = /^["“«]/
const CLOSES_QUOTE = /["”“»]$/
const EMOJI = /\p{Extended_Pictographic}/u

function isTitle(line: string) {
  return (
    line.length <= 70 &&
    line.split(/\s+/).length <= 9 &&
    !/[.!?…:;,]$/.test(line) &&
    !OPENS_QUOTE.test(line) &&
    !CLOSES_QUOTE.test(line) &&
    !EMOJI.test(line)
  )
}

// Straight and curly apostrophes count as the same letter (the length does not change)
const plain = (s: string) => s.replace(/[’‘]/g, "'").replace(/[“”«»]/g, '"')

function paragraphs(story: string): string[] {
  return story
    .replace(/\r/g, '')
    .split(/\n[ \t]*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .flatMap((p) => {
      // A title typed directly above its paragraph, without a blank line
      const [first, ...rest] = p.split('\n')
      const next = rest[0]?.trim() || ''
      if (next.length > 80 && !OPENS_QUOTE.test(next) && isTitle(first.trim())) return [first.trim(), rest.join('\n').trim()]
      return [p]
    })
}

// Cuts one paragraph into ordinary text, large quotes and signature lines
function toBlocks(paragraph: string, quotes: Set<string>): StoryBlock[] {
  const lines = paragraph.split('\n').map((l) => l.trim()).filter(Boolean)

  const quoted = lines.findIndex((l) => l.length > 2 && OPENS_QUOTE.test(l) && CLOSES_QUOTE.test(l))
  if (quoted >= 0) {
    const around = (part: string[]) => (part.length ? toBlocks(part.join('\n'), quotes) : [])
    const words = lines[quoted].replace(/^["“«\s]+|["”“»\s]+$/g, '')
    return [...around(lines.slice(0, quoted)), { type: 'quote', text: words }, ...around(lines.slice(quoted + 1))]
  }

  const text = lines.join('\n')
  for (const quote of quotes) {
    const at = plain(text).indexOf(plain(quote))
    if (at === -1) continue
    quotes.delete(quote)
    const before = text.slice(0, at).trim()
    const after = text.slice(at + quote.length).trim()
    return [
      ...(before ? toBlocks(before, quotes) : []),
      { type: 'quote', text: text.slice(at, at + quote.length) },
      ...(after ? toBlocks(after, quotes) : []),
    ]
  }

  const signature = (lines.length > 1 && lines.every((l) => l.length < 60)) || (text.length < 30 && EMOJI.test(text))
  return [{ type: signature ? 'sign' : 'text', text }]
}

// The story is typed one short sentence per line. On the page, neighbouring lines read as one
// paragraph: same words, same order, only the line breaks between them change.
function flow(blocks: StoryBlock[]): StoryBlock[] {
  const out: StoryBlock[] = []
  for (const block of blocks) {
    const text = block.type === 'text' ? block.text.replace(/\s*\n\s*/g, ' ') : block.text
    const last = out[out.length - 1]
    const joins =
      block.type === 'text' &&
      last?.type === 'text' &&
      last.text.length + text.length <= 440 &&
      (last.text.length < 240 || text.length < 100)
    if (joins) last.text = `${last.text} ${text}`
    else out.push({ type: block.type, text })
  }
  return out
}

export function toChapters(story: string, largeQuotes: string[]): Chapter[] {
  const quotes = new Set(largeQuotes.map((q) => q.trim()).filter(Boolean))
  const chapters: Chapter[] = []
  let titles: string[] = []

  const current = () => {
    if (!chapters.length) chapters.push({ title: '', subtitle: '', blocks: [] })
    return chapters[chapters.length - 1]
  }
  const add = (p: string) => current().blocks.push(...toBlocks(p, quotes))

  for (const p of paragraphs(story)) {
    if (!p.includes('\n') && isTitle(p)) {
      titles.push(p)
      continue
    }
    if (titles.length && p.length >= 40) {
      const [title, ...rest] = titles
      chapters.push({ title, subtitle: rest.join(' · '), blocks: [] })
    } else {
      titles.forEach(add)
    }
    titles = []
    add(p)
  }
  titles.forEach(add)

  return chapters.map((c) => ({ ...c, blocks: flow(c.blocks) }))
}
