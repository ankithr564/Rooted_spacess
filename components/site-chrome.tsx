'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Menu, X } from 'lucide-react'
import { useSiteStore } from '@/lib/use-site-store'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Our Work', href: '/our-work' },
  { label: 'Contact', href: '/contact' },
]

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`brand ${light ? 'brand-light' : ''}`} aria-label="Rooted Spaces home">
      <svg className="brand-mark" viewBox="67 44 25 31" fill="none" aria-hidden="true">
        <path d="M69.84 68.52V57.24C69.84 51.72 74.28 47.28 79.68 47.28C85.20 47.28 89.52 51.72 89.52 57.24V68.52" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round"/>
        <line x1="79.68" y1="68.52" x2="79.68" y2="57.2" stroke="currentColor" strokeWidth="1.95" strokeLinecap="round"/>
        <path d="M79.68 62.88C76.20 62.88 74.76 60.36 74.76 57.84C77.52 57.84 79.68 59.64 79.68 62.88Z" fill="#8FA68A"/>
        <path d="M79.68 60.00C82.92 60.00 84.24 57.84 84.24 55.44C81.48 55.44 79.68 57.24 79.68 60.00Z" fill="#E08A5B"/>
        <path d="M79.68 68.52L76.56 72.00M79.68 68.52L82.92 72.00" stroke="#E08A5B" strokeWidth="2.0" strokeLinecap="round"/>
      </svg>
      <span>
        <b>ROOTED SPACES</b>
        <small>INTERIORS THAT GROW WITH YOU</small>
      </span>
    </Link>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const isHeroOverlay = pathname === '/'

  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 36)
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const solidHeader = !isHeroOverlay || scrolled || open

  return (
    <header className={`site-header ${solidHeader ? 'is-scrolled' : ''} ${isHeroOverlay ? '' : 'inner-header'}`}>
      <div className="nav-inner">
        <Brand light={!solidHeader} />
        <nav className={open ? 'nav-open' : ''} aria-label="Main navigation">
          {NAV_LINKS.map(link => {
            const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={active ? 'nav-link-active' : undefined}
                aria-current={active ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            )
          })}
          <Link className="mobile-book" href="/contact" onClick={() => setOpen(false)}>
            Book a consultation <ArrowUpRight size={15} />
          </Link>
        </nav>
        <Link className="nav-cta" href="/contact">
          Book a consultation <ArrowUpRight size={15} />
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>
      <span />
      {children}
    </div>
  )
}

export function SectionHead({
  label,
  title,
  text,
  light = false,
}: {
  label: string
  title: React.ReactNode
  text?: string
  light?: boolean
}) {
  return (
    <div className={`section-head ${light ? 'light-copy' : ''}`}>
      <Eyebrow light={light}>{label}</Eyebrow>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

export function SiteFooter() {
  const { content } = useSiteStore()
  const phoneHref = `tel:${content.phone.replace(/[^+\d]/g, '')}`

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Brand light />
          <p>
            Thoughtfully considered interiors,
            <br />
            rooted in the way you live.
          </p>
        </div>
        <div>
          <span className="footer-label">EXPLORE</span>
          <Link href="/about">About the studio</Link>
          <Link href="/services">Services</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/our-work">Our Work</Link>
          <Link href="/#process">Our process</Link>
        </div>
        <div>
          <span className="footer-label">GET IN TOUCH</span>
          <a href={phoneHref}>{content.phone}</a>
          <a href={`mailto:${content.email}`}>{content.email}</a>
          <a
            target="_blank"
            rel="noreferrer"
            href={`https://maps.google.com/?q=${encodeURIComponent(content.address)}`}
          >
            Jakkur, Bengaluru <ArrowUpRight size={13} />
          </a>
        </div>
        <div className="footer-cta">
          <span>Have a home in mind?</span>
          <Link className="footer-contact" href="/contact">
            Let&apos;s talk <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Rooted Spaces · Bengaluru</span>
        <span>Interiors that grow with you.</span>
        <Link href="/admin">Studio admin ↗</Link>
      </div>
      {content.phone.replace(/\D/g, '') && (
        <a className="whatsapp-link" href={`https://wa.me/${content.phone.replace(/\D/g, '')}?text=Hi%20Rooted%20Spaces%2C%20I%27d%20like%20to%20discuss%20my%20home.`}
          target="_blank" rel="noreferrer" aria-label="Chat with Rooted Spaces on WhatsApp" title="Chat on WhatsApp">
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none">
            <path d="M20.7 11.9a8.7 8.7 0 0 1-12.9 7.6L3 20.9l1.3-4.7A8.7 8.7 0 1 1 20.7 11.9Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M8.6 7.1c.4-.2.7-.1.9.3l.9 2c.1.3-.2.7-.8 1.3.6 1.4 2 2.8 3.5 3.3l.9-1.1c.2-.2.4-.3.7-.1l2 1c.3.2.3.5.2.9-.3 1.4-1.6 2.1-2.9 1.8-3.6-.8-6.9-3.9-7.5-7-.2-1 .4-2 1.2-2.4Z" fill="currentColor" />
          </svg>
        </a>
      )}
    </footer>
  )
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="public-site">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  )
}

export function Lightbox({
  image,
  title,
  caption,
  onClose,
}: {
  image: string
  title: string
  caption: string
  onClose: () => void
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <button className="lightbox-close" type="button" onClick={onClose} aria-label="Close image">
        <X />
      </button>
      <img src={image} alt={title} onClick={e => e.stopPropagation()} />
      <div className="lightbox-caption">
        <b>{title}</b>
        <span>{caption}</span>
      </div>
    </div>
  )
}

export function ToastBanner({ message }: { message: string }) {
  if (!message) return null
  return (
    <div role="status" className="toast-message">
      <Check size={17} />
      {message}
    </div>
  )
}
