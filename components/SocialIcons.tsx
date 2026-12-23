// Social icons drawn in the identity's lotus style. Only real profile links are shown (never bare placeholders like https://instagram.com).
type Props = { links: [string, string][]; className?: string }

const ART = ['instagram', 'facebook', 'linkedin', 'whatsapp']

function isProfileLink(url: string) {
  try {
    return new URL(url).pathname.replace(/\/$/, '').length > 1
  } catch {
    return false
  }
}

export function SocialEmblem({ label, className = 'social-emblem' }: { label: string; className?: string }) {
  const art = ART.find((name) => label.toLowerCase().includes(name))
  if (!art) return <span className={className} aria-hidden="true">{label.slice(0, 2).toUpperCase()}</span>
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src={`/brand/social-${art}.webp`} alt="" width={128} height={128} loading="lazy" decoding="async" />
}

export default function SocialIcons({ links, className = '' }: Props) {
  const real = links.filter(([, url]) => isProfileLink(url))
  if (real.length === 0) return null
  return (
    <div className={`social-icons ${className}`}>
      {real.map(([label, url]) => (
        <a key={url} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
          <SocialEmblem label={label} className="social-art" />
        </a>
      ))}
    </div>
  )
}
