'use client'

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Img from '@/components/Img'
import { useUi } from '@/components/LocaleProvider'
import s from './deck.module.css'

type Card = { title: string; text: string; image: string }

const two = (n: number) => String(n).padStart(2, '0')
const FLY_MS = 220
// A tiny copy, stretched, gives the soft backdrop without a costly CSS blur
const tiny = (url: string) => (url.startsWith('https://cdn.sanity.io/') && !url.includes('?') ? `${url}?w=32&auto=format&q=40` : url)
// How the cards under the top one peek out, like a hand of playing cards
const FAN = [
  'translate(0, 0) rotate(0deg)',
  'translate(14px, 8px) rotate(5deg)',
  'translate(-14px, 14px) rotate(-5deg)',
  'translate(6px, 22px) rotate(2deg)',
]
const away = (side: number) => `translate(${side * 125}%, 0) rotate(${side * 18}deg)`
const still = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.cMotion === 'still'

/** A stack of photo cards that the visitor flicks through by hand (touch, mouse, arrows or keys). */
export default function CardDeck({ cards, label }: { cards: Card[]; label: string }) {
  const t = useUi().common
  const n = cards.length
  const [top, setTop] = useState(0)
  // A card flying off the deck (next), or waiting outside to slide back onto it (previous)
  const [moving, setMoving] = useState<{ index: number; side: 1 | -1; back: boolean } | null>(null)
  const start = useRef<{ x: number; at: number } | null>(null)
  const cardRefs = useRef<(HTMLLIElement | null)[]>([])

  // While the finger is down the top card is moved directly, without re-rendering the deck
  const follow = (dx: number | null) => {
    const el = cardRefs.current[top]
    if (!el) return
    el.style.transition = dx === null ? '' : 'none'
    el.style.transform = dx === null ? FAN[0] : `translate3d(${dx}px, 0, 0) rotate(${dx / 20}deg)`
  }
  const timer = useRef<number | undefined>(undefined)

  const next = (side: 1 | -1 = -1) => {
    window.clearTimeout(timer.current)
    const el = cardRefs.current[top]
    if (el) el.style.transition = ''
    if (!still()) {
      setMoving({ index: top, side, back: false })
      timer.current = window.setTimeout(() => setMoving(null), FLY_MS)
    }
    setTop((top + 1) % n)
  }

  const previous = () => {
    window.clearTimeout(timer.current)
    const index = (top - 1 + n) % n
    if (!still()) {
      setMoving({ index, side: -1, back: true })
      timer.current = window.setTimeout(() => setMoving(null), 30)
    } else setMoving(null)
    setTop(index)
  }

  const onPointerDown = (e: PointerEvent<HTMLUListElement>) => {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    start.current = { x: e.clientX, at: e.timeStamp }
  }
  const onPointerMove = (e: PointerEvent<HTMLUListElement>) => {
    if (start.current) follow(e.clientX - start.current.x)
  }
  const onPointerEnd = (e: PointerEvent<HTMLUListElement>) => {
    if (!start.current) return
    const dx = e.clientX - start.current.x
    const flick = Math.abs(dx) > 16 && e.timeStamp - start.current.at < 300
    start.current = null
    if (e.type === 'pointerup' && (Math.abs(dx) > 50 || flick)) next(dx > 0 ? 1 : -1)
    else follow(null)
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') next()
    else if (e.key === 'ArrowLeft') previous()
    else return
    e.preventDefault()
  }

  const styleOf = (i: number): CSSProperties => {
    const depth = (i - top + n) % n
    if (moving?.index === i) {
      return { transform: away(moving.side), zIndex: 30, ...(moving.back ? { transition: 'none' } : {}) }
    }
    const shown = depth < FAN.length
    // Cards deeper in the pile keep their space but are not painted
    return {
      transform: FAN[Math.min(depth, FAN.length - 1)],
      zIndex: shown ? 20 - depth : 0,
      visibility: shown ? 'visible' : 'hidden',
    }
  }

  return (
    <div className={s.deck} role="region" aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown}>
      <ul
        className={s.stack}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
      >
        {cards.map((card, i) => {
          const depth = (i - top + n) % n
          // Fetch the next few photos (and the previous one) before they are needed
          const near = depth <= FAN.length || depth === n - 1
          return (
            <li
              key={card.title}
              ref={(el) => { cardRefs.current[i] = el }}
              className={s.card}
              style={styleOf(i)}
              inert={depth !== 0}
            >
              <div className={s.photo}>
                <Img src={tiny(card.image)} alt="" className={s.fill} draggable={false} />
                <Img
                  src={card.image}
                  alt={card.title}
                  className={s.shot}
                  draggable={false}
                  sizes="(max-width: 480px) 90vw, 400px"
                  priority={i === 0}
                  loading={near ? 'eager' : 'lazy'}
                />
              </div>
              <h2 className={s.title}>{card.title}</h2>
              <p className={s.text}>{card.text}</p>
            </li>
          )
        })}
      </ul>

      <div className={s.controls}>
        <button type="button" className={s.arrow} onClick={previous} aria-label={t.previous}>
          <ArrowLeft size={18} />
        </button>
        <span className={s.count} aria-live="polite">{two(top + 1)} / {two(n)}</span>
        <button type="button" className={s.arrow} onClick={() => next()} aria-label={t.next}>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}
