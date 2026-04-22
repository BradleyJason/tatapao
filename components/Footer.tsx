'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'

export default function Footer() {
  const colsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = colsRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('footer-cols--visible'); obs.disconnect() } },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <footer className="footer">
      <div className="container footer-cols" ref={colsRef}>

        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-tata">TATA</span>
            <span className="footer-logo-mark">/</span>
            <span className="footer-logo-pao">Pao</span>
          </div>
          <div className="footer-tagline">Traiteur · Breuillet · Île-de-France</div>
          <p>Cuisine camerounaise et événementiel haut de gamme. Mariages, réceptions, livraison.</p>
          <div className="socials">
            <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="4"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
              </svg>
            </a>
            <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2.5V12h2.5V9.8c0-2.5 1.5-3.8 3.7-3.8 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12Z"/>
              </svg>
            </a>
            <a href="https://wa.me/33764838291" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.7 14.3c-.2.7-1.2 1.3-1.8 1.4-.5.1-1.1.1-1.8-.1a16 16 0 0 1-7.7-7.2c-.5-.9-.8-1.9-.7-2.6 0-.7.5-1.4 1-1.7.3-.3.7-.3 1-.3h.3l.7 1.5c.1.3.1.6-.1.8-.2.3-.3.4-.5.6-.2.2-.4.4-.2.8a8 8 0 0 0 3.7 3.3c.5.2.7.2 1-.2.3-.3.6-.8.9-1 .3-.2.5-.2.8-.1l1.6.7c.2.2.3.5.1 1Z"/>
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h5>La maison</h5>
          <ul>
            <li><Link href="/#manifeste">Manifeste</Link></li>
            <li><Link href="/a-propos">À propos</Link></li>
            <li><Link href="/#temoignages">Témoignages</Link></li>
            <li><Link href="/#blog">Journal</Link></li>
          </ul>
        </div>

        <div>
          <h5>Prestations</h5>
          <ul>
            <li><Link href="/formules">Nos formules</Link></li>
            <li><Link href="/#mariages">Mariages</Link></li>
            <li><Link href="/formules#location">Location vaisselle</Link></li>
            <li><Link href="/formules#devis">Devis en ligne</Link></li>
          </ul>
        </div>

        <div className="footer-contact-col">
          <h5>Contact</h5>
          <ul>
            <li>
              <a href="tel:0764838291">
                <svg className="footer-ci" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.15.97.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.9.34 1.84.55 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
                07 64 83 82 91
              </a>
            </li>
            <li>
              <a href="mailto:tatapaofood@gmail.com">
                <svg className="footer-ci" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                tatapaofood@gmail.com
              </a>
            </li>
            <li className="footer-ci-item">
              <svg className="footer-ci" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              Breuillet, 91650
            </li>
            <li className="footer-ci-item">
              <svg className="footer-ci" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              Lundi – Samedi · 9h à 19h
            </li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <div>© 2026 Tata PAO Traiteur · Tous droits réservés</div>
        <div className="footer-bottom-center">Fait avec soin en Île-de-France</div>
        <div className="footer-bottom-links">
          <Link href="/mentions-legales">Mentions légales</Link>
          {' · '}
          <Link href="/cgv">CGV</Link>
          {' · '}
          <Link href="/confidentialite">Confidentialité</Link>
        </div>
      </div>
    </footer>
  )
}
