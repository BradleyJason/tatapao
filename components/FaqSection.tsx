'use client'

import { useEffect, useRef, useState } from 'react'

const FAQS = [
  {
    q: "A partir de combien de convives intervenez-vous ?",
    a: "Nos formules traiteur démarrent à 30 convives. Pour la location vaisselle seule, le minimum est fixé à 50 personnes. Pour des événements plus intimes, contactez-nous : nous proposons des prestations livraison adaptées.",
  },
  {
    q: "Combien de temps à l'avance faut-il réserver ?",
    a: "Pour un mariage, idéalement 6 à 9 mois à l'avance, nos samedis d'été se réservent très vite. Pour un événement privé, comptez 4 à 8 semaines. Une caution est demandée à la réservation pour bloquer la date.",
  },
  {
    q: "Dans quelle zone géographique intervenez-vous ?",
    a: "Nous sommes basés à Breuillet (91) et intervenons partout en Île-de-France sans supplément jusqu'à 50 km. Au-delà, un tarif de livraison est calculé selon la distance. Pour les mariages en régions, parlons-en.",
  },
  {
    q: "Proposez-vous des menus végétariens ou adaptés aux allergies ?",
    a: "Absolument. Chaque formule peut être adaptée, alternatives végétariennes, sans gluten, sans arachide, halal. Nous vous demandons simplement de nous prévenir au moins 2 semaines avant l'événement pour garantir l'approvisionnement.",
  },
  {
    q: "Peut-on goûter avant de réserver ?",
    a: "Oui, une dégustation privée est incluse pour les mariages à partir de la formule Silver. Pour les autres formules, une dégustation peut être organisée sur rendez-vous contre une participation symbolique, déduite de votre facture si vous réservez.",
  },
  {
    q: "Votre équipe reste-t-elle durant toute la soirée ?",
    a: "Nos formules Standard et Platine incluent un maître d'hôtel durant 4 heures. Silver, Gold et Diamond incluent 8 heures. Toute heure supplémentaire est facturée 25 /heure (tarif nuit). Nous ne partons jamais avant d'avoir servi votre dernier invité.",
  },
  {
    q: "Comment se passe le paiement ?",
    a: "30% d'acompte à la réservation, 40% un mois avant l'événement, solde le jour J. Nous acceptons les virements, chèques et cartes bancaires. Un devis détaillé vous est toujours remis avant tout engagement.",
  },
]

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const headRef = useRef<HTMLDivElement>(null)
  const answerRefs = useRef<(HTMLDivElement | null)[]>(Array(FAQS.length).fill(null))

  useEffect(() => {
    const cleanups: (() => void)[] = []

    // E — Entrée de section
    const head = headRef.current
    if (head) {
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) { head.classList.add('faq-head--visible'); obs.disconnect() } },
        { threshold: 0.3 }
      )
      obs.observe(head)
      cleanups.push(() => obs.disconnect())
    }

    // A — Stagger liste
    const list = listRef.current
    if (list) {
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) { list.classList.add('faq-list--visible'); obs.disconnect() } },
        { threshold: 0.1 }
      )
      obs.observe(list)
      cleanups.push(() => obs.disconnect())
    }

    return () => cleanups.forEach(fn => fn())
  }, [])

  // B — Hauteur réelle mesurée par JS
  function toggle(i: number) {
    if (openIdx !== null && answerRefs.current[openIdx]) {
      answerRefs.current[openIdx]!.style.height = '0'
    }
    if (openIdx === i) {
      setOpenIdx(null)
    } else {
      const el = answerRefs.current[i]
      if (el) el.style.height = `${el.scrollHeight}px`
      setOpenIdx(i)
    }
  }

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="section-head faq-section-head" ref={headRef}>
          <div className="eyebrow">Questions fréquentes</div>
          <h2>
            Tout ce qu'il faut <span className="script">savoir</span>
          </h2>
        </div>
        <div className="faq-list" ref={listRef}>
          {FAQS.map((item, i) => (
            <div key={i} className={`faq-item${openIdx === i ? ' open' : ''}`}>
              <button
                className="faq-q"
                onClick={() => toggle(i)}
                suppressHydrationWarning
              >
                {item.q}
                <span className="sign">+</span>
              </button>
              <div
                className="faq-a"
                ref={(el) => { answerRefs.current[i] = el }}
              >
                <div className="faq-a-inner">{item.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
