'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

export default function Mariages() {
  const stepsRef = useRef<HTMLDivElement>(null)
  const quoteRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observe = (el: HTMLElement | null, cls: string) => {
      if (!el) return () => {}
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) { el.classList.add(cls); obs.disconnect() } },
        { threshold: 0.15 }
      )
      obs.observe(el)
      return () => obs.disconnect()
    }
    const c1 = observe(stepsRef.current, 'mariages-steps--visible')
    const c2 = observe(quoteRef.current, 'mariages-quote--visible')
    return () => { c1(); c2() }
  }, [])

  return (
    <section className="mariages" id="mariages">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Mariages &amp; grandes réceptions</div>
          <h2>
            Le plus beau jour,{' '}
            <span className="script">mérite la plus belle table.</span>
          </h2>
          <p>
            Nous accompagnons chaque couple avec une attention singulière, de la dégustation privée aux derniers convives. Traditions camerounaises ou cérémonies métissées, votre histoire est la nôtre.
          </p>
        </div>

        <div className="mariages-hero-img">
          <div className="mariages-hero-img-inner">
            <Image
              src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1800&q=80"
              alt="Mariage orchestré par Tata PAO"
              fill
              sizes="100vw"
              style={{ objectFit: 'cover' }}
              priority={false}
            />
          </div>
          <div className="mariages-overlay-text">
            <div className="script">Leur jour,</div>
            <h3>orchestré avec tendresse.</h3>
          </div>
        </div>

        <div className="mariages-steps" ref={stepsRef}>
          <div className="mariages-step">
            <div className="num">01</div>
            <h4>Premier rendez-vous</h4>
            <p>Autour d'un thé, on écoute votre histoire, vos traditions, vos envies. On cadre la date, le lieu, le nombre de convives.</p>
          </div>
          <div className="mariages-step">
            <div className="num">02</div>
            <h4>Dégustation privée</h4>
            <p>Vous venez goûter les plats sélectionnés, ajuster les saveurs, composer votre menu sur-mesure avec Tata PAO elle-même.</p>
          </div>
          <div className="mariages-step">
            <div className="num">03</div>
            <h4>Orchestration du jour J</h4>
            <p>Mise en place, nappage, fumée blanche, mur à champagne. Notre équipe prend les commandes, vous, vous profitez.</p>
          </div>
          <div className="mariages-step">
            <div className="num">04</div>
            <h4>Souvenirs à partager</h4>
            <p>Un service qui dure, des assiettes qui reviennent, des sourires. Nous ne partons qu'une fois votre dernier invité servi.</p>
          </div>
        </div>

        <div className="mariages-quote" ref={quoteRef}>
          <p>
            <span className="quote-mark quote-mark--open">«</span>
            {' '}Une table de mariage, c'est la première fois que deux familles mangent ensemble. Tout doit être parfait.{' '}
            <span className="quote-mark quote-mark--close">»</span>
          </p>
          <cite>Tata PAO</cite>
        </div>
      </div>
    </section>
  )
}
