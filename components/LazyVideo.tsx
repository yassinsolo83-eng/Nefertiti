'use client'

import { useEffect, useRef, useState } from 'react'

type Props = Omit<React.VideoHTMLAttributes<HTMLVideoElement>, 'src' | 'preload'> & {
  src: string
  /** Lighter copy used on phones. */
  phoneSrc?: string
}

// A looping muted video that only starts downloading once it is close to the screen,
// and only plays while it is on screen.
export default function LazyVideo({ src, phoneSrc, ...rest }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const [url, setUrl] = useState<string>()

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const near = new IntersectionObserver(
      (e) => {
        if (e.some((x) => x.isIntersecting)) {
          setUrl(phoneSrc && window.matchMedia('(max-width: 600px)').matches ? phoneSrc : src)
          near.disconnect()
        }
      },
      { rootMargin: '400px' },
    )
    const seen = new IntersectionObserver((e) => {
      if (e[e.length - 1].isIntersecting) v.play().catch(() => {})
      else v.pause()
    })
    near.observe(v)
    seen.observe(v)
    return () => {
      near.disconnect()
      seen.disconnect()
    }
  }, [src, phoneSrc])

  return <video ref={ref} src={url} preload="none" autoPlay muted loop playsInline {...rest} />
}
