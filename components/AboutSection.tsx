'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const STATS = [
  { target: 10, label: 'De maison' },
  { target: 400, label: 'Mariages servis' },
  { target: 12, label: 'Personnes, 1 famille' },
]

const VALUES = [
  { word: 'Authenticité', sub: 'Des recettes transmises, jamais trahies' },
  { word: 'Générosité', sub: 'Les assiettes toujours un peu trop pleines' },
  { word: 'Excellence', sub: 'Le détail qui change tout' },
]

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const valuesRef = useRef<HTMLElement>(null)
  const [counts, setCounts] = useState([0, 0, 0])
  const countStarted = useRef(false)

  // A + B + C + F — Scroll entrance + counters
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.classList.add('about--visible')

        if (!countStarted.current) {
          countStarted.current = true
          STATS.forEach((stat, idx) => {
            const start = Date.now()
            const duration = 1400
            function tick() {
              const progress = Math.min((Date.now() - start) / duration, 1)
              const eased = 1 - Math.pow(1 - progress, 3)
              setCounts(prev => {
                const next = [...prev]
                next[idx] = Math.round(stat.target * eased)
                return next
              })
              if (progress < 1) requestAnimationFrame(tick)
            }
            requestAnimationFrame(tick)
          })
        }
        obs.disconnect()
      },
      { threshold: 0.2 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // E — Values band entrance
  useEffect(() => {
    const el = valuesRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('about-values--visible'); obs.disconnect() } },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <section className="about" id="about" ref={sectionRef}>
        <div className="container">
          <div className="about-grid">

            {/* C — Image with clip-path reveal */}
            <div className="about-image">
              <Image
                src="https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=1000&q=80"
                alt="Tata PAO"
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
              />
            </div>

            {/* A — Text slides from right */}
            <div className="about-text">
              <div className="eyebrow">A propos</div>
              <h2>
                L'histoire de <span className="script">Tata PAO</span>
              </h2>
              <p className="intro">
                Tout a commencé dans une cuisine de Yaoundé, les tabliers noués serré, les enfants qui goûtaient la sauce sur la pointe d'une cuillère en bois.
              </p>
              <p>
                Arrivée en France en 2010, Tata PAO continue de cuisiner pour sa famille, ses voisins, les amis des amis. On vient d'abord pour son ndolè, on revient pour sa bienveillance. En 2015, elle fonde sa maison de traiteur à Breuillet, avec une idée simple : que la cuisine africaine ait droit de cité dans les grands événements, avec la même élégance que les plus belles tables.
              </p>
              <p>
                Dix ans plus tard, notre équipe compte douze personnes et nous avons l'honneur d'avoir nourri plus de quatre cents mariages. Toujours avec le même sourire. Toujours avec la même exigence.
              </p>

              {/* A + B + F — Stats with stagger, animated counter, animated line */}
              <div className="about-stats">
                <div className="about-stat">
                  <div className="big">
                    {counts[0]}<span style={{ fontSize: '0.6em' }}>ans</span>
                  </div>
                  <div className="lbl">De maison</div>
                </div>
                <div className="about-stat">
                  <div className="big">{counts[1]}+</div>
                  <div className="lbl">Mariages servis</div>
                </div>
                <div className="about-stat">
                  <div className="big">{counts[2]}</div>
                  <div className="lbl">Personnes, 1 famille</div>
                </div>
              </div>

              {/* D — CTA */}
              <div className="about-cta">
                <Link href="/formules" className="btn">
                  Voir nos formules <span className="arrow" />
                </Link>
                <Link href="/#contact" className="btn btn-primary">
                  Nous contacter <span className="arrow" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* E — Values band */}
      <section className="about-values" ref={valuesRef}>
        <div className="container">
          <div className="about-values-grid">
            {VALUES.map((v) => (
              <div key={v.word} className="about-value">
                <div className="value-word">{v.word}</div>
                <div className="value-sub">{v.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
