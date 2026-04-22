'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LINKS_LEFT = [
  { href: '/', label: 'La Maison' },
  { href: '/formules', label: 'Formules' },
]

const LINKS_RIGHT = [
  { href: '/galerie', label: 'Galerie' },
  { href: '/a-propos', label: 'A propos' },
]

const ALL_LINKS = [...LINKS_LEFT, ...LINKS_RIGHT]

function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 40"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 8 C15 12 15 17 12 20 C9 17 9 12 12 8 Z" strokeWidth="1.3" />
      <path d="M12 32 C15 28 15 23 12 20 C9 23 9 28 12 32 Z" strokeWidth="1.3" />
      <path d="M4 20 C8 17 11 17 12 20 C11 23 8 23 4 20 Z" strokeWidth="1.3" />
      <path d="M20 20 C16 17 13 17 12 20 C13 23 16 23 20 20 Z" strokeWidth="1.3" />
      <circle cx="12" cy="20" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [onHero, setOnHero] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    function update() {
      const y = window.scrollY
      setScrolled(y > 40)
      setOnHero(isHome && y < window.innerHeight - 80)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [isHome])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const navClass = ['nav', scrolled ? 'scrolled' : '', onHero && isHome ? 'on-hero' : '']
    .filter(Boolean).join(' ')

  return (
    <>
      <nav className={navClass} id="nav">

        <div className="nav-left">
          <ul className="nav-links">
            {LINKS_LEFT.map((link, i) => (
              <li key={link.href} style={{ '--i': i } as React.CSSProperties}>
                <Link href={link.href} className={pathname === link.href ? 'active' : ''}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <span className="nav-sep" />
        </div>

        <Link href="/" className="nav-logo" aria-label="Tata Pao — Accueil">
          <span className="logo-tata">Tata</span>
          <BrandMark className="logo-mark" />
          <span className="logo-pao">Pao</span>
        </Link>

        <div className="nav-right">
          <span className="nav-sep" />
          <ul className="nav-links">
            {LINKS_RIGHT.map((link, i) => (
              <li key={link.href} style={{ '--i': i + 2 } as React.CSSProperties}>
                <Link href={link.href} className={pathname === link.href ? 'active' : ''}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/#contact" className="nav-cta" suppressHydrationWarning>
            Demander un devis
          </Link>
        </div>

        <button
          className={`burger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          suppressHydrationWarning
        >
          <span /><span /><span />
        </button>

      </nav>

      <div className={`mobile-drawer${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen}>
        <div className="drawer-overlay" onClick={() => setMenuOpen(false)} />
        <div className="drawer-panel">
          <div className="drawer-logo">
            <span className="logo-tata">Tata</span>
            <BrandMark className="logo-mark" />
            <span className="logo-pao">Pao</span>
          </div>
          <ul className="drawer-links">
            {ALL_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={pathname === link.href ? 'active' : ''}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/#contact" className="btn btn-primary drawer-cta" onClick={() => setMenuOpen(false)}>
            Demander un devis <span className="arrow" />
          </Link>
        </div>
      </div>
    </>
  )
}
