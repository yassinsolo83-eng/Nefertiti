import { execFileSync } from 'node:child_process'
import { mkdtemp, mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { pathToFileURL } from 'node:url'
import { stripTypeScriptTypes } from 'node:module'

const origin = 'https://www.nefertitiretreats.com'
const directory = 'app/[lang]/journal'
const key = 'd90b8f6ba2e94d7ee81da91309b53e33'
const keyLocation = origin + '/' + key + '.txt'
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' })
const pause = (ms) => new Promise(resolve => setTimeout(resolve, ms))
const base = process.argv[2]
const head = process.argv[3] || 'HEAD'

async function loadArticles(ref) {
  if (!ref || /^0+$/.test(ref)) return new Map()
  const dir = await mkdtemp(join(tmpdir(), 'nefertiti-journal-'))
  try {
    const paths = git('ls-tree', '-r', '--name-only', ref, '--', ':(literal)' + directory)
      .trim().split('\n').filter(p => p.endsWith('.ts'))
    for (const path of paths) {
      const relative = path.slice(directory.length + 1).replace(/\.ts$/, '.mjs')
      const dest = join(dir, relative)
      await mkdir(dirname(dest), { recursive: true })
      // The Journal stores content as TypeScript data; remove types, preserve the data.
      const js = stripTypeScriptTypes(git('show', ref + ':' + path), { mode: 'strip' })
        .replace(/(from\s+['"])(\.\.?\/[^'"]+)(['"])/g, (_, start, name, end) =>
          start + (name.endsWith('.mjs') ? name : name.replace(/\.ts$/, '') + '.mjs') + end)
      await writeFile(dest, js)
    }
    if (!paths.some(p => p === directory + '/articles.ts')) return new Map()
    const { listArticles } = await import(pathToFileURL(join(dir, 'articles.mjs')).href)
    const articles = new Map()
    for (const locale of ['en', 'it']) {
      for (const { slug, article } of listArticles(locale)) {
        if (!/^[a-z0-9-]+$/.test(slug)) throw new Error('Unexpected article slug: ' + slug)
        articles.set((locale === 'it' ? '/it' : '') + '/journal/' + slug, JSON.stringify(article))
      }
    }
    return articles
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

const [before, after] = await Promise.all([loadArticles(base), loadArticles(head)])
const changes = new Set([...before.keys(), ...after.keys()].filter(path => before.get(path) !== after.get(path)))
if (!changes.size) {
  console.log('No changed Journal articles; nothing to submit.')
  process.exit(0)
}
for (const path of [...changes]) changes.add(path.startsWith('/it/') ? '/it/journal' : '/journal')
const urlList = [...changes].map(path => origin + path)
if (process.env.INDEXNOW_DRY_RUN === '1') {
  console.log(JSON.stringify(urlList, null, 2))
  process.exit(0)
}

// Wait for the production deployment associated with this Git commit, not just a preview.
if (!process.env.GITHUB_TOKEN || !process.env.GITHUB_REPOSITORY) throw new Error('Missing GitHub CI context')
const statusUrl = 'https://api.github.com/repos/' + process.env.GITHUB_REPOSITORY + '/commits/' + git('rev-parse', head).trim() + '/status'
let deployed = false
for (let i = 0; i < 36; i++) {
  const res = await fetch(statusUrl, { headers: { Authorization: 'Bearer ' + process.env.GITHUB_TOKEN, Accept: 'application/vnd.github+json' } })
  if (!res.ok) throw new Error('GitHub deployment status HTTP ' + res.status)
  const data = await res.json()
  const status = data.statuses.find(s => s.context === 'Vercel')
  if (status?.state === 'success') { deployed = true; break }
  if (status && ['failure', 'error'].includes(status.state)) throw new Error('Vercel deployment failed; not submitting URLs')
  await pause(15000)
}
if (!deployed) throw new Error('Production deployment not confirmed; no URLs submitted')
// Vercel can report success briefly before the production alias serves the new build.
let ready = false
for (let i = 0; i < 12; i++) {
  try {
    const keyResponse = await fetch(keyLocation, { cache: 'no-store', signal: AbortSignal.timeout(10000) })
    const matches = keyResponse.ok && (await keyResponse.text()).trim() === key
    const siteResponse = await fetch(origin + '/sitemap.xml', { cache: 'no-store', signal: AbortSignal.timeout(10000) })
    const sitemap = siteResponse.ok ? await siteResponse.text() : ''
    const hasPages = [...changes].every(path => !after.has(path) || sitemap.includes('<loc>' + origin + path + '</loc>'))
    if (matches && siteResponse.ok && hasPages) { ready = true; break }
  } catch (error) { console.log('Waiting for production: ' + error.message) }
  await pause(10000)
}
if (!ready) throw new Error('Production key or sitemap not ready; no URLs submitted')
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(origin).host, key, keyLocation, urlList }),
})
if (![200, 202].includes(response.status)) throw new Error('IndexNow HTTP ' + response.status + ': ' + await response.text())
console.log('IndexNow accepted submission: HTTP ' + response.status + '\n' + urlList.join('\n'))
