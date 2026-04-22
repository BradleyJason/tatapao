'use client'

import { useEffect, useRef, useState } from 'react'

interface GalleryItem {
  src: string
  caption: string
  cat: string
  size: string
}

const ITEMS: GalleryItem[] = [
  { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80', caption: 'Mariage, Essonne - 2025', cat: 'mariage', size: 'gi-a' },
  { src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900&q=80', caption: 'Ndolè Royal, plat signature', cat: 'plats', size: 'gi-b' },
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80', caption: 'Buffet dînatoire Silver', cat: 'buffet', size: 'gi-c' },
  { src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900&q=80', caption: 'Mur à champagne', cat: 'cocktail', size: 'gi-d' },
  { src: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900&q=80', caption: 'Samoussas poulet curry', cat: 'cocktail', size: 'gi-e' },
  { src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&q=80', caption: 'Cérémonie, 220 convives', cat: 'mariage', size: 'gi-f' },
  { src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900&q=80', caption: 'Mignardises pâtissières', cat: 'plats', size: 'gi-g' },
  { src: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=900&q=80', caption: 'Farandole de fruits', cat: 'buffet', size: 'gi-h' },
  { src: 'https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?w=900&q=80', caption: 'Tablée dressée, Diamond', cat: 'mariage', size: 'gi-i' },
]

const FILTERS = [
  { label: 'Tout voir', val: 'all' },
  { label: 'Mariages', val: 'mariage' },
  { label: 'Plats', val: 'plats' },
  { label: 'Buffets', val: 'buffet' },
  { label: 'Cocktails', val: 'cocktail' },
]

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [filterKey, setFilterKey] = useState(0)
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const [isChanging, setIsChanging] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const visible = ITEMS.filter(
    (item) => activeFilter === 'all' || item.cat === activeFilter
  )

  // A — Scroll entrance
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('gallery--visible'); obs.disconnect() } },
      { threshold: 0.05 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // D — Keyboard navigation in lightbox
  useEffect(() => {
    if (lightboxIdx === null) return
    const len = visible.length
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setLightboxIdx(null)
      else if (e.key === 'ArrowLeft') setLightboxIdx(prev => prev === null ? null : (prev - 1 + len) % len)
      else if (e.key === 'ArrowRight') setLightboxIdx(prev => prev === null ? null : (prev + 1) % len)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxIdx, visible.length])

  // B — Animated filter transition
  function changeFilter(val: string) {
    if (val === activeFilter) return
    setLightboxIdx(null)
    setIsChanging(true)
    setTimeout(() => {
      setActiveFilter(val)
      setFilterKey(k => k + 1)
      setIsChanging(false)
    }, 220)
  }

  function closeLightbox() { setLightboxIdx(null) }
  function stepLightbox(dir: number) {
    setLightboxIdx(prev => prev === null ? null : (prev + dir + visible.length) % visible.length)
  }

  const lbItem = lightboxIdx !== null ? visible[lightboxIdx] : null

  // G — Results label
  const filterLabel = FILTERS.find(f => f.val === activeFilter)?.label ?? ''
  const resultLabel = activeFilter === 'all'
    ? `${visible.length} photos`
    : `${visible.length} photo${visible.length > 1 ? 's' : ''} · ${filterLabel}`

  return (
    <section className="gallery" id="galerie" ref={sectionRef}>
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Galerie</div>
          <h2>
            Nos <span className="script">plus belles</span> tablées
          </h2>
          <p>
            Un aperçu de ce qui vous attend. Mariages, cocktails, buffets, toutes ces images viennent de vraies réceptions Tata PAO.
          </p>
        </div>

        <div className="gallery-filters">
          {FILTERS.map((f) => (
            <button
              key={f.val}
              className={`gallery-filter${activeFilter === f.val ? ' active' : ''}`}
              onClick={() => changeFilter(f.val)}
              suppressHydrationWarning
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* G — Results indicator */}
        <div className={`gallery-count${isChanging ? ' gallery-count--hidden' : ''}`}>
          {resultLabel}
        </div>

        {/* B — key forces remount on filter change for re-entrance animation */}
        <div
          key={filterKey}
          className={`gallery-grid${isChanging ? ' gallery-grid--changing' : ''}`}
        >
          {visible.map((item) => (
            <div
              key={item.src}
              className={`gallery-item ${item.size}`}
              style={{ backgroundImage: `url('${item.src}')` }}
              onClick={() => setLightboxIdx(visible.indexOf(item))}
            >
              <div className="zoom">+</div>
              <div className="caption">{item.caption}</div>
            </div>
          ))}
        </div>
      </div>

      {lbItem && (
        <div
          className="lightbox open"
          onClick={(e) => { if (e.target === e.currentTarget) closeLightbox() }}
        >
          {/* E — Position counter */}
          <div className="lightbox-counter">
            {(lightboxIdx ?? 0) + 1} / {visible.length}
          </div>

          <button className="lightbox-close" onClick={closeLightbox} aria-label="Fermer" suppressHydrationWarning>
            ✕
          </button>
          <button className="lightbox-prev" onClick={() => stepLightbox(-1)} aria-label="Précédent" suppressHydrationWarning>
            ‹
          </button>
          <button className="lightbox-next" onClick={() => stepLightbox(1)} aria-label="Suivant" suppressHydrationWarning>
            ›
          </button>

          {/* F — key triggers cross-fade animation on navigation */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={lightboxIdx}
            src={lbItem.src.replace(/w=\d+/, 'w=1600')}
            alt={lbItem.caption}
          />
          <div className="lightbox-caption">{lbItem.caption}</div>
        </div>
      )}
    </section>
  )
}
