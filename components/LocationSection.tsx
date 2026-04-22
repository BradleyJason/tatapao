'use client'

import { useEffect, useRef } from 'react'

const OPTIONS = [
  { label: 'Tables pour buffet', price: '10' },
  { label: 'Nappes à buffet', price: '5' },
  { label: 'Kit de service', price: '3' },
  { label: 'Ensemble présentoirs', price: '60' },
  { label: 'Mur à champagne (74 flûtes)', price: '210' },
  { label: 'Sortie & découpe du gâteau', price: '150' },
  { label: 'Animation fumée blanche · gâteau', price: '400' },
  { label: 'Fumée blanche · apéro', price: '100' },
  { label: 'Fontaine de chocolat', price: '250' },
  { label: 'Marmite chauffante argentée', price: '14' },
  { label: 'Marmite chauffante or', price: '20' },
  { label: "Maître d'hôtel · heure sup.", price: '25' },
]

export default function LocationSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const grid = gridRef.current
    if (!section || !grid) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { section.classList.add('location--visible'); obs.disconnect() } },
      { threshold: 0.1 }
    )
    obs.observe(grid)
    return () => obs.disconnect()
  }, [])

  return (
    <section className="location" id="location" ref={sectionRef}>
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Location vaisselle &amp; couverts</div>
          <h2>
            La table dressée, <span className="script">jusqu'au moindre détail.</span>
          </h2>
          <p>
            Trois formules pensées pour accompagner nos prestations traiteur, ou pour vos réceptions en totale autonomie. Minimum 50 personnes.
          </p>
        </div>

        <div className="location-grid" ref={gridRef}>
          <div className="location-card">
            <div className="price-bar">
              <span className="num">3,50€</span>
              <span className="per">/ personne</span>
            </div>
            <h4>Essentielle</h4>
            <ul>
              <li>Grande assiette porcelaine</li>
              <li>Couteau · Fourchette</li>
              <li>Verre à eau</li>
            </ul>
          </div>
          <div className="location-card featured">
            <div className="price-bar">
              <span className="num">4,50€</span>
              <span className="per">/ personne</span>
            </div>
            <h4>Classique</h4>
            <ul>
              <li>Grande assiette &amp; assiette dessert</li>
              <li>Couteau · Fourchette · Cuillère dessert</li>
              <li>Verre à eau ou à vin</li>
              <li>Flûte à champagne</li>
            </ul>
          </div>
          <div className="location-card">
            <div className="price-bar">
              <span className="num">5,50€</span>
              <span className="per">/ personne</span>
            </div>
            <h4>Elégance</h4>
            <ul>
              <li>Grande assiette &amp; assiette dessert</li>
              <li>Couteau · Fourchette · Cuillère dessert</li>
              <li>Verre à eau 40cl</li>
              <li>Verre à vin &amp; flûte à champagne</li>
            </ul>
          </div>
        </div>

        <div className="location-options">
          <h4>Options &amp; prestations complémentaires</h4>
          <div className="grid">
            {OPTIONS.map((o) => (
              <div key={o.label} className="opt">
                <span>{o.label}</span>
                <span className="opt-price">{o.price} €</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
