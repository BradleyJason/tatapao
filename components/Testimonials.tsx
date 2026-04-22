'use client'

import { useEffect, useRef, useState } from 'react'

const SLIDES = [
  {
    quote: 'Tata PAO a transformé notre mariage en un souvenir inoubliable. Le ndolè était divin, le service impeccable, et surtout cette chaleur humaine qui a enveloppé tous nos invités, des grand-mères aux cousines de Paris.',
    author: 'Aïcha & Jonas',
    event: 'Mariage · 220 convives · Juin 2025',
  },
  {
    quote: "Mur à champagne, fumée blanche à l'apéro, et un buffet qui a laissé tout le monde bouche bée. On nous en parle encore six mois après. Merci mille fois à toute l'équipe.",
    author: 'Marina & David',
    event: 'Mariage · 180 convives · Septembre 2025',
  },
  {
    quote: "Le professionnalisme de Tata PAO n'a d'égal que sa bienveillance. Elle a su s'adapter à un mariage métissé avec une élégance rare. Les saveurs camerounaises ont conquis jusqu'à ma belle-famille bretonne.",
    author: 'Clémentine & Arnaud',
    event: 'Mariage · 140 convives · Mai 2025',
  },
  {
    quote: "Anniversaire surprise de ma mère, 80 personnes. Tata et son équipe sont arrivés à l'heure, ont tout mis en place avec une efficacité impressionnante, et le Poulet DG était à tomber. Je recommande les yeux fermés.",
    author: 'Sylvain K.',
    event: 'Anniversaire · 80 convives · Février 2026',
  },
]

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const headRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef(0)

  function startTimer() {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      if (stageRef.current) stageRef.current.dataset.dir = 'next'
      setActiveIdx(prev => (prev + 1) % SLIDES.length)
    }, 7000)
  }

  function go(i: number, dir: 'next' | 'prev') {
    const newIdx = (i + SLIDES.length) % SLIDES.length
    if (newIdx === activeIdx) return
    if (stageRef.current) stageRef.current.dataset.dir = dir
    setActiveIdx(newIdx)
    startTimer()
  }

  useEffect(() => {
    startTimer()
    const el = headRef.current
    if (!el) return () => { if (timerRef.current) clearInterval(timerRef.current) }
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('testi-head--visible'); obs.disconnect() } },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => { if (timerRef.current) clearInterval(timerRef.current); obs.disconnect() }
  }, [])

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX
  }

  function handleTouchEnd(e: React.TouchEvent) {
    const delta = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(delta) > 50) go(activeIdx + (delta > 0 ? 1 : -1), delta > 0 ? 'next' : 'prev')
  }

  return (
    <section className="testimonials" id="temoignages">
      <div className="container">
        <div className="section-head testi-section-head" ref={headRef}>
          <div className="eyebrow">Témoignages</div>
          <h2>
            Ce que disent <span className="script">nos mariés</span>
          </h2>
        </div>

        <div
          className="testi-stage"
          ref={stageRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {SLIDES.map((s, i) => (
            <div key={i} className={`testi-slide${i === activeIdx ? ' active' : ''}`}>
              <div className="stars">
                {[0, 1, 2, 3, 4].map(j => <span key={j} className="star">★</span>)}
              </div>
              <blockquote>{s.quote}</blockquote>
              <div className="author">{s.author}</div>
              <div className="event">{s.event}</div>
            </div>
          ))}
        </div>

        <div className="testi-progress">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              className={`testi-prog-seg${i === activeIdx ? ' active' : ''}`}
              onClick={() => go(i, i > activeIdx ? 'next' : 'prev')}
              aria-label={`Témoignage ${i + 1}`}
              suppressHydrationWarning
            >
              <span className="testi-prog-fill" />
            </button>
          ))}
        </div>

        <div className="testi-nav">
          <button onClick={() => go(activeIdx - 1, 'prev')} aria-label="Précédent" suppressHydrationWarning>‹</button>
          <button onClick={() => go(activeIdx + 1, 'next')} aria-label="Suivant" suppressHydrationWarning>›</button>
        </div>
      </div>
    </section>
  )
}
