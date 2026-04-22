'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

const SLIDES = [
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1800&q=80',
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=1800&q=80',
  'https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?w=1800&q=80',
  'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1800&q=80',
]

export default function Hero() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [fast, setFast] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  function goSlide(i: number) {
    setActiveIdx((i + SLIDES.length) % SLIDES.length)
  }

  function startTimer() {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SLIDES.length)
    }, 5500)
  }

  useEffect(() => {
    startTimer()

    let isReturn = false
    try { isReturn = !!sessionStorage.getItem('ls-done') } catch {}

    let t: ReturnType<typeof setTimeout>
    if (isReturn) {
      setFast(true)
      t = setTimeout(() => setRevealed(true), 80)
    } else {
      t = setTimeout(() => setRevealed(true), 3200)
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
      clearTimeout(t)
    }
  }, [])

  function handleDot(i: number) {
    goSlide(i)
    startTimer()
  }

  const heroClass = ['hero', revealed ? 'revealed' : '', fast ? 'hero--fast' : '']
    .filter(Boolean).join(' ')

  return (
    <header className={heroClass} id="top">
      <div className="hero-slides">
        {SLIDES.map((src, i) => (
          <div
            key={src}
            className={`hero-slide${i === activeIdx ? ' active' : ''}`}
            style={{ backgroundImage: `url('${src}')` }}
          />
        ))}
      </div>
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-eyebrow">Traiteur d'exception · Depuis 2015</p>
        <h1 className="hero-title">
          L'âme de l'Afrique,{' '}
          <span className="script">dressée</span>
          {' '}à votre table.
        </h1>
        <p className="hero-sub">
          Mariages, réceptions et grandes tablées orchestrés par Tata PAO.
          Une cuisine africaine généreuse, servie avec le soin et la chaleur d'une maison de famille.
        </p>
        <div className="hero-ctas">
          <Link href="/#contact" className="btn btn-primary">
            Organiser mon événement <span className="arrow" />
          </Link>
          <Link href="/formules" className="btn btn-ghost-light">
            Découvrir nos formules
          </Link>
        </div>
      </div>
      <div className="hero-dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={i === activeIdx ? 'active' : ''}
            data-idx={i}
            onClick={() => handleDot(i)}
            aria-label={`Slide ${i + 1}`}
            suppressHydrationWarning
          />
        ))}
      </div>
      <div className="hero-scroll">Découvrir</div>
    </header>
  )
}
