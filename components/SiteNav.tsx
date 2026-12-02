'use client'

import BrandLogo from '@/components/BrandLogo'
import { useState, useEffect, useRef, useCallback } from 'react'
import { Menu, X, Search } from 'lucide-react'
import Link from '@/components/LocLink'
import NextLink from 'next/link'
import { localePath, stripLocale } from '@/lib/i18n'
import { useLocale, useUi } from '@/components/LocaleProvider'
import { usePathname } from 'next/navigation'
import { useSiteSettings } from '@/components/SiteSettingsProvider'
import { menuDefaults, pageTextDefaults } from '@/lib/data'
import SocialIcons from '@/components/SocialIcons'

type NavItem = [label: string, href: string]
type SearchHit = { type: string; title: string; href: string; snippet: string }


type Props = {
  solid?: boolean
  /** Inner pages with an image hero: transparent at the top, cream once scrolled. */
  overHero?: boolean
  hidden?: boolean
  scrolled?: boolean
  /** When true, uses light logo + gold text (over dark intro).
   *  When false, uses dark logo + plum text (over light content). */
  showVideo?: boolean
  onAnchor?: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void
  onBrand?: (e: React.MouseEvent<HTMLAnchorElement>) => void
}

export default function SiteNav({
  hidden, showVideo: showVideoProp,
  onAnchor, onBrand,
}: Props) {
  const { menuItems, socialLinks, texts } = useSiteSettings()
  const NAV_ITEMS: NavItem[] = menuItems && menuItems.length ? menuItems : menuDefaults
  // All searchable pages — used for the client-side search overlay
  const SEARCH_PAGES = NAV_ITEMS.map(([label, href]) => ({ title: label, href, keywords: label.toLowerCase() }))
  // Main links shown in the bar on wide screens; everything else stays in the side menu
  const MAIN_LINKS = ['/destinations', '/retreats', '/experiences', '/services']
  const mainLinks = NAV_ITEMS.filter(([, href]) => MAIN_LINKS.includes(href))
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [found, setFound] = useState<SearchHit[] | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  // At the top of a page (and over the home intro) the bar is transparent: logo, icons and links
  // switch between white (over video, photos, dark areas) and plum (over light areas).
  // Once scrolled it becomes frosted cream glass with a plum logo.
  const navHidden = !!hidden
  const pathname = usePathname()
  const locale = useLocale()
  const ui = useUi()
  const t = ui.nav
  const [tone, setTone] = useState<'light' | 'dark'>('dark')
  const [onFooter, setOnFooter] = useState(false)
  // Glass: frosted cream bar once the visitor has scrolled past the top (never over the home intro).
  const [glass, setGlass] = useState(false)
  // Tucked: bar slides away while scrolling down and comes back on scroll up.
  const [tucked, setTucked] = useState(false)
  const panelOpenRef = useRef(false)
  void showVideoProp

  useEffect(() => {
    const IGNORE = '.site-nav, .nav-sidebar, .nav-sidebar-overlay, .nav-search-overlay'
    const luminance = (c: string) => {
      const m = c.match(/rgba?\(([^)]+)\)/)
      if (!m) return null
      const [r, g, b, a = '1'] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number)
      if (!(Number(a) > 0.5)) return null
      return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
    }
    // true when the first thing found behind the point is dark (video, photo, dark colour)
    const darkAt = (x: number, y: number) => {
      for (const el of document.elementsFromPoint(x, y)) {
        if (el.closest(IGNORE)) continue
        if (el.closest('footer')) return true
        const tag = el.tagName
        if (tag === 'VIDEO' || tag === 'IMG' || tag === 'CANVAS') return true
        const cs = getComputedStyle(el)
        const lum = luminance(cs.backgroundColor)
        if (lum !== null) return lum < 0.5
        if (cs.backgroundImage.includes('url(')) return true
      }
      return false
    }
    const measure = () => {
      // Home intro: the cream Ankh veil sits over the video until it opens
      if (document.body.dataset.khVeil === 'on') { setTone('dark'); setOnFooter(false); return }
      // Still over the home intro / hero video: no need to look at the pixels behind
      const track = document.getElementById('kh-track')
      if (track && window.scrollY < track.offsetTop + track.offsetHeight - 80) { setTone('light'); setOnFooter(false); return }
      const bar = navRef.current
      const h = bar ? bar.getBoundingClientRect().height : 72
      const y = Math.max(8, Math.min(h / 2, 60)) + (bar ? bar.getBoundingClientRect().top : 0)
      const w = window.innerWidth
      const votes = [0.12, 0.5, 0.88].map((f) => darkAt(w * f, y))
      setTone(votes.filter(Boolean).length >= 2 ? 'light' : 'dark')
    }
    let raf = 0
    // measured once scrolling calms down, not on every frame
    const onMove = () => { window.clearTimeout(raf); raf = window.setTimeout(measure, 120) }
    measure()
    window.addEventListener('scroll', onMove, { passive: true })
    window.addEventListener('resize', onMove)
    const timer = window.setInterval(() => { if (!document.hidden) measure() }, 1000)
    return () => {
      window.clearTimeout(raf)
      window.removeEventListener('scroll', onMove)
      window.removeEventListener('resize', onMove)
      window.clearInterval(timer)
    }
  }, [pathname])

  // Keep the bar visible while the side menu or search is open
  useEffect(() => {
    panelOpenRef.current = sidebarOpen || searchOpen
    if (panelOpenRef.current) setTucked(false)
  }, [sidebarOpen, searchOpen])

  // Hide on scroll down, show on scroll up, glass once past the top
  useEffect(() => {
    const TOP = 80 // always shown, never glass, within this distance of the top
    const STEP = 6 // ignore tiny scroll movements to avoid flicker
    let lastY = window.scrollY
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const track = document.getElementById('kh-track')
      const inIntro = document.body.dataset.khVeil === 'on'
        || (!!track && y < track.offsetTop + track.offsetHeight - 80)
      const nearTop = y < TOP
      setGlass(!inIntro && !nearTop)
      const bar = navRef.current
      const ft = document.querySelector('footer')
      // middle of the bar's resting place (offsetTop ignores the slide-away transform)
      const mid = bar ? bar.offsetTop + Math.min(bar.offsetHeight / 2, 60) : 40
      setOnFooter(!inIntro && !!ft && ft.getBoundingClientRect().top < mid)
      if (inIntro || nearTop || panelOpenRef.current) { setTucked(false); lastY = y; return }
      const d = y - lastY
      if (d > STEP) { setTucked(true); lastY = y }
      else if (d < -STEP) { setTucked(false); lastY = y }
    }
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

  const closeSidebar = useCallback(() => setSidebarOpen(false), [])
  const closeSearch = useCallback(() => { setSearchOpen(false); setQuery('') }, [])

  // Lock body scroll when sidebar is open
  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [sidebarOpen])

  // Focus search input when overlay opens
  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus()
  }, [searchOpen])

  // Close on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { closeSidebar(); closeSearch() }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [closeSidebar, closeSearch])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    closeSidebar()
    closeSearch()
    if (onAnchor && href.startsWith('/#')) onAnchor(e, href)
  }

  const handleBrand = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onBrand) onBrand(e)
  }

  // Site-wide search: ask the server, which looks through every text on the site
  useEffect(() => {
    const q = query.trim()
    if (!q) { setFound(null); return }
    const ctrl = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?lang=${locale}&q=${encodeURIComponent(q)}`, { signal: ctrl.signal })
        const data = await res.json()
        setFound(Array.isArray(data.results) ? data.results : [])
      } catch (err) {
        // If the request fails, fall back to matching the menu pages
        if ((err as Error).name !== 'AbortError') {
          setFound(
            SEARCH_PAGES.filter(p => p.keywords.includes(q.toLowerCase()))
              .map(p => ({ type: t.pageType, title: p.title, href: p.href, snippet: '' })),
          )
        }
      }
    }, 200)
    return () => { clearTimeout(timer); ctrl.abort() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query])

  const results = query.trim() ? found : null

  return (
    <>
      <header
        ref={navRef}
        className={`site-nav nav-clear tone-${tone} ${glass ? 'nav-glass' : ''} ${tucked ? 'nav-tucked' : ''} ${onFooter ? 'on-footer' : ''} ${navHidden ? 'nav-hidden' : ''}`}
        onFocusCapture={() => setTucked(false)}
      >
        <div className="nav-bar">
          {/* Left — Hamburger */}
          <button
            className="nav-icon nav-hamburger"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label={sidebarOpen ? t.closeMenu : t.openMenu}
            aria-expanded={sidebarOpen}
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* Center — Logo */}
          <Link href="/" className="nav-brand" onClick={handleBrand} aria-label={t.home}>
            <BrandLogo />
          </Link>

          {/* Main links — wide screens only */}
          <nav className="nav-links" aria-label={t.main}>
            {mainLinks.map(([label, href]) => (
              <Link key={href} href={href} onClick={(e) => handleClick(e, href)}>{label}</Link>
            ))}
          </nav>

          {/* Right — Search + call button */}
          <div className="nav-right">
            <button
              className="nav-icon nav-search-btn"
              onClick={() => setSearchOpen(true)}
              aria-label={t.search}
            >
              <Search size={18} />
            </button>
            <Link href="/pre-call" className="nav-cta" onClick={() => { closeSidebar(); closeSearch() }}>
              {texts?.navButton || pageTextDefaults.navButton}
            </Link>
          </div>
        </div>
      </header>

      {/* ── Sidebar ── */}
      <div className={`nav-sidebar-overlay ${sidebarOpen ? 'open' : ''}`} onClick={closeSidebar} />
      <aside className={`nav-sidebar ${sidebarOpen ? 'open' : ''}`} aria-label={t.mainNavigation}>
        <div className="nav-sidebar-header">
          <Link href="/" className="nav-sidebar-logo" onClick={(e) => { closeSidebar(); handleBrand(e) }}>
            <BrandLogo />
          </Link>
          <button className="nav-sidebar-close" onClick={closeSidebar} aria-label={t.closeMenu}>
            <X size={20} />
          </button>
        </div>

        <nav className="nav-sidebar-links">
          {NAV_ITEMS.map(([item, href]) => (
            <Link key={item} href={href} onClick={(e) => handleClick(e, href)}>
              {item}
            </Link>
          ))}
        </nav>

        <div className="nav-sidebar-footer">
          <SocialIcons links={socialLinks} />
          <div className="nav-sidebar-lang">
            <NextLink className="lang" href={stripLocale(pathname || '/')} hrefLang="en" lang="en" aria-label={t.languageEn} aria-current={locale === 'en' ? 'true' : undefined} onClick={closeSidebar}>EN</NextLink>
            <span className="lang-sep">/</span>
            <NextLink className="lang" href={localePath('it', stripLocale(pathname || '/'))} hrefLang="it" lang="it" aria-label={t.languageIt} aria-current={locale === 'it' ? 'true' : undefined} onClick={closeSidebar}>IT</NextLink>
          </div>
        </div>
      </aside>

      {/* ── Search overlay ── */}
      <div className={`nav-search-overlay ${searchOpen ? 'open' : ''}`}>
        <div className="nav-search-container">
          <div className="nav-search-bar">
            <Search size={18} className="nav-search-icon" />
            <input
              ref={searchInputRef}
              type="text"
              className="nav-search-input"
              placeholder={t.searchPlaceholder}
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            <button className="nav-search-close" onClick={closeSearch} aria-label={t.closeSearch}>
              <X size={20} />
            </button>
          </div>
          {query.trim() && results && (
            <div className="nav-search-results">
              {results.length > 0 ? results.map(r => (
                <Link key={`${r.href}-${r.title}-${r.snippet}`} href={r.href} className="nav-search-result" onClick={(e) => handleClick(e, r.href)}>
                  <span className="nav-search-result-title">{r.title}</span>
                  <span className="nav-search-result-type">{r.type}</span>
                  {r.snippet && <span className="nav-search-result-text">{r.snippet}</span>}
                </Link>
              )) : (
                <p className="nav-search-empty">{t.noResults}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
