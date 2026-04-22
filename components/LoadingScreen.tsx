'use client'

import { useEffect, useRef, useState } from 'react'

type Phase = 'visible' | 'rising' | 'fading' | 'gone'

function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 40"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 8 C15 12 15 17 12 20 C9 17 9 12 12 8 Z" strokeWidth="1.3" />
      <path d="M12 32 C15 28 15 23 12 20 C9 23 9 28 12 32 Z" strokeWidth="1.3" />
      <path d="M4 20 C8 17 11 17 12 20 C11 23 8 23 4 20 Z" strokeWidth="1.3" />
      <path d="M20 20 C16 17 13 17 12 20 C13 23 16 23 20 20 Z" strokeWidth="1.3" />
      <circle cx="12" cy="20" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function LoadingScreen() {
  const [phase, setPhase] = useState<Phase>('visible')
  const [riseTransform, setRiseTransform] = useState<string | undefined>(undefined)
  const logoRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const t1 = setTimeout(() => {
      const lsLogo = logoRef.current
      const navLogo = document.querySelector('.nav-logo') as HTMLElement
      if (lsLogo && navLogo) {
        const lsRect = lsLogo.getBoundingClientRect()
        const navRect = navLogo.getBoundingClientRect()
        const dy = (navRect.top + navRect.height / 2) - (lsRect.top + lsRect.height / 2)
        const scale = navRect.height / lsRect.height
        setRiseTransform(`translateY(${dy}px) scale(${scale})`)
      }
      setPhase('rising')
    }, 1900)
    const t2 = setTimeout(() => setPhase('fading'), 2540)
    const t3 = setTimeout(() => {
      setPhase('gone')
      try { sessionStorage.setItem('ls-done', '1') } catch {}
    }, 3150)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  if (phase === 'gone') return null

  const isRising = phase === 'rising' || phase === 'fading'

  return (
    <div className={`ls ls--${phase}`} aria-hidden="true">

      <div
        ref={logoRef}
        className="ls-logo"
        style={isRising && riseTransform ? { transform: riseTransform } : undefined}
      >
        <span className="ls-tata">Tata</span>
        <BrandMark className="ls-mark" />
        <span className="ls-pao">Pao</span>
      </div>

      <div className={`ls-sub${isRising ? ' ls-sub--hide' : ''}`}>
        <span className="ls-rule" />
        <span className="ls-tagline">Traiteur d'exception · Breuillet</span>
      </div>

      <div className="ls-bar" />
    </div>
  )
}
