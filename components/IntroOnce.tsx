'use client'

import { useLayoutEffect } from 'react'
import { usePathname } from 'next/navigation'

// Module state survives client-side navigation (and is reset by a full page load)
let firstPath: string | null = null
let seen = false

const isHome = (path: string) => /^\/(it\/?)?$/.test(path)

/**
 * The Ankh intro belongs to the first view of a visit. Full page loads are handled by the
 * script in the layout <head>; this covers moving around the site after that first load.
 */
export default function IntroOnce() {
  const pathname = usePathname()

  useLayoutEffect(() => {
    const path = window.location.pathname
    firstPath ??= path
    if (path !== firstPath || !isHome(path)) seen = true
    if (!seen || document.documentElement.dataset.intro === 'seen') return
    document.documentElement.dataset.intro = 'seen'
    // a home page that stayed mounted redraws itself on the open hero
    if (document.getElementById('kh-track')) window.dispatchEvent(new Event('resize'))
  }, [pathname])

  return null
}
