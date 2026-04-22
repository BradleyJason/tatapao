'use client'

import { useEffect, useRef, useState } from 'react'

const HANDLE = '@tata_pao_food'
const FOLLOWERS_TARGET = 12400

const IMAGES = [
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80',
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80',
  'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=500&q=80',
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500&q=80',
  'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500&q=80',
  'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=500&q=80',
]

const STATS = [
  { likes: 342, comments: 18 },
  { likes: 215, comments: 27 },
  { likes: 489, comments: 34 },
  { likes: 178, comments: 12 },
  { likes: 394, comments: 21 },
  { likes: 267, comments: 15 },
]

export default function InstagramSection() {
  const gridRef = useRef<HTMLDivElement>(null)
  const headRef = useRef<HTMLDivElement>(null)
  const [typed, setTyped] = useState('')
  const [followers, setFollowers] = useState(0)

  useEffect(() => {
    const cleanups: (() => void)[] = []

    // A — Stagger grid
    const grid = gridRef.current
    if (grid) {
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) { grid.classList.add('insta-grid--visible'); obs.disconnect() } },
        { threshold: 0.1 }
      )
      obs.observe(grid)
      cleanups.push(() => obs.disconnect())
    }

    // D + E — Typing + counter on head
    const head = headRef.current
    if (head) {
      let typeTimer: ReturnType<typeof setInterval>
      let counterTimer: ReturnType<typeof setInterval>
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return
          obs.disconnect()

          // D — Typing
          let charIdx = 0
          typeTimer = setInterval(() => {
            charIdx++
            setTyped(HANDLE.slice(0, charIdx))
            if (charIdx >= HANDLE.length) clearInterval(typeTimer)
          }, 75)

          // E — Counter
          const start = Date.now()
          const duration = 1600
          counterTimer = setInterval(() => {
            const progress = Math.min((Date.now() - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setFollowers(Math.round(FOLLOWERS_TARGET * eased))
            if (progress >= 1) clearInterval(counterTimer)
          }, 16)
        },
        { threshold: 0.4 }
      )
      obs.observe(head)
      cleanups.push(() => { obs.disconnect(); clearInterval(typeTimer); clearInterval(counterTimer) })
    }

    return () => cleanups.forEach(fn => fn())
  }, [])

  const displayFollowers = `${(followers / 1000).toFixed(1)}k`

  return (
    <section className="insta">
      <div className="container">
        <div className="insta-head" ref={headRef}>
          <div className="eyebrow">Nous suivre</div>
          <span className="handle">
            {typed}
            {typed.length < HANDLE.length && <span className="handle-cursor">|</span>}
          </span>
          <div className="insta-followers">
            <span className="followers-count">{displayFollowers}</span>
            <span className="followers-label">abonnés</span>
          </div>
          <p style={{ color: 'var(--color-ink-soft)', maxWidth: '48ch', margin: '0 auto' }}>
            Les coulisses de la maison, les nouveaux mariages, les recettes qui préparent la prochaine formule.
          </p>
        </div>

        <div className="insta-grid" ref={gridRef}>
          {IMAGES.map((src, i) => (
            <div key={src} className="insta-tile">
              <div className="insta-bg" style={{ backgroundImage: `url('${src}')` }} />
              <div className="insta-overlay">
                <div className="insta-stats">
                  <span>♥ {STATS[i].likes}</span>
                  <span>✦ {STATS[i].comments}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="insta-cta">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Voir notre Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
