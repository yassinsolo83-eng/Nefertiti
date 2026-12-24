'use client'

import BrandLogo from '@/components/BrandLogo'
import VisitorCounter from '@/components/VisitorCounter'
import { IdCard, Mail, MapPin } from 'lucide-react'
import SocialIcons from '@/components/SocialIcons'
import { useSiteSettings } from '@/components/SiteSettingsProvider'
import { BrandBand } from '@/components/Motif'
import Link from '@/components/LocLink'
import { useUi } from '@/components/LocaleProvider'

const NAV_DEFAULT = [
  ['About', '/about'],
  ['Destinations', '/destinations'],
  ['Retreats', '/retreats'],
  ['Experiences', '/experiences'],
  ['Services', '/services'],
  ['Partners', '/partners'],
  ['How It Works', '/how-it-works'],
  ['Contact', '/contact'],
]

export default function SiteFooter({ visitors = false }: { visitors?: boolean }) {
  const t = useUi().footer
  const { contactEmail, socialLinks, whatsappLink, texts, menuItems } = useSiteSettings()
  const NAV = menuItems && menuItems.length ? menuItems : NAV_DEFAULT
  const socials: [string, string][] = whatsappLink ? [...socialLinks, ['WhatsApp', whatsappLink]] : socialLinks

  return (
    <footer>
      <BrandBand className="footer-band" />
      <div className="footer-brand">
        <BrandLogo className="brand-logo-footer" />
        <p className="footer-tagline">{texts?.footerTagline}</p>
        <p>{texts?.footerLine1}</p>
        <p>{texts?.footerLine2}</p>
        {visitors && <VisitorCounter />}
      </div>
      <div className="footer-links">
        <div>
          <p className="footer-label">{t.navigate}</p>
          {NAV.map(([label, href]) => (
            <Link key={label} href={href}>{label}</Link>
          ))}
          {!NAV.some(([, href]) => href === '/journal') && <Link href="/journal">{t.journal}</Link>}
        </div>
        <div>
          <p className="footer-label">{t.contact}</p>
          <a className="footer-email" href={`mailto:${contactEmail}`}><Mail size={14} /> {contactEmail}</a>
          <p><MapPin size={14} /> {texts?.footerLocation}</p>
          <Link href="/card"><IdCard size={14} /> {t.card}</Link>
          <SocialIcons links={socials} />
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {t.rights}</span>
        <span className="footer-legal">
          <Link href="/terms">{t.terms}</Link>
          <Link href="/privacy">{t.privacy}</Link>
          <Link href="/privacy#cookies">{t.cookies}</Link>
        </span>
        <span>{texts?.footerSignoff}</span>
      </div>
      <p className="footer-credit">
        Made by <a href="https://madebykareem.com" target="_blank" rel="noopener noreferrer">Kareem</a>
      </p>
    </footer>
  )
}
