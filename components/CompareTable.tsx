'use client'

import { useEffect, useRef } from 'react'

const ROWS = [
  { label: 'Entrées · plats · accompagnements', std: true, plt: true, slv: true, gld: true, dmd: true },
  { label: 'Desserts', std: false, plt: true, slv: true, gld: true, dmd: true },
  { label: 'Cocktail d\'accueil / vin d\'honneur', std: false, plt: false, slv: true, gld: true, dmd: true },
  { label: 'Mignardises salées & sucrées', std: false, plt: false, slv: 'partiel', gld: true, dmd: true },
  { label: 'Jus maison bissap · baobab · mojito', std: false, plt: false, slv: '2 jus', gld: '4 jus', dmd: '5 jus' },
  { label: 'Fontaine de chocolat', std: false, plt: false, slv: false, gld: true, dmd: true },
  { label: 'Effet fumée blanche - apéritif', std: false, plt: false, slv: false, gld: true, dmd: true },
  { label: 'Mur à champagne', std: false, plt: false, slv: false, gld: false, dmd: true },
  { label: 'Sortie de gâteau - fumée blanche', std: false, plt: false, slv: false, gld: false, dmd: true },
  { label: 'Maître d\'hôtel (heures incluses)', std: '4 h', plt: '4 h', slv: '8 h', gld: '8 h', dmd: '8 h' },
  { label: 'Service marmites & kits', std: 'Argenté', plt: 'Argenté', slv: 'Or', gld: 'Or', dmd: 'Or' },
]

type CellValue = boolean | string

function Cell({ val, featured }: { val: CellValue; featured?: boolean }) {
  const cls = featured ? 'featured' : ''
  if (val === true) return <td className={cls}><span className="check">●</span></td>
  if (val === false) return <td className={cls}><span className="dash">×</span></td>
  return <td className={cls}>{val}</td>
}

export default function CompareTable() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('compare--visible'); obs.disconnect() } },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section className="compare" id="compare" ref={sectionRef}>
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Comparateur</div>
          <h2>
            Trouvez votre <span className="script">juste</span> formule
          </h2>
          <p>En un coup d'oeil, ce que chaque formule inclut. Besoin d'un conseil ? Notre équipe vous guide.</p>
        </div>
        <div className="compare-scroll" style={{ overflowX: 'auto' }}>
          <table className="compare-table">
            <thead>
              <tr>
                <th />
                <th>Standard<span className="price">25€</span></th>
                <th>Platine<span className="price">35€</span></th>
                <th>Silver<span className="price">52€</span></th>
                <th className="featured">Gold<span className="price">63€</span></th>
                <th>Diamond<span className="price">75€</span></th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.label}>
                  <td>{row.label}</td>
                  <Cell val={row.std} />
                  <Cell val={row.plt} />
                  <Cell val={row.slv} />
                  <Cell val={row.gld} featured />
                  <Cell val={row.dmd} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
