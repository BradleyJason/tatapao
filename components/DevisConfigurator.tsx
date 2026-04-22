'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'

interface Option {
  label: string
  cost: number
  costPer: number
  on: boolean
}

const FORMULES = [
  { name: 'Standard', price: 25 },
  { name: 'Platine',  price: 35 },
  { name: 'Silver',   price: 52 },
  { name: 'Gold',     price: 63 },
  { name: 'Diamond',  price: 75 },
]

const INITIAL_OPTIONS: Option[] = [
  { label: 'Mur à champagne (74 flûtes)', cost: 210, costPer: 0, on: false },
  { label: 'Fontaine de chocolat', cost: 250, costPer: 0, on: true },
  { label: 'Sortie de gâteau · fumée blanche', cost: 400, costPer: 0, on: false },
  { label: 'Service & découpe du gâteau', cost: 150, costPer: 0, on: false },
  { label: 'Location vaisselle · Elégance', cost: 0, costPer: 5.5, on: false },
]

export default function DevisConfigurator() {
  const [guests, setGuests] = useState(80)
  const [formuleIdx, setFormuleIdx] = useState(3)
  const [options, setOptions] = useState<Option[]>(INITIAL_OPTIONS)
  const sectionRef = useRef<HTMLElement>(null)
  const animFrameRef = useRef<number | null>(null)
  const fromTotalRef = useRef<number | null>(null)
  const [displayTotal, setDisplayTotal] = useState<number | null>(null)

  const formule = FORMULES[formuleIdx]

  const compute = useCallback(() => {
    const base = guests * formule.price
    let total = base
    const rows: { label: string; val: number }[] = [
      { label: `${formule.name} × ${guests}`, val: base },
    ]
    for (const opt of options) {
      if (!opt.on) continue
      const c = opt.costPer > 0 ? Math.round(opt.costPer * guests) : opt.cost
      total += c
      rows.push({ label: opt.label, val: c })
    }
    return { total, rows }
  }, [guests, formule, options])

  const { total, rows } = compute()

  useEffect(() => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    const from = fromTotalRef.current ?? total
    const to = total
    const start = Date.now()
    const duration = 400
    function tick() {
      const progress = Math.min((Date.now() - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayTotal(Math.round(from + (to - from) * eased))
      if (progress < 1) { animFrameRef.current = requestAnimationFrame(tick) }
      else { fromTotalRef.current = to; animFrameRef.current = null }
    }
    animFrameRef.current = requestAnimationFrame(tick)
    return () => { if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current) }
  }, [total])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('devis--visible'); obs.disconnect() } },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  function toggleOption(i: number) {
    setOptions((prev) =>
      prev.map((o, idx) => (idx === i ? { ...o, on: !o.on } : o))
    )
  }

  const sliderPct = Math.round(((guests - 30) / (400 - 30)) * 100)
  const shownTotal = displayTotal ?? total

  return (
    <section className="devis" id="devis" ref={sectionRef}>
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Estimer mon événement</div>
          <h2>
            Votre devis, <span className="script">en quelques gestes.</span>
          </h2>
          <p>Un premier chiffrage, transparent et immédiat. Pour un devis définitif, prenons le temps d'un échange.</p>
        </div>

        <div className="devis-grid">
          <div className="devis-config">
            <div className="devis-row">
              <label>Nombre de convives</label>
              <div className="val-display">{guests} personnes</div>
              <input
                type="range"
                min={30}
                max={400}
                step={5}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                style={{ '--slider-pct': `${sliderPct}%` } as React.CSSProperties}
                suppressHydrationWarning
              />
            </div>

            <div className="devis-row">
              <label>Formule souhaitée</label>
              <div className="devis-pills">
                {FORMULES.map((f, i) => (
                  <button
                    key={f.name}
                    className={`devis-pill${formuleIdx === i ? ' active' : ''}`}
                    onClick={() => setFormuleIdx(i)}
                    suppressHydrationWarning
                  >
                    {f.name} · {f.price}€
                  </button>
                ))}
              </div>
            </div>

            <div className="devis-row">
              <label>Options</label>
              {options.map((opt, i) => (
                <div
                  key={opt.label}
                  className={`devis-check${opt.on ? ' on' : ''}`}
                  onClick={() => toggleOption(i)}
                >
                  <div>
                    <div className="label">{opt.label}</div>
                    <div className="sub">
                      {opt.costPer > 0
                        ? `${opt.costPer.toFixed(2).replace('.', ',')} € / personne · Min. 50`
                        : `${opt.cost.toLocaleString('fr-FR')} € forfait`}
                    </div>
                  </div>
                  <div className="toggle" />
                </div>
              ))}
            </div>
          </div>

          <aside className="devis-estimate">
            <div className="eyebrow">Estimation</div>
            <h3>
              Votre réception<br />
              <span style={{ fontSize: '1.25rem', opacity: 0.75 }}>
                · {guests} convives · {formule.name}
              </span>
            </h3>
            <div className="total-line">
              <div className="total">
                {shownTotal.toLocaleString('fr-FR')}<span className="total-cur">€</span>
              </div>
              <div><small>TTC estimé</small></div>
            </div>
            <div className="breakdown">
              {rows.map((r) => (
                <div key={r.label} className="breakdown-row">
                  <span>{r.label}</span>
                  <span>{r.val.toLocaleString('fr-FR')} €</span>
                </div>
              ))}
            </div>
            <p className="note">
              Estimation indicative, hors location vaisselle sur-mesure et livraison (calculée selon distance). Un devis personnalisé est établi après notre premier échange.
            </p>
            <Link href="/#contact" className="btn">
              Demander un devis ferme <span className="arrow" />
            </Link>
          </aside>
        </div>
      </div>
    </section>
  )
}
