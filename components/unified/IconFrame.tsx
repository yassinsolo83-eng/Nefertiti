import type { PageIconName } from '@/components/PageIcon'
import s from './layout.module.css'

// The page emblem in a picture-sized frame, for places that have no photo or logo
export default function IconFrame({ icon, className = '' }: { icon: PageIconName; className?: string }) {
  return (
    <div className={`${s.frame} ${className}`} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/brand/icon-${icon}.webp`} alt="" decoding="async" />
    </div>
  )
}
