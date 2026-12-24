export type PageIconName =
  | 'sistrum' | 'felucca' | 'scarab' | 'obelisk' | 'anubis'
  | 'falcon' | 'eye-of-horus' | 'knot' | 'ankh-lotus' | 'scales'

// The page's own emblem (public/brand/icon-*.webp), between the side lines above or below the label
export default function PageIcon({ name, center = false }: { name: PageIconName; center?: boolean }) {
  return (
    <div className={`ornament page-icon${center ? ' ornament-center' : ''}`} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/brand/icon-${name}.webp`} alt="" decoding="async" />
    </div>
  )
}
