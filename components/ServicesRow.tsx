'use client'

import { useEffect, useRef } from 'react'

export default function ServicesRow() {
  const rowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = rowRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('services--visible'); obs.disconnect() } },
      { threshold: 0.2 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section style={{ padding: 0 }}>
      <div className="container">
        <div className="services-row" ref={rowRef}>
          <div className="service-cell">
            {/* Cloche */}
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="5" r="1.2" fill="currentColor" stroke="none"/>
              <path d="M4 14C4 9 7.6 6.2 12 6.2S20 9 20 14"/>
              <line x1="2" y1="14" x2="22" y2="14"/>
              <line x1="5" y1="18" x2="19" y2="18"/>
            </svg>
            <h4>Mariages</h4>
            <p>Du vin d'honneur au dessert, une orchestration sur-mesure</p>
          </div>
          <div className="service-cell">
            {/* Flûtes de champagne */}
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 3h3L9.5 12 8 13.5h3"/>
              <line x1="9.5" y1="13.5" x2="9.5" y2="20"/>
              <line x1="7" y1="20" x2="12" y2="20"/>
              <path d="M16 3h-3l1.5 9 1.5 1.5h-3"/>
              <line x1="14.5" y1="13.5" x2="14.5" y2="20"/>
              <line x1="12" y1="20" x2="17" y2="20"/>
            </svg>
            <h4>Événements privés</h4>
            <p>Anniversaires, baptêmes, soirées intimes à domicile</p>
          </div>
          <div className="service-cell">
            {/* Assiette + localisation */}
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="10" cy="11" r="7"/>
              <circle cx="10" cy="11" r="4"/>
              <path d="M17 8c1.5 0 4 1 4 4s-2.5 4-4 4"/>
              <line x1="17" y1="16" x2="21" y2="20"/>
            </svg>
            <h4>Livraison</h4>
            <p>Plats préparés livrés à votre porte, Île-de-France</p>
          </div>
          <div className="service-cell">
            {/* Couverts */}
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <line x1="9" y1="3" x2="9" y2="21"/>
              <path d="M7 3h4v5a2 2 0 0 1-2 2 2 2 0 0 1-2-2V3z"/>
              <line x1="15" y1="3" x2="15" y2="21"/>
              <path d="M15 3c2 0 3 1.5 3 3.5v2.5h-3"/>
            </svg>
            <h4>Location vaisselle</h4>
            <p>Assiettes, verres et matériel événementiel haut de gamme</p>
          </div>
        </div>
      </div>
    </section>
  )
}
